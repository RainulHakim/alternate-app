import { useState, useRef } from "react";
import {
  analyzeMeal,
  analyzeImageMeal,
  analyzeDiet,
  analyzeDietWithImage,
  fetchCompare,
} from "../api/client";
import { CompareMealInput } from "../components/meal/CompareMealInput";
import { DietCheckResults } from "../components/meal/DietCheckResults";
import { MealInputCard } from "../components/meal/MealInputCard";
import { ResultsView } from "../components/meal/ResultsView";
import { NutrientRibbon } from "../components/nutrition/NutrientRibbon";
import { Card, Btn, FieldLabel, Skeleton } from "../components/ui";
import { GOALS } from "../lib/constants";

export const AppPage = ({
  user,
  onAnalyze,
  loading,
  result,
  onSave,
  onDietPoints,
  onSaveDiet,
  defaultTab,
}) => {
  const [appTab, setAppTab] = useState(defaultTab || "meal"); // "meal" | "diet"
  const [compareMode, setCompareMode] = useState(false);
  const [result2, setResult2] = useState(null);
  const [loading2, setLoading2] = useState(false);
  const [cmpVerdict, setCmpVerdict] = useState(null);
  const [cmpVLoading, setCmpVLoading] = useState(false);
  // Diet check state
  const [dietText, setDietText] = useState("");
  const [dietGoal, setDietGoal] = useState("balance");
  const [dietResult, setDietResult] = useState(null);
  const [dietLoading, setDietLoading] = useState(false);
  const [dietErr, setDietErr] = useState("");
  const [dietPtsEarned, setDietPtsEarned] = useState(false);
  // Diet camera state
  const [dietImgPreview, setDietImgPreview] = useState(null);
  const [dietImgData, setDietImgData] = useState(null);
  const dietFileRef = useRef(null);

  const handleAnalyze2 = async (input) => {
    if (!input.mealText?.trim() && !input.imageData) return;
    setLoading2(true);
    setCmpVerdict(null);
    try {
      const r = input.imageData ? await analyzeImageMeal(input) : await analyzeMeal(input);
      setResult2(r);
    } catch {
      /* silently ignore */
    } finally {
      setLoading2(false);
    }
  };

  const generateCmpVerdict = async () => {
    if (!result || !result2) return;
    setCmpVLoading(true);
    try {
      const v = await fetchCompare({
        analysisA: { result },
        analysisB: { result: result2 },
        goal: "balance",
        restrictions: { tags: [] },
      });
      setCmpVerdict(v);
    } catch {
      /* ignore */
    } finally {
      setCmpVLoading(false);
    }
  };

  const submitDiet = async () => {
    if (!dietText.trim() && !dietImgData) {
      setDietErr("Describe your diet or upload a food photo.");
      return;
    }
    setDietErr("");
    setDietLoading(true);
    setDietResult(null);
    try {
      const r = dietImgData
        ? await analyzeDietWithImage({
            imageData: dietImgData,
            dietText: dietText.trim(),
            goal: dietGoal,
          })
        : await analyzeDiet({ dietText: dietText.trim(), goal: dietGoal });
      setDietResult(r);
      if (!dietPtsEarned) {
        setDietPtsEarned(true);
        onDietPoints && onDietPoints();
      }
    } catch (e) {
      setDietErr(e.message || "Analysis failed.");
    } finally {
      setDietLoading(false);
    }
  };

  const handleDietFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target.result;
      setDietImgPreview(dataUrl);
      setDietImgData({ base64: dataUrl.split(",")[1], mimeType: file.type });
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const clearDietImg = () => {
    setDietImgPreview(null);
    setDietImgData(null);
  };

  const isMeal = appTab === "meal";

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", paddingTop: 80 }}>
      <div
        style={{
          maxWidth: compareMode && isMeal ? 1200 : 900,
          margin: "0 auto",
          padding: "44px clamp(16px,4vw,32px)",
          transition: "max-width .4s var(--ease)",
        }}
      >
        {/* Page header */}
        <div style={{ marginBottom: 24, animation: "fadeUp .6s both" }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--sage)",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            {isMeal ? "Workspace" : "Diet Intelligence"}
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 34, letterSpacing: "-.03em" }}>
            {isMeal ? "Analyze a Meal" : "Check My Full Diet"}
          </h1>
          <p style={{ color: "var(--ink-2)", fontSize: 14, marginTop: 6 }}>
            {isMeal
              ? user
                ? `Signed in as ${user.email} — analyses are saved.`
                : "Demo mode — sign in to save analyses."
              : "Drop your daily or weekly eating pattern. AI will score it, find gaps, and suggest real improvements."}
          </p>
        </div>

        {/* Tab switcher */}
        <div
          style={{
            display: "flex",
            gap: 3,
            background: "var(--cream-d)",
            borderRadius: "var(--rad)",
            padding: 3,
            marginBottom: 24,
            maxWidth: 380,
            boxShadow: "inset 0 1px 3px rgba(0,0,0,.06)",
          }}
        >
          {[
            { id: "meal", l: "🍽 Analyze a Meal" },
            { id: "diet", l: "📋 Check My Diet" },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setAppTab(t.id)}
              style={{
                flex: 1,
                padding: "9px 10px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                fontFamily: "var(--font)",
                fontSize: 13,
                fontWeight: appTab === t.id ? 700 : 500,
                background: appTab === t.id ? "var(--white)" : "transparent",
                color: appTab === t.id ? "var(--forest)" : "var(--ink-2)",
                boxShadow: appTab === t.id ? "var(--sh-s)" : "none",
                transition: "all .2s",
              }}
            >
              {t.l}
            </button>
          ))}
        </div>

        {/* ── MEAL TAB ── */}
        {isMeal && (
          <>
            <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: 12 }}>
              <button
                onClick={() => {
                  setCompareMode((c) => !c);
                  setResult2(null);
                  setCmpVerdict(null);
                }}
                style={{
                  fontFamily: "var(--font)",
                  fontSize: 13,
                  fontWeight: 600,
                  padding: "9px 18px",
                  border: `1.5px solid ${compareMode ? "var(--forest-l)" : "var(--cream-dd)"}`,
                  borderRadius: "var(--rad-p)",
                  background: compareMode ? "var(--sage-2xl)" : "transparent",
                  color: compareMode ? "var(--forest)" : "var(--ink-2)",
                  cursor: "pointer",
                  transition: "all .2s",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 7,
                }}
              >
                <span>{compareMode ? "✕" : "⇄"}</span>
                {compareMode ? "Back to single meal" : "Compare Meals"}
              </button>
            </div>

            {compareMode ? (
              <div style={{ animation: "fadeUp .4s both" }}>
                <CompareMealInput
                  onAnalyzeA={onAnalyze}
                  onAnalyzeB={handleAnalyze2}
                  loading={loading || loading2}
                />
                {(loading || loading2) && !(result || result2) && (
                  <div style={{ marginTop: 20 }}>
                    <Skeleton />
                  </div>
                )}
                {(result || result2) && (
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 20,
                      marginTop: 24,
                    }}
                  >
                    <div>
                      {loading && !result ? (
                        <Skeleton />
                      ) : (
                        result && (
                          <ResultsView
                            result={result}
                            canSave={!!user}
                            onSave={onSave}
                            isDemo={!user}
                          />
                        )
                      )}
                    </div>
                    <div>
                      {loading2 && !result2 ? (
                        <Skeleton />
                      ) : (
                        result2 && <ResultsView result={result2} canSave={false} isDemo />
                      )}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div style={{ animation: "fadeUp .5s both" }}>
                <MealInputCard onAnalyze={onAnalyze} loading={loading} />
                {loading && !result && (
                  <div style={{ marginTop: 20 }}>
                    <Skeleton />
                  </div>
                )}
                {result && (
                  <div style={{ marginTop: 24 }}>
                    <ResultsView result={result} canSave={!!user} onSave={onSave} isDemo={!user} />
                  </div>
                )}
              </div>
            )}
            {compareMode && result && result2 && (
              <div style={{ marginTop: 28, animation: "fadeUp .5s both" }}>
                <Card style={{ padding: 24 }}>
                  <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 4 }}>
                    Head-to-Head Comparison
                  </div>
                  <div style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 16 }}>
                    <strong>{result.title}</strong> vs. <strong>{result2.title}</strong>
                  </div>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                      gap: 14,
                      marginBottom: 16,
                    }}
                  >
                    {[
                      { label: "Meal A", r: result, bg: "var(--cream)" },
                      { label: "Meal B", r: result2, bg: "var(--sage-2xl)" },
                    ].map((s, i) => (
                      <div
                        key={i}
                        style={{ background: s.bg, borderRadius: "var(--rad)", padding: 14 }}
                      >
                        <div
                          style={{
                            fontSize: 10,
                            fontWeight: 700,
                            color: i === 1 ? "var(--forest)" : "var(--ink-3)",
                            letterSpacing: ".07em",
                            textTransform: "uppercase",
                            marginBottom: 4,
                          }}
                        >
                          {s.label}
                        </div>
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 14,
                            marginBottom: 10,
                            color: i === 1 ? "var(--forest)" : "var(--ink)",
                          }}
                        >
                          {s.r.title}
                        </div>
                        <NutrientRibbon nutrition={s.r.nutrition_estimate} />
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: 4,
                            marginTop: 10,
                          }}
                        >
                          {[
                            ["Cal", s.r.nutrition_estimate?.calories, "kcal"],
                            ["Prot", s.r.nutrition_estimate?.protein_g, "g"],
                            ["Carb", s.r.nutrition_estimate?.carbs_g, "g"],
                            ["Fat", s.r.nutrition_estimate?.fat_g, "g"],
                          ].map(([l, v, u]) => (
                            <div key={l} style={{ fontSize: 12 }}>
                              <span style={{ color: i === 1 ? "var(--forest-m)" : "var(--ink-3)" }}>
                                {l}:{" "}
                              </span>
                              <span style={{ fontWeight: 700 }}>
                                {v != null ? `${v}${u}` : "—"}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  {!cmpVerdict && (
                    <div style={{ textAlign: "center" }}>
                      <Btn
                        loading={cmpVLoading}
                        onClick={generateCmpVerdict}
                        variant="sage"
                        style={{ fontSize: 13, padding: "10px 22px" }}
                      >
                        Generate AI Verdict
                      </Btn>
                    </div>
                  )}
                  {cmpVerdict && (
                    <div style={{ animation: "fadeUp .4s both" }}>
                      {cmpVerdict.verdict_title && (
                        <div style={{ textAlign: "center", marginBottom: 12 }}>
                          <div
                            style={{
                              display: "inline-flex",
                              alignItems: "center",
                              gap: 8,
                              background: "var(--forest)",
                              color: "var(--white)",
                              padding: "10px 22px",
                              borderRadius: "var(--rad-p)",
                              fontWeight: 700,
                              fontSize: 14,
                            }}
                          >
                            ★ {cmpVerdict.verdict_title}
                          </div>
                        </div>
                      )}
                      {cmpVerdict.verdict_summary && (
                        <div
                          style={{
                            fontSize: 14,
                            color: "var(--ink-2)",
                            lineHeight: 1.7,
                            marginBottom: 12,
                          }}
                        >
                          {cmpVerdict.verdict_summary}
                        </div>
                      )}
                      {(cmpVerdict.tradeoffs || []).map((t, i) => (
                        <div
                          key={i}
                          style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 13 }}
                        >
                          <span style={{ color: "var(--sage)", fontWeight: 700, flexShrink: 0 }}>
                            ·
                          </span>
                          <span style={{ color: "var(--ink-2)" }}>{t}</span>
                        </div>
                      ))}
                      {cmpVerdict.recommendation && (
                        <div
                          style={{
                            padding: "12px 16px",
                            background: "var(--sage-2xl)",
                            borderRadius: "var(--rad)",
                            fontSize: 14,
                            color: "var(--forest)",
                            fontWeight: 600,
                            lineHeight: 1.65,
                            marginTop: 10,
                          }}
                        >
                          {cmpVerdict.recommendation}
                        </div>
                      )}
                    </div>
                  )}
                </Card>
              </div>
            )}
          </>
        )}

        {/* ── DIET CHECK TAB ── */}
        {!isMeal && (
          <div style={{ animation: "fadeUp .5s both" }}>
            <Card style={{ padding: 28, marginBottom: 16 }}>
              <FieldLabel>What do you typically eat in a day or week?</FieldLabel>
              <textarea
                value={dietText}
                onChange={(e) => {
                  setDietText(e.target.value);
                  setDietErr("");
                }}
                placeholder={
                  "Breakfast: 2 scrambled eggs, toast, coffee with milk.\nLunch: chicken wrap and fries.\nDinner: pasta bolognese.\nSnacks: chips, an apple, a Coke.\n\n(Describe your usual diet — the more detail, the better the analysis.)"
                }
                rows={7}
                style={{
                  width: "100%",
                  padding: "14px 16px",
                  border: `1.5px solid ${dietErr ? "var(--red-s)" : "var(--cream-d)"}`,
                  borderRadius: "var(--rad)",
                  fontFamily: "var(--font)",
                  fontSize: 14,
                  color: "var(--ink)",
                  background: "var(--cream)",
                  resize: "vertical",
                  outline: "none",
                  lineHeight: 1.7,
                  marginBottom: 10,
                }}
                onFocus={(e) => (e.target.style.borderColor = "var(--forest-l)")}
                onBlur={(e) =>
                  (e.target.style.borderColor = dietErr ? "var(--red-s)" : "var(--cream-d)")
                }
              />

              {/* Camera / photo upload */}
              <div style={{ marginBottom: 16 }}>
                {dietImgPreview ? (
                  <div style={{ position: "relative", display: "inline-block" }}>
                    <img
                      src={dietImgPreview}
                      alt="diet preview"
                      style={{
                        maxHeight: 140,
                        maxWidth: "100%",
                        borderRadius: "var(--rad)",
                        objectFit: "cover",
                        border: "2px solid var(--sage-l)",
                      }}
                    />
                    <button
                      onClick={clearDietImg}
                      style={{
                        position: "absolute",
                        top: 6,
                        right: 6,
                        width: 24,
                        height: 24,
                        borderRadius: "50%",
                        border: "none",
                        background: "rgba(0,0,0,.55)",
                        color: "#fff",
                        fontSize: 14,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        lineHeight: 1,
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => dietFileRef.current?.click()}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 7,
                      padding: "8px 16px",
                      border: "1.5px dashed var(--cream-dd)",
                      borderRadius: "var(--rad)",
                      background: "transparent",
                      color: "var(--ink-3)",
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: "pointer",
                      fontFamily: "var(--font)",
                      transition: "all .18s",
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.borderColor = "var(--sage)";
                      e.currentTarget.style.color = "var(--forest)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.borderColor = "var(--cream-dd)";
                      e.currentTarget.style.color = "var(--ink-3)";
                    }}
                  >
                    📷 Add a food photo (optional)
                  </button>
                )}
                <input
                  ref={dietFileRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleDietFile}
                  style={{ display: "none" }}
                />
              </div>

              <FieldLabel mt={2}>Your Goal</FieldLabel>
              <div
                style={{
                  display: "flex",
                  gap: 3,
                  background: "var(--cream)",
                  borderRadius: "var(--rad)",
                  padding: 3,
                  boxShadow: "inset 0 1px 3px rgba(0,0,0,.05)",
                  marginBottom: 18,
                }}
              >
                {GOALS.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => setDietGoal(g.id)}
                    style={{
                      flex: 1,
                      padding: "8px 6px",
                      borderRadius: 10,
                      border: "none",
                      cursor: "pointer",
                      fontFamily: "var(--font)",
                      fontSize: 12,
                      fontWeight: dietGoal === g.id ? 700 : 500,
                      background: dietGoal === g.id ? "var(--white)" : "transparent",
                      color: dietGoal === g.id ? "var(--forest)" : "var(--ink-2)",
                      boxShadow: dietGoal === g.id ? "var(--sh-s)" : "none",
                      transition: "all .2s",
                    }}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
              {dietErr && (
                <div
                  style={{ fontSize: 13, color: "var(--red-s)", fontWeight: 500, marginBottom: 10 }}
                >
                  {dietErr}
                </div>
              )}
              <Btn
                loading={dietLoading}
                onClick={submitDiet}
                style={{ width: "100%", fontSize: 15, padding: "15px", justifyContent: "center" }}
              >
                {dietLoading ? "AI is analyzing your diet…" : "Analyze My Diet →"}
              </Btn>
              {!user && (
                <div
                  style={{
                    marginTop: 10,
                    fontSize: 12,
                    color: "var(--ink-3)",
                    textAlign: "center",
                  }}
                >
                  Sign in to earn +20 pts for completing a diet check
                </div>
              )}
              {dietPtsEarned && (
                <div
                  style={{
                    marginTop: 10,
                    fontSize: 13,
                    color: "var(--forest-l)",
                    fontWeight: 700,
                    textAlign: "center",
                  }}
                >
                  ✓ +20 pts earned for your diet check!
                </div>
              )}
            </Card>
            {dietLoading && !dietResult && <Skeleton />}
            {dietResult && (
              <DietCheckResults
                data={dietResult}
                onSave={user ? () => onSaveDiet(dietResult) : null}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
