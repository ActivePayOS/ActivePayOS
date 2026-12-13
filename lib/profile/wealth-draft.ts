"use client";

import { useEffect, useState, type SetStateAction, type Dispatch } from "react";

export const WEALTH_DRAFT_PREFIX = "activepayos:wealth-draft:v2:";
const choices: Record<string, readonly unknown[]> = {
  branch: ["army", "marines", "navy", "airforce", "spaceforce", "coastguard"],
  track: ["enlisted", "officer"],
  grade: ["", "E-1", "E-2", "E-3", "E-4", "E-5", "E-6", "E-7", "E-8", "E-9", "O-1", "O-2", "O-3", "O-4", "O-5", "O-6", "O-7", "O-8", "O-9", "O-10", "O-1E", "O-2E", "O-3E", "W-1", "W-2", "W-3", "W-4", "W-5"],
  horizonMode: ["separation", "age"], preset: ["longRun", "tenYear", "custom"],
  k401Type: ["traditional", "roth"],
};

function sameShape(value: unknown, fallback: unknown): boolean {
  if (fallback === null) return value === null || (typeof value === "number" && Number.isFinite(value) && value >= 0);
  if (typeof fallback === "number") return typeof value === "number" && Number.isFinite(value) && Math.abs(value) <= 1e12;
  if (typeof fallback !== "object") return typeof value === typeof fallback;
  if (Array.isArray(fallback)) return Array.isArray(value) && value.length === fallback.length && value.every((v, i) => sameShape(v, fallback[i]));
  return !!value && typeof value === "object" && !Array.isArray(value)
    && Object.entries(fallback as Record<string, unknown>).every(([k, v]) => sameShape((value as Record<string, unknown>)[k], v));
}

export function readWealthField<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(WEALTH_DRAFT_PREFIX + key);
    if (raw === null) return fallback;
    const value: unknown = JSON.parse(raw);
    if (choices[key] && !choices[key].includes(value)) return fallback;
    return sameShape(value, fallback) ? value as T : fallback;
  } catch { return fallback; }
}

/** Restore inputs, not a computed report. Failed storage never prevents editing. */
export function useWealthDraftState<T>(key: string, initial: T | (() => T)): [T, Dispatch<SetStateAction<T>>] {
  const [value, setValue] = useState<T>(() => readWealthField(key, typeof initial === "function" ? (initial as () => T)() : initial));
  useEffect(() => {
    try { localStorage.setItem(WEALTH_DRAFT_PREFIX + key, JSON.stringify(value)); } catch { /* Optional browser storage. */ }
  }, [key, value]);
  return [value, setValue];
}
