import { existsSync } from "node:fs";
import { chromium, expect, test } from "playwright/test";

const budgetPayload = {
  year: 2026,
  grade: "E-5",
  yosLabel: "Over 6",
  zip: "22003",
  withDependents: true,
  receivesBah: true,
  stateOfLegalResidence: "VA",
  basePayMonthly: 4000,
  bahMonthly: 2500,
  basMonthly: 465,
  annualTotal: 83580,
  annualBasePay: 48000,
  annualBah: 30000,
  annualBas: 5580,
};

const timelinePayload = {
  branch: "army",
  track: "enlisted",
  startGrade: "E-1",
  accessionDate: "2024-01-01",
  contractYears: 4,
  todayISO: "2026-01-01",
};

test("core pages and legacy pay redirect are available", async ({ request }) => {
  const home = await request.get("/");
  expect(home.status()).toBe(200);
  const html = await home.text();
  expect(html).toContain("<title>2026 Military Pay Calculator</title>");
  expect(html).toContain('name="application-name" content="ActivePayOS"');
  expect(html).toContain('href="/budget"');
  expect(html).toContain("BAS and BAH reviewed on");
  expect(html).toContain("July 15, 2026");

  for (const path of ["/accuracy", "/budget", "/housing", "/pcs", "/toolkits"]) {
    const response = await request.get(path);
    expect(response.status(), path).toBe(200);
  }

  const pay = await request.get("/pay", { maxRedirects: 0 });
  expect(pay.status()).toBe(307);
  expect(pay.headers().location).toBe("/");
});

test("interactive pay and wealth pages load without browser errors", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(`console: ${message.text()}`);
  });

  await page.goto(`${baseURL}/`);
  await expect(page.getByLabel("Year", { exact: true })).toHaveValue("2026");
  await page.goto(`${baseURL}/toolkits/wealth-projector`);
  await expect(page.getByLabel("Pay table year")).toHaveValue("2026");
  expect(errors).toEqual([]);
  await browser.close();
});

test("production security headers remain strict", async ({ request }) => {
  const response = await request.get("/");
  const headers = response.headers();
  expect(headers["content-security-policy"]).toContain("object-src 'none'");
  expect(headers["content-security-policy"]).not.toContain("'unsafe-eval'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
});

test("toolkits retain progress, isolate checklists, and link to working local pages", async ({ baseURL, request }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage({ viewport: { width: 375, height: 812 } });
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  page.on("console", message => { if (message.type() === "error") errors.push(message.text()); });
  try {
    await page.goto(`${baseURL}/toolkits/just-married`);
    const task = page.getByRole("checkbox", { name: "Put both financial pictures on the table" });
    await task.check();
    await expect(page.getByRole("status")).toHaveText("1 of 11 steps complete");
    await page.reload();
    await expect(task).toBeChecked();
    await page.getByRole("link", { name: "All toolkits" }).click();
    await page.getByRole("link", { name: /Deployment.*Prepare bills/ }).click();
    await expect(page.getByRole("status")).toHaveText("0 of 10 steps complete");
    await page.goBack();
    await page.getByRole("link", { name: /Getting Married.*Before and after/ }).click();
    await expect(task).toBeChecked();
    await page.getByRole("button", { name: "Reset progress" }).click();
    await page.reload();
    await expect(task).not.toBeChecked();

    const localLinks = new Set<string>();
    for (const slug of ["just-married", "first-pcs", "deployment", "junior-enlisted", "just-commissioned", "budget-planner", "retirement-tsp", "student-loans"]) {
      await page.goto(`${baseURL}/toolkits/${slug}`);
      await expect(page.getByRole("checkbox").first()).toBeVisible();
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
      for (const href of await page.locator('main a[href^="/"]').evaluateAll(links => links.map(link => link.getAttribute("href")!))) localLinks.add(href);
      const anchorsWork = await page.locator('nav[aria-label="Toolkit steps"] a').evaluateAll(links => links.every(link => document.getElementById(link.getAttribute("href")!.slice(1))));
      expect(anchorsWork).toBe(true);
      expect(await page.locator('main a[href^="https://"]').evaluateAll(links => links.every(link => link.getAttribute("target") === "_blank" && link.getAttribute("rel")?.includes("noopener")))).toBe(true);
    }
    for (const href of localLinks) expect((await request.get(href)).status(), href).toBe(200);
    expect(errors).toEqual([]);
  } finally { await browser.close(); }
});

test("toolkit checklist still works when browser storage is blocked", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage();
  try {
    await page.addInitScript(() => {
      Storage.prototype.setItem = () => { throw new DOMException("Storage blocked", "QuotaExceededError"); };
    });
    await page.goto(`${baseURL}/toolkits/just-married`);
    const task = page.getByRole("checkbox", { name: "Put both financial pictures on the table" });
    await task.check();
    await expect(page.getByRole("status")).toHaveText("1 of 11 steps complete");
    await page.getByRole("button", { name: "Reset progress" }).click();
    await expect(task).not.toBeChecked();
  } finally { await browser.close(); }
});

