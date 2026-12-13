import { describe, expect, it } from "vitest";
import { BRANCH_OPTIONS, stepsForTrack, officerTigSchedule } from "@/data/promotion/timing";
import { gradeAtTis, promotionLadder, upcomingPromotions } from "@/lib/projection/career";

describe("published eligibility never becomes an assumed promotion", () => {
  for (const { value: branch } of BRANCH_OPTIONS) {
    for (const track of ["enlisted", "officer"] as const) {
      it(`${branch} ${track} retains the confirmed grade even after eligibility thresholds`, () => {
        const grade = track === "officer" ? "O-1" : "E-4";
        expect(stepsForTrack(branch, track)).toEqual([]);
        expect(gradeAtTis(branch, track, grade, 300)).toBe(grade);
        expect(upcomingPromotions(branch, track, grade, 8, 20)).toEqual([]);
        expect(promotionLadder(branch, track, grade, 8, 20)).toEqual([]);
      });
    }
    it(`${branch} cannot manufacture a promotion by overriding minimum TIG`, () => {
      expect(officerTigSchedule(branch, { "O-2": 0 })).toEqual([]);
      expect(stepsForTrack(branch, "officer", { officerTigMonths: { "O-2": 1 } })).toEqual([]);
    });
  }
});
