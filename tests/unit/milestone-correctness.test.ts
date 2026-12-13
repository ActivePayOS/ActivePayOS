import { describe, expect, it } from "vitest";
import { buildPromotionTimeline } from "@/lib/promotion/timeline";
import { buildCompensationProjection } from "@/lib/promotion/compensation";
import type { BasePayDataset } from "@/lib/pay/basepay-lookup";
import data from "@/data/basepay/2026.json";
const ds = data as unknown as BasePayDataset;
const input = { branch: "army" as const, track: "enlisted" as const, startGrade: "E-4", accessionDate: "2024-02-29", contractYears: 1, todayISO: "2026-12-13" };

describe("calendar milestones and constant-grade compensation", () => {
  it("clamps a leap-day anniversary to February instead of overflowing into March", () => {
    expect(buildPromotionTimeline(input, ds).etsDateISO).toBe("2025-02-28");
  });
  it("clamps a six-month interval from August 31 to February's last day", () => {
    expect(buildPromotionTimeline({ ...input, accessionDate: "2024-08-31", contractYears: 0.5 }, ds).etsDateISO).toBe("2025-02-28");
  });
  it("does not infer promotions, GI Bill eligibility or BRS continuation pay", () => {
    const result = buildPromotionTimeline(input, ds);
    expect(result.events.some(e => ["promotion", "early-promotion", "gi-bill"].includes(e.kind))).toBe(false);
    expect(result.events.some(e => e.id === "brs-cont")).toBe(false);
    expect(result.finalGrade).toBe(input.startGrade);
  });
  it("counts the entire 25-year obligation while keeping the 20-year comparison separate", () => {
    const r = buildCompensationProjection({ ...input, contractYears: 25 }, ds, { withDependents: false });
    expect(r.toETS.months).toBe(300);
    expect(r.horizonMonths).toBe(300);
    expect(r.toRetire.months).toBe(240);
    expect(r.toETS.total).toBeGreaterThan(r.toRetire.total);
    expect(r.phases.reduce((sum, phase) => sum + phase.months, 0)).toBe(300);
  });
});
