import { NutrientRibbon } from "../nutrition/NutrientRibbon";

export const HeroBg = () => (
  <div
    style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}
  >
    {[
      { top: "12%", d: 9, dl: 0 },
      { top: "37%", d: 11, dl: 2.2 },
      { top: "61%", d: 8.5, dl: 4.5 },
      { top: "80%", d: 13, dl: 1.5 },
    ].map((r, i) => (
      <div
        key={i}
        style={{
          position: "absolute",
          top: r.top,
          left: "-5%",
          width: "110%",
          animation: `pulse ${r.d}s ease-in-out ${r.dl}s infinite`,
        }}
      >
        <NutrientRibbon ambient size="hero" />
      </div>
    ))}
    <svg
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        opacity: 0.05,
        animation: "drift 24s ease-in-out infinite alternate",
      }}
    >
      <defs>
        <pattern id="dg" x="0" y="0" width="32" height="32" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="1.5" fill="var(--forest-l)" />
        </pattern>
      </defs>
      <rect width="200%" height="200%" fill="url(#dg)" />
    </svg>
  </div>
);
