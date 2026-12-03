import { useState } from "react";
import { AltCard } from "./AltCard";
import { ComparePanel } from "./ComparePanel";
import { FlagsPanel } from "../nutrition/FlagsPanel";
import { NutrientRibbon } from "../nutrition/NutrientRibbon";
import { NutritionBar } from "../nutrition/NutritionBar";
import { Card, Btn } from "../ui";

export const ResultsView = ({ result, onSave, canSave, isDemo }) => {
  const [tab, setTab] = useState("overview");
  const [saved, setSaved] = useState(false);
  const [qty, setQty] = useState(1);
  const ov = result.overview || {};
  const n = result.nutrition_estimate || {};
  const sc = (v) => (v != null ? Math.round(v * qty) : null);
  const qtyLabel = qty === 1 ? "" : ` ×${qty}`;
  return (
    <div style={{ animation: "expand .5s var(--ease) both", overflow: "hidden" }}>
      {isDemo && (
        <div
          style={{
            background: "var(--sage-2xl)",
            borderRadius: "var(--rad)",
            padding: "10px 16px",
            marginBottom: 14,
            fontSize: 13,
            color: "var(--forest-l)",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          👋 Demo mode — sign in to save your analyses.
        </div>
      )}
      <Card style={{ padding: 24, marginBottom: 12 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: 16,
          }}
        >
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 26, lineHeight: 1.15, marginBottom: 4 }}>
              {result.title}
            </div>
            {/* Serving size + quantity adjuster */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 12,
                flexWrap: "wrap",
              }}
            >
              {n.serving_size && (
                <span style={{ fontSize: 12, color: "var(--ink-3)", fontWeight: 500 }}>
                  Per: <strong style={{ color: "var(--ink-2)" }}>{n.serving_size}</strong>
                </span>
              )}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  background: "var(--cream)",
                  borderRadius: "var(--rad-p)",
                  padding: "2px 4px",
                  border: "1.5px solid var(--cream-d)",
                }}
              >
                <button
                  onClick={() => setQty((q) => Math.max(0.25, +(q - 0.25).toFixed(2)))}
                  style={{
                    width: 24,
                    height: 24,
                    border: "none",
                    borderRadius: "var(--rad-p)",
                    background: "transparent",
                    cursor: "pointer",
                    fontWeight: 700,
                    fontSize: 15,
                    color: "var(--ink-2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  −
                </button>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    minWidth: 28,
                    textAlign: "center",
                    color: "var(--forest)",
                  }}
                >
                  {qty}×
                </span>
                <button
                  onClick={() => setQty((q) => Math.min(5, +(q + 0.25).toFixed(2)))}
                  style={{
                    width: 24,
                    height: 24,
                    border: "none",
                    borderRadius: "var(--rad-p)",
                    background: "transparent",
                    cursor: "pointer",
                    fontWeight: 700,
                    fontSize: 15,
                    color: "var(--ink-2)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  +
                </button>
              </div>
              {qty !== 1 && (
                <span style={{ fontSize: 11, color: "var(--sage)", fontWeight: 600 }}>
                  Nutrition scaled {qty}×
                </span>
              )}
            </div>
            <div
              style={{
                color: "var(--ink-2)",
                fontSize: 15,
                marginBottom: 16,
                lineHeight: 1.7,
                maxWidth: 580,
              }}
            >
              {ov.one_liner}
            </div>
            <NutrientRibbon nutrition={n} />
          </div>
          {n.calories != null && (
            <div
              style={{
                textAlign: "center",
                background: "var(--cream)",
                padding: "12px 18px",
                borderRadius: "var(--rad)",
                flexShrink: 0,
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 28, color: "var(--forest)", lineHeight: 1 }}>
                {sc(n.calories)}
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 600, marginTop: 2 }}>
                kcal{qtyLabel}
              </div>
            </div>
          )}
        </div>
        <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 14, lineHeight: 1.6 }}>
          {result.disclaimer || "Estimates only · Not medical advice"}
        </div>
      </Card>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 2,
          background: "var(--cream)",
          borderRadius: "var(--rad)",
          padding: 3,
          marginBottom: 12,
          boxShadow: "inset 0 1px 3px rgba(0,0,0,.05)",
        }}
      >
        {["overview", "breakdown", "alternatives", "compare"].map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: "8px 4px",
              borderRadius: 10,
              border: "none",
              cursor: "pointer",
              fontFamily: "var(--font)",
              fontSize: 13,
              fontWeight: tab === t ? 700 : 500,
              textTransform: "capitalize",
              background: tab === t ? "var(--white)" : "transparent",
              color: tab === t ? "var(--forest)" : "var(--ink-2)",
              boxShadow: tab === t ? "var(--sh-s)" : "none",
              transition: "all .2s",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <Card style={{ padding: 24 }}>
        {tab === "overview" && (
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 20 }}>At a Glance</div>
            {ov.good_news?.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    color: "var(--forest-l)",
                    letterSpacing: ".07em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Good News
                </div>
                {ov.good_news.map((g, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 8,
                      marginBottom: 8,
                      fontSize: 14,
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{ color: "var(--sage)", flexShrink: 0 }}>✓</span>
                    <span style={{ color: "var(--ink-2)" }}>{g}</span>
                  </div>
                ))}
              </div>
            )}
            {ov.watch_out?.length > 0 && (
              <div style={{ marginBottom: 18 }}>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 11,
                    color: "var(--ink-3)",
                    letterSpacing: ".07em",
                    textTransform: "uppercase",
                    marginBottom: 10,
                  }}
                >
                  Watch Out
                </div>
                {ov.watch_out.map((w, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      gap: 8,
                      marginBottom: 8,
                      fontSize: 14,
                      lineHeight: 1.65,
                    }}
                  >
                    <span style={{ color: "var(--ink-3)", flexShrink: 0 }}>·</span>
                    <span style={{ color: "var(--ink-2)" }}>{w}</span>
                  </div>
                ))}
              </div>
            )}
            {ov.why_it_matters && (
              <div
                style={{
                  padding: "14px 18px",
                  background: "var(--sage-2xl)",
                  borderRadius: "var(--rad)",
                  fontSize: 14,
                  color: "var(--forest)",
                  lineHeight: 1.7,
                  fontWeight: 500,
                  maxWidth: 640,
                }}
              >
                {ov.why_it_matters}
              </div>
            )}
            {result.confidence_notes && (
              <div
                style={{
                  marginTop: 16,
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
                {result.confidence_notes}
              </div>
            )}
          </div>
        )}
        {tab === "breakdown" && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 18 }}>Nutrition Estimate</div>
              {n.serving_size && (
                <span style={{ fontSize: 12, color: "var(--ink-3)" }}>
                  Per {qty !== 1 ? `${qty}× ` : ""}serving
                  {qty !== 1 ? ` (${n.serving_size})` : ` — ${n.serving_size}`}
                </span>
              )}
            </div>
            <NutritionBar
              label="Calories"
              icon="⚡"
              value={sc(n.calories)}
              unit=" kcal"
              max={900 * qty}
              color="var(--forest)"
              healthy={600 * qty}
            />
            <NutritionBar
              label="Protein"
              icon="💪"
              value={sc(n.protein_g)}
              unit="g"
              max={60 * qty}
              color="var(--forest-l)"
            />
            <NutritionBar
              label="Carbohydrates"
              icon="🌾"
              value={sc(n.carbs_g)}
              unit="g"
              max={130 * qty}
              color="var(--sage)"
              healthy={75 * qty}
            />
            <NutritionBar
              label="Fat"
              icon="🫒"
              value={sc(n.fat_g)}
              unit="g"
              max={80 * qty}
              color="var(--sage-l)"
              healthy={50 * qty}
            />
            <NutritionBar
              label="Fiber"
              icon="🌿"
              value={sc(n.fiber_g)}
              unit="g"
              max={30 * qty}
              color="var(--sage)"
              healthy={8 * qty}
              healthyLabel="Daily goal"
            />
            <NutritionBar
              label="Sugar"
              icon="🍬"
              value={sc(n.sugar_g)}
              unit="g"
              max={60 * qty}
              color="var(--ink-3)"
              healthy={25 * qty}
            />
            <NutritionBar
              label="Sodium"
              icon="🧂"
              value={sc(n.sodium_mg)}
              unit="mg"
              max={2300 * qty}
              color="var(--ink-3)"
              healthy={920 * qty}
            />
            <div style={{ marginTop: 24 }}>
              <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 16 }}>Flags</div>
              <FlagsPanel flags={result.flags} />
            </div>
          </div>
        )}
        {tab === "alternatives" && (
          <div>
            <div style={{ fontWeight: 800, fontSize: 18, marginBottom: 16 }}>Smarter Swaps</div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
                gap: 14,
              }}
            >
              {(result.alternatives || []).map((a, i) => (
                <AltCard
                  key={i}
                  alt={a}
                  idx={i}
                  isBest={i === (result.best_alternative_index ?? 0)}
                />
              ))}
            </div>
          </div>
        )}
        {tab === "compare" && <ComparePanel result={result} />}
      </Card>

      {canSave && !saved && (
        <div style={{ marginTop: 12, display: "flex", justifyContent: "flex-end" }}>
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
            marginTop: 12,
            textAlign: "right",
            color: "var(--forest-l)",
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          ✓ Saved to Meal Log · +10 pts
        </div>
      )}
    </div>
  );
};
