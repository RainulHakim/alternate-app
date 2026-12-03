import {
  ANALYZE_SYSTEM,
  IMAGE_ANALYZE_SYSTEM,
  WEEKLY_SUGGESTION_SYSTEM,
  DIET_CHECK_SYSTEM,
  INSIGHTS_SYSTEM,
  COMPARE_SYSTEM,
} from "./prompts";

// callAI: send request to server-side Gemini proxy (/api/gemini)
// The proxy is responsible for holding the GEMINI API key (DO NOT put keys in client-side code).
export const callAI = async (systemPrompt, userPrompt, opts = {}) => {
  const payload = {
    model: opts.model || "gemini-2.5-flash-lite", // flash-lite is fastest for low latency
    system: systemPrompt,
    prompt: userPrompt,
    responseMimeType: opts.responseMimeType || "application/json",
    maxTokens: opts.maxTokens || 2048, // enough for full JSON; 1024 can truncate
  };

  const res = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => {
      return {};
    });
    throw new Error(body.error || `Request failed (${res.status})`);
  }

  const data = await res.json();
  // The proxy returns { text: string } where text is the model output
  const raw = (data.text || data.output || "") + "";

  // Robust JSON extraction (same strategy as before)
  const start = raw.indexOf("{");
  if (start === -1) throw new Error("No JSON in response. Please try again.");
  let depth = 0,
    end = -1;
  for (let i = start; i < raw.length; i++) {
    if (raw[i] === "{") depth++;
    else if (raw[i] === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  const jsonStr = end > -1 ? raw.slice(start, end + 1) : raw.slice(start);

  try {
    return JSON.parse(jsonStr);
  } catch {
    /* continue to repair attempt */
  }
  // Repair attempt: close unclosed brackets
  try {
    let f = jsonStr.replace(/,\s*$/, "");
    const ob = (f.match(/\{/g) || []).length - (f.match(/\}/g) || []).length;
    const ab = (f.match(/\[/g) || []).length - (f.match(/\]/g) || []).length;
    for (let i = 0; i < ab; i++) f += "]";
    for (let i = 0; i < ob; i++) f += "}";
    return JSON.parse(f);
  } catch (e) {
    throw new Error("AI response malformed. Please try again. " + (e?.message || ""));
  }
};

// callAIWithImage: like callAI but attaches a base64 image for Gemini Vision
export const callAIWithImage = async (systemPrompt, userPrompt, imageData, opts = {}) => {
  const payload = {
    model: opts.model || "gemini-2.5-flash", // vision requires full model, not flash-lite
    system: systemPrompt,
    prompt: userPrompt,
    responseMimeType: "application/json",
    maxTokens: opts.maxTokens || 2048,
    imageData,
  };
  const res = await fetch("/api/gemini", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed (${res.status})`);
  }
  const data = await res.json();
  const raw = (data.text || data.output || "") + "";
  const start = raw.indexOf("{");
  if (start === -1) throw new Error("No JSON in response. Please try again.");
  let depth = 0,
    end = -1;
  for (let i = start; i < raw.length; i++) {
    if (raw[i] === "{") depth++;
    else if (raw[i] === "}") {
      depth--;
      if (depth === 0) {
        end = i;
        break;
      }
    }
  }
  const jsonStr = end > -1 ? raw.slice(start, end + 1) : raw.slice(start);
  try {
    return JSON.parse(jsonStr);
  } catch {
    /* fall through to repair */
  }
  try {
    let f = jsonStr.replace(/,\s*$/, "");
    const ob = (f.match(/\{/g) || []).length - (f.match(/\}/g) || []).length;
    const ab = (f.match(/\[/g) || []).length - (f.match(/\]/g) || []).length;
    for (let i = 0; i < ab; i++) f += "]";
    for (let i = 0; i < ob; i++) f += "}";
    return JSON.parse(f);
  } catch (e) {
    throw new Error("AI response malformed. Please try again. " + (e?.message || ""));
  }
};

/*
  PRODUCTION: replace these with fetch("/api/analyze", ...) etc.
  The callAI() function above is the demo stand-in.

*/
export const analyzeMeal = ({ mealText, goal, restrictions }) =>
  callAI(
    ANALYZE_SYSTEM,
    `Analyze: "${mealText}"\nGoal: ${goal}\nRestrictions: ${(restrictions?.tags || []).join(", ") || "none"}\nReturn ONLY the JSON.`,
  );

export const analyzeImageMeal = ({ imageData, goal, restrictions }) =>
  callAIWithImage(
    IMAGE_ANALYZE_SYSTEM,
    `Analyze the food in this image.\nGoal: ${goal}\nRestrictions: ${(restrictions?.tags || []).join(", ") || "none"}\nReturn ONLY the JSON.`,
    imageData,
  );

export const fetchWeeklySuggestion = (alerts, goal) =>
  callAI(
    WEEKLY_SUGGESTION_SYSTEM,
    `Nutrients over limit this week: ${JSON.stringify(alerts)}\nUser goal: ${goal}\nReturn ONLY the JSON.`,
    { maxTokens: 512 },
  );

export const analyzeDiet = ({ dietText, goal }) =>
  callAI(
    DIET_CHECK_SYSTEM,
    `User's goal: ${goal}\nDiet description:\n${dietText}\nReturn ONLY the JSON.`,
    { maxTokens: 4096, model: "gemini-2.5-flash", responseMimeType: "application/json" },
  );

export const analyzeDietWithImage = ({ imageData, dietText, goal }) =>
  callAIWithImage(
    DIET_CHECK_SYSTEM,
    `User's goal: ${goal}\nDiet description:\n${dietText || "(see the food image provided)"}\nAnalyze what you see and return ONLY the JSON.`,
    imageData,
    { maxTokens: 4096 },
  );

export const fetchInsights = ({ goal, restrictions, analyses }) =>
  callAI(
    INSIGHTS_SYSTEM,
    `Goal: ${goal}\nRestrictions: ${(restrictions?.tags || []).join(", ") || "none"}\nRecent meals:\n${JSON.stringify(analyses, null, 2)}\nReturn ONLY the JSON.`,
  );

export const fetchCompare = ({ analysisA, analysisB, goal, restrictions }) =>
  callAI(
    COMPARE_SYSTEM,
    `Goal: ${goal}\nRestrictions: ${(restrictions?.tags || []).join(", ") || "none"}\nMeal A: ${JSON.stringify({ title: analysisA.result.title, nutrition: analysisA.result.nutrition_estimate, flags: analysisA.result.flags })}\nMeal B: ${JSON.stringify({ title: analysisB.result.title, nutrition: analysisB.result.nutrition_estimate, flags: analysisB.result.flags })}\nReturn ONLY the JSON.`,
  );
