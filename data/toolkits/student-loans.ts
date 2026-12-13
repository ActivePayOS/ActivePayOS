import type { Toolkit } from "./types";
import { resources } from "./resources";

export const studentLoans: Toolkit = {
  "slug": "student-loans",
  "title": "Student Loans",
  "subtitle": "Identify your loans, check military benefits and forgiveness, then choose a repayment plan you can maintain.",
  "sections": [
    {
      "type": "checklist",
      "id": "inventory",
      "title": "1. Identify what you owe",
      "items": [
        {
          "id": "inventory",
          "text": "Separate federal loans from private loans",
          "detail": "Sign in to StudentAid.gov for federal loan types, balances, and servicers. Use lender statements for private loans. Record interest rates, payment status, and due dates.",
          "links": [
            resources.studentAid
          ]
        },
        {
          "id": "status",
          "text": "Resolve overdue payments or account problems first",
          "detail": "Contact the servicer using its official contact information and ask what options apply to your account. Keep written records and confirm the next payment due."
        }
      ]
    },
    {
      "type": "checklist",
      "id": "benefits",
      "title": "2. Check benefits before paying extra",
      "items": [
        {
          "id": "military",
          "text": "Check military loan benefits against your service dates",
          "detail": "Review SCRA interest relief and any military repayment benefit in your contract. Ask your servicer to confirm what is applied; keep orders and approvals. Benefits can depend on the loan and when you entered service.",
          "links": [
            resources.militaryLoans
          ]
        },
        {
          "id": "pslf",
          "text": "Check whether PSLF fits your career and loans",
          "detail": "PSLF requires eligible Direct Loans, qualifying employment, and 120 qualifying monthly payments under applicable rules. Military service can qualify, but employment alone does not make every loan or payment eligible.",
          "links": [
            resources.pslf
          ]
        },
        {
          "id": "certify",
          "text": "If pursuing PSLF, submit employment certification",
          "detail": "Use the official PSLF Help Tool and review your recorded payment count. Certify regularly and when employers change; save the results and resolve discrepancies.",
          "links": [
            resources.pslf
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "choose",
      "title": "3. Choose a repayment approach",
      "items": [
        {
          "id": "plans",
          "text": "Compare the repayment plans currently available to you",
          "detail": "Use Federal Student Aid's current calculator and your actual loan data. Compare monthly payment, total cost, and any forgiveness path; confirm the effective plan and due date with your servicer.",
          "links": [
            resources.repayment
          ]
        },
        {
          "id": "refinancing",
          "text": "Understand what you would give up before refinancing",
          "detail": "Moving federal loans to a private lender gives up federal repayment and forgiveness options. Do not refinance or make large extra payments until you have compared those benefits with the interest savings.",
          "links": [
            resources.militaryLoans,
            resources.pslf
          ]
        },
        {
          "id": "household",
          "text": "Check the effect of marriage or income changes",
          "detail": "For income-driven repayment, household income and filing status may affect payments. Compare the tax and loan-payment results together and track any required income recertification date.",
          "links": [
            resources.repayment,
            resources.withholding
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "maintain",
      "title": "4. Make the plan sustainable",
      "items": [
        {
          "id": "budget",
          "text": "Budget the payment and decide where extra money goes",
          "detail": "Keep minimum payments, a cash reserve, and other obligations covered. Compare debt interest costs with your goals and available retirement matching; do not assume investing will outperform your loan.",
          "links": [
            resources.budget,
            resources.tspGuide
          ]
        },
        {
          "id": "annual-review",
          "text": "Review after a move, deployment, or job change",
          "detail": "Confirm contact details and autopay, save statements, and recheck benefits or PSLF progress when your situation changes.",
          "links": [
            resources.counseling
          ]
        }
      ]
    }
  ]
};
