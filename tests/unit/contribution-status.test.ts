import { expect, it } from "vitest";
import { contributionStatus } from "@/lib/pay/contribution-status";

it("distinguishes reaching the limit from exceeding it at currency precision", () => {
  expect(contributionStatus(24499.99, 24500)).toBe("under");
  expect(contributionStatus(24500, 24500)).toBe("at");
  expect(contributionStatus(24500.000000000004, 24500)).toBe("at");
  expect(contributionStatus(24500.01, 24500)).toBe("over");
});

it("treats Max elections consistently across base-pay amounts", () => {
  for (const monthly of [3342.9, 4110, 4299.9, 5286, 8375.7]) {
    const election = 24500 / (monthly * 12);
    expect(contributionStatus(monthly * election * 12, 24500)).toBe("at");
  }
});
