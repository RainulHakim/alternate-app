import { useState } from "react";
import { Card, Btn, FieldLabel } from "../components/ui";
import { GOALS, RESTRICTIONS } from "../lib/constants";

export const SettingsPage = ({ settings, onSave }) => {
  const [goal, setGoal] = useState(settings.goal || "balance");
  const [restr, setRestr] = useState(settings.restrictions?.tags || []);
  const [name, setName] = useState(settings.name || "");
  const [saved, setSaved] = useState(false);
  const toggle = (r) => setRestr((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));
  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", paddingTop: 80 }}>
      <div style={{ maxWidth: 560, margin: "0 auto", padding: "44px clamp(16px,4vw,32px)" }}>
        <div style={{ marginBottom: 28 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--ink-3)",
              letterSpacing: ".12em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Preferences
          </div>
          <h1 style={{ fontWeight: 800, fontSize: 34, letterSpacing: "-.03em" }}>Settings</h1>
        </div>
        <Card style={{ padding: 26 }}>
          <FieldLabel>Display Name</FieldLabel>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            style={{
              width: "100%",
              padding: "10px 14px",
              border: "1.5px solid var(--cream-d)",
              borderRadius: "var(--rad)",
              fontFamily: "var(--font)",
              fontSize: 14,
              color: "var(--ink)",
              background: "var(--cream)",
              outline: "none",
              marginBottom: 18,
            }}
          />
          <FieldLabel>Default Goal</FieldLabel>
          <div
            style={{
              display: "flex",
              gap: 3,
              background: "var(--cream)",
              borderRadius: "var(--rad)",
              padding: 3,
              marginBottom: 18,
            }}
          >
            {GOALS.map((g) => (
              <button
                key={g.id}
                onClick={() => setGoal(g.id)}
                style={{
                  flex: 1,
                  padding: "7px 4px",
                  borderRadius: 10,
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "var(--font)",
                  fontSize: 12,
                  fontWeight: goal === g.id ? 700 : 500,
                  background: goal === g.id ? "var(--white)" : "transparent",
                  color: goal === g.id ? "var(--forest)" : "var(--ink-2)",
                  boxShadow: goal === g.id ? "var(--sh-s)" : "none",
                  transition: "all .2s",
                }}
              >
                {g.label}
              </button>
            ))}
          </div>
          <FieldLabel>Default Restrictions</FieldLabel>
          <div style={{ display: "flex", gap: 5, flexWrap: "wrap", marginBottom: 24 }}>
            {RESTRICTIONS.map((r) => {
              const a = restr.includes(r);
              return (
                <button
                  key={r}
                  onClick={() => toggle(r)}
                  style={{
                    fontFamily: "var(--font)",
                    fontSize: 12,
                    padding: "5px 12px",
                    border: `1.5px solid ${a ? "var(--sage)" : "var(--cream-d)"}`,
                    borderRadius: "var(--rad-p)",
                    cursor: "pointer",
                    fontWeight: a ? 700 : 500,
                    background: a ? "var(--sage-2xl)" : "transparent",
                    color: a ? "var(--forest-l)" : "var(--ink-2)",
                    transition: "all .18s",
                  }}
                >
                  {r}
                </button>
              );
            })}
          </div>
          <Btn
            onClick={() => {
              onSave({ goal, restrictions: { tags: restr }, name });
              setSaved(true);
              setTimeout(() => setSaved(false), 2500);
            }}
            style={{
              width: "100%",
              justifyContent: "center",
              background: saved ? "var(--forest-l)" : "var(--forest)",
            }}
          >
            {saved ? "✓ Saved!" : "Save Settings"}
          </Btn>
        </Card>
      </div>
    </div>
  );
};
