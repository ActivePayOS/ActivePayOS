import { describe, expect, it } from "vitest";
import { basePayFor, payRowForGrade, qualifiesForEnlistedOfficerRate, type BasePayDataset } from "@/lib/pay/basepay-lookup";
import { projectCareerWealth, type CareerProjectionInput } from "@/lib/projection/career";
import basepay2026 from "@/data/basepay/2026.json";
const ds = basepay2026 as unknown as BasePayDataset;
const REPORTER: CareerProjectionInput = {
  basepay: ds,
  branch: "airforce",
  track: "officer",
  currentGrade: "O-1",
  currentYosYears: 3, // total service — correct for pay
  currentCommissionedYears: 1, // commissioned May 2025
  serviceYearsRemaining: 5,
  modelPromotions: true,
  annualPayRaise: 0,
  projectionYears: 5,
  currentAge: 24,
  tspBalance: 0,
  tspPct: 0.05,
  brs: true,
  tspReturn: 0,
  invBalance: 0,
  invMonthly: 0,
  invMonthlyAfter: 0,
  invReturn: 0,
  savBalance: 0,
  savMonthly: 0,
  savMonthlyAfter: 0,
  savReturn: 0,
  inflation: 0,
};


describe("confirmed pay and service clocks", () => {
  it("pays the reported O-1 grade using total creditable service", () => {
    const r = projectCareerWealth(REPORTER);
    expect(r.payTimeline[0].grade).toBe("O-1");
    expect(r.payTimeline[0].basePayMonthly).toBe(5222.4);
    expect(r.promotions).toEqual([]);
  });
  it("does not promote an officer when commissioned service is missing", () => {
    const r = projectCareerWealth({ ...REPORTER, currentCommissionedYears: undefined });
    expect(r.payTimeline.every(p => p.grade === "O-1")).toBe(true);
  });
  it("preserves an explicit O-E grade without guessing commissioning dates", () => {
    const r = projectCareerWealth({ ...REPORTER, currentGrade: "O-1E", currentYosYears: 7, currentCommissionedYears: undefined });
    expect(r.payTimeline[0].payGrade).toBe("O-1E");
    expect(r.payTimeline[0].basePayMonthly).toBe(5576.7);
    expect(r.promotions).toEqual([]);
  });
  it("does not infer O-E eligibility from a gap between service clocks", () => {
    const r = projectCareerWealth({ ...REPORTER, currentYosYears: 7, currentCommissionedYears: 1 });
    expect(r.payTimeline[0].payGrade).toBe("O-1");
    expect(r.payTimeline[0].basePayMonthly).toBe(5222.4);
  });
  it("uses the reduced E-1 rate only during the first four service months", () => {
    const r = projectCareerWealth({ ...REPORTER, track: "enlisted", currentGrade: "E-1", currentYosYears: 0 });
    expect(r.payTimeline[0].basePayMonthly).toBe(ds.e1UnderFourMonthsMonthly);
    expect(r.payTimeline[3].basePayMonthly).toBe(ds.e1UnderFourMonthsMonthly);
    expect(r.payTimeline[4].basePayMonthly).toBe(basePayFor(ds, "E-1", 4 / 12));
  });
  it("flags missing pay instead of reusing the previous salary", () => {
    const r = projectCareerWealth({ ...REPORTER, currentGrade: "O-1E", currentYosYears: 0, currentCommissionedYears: undefined });
    expect(r.payDataUnavailable).toBe(true);
  });
  it("requires more than four years for the active-service E-rate helper", () => {
    expect(qualifiesForEnlistedOfficerRate("O-1", 48)).toBe(false);
    expect(qualifiesForEnlistedOfficerRate("O-1", 48 + 1 / 30)).toBe(true);
    expect(qualifiesForEnlistedOfficerRate("O-4", 120)).toBe(false);
    expect(payRowForGrade("O-3", 60)).toBe("O-3E");
    expect(payRowForGrade("O-4", 60)).toBe("O-4");
  });
});
