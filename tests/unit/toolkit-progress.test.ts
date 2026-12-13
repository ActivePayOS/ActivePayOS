import { describe, expect, it } from "vitest";
import { parseToolkitProgress } from "@/lib/profile/toolkit-progress";

describe("saved toolkit progress", () => {
  it("ignores corrupt storage and non-boolean completion values", () => {
    for (const value of ["broken", "null", "[]", "true"]) expect(parseToolkitProgress(value)).toEqual({});
    expect(parseToolkitProgress('{"deers":true,"health":"false","pay":1,"tax":false}')).toEqual({ deers: true });
  });
});
