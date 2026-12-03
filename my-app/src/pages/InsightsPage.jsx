import { useState, useEffect, useRef } from "react";
import { fetchInsights } from "../api/client";
import { ImpactMeter } from "../components/nutrition/ImpactMeter";
import { Pill, Card, Btn, Spinner } from "../components/ui";
import { MOCK_FRIENDS } from "../lib/constants";
import {
  getLastWeekAnalyses,
  getWeeklyAlerts,
  getDietTier,
  calculateHealthScore,
} from "../lib/scoring";
import { loadDone, saveDone } from "../lib/storage";

export const InsightsPage = ({ history, settings, showToast, onScoreBonus }) => {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const [done, setDone] = useState(() => {
    try {
      const d = loadDone();
      return d && d.length ? d : [];
    } catch {
      return [];
    }
  });
  const bonusAwarded = useRef(false);

  const recent = history.slice(0, 10);
  const enough = recent.length >= 3;
  const loading = enough && !data && !failed;

  const toggleDone = (id) => {
    const next = done.includes(id) ? done.filter((x) => x !== id) : [...done, id];
    setDone(next);
    saveDone(next);
  };

  useEffect(() => {
    if (!enough || data) return;
    const analyses = recent.map((h) => ({
      created_at: h.created_at,
      title: h.result.title,
      nutrition_estimate: h.result.nutrition_estimate,
      flags: h.result.flags,
      best_alt: h.result.alternatives?.[h.result.best_alternative_index ?? 0],
    }));
    fetchInsights({ goal: settings.goal, restrictions: settings.restrictions, analyses })
      .then(setData)
      .catch((e) => {
        setFailed(true);
        showToast(e.message || "Insights failed.");
      });
  }, [enough]);

  const weekAnalyses = getLastWeekAnalyses(history);
  const healthScore = calculateHealthScore(weekAnalyses);
  const weekAlerts = getWeeklyAlerts(weekAnalyses);

  // Award +50 pts bonus once when weekly score is >= 80.
  // Declared before the early return so hooks run in the same order on every render.
  useEffect(() => {
    if (
      enough &&
      healthScore &&
      healthScore.overall >= 80 &&
      !bonusAwarded.current &&
      onScoreBonus
    ) {
      bonusAwarded.current = true;
      onScoreBonus();
    }
  }, [enough, healthScore, onScoreBonus]);

  if (!enough)
    return (
      <div
        style={{
          minHeight: "100vh",
          background: "var(--cream)",
          paddingTop: 80,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ maxWidth: 480, textAlign: "center", padding: "0 24px" }}>
          <div style={{ fontSize: 52, marginBottom: 20 }}>📊</div>
          <h2 style={{ fontWeight: 800, fontSize: 26, marginBottom: 12, letterSpacing: "-.02em" }}>
            Not enough data yet
          </h2>
          <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.7, marginBottom: 24 }}>
            You need at least 3 saved analyses to unlock Daily Pattern Intelligence. You have{" "}
            <strong>{recent.length}</strong> — analyze {3 - recent.length} more meal
            {3 - recent.length !== 1 ? "s" : ""} to get started.
          </p>
          <Pill tone="sage" size="md">
            {recent.length}/3 meals analyzed
          </Pill>
        </div>
      </div>
    );

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", paddingTop: 80 }}>
      <div style={{ maxWidth: 860, margin: "0 auto", padding: "44px clamp(16px,4vw,32px)" }}>
        <div style={{ marginBottom: 32 }}>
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
            Health Intelligence
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 34, letterSpacing: "-.03em" }}>
            Your Health Dashboard
          </h1>
          <p style={{ color: "var(--ink-2)", fontSize: 14, marginTop: 6 }}>
            Weekly score, leaderboard rank, and pattern intelligence.
          </p>
        </div>

        {/* Leaderboard */}
        {healthScore && (
          <Card style={{ padding: 24, marginBottom: 16, animation: "fadeUp .5s both" }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage)",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Weekly Leaderboard
            </div>
            {(() => {
              const myScore = healthScore.overall;
              const myTier = getDietTier(myScore);
              const all = [
                ...MOCK_FRIENDS,
                { name: "You", emoji: "⭐", score: myScore, isMe: true },
              ].sort((a, b) => b.score - a.score);
              const myRank = all.findIndex((p) => p.isMe) + 1;
              return (
                <div>
                  <div
                    style={{
                      background: "var(--forest)",
                      borderRadius: "var(--rad)",
                      padding: "14px 20px",
                      marginBottom: 18,
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div style={{ fontSize: 28, lineHeight: 1 }}>🏆</div>
                    <div>
                      <div
                        style={{
                          fontWeight: 800,
                          fontSize: 17,
                          color: "var(--white)",
                          lineHeight: 1.2,
                        }}
                      >
                        You're ranked #{myRank} this week
                      </div>
                      <div style={{ fontSize: 12, color: "rgba(255,255,255,.62)", marginTop: 3 }}>
                        Score: {myScore}/100 · {myTier.emoji} {myTier.label}
                      </div>
                    </div>
                  </div>
                  {all.map((p, i) => {
                    const t = getDietTier(p.score);
                    return (
                      <div
                        key={p.name}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          marginBottom: 9,
                          padding: "11px 14px",
                          borderRadius: "var(--rad)",
                          background: p.isMe ? "var(--sage-2xl)" : "var(--white)",
                          border: p.isMe ? "1.5px solid var(--sage-l)" : "1px solid var(--cream-d)",
                        }}
                      >
                        <div
                          style={{
                            fontWeight: 700,
                            fontSize: 12,
                            color: "var(--ink-3)",
                            width: 22,
                            textAlign: "center",
                            flexShrink: 0,
                          }}
                        >
                          #{i + 1}
                        </div>
                        <div style={{ fontSize: 19, flexShrink: 0 }}>{p.emoji}</div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              marginBottom: 5,
                            }}
                          >
                            <span
                              style={{
                                fontWeight: p.isMe ? 800 : 600,
                                fontSize: 13,
                                color: p.isMe ? "var(--forest)" : "var(--ink)",
                              }}
                            >
                              {p.name}
                            </span>
                            {p.isMe && (
                              <span
                                style={{
                                  fontSize: 10,
                                  background: "var(--sage)",
                                  color: "var(--white)",
                                  padding: "1px 8px",
                                  borderRadius: "var(--rad-p)",
                                  fontWeight: 700,
                                }}
                              >
                                You
                              </span>
                            )}
                            <span
                              style={{
                                marginLeft: "auto",
                                fontSize: 11,
                                fontWeight: 700,
                                color: t.color,
                              }}
                            >
                              {t.emoji} {t.label}
                            </span>
                          </div>
                          <div
                            style={{
                              height: 5,
                              background: "var(--cream-d)",
                              borderRadius: "var(--rad-p)",
                              overflow: "hidden",
                            }}
                          >
                            <div
                              style={{
                                height: "100%",
                                width: `${p.score}%`,
                                background: t.color,
                                borderRadius: "var(--rad-p)",
                                transition: "width .8s var(--ease)",
                              }}
                            />
                          </div>
                        </div>
                        <div
                          style={{
                            fontWeight: 800,
                            fontSize: 15,
                            color: t.color,
                            flexShrink: 0,
                            minWidth: 28,
                            textAlign: "right",
                          }}
                        >
                          {p.score}
                        </div>
                      </div>
                    );
                  })}
                  <div style={{ textAlign: "center", marginTop: 14 }}>
                    <Btn variant="ghost" style={{ fontSize: 12, padding: "7px 18px" }}>
                      + Invite Friends
                    </Btn>
                  </div>
                </div>
              );
            })()}
          </Card>
        )}

        {/* Score breakdown */}
        {healthScore && (
          <Card style={{ padding: 24, marginBottom: 16, animation: "fadeUp .5s .1s both" }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage)",
                letterSpacing: ".12em",
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Score Breakdown — This Week
            </div>
            <div style={{ display: "flex", gap: 20, alignItems: "center", flexWrap: "wrap" }}>
              <div style={{ textAlign: "center", flexShrink: 0 }}>
                <div style={{ position: "relative", width: 84, height: 84, margin: "0 auto" }}>
                  <svg
                    width="84"
                    height="84"
                    viewBox="0 0 84 84"
                    style={{ transform: "rotate(-90deg)" }}
                  >
                    <circle
                      cx="42"
                      cy="42"
                      r="34"
                      fill="none"
                      stroke="var(--cream-d)"
                      strokeWidth="7"
                    />
                    <circle
                      cx="42"
                      cy="42"
                      r="34"
                      fill="none"
                      stroke={
                        healthScore.overall >= 70
                          ? "var(--forest-l)"
                          : healthScore.overall >= 40
                            ? "var(--amber)"
                            : "var(--red-s)"
                      }
                      strokeWidth="7"
                      strokeLinecap="round"
                      strokeDasharray={`${healthScore.overall * 2.136} 213.6`}
                      style={{ transition: "stroke-dasharray .8s var(--ease)" }}
                    />
                  </svg>
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 20,
                        color: "var(--forest)",
                        lineHeight: 1,
                      }}
                    >
                      {healthScore.overall}
                    </div>
                    <div
                      style={{
                        fontSize: 9,
                        color: "var(--ink-3)",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: ".04em",
                      }}
                    >
                      /100
                    </div>
                  </div>
                </div>
                <div style={{ fontSize: 10, fontWeight: 600, color: "var(--ink-3)", marginTop: 5 }}>
                  {getDietTier(healthScore.overall).emoji} {getDietTier(healthScore.overall).label}
                </div>
              </div>
              <div style={{ flex: 1, minWidth: 180 }}>
                {[
                  ["Sodium", healthScore.sodium, "var(--sage)"],
                  ["Sugar", healthScore.sugar, "var(--forest-l)"],
                  ["Fiber", healthScore.fiber, "var(--forest)"],
                  ["Protein", healthScore.protein, "var(--sage-l)"],
                  ["Variety", healthScore.variety, "var(--ink-3)"],
                  ["Calorie", healthScore.calorie, "var(--sage)"],
                ].map(([label, val, color]) => (
                  <div key={label} style={{ marginBottom: 7 }}>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 11,
                        marginBottom: 2,
                      }}
                    >
                      <span style={{ color: "var(--ink-2)", fontWeight: 500 }}>{label}</span>
                      <span style={{ fontWeight: 700, color }}>{val}pt</span>
                    </div>
                    <div
                      style={{
                        height: 4,
                        background: "var(--cream-d)",
                        borderRadius: "var(--rad-p)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${Math.min(val * 4, 100)}%`,
                          background: color,
                          borderRadius: "var(--rad-p)",
                          animation: "barGrow .75s var(--ease) both",
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              {weekAlerts.length > 0 && (
                <div
                  style={{
                    background: "var(--amber-l)",
                    borderRadius: "var(--rad)",
                    padding: "12px 14px",
                    minWidth: 150,
                    maxWidth: 200,
                  }}
                >
                  <div
                    style={{
                      fontSize: 10,
                      fontWeight: 700,
                      color: "var(--amber)",
                      marginBottom: 7,
                      textTransform: "uppercase",
                      letterSpacing: ".06em",
                    }}
                  >
                    Watch This Week
                  </div>
                  {weekAlerts.map((a, i) => (
                    <div
                      key={i}
                      style={{
                        fontSize: 11,
                        color: "var(--ink-2)",
                        marginBottom: 5,
                        display: "flex",
                        gap: 5,
                        alignItems: "flex-start",
                      }}
                    >
                      <span>{a.emoji}</span>
                      <span>
                        <strong>
                          {a.isLow ? "Low" : "High"} {a.nutrient}
                        </strong>{" "}
                        — {a.avg}
                        {a.unit}/meal
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div
              style={{
                marginTop: 12,
                fontSize: 12,
                color: "var(--ink-3)",
                borderTop: "1px solid var(--cream-d)",
                paddingTop: 10,
              }}
            >
              Based on <strong>{healthScore.count}</strong> meal{healthScore.count !== 1 ? "s" : ""}{" "}
              in the last 7 days. Earn ⭐ points by saving meals and keeping nutrients in check.
            </div>
          </Card>
        )}

        {loading && (
          <Card style={{ padding: 28 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, color: "var(--ink-2)" }}>
              <Spinner size={20} color="var(--forest-l)" />
              <span>Analyzing your patterns with AI…</span>
            </div>
            <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 10 }}>
              {[180, 240, 140, 200].map((w, i) => (
                <div key={i} className="skel" style={{ width: w, height: 14 }} />
              ))}
            </div>
          </Card>
        )}

        {data && (
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              animation: "fadeUp .5s both",
            }}
          >
            {/* Title */}
            {data.title && (
              <div
                style={{ fontWeight: 800, fontSize: 20, color: "var(--forest)", marginBottom: 4 }}
              >
                {data.title}
              </div>
            )}

            {/* Biggest Pattern */}
            {data.biggest_pattern && (
              <Card style={{ padding: 24, background: "var(--forest)", color: "var(--white)" }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "var(--sage-l)",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Biggest Pattern
                </div>
                <div style={{ fontWeight: 800, fontSize: 20, marginBottom: 8, lineHeight: 1.25 }}>
                  {data.biggest_pattern.headline}
                </div>
                <div style={{ fontSize: 14, lineHeight: 1.75, color: "rgba(255,255,255,.72)" }}>
                  {data.biggest_pattern.detail}
                </div>
              </Card>
            )}

            {/* Wins + Risks side by side */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <Card style={{ padding: 22 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "var(--forest-l)",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  Top Wins
                </div>
                {(data.wins || []).map((w, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 8,
                      marginBottom: 10,
                      fontSize: 14,
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{ color: "var(--sage)", flexShrink: 0, fontWeight: 700 }}>✓</span>
                    <span style={{ color: "var(--ink-2)" }}>{w}</span>
                  </div>
                ))}
              </Card>
              <Card style={{ padding: 22 }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "var(--amber)",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  Watch Out
                </div>
                {(data.risks || []).map((r, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 8,
                      marginBottom: 10,
                      fontSize: 14,
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{ color: "var(--amber)", flexShrink: 0, fontWeight: 700 }}>·</span>
                    <span style={{ color: "var(--ink-2)" }}>{r}</span>
                  </div>
                ))}
              </Card>
            </div>

            {/* High-leverage change */}
            {data.high_leverage_change && (
              <Card style={{ padding: 24, background: "var(--sage-2xl)" }}>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "var(--forest-l)",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  High-Leverage Change This Week
                </div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 18,
                    marginBottom: 8,
                    color: "var(--forest)",
                    lineHeight: 1.25,
                  }}
                >
                  {data.high_leverage_change.headline}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    lineHeight: 1.75,
                    color: "var(--forest-m)",
                    maxWidth: 560,
                  }}
                >
                  {data.high_leverage_change.detail}
                </div>
              </Card>
            )}

            {/* Challenges */}
            {(data.challenges || []).length > 0 && (
              <div>
                <div
                  style={{
                    fontSize: 10,
                    fontWeight: 700,
                    color: "var(--ink-3)",
                    letterSpacing: ".1em",
                    textTransform: "uppercase",
                    marginBottom: 14,
                  }}
                >
                  Personalized Challenges
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {data.challenges.map((ch) => {
                    const isDone = done.includes(ch.id);
                    return (
                      <div
                        key={ch.id}
                        style={{
                          background: "var(--white)",
                          borderRadius: "var(--rad)",
                          padding: "16px 20px",
                          boxShadow: "var(--sh-s)",
                          display: "flex",
                          gap: 14,
                          alignItems: "flex-start",
                          transition: "all .2s",
                          opacity: isDone ? 0.65 : 1,
                        }}
                      >
                        <button
                          onClick={() => toggleDone(ch.id)}
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: "50%",
                            border: `2px solid ${isDone ? "var(--forest-l)" : "var(--cream-dd)"}`,
                            background: isDone ? "var(--forest-l)" : "transparent",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            flexShrink: 0,
                            marginTop: 1,
                            transition: "all .2s",
                            animation: isDone ? "checkPop .3s var(--ease) both" : "none",
                          }}
                        >
                          {isDone && (
                            <svg
                              width="12"
                              height="12"
                              viewBox="0 0 12 12"
                              fill="none"
                              stroke="white"
                              strokeWidth="2"
                              strokeLinecap="round"
                            >
                              <path d="M2 6l3 3 5-5" />
                            </svg>
                          )}
                        </button>
                        <div style={{ flex: 1 }}>
                          <div
                            style={{
                              fontWeight: 700,
                              fontSize: 14,
                              marginBottom: 3,
                              textDecoration: isDone ? "line-through" : "none",
                              color: isDone ? "var(--ink-3)" : "var(--ink)",
                            }}
                          >
                            {ch.text}
                          </div>
                          <div style={{ fontSize: 12, color: "var(--ink-3)", lineHeight: 1.6 }}>
                            {ch.why}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Impact Simulation with first two analyses */}
            {recent.length >= 2 &&
              recent[0].result.alternatives &&
              (() => {
                const orig = recent[0].result.nutrition_estimate;
                const bi = recent[0].result.best_alternative_index ?? 0;
                const alt = recent[0].result.alternatives[bi]?.nutrition_estimate;
                return orig && alt ? (
                  <Card style={{ padding: 24 }}>
                    <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 4 }}>
                      Impact Simulation
                    </div>
                    <div style={{ fontSize: 13, color: "var(--ink-3)", marginBottom: 4 }}>
                      Based on your most recent meal: <strong>{recent[0].result.title}</strong> →{" "}
                      <strong>{recent[0].result.alternatives[bi]?.name}</strong>
                    </div>
                    <ImpactMeter origN={orig} altN={alt} />
                  </Card>
                ) : null;
              })()}

            {/* Confidence / disclaimer */}
            {data.confidence_notes && (
              <div
                style={{
                  padding: "10px 14px",
                  background: "var(--cream)",
                  borderRadius: "var(--rad)",
                  fontSize: 12,
                  color: "var(--ink-3)",
                  lineHeight: 1.6,
                }}
              >
                <span
                  style={{
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: ".06em",
                    fontSize: 10,
                  }}
                >
                  Confidence:{" "}
                </span>
                {data.confidence_notes}
              </div>
            )}
            {data.disclaimer && (
              <div style={{ fontSize: 11, color: "var(--ink-3)", lineHeight: 1.6 }}>
                {data.disclaimer}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
