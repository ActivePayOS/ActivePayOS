import { expect, it } from "vitest";
import { pcsTravelDays } from "@/lib/pay/pcs";
it.each([[0, 0], [400, 1], [401, 2], [700, 2], [750, 2], [751, 3], [1200, 4]])("DTMO travel-day boundary at %i miles", (miles, days) => {
  expect(pcsTravelDays(miles)).toBe(days);
});
