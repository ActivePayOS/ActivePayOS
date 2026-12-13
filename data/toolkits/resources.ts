import type { ToolkitAction } from "./types";

// Public guidance pages are preferred to deep links inside authenticated portals.
export const resources = {
  "pay": {
    "label": "Estimate your military pay",
    "href": "/"
  },
  "budget": {
    "label": "Build your household budget",
    "href": "/budget"
  },
  "wealth": {
    "label": "Project savings and retirement",
    "href": "/toolkits/wealth-projector"
  },
  "tspGuide": {
    "label": "Follow the TSP setup checklist",
    "href": "/toolkits/retirement-tsp"
  },
  "loansGuide": {
    "label": "Review your student loan plan",
    "href": "/toolkits/student-loans"
  },
  "pcs": {
    "label": "Estimate PCS costs",
    "href": "/pcs"
  },
  "housing": {
    "label": "Compare housing options",
    "href": "/housing"
  },
  "idCard": {
    "label": "Find an ID card office / book an appointment",
    "href": "https://idco.dmdc.osd.mil/idco/",
    "note": "DMDC · Appointment portal"
  },
  "marriageHealth": {
    "label": "TRICARE: enroll after marriage",
    "href": "https://www.tricare.mil/LifeEvents/Marriage",
    "note": "TRICARE · Documents, eligibility, and the 90-day window"
  },
  "bah": {
    "label": "Check BAH eligibility and rules",
    "href": "https://www.travel.dod.mil/Allowances/Basic-Allowance-for-Housing/",
    "note": "DTMO · Housing allowance guidance"
  },
  "insurance": {
    "label": "Review SGLI and FSGLI in SOES",
    "href": "https://www.va.gov/resources/manage-your-sgli-or-fsgli-policy-online-with-soes/",
    "note": "VA · Instructions for accessing SOES through milConnect"
  },
  "tsp": {
    "label": "Manage your TSP account",
    "href": "https://www.tsp.gov/",
    "note": "TSP · Sign in for investments and beneficiaries"
  },
  "withholding": {
    "label": "Check federal tax withholding",
    "href": "https://www.irs.gov/individuals/tax-withholding-estimator",
    "note": "IRS · Have both spouses' pay statements ready"
  },
  "marriageTax": {
    "label": "IRS: tax steps after marriage",
    "href": "https://www.irs.gov/newsroom/marriage-means-making-changes-before-next-filing-season",
    "note": "IRS · Filing status and name changes"
  },
  "legal": {
    "label": "Find military legal assistance",
    "href": "https://www.militaryonesource.mil/benefits/legal-assistance-for-service-members-and-families/",
    "note": "Military OneSource · Wills, powers of attorney, and legal help"
  },
  "counseling": {
    "label": "Get free financial counseling",
    "href": "https://www.militaryonesource.mil/benefits/financial-counseling/",
    "note": "Military OneSource · Help building a plan"
  },
  "myPay": {
    "label": "Open myPay",
    "href": "https://mypay.dfas.mil/",
    "note": "DFAS · Sign-in required for pay records and elections"
  },
  "les": {
    "label": "Learn to read your LES",
    "href": "https://www.militaryonesource.mil/financial-legal/personal-finance/les-leave-and-earnings-statement/",
    "note": "Military OneSource · Entitlements, deductions, and net pay"
  },
  "brs": {
    "label": "Understand BRS contributions",
    "href": "https://militarypay.defense.gov/BlendedRetirement/",
    "note": "Military Compensation · Retirement system overview"
  },
  "car": {
    "label": "Compare the full cost of a car",
    "href": "https://www.militaryconsumer.gov/spend/car-shopping/buying-car",
    "note": "Military Consumer · Price, financing, and vehicle history"
  },
  "scra": {
    "label": "Check SCRA rights and request steps",
    "href": "https://www.justice.gov/servicemembers/know-your-rights-guide-servicemembers-civil-relief-act",
    "note": "Department of Justice · Interest and lease protections"
  },
  "move": {
    "label": "Plan your move and find support",
    "href": "https://www.militaryonesource.mil/moving-pcs/",
    "note": "Military OneSource · Moving checklist and transportation resources"
  },
  "dla": {
    "label": "Check dislocation allowance eligibility",
    "href": "https://www.militaryonesource.mil/benefits/military-dislocation-allowance/",
    "note": "Military OneSource · Includes first-duty-station exceptions"
  },
  "jtr": {
    "label": "Check current travel allowances",
    "href": "https://www.travel.dod.mil/Policy-Regulations/Joint-Travel-Regulations/",
    "note": "DTMO · Official travel rules"
  },
  "moveClaims": {
    "label": "Moving FAQs: delivery and claims",
    "href": "https://www.militaryonesource.mil/moving-pcs/plan-to-move/military-pcs-moving-faqs/",
    "note": "Military OneSource · Shipment problems and claim steps"
  },
  "sdp": {
    "label": "Check Savings Deposit Program eligibility",
    "href": "https://www.dfas.mil/MilitaryMembers/sdp/",
    "note": "DFAS · Eligible locations, deposits, and withdrawals"
  },
  "militaryTax": {
    "label": "Review military tax rules",
    "href": "https://www.irs.gov/individuals/military",
    "note": "IRS · Combat-zone tax treatment and filing guidance"
  },
  "studentAid": {
    "label": "Sign in to view federal loans",
    "href": "https://studentaid.gov/",
    "note": "Federal Student Aid · Loan types, balances, and servicers"
  },
  "pslf": {
    "label": "Check PSLF eligibility and certify employment",
    "href": "https://studentaid.gov/manage-loans/forgiveness-cancellation/public-service",
    "note": "Federal Student Aid · Requirements and PSLF Help Tool"
  },
  "repayment": {
    "label": "Compare current repayment plans",
    "href": "https://studentaid.gov/articles/repayment-calculator/",
    "note": "Federal Student Aid · Opens the guide to its repayment calculator"
  },
  "militaryLoans": {
    "label": "Check military student loan benefits",
    "href": "https://studentaid.gov/understand-aid/types/military",
    "note": "Federal Student Aid · Military repayment and relief options"
  }
} satisfies Record<string, ToolkitAction>;
