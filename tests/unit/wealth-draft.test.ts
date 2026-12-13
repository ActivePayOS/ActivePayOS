import { afterEach, expect, it, vi } from "vitest";
import { readWealthField, WEALTH_DRAFT_PREFIX } from "@/lib/profile/wealth-draft";
afterEach(() => vi.unstubAllGlobals());
it("restores an entered balance rather than the example default", () => {
  const getItem = vi.fn(() => "123456");
  vi.stubGlobal("localStorage", { getItem });
  expect(readWealthField("tspBalance", 0)).toBe(123456);
  expect(getItem).toHaveBeenCalledWith(WEALTH_DRAFT_PREFIX + "tspBalance");
});
it("rejects corrupt values and unknown grades or branches", () => {
  for (const raw of ["broken", "null", "[]", '"invalid"']) {
    vi.stubGlobal("localStorage", { getItem: () => raw });
    expect(readWealthField("branch", "army")).toBe("army");
    expect(readWealthField("tspBalance", 0)).toBe(0);
  }
});
it("still works when browser storage is unavailable", () => {
  vi.stubGlobal("localStorage", { getItem: () => { throw new Error("blocked"); } });
  expect(readWealthField("tspBalance", 0)).toBe(0);
});
