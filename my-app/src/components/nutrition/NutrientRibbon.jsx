import { useState, useEffect } from "react";

export const NutrientRibbon = ({ nutrition, size = "full", ambient = false }) => {
  const [filled, setFilled] = useState(ambient);
  useEffect(() => {
    if (!ambient) {
      const t = setTimeout(() => setFilled(true), 60);
      return () => clearTimeout(t);
    }
  }, [ambient]);
  const n = nutrition || {};
  const tot = (n.protein_g || 0) * 4 + (n.carbs_g || 0) * 4 + (n.fat_g || 0) * 9;
  const p = tot > 0 ? (((n.protein_g || 0) * 4) / tot) * 100 : 33;
  const c = tot > 0 ? (((n.carbs_g || 0) * 4) / tot) * 100 : 34;
  const f = tot > 0 ? (((n.fat_g || 0) * 9) / tot) * 100 : 33;
  const hs = { full: 12, mini: 5, hero: 9 };
  const h = hs[size] || 12;
  const score = nutrition ? Math.round(Math.min(100, 30 + p * 0.6 + (100 - c) * 0.2)) : null;
  if (ambient)
    return (
      <div
        style={{
          width: "100%",
          height: h,
          borderRadius: "var(--rad-p)",
          display: "flex",
          overflow: "hidden",
          animation: `ribbonFlow 10s ease-in-out infinite,segPulse 8s ease-in-out infinite`,
        }}
      >
        {[
          [p, "var(--forest-l)"],
          [c, "var(--sage)"],
          [f, "var(--sage-l)"],
        ].map(([w, c2], i) => (
          <div key={i} style={{ width: `${w}%`, background: c2, height: "100%" }} />
        ))}
      </div>
    );
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, width: "100%" }}>
      <div
        style={{
          flex: 1,
          height: h,
          borderRadius: "var(--rad-p)",
          overflow: "hidden",
          background: "var(--cream-d)",
          display: "flex",
        }}
      >
        {[
          [p, "var(--forest-l)", 0],
          [c, "var(--sage)", 80],
          [f, "var(--sage-l)", 160],
        ].map(([pct, col, dl], i) => (
          <div
            key={i}
            style={{
              height: "100%",
              width: filled ? `${pct}%` : "0%",
              background: col,
              transition: filled ? `width .75s ${dl}ms var(--ease)` : "none",
            }}
          />
        ))}
      </div>
      {size === "full" && score !== null && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "var(--forest-l)",
            background: "var(--sage-2xl)",
            padding: "2px 10px",
            borderRadius: "var(--rad-p)",
            whiteSpace: "nowrap",
          }}
        >
          {score}/100
        </div>
      )}
    </div>
  );
};
