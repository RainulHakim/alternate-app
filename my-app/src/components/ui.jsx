import { useState } from "react";
import { useVis, useCounter } from "../hooks/useAnimations";

export const Pill = ({ children, tone = "sage", size = "sm" }) => {
  const T = {
    sage: { bg: "var(--sage-xl)", color: "var(--forest-l)" },
    forest: { bg: "var(--forest)", color: "var(--cream)" },
    muted: { bg: "var(--cream-dd)", color: "var(--ink-2)" },
    red: { bg: "var(--red-l)", color: "var(--red-s)" },
    amber: { bg: "var(--amber-l)", color: "var(--amber)" },
  };
  const t = T[tone] || T.sage;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        background: t.bg,
        color: t.color,
        padding: size === "sm" ? "3px 10px" : "5px 14px",
        borderRadius: "var(--rad-p)",
        fontSize: size === "sm" ? 11 : 13,
        fontWeight: 600,
        letterSpacing: ".03em",
        lineHeight: 1.4,
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </span>
  );
};

export const Card = ({ children, style: s = {}, hover = false }) => {
  const [h, setH] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setH(true)}
      onMouseLeave={() => hover && setH(false)}
      style={{
        background: "var(--white)",
        borderRadius: "var(--rad-l)",
        boxShadow: h ? "var(--sh-l)" : "var(--sh-s)",
        transition: "box-shadow .25s,transform .25s var(--ease)",
        transform: h ? "translateY(-3px)" : "none",
        ...s,
      }}
    >
      {children}
    </div>
  );
};

export const Btn = ({
  children,
  onClick,
  variant = "primary",
  loading: ld = false,
  style: s = {},
  disabled,
}) => {
  const [h, setH] = useState(false);
  const V = {
    primary: {
      bg: h || ld ? "var(--forest-m)" : "var(--forest)",
      color: "var(--white)",
      border: "none",
      shadow: "0 4px 20px rgba(26,58,40,.25)",
    },
    ghost: {
      bg: h ? "var(--sage-2xl)" : "transparent",
      color: "var(--forest)",
      border: "1.5px solid var(--cream-dd)",
      shadow: "none",
    },
    sage: {
      bg: h ? "var(--sage)" : "var(--sage-xl)",
      color: h ? "var(--white)" : "var(--forest-l)",
      border: "none",
      shadow: "none",
    },
  };
  const v = V[variant] || V.primary;
  return (
    <button
      onClick={onClick}
      disabled={disabled || ld}
      onMouseEnter={() => setH(true)}
      onMouseLeave={() => setH(false)}
      style={{
        fontFamily: "var(--font)",
        fontWeight: 700,
        cursor: disabled || ld ? "not-allowed" : "pointer",
        border: v.border || "none",
        borderRadius: "var(--rad-p)",
        background: v.bg,
        color: v.color,
        padding: "13px 28px",
        fontSize: 15,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
        transition: "all .22s var(--ease)",
        boxShadow: v.shadow,
        transform: h && !disabled && !ld ? "translateY(-2px)" : "none",
        opacity: disabled ? 0.55 : 1,
        letterSpacing: ".01em",
        ...s,
      }}
    >
      {ld ? <Spinner size={17} color={v.color} /> : children}
    </button>
  );
};

export const Spinner = ({ size = 18, color = "var(--white)" }) => (
  <div
    style={{
      width: size,
      height: size,
      border: `2.5px solid ${color}33`,
      borderTopColor: color,
      borderRadius: "50%",
      animation: "spin .7s linear infinite",
      flexShrink: 0,
    }}
  />
);

export const FieldLabel = ({ children, mt = 0 }) => (
  <div
    style={{
      fontSize: 11,
      fontWeight: 700,
      color: "var(--ink-3)",
      letterSpacing: ".08em",
      textTransform: "uppercase",
      marginBottom: 8,
      marginTop: mt,
    }}
  >
    {children}
  </div>
);

export const NPill = ({ l, v, c = "var(--ink-2)" }) => (
  <div
    style={{
      fontSize: 11,
      padding: "3px 10px",
      borderRadius: "var(--rad-p)",
      background: `color-mix(in srgb,${c} 12%,transparent)`,
      color: c,
      fontWeight: 600,
      display: "flex",
      gap: 3,
      alignItems: "center",
    }}
  >
    <span style={{ opacity: 0.65, fontSize: 9 }}>{l}</span>
    {v}
  </div>
);

export const Skeleton = () => (
  <Card style={{ padding: 28 }}>
    {[
      [180, 20],
      [120, 16],
      [240, 14],
    ].map(([w, h], i) => (
      <div
        key={i}
        className="skel"
        style={{ width: w, height: h, marginBottom: i < 2 ? 14 : 24 }}
      />
    ))}
    <div style={{ display: "flex", gap: 3, marginBottom: 20 }}>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="skel" style={{ flex: 1, height: 36, borderRadius: 10 }} />
      ))}
    </div>
    {[1, 2, 3].map((i) => (
      <div key={i} style={{ display: "flex", gap: 12, marginBottom: 12, alignItems: "center" }}>
        <div className="skel" style={{ width: 60, height: 10 }} />
        <div className="skel" style={{ flex: 1, height: 8, borderRadius: 4 }} />
        <div className="skel" style={{ width: 40, height: 10 }} />
      </div>
    ))}
  </Card>
);

export const StatNum = ({ target, suffix = "", dur = 1600 }) => {
  const [ref, vis] = useVis(0.01);
  const v = useCounter(target, dur, vis);
  return (
    <span ref={ref}>
      {v.toLocaleString()}
      {suffix}
    </span>
  );
};

export const Toast = ({ message, onClose }) => (
  <div
    style={{
      position: "fixed",
      bottom: 24,
      left: "50%",
      transform: "translateX(-50%)",
      zIndex: 500,
      background: "var(--ink)",
      color: "var(--white)",
      padding: "12px 20px",
      borderRadius: "var(--rad-p)",
      fontSize: 13,
      fontWeight: 600,
      boxShadow: "var(--sh-l)",
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      animation: "toastIn .3s var(--ease) both",
      maxWidth: "90vw",
      maxHeight: "40vh",
      overflow: "auto",
      whiteSpace: "pre-wrap",
      wordBreak: "break-word",
    }}
  >
    <span style={{ color: "var(--red-s)" }}>⚠</span>
    <span style={{ flex: 1 }}>{message}</span>
    <button
      onClick={onClose}
      style={{
        background: "none",
        border: "none",
        color: "rgba(255,255,255,.5)",
        cursor: "pointer",
        fontSize: 16,
        lineHeight: 1,
        padding: "0 2px",
        flexShrink: 0,
      }}
    >
      ×
    </button>
  </div>
);

export const Gate = ({ label, setPage }) => (
  <div
    style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: 16,
      padding: 40,
      paddingTop: 80,
    }}
  >
    <div style={{ fontWeight: 800, fontSize: 22, textAlign: "center", letterSpacing: "-.02em" }}>
      Sign in to access your {label}
    </div>
    <Btn onClick={() => setPage("auth")}>Sign In</Btn>
  </div>
);
