/** DTMO Mileage Rates, PCS travel time. Eligibility remains subject to orders.
 * https://www.travel.dod.mil/Travel-Transportation-Rates/Mileage-Rates/
 */
export function pcsTravelDays(miles: number): number {
  if (!Number.isFinite(miles) || miles <= 0) return 0;
  if (miles <= 400) return 1;
  return Math.floor(miles / 350) + (miles % 350 >= 51 ? 1 : 0);
}
