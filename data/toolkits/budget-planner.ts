import type { Toolkit } from "./types";
import { resources } from "./resources";

export const budgetPlanner: Toolkit = {
  "slug": "budget-planner",
  "title": "Build Your Budget",
  "subtitle": "Turn your paycheck into a monthly plan, then check that it works with the money actually reaching your account.",
  "sections": [
    {
      "type": "checklist",
      "id": "gather",
      "title": "1. Gather your numbers",
      "items": [
        {
          "id": "income",
          "text": "Collect a recent LES and account deposits",
          "detail": "List take-home pay and other reliable household income. Separate temporary pays or one-time reimbursements from recurring income.",
          "links": [
            resources.myPay,
            resources.les
          ]
        },
        {
          "id": "spending",
          "text": "List bills, debts, and irregular expenses",
          "detail": "Include utilities, insurance, subscriptions, minimum loan payments, and annual or occasional costs divided into monthly amounts. Choose a realistic savings target."
        }
      ]
    },
    {
      "type": "checklist",
      "id": "build",
      "title": "2. Build the plan",
      "items": [
        {
          "id": "transfer",
          "text": "Estimate military pay and send it to Budget",
          "detail": "Enter grade, service, location, housing status, and deductions in Pay Calculator, then use Send to Budget. Confirm the imported amounts against your LES.",
          "links": [
            resources.pay
          ]
        },
        {
          "id": "balance",
          "text": "Allocate income without counting deductions twice",
          "detail": "In Budget Builder, review imported pay, deductions, and spending rows before adding household income or bills. Check that TSP, taxes, and insurance already deducted from pay are not charged a second time.",
          "links": [
            resources.budget
          ]
        },
        {
          "id": "adjust",
          "text": "Make room for the month you actually expect",
          "detail": "Fund essentials and required payments, then reserve money for irregular expenses and savings. If the plan is short, adjust flexible spending or commitments before relying on a credit card."
        }
      ]
    },
    {
      "type": "checklist",
      "id": "use",
      "title": "3. Put it into practice",
      "items": [
        {
          "id": "automate",
          "text": "Match payments and transfers to paydays",
          "detail": "A balanced monthly total can still leave you short before payday. Keep a checking cushion and review due dates."
        },
        {
          "id": "export",
          "text": "Save a copy and review it with your household",
          "detail": "Use the Budget Builder's export controls for a shareable copy. Check the exported totals against the plan you built. Your saved browser plan stays on this device.",
          "links": [
            resources.budget
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "review",
      "title": "4. Review after a full month",
      "items": [
        {
          "id": "actuals",
          "text": "Compare the plan with actual transactions",
          "detail": "Update categories that were unrealistic and account for upcoming bills. Repeat after marriage, PCS, promotion, or changes in household income.",
          "links": [
            resources.counseling
          ]
        }
      ]
    }
  ]
};