test("pay inputs survive navigation, reload, and clearing saved planning data", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", error => errors.push(error.message));
  try {
    await page.goto(`${baseURL}/`);
    await page.locator("#pay-grade").selectOption("E-5");
    await page.locator("#duty-zip").fill("22003");
    await page.locator("#tsp-pct").fill("8");
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:pay-draft:v1") ?? "null")?.tspPct)).toBe(0.08);
    await page.getByRole("button", { name: /Send to Budget/ }).click();
    await expect(page).toHaveURL(/\/budget$/);
    await expect.poll(() => page.evaluate(() => localStorage.getItem("activepayos:pay-transfer:v1"))).toBeNull();
    const importedPay = await page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:pay-report:v1") ?? "null"));
    expect(importedPay.meta.grade).toBe("E-5");
    await page.reload();
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:budget:v1") ?? "null")?.income?.reduce((sum: number, row: { amount: number }) => sum + row.amount, 0))).toBeCloseTo(importedPay.grossMonthly, 2);
    await page.getByRole("link", { name: /Project wealth/ }).click();
    await expect(page.getByLabel("Pay table year")).toHaveValue("2026");
    await page.getByRole("link", { name: /Calculate pay/ }).click();
    await expect(page.locator("#pay-grade")).toHaveValue("E-5");
    await expect(page.locator("#duty-zip")).toHaveValue("22003");
    await expect(page.locator("#tsp-pct")).toHaveValue("8");
    await page.reload();
    await expect(page.locator("#pay-grade")).toHaveValue("E-5");
    await expect(page.locator("#tsp-pct")).toHaveValue("8");
    await page.goto(`${baseURL}/privacy`);
    await page.getByRole("button", { name: "Clear saved planning data" }).click();
    await expect(page.getByRole("status")).toContainText("cleared");
    await page.goto(`${baseURL}/`);
    await expect(page.locator("#pay-grade")).toHaveValue("");
    expect(errors).toEqual([]);
  } finally {
    await browser.close();
  }
});

