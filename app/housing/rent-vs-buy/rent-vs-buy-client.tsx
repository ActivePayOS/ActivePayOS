"use client";

import { useMemo, useState } from "react";

function fmtUSD(v: number | null | undefined) {
  return typeof v === "number" && Number.isFinite(v)
    ? new Intl.NumberFormat("en-US", {
        style: "currency",
        currency: "USD",
        maximumFractionDigits: 2,
      }).format(v)
    : "-";
}

function fmtPct(v: number | null | undefined) {
  return typeof v === "number" && Number.isFinite(v) ? `${v.toFixed(1)}%` : "-";
}

function monthlyMortgagePayment(principal: number, annualRate: number, years: number) {
  const monthlyRate = annualRate / 100 / 12;
  const n = years * 12;

  if (principal <= 0 || n <= 0) return 0;
  if (monthlyRate === 0) return principal / n;

  return (
    (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
    (Math.pow(1 + monthlyRate, n) - 1)
  );
}

function remainingBalance(
  principal: number,
  annualRate: number,
  years: number,
  monthsPaid: number
) {
  const monthlyRate = annualRate / 100 / 12;
  const n = years * 12;

  if (principal <= 0 || n <= 0) return 0;
  if (monthsPaid <= 0) return principal;
  if (monthsPaid >= n) return 0;

  if (monthlyRate === 0) {
    const paid = (principal / n) * monthsPaid;
    return Math.max(principal - paid, 0);
  }

  const payment = monthlyMortgagePayment(principal, annualRate, years);

  return (
    principal * Math.pow(1 + monthlyRate, monthsPaid) -
    payment * ((Math.pow(1 + monthlyRate, monthsPaid) - 1) / monthlyRate)
  );
}

function getRecommendation({
  yearsAtStation,
  netBuyCost,
  totalRentCost,
  netRentalCashflow,
  keepAsRental,
}: {
  yearsAtStation: number;
  netBuyCost: number;
  totalRentCost: number;
  netRentalCashflow: number;
  keepAsRental: boolean;
}) {
  const diff = netBuyCost - totalRentCost;

  if (yearsAtStation < 3 && !keepAsRental) {
    return {
      label: "Rent usually safer",
      desc: "Short timelines often make buying harder to justify once closing costs and selling costs are included.",
    };
  }

  if (diff < -15000) {
    return {
      label: "Buying may make sense",
      desc: "In this model, buying looks meaningfully better than renting over your timeline.",
    };
  }

  if (diff > 15000) {
    return {
      label: "Rent likely cleaner",
      desc: "In this model, renting looks meaningfully cheaper after accounting for costs and recovered equity.",
    };
  }

  if (keepAsRental && netRentalCashflow >= 0) {
    return {
      label: "Could go either way",
      desc: "Buying may still work if you want to hold the property and the rental numbers stay healthy.",
    };
  }

  return {
    label: "Could go either way",
    desc: "This looks close enough that timeline, reserves, repairs, and your willingness to manage risk matter a lot.",
  };
}

export default function RentVsBuyClient() {
  const [entered, setEntered] = useState<Record<string, boolean>>({});
  const [homePrice, setHomePrice] = useState(0);
  const [downPayment, setDownPayment] = useState(0);
  const [interestRate, setInterestRate] = useState(0);
  const [loanTermYears, setLoanTermYears] = useState(0);

  const [propertyTaxMonthly, setPropertyTaxMonthly] = useState(0);
  const [homeInsuranceMonthly, setHomeInsuranceMonthly] = useState(0);
  const [hoaMonthly, setHoaMonthly] = useState(0);
  const [maintenanceMonthly, setMaintenanceMonthly] = useState(0);

  const [closingCostsBuy, setClosingCostsBuy] = useState(0);
  const [sellingCostPct, setSellingCostPct] = useState(0);
  const [annualAppreciationPct, setAnnualAppreciationPct] = useState(0);

  const [yearsAtStation, setYearsAtStation] = useState(0);
  const [comparableRent, setComparableRent] = useState(0);

  const [keepAsRental, setKeepAsRental] = useState(false);
  const [futureMonthlyRent, setFutureMonthlyRent] = useState(0);
  const [vacancyPct, setVacancyPct] = useState(0);
  const [managementPct, setManagementPct] = useState(0);
  const [rentalMaintenanceMonthly, setRentalMaintenanceMonthly] = useState(0);

  const loanPrincipal = Math.max(homePrice - downPayment, 0);
  const monthsHeld = Math.max(Math.round(yearsAtStation * 12), 0);

  const mortgagePayment = useMemo(
    () => monthlyMortgagePayment(loanPrincipal, interestRate, loanTermYears),
    [loanPrincipal, interestRate, loanTermYears]
  );

  const remainingLoanBalance = useMemo(
    () => remainingBalance(loanPrincipal, interestRate, loanTermYears, monthsHeld),
    [loanPrincipal, interestRate, loanTermYears, monthsHeld]
  );

  const principalPaidDown = Math.max(loanPrincipal - remainingLoanBalance, 0);

  const monthlyOwnerCost =
    mortgagePayment +
    propertyTaxMonthly +
    homeInsuranceMonthly +
    hoaMonthly +
    maintenanceMonthly;

  const totalRentCost = comparableRent * monthsHeld;

  const estimatedFutureHomeValue =
    homePrice * Math.pow(1 + annualAppreciationPct / 100, yearsAtStation);

  const estimatedSellingCosts = estimatedFutureHomeValue * (sellingCostPct / 100);

  const grossEquityAtSale =
    estimatedFutureHomeValue - remainingLoanBalance - estimatedSellingCosts;

  const recoveredEquity = grossEquityAtSale; // Negative equity is a closing liability, not zero cost.

  const cashOutflowsBuy =
    (monthlyOwnerCost - mortgagePayment) * monthsHeld + mortgagePayment * Math.min(monthsHeld, loanTermYears * 12) + closingCostsBuy + downPayment;

  const netBuyCost = cashOutflowsBuy - recoveredEquity;

  const effectiveGrossRent =
    futureMonthlyRent * (1 - vacancyPct / 100);

  const propertyManagementMonthly =
    effectiveGrossRent * (managementPct / 100);

  const rentalPITIAndOps =
    mortgagePayment +
    propertyTaxMonthly +
    homeInsuranceMonthly +
    hoaMonthly +
    rentalMaintenanceMonthly +
    propertyManagementMonthly;

  const netRentalCashflow = effectiveGrossRent - rentalPITIAndOps;

  const recommendation = getRecommendation({
    yearsAtStation,
    netBuyCost,
    totalRentCost,
    netRentalCashflow,
    keepAsRental,
  });

  const difference = netBuyCost - totalRentCost;

  const ready = ["homePrice", "downPayment", "interestRate", "loanTermYears", "propertyTaxMonthly", "homeInsuranceMonthly", "hoaMonthly", "maintenanceMonthly", "closingCostsBuy", "sellingCostPct", "annualAppreciationPct", "yearsAtStation", "comparableRent"].every(key => entered[key]) && (!keepAsRental || ["futureMonthlyRent", "vacancyPct", "managementPct", "rentalMaintenanceMonthly"].every(key => entered[key])) && homePrice > 0 && downPayment >= 0 && downPayment <= homePrice && interestRate >= 0 && loanTermYears > 0 && yearsAtStation > 0 && [homePrice, downPayment, interestRate, loanTermYears, propertyTaxMonthly, homeInsuranceMonthly, hoaMonthly, maintenanceMonthly, closingCostsBuy, sellingCostPct, yearsAtStation, comparableRent, futureMonthlyRent, vacancyPct, managementPct, rentalMaintenanceMonthly].every(value => value >= 0) && annualAppreciationPct > -100 && sellingCostPct <= 100 && vacancyPct <= 100 && managementPct <= 100;

  return (
    <main className="mx-auto max-w-6xl space-y-8 p-6 md:p-10">
      <header className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight">Rent vs Buy</h1>
        <p className="mt-2 text-sm text-gray-600">
          Compare renting versus buying with more context: equity built, selling
          costs, appreciation assumptions, and the option to keep the property as a rental later.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
          <h2 className="text-lg font-semibold">Inputs</h2>
          <p className="mt-1 text-sm text-gray-600">
            This is still a planning tool, not a perfect underwriting model. The goal is cleaner judgment.
          </p>

          <div className="mt-6 grid gap-4">
            <div>
              <label htmlFor="home-price" className="block text-sm font-medium">Home Price</label>
              <input id="home-price"
                type="number"
                className="field mt-1 w-full rounded-xl border px-3 py-2"
                value={entered.homePrice ? homePrice : ""}
                onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setHomePrice(value); setEntered(previous => ({ ...previous, homePrice: e.target.value !== "" })); }}
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="down-payment" className="block text-sm font-medium">Down Payment</label>
              <input id="down-payment"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.downPayment ? downPayment : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setDownPayment(value); setEntered(previous => ({ ...previous, downPayment: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="interest-rate" className="block text-sm font-medium">Interest Rate (%)</label>
              <input id="interest-rate"
                  type="number"
                  step="0.01"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.interestRate ? interestRate : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setInterestRate(value); setEntered(previous => ({ ...previous, interestRate: e.target.value !== "" })); }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="loan-term-years" className="block text-sm font-medium">Loan Term (Years)</label>
              <select id="loan-term-years"
                className="field mt-1 w-full rounded-xl border px-3 py-2"
                value={entered.loanTermYears ? loanTermYears : ""}
                onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setLoanTermYears(value); setEntered(previous => ({ ...previous, loanTermYears: e.target.value !== "" })); }}
              >
                <option value="">Select term</option>
                <option value={15}>15</option>
                <option value={20}>20</option>
                <option value={30}>30</option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="property-tax-month" className="block text-sm font-medium">Property Tax / Month</label>
              <input id="property-tax-month"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.propertyTaxMonthly ? propertyTaxMonthly : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setPropertyTaxMonthly(value); setEntered(previous => ({ ...previous, propertyTaxMonthly: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="home-insurance-month" className="block text-sm font-medium">Home Insurance / Month</label>
              <input id="home-insurance-month"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.homeInsuranceMonthly ? homeInsuranceMonthly : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setHomeInsuranceMonthly(value); setEntered(previous => ({ ...previous, homeInsuranceMonthly: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="hoa-month" className="block text-sm font-medium">HOA / Month</label>
              <input id="hoa-month"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.hoaMonthly ? hoaMonthly : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setHoaMonthly(value); setEntered(previous => ({ ...previous, hoaMonthly: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="maintenance-reserve-month" className="block text-sm font-medium">Maintenance Reserve / Month</label>
              <input id="maintenance-reserve-month"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.maintenanceMonthly ? maintenanceMonthly : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setMaintenanceMonthly(value); setEntered(previous => ({ ...previous, maintenanceMonthly: e.target.value !== "" })); }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="buying-closing-costs" className="block text-sm font-medium">Buying Closing Costs</label>
              <input id="buying-closing-costs"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.closingCostsBuy ? closingCostsBuy : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setClosingCostsBuy(value); setEntered(previous => ({ ...previous, closingCostsBuy: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="selling-cost" className="block text-sm font-medium">Selling Cost (%)</label>
              <input id="selling-cost"
                  type="number"
                  step="0.1"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.sellingCostPct ? sellingCostPct : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setSellingCostPct(value); setEntered(previous => ({ ...previous, sellingCostPct: e.target.value !== "" })); }}
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="expected-years-at-station" className="block text-sm font-medium">Expected Years at Station</label>
              <input id="expected-years-at-station"
                  type="number"
                  step="0.5"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.yearsAtStation ? yearsAtStation : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setYearsAtStation(value); setEntered(previous => ({ ...previous, yearsAtStation: e.target.value !== "" })); }}
                />
              </div>

              <div>
                <label htmlFor="comparable-monthly-rent" className="block text-sm font-medium">Comparable Monthly Rent</label>
              <input id="comparable-monthly-rent"
                  type="number"
                  className="field mt-1 w-full rounded-xl border px-3 py-2"
                  value={entered.comparableRent ? comparableRent : ""}
                  onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setComparableRent(value); setEntered(previous => ({ ...previous, comparableRent: e.target.value !== "" })); }}
                />
              </div>
            </div>

            <div>
              <label htmlFor="annual-appreciation-assumption" className="block text-sm font-medium">Annual Appreciation Assumption (%)</label>
              <input id="annual-appreciation-assumption"
                type="number"
                step="0.1"
                className="field mt-1 w-full rounded-xl border px-3 py-2"
                value={entered.annualAppreciationPct ? annualAppreciationPct : ""}
                onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setAnnualAppreciationPct(value); setEntered(previous => ({ ...previous, annualAppreciationPct: e.target.value !== "" })); }}
              />
              <p className="mt-1 text-xs text-gray-500">
                Keep this conservative. You can even set it to 0% as a stress test.
              </p>
            </div>

            <div className="rounded-2xl border bg-gray-50 p-4">
              <label className="flex items-center gap-2 text-sm font-medium">
                <input
                  type="checkbox"
                  className="h-4 w-4"
                  checked={keepAsRental}
                  onChange={(e) => setKeepAsRental(e.target.checked)}
                />
                I may keep this property as a rental after I PCS
              </label>

              {keepAsRental && (
                <div className="mt-4 grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="expected-monthly-rent" className="block text-sm font-medium">Expected Monthly Rent</label>
              <input id="expected-monthly-rent"
                      type="number"
                      className="field mt-1 w-full rounded-xl border px-3 py-2"
                      value={entered.futureMonthlyRent ? futureMonthlyRent : ""}
                      onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setFutureMonthlyRent(value); setEntered(previous => ({ ...previous, futureMonthlyRent: e.target.value !== "" })); }}
                    />
                  </div>

                  <div>
                    <label htmlFor="vacancy" className="block text-sm font-medium">Vacancy (%)</label>
              <input id="vacancy"
                      type="number"
                      step="0.1"
                      className="field mt-1 w-full rounded-xl border px-3 py-2"
                      value={entered.vacancyPct ? vacancyPct : ""}
                      onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setVacancyPct(value); setEntered(previous => ({ ...previous, vacancyPct: e.target.value !== "" })); }}
                    />
                  </div>

                  <div>
                    <label htmlFor="property-management" className="block text-sm font-medium">Property Management (%)</label>
              <input id="property-management"
                      type="number"
                      step="0.1"
                      className="field mt-1 w-full rounded-xl border px-3 py-2"
                      value={entered.managementPct ? managementPct : ""}
                      onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setManagementPct(value); setEntered(previous => ({ ...previous, managementPct: e.target.value !== "" })); }}
                    />
                  </div>

                  <div>
                    <label htmlFor="rental-maintenance-month" className="block text-sm font-medium">Rental Maintenance / Month</label>
              <input id="rental-maintenance-month"
                      type="number"
                      className="field mt-1 w-full rounded-xl border px-3 py-2"
                      value={entered.rentalMaintenanceMonthly ? rentalMaintenanceMonthly : ""}
                      onChange={(e) => { const value = Number(e.target.value); if (!Number.isFinite(value)) return; setRentalMaintenanceMonthly(value); setEntered(previous => ({ ...previous, rentalMaintenanceMonthly: e.target.value !== "" })); }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>

        {!ready && <section className="rounded-3xl border bg-white p-6 text-sm text-gray-600">Enter all scenario amounts to see a comparison. Enter zero for costs that do not apply.</section>}
        <section hidden={!ready} className="rounded-3xl border bg-white p-6 md:p-8 shadow-sm">
          <h2 className="text-lg font-semibold">Results</h2>
          <p className="mt-1 text-sm text-gray-600">
            A more realistic comparison that gives buying credit for equity built.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Loan Principal</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(loanPrincipal)}</div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Mortgage Payment</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(mortgagePayment)}</div>
              <div className="mt-1 text-xs text-gray-500">Principal + interest</div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Monthly Owner Cost</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(monthlyOwnerCost)}</div>
              <div className="mt-1 text-xs text-gray-500">
                Mortgage + tax + insurance + HOA + maintenance
              </div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Monthly Rent</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(comparableRent)}</div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Principal Paid Down</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(principalPaidDown)}</div>
              <div className="mt-1 text-xs text-gray-500">
                Equity built from paying down the loan over your timeline
              </div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Estimated Future Home Value</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(estimatedFutureHomeValue)}</div>
              <div className="mt-1 text-xs text-gray-500">
                Based on your appreciation assumption of {fmtPct(annualAppreciationPct)}
              </div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Net Equity at Sale</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(recoveredEquity)}</div>
              <div className="mt-1 text-xs text-gray-500">
                After estimated selling costs and remaining loan balance; negative equity requires cash at closing
              </div>
            </div>

            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Net Buy Cost</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(netBuyCost)}</div>
              <div className="mt-1 text-xs text-gray-500">
                Cash outflows minus recovered equity
              </div>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border p-4">
              <div className="text-sm font-medium">Total Rent Cost</div>
              <div className="mt-3 text-2xl font-bold">{fmtUSD(totalRentCost)}</div>
              <div className="mt-1 text-xs text-gray-500">
                Over {yearsAtStation} year{yearsAtStation === 1 ? "" : "s"}
              </div>
            </div>

            {keepAsRental && (
              <div className="rounded-2xl border p-4">
                <div className="text-sm font-medium">Estimated Rental Cash Flow</div>
                <div className="mt-3 text-2xl font-bold">{fmtUSD(netRentalCashflow)}</div>
                <div className="mt-1 text-xs text-gray-500">
                  Expected rent after vacancy minus mortgage, tax, insurance, HOA,
                  maintenance, and management
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 rounded-3xl border bg-gray-50 p-6">
            <div className="text-sm font-medium">Recommendation</div>
            <div className="mt-2 text-3xl font-bold">{recommendation.label}</div>
            <p className="mt-2 text-sm text-gray-600">{recommendation.desc}</p>
            <p className="mt-2 text-sm text-gray-600">
              Difference over your timeline: {fmtUSD(Math.abs(difference))}{" "}
              {difference > 0
                ? "more net cost to buy than rent"
                : difference < 0
                ? "less net cost to buy than rent"
                : "difference"}.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border bg-gray-50 p-4 text-xs text-gray-600">
            <div className="font-medium text-gray-900">Important note</div>
            <p className="mt-1">
              This is a planning tool for educational purposes only. It is not
              financial, tax, legal, or lending advice. Use it to frame the
              decision, then pressure-test the deal with a lender, agent, or
              other qualified professional before buying. Small changes in rate,
              repairs, appreciation, selling costs, or time at station can
              materially change the result.
            </p>
          </div>

          <div className="mt-6 rounded-2xl border p-4">
            <div className="text-sm font-medium">What to ask before buying</div>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-gray-600">
              <li>How long do I realistically expect to stay here?</li>
              <li>Do I still like the deal if appreciation is 0%?</li>
              <li>Can I cover repairs and closing costs without draining my emergency fund?</li>
              <li>If I PCS, would this still work as a rental after vacancy and maintenance?</li>
              <li>Have I seen the full lender estimate, not just the headline rate?</li>
            </ul>
          </div>
        </section>
      </div>
    </main>
  );
}
