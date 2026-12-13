"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { pcsTravelDays } from "@/lib/pay/pcs";

const KEY = "activepayos:pcs-draft:v2";
const fields = [
  ["dla", "DLA confirmed by finance"],
  ["mileage", "Authorized mileage reimbursement"],
  ["perDiem", "Authorized member and dependent travel per diem"],
  ["lodging", "Confirmed temporary lodging reimbursement"],
  ["ppm", "Transportation office PPM estimate (gross)"],
  ["costs", "Total out-of-pocket costs, including travel and lodging"],
] as const;
type Draft = Record<typeof fields[number][0] | "miles", string>;
const empty: Draft = { dla: "", mileage: "", perDiem: "", lodging: "", ppm: "", costs: "", miles: "" };
function load(): Draft {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) ?? "null");
    if (!value || Object.keys(empty).some(k => typeof value[k] !== "string" || !/^(?:\d{1,9}(?:\.\d{0,2})?)?$/.test(value[k]))) return empty;
    return value;
  } catch { return empty; }
}
const subscribe = () => () => {};
const usd = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD" });
export default function PCSClient() {
  const mounted = useSyncExternalStore(subscribe, () => true, () => false);
  const [draft, setDraft] = useState(load);
  useEffect(() => { if (mounted) { try { localStorage.setItem(KEY, JSON.stringify(draft)); } catch { /* Storage is optional. */ } } }, [draft, mounted]);
  const complete = fields.every(([key]) => draft[key] !== "");
  const receipts = fields.filter(([key]) => key !== "costs").reduce((sum, [key]) => sum + Number(draft[key] || 0), 0);
  return <main className="mx-auto max-w-4xl space-y-6">
    <header className="rounded-3xl border bg-white p-6">
      <h1 className="text-3xl font-semibold">PCS Move Planner</h1>
      <p className="mt-3 text-gray-600">Build a cash-flow budget from your orders and written estimates. Eligibility and rates depend on travel dates, location, dependents, and authorizations. No allowance is assumed.</p>
      <p className="mt-2 text-sm text-gray-600">Enter zero when finance confirms an item does not apply. Leave unknown amounts blank. A PPM quote is not guaranteed profit; taxes, withholding, and final settlement can change your receipts.</p>
    </header>
    {!mounted ? <p>Loading saved PCS inputs...</p> : <>
      <section className="rounded-3xl border bg-white p-6">
        <h2 className="text-xl font-semibold">Confirmed amounts and written estimates</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">{fields.map(([key, label]) => <label key={key} className="block text-sm font-medium">{label}
          <input className="field mt-1 w-full rounded-xl border p-3" type="number" min="0" max="999999999" step="0.01" value={draft[key]} placeholder="Not confirmed" onChange={e => { const v = e.target.value; if (v === "" || (Number.isFinite(Number(v)) && Number(v) >= 0 && Number(v) <= 999999999)) setDraft(d => ({ ...d, [key]: v })); }} />
        </label>)}</div>
        <p className="mt-3 text-xs text-gray-500">Saved in this browser. Include expenses even for a government-arranged move.</p>
      </section>
      <section className="rounded-3xl border bg-white p-6" aria-live="polite">
        <h2 className="text-xl font-semibold">{complete ? "Your entered cash-flow budget" : "Your PCS budget"}</h2>
        <p className="mt-3">Entered reimbursements and gross PPM estimate: <strong>{usd(receipts)}</strong></p>
        {complete ? <p className="mt-2">Amount remaining after entered costs, before taxes and settlement adjustments: <strong>{usd(receipts - Number(draft.costs))}</strong></p> : <p className="mt-2 text-gray-600">Confirm every amount, including costs, before using a net figure. Missing entries have not been treated as confirmed zero entitlements.</p>}
      </section>
      <section className="rounded-3xl border bg-white p-6">
        <h2 className="text-xl font-semibold">POV travel-day reference</h2>
        <label className="mt-3 block text-sm">Official distance in whole miles
          <input type="number" className="field mt-1 block rounded-xl border p-3" min="0" step="1" value={draft.miles} onChange={e => { const v = e.target.value; if (v === "" || (Number.isInteger(Number(v)) && Number(v) >= 0 && Number(v) <= 100000)) setDraft(d => ({ ...d, miles: v })); }} />
        </label>
        {draft.miles !== "" && <p className="mt-3">Distance-based travel days: <strong>{pcsTravelDays(Number(draft.miles))}</strong>. Confirm authorized travel time with your approving official; this does not establish reimbursement eligibility.</p>}
      </section>
    </>}
    <section className="rounded-3xl border bg-white p-6">
      <h2 className="text-xl font-semibold">Official sources</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5">
        <li><a className="underline" href="https://www.travel.dod.mil/Travel-Transportation-Rates/Mileage-Rates/">DTMO mileage rates and PCS travel-day rules</a></li>
        <li><a className="underline" href="https://www.travel.dod.mil/Travel-Transportation-Rates/Dislocation-Allowance/">DTMO dislocation allowance</a></li>
        <li><a className="underline" href="https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/">Current Joint Travel Regulations</a></li>
      </ul>
    </section>
    <Link href="/budget" className="inline-block underline">Open your household budget</Link>
  </main>;
}