test("budget exports validate input and generate every format", async ({ request }) => {
  const invalid = await request.post("/api/export-budget", {
    data: { ...budgetPayload, zip: "invalid", format: "csv" },
  });
  expect(invalid.status()).toBe(400);
  await expect(invalid.json()).resolves.toEqual({ error: "Invalid ZIP" });

  const formats = [
    ["csv", "text/csv"],
    ["txt", "text/plain"],
    ["pdf", "application/pdf"],
    ["xlsx", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  ] as const;

  for (const [format, contentType] of formats) {
    const response = await request.post("/api/export-budget", {
      data: { ...budgetPayload, format },
    });
    expect(response.status(), format).toBe(200);
    expect(response.headers()["content-type"]).toContain(contentType);
    expect((await response.body()).length, format).toBeGreaterThan(100);
  }
});

test("promotion timeline exports validate input and generate every format", async ({ request }) => {
  const invalid = await request.post("/api/export-timeline", {
    data: { ...timelinePayload, branch: "invalid", format: "csv" },
  });
  expect(invalid.status()).toBe(400);
  await expect(invalid.json()).resolves.toEqual({ error: "Invalid branch" });

  for (const [format, contentType] of [
    ["csv", "text/csv"],
    ["txt", "text/plain"],
    ["pdf", "application/pdf"],
  ] as const) {
    const response = await request.post("/api/export-timeline", {
      data: { ...timelinePayload, format },
    });
    expect(response.status(), format).toBe(200);
    expect(response.headers()["content-type"]).toContain(contentType);
    expect((await response.body()).length, format).toBeGreaterThan(100);
  }
});

test("wealth preserves confirmed pay grades and edited scenarios across reloads", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage();
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    await page.goto(`${baseURL}/`);
    await page.evaluate(() => localStorage.setItem("activepayos:pay-snapshot:v1", JSON.stringify({ v: 1, generatedOn: "2026-12-13", branch: "airforce", track: "officer", grade: "O-1E", yos: 7, tspPct: 0.05, payYear: 2026 })));
    await page.goto(`${baseURL}/toolkits/wealth-projector`);
    await page.getByLabel("Current age", { exact: true }).selectOption("30");
    await page.getByLabel("Years more you'll serve").selectOption("5");
    const balance = page.getByRole("spinbutton", { name: "Current TSP balance", exact: true });
    await balance.fill("123456");
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:projection-snapshot:v2") ?? "null")?.export?.scenario?.grade)).toBe("O-1E");
    await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:wealth-draft:v2:tspBalance") ?? "null"))).toBe(123456);
    await page.reload();
    await expect(balance).toHaveValue("123456");
    await expect(page.getByLabel("Current age", { exact: true })).toHaveValue("30");
    const report = await page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:projection-snapshot:v2") ?? "null")?.export);
    expect(report.scenario.modelPromotions).toBe(false);
    expect(report.scenario.payRaisePct).toBe(0);
    expect(report.promotions).toEqual([]);
    expect(report.pension).toBeUndefined();
    expect(report.years.filter((y: { serving: boolean }) => y.serving).every((y: { grade: string }) => y.grade === "O-1E")).toBe(true);
    await page.getByLabel("Current pay grade", { exact: true }).selectOption("");
    await expect.poll(() => page.evaluate(() => localStorage.getItem("activepayos:projection-snapshot:v2"))).toBeNull();
    await page.reload();
    await expect(page.getByLabel("Current pay grade", { exact: true })).toHaveValue("");
    await expect(page.getByText("Start with your age, service plans, and confirmed pay grade below to build a scenario.")).toBeVisible();
    await expect(page.locator('main [role="alert"]:visible')).toHaveCount(0);
    expect(errors).toEqual([]);
  } finally { await browser.close(); }
});

test("PCS leaves unconfirmed entitlements blank and follows DTMO mileage-day boundaries", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage();
  try {
    await page.goto(`${baseURL}/pcs`);
    await expect(page.getByRole("heading", { name: "Your PCS budget" })).toBeVisible();
    await page.getByLabel("Official distance in whole miles").fill("750");
    await expect(page.getByText(/Distance-based travel days:/)).toContainText("2");
    await page.getByLabel("Official distance in whole miles").fill("751");
    await expect(page.getByText(/Distance-based travel days:/)).toContainText("3");
    await page.reload();
    await expect(page.getByLabel("Official distance in whole miles")).toHaveValue("751");
  } finally { await browser.close(); }
});


