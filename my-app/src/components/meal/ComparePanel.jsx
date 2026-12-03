import { ImpactMeter } from "../nutrition/ImpactMeter";
import { NutrientRibbon } from "../nutrition/NutrientRibbon";
import { Card } from "../ui";

export const ComparePanel = ({ result }) => {
  const bestIdx = result.best_alternative_index ?? 0;
  const best = result.alternatives?.[bestIdx];
  const comp = result.comparison || {};
  if (!best) return <p style={{ color: "var(--ink-2)" }}>No comparison available.</p>;

  return (
    <div>
      {/* Side by side — no harsh VS line, use spacing + dot separator */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
        {[
          {
            label: "Original",
            title: result.title,
            n: result.nutrition_estimate,
            bg: "var(--white)",
          },
          {
            label: "Best Swap ★",
            title: best.name,
            n: best.nutrition_estimate,
            bg: "var(--sage-2xl)",
          },
        ].map((s, i) => (
          <Card key={i} style={{ padding: 18, background: s.bg }}>
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: i === 1 ? "var(--forest)" : "var(--ink-3)",
                letterSpacing: ".08em",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              {s.label}
            </div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 15,
                lineHeight: 1.25,
                marginBottom: 14,
                color: i === 1 ? "var(--forest)" : "var(--ink)",
              }}
            >
              {s.title}
            </div>
            <NutrientRibbon nutrition={s.n} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 4, marginTop: 12 }}>
              {[
                ["Cal", s.n?.calories, "kcal"],
                ["Prot", s.n?.protein_g, "g"],
                ["Carb", s.n?.carbs_g, "g"],
                ["Fat", s.n?.fat_g, "g"],
              ].map(([l, v, u]) => (
                <div key={l} style={{ fontSize: 12 }}>
                  <span style={{ color: i === 1 ? "var(--forest-m)" : "var(--ink-3)" }}>{l}: </span>
                  <span
                    style={{ fontWeight: 700, color: i === 1 ? "var(--forest)" : "var(--ink)" }}
                  >
                    {v != null ? `${v}${u}` : "—"}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>

      {/* Verdict */}
      {comp.verdict_title && (
        <div style={{ textAlign: "center", marginBottom: 18 }}>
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
            ★ {comp.verdict_title}
          </div>
        </div>
      )}
      {comp.verdict_summary && (
        <div
          style={{
            fontSize: 15,
            color: "var(--ink-2)",
            lineHeight: 1.7,
            marginBottom: 16,
            maxWidth: 640,
          }}
        >
          {comp.verdict_summary}
        </div>
      )}
      {(comp.tradeoffs || []).length > 0 && (
        <div style={{ marginBottom: 16 }}>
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
            Tradeoffs
          </div>
          {comp.tradeoffs.map((t, i) => (
            <div
              key={i}
              style={{ display: "flex", gap: 8, marginBottom: 8, fontSize: 14, lineHeight: 1.6 }}
            >
              <span style={{ color: "var(--sage)", fontWeight: 700, flexShrink: 0 }}>·</span>
              <span style={{ color: "var(--ink-2)" }}>{t}</span>
            </div>
          ))}
        </div>
      )}
      {comp.recommendation && (
        <div
          style={{
            padding: "14px 18px",
            background: "var(--sage-2xl)",
            borderRadius: "var(--rad)",
            fontSize: 15,
            color: "var(--forest)",
            fontWeight: 600,
            lineHeight: 1.6,
            marginBottom: 8,
          }}
        >
          {comp.recommendation}
        </div>
      )}

      {/* Impact Meter */}
      <ImpactMeter origN={result.nutrition_estimate} altN={best.nutrition_estimate} />
    </div>
  );
};
