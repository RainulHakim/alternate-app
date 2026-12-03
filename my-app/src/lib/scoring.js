export const getLastWeekAnalyses = (history) => {
  const cutoff = Date.now() - 7 * 24 * 60 * 60 * 1000;
  return history.filter((a) => new Date(a.created_at).getTime() > cutoff);
};

export const getWeeklyAlerts = (weekAnalyses) => {
  if (weekAnalyses.length < 3) return [];
  const totals = {
    calories: 0,
    protein_g: 0,
    carbs_g: 0,
    fat_g: 0,
    fiber_g: 0,
    sugar_g: 0,
    sodium_mg: 0,
  };
  weekAnalyses.forEach((a) => {
    const n = a.result?.nutrition_estimate || {};
    Object.keys(totals).forEach((k) => {
      totals[k] += n[k] || 0;
    });
  });
  const count = weekAnalyses.length;
  const avg = {};
  Object.keys(totals).forEach((k) => (avg[k] = totals[k] / count));
  const alerts = [];
  if (avg.sodium_mg > 1800)
    alerts.push({
      nutrient: "Sodium",
      emoji: "🧂",
      avg: Math.round(avg.sodium_mg),
      unit: "mg",
      limit: 1500,
      tip: "Too much sodium raises blood pressure.",
    });
  if (avg.sugar_g > 45)
    alerts.push({
      nutrient: "Sugar",
      emoji: "🍬",
      avg: Math.round(avg.sugar_g),
      unit: "g",
      limit: 30,
      tip: "Excess sugar contributes to energy crashes and weight gain.",
    });
  if (avg.carbs_g > 110)
    alerts.push({
      nutrient: "Carbs",
      emoji: "🌾",
      avg: Math.round(avg.carbs_g),
      unit: "g",
      limit: 75,
      tip: "High carb intake may spike blood sugar.",
    });
  if (avg.fat_g > 68)
    alerts.push({
      nutrient: "Fat",
      emoji: "🫒",
      avg: Math.round(avg.fat_g),
      unit: "g",
      limit: 50,
      tip: "Watch saturated fat to protect heart health.",
    });
  if (avg.fiber_g < 5)
    alerts.push({
      nutrient: "Fiber",
      emoji: "🌿",
      avg: Math.round(avg.fiber_g),
      unit: "g",
      limit: 8,
      tip: "Low fiber hurts digestion and gut health.",
      isLow: true,
    });
  return alerts;
};

export const DIET_TIERS = [
  {
    min: 81,
    max: 100,
    label: "Very Good",
    emoji: "💚",
    color: "var(--forest-l)",
    desc: "Excellent! You're a nutrition role model.",
  },
  {
    min: 61,
    max: 80,
    label: "Good",
    emoji: "🟢",
    color: "var(--forest)",
    desc: "Strong habits! Keep it up.",
  },
  {
    min: 41,
    max: 60,
    label: "Moderate",
    emoji: "🟡",
    color: "var(--amber)",
    desc: "Decent foundation — a few tweaks go far.",
  },
  {
    min: 21,
    max: 40,
    label: "Not so bad",
    emoji: "🟠",
    color: "#c97d1a",
    desc: "Some good choices, but room to grow.",
  },
  {
    min: 0,
    max: 20,
    label: "Bad",
    emoji: "🔴",
    color: "var(--red-s)",
    desc: "Your diet needs serious attention.",
  },
];

export const getDietTier = (score) =>
  DIET_TIERS.find((t) => score >= t.min && score <= t.max) || DIET_TIERS[4];

export const calculateHealthScore = (weekAnalyses) => {
  if (!weekAnalyses.length) return null;
  const totals = { protein_g: 0, fiber_g: 0, sugar_g: 0, sodium_mg: 0, fat_g: 0, calories: 0 };
  weekAnalyses.forEach((a) => {
    const n = a.result?.nutrition_estimate || {};
    Object.keys(totals).forEach((k) => {
      totals[k] += n[k] || 0;
    });
  });
  const count = weekAnalyses.length;
  const avg = {};
  Object.keys(totals).forEach((k) => (avg[k] = totals[k] / count));

  // Sodium Control (25 pts)
  const sodium =
    avg.sodium_mg < 1000 ? 25 : avg.sodium_mg < 1500 ? 18 : avg.sodium_mg < 2000 ? 10 : 0;
  // Sugar Control (20 pts)
  const sugar = avg.sugar_g < 20 ? 20 : avg.sugar_g < 35 ? 14 : avg.sugar_g < 50 ? 7 : 0;
  // Fiber Intake (20 pts)
  const fiber = avg.fiber_g > 10 ? 20 : avg.fiber_g > 7 ? 14 : avg.fiber_g > 4 ? 8 : 2;
  // Protein Balance (15 pts)
  const protein = avg.protein_g > 35 ? 15 : avg.protein_g > 25 ? 10 : avg.protein_g > 15 ? 5 : 0;
  // Meal Variety (10 pts)
  const unique = new Set(weekAnalyses.map((a) => a.meal_text?.toLowerCase())).size;
  const variety =
    unique / Math.max(count, 1) >= 0.7 ? 10 : unique / Math.max(count, 1) >= 0.5 ? 6 : 2;
  // Calorie Balance (10 pts)
  const calorie =
    avg.calories >= 400 && avg.calories <= 800
      ? 10
      : avg.calories >= 300 && avg.calories <= 1000
        ? 6
        : 2;

  const overall = Math.min(100, sodium + sugar + fiber + protein + variety + calorie);
  return {
    overall,
    sodium,
    sugar,
    fiber,
    protein,
    variety,
    calorie,
    count,
    avg,
  };
};
