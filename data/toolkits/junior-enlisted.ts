import type { Toolkit } from "./types";
import { resources } from "./resources";

export const juniorEnlisted: Toolkit = {
  "slug": "junior-enlisted",
  "title": "Your First Duty Station",
  "subtitle": "A practical starting plan for enlisted members: understand your paycheck, cover the basics, and build breathing room.",
  "sections": [
    {
      "type": "checklist",
      "id": "paycheck",
      "title": "1. Get your paycheck and housing right",
      "items": [
        {
          "id": "les",
          "text": "Check your first full LES",
          "detail": "Confirm grade, service dates, allowances, taxes, meal deductions, allotments, and deposits. Gross pay is not take-home pay. Bring discrepancies to your unit's personnel or finance office.",
          "links": [
            resources.myPay,
            resources.les
          ]
        },
        {
          "id": "housing",
          "text": "Confirm where you are authorized to live",
          "detail": "Ask about barracks or government housing requirements before signing a lease. BAS does not necessarily mean all meal costs disappear, and BAH is not automatic permission to move off base.",
          "links": [
            resources.bah
          ]
        },
        {
          "id": "budget",
          "text": "Build a budget from actual deposits",
          "detail": "Enter rent if applicable, food, phone, transportation, minimum debt payments, and savings. Compare the calculator estimate with your LES before making a recurring commitment.",
          "links": [
            resources.pay,
            resources.budget
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "first-month",
      "title": "2. In the first month",
      "items": [
        {
          "id": "buffer",
          "text": "Start a cash buffer and automate a manageable amount",
          "detail": "Choose a first savings goal based on your own bills and likely surprises. Schedule transfers after payday, leaving enough in checking to avoid overdrafts."
        },
        {
          "id": "debt",
          "text": "List debts and set payment reminders",
          "detail": "Record interest rates and minimums. Pay required minimums on time, then choose where extra payments do the most good. Check military protections for eligible pre-service debt.",
          "links": [
            resources.scra,
            resources.counseling
          ]
        },
        {
          "id": "tsp",
          "text": "Confirm your TSP election and investments",
          "detail": "Check what payroll is actually withholding and where TSP invests it. If you are under BRS, confirm when matching begins and plan to contribute enough to receive the full available match when eligible.",
          "links": [
            resources.tspGuide,
            resources.brs
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "before-buying",
      "title": "3. Before a large purchase",
      "items": [
        {
          "id": "car",
          "text": "Compare the total cost of transportation",
          "detail": "Get an insurance quote and compare purchase price, APR, loan term, fuel, repairs, and fees. Ask for an out-the-door price and compare financing before visiting a dealer.",
          "links": [
            resources.car
          ]
        },
        {
          "id": "housing-costs",
          "text": "Stress-test any housing or payment commitment",
          "detail": "Leave room for utilities, moves, emergencies, and savings. A lender's approval is not the same as a comfortable monthly payment.",
          "links": [
            resources.housing,
            resources.budget
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "maintain",
      "title": "4. Keep it working",
      "items": [
        {
          "id": "beneficiaries",
          "text": "Review insurance and beneficiaries",
          "detail": "Check SGLI and TSP beneficiaries and store your account recovery information securely.",
          "links": [
            resources.insurance,
            resources.tsp
          ]
        },
        {
          "id": "raises",
          "text": "Review the plan after a raise or life change",
          "detail": "Confirm the new pay on your LES, then decide how much goes to savings or debt before adding expenses. Use free financial counseling if you need help getting started.",
          "links": [
            resources.counseling
          ]
        }
      ]
    }
  ]
};