test("empty tools stay neutral and readable on mobile in both themes", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  try {
    for (const theme of ["light", "dark"]) {
      for (const route of ["/", "/budget", "/toolkits/wealth-projector", "/toolkits/promotion-timeline", "/pcs", "/housing/affordability", "/housing/rent-vs-buy"]) {
        await page.goto(`${baseURL}${route}`);
        await page.evaluate(t => { document.documentElement.dataset.theme = t; localStorage.setItem("apo-theme", t); }, theme);
        await expect(page.locator('main [role="alert"]:visible')).toHaveCount(0);
        expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
        if (route === "/budget") {
          await expect(page.getByText("Add some income and expenses to see your money flow.")).toBeVisible();
          expect(await page.evaluate(() => localStorage.getItem("activepayos:budget:v1"))).toBeNull();
          await page.getByRole("button", { name: "+ Add income", exact: true }).click();
          await page.getByRole("spinbutton", { name: "Amount", exact: true }).fill("4200");
          await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("activepayos:budget:v1") ?? "null")?.income[0]?.amount)).toBe(4200);
          // Test actual input foreground against its surrounding field surface.
          const contrast = await page.getByRole("spinbutton", { name: "Amount", exact: true }).evaluate(input => {
            const rgb = (color: string) => color.match(/[\d.]+/g)!.slice(0, 3).map(Number);
            const luminance = (color: string) => rgb(color).map(c => { const v = c / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
            const a = luminance(getComputedStyle(input).color);
            const b = luminance(getComputedStyle(input.closest(".field")!).backgroundColor);
            return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
          });
          expect(contrast).toBeGreaterThanOrEqual(4.5);
          await page.getByRole("button", { name: "Clear & reset" }).click();
          await expect.poll(() => page.evaluate(() => localStorage.getItem("activepayos:budget:v1"))).toBeNull();
        }
        if (route === "/toolkits/wealth-projector") {
          await expect(page.getByLabel("Current pay grade", { exact: true })).toHaveValue("");
          await expect(page.getByText(/DFAS publishes no/)).toHaveCount(0);
          await expect(page.getByText(/Separating in .* at age 0/)).toHaveCount(0);
        }
        if (route === "/toolkits/promotion-timeline") {
          await expect(page.getByLabel("Starting grade (at entry)")).toHaveValue("");
          await expect(page.getByLabel("Date entered service")).toHaveValue("");
          await expect(page.getByRole("heading", { name: "Projected compensation", exact: true })).toHaveCount(0);
        }
      }
    }
    expect(errors).toEqual([]);
  } finally { await browser.close(); }
});


test("housing requires entered costs and includes negative equity and loan payoff", async ({ baseURL }) => {
  const edgePath = "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe";
  const browser = await chromium.launch(existsSync(edgePath) ? { executablePath: edgePath } : {});
  const page = await browser.newPage();
  try {
    await page.goto(`${baseURL}/housing/rent-vs-buy`);
    await expect(page.getByLabel("Home Price", { exact: true })).toHaveValue("");
    await expect(page.getByRole("heading", { name: "Results", exact: true })).toBeHidden();
    const fields: Record<string, string> = {
      "Home Price": "100000", "Down Payment": "0", "Interest Rate (%)": "0",
      "Property Tax / Month": "0", "Home Insurance / Month": "0", "HOA / Month": "0", "Maintenance Reserve / Month": "0",
      "Buying Closing Costs": "0", "Selling Cost (%)": "10", "Expected Years at Station": "1", "Comparable Monthly Rent": "1000",
      "Annual Appreciation Assumption (%)": "-50",
    };
    for (const [label, value] of Object.entries(fields)) await page.getByLabel(label, { exact: true }).fill(value);
    await page.getByLabel("Loan Term (Years)", { exact: true }).selectOption("15");
    await expect(page.getByText("Net Buy Cost", { exact: true }).locator("..")).toContainText("$55,000.00");
    await page.getByLabel("Expected Years at Station", { exact: true }).fill("20");
    await page.getByLabel("Selling Cost (%)", { exact: true }).fill("0");
    await page.getByLabel("Annual Appreciation Assumption (%)", { exact: true }).fill("0");
    await expect(page.getByText("Net Buy Cost", { exact: true }).locator("..")).toContainText("$0.00");
  } finally { await browser.close(); }
});
