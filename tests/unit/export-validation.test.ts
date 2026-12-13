import { describe, expect, it } from "vitest";
import { NextRequest } from "next/server";
import { POST as budget } from "@/app/api/export-budget/route";
import { POST as timeline } from "@/app/api/export-timeline/route";
import { POST as projection } from "@/app/api/export-projection-xlsx/route";

function request(body: string, headers: Record<string, string> = {}) {
  return new NextRequest("http://localhost/api/export", { method: "POST", body, headers });
}

describe.each([["budget", budget, 32768], ["timeline", timeline, 32768], ["projection", projection, 1048576]] as const)("%s validation", (_name, post, limit) => {
  it.each(["null", "[]", "42", '"text"', "{bad"])("rejects %s with 400", async raw => {
    expect((await post(request(raw))).status).toBe(400);
  });
  it("counts UTF-8 bytes without trusting Content-Length", async () => {
    const body = JSON.stringify({ extra: "é".repeat(limit / 2) });
    expect(body.length).toBeLessThan(limit);
    expect((await post(request(body))).status).toBe(413);
    expect((await post(request(body, { "content-length": "1" }))).status).toBe(413);
  });
});

it("rejects spreadsheet cell objects and unknown output formats", async () => {
  for (const extra of [{ grade: { formula: "1+1" } }, { format: "unknown" }, { basePayMonthly: -1 }]) {
    expect((await budget(request(JSON.stringify({ receivesBah: false, ...extra })))).status).toBe(400);
  }
});

it("rejects invalid calendar dates and inherited branch names", async () => {
  const valid = { branch: "army", startGrade: "E-1", accessionDate: "2024-01-01", contractYears: 4 };
  for (const extra of [{ accessionDate: "2024-02-30" }, { todayISO: "2026-13-01" }, { branch: "toString" }]) {
    expect((await timeline(request(JSON.stringify({ ...valid, ...extra })))).status).toBe(400);
  }
});

it("rejects malformed nested projection reports and account fields", async () => {
  for (const extra of [{ balances: [] }, { monthly: { tspTotal: {} } }, { projection: { scenario: {}, totals: {}, years: [null], promotions: [] } }]) {
    expect((await projection(request(JSON.stringify(extra)))).status).toBe(400);
  }
});
