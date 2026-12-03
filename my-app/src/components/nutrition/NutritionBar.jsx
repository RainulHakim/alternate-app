export const NutritionBar = ({
  label,
  value,
  unit,
  max,
  color,
  icon,
  healthy,
  healthyLabel = "Healthy limit",
}) => {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  const healthyPct = healthy && max > 0 ? Math.min((healthy / max) * 100, 100) : null;
  const over = healthy && value != null && value > healthy;
  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 6,
        }}
      >
        <span
          style={{
            fontSize: 14,
            color: "var(--ink-2)",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {icon && <span style={{ fontSize: 15 }}>{icon}</span>}
          {label}
        </span>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {over && (
            <span
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--amber)",
                background: "var(--amber-l)",
                padding: "2px 7px",
                borderRadius: "var(--rad-p)",
              }}
            >
              Above limit
            </span>
          )}
          <span
            style={{ fontWeight: 700, fontSize: 14, color: over ? "var(--amber)" : "var(--ink)" }}
          >
            {value != null ? `${value}${unit}` : <span style={{ opacity: 0.4 }}>—</span>}
          </span>
        </div>
      </div>
      <div
        style={{
          position: "relative",
          height: 7,
          background: "var(--cream-d)",
          borderRadius: "var(--rad-p)",
          overflow: "visible",
        }}
      >
        <div
          style={{
            height: "100%",
            width: `${pct}%`,
            background: over ? "var(--amber)" : color,
            borderRadius: "var(--rad-p)",
            animation: "barGrow .75s var(--ease) both",
            overflow: "hidden",
          }}
        />
        {healthyPct != null && (
          <div
            style={{
              position: "absolute",
              top: -14,
              left: `${healthyPct}%`,
              transform: "translateX(-50%)",
              pointerEvents: "none",
            }}
          >
            <div
              style={{
                fontSize: 8,
                fontWeight: 700,
                color: "var(--forest-l)",
                whiteSpace: "nowrap",
                letterSpacing: ".03em",
                textAlign: "center",
                marginBottom: 2,
              }}
            >
              {healthyLabel}
            </div>
            <div
              style={{
                width: 2,
                height: 22,
                background: "var(--forest-l)",
                opacity: 0.5,
                margin: "0 auto",
                borderRadius: 1,
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};
