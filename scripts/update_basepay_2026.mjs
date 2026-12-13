import fs from "node:fs";
import path from "node:path";
import * as cheerio from "cheerio";
import { fetchHtmlWithFallback } from "./lib/fetchHtml.mjs";

const YEAR = 2026;

// DFAS pages (authoritative) - may 403
const URLS = {
  CO: "https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/CO/",
  CO_FE: "https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/CO_FE/",
  WO: "https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/WO/",
  EM: "https://www.dfas.mil/MilitaryMembers/payentitlements/Pay-Tables/Basic-Pay/EM/",
};

const HEADERS = [
  "2 or less","Over 2","Over 3","Over 4","Over 6","Over 8","Over 10","Over 12","Over 14","Over 16","Over 18",
  "Over 20","Over 22","Over 24","Over 26","Over 28","Over 30","Over 32","Over 34","Over 36","Over 38","Over 40"
];
const BREAKS = [2,3,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40];

const GRADES = {
  CO:    ["O-1","O-2","O-3","O-4","O-5","O-6","O-7","O-8","O-9","O-10"],
  CO_FE: ["O-1E","O-2E","O-3E"],
  WO:    ["W-1","W-2","W-3","W-4","W-5"],
  EM:    ["E-1","E-2","E-3","E-4","E-5","E-6","E-7","E-8","E-9"],
};

function normalizeGrade(s) {
  return String(s || "")
    .toUpperCase()
    // normalize unicode dashes to "-"
    .replace(/[\u2010\u2011\u2012\u2013\u2014\u2212]/g, "-")
    .replace(/\s+/g, "")
    .trim();
}

function parseMoneyCell(s) {
  const t = String(s || "")
    .replace(/\$/g, "")
    .replace(/,/g, "")
    .trim();

  // match like 4150.20
  const m = t.match(/\d+(\.\d{2})?/);
  if (!m) return null;

  const n = Number(m[0]);
  return Number.isFinite(n) ? n : null;
}

function totalNumericCount(outTables) {
  let c = 0;
  for (const tbl of Object.values(outTables)) {
    for (const row of Object.values(tbl)) {
      for (const v of row) if (typeof v === "number" && Number.isFinite(v)) c++;
    }
  }
  return c;
}

async function fetchHtml(url) {
  return fetchHtmlWithFallback([url]);
}

function extractGradeRowsFromHtml(html, gradesNeeded) {
  const $ = cheerio.load(html);
  const need = new Set(gradesNeeded.map(normalizeGrade));

  // Build map: grade -> 22 numbers
  const found = {};

  // Scan all table rows; match grade in first cell
  $("table tr").each((_, tr) => {
    const cells = $(tr).find("th,td").toArray().map((c) => $(c).text());
    if (cells.length < 2) return;

    const g = normalizeGrade(cells[0]);
    if (!need.has(g)) return;

    const nums = cells
      .slice(1)
      .map(parseMoneyCell);

    if (nums.length !== 22 || found[g]) throw new Error(`Ambiguous DFAS row ${g}; review column headers before updating.`);
    found[g] = nums;
  });

  return found;
}

function tableHasAnyNumbers(table) {
  return Object.values(table).some((arr) => Array.isArray(arr) && arr.some((v) => typeof v === "number" && Number.isFinite(v)));
}

async function main() {
  const out = {
    year: YEAR,
    headers: HEADERS,
    breaks: BREAKS,
    sources: URLS,
    generatedAt: new Date().toISOString(),
    tables: {},
  };

  for (const [key, url] of Object.entries(URLS)) {
    const gradesNeeded = GRADES[key];
    const { html, sourceUrl } = await fetchHtml(url);
    if (!new RegExp(`Effective[^<]{0,80}January\\s+1,?\\s+${YEAR}`, "i").test(cheerio.load(html)("body").text())) throw new Error(`Unverified effective year at ${sourceUrl}`);
    out.sources[key] = sourceUrl;

    const extracted = extractGradeRowsFromHtml(html, gradesNeeded);

    // Build table in the original grade labels order
    const table = {};
    for (const g of gradesNeeded) {
      const ng = normalizeGrade(g);
      if (!extracted[ng]) throw new Error(`Missing published row ${g}; existing dataset preserved.`);
      table[g] = extracted[ng];
    }

    if (!tableHasAnyNumbers(table)) {
      console.warn(`[warn] ${key}: parsed 0 numeric values (blocked/layout change).`);
    } else {
      const sample = gradesNeeded.find((g) => table[g].some((v) => typeof v === "number" && Number.isFinite(v)));
      console.log(`[ok] ${key} sample ${sample}:`, table[sample].slice(0, 6));
    }

    out.tables[key] = table;
  }

  // Hard fail if parsing looks wrong so CI doesn't publish junk
  const n = totalNumericCount(out.tables);
  if (n < 200) {
    console.error(`[error] Base pay parse looks wrong (only ${n} numeric values). Failing so we don't publish junk.`);
    process.exit(1);
  }

  const outDir = path.join(process.cwd(), "data", "basepay");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, `${YEAR}.json`);
  // Preserve separately verified footnotes; never lose the reduced E-1 rate.
  const existing = JSON.parse(fs.readFileSync(outPath, "utf8"));
  if (!existing.e1UnderFourMonthsMonthly) throw new Error("Missing verified E-1 footnote rate");
  Object.assign(out, { e1UnderFourMonthsMonthly: existing.e1UnderFourMonthsMonthly });
  fs.writeFileSync(outPath, JSON.stringify(out, null, 2), "utf8");
  console.log(`[ok] Wrote ${outPath}`);
}

main().catch((e) => {
  console.error("[error]", e);
  process.exit(1);
});
