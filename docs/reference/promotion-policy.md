# Published pay and promotion policy

Reviewed December 13, 2026.

Basic pay is taken from published government tables. All 594 cells of the 2026
dataset, plus the reduced E-1 rate, were compared with Schedule 8 of the
[2026 executive-order pay schedules](https://www.whitehouse.gov/wp-content/uploads/2025/12/2025PayTables.eo_.TABLES.pdf).
The independently extracted reference, effective date and PDF SHA-256 are in
`data/basepay/reference/2026-government-schedule.json`. The unit suite compares
every cell, including unavailable cells, rather than checking only sample rates.

Promotion eligibility is not an individual promotion effective date.
[10 USC 619](https://uscode.house.gov/us/usc/t10/s619/) distinguishes eligibility,
consideration, and selection; it is not a universal officer career schedule.
The [Navy's NAVADMIN 168/23 fact sheet](https://www.mynavyhr.navy.mil/Portals/55/Messages/NAVADMIN/FACT_SHEETS/Fact_Sheet_NAV_168_23.pdf)
also contradicts the former Navy E-4 exam/36-month assumption.

The application therefore does not infer future promotions from elapsed service,
statutory minima, generic branch schedules, or editable TIG overrides. Current
grade remains fixed. Published longevity steps still apply. No future annual
military pay raises are added to the published table. A constant-grade scenario
does not promise continued service or future entitlement.

The handoff preserves O-E, warrant and senior officer grades. Users must confirm
the pay grade and creditable service against their personnel record and LES.
Calendar anniversaries do not establish GI Bill, retirement, or continuation-pay
eligibility. Missing pay-table cells make the wealth result unavailable.

PCS cash-flow figures require orders or written finance/transportation estimates.
The travel-day reference follows [DTMO's published rule](https://www.travel.dod.mil/Travel-Transportation-Rates/Mileage-Rates/):
one day through 400 miles; above that, divide the total by 350 and add a day for
a remainder of at least 51 miles. Location and travel-date-specific allowances
are not inferred from a grade alone.

Pay update scripts accept HTTPS government sources only, preserve missing table
cells, and stop on ambiguous layouts or unverified effective years. A blocked
source is not permission to substitute a commercial mirror or guess a rate.

Investment returns and household expenses remain user planning inputs, not
government-approved forecasts. These checks do not certify an individual's LES,
tax withholding, service eligibility, or travel settlement.
