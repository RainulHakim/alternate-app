import { describe, expect, it, vi, afterEach } from "vitest";
import { calculateHealthScore, getDietTier, getLastWeekAnalyses, getWeeklyAlerts } from "./scoring";

const meal = (nutrition, extra = {}) => ({
  created_at: new Date().toISOString(),
  meal_text: extra.meal_text ?? Math.random().toString(36),
  result: { nutrition_estimate: nutrition },
  ...extra,
});

const balanced = {
  calories: 600,
  protein_g: 40,
  carbs_g: 60,
  fat_g: 20,
  fiber_g: 12,
  sugar_g: 10,
  sodium_mg: 800,
};

describe("calculateHealthScore", () => {
  it("returns null when there is nothing to score", () => {
    expect(calculateHealthScore([])).toBeNull();
  });

  it("gives a varied, balanced week full marks", () => {
    const week = [meal(balanced), meal(balanced), meal(balanced)];
    expect(calculateHealthScore(week).overall).toBe(100);
  });

  it("penalizes high sodium and sugar", () => {
    const salty = { ...balanced, sodium_mg: 2500, sugar_g: 60 };
    const score = calculateHealthScore([meal(salty), meal(salty)]);
    expect(score.sodium).toBe(0);
    expect(score.sugar).toBe(0);
    expect(score.overall).toBeLessThan(100);
  });

  it("rewards variety only when meals differ", () => {
    const same = [1, 2, 3].map(() => meal(balanced, { meal_text: "Ramen" }));
    expect(calculateHealthScore(same).variety).toBe(2);
  });

  it("treats missing nutrition fields as zero instead of NaN", () => {
    const score = calculateHealthScore([{ result: {} }]);
    expect(Number.isNaN(score.overall)).toBe(false);
  });
});

describe("getWeeklyAlerts", () => {
  it("stays quiet with fewer than 3 meals", () => {
    const salty = { ...balanced, sodium_mg: 3000 };
    expect(getWeeklyAlerts([meal(salty), meal(salty)])).toEqual([]);
  });

  it("flags nutrients whose weekly average is out of range", () => {
    const week = [1, 2, 3].map(() => meal({ ...balanced, sodium_mg: 2000, fiber_g: 2 }));
    const names = getWeeklyAlerts(week).map((a) => a.nutrient);
    expect(names).toEqual(expect.arrayContaining(["Sodium", "Fiber"]));
    expect(names).not.toContain("Sugar");
  });
});

describe("getDietTier", () => {
  it.each([
    [95, "Very Good"],
    [81, "Very Good"],
    [80, "Good"],
    [50, "Moderate"],
    [30, "Not so bad"],
    [0, "Bad"],
  ])("maps a score of %i to %s", (score, label) => {
    expect(getDietTier(score).label).toBe(label);
  });

  it("falls back to the lowest tier for out-of-range input", () => {
    expect(getDietTier(-5).label).toBe("Bad");
  });
});

describe("getLastWeekAnalyses", () => {
  afterEach(() => vi.useRealTimers());

  it("keeps only analyses from the last 7 days", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-03-10T12:00:00Z"));
    const recent = { created_at: "2026-03-08T12:00:00Z" };
    const old = { created_at: "2026-03-01T12:00:00Z" };
    expect(getLastWeekAnalyses([recent, old])).toEqual([recent]);
  });
});
