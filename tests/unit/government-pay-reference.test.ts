import { expect, it } from "vitest";
import pay from "@/data/basepay/2026.json";
import reference from "@/data/basepay/reference/2026-government-schedule.json";

it("matches every cell of the independently extracted government Schedule 8", () => {
  let cells = 0;
  for (const [grade, row] of Object.entries(reference.rows)) {
    const tables = pay.tables as Record<string, Record<string, (number | null)[]>>;
    const group = grade.endsWith("E") ? "CO_FE" : grade.startsWith("O-") ? "CO" : grade.startsWith("W-") ? "WO" : "EM";
    expect(tables[group][grade], grade).toEqual(row);
    cells += row.length;
  }
  expect(cells).toBe(594);
  expect(pay.e1UnderFourMonthsMonthly).toBe(reference.e1UnderFourMonthsMonthly);
});
