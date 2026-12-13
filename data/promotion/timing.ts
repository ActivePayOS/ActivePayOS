// Published eligibility rules do not establish an individual's promotion date.
// No inferred promotions may drive pay. See docs/reference/promotion-policy.md.
export type BranchId =
  | "army"
  | "marines"
  | "navy"
  | "airforce"
  | "spaceforce"
  | "coastguard";

export type Track = "enlisted" | "officer";

export type PromotionStep = {
  /** Grade reached at this step, e.g. "E-5" or "O-3". */
  toGrade: string;
  /**
   * Typical months on the *promotion clock* when this step pins.
   *
   * Enlisted: months of total service. Officer: months of COMMISSIONED service,
   * counted from commissioning — prior enlisted time does not count here (it
   * raises the pay-table column instead). See TIMING_BASIS.
   */
  tisMonths: number;
  /** True when the promotion is board/exam-driven (competitive) rather than time-based. */
  competitive?: boolean;
  /** If an early-promotion path exists, how many months sooner it can occur. */
  earlyMonths?: number;
  /** Short context note shown on the event. */
  note?: string;
  /**
   * Officer steps only: months in grade required before this step pins, counted
   * from the previous grade's date of rank. Present on the DOPMA-derived
   * schedules built by officerTigSchedule(); the enlisted schedules are plain
   * time-in-service and leave this undefined.
   */
  tigMonths?: number;
};

export type BranchTiming = {
  id: BranchId;
  label: string;
  /** Name of the early-promotion mechanism for this branch (BTZ, meritorious, etc.). */
  earlyPromotionLabel: string;
  /** Official promotion reference. */
  source: { label: string; url: string };
  enlisted: PromotionStep[];
  /**
   * Officer steps, when a branch needs a hand-written ladder. Omit it (all six
   * currently do) and the schedule is derived from the branch's time-in-grade
   * figures by officerStepsForBranch().
   */
  officer?: PromotionStep[];
};

export type OfficerTigMonths = Readonly<Record<string, number>>;

/** A partial set of the same, for caller/UI overrides. */
export type OfficerTigOverrides = Readonly<Partial<Record<string, number>>>;

export type OfficerTigSource = "statute" | "service" | "override";

/** What actually sets the pin date for a step. */
export type OfficerTigPacing = "time-in-grade" | "phase-point";

/** One officer step, with the time-in-grade arithmetic exposed for display. */
export type OfficerTigEntry = {
  toGrade: string;
  /** Months in grade actually modelled for this step. */
  tigMonths: number;
  /** 10 U.S.C. 619(a)(1) minimum for this step. */
  statutoryTigMonths: number;
  /** This branch's published default, when its Secretary lengthens the statute. */
  serviceTigMonths: number | null;
  /** Whether the modelled figure is the statute, the service default, or a caller override. */
  source: OfficerTigSource;
  /** Commissioned-service month the step pins at, accumulated across the ladder. */
  tisMonths: number;
  /** Time-based steps are paced by TIG; board steps by the published phase point. */
  pacedBy: OfficerTigPacing;
  competitive: boolean;
};

export const BRANCHES: Record<BranchId, BranchTiming> = {
  army: { id: "army", label: "Army", earlyPromotionLabel: "Requires official selection", source: { label: "Army personnel guidance", url: "https://www.hrc.army.mil/content/Active%20Duty%20Promotions" }, enlisted: [] },
  marines: { id: "marines", label: "Marine Corps", earlyPromotionLabel: "Requires official selection", source: { label: "Marine Corps personnel guidance", url: "https://www.manpower.marines.mil/" }, enlisted: [] },
  navy: { id: "navy", label: "Navy", earlyPromotionLabel: "Requires official selection", source: { label: "Navy personnel guidance", url: "https://www.mynavyhr.navy.mil/Career-Management/Community-Management/Enlisted-Career-Admin/Advancement/" }, enlisted: [] },
  airforce: { id: "airforce", label: "Air Force", earlyPromotionLabel: "Requires official selection", source: { label: "Air Force personnel guidance", url: "https://www.afpc.af.mil/Promotion/" }, enlisted: [] },
  spaceforce: { id: "spaceforce", label: "Space Force", earlyPromotionLabel: "Requires official selection", source: { label: "Space Force personnel guidance", url: "https://www.spaceforce.mil/" }, enlisted: [] },
  coastguard: { id: "coastguard", label: "Coast Guard", earlyPromotionLabel: "Requires official selection", source: { label: "Coast Guard personnel guidance", url: "https://www.dcms.uscg.mil/ppc/" }, enlisted: [] },
};

export const BRANCH_OPTIONS = Object.values(BRANCHES).map(b => ({ value: b.id, label: b.label }));
export const TIMING_BASIS: Record<Track, string> = {
  officer: "Pay uses creditable service and the grade confirmed by your personnel record. Promotion eligibility is not a promotion order.",
  enlisted: "Pay uses creditable service and the grade confirmed by your personnel record. Promotion eligibility is not a promotion order.",
};
export const TIMING_DISCLAIMER = "No future promotions are assumed. Published eligibility requirements do not establish an individual selection or effective date. Pay scenarios retain the entered grade.";
export type StepsForTrackOptions = { officerTigMonths?: OfficerTigOverrides };
export function stepsForTrack(branch: BranchId, track: Track, options?: StepsForTrackOptions): PromotionStep[] {
  void branch; void track; void options;
  return [];
}
export function officerTigSchedule(branch: BranchId, overrides?: OfficerTigOverrides): OfficerTigEntry[] {
  void branch; void overrides;
  return [];
}
export const officerStepsForBranch = (branch: BranchId, overrides?: OfficerTigOverrides): PromotionStep[] =>
  stepsForTrack(branch, "officer", { officerTigMonths: overrides });
export const START_GRADES: Record<Track, string[]> = {
  enlisted: ["E-1", "E-2", "E-3", "E-4"],
  officer: ["O-1", "O-2", "O-3"],
};
