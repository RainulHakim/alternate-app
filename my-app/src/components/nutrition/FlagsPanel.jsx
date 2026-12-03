export const FlagsPanel = ({ flags }) => {
  const sev = { high: "var(--red-s)", medium: "var(--forest-l)", low: "var(--sage)" };
  const bg = { high: "var(--red-l)", medium: "var(--sage-2xl)", low: "var(--cream)" };
  const sorted = [...(flags || [])].sort(
    (a, b) =>
      ["high", "medium", "low"].indexOf(a.severity) - ["high", "medium", "low"].indexOf(b.severity),
  );
  if (!sorted.length)
    return (
      <div style={{ color: "var(--forest-l)", fontSize: 14 }}>
        ✓ No notable flags for this meal.
      </div>
    );
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      {sorted.map((f, i) => (
        <div
          key={i}
          style={{
            padding: "12px 16px",
            borderRadius: "var(--rad)",
            background: bg[f.severity] || "var(--cream)",
            display: "flex",
            gap: 12,
            alignItems: "flex-start",
          }}
        >
          <div
            style={{
              fontSize: 9,
              fontWeight: 700,
              letterSpacing: ".07em",
              textTransform: "uppercase",
              color: sev[f.severity],
              padding: "3px 10px",
              background: `color-mix(in srgb,${sev[f.severity]} 14%,transparent)`,
              borderRadius: "var(--rad-p)",
              whiteSpace: "nowrap",
              marginTop: 1,
              clipPath: "polygon(5px 0%,100% 0%,calc(100% - 5px) 100%,0% 100%)",
            }}
          >
            {f.severity}
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 3 }}>{f.type}</div>
            <div style={{ color: "var(--ink-2)", fontSize: 13, lineHeight: 1.6 }}>{f.note}</div>
          </div>
        </div>
      ))}
    </div>
  );
};
