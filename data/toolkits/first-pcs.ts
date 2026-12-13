import type { Toolkit } from "./types";
import { resources } from "./resources";

export const firstPcs: Toolkit = {
  "slug": "first-pcs",
  "title": "Your First PCS",
  "subtitle": "From orders to reimbursement: know what is authorized, keep cash available, and arrive with a workable housing budget.",
  "sections": [
    {
      "type": "checklist",
      "id": "orders",
      "title": "1. When orders arrive",
      "items": [
        {
          "id": "orders-review",
          "text": "Review orders with transportation and finance",
          "detail": "Confirm authorized travelers, destination, travel dates, shipment allowance, and your move process before booking. Ask which portal and claim process your service uses.",
          "links": [
            resources.move
          ]
        },
        {
          "id": "entitlements",
          "text": "Confirm allowances before counting on them",
          "detail": "Ask about DLA, travel per diem, mileage, temporary lodging, and any advance. A move from home to your first duty station generally does not qualify for DLA unless eligible dependents move with you.",
          "links": [
            resources.dla,
            resources.jtr
          ]
        },
        {
          "id": "moving-plan",
          "text": "Compare a government move with a personally procured move",
          "detail": "Get transportation counseling and approval before committing to a PPM. Compare quotes and out-of-pocket costs; an estimate is not a guaranteed profit.",
          "links": [
            resources.pcs,
            resources.move
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "before-move",
      "title": "2. Before you book or sign",
      "items": [
        {
          "id": "cash-buffer",
          "text": "Build a moving cash buffer",
          "detail": "List deposits, lodging, overlapping rent, pet costs, and expenses you may not be reimbursed for. Ask finance about advances and travel-card requirements, and keep money available until claims settle.",
          "links": [
            resources.budget
          ]
        },
        {
          "id": "new-housing",
          "text": "Price housing at the new duty station",
          "detail": "Use the duty-station ZIP and confirmed dependency status for BAH. Include utilities, commute, insurance, deposits, and lease length. For overseas assignments, check housing authorization and OHA with the housing office.",
          "links": [
            resources.pay,
            resources.housing
          ]
        },
        {
          "id": "lease-notice",
          "text": "Handle your current lease in writing",
          "detail": "Check whether SCRA lease termination applies and follow its notice and orders requirements. Confirm the termination date and final rent; do not simply stop payments.",
          "links": [
            resources.scra
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "in-transit",
      "title": "3. During the move",
      "items": [
        {
          "id": "records",
          "text": "Keep one folder for orders and receipts",
          "detail": "Save amendments, lodging receipts, travel dates, shipment inventory, and any required PPM weight tickets. Photograph valuable items and record their condition before pickup."
        },
        {
          "id": "changes",
          "text": "Get approval when plans change",
          "detail": "Contact transportation or finance before adding travel, storage, or lodging costs. Keep written authorizations and note any delivery damage or missing items.",
          "links": [
            resources.moveClaims
          ]
        }
      ]
    },
    {
      "type": "checklist",
      "id": "arrival",
      "title": "4. After arrival",
      "items": [
        {
          "id": "claims",
          "text": "Submit travel and shipment claims through the correct channels",
          "detail": "Travel reimbursement and household-goods loss or damage are separate processes. Ask about each deadline, save submissions, and track payment or claim status.",
          "links": [
            resources.moveClaims
          ]
        },
        {
          "id": "settle",
          "text": "Reconcile reimbursements, your travel card, and your new LES",
          "detail": "Confirm BAH and other location-based pay changed correctly. Pay required card balances on time, resolve missing payments with finance, and rebuild your cash reserve.",
          "links": [
            resources.myPay,
            resources.budget
          ]
        }
      ]
    }
  ]
};
