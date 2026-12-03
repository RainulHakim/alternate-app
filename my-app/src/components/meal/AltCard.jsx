import { useState } from "react";
import { Pill, NPill } from "../ui";

export const AltCard = ({ alt, idx, isBest }) => {
  const [flipped, setFlipped] = useState(false);
  const n = alt.nutrition_estimate || {};
  return (
    <div
      className={`fc${flipped ? " flipped" : ""}`}
      style={{ height: 310, animation: `fadeUp .5s ${idx * 0.1}s both` }}
      onClick={() => setFlipped((f) => !f)}
    >
      <div className="fci">
        <div
          className="fcf"
          style={{
            background: "var(--white)",
            padding: 22,
            boxShadow: "var(--sh-s)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: 10,
              }}
            >
              <Pill>{`Alt ${String(idx + 1).padStart(2, "0")}`}</Pill>
              {isBest && <Pill tone="forest">Best Swap ★</Pill>}
            </div>
            <div style={{ fontWeight: 800, fontSize: 17, lineHeight: 1.25, marginBottom: 8 }}>
              {alt.name}
            </div>
            <div style={{ fontSize: 12, color: "var(--sage)", fontWeight: 600, marginBottom: 8 }}>
              Vibe: {alt.vibe_preserved}
            </div>
            <div style={{ color: "var(--ink-2)", fontSize: 13, lineHeight: 1.6 }}>
              {alt.why_better}
            </div>
          </div>
          <div>
            <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 10 }}>
              {n.calories != null && <NPill l="kcal" v={n.calories} />}
              {n.protein_g != null && <NPill l="P" v={`${n.protein_g}g`} c="var(--forest-l)" />}
              {n.carbs_g != null && <NPill l="C" v={`${n.carbs_g}g`} c="var(--sage)" />}
              {n.fat_g != null && <NPill l="F" v={`${n.fat_g}g`} c="var(--ink-3)" />}
            </div>
            <div
              style={{
                fontSize: 10,
                color: "var(--ink-3)",
                textAlign: "center",
                fontWeight: 600,
                letterSpacing: ".04em",
                textTransform: "uppercase",
              }}
            >
              Tap for swap steps →
            </div>
          </div>
        </div>
        <div
          className="fcb"
          style={{
            background: "var(--forest)",
            padding: 22,
            boxShadow: "var(--sh-s)",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                color: "var(--sage-l)",
                letterSpacing: ".08em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              How to Swap
            </div>
            <ol style={{ paddingLeft: 18, display: "flex", flexDirection: "column", gap: 10 }}>
              {(alt.swap_steps || []).map((s, j) => (
                <li key={j} style={{ fontSize: 13, lineHeight: 1.6, color: "var(--cream)" }}>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div
            style={{
              fontSize: 10,
              color: "var(--sage-l)",
              fontWeight: 600,
              letterSpacing: ".04em",
              textTransform: "uppercase",
            }}
          >
            ← tap to flip back
          </div>
        </div>
      </div>
    </div>
  );
};
