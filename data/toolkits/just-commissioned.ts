import type { Toolkit } from "./types";
import { resources } from "./resources";

export const justCommissioned: Toolkit = {
  "slug": "just-commissioned",
  "title": "Just Commissioned",
  "subtitle": "From commissioning to your first full paychecks: confirm entitlements, plan the move, and set up saving habits.",
  "sections": [
    {
      "type": "checklist",
      "id": "before-arrival",
      "title": "1. Before your first duty station",
      "items": [
        {
          "id": "cash",
          "text": "Plan for the gap before regular pay",
          "detail": "List travel, uniforms, deposits, loan payments, and bills due before your first full paycheck. Confirm reporting dates and travel authorization; keep a cash buffer."
        },
        {
          "id": "move",
          "text": "Get orders and moving entitlements reviewed",
          "detail": "Check whether the move is PCS or another travel category and which costs are authorized. Confirm first-duty-station DLA eligibility instead of assuming it will be paid.",
          "links": [
            resources.move,
            resources.dla
          ]
        },
        {
          "id": "pay",
          "text": "Estimate pay using your actual service history",
          "detail": "Enter grade and total creditable service. If prior enlisted or warrant service may qualify you for O-E rates, have personnel confirm eligibility rather than selecting the rate solely because you served before.",
          "links": [
            resources.pay
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "first-pay",
      "title": "2. When the first LES arrives",
      "items": [
        {
          "id": "les",
          "text": "Reconcile grade, service dates, and deductions",
          "detail": "Compare the estimate to the LES and actual deposit. Review housing, BAS, taxes, insurance, TSP, and allotments; report mismatches to personnel or finance.",
          "links": [
            resources.myPay,
            resources.les
          ]
        },
        {
          "id": "budget",
          "text": "Set your recurring budget before upgrading your lifestyle",
          "detail": "Use take-home income to plan housing, utilities, transportation, debt, and savings. Leave room for irregular expenses and future moves.",
          "links": [
            resources.budget,
            resources.housing
          ]
        },
        {
          "id": "loans",
          "text": "Review existing loans and any commissioning loan offer",
          "detail": "Compare APR, fees, repayment start date, total cost, and what the borrowed money would fund. Check military benefits for existing debts, and review PSLF before accelerating federal student loan payments.",
          "links": [
            resources.scra,
            resources.loansGuide
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "first-month",
      "title": "3. Set up savings and protection",
      "items": [
        {
          "id": "tsp",
          "text": "Confirm TSP contributions, tax treatment, and investments",
          "detail": "Make an affordable election in your service's payroll system, then review investments in TSP. Check BRS match eligibility based on service history; commissioning does not necessarily restart that timeline.",
          "links": [
            resources.tspGuide
          ]
        },
        {
          "id": "insurance",
          "text": "Review life insurance and beneficiaries",
          "detail": "Confirm SGLI coverage and beneficiaries, then review TSP beneficiaries separately. Update emergency contact records through your unit.",
          "links": [
            resources.insurance,
            resources.tsp
          ]
        },
        {
          "id": "automate",
          "text": "Automate bills and a cash reserve",
          "detail": "Schedule payments and savings around deposit dates. Choose an initial emergency fund target that covers your most likely surprise expenses.",
          "links": [
            resources.budget
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "ninety-days",
      "title": "4. After two or three full paychecks",
      "items": [
        {
          "id": "review",
          "text": "Replace estimates with your real expenses",
          "detail": "Review housing, travel, and debt costs after settling in. Adjust savings and TSP contributions to an amount you can sustain; revisit the plan after promotion or a move.",
          "links": [
            resources.wealth,
            resources.counseling
          ]
        }
      ]
    }
  ]
};
