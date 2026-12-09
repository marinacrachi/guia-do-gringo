import { describe, it, expect } from "vitest";
import { calculateDiffInDays } from "./date";

// The function counts days in the device's local timezone.
// vite.config.ts pins TZ to America/Vancouver so these results don't depend on
// where the tests run (e.g. CI in UTC).

describe("calculateDiffInDays", () => {
  it("returns 0 for the same day at different times", () => {
    const morning = new Date(2026, 11, 9, 8, 0);
    const night = new Date(2026, 11, 9, 22, 30);

    expect(calculateDiffInDays(morning, night)).toBe(0);
  });

  it("returns 1 when only 2 minutes pass across midnight", () => {
    const beforeMidnight = new Date(2026, 11, 9, 23, 59);
    const afterMidnight = new Date(2026, 11, 10, 0, 1);

    expect(calculateDiffInDays(beforeMidnight, afterMidnight)).toBe(1);
  });

  it("counts in the device timezone when crossing the date line", () => {
    // Leave Tokyo at noon on Dec 10 and land in Vancouver at 8am on Dec 10 (same calendar date).
    const leaveTokyo = new Date("2026-12-10T12:00:00+09:00"); // = Dec 9, 19:00 in Vancouver
    const landVancouver = new Date("2026-12-10T08:00:00-08:00");

    expect(calculateDiffInDays(leaveTokyo, landVancouver)).toBe(1);
  });

  it("returns 3 across the DST change (Nov 1, 2026 has 25 hours)", () => {
    const start = new Date(2026, 9, 30);
    const end = new Date(2026, 10, 2);

    expect(calculateDiffInDays(start, end)).toBe(3);
  });
});
