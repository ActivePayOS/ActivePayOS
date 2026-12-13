"use client";

import { useMemo, useState } from "react";
import { getBahRate } from "@/lib/pay/bah";

type PayGrade =
  | "O-1" | "O-2" | "O-3" | "O-4" | "O-5" | "O-6" | "O-7" | "O-8" | "O-9" | "O-10"
  | "W-1" | "W-2" | "W-3" | "W-4" | "W-5"
  | "E-1" | "E-2" | "E-3" | "E-4" | "E-5" | "E-6" | "E-7" | "E-8" | "E-9"
  | "O-1E" | "O-2E" | "O-3E";

function fmtUSD(v: number | null | undefined) {
  return typeof v === "number" && Number.isFinite(v)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }).format(v)
    : "-";
}

function getHousingRating(housingPctOfBah: number) {
  if (housingPctOfBah <= 0.85) {
    return {
      label: "Comfortable",
      description: "This looks like a healthy housing setup relative to your BAH.",
    };
  }
  if (housingPctOfBah <= 1.0) {
    return {
      label: "Tight",
      description: "This may work, but there is not much room for housing surprises.",
    };
  }
  return {
    label: "Risky",
    description: "Your housing costs are above BAH. This can squeeze the rest of your budget quickly.",
  };
}

export default function AffordabilityClient() {
  const [entered, setEntered] = useState<Record<string, boolean>>({});
  const [grade, setGrade] = useState<PayGrade | "">("");
  const [zip, setZip] = useState("");
  const [dependents, setDependents] = useState(false);

  const [rent, setRent] = useState(0);
  const [utilities, setUtilities] = useState(0);
  const [parking, setParking] = useState(0);
  const [rentersInsurance, setRentersInsurance] = useState(0);
  const [commute, setCommute] = useState(0);
  const [otherHousing, setOtherHousing] = useState(0);

  const bah = useMemo(() => grade ? getBahRate(zip, grade, dependents) : null, [zip, grade, dependents]);

  const bahError = useMemo(() => {
    if (!grade || zip.trim().length !== 5) return null;
    return bah === null
      ? "No published BAH rate found. Verify your authorized duty ZIP and pay grade."
      : null;
  }, [zip, bah, grade]);

  const totalHousingCost =
    rent + utilities + parking + rentersInsurance + commute + otherHousing;

  const housingPctOfBah = bah && bah > 0 ? totalHousingCost / bah : 0;
  const leftover = (bah ?? 0) - totalHousingCost;
  const rating = getHousingRating(housingPctOfBah);

  const costRows = [
    { label: "Rent", value: rent },
    { label: "Utilities", value: utilities },
    { label: "Parking", value: parking },
    { label: "Renter's Insurance", value: rentersInsurance },
    { label: "Commute / Transit", value: commute },
    { label: "Other Housing Costs", value: otherHousing },
  ];

  const ready = grade !== "" && bah !== null && ["rent", "utilities", "parking", "rentersInsurance", "commute", "otherHousing"].every(key => entered[key]) && [rent, utilities, parking, rentersInsurance, commute, otherHousing].every(value => value >= 0);

  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6 md:p-10">
      <header className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight">Can I Afford This Place?</h1>
        <p className="mt-2 text-sm text-gray-600">
          A quick BAH-based housing check. Enter your ZIP and expected monthly
          housing costs to see whether a place looks comfortable, tight, or risky.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
          <h2 className="text-lg font-semibold">Inputs</h2>
          <p className="mt-1 text-sm text-gray-600">
            Start with your duty ZIP and expected monthly housing costs.
          </p>

          <div className="mt-6 grid gap-4">
            <div>
              <label htmlFor="pay-grade" className="block text-sm font-medium">Pay Grade</label>
              <select id="pay-grade"
                className="field mt-1 w-full rounded-xl border px-3 py-2"
                value={grade}
                onChange={(e) => setGrade(e.target.value as PayGrade)}
              >
                <option value="">Select confirmed grade</option>
                {[
                  "O-1","O-2","O-3","O-4","O-5","O-6","O-7","O-8","O-9","O-10",
                  "O-1E","O-2E","O-3E",
                  "W-1","W-2","W-3","W-4","W-5",
                  "E-1","E-2","E-3","E-4","E-5","E-6","E-7","E-8","E-9",
                ].map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label htmlFor="duty-zip" className="block text-sm font-medium">Duty ZIP</label>
              <input id="duty-zip"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={zip}
                  onChange={(e) => setZip(e.target.value)}
                  placeholder="02139"
                />
                <p className="mt-1 text-xs text-gray-500">
                  Uses BAH rates for this ZIP.
                </p>
                {bahError && (
                  <p className="mt-2 text-sm text-red-600">{bahError}</p>
                )}
              </div>

              <label className="mt-6 flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={dependents}
                  onChange={(e) => setDependents(e.target.checked)}
                />
                With dependents
              </label>
            </div>

            <div>
              <label htmlFor="monthly-rent" className="block text-sm font-medium">Monthly Rent</label>
              <input id="monthly-rent"
                type="number"
                className="field mt-1 w-full rounded-xl border px-3 py-2"
                value={entered.rent ? rent : ""}
                onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setRent(value); setEntered(previous => ({ ...previous, rent: e.target.value !== "" })); }}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="utilities" className="block text-sm font-medium">Utilities</label>
              <input id="utilities"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.utilities ? utilities : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setUtilities(value); setEntered(previous => ({ ...previous, utilities: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="parking" className="block text-sm font-medium">Parking</label>
              <input id="parking"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.parking ? parking : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setParking(value); setEntered(previous => ({ ...previous, parking: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="renter-apos-s-insurance" className="block text-sm font-medium">Renter&apos;s Insurance</label>
              <input id="renter-apos-s-insurance"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.rentersInsurance ? rentersInsurance : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setRentersInsurance(value); setEntered(previous => ({ ...previous, rentersInsurance: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="commute-transit" className="block text-sm font-medium">Commute / Transit</label>
              <input id="commute-transit"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.commute ? commute : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setCommute(value); setEntered(previous => ({ ...previous, commute: e.target.value !== "" })); }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="other-monthly-housing-costs" className="block text-sm font-medium">Other Monthly Housing Costs</label>
              <input id="other-monthly-housing-costs"
                type="number"
                className="field mt-1 w-full rounded-xl border px-3 py-2"
                value={entered.otherHousing ? otherHousing : ""}
                onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setOtherHousing(value); setEntered(previous => ({ ...previous, otherHousing: e.target.value !== "" })); }}
              />
              <p className="mt-1 text-xs text-gray-500">
                Example: storage, pet rent, amenity fee, or furniture rental.
              </p>
            </div>
          </div>
        </section>

        {!ready && <section className="rounded-3xl border bg-white p-6 text-sm text-gray-600">Enter all scenario amounts to see a comparison. Enter zero for costs that do not apply.</section>}
        <section hidden={!ready} className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
          <h2 className="text-lg font-semibold">Results</h2>
          <p className="mt-1 text-sm text-gray-600">
            A simple housing affordability snapshot based on your BAH.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Monthly BAH</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(bah ?? 0)}</div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Total Housing Cost</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(totalHousingCost)}</div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Housing vs BAH</div>
              <div className="mt-3 text-2xl font-bold">
                {bah && bah > 0 ? `${(housingPctOfBah * 100).toFixed(0)}%` : "-"}
              </div>
              <div className="mt-1 text-xs text-gray-500">
                Percent of your BAH consumed by housing-related costs.
              </div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Leftover / Shortfall</div>
              <div
                className={`mt-3 text-2xl font-bold ${
                  leftover >= 0 ? "text-gray-900" : "text-red-600"
                }`}
              >
                {fmtUSD(leftover)}
              </div>
              <div className="mt-1 text-xs text-gray-500">
                Positive means you are under BAH. Negative means you are over.
              </div>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border bg-gray-50 p-6">
            <div className="text-sm font-medium">Housing Rating</div>
            <div className="mt-2 text-3xl font-bold">{rating.label}</div>
            <p className="mt-2 text-sm text-gray-600">{rating.description}</p>
          </div>

          <div className="mt-6 rounded-2xl border p-4">
            <div className="text-sm font-medium">Cost Breakdown</div>
            <div className="mt-4 space-y-3">
              {costRows.map((row) => (
                <div key={row.label} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{row.label}</span>
                  <span className="font-medium">{fmtUSD(row.value)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-2xl border bg-gray-50 p-4 text-xs text-gray-600">
            <div className="font-medium text-gray-900">Important note</div>
            <p className="mt-1">
              This tool is meant to help you think through whether a place fits
              your BAH comfortably. It does not replace your full monthly budget.
              A place can fit inside BAH and still be too expensive once the rest
              of your spending is considered. The BAH figure shown here is an
              estimate — always verify your rate with the official Department of
              War BAH calculator and your LES before signing a lease.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
