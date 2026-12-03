import { useState } from "react";
import { Card, Btn, FieldLabel } from "../ui";
import { GOALS, RESTRICTIONS } from "../../lib/constants";

export const CompareMealInput = ({ onAnalyzeA, onAnalyzeB, loading }) => {
  const [mealA, setMealA] = useState("");
  const [mealB, setMealB] = useState("");
  const [goal, setGoal] = useState("balance");
  const [restr, setRestr] = useState([]);
  const [err, setErr] = useState("");
  const toggle = (r) => setRestr((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));

  const submit = () => {
    if (!mealA.trim() && !mealB.trim()) {
      setErr("Describe both meals to compare.");
      return;
    }
    if (!mealA.trim()) {
      setErr("Please describe Meal A.");
      return;
    }
    if (!mealB.trim()) {
      setErr("Please describe Meal B.");
      return;
    }
    setErr("");
    onAnalyzeA({ mealText: mealA.trim(), goal, restrictions: { tags: restr } });
    onAnalyzeB({ mealText: mealB.trim(), goal, restrictions: { tags: restr } });
  };

  const taStyle = {
    width: "100%",
    padding: "12px 14px",
    border: "1.5px solid var(--cream-d)",
    borderRadius: "var(--rad)",
    fontFamily: "var(--font)",
    fontSize: 14,
    color: "var(--ink)",
    background: "var(--cream)",
    resize: "none",
    outline: "none",
    lineHeight: 1.6,
    transition: "border-color .2s",
  };

  return (
    <Card style={{ padding: 22 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 16 }}>
        {[
          {
            label: "Meal A",
            badge: "var(--forest)",
            val: mealA,
            set: setMealA,
            ph: "e.g. Beef ramen with egg…",
          },
          {
            label: "Meal B",
            badge: "var(--sage)",
            val: mealB,
            set: setMealB,
            ph: "e.g. Grilled chicken salad…",
          },
        ].map(({ label, badge, val, set, ph }) => (
          <div key={label}>
            <div style={{ display: "flex", alignItems: "center", gap: 7, marginBottom: 8 }}>
              <div
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: "50%",
                  background: badge,
                  flexShrink: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 800,
                  fontSize: 11,
                  color: "var(--white)",
                }}
              >
                {label.slice(-1)}
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  color: "var(--ink-3)",
                  letterSpacing: ".08em",
                  textTransform: "uppercase",
                }}
              >
                {label}
              </span>
            </div>
            <textarea
              value={val}
              rows={4}
              placeholder={ph}
              onChange={(e) => {
                set(e.target.value);
                setErr("");
              }}
              style={taStyle}
              onFocus={(e) => (e.target.style.borderColor = "var(--forest-l)")}
              onBlur={(e) => (e.target.style.borderColor = "var(--cream-d)")}
            />
          </div>
        ))}
      </div>

      <div style={{ marginBottom: 14 }}>
        <FieldLabel>Goal — applies to both</FieldLabel>
        <div
          style={{
            display: "flex",
            gap: 3,
            background: "var(--cream)",
            borderRadius: "var(--rad)",
            padding: 3,
            boxShadow: "inset 0 1px 3px rgba(0,0,0,.05)",
          }}
        >
          {GOALS.map((g) => (
            <button
              key={g.id}
              onClick={() => setGoal(g.id)}
              style={{
                flex: 1,
                padding: "7px 6px",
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
      </div>

      <div style={{ marginBottom: 14 }}>
        <FieldLabel>Dietary Restrictions</FieldLabel>
        <div style={{ display: "flex", gap: 5, flexWrap: "wrap" }}>
          {RESTRICTIONS.map((r) => {
            const a = restr.includes(r);
            return (
              <button
                key={r}
                onClick={() => toggle(r)}
                style={{
                  fontFamily: "var(--font)",
                  fontSize: 12,
                  padding: "4px 11px",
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
      </div>

      {err && (
        <div style={{ fontSize: 13, color: "var(--red-s)", fontWeight: 500, marginBottom: 10 }}>
          {err}
        </div>
      )}

      <Btn
        loading={loading}
        onClick={submit}
        style={{ width: "100%", fontSize: 15, padding: "14px", justifyContent: "center" }}
      >
        Analyze Both Meals →
      </Btn>
    </Card>
  );
};
