import type { Toolkit } from "./types";
import { resources } from "./resources";

export const justMarried: Toolkit = {
  "slug": "just-married",
  "title": "Getting Married",
  "subtitle": "Before the wedding or just after it: put your household plan, benefits, and financial records in order.",
  "sections": [
    {
      "type": "checklist",
      "id": "plan",
      "title": "1. Before the wedding: make a shared plan",
      "items": [
        {
          "id": "money-conversation",
          "text": "Put both financial pictures on the table",
          "detail": "List take-home income, debts, minimum payments, savings, and any family obligations. Agree on a wedding budget and how much cash you want left afterward."
        },
        {
          "id": "household-budget",
          "text": "Build a budget for life together",
          "detail": "Include housing, insurance, transportation, debt payments, and a possible gap in your spouse's income. Choose joint, separate, or mixed accounts; agree who pays each bill and when you will review the plan.",
          "links": [
            resources.budget,
            resources.counseling
          ]
        },
        {
          "id": "gather-records",
          "text": "Prepare your paperwork and appointments",
          "detail": "Plan to obtain the official marriage certificate after the wedding. Check the ID card office's document requirements for your spouse and any stepchildren before booking; gather identity and Social Security documents.",
          "links": [
            resources.idCard,
            resources.marriageHealth
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "benefits",
      "title": "2. After the wedding: activate benefits",
      "items": [
        {
          "id": "deers",
          "text": "Register your spouse in DEERS",
          "detail": "Visit an ID card office with the required documents. Update personnel and emergency contact records through your unit as well; a DEERS update is not a substitute for every other update.",
          "links": [
            resources.idCard
          ]
        },
        {
          "id": "health",
          "text": "Make TRICARE elections within 90 days of marriage",
          "detail": "After DEERS registration, enroll or change coverage through the appropriate TRICARE channel. Confirm the effective date before ending other insurance. Check dental enrollment separately.",
          "links": [
            resources.marriageHealth
          ]
        },
        {
          "id": "pay",
          "text": "Submit the marriage documents to personnel and finance",
          "detail": "Ask which housing allowance changes apply, their effective date, and whether you need housing approval. Confirm the change on your LES before treating the increase as spendable income.",
          "links": [
            resources.bah,
            resources.myPay
          ]
        },
        {
          "id": "dual-military",
          "text": "If you are both military, confirm each person's entitlement",
          "detail": "Two active-duty spouses do not become each other's BAH dependents. Without other dependents, eligible members generally receive the without-dependent rate. Have finance review children, separate stations, or mixed active/reserve status.",
          "links": [
            resources.bah
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "protect",
      "title": "3. Protect your household",
      "items": [
        {
          "id": "insurance",
          "text": "Review life insurance and beneficiaries",
          "detail": "Review your SGLI beneficiary and coverage in SOES, and check spouse coverage under FSGLI. Review TSP beneficiaries separately; updating one system does not update the other.",
          "links": [
            resources.insurance,
            resources.tsp
          ]
        },
        {
          "id": "legal",
          "text": "Review wills and account access",
          "detail": "Ask legal assistance about wills and any powers of attorney you actually need. Check bank beneficiaries, emergency contacts, and who can pay bills during a deployment.",
          "links": [
            resources.legal
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "review",
      "title": "4. Within the first month: check the numbers",
      "items": [
        {
          "id": "tax",
          "text": "Recheck withholding using both incomes",
          "detail": "Use the IRS estimator before changing payroll withholding. Review filing options and any legal name change. If either spouse has income-driven student loan payments, compare the tax and repayment effects together.",
          "links": [
            resources.withholding,
            resources.marriageTax,
            resources.loansGuide
          ]
        },
        {
          "id": "first-paycheck",
          "text": "Reconcile the first updated LES and household budget",
          "detail": "Compare expected allowances, deductions, and deposits with what arrived. Keep any unexplained overpayment aside and ask finance to review it. Schedule a monthly money check-in and automate an affordable savings amount.",
          "links": [
            resources.pay,
            resources.budget
          ]
        }
      ]
    }
  ]
};
