import type { Toolkit } from "./types";
import { resources } from "./resources";

export const retirementTsp: Toolkit = {
  "slug": "retirement-tsp",
  "title": "TSP & Retirement",
  "subtitle": "Set contributions, choose investments, and keep your retirement plan aligned with your paycheck and service timeline.",
  "sections": [
    {
      "type": "checklist",
      "id": "confirm",
      "title": "1. Know your starting point",
      "items": [
        {
          "id": "system",
          "text": "Confirm your retirement system and match eligibility",
          "detail": "Check whether you are under BRS or a legacy system. For new BRS entrants, automatic 1% contributions start after 60 days and matching starts after two years; prior-service or opt-in situations can differ.",
          "links": [
            resources.brs
          ]
        },
        {
          "id": "cash",
          "text": "Choose a sustainable contribution amount",
          "detail": "Keep required bills and a cash reserve covered. When eligible for BRS matching, contributing at least 5% of basic pay each pay period earns the full available government contribution: 1% automatic plus up to 4% matching.",
          "links": [
            resources.budget,
            resources.brs
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "setup",
      "title": "2. Make two separate elections",
      "items": [
        {
          "id": "payroll",
          "text": "Set the contribution election through payroll",
          "detail": "Use myPay if your service uses DFAS, or your service's payroll system. Choose a percentage and Roth, Traditional, or a mix. Confirm the effective date and check the next LES.",
          "links": [
            resources.myPay
          ]
        },
        {
          "id": "tax",
          "text": "Understand what Roth and Traditional change",
          "detail": "Roth contributions are after tax; qualified withdrawals are tax-free. Traditional contributions generally defer income tax until withdrawal. Compare your current tax situation with expected retirement taxes; combat-zone pay has special treatment.",
          "links": [
            resources.tsp,
            resources.militaryTax
          ]
        },
        {
          "id": "investments",
          "text": "Sign in to TSP and review the investment choices",
          "detail": "Check both existing balances and where future contributions will go. Review fund information and the diversified Lifecycle options against your time horizon and risk tolerance; do not assume changing payroll also changes investments.",
          "links": [
            resources.tsp
          ]
        },
        {
          "id": "beneficiaries",
          "text": "Review beneficiaries separately",
          "detail": "Confirm who should receive the account and revisit the designation after marriage, divorce, a birth, or another family change.",
          "links": [
            resources.tsp
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "pace",
      "title": "3. Keep contributions on track",
      "items": [
        {
          "id": "limits",
          "text": "Plan across all pay periods and other employer plans",
          "detail": "Check current TSP limits, year-to-date contributions, and any other employer-plan contributions that share a limit. If eligible for matching, avoid reaching the annual limit before the final pay periods.",
          "links": [
            resources.pay,
            resources.tsp
          ]
        },
        {
          "id": "verify",
          "text": "Confirm deposits and government contributions",
          "detail": "Compare your LES with TSP activity. Investigate a missing or unexpected contribution through payroll and TSP before changing the plan.",
          "links": [
            resources.myPay,
            resources.tsp
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "future",
      "title": "4. Revisit at major milestones",
      "items": [
        {
          "id": "project",
          "text": "Use projections to compare choices",
          "detail": "Compare contribution levels and service timelines using several growth assumptions. The result is a planning scenario, not a guaranteed balance.",
          "links": [
            resources.wealth
          ]
        },
        {
          "id": "transition",
          "text": "Before leaving service, review account and benefit choices",
          "detail": "Update personal contact details, review any TSP loan, and understand withdrawal or rollover costs before moving money. If retiring, arrange your service's retirement counseling, including pension and survivor-benefit decisions.",
          "links": [
            resources.tsp,
            resources.counseling
          ]
        }
      ]
    }
  ]
};
