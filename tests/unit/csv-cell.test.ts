import { describe, expect, it } from "vitest";
import { csvCell } from "@/lib/export/csv-cell";

describe("CSV cells", () => {
  it.each(["line\rbreak", "line\nbreak", "line\r\nbreak", 'a,"b"'])("quotes separators in %j", value => {
    expect(csvCell(value)).toBe(`"${value.replace(/"/g, '""')}"`);
  });
  it.each(["=1+1", "+SUM(A1)", "-SUM(A1)", "@SUM(A1)", "\t=1", "\r=1", "\n=1"])("neutralizes %j", value => {
    expect(csvCell(value).replace(/^"/, "").startsWith("'")).toBe(true);
  });
  it.each([-123.45, "-123.45", "+123.45", 0, "regular text"])("preserves %j", value => {
    expect(csvCell(value)).toBe(String(value));
  });
});
