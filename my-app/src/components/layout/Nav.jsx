import { useState, useEffect } from "react";
import { Logo } from "./Logo";
import { Btn } from "../ui";

export const Nav = ({ page, setPage, user, onLogout, points }) => {
  const [sc, setSc] = useState(false);
  useEffect(() => {
    const fn = () => setSc(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    { id: "home", l: "Home" },
    { id: "app", l: "Analyze" },
    ...(user
      ? [
          { id: "history", l: "Meal Log" },
          { id: "friends", l: "Leaderboard" },
          { id: "insights", l: "Insights" },
        ]
      : []),
  ];
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: sc ? "rgba(247,244,239,.94)" : "transparent",
        backdropFilter: sc ? "blur(16px)" : "none",
        boxShadow: sc ? "0 1px 0 rgba(26,58,40,.06)" : "none",
        transition: "all .35s",
        padding: "0 clamp(16px,4vw,52px)",
        height: 62,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <Logo onClick={() => setPage("home")} />
      <div style={{ display: "flex", gap: 2, alignItems: "center" }}>
        {links.map(({ id, l }) => {
          const isActive = page === id || (id === "app" && page === "app:diet");
          return (
            <button
              key={id}
              onClick={() => setPage(id)}
              style={{
                fontFamily: "var(--font)",
                fontSize: 14,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? "var(--forest)" : "var(--ink-2)",
                background: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "6px 12px",
                borderRadius: 8,
                transition: "color .18s",
              }}
            >
              {l}
            </button>
          );
        })}
        {user && points > 0 && (
          <div
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "var(--amber)",
              background: "var(--amber-l)",
              padding: "4px 10px",
              borderRadius: "var(--rad-p)",
              marginLeft: 4,
              letterSpacing: ".01em",
            }}
          >
            ⭐ {points}
          </div>
        )}
        {user ? (
          <button
            onClick={onLogout}
            style={{
              fontFamily: "var(--font)",
              fontSize: 13,
              fontWeight: 600,
              padding: "7px 16px",
              border: "1.5px solid var(--cream-dd)",
              borderRadius: "var(--rad-p)",
              background: "transparent",
              color: "var(--ink-2)",
              cursor: "pointer",
              marginLeft: 6,
              transition: "all .2s",
            }}
          >
            Sign Out
          </button>
        ) : (
          <Btn
            onClick={() => setPage("auth")}
            style={{ fontSize: 13, padding: "8px 20px", marginLeft: 6 }}
          >
            Sign In
          </Btn>
        )}
      </div>
    </nav>
  );
};
