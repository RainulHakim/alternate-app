export const Logo = ({ onClick, light = false }) => (
  <div
    onClick={onClick}
    style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: 9 }}
  >
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
      <rect
        width="28"
        height="28"
        rx="8"
        fill={light ? "rgba(255,255,255,.15)" : "var(--forest)"}
      />
      <path
        d="M14 6C10 6 7 9.5 7 13.5C7 17 9.5 21 14 22C18.5 21 21 17 21 13.5C21 9.5 18 6 14 6Z"
        fill="var(--sage-l)"
        opacity=".7"
      />
      <path
        d="M14 9C12 9 10.5 11 10.5 13C10.5 15.5 12.5 18 14 19C15.5 18 17.5 15.5 17.5 13C17.5 11 16 9 14 9Z"
        fill={light ? "var(--white)" : "var(--white)"}
      />
      <circle cx="14" cy="13" r="2" fill="var(--sage)" />
    </svg>
    <span
      style={{
        fontFamily: "var(--font)",
        fontWeight: 800,
        fontSize: 18,
        color: light ? "var(--white)" : "var(--forest)",
        letterSpacing: "-.02em",
      }}
    >
      Altern<span style={{ color: light ? "var(--sage-l)" : "var(--sage)" }}>Ate</span>
    </span>
  </div>
);
