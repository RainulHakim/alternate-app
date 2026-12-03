import { useState } from "react";
import { useVis } from "../../hooks/useAnimations";

export const ImpactMeter = ({ origN, altN }) => {
  const [freq, setFreq] = useState(3);
  const [ref, vis] = useVis(0.1);
  const metrics = [
    { key: "calories", label: "Calories", unit: "kcal", color: "var(--forest-l)", max: 500 },
    { key: "sugar_g", label: "Sugar", unit: "g", color: "var(--amber)", max: 50 },
    { key: "sodium_mg", label: "Sodium", unit: "mg", color: "var(--sage)", max: 1000 },
  ];
  const o = origN || {},
    a = altN || {};
  return (
    <div ref={ref} style={{ marginTop: 24 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <div style={{ fontWeight: 800, fontSize: 16 }}>Weekly Impact Simulation</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 12, color: "var(--ink-3)" }}>swaps/week</span>
          <input
            type="range"
            min={1}
            max={7}
            value={freq}
            onChange={(e) => setFreq(+e.target.value)}
            style={{ width: 90, accentColor: "var(--forest-l)" }}
          />
          <span
            style={{ fontWeight: 700, color: "var(--forest-l)", minWidth: 12, textAlign: "center" }}
          >
            {freq}×
          </span>
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {metrics.map(({ key, label, unit, color, max }) => {
          const ov = o[key],
            av = a[key];
          const delta = ov != null && av != null ? Math.round(ov - av) : null;
          const wk = delta != null ? delta * freq : null;
          const yr = wk != null ? wk * 52 : null;
          const pct = delta != null ? Math.min((Math.abs(delta) / max) * 100, 100) : 0;
          const good = delta != null && delta > 0;
          return (
            <div
              key={key}
              style={{
                background: "var(--cream)",
                borderRadius: "var(--rad)",
                padding: "14px 16px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginBottom: 8,
                }}
              >
                <span style={{ fontWeight: 700, fontSize: 14 }}>{label}</span>
                {delta != null ? (
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 12, color: "var(--ink-3)" }}>
                      {ov}
                      {unit} → {av}
                      {unit}
                    </span>
                    <span
                      style={{
                        fontWeight: 800,
                        fontSize: 13,
                        color: good ? "var(--forest-l)" : "var(--red-s)",
                      }}
                    >
                      {good ? "−" : "+"}|{Math.abs(delta)}
                      {unit}/swap
                    </span>
                  </div>
                ) : (
                  <span style={{ fontSize: 12, color: "var(--ink-3)" }}>—</span>
                )}
              </div>
              <div
                style={{
                  height: 8,
                  background: "var(--cream-d)",
                  borderRadius: "var(--rad-p)",
                  overflow: "hidden",
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: vis ? `${pct}%` : "0%",
                    background: color,
                    borderRadius: "var(--rad-p)",
                    transformOrigin: "left",
                    transition: vis ? "width .8s var(--ease)" : "none",
                  }}
                />
              </div>
              {delta != null && (
                <div style={{ display: "flex", gap: 16 }}>
                  <div style={{ fontSize: 12, color: "var(--ink-3)" }}>
                    Weekly:{" "}
                    <span
                      style={{ fontWeight: 700, color: good ? "var(--forest-l)" : "var(--red-s)" }}
                    >
                      {good ? "−" : "+"}|{Math.abs(wk).toLocaleString()}
                      {unit}
                    </span>
                  </div>
                  <div style={{ fontSize: 12, color: "var(--ink-3)" }}>
                    Yearly:{" "}
                    <span
                      style={{ fontWeight: 700, color: good ? "var(--forest-l)" : "var(--red-s)" }}
                    >
                      {good ? "−" : "+"}|{Math.abs(yr).toLocaleString()}
                      {unit}
                    </span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div style={{ fontSize: 11, color: "var(--ink-3)", marginTop: 10, lineHeight: 1.6 }}>
        Estimates only. Individual results vary. Not medical advice.
      </div>
    </div>
  );
};
