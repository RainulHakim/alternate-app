import { useState } from "react";
import { fetchWeeklySuggestion, fetchCompare } from "../api/client";
import { HistCard } from "../components/meal/HistCard";
import { NutrientRibbon } from "../components/nutrition/NutrientRibbon";
import { Btn, Spinner } from "../components/ui";
import { GOALS } from "../lib/constants";
import { getLastWeekAnalyses, getWeeklyAlerts } from "../lib/scoring";
import { saveHistory } from "../lib/storage";

export const HistoryPage = ({ history, setHistory, onView, showToast, settings }) => {
  const [q, setQ] = useState("");
  const [fg, setFg] = useState("all");
  const [cmpA, setCmpA] = useState(null);
  const [cmpB, setCmpB] = useState(null);
  const [verdict, setVerdict] = useState(null);
  const [vLoading, setVLoading] = useState(false);
  const [alertsDismissed, setAlertsDismissed] = useState(false);
  const [suggestion, setSuggestion] = useState(null);
  const [suggLoading, setSuggLoading] = useState(false);
  const [suggOpen, setSuggOpen] = useState(false);

  const weekAnalyses = getLastWeekAnalyses(history);
  const weekAlerts = getWeeklyAlerts(weekAnalyses);
  const showAlertBanner = !alertsDismissed && weekAlerts.length > 0;

  const filtered = history.filter((a) => {
    const ms = !q || a.result.title.toLowerCase().includes(q.toLowerCase());
    const mg = fg === "all" || a.goal === fg;
    return ms && mg;
  });

  const handleCompare = (item) => {
    if (!cmpA) {
      setCmpA(item);
      return;
    }
    if (cmpA.id === item.id) {
      setCmpA(null);
      return;
    }
    setCmpB(item);
    setVerdict(null);
  };

  const handleDelete = (id) => {
    const next = history.filter((h) => h.id !== id);
    setHistory(next);
    saveHistory(next);
  };

  const generateVerdict = async () => {
    if (!cmpA || !cmpB) return;
    setVLoading(true);
    try {
      const v = await fetchCompare({
        analysisA: cmpA,
        analysisB: cmpB,
        goal: "balance",
        restrictions: { tags: [] },
      });
      setVerdict(v);
    } catch (e) {
      showToast(e.message || "Compare failed.");
    } finally {
      setVLoading(false);
    }
  };

  const getSuggestion = async () => {
    setSuggLoading(true);
    setSuggOpen(true);
    try {
      const s = await fetchWeeklySuggestion(weekAlerts, settings?.goal || "balance");
      setSuggestion(s);
    } catch (e) {
      showToast(e.message || "Suggestion failed.");
    } finally {
      setSuggLoading(false);
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", paddingTop: 80 }}>
      <div style={{ maxWidth: 1000, margin: "0 auto", padding: "44px clamp(16px,4vw,32px)" }}>
        <div style={{ marginBottom: 28 }}>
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
            What You've Eaten
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 34, letterSpacing: "-.03em" }}>Meal Log</h1>
        </div>

        {/* Weekly alert banner */}
        {showAlertBanner && (
          <div
            style={{
              marginBottom: 20,
              background: "var(--amber-l)",
              borderRadius: "var(--rad)",
              padding: "16px 20px",
              border: "1.5px solid rgba(212,136,26,.2)",
              animation: "fadeUp .5s both",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 12,
                marginBottom: 10,
              }}
            >
              <div>
                <div
                  style={{ fontWeight: 700, fontSize: 14, color: "var(--amber)", marginBottom: 4 }}
                >
                  ⚠ Last 7 days — heads up
                </div>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                  {weekAlerts.map((a, i) => (
                    <span
                      key={i}
                      style={{
                        fontSize: 12,
                        background: "rgba(212,136,26,.15)",
                        color: "var(--amber)",
                        padding: "3px 10px",
                        borderRadius: "var(--rad-p)",
                        fontWeight: 600,
                      }}
                    >
                      {a.emoji} {a.isLow ? "Low" : "High"} {a.nutrient}: avg {a.avg}
                      {a.unit}/meal
                    </span>
                  ))}
                </div>
              </div>
              <button
                onClick={() => setAlertsDismissed(true)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  color: "var(--ink-3)",
                  fontSize: 18,
                  lineHeight: 1,
                  flexShrink: 0,
                }}
              >
                ×
              </button>
            </div>
            <div style={{ display: "flex", gap: 10, alignItems: "center", flexWrap: "wrap" }}>
              <Btn
                onClick={getSuggestion}
                loading={suggLoading}
                variant="ghost"
                style={{
                  fontSize: 12,
                  padding: "7px 16px",
                  border: "1.5px solid rgba(212,136,26,.35)",
                  color: "var(--amber)",
                }}
              >
                Get Meal Suggestion
              </Btn>
              {weekAlerts.slice(0, 1).map((a, i) => (
                <span key={i} style={{ fontSize: 12, color: "var(--ink-2)", lineHeight: 1.5 }}>
                  {a.tip}
                </span>
              ))}
            </div>
            {suggOpen && (
              <div
                style={{
                  marginTop: 14,
                  padding: "14px 16px",
                  background: "var(--white)",
                  borderRadius: "var(--rad)",
                  border: "1px solid var(--cream-d)",
                }}
              >
                {suggLoading ? (
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      color: "var(--ink-2)",
                      fontSize: 13,
                    }}
                  >
                    <Spinner size={14} color="var(--amber)" />
                    Getting AI suggestion…
                  </div>
                ) : suggestion ? (
                  <div>
                    <div
                      style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: "var(--forest)",
                        marginBottom: 4,
                      }}
                    >
                      {suggestion.headline}
                    </div>
                    <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 6 }}>
                      Try: {suggestion.suggestion_meal}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--ink-2)",
                        lineHeight: 1.65,
                        marginBottom: 8,
                      }}
                    >
                      {suggestion.why}
                    </div>
                    {(suggestion.nutrients_it_balances || []).length > 0 && (
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {suggestion.nutrients_it_balances.map((n, i) => (
                          <span
                            key={i}
                            style={{
                              fontSize: 11,
                              background: "var(--sage-2xl)",
                              color: "var(--forest-l)",
                              padding: "3px 10px",
                              borderRadius: "var(--rad-p)",
                              fontWeight: 600,
                            }}
                          >
                            ✓ {n}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ) : null}
              </div>
            )}
          </div>
        )}

        {/* Filters */}
        <div style={{ display: "flex", gap: 10, marginBottom: 24, flexWrap: "wrap" }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search meals…"
            style={{
              flex: 1,
              minWidth: 180,
              padding: "9px 14px",
              border: "1.5px solid var(--cream-d)",
              borderRadius: "var(--rad-p)",
              fontFamily: "var(--font)",
              fontSize: 13,
              background: "var(--white)",
              color: "var(--ink)",
              outline: "none",
            }}
          />
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {[{ id: "all", label: "All" }, ...GOALS].map((g) => (
              <button
                key={g.id}
                onClick={() => setFg(g.id)}
                style={{
                  padding: "7px 14px",
                  borderRadius: "var(--rad-p)",
                  border: `1.5px solid ${fg === g.id ? "var(--forest-l)" : "var(--cream-d)"}`,
                  background: fg === g.id ? "var(--sage-2xl)" : "transparent",
                  color: fg === g.id ? "var(--forest-l)" : "var(--ink-2)",
                  fontFamily: "var(--font)",
                  fontSize: 12,
                  fontWeight: fg === g.id ? 700 : 500,
                  cursor: "pointer",
                  transition: "all .18s",
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>

        {cmpA && (
          <div
            style={{
              padding: "10px 16px",
              background: "var(--sage-2xl)",
              borderRadius: "var(--rad)",
              marginBottom: 16,
              fontSize: 13,
              color: "var(--forest-l)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>
              Selected: <strong>{cmpA.result.title}</strong> — tap another to compare
            </span>
            <button
              onClick={() => {
                setCmpA(null);
                setCmpB(null);
                setVerdict(null);
              }}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                color: "var(--ink-3)",
                fontSize: 18,
                lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>
        )}

        {/* Compare Modal */}
        {cmpA && cmpB && (
          <div
            style={{
              position: "fixed",
              inset: 0,
              background: "rgba(26,29,27,.6)",
              backdropFilter: "blur(6px)",
              zIndex: 200,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
            }}
            onClick={() => {
              setCmpA(null);
              setCmpB(null);
              setVerdict(null);
            }}
          >
            <div
              style={{
                background: "var(--white)",
                borderRadius: "var(--rad-l)",
                padding: 28,
                maxWidth: 720,
                width: "100%",
                maxHeight: "90vh",
                overflowY: "auto",
                boxShadow: "var(--sh-l)",
                animation: "fadeUp .4s both",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 20,
                }}
              >
                <h2 style={{ fontWeight: 800, fontSize: 22, letterSpacing: "-.02em" }}>
                  Side-by-Side Comparison
                </h2>
                <button
                  onClick={() => {
                    setCmpA(null);
                    setCmpB(null);
                    setVerdict(null);
                  }}
                  style={{
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    color: "var(--ink-2)",
                    fontSize: 22,
                    lineHeight: 1,
                    padding: "4px 8px",
                  }}
                >
                  ×
                </button>
              </div>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: 14,
                  marginBottom: 20,
                }}
              >
                {[cmpA, cmpB].map((item, i) => (
                  <div
                    key={i}
                    style={{
                      background: i === 0 ? "var(--cream)" : "var(--sage-2xl)",
                      borderRadius: "var(--rad)",
                      padding: 16,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: i === 1 ? "var(--forest)" : "var(--ink-3)",
                        letterSpacing: ".07em",
                        textTransform: "uppercase",
                        marginBottom: 5,
                      }}
                    >
                      {i === 0 ? "Meal A" : "Meal B"}
                    </div>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 14,
                        marginBottom: 12,
                        lineHeight: 1.25,
                        color: i === 1 ? "var(--forest)" : "var(--ink)",
                      }}
                    >
                      {item.result.title}
                    </div>
                    <NutrientRibbon nutrition={item.result.nutrition_estimate} />
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: 4,
                        marginTop: 12,
                      }}
                    >
                      {[
                        ["Cal", item.result.nutrition_estimate?.calories, "kcal"],
                        ["Prot", item.result.nutrition_estimate?.protein_g, "g"],
                        ["Carb", item.result.nutrition_estimate?.carbs_g, "g"],
                        ["Fat", item.result.nutrition_estimate?.fat_g, "g"],
                      ].map(([l, v, u]) => (
                        <div key={l} style={{ fontSize: 12 }}>
                          <span style={{ color: i === 1 ? "var(--forest-m)" : "var(--ink-3)" }}>
                            {l}:{" "}
                          </span>
                          <span
                            style={{
                              fontWeight: 700,
                              color: i === 1 ? "var(--forest)" : "var(--ink)",
                            }}
                          >
                            {v != null ? `${v}${u}` : "—"}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Generate Verdict button */}
              {!verdict && (
                <div style={{ textAlign: "center", marginBottom: 16 }}>
                  <Btn
                    loading={vLoading}
                    onClick={generateVerdict}
                    variant="sage"
                    style={{ fontSize: 13, padding: "10px 22px" }}
                  >
                    Generate AI Verdict
                  </Btn>
                </div>
              )}

              {/* Verdict result */}
              {verdict && (
                <div style={{ animation: "fadeUp .4s both" }}>
                  {verdict.verdict_title && (
                    <div style={{ textAlign: "center", marginBottom: 14 }}>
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
                        ★ {verdict.verdict_title}
                      </div>
                    </div>
                  )}
                  {verdict.verdict_summary && (
                    <div
                      style={{
                        fontSize: 14,
                        color: "var(--ink-2)",
                        lineHeight: 1.7,
                        marginBottom: 14,
                        maxWidth: 580,
                      }}
                    >
                      {verdict.verdict_summary}
                    </div>
                  )}
                  {(verdict.tradeoffs || []).map((t, i) => (
                    <div key={i} style={{ display: "flex", gap: 8, marginBottom: 7, fontSize: 13 }}>
                      <span style={{ color: "var(--sage)", fontWeight: 700, flexShrink: 0 }}>
                        ·
                      </span>
                      <span style={{ color: "var(--ink-2)" }}>{t}</span>
                    </div>
                  ))}
                  {verdict.recommendation && (
                    <div
                      style={{
                        padding: "12px 16px",
                        background: "var(--sage-2xl)",
                        borderRadius: "var(--rad)",
                        fontSize: 14,
                        color: "var(--forest)",
                        fontWeight: 600,
                        lineHeight: 1.65,
                        marginTop: 12,
                      }}
                    >
                      {verdict.recommendation}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Grid */}
        {filtered.length === 0 ? (
          <div style={{ textAlign: "center", padding: "72px 20px" }}>
            <div style={{ fontWeight: 700, fontSize: 20, color: "var(--ink-2)", marginBottom: 8 }}>
              {q ? "No matching analyses" : "No analyses yet"}
            </div>
            <div style={{ fontSize: 13, color: "var(--ink-3)" }}>
              {q ? "Try a different search." : "Analyze and save a meal to build your log."}
            </div>
          </div>
        ) : (
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill,minmax(270px,1fr))",
              gap: 14,
            }}
          >
            {filtered.map((item) => (
              <HistCard
                key={item.id}
                item={item}
                onView={(item) => onView(item)}
                onCompare={handleCompare}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
