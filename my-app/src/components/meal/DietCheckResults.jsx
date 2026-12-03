import { useState } from "react";
import { Card, Btn } from "../ui";
import { getDietTier } from "../../lib/scoring";

export const DietCheckResults = ({ data, onSave }) => {
  const [saved, setSaved] = useState(false);
  const tier = getDietTier(data.diet_score);
  const tierColors = {
    bad: "var(--red-s)",
    not_so_bad: "#c97d1a",
    moderate: "var(--amber)",
    good: "var(--forest-l)",
    very_good: "var(--forest)",
  };
  const tc = tierColors[data.tier] || "var(--forest)";
  return (
    <div style={{ animation: "expand .5s var(--ease) both", overflow: "hidden" }}>
      {/* Score + Tier */}
      <Card style={{ padding: 28, marginBottom: 14 }}>
        <div style={{ display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          {/* Ring */}
          <div style={{ textAlign: "center", flexShrink: 0 }}>
            <div style={{ position: "relative", width: 100, height: 100 }}>
              <svg
                width="100"
                height="100"
                viewBox="0 0 100 100"
                style={{ transform: "rotate(-90deg)" }}
              >
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke="var(--cream-d)"
                  strokeWidth="9"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  fill="none"
                  stroke={tc}
                  strokeWidth="9"
                  strokeLinecap="round"
                  strokeDasharray={`${data.diet_score * 2.513} 251.3`}
                  style={{ transition: "stroke-dasharray .9s var(--ease)" }}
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
                <div style={{ fontWeight: 800, fontSize: 26, lineHeight: 1, color: tc }}>
                  {data.diet_score}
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
            <div style={{ marginTop: 8, fontWeight: 800, fontSize: 15, color: tc }}>
              {tier.emoji} {tier.label}
            </div>
            <div
              style={{
                fontSize: 12,
                color: "var(--ink-3)",
                marginTop: 3,
                maxWidth: 120,
                lineHeight: 1.4,
              }}
            >
              {tier.desc}
            </div>
          </div>
          {/* Summary */}
          <div style={{ flex: 1, minWidth: 200 }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage)",
                letterSpacing: ".1em",
                textTransform: "uppercase",
                marginBottom: 8,
              }}
            >
              Diet Summary
            </div>
            <div style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.75 }}>
              {data.summary}
            </div>
          </div>
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 16, lineHeight: 1.6 }}>
          {data.disclaimer || "Estimates only · Not medical advice"}
        </div>
      </Card>

      {/* What's working / missing / excessive */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
        <Card style={{ padding: 20 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--forest-l)",
              letterSpacing: ".08em",
              textTransform: "uppercase",
              marginBottom: 12,
            }}
          >
            What's Working
          </div>
          {(data.whats_working || []).map((w, i) => (
            <div
              key={i}
              style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 13, lineHeight: 1.6 }}
            >
              <span style={{ color: "var(--sage)", fontWeight: 700, flexShrink: 0 }}>✓</span>
              <span style={{ color: "var(--ink-2)" }}>{w}</span>
            </div>
          ))}
        </Card>
        <Card style={{ padding: 20 }}>
          {(data.whats_excessive || []).length > 0 && (
            <div style={{ marginBottom: 12 }}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "var(--amber)",
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Too Much Of
              </div>
              {data.whats_excessive.map((w, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 8,
                    marginBottom: 6,
                    fontSize: 13,
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ color: "var(--amber)", flexShrink: 0 }}>▲</span>
                  <span style={{ color: "var(--ink-2)" }}>{w}</span>
                </div>
              ))}
            </div>
          )}
          {(data.whats_missing || []).length > 0 && (
            <div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "var(--red-s)",
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                  marginBottom: 8,
                }}
              >
                Missing
              </div>
              {data.whats_missing.map((w, i) => (
                <div
                  key={i}
                  style={{
                    display: "flex",
                    gap: 8,
                    marginBottom: 6,
                    fontSize: 13,
                    lineHeight: 1.55,
                  }}
                >
                  <span style={{ color: "var(--red-s)", flexShrink: 0 }}>▼</span>
                  <span style={{ color: "var(--ink-2)" }}>{w}</span>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>

      {/* Food suggestions */}
      {(data.food_suggestions || []).length > 0 && (
        <Card style={{ padding: 22, marginBottom: 14 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--sage)",
              letterSpacing: ".1em",
              textTransform: "uppercase",
              marginBottom: 14,
            }}
          >
            Add These to Your Diet
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: 12,
            }}
          >
            {data.food_suggestions.map((s, i) => (
              <div
                key={i}
                style={{
                  background: "var(--sage-2xl)",
                  borderRadius: "var(--rad)",
                  padding: "14px 16px",
                }}
              >
                <div
                  style={{ fontWeight: 800, fontSize: 14, color: "var(--forest)", marginBottom: 4 }}
                >
                  {s.food}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: "var(--forest-l)",
                    lineHeight: 1.55,
                    marginBottom: 8,
                  }}
                >
                  {s.why}
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", fontStyle: "italic" }}>
                  How: {s.easy_to_add}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Better day plan */}
      {data.sample_better_day && (
        <Card style={{ padding: 22, marginBottom: 14 }}>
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
            A Better Day Looks Like
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
              gap: 10,
            }}
          >
            {[
              ["🌅 Breakfast", data.sample_better_day.breakfast],
              ["☀️ Lunch", data.sample_better_day.lunch],
              ["🌙 Dinner", data.sample_better_day.dinner],
              ["🍎 Snack", data.sample_better_day.snack],
            ].map(
              ([label, val]) =>
                val && (
                  <div
                    key={label}
                    style={{
                      background: "var(--cream)",
                      borderRadius: "var(--rad)",
                      padding: "12px 14px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        color: "var(--ink-3)",
                        marginBottom: 5,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 13,
                        color: "var(--ink)",
                        lineHeight: 1.55,
                        fontWeight: 500,
                      }}
                    >
                      {val}
                    </div>
                  </div>
                ),
            )}
          </div>
          {data.confidence_notes && (
            <div style={{ marginTop: 14, fontSize: 11, color: "var(--ink-3)", lineHeight: 1.6 }}>
              <span
                style={{
                  fontWeight: 700,
                  textTransform: "uppercase",
                  fontSize: 10,
                  letterSpacing: ".06em",
                }}
              >
                Confidence:{" "}
              </span>
              {data.confidence_notes}
            </div>
          )}
        </Card>
      )}

      {/* Save to Meal Log */}
      {onSave && !saved && (
        <div style={{ display: "flex", justifyContent: "flex-end" }}>
          <Btn
            variant="ghost"
            onClick={() => {
              onSave();
              setSaved(true);
            }}
            style={{ fontSize: 13, padding: "9px 20px" }}
          >
            Save to Meal Log
          </Btn>
        </div>
      )}
      {saved && (
        <div
          style={{
            textAlign: "right",
            color: "var(--forest-l)",
            fontSize: 13,
            fontWeight: 700,
            marginTop: 4,
          }}
        >
          ✓ Saved to Meal Log · +10 pts
        </div>
      )}
    </div>
  );
};
