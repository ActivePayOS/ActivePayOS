/** Compare displayed currency values so floating-point dust cannot trigger an overage. */
export function contributionStatus(annual: number, limit: number): "under" | "at" | "over" {
  const amountCents = Math.round(annual * 100);
  const limitCents = Math.round(limit * 100);
  return amountCents > limitCents ? "over" : amountCents === limitCents ? "at" : "under";
}
