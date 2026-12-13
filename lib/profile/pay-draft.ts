import type { SpecialPay } from "@/lib/pay/special-pays";

export const PAY_DRAFT_KEY = "activepayos:pay-draft:v1";

export type PayDraft = {
  year: number; gradeChoice: string; branch: string; yos: number; zip: string;
  stationMode: "stateside" | "oconus"; oconusLocation: string;
  ohaRentMonthly: number; ohaUtilitiesMonthly: number; oconusColaMonthly: number;
  receivesBah: boolean; familySize: number; bahWithDependents: boolean;
  stateOfLegalResidence: string; filingStatus: "single" | "married";
  tspPct: number; tspType: "traditional" | "roth"; sgliMonthly: number;
  stateTaxPct: number; stateTaxTouched: boolean; specialPays: SpecialPay[];
};

export function loadPayDraft(): PayDraft | null {
  try {
    const d = JSON.parse(localStorage.getItem(PAY_DRAFT_KEY) ?? "null");
    if (!d || typeof d !== "object" || Array.isArray(d)) return null;
    for (const key of ["year", "yos", "ohaRentMonthly", "ohaUtilitiesMonthly", "oconusColaMonthly", "familySize", "tspPct", "sgliMonthly", "stateTaxPct"]) {
      if (typeof d[key] !== "number" || !Number.isFinite(d[key]) || d[key] < 0) return null;
    }
    for (const key of ["gradeChoice", "branch", "zip", "oconusLocation", "stateOfLegalResidence"]) {
      if (typeof d[key] !== "string" || d[key].length > 1000) return null;
    }
    for (const key of ["receivesBah", "bahWithDependents", "stateTaxTouched"]) {
      if (typeof d[key] !== "boolean") return null;
    }
    if (!["stateside", "oconus"].includes(d.stationMode) || !["single", "married"].includes(d.filingStatus)
      || !["traditional", "roth"].includes(d.tspType) || d.tspPct > 1 || d.stateTaxPct > 1 || d.yos > 60) return null;
    if (!Array.isArray(d.specialPays) || d.specialPays.length > 100 || !d.specialPays.every((p: SpecialPay) => p
      && typeof p.id === "string" && typeof p.label === "string" && typeof p.taxable === "boolean"
      && typeof p.monthly === "number" && Number.isFinite(p.monthly) && p.monthly >= 0)) return null;
    return d as PayDraft;
  } catch { return null; }
}

export function savePayDraft(draft: PayDraft): void {
  try { localStorage.setItem(PAY_DRAFT_KEY, JSON.stringify(draft)); } catch { /* Storage may be disabled. */ }
}
