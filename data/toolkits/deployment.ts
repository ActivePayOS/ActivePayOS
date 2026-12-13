import type { Toolkit } from "./types";
import { resources } from "./resources";

export const deployment: Toolkit = {
  "slug": "deployment",
  "title": "Deployment",
  "subtitle": "Before departure, while away, and after returning: keep bills covered and give any extra income a purpose.",
  "sections": [
    {
      "type": "checklist",
      "id": "prepare",
      "title": "1. Before you leave",
      "items": [
        {
          "id": "cash-flow",
          "text": "Build a deployment budget from confirmed pay",
          "detail": "Start with ordinary take-home pay. Ask finance which special pays and tax treatment apply to your orders and when they begin and end. Keep home expenses and family support in the plan.",
          "links": [
            resources.pay,
            resources.budget,
            resources.militaryTax
          ]
        },
        {
          "id": "access",
          "text": "Test bill payments and access",
          "detail": "Set up autopay with a cash cushion, check expiration dates and account alerts, and test sign-in recovery. Decide who handles urgent bills without sharing passwords."
        },
        {
          "id": "documents",
          "text": "Review insurance, beneficiaries, and legal documents",
          "detail": "Update SGLI and TSP beneficiaries. Ask legal assistance whether you need a specific power of attorney or an updated will, and confirm your chosen person can use it with the relevant institution.",
          "links": [
            resources.insurance,
            resources.tsp,
            resources.legal
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "benefits",
      "title": "2. Check protections and savings options",
      "items": [
        {
          "id": "scra",
          "text": "Check SCRA eligibility for debts and leases",
          "detail": "The interest cap generally concerns eligible debt incurred before military service; deployment alone does not make all existing debt eligible. Request applicable protections and keep written confirmation.",
          "links": [
            resources.scra
          ]
        },
        {
          "id": "save",
          "text": "Assign extra income before it arrives",
          "detail": "Choose amounts for a cash reserve, debt, and long-term savings. Keep enough take-home pay for obligations at home; revisit TSP pacing so eligible monthly matching is not lost by reaching the annual limit early.",
          "links": [
            resources.tspGuide,
            resources.budget
          ]
        },
        {
          "id": "sdp",
          "text": "If eligible, ask finance about the Savings Deposit Program",
          "detail": "SDP depends on location and service conditions; it is not available for every deployment. Check the waiting period, deposit limits, and withdrawal rules before planning a deposit.",
          "links": [
            resources.sdp
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "away",
      "title": "3. While deployed",
      "items": [
        {
          "id": "monthly-review",
          "text": "Check each LES and the bills at home",
          "detail": "Confirm special pay, tax treatment, allotments, and TSP deductions. Set aside unexplained extra pay and send discrepancies to finance; keep someone informed if a payment fails.",
          "links": [
            resources.myPay
          ]
        },
        {
          "id": "records",
          "text": "Save tax and benefit records",
          "detail": "Keep orders, deployment dates, pay records, and benefit approvals. Check whether any combat-zone filing extension applies to your situation rather than assuming every deployment qualifies.",
          "links": [
            resources.militaryTax
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "return",
      "title": "4. When you return",
      "items": [
        {
          "id": "reset-budget",
          "text": "Return to a budget based on ordinary pay",
          "detail": "Check when special pays stop, restore necessary coverage or services, and review SDP withdrawal timing if you participated. Direct remaining savings to the goals you chose.",
          "links": [
            resources.sdp,
            resources.budget
          ]
        },
        {
          "id": "review-access",
          "text": "Review account access and your next goals",
          "detail": "Remove access you no longer need, review expiring powers of attorney with legal assistance, and check your savings and debt progress before making a major purchase.",
          "links": [
            resources.counseling
          ]
        }
      ]
    }
  ]
};
