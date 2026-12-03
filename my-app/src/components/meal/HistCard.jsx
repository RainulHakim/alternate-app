import { NutrientRibbon } from "../nutrition/NutrientRibbon";
import { Pill, Card } from "../ui";
import { GOALS } from "../../lib/constants";
import { getDietTier } from "../../lib/scoring";

export const HistCard = ({ item, onView, onCompare, onDelete }) => {
  const date = new Date(item.created_at).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const isDiet = item.type === "diet_check" || item.result?.type === "diet_check";
  const dietTier = isDiet ? getDietTier(item.result?.diet_score || 0) : null;
  return (
    <Card hover style={{ padding: 18, cursor: "pointer" }} onClick={() => onView(item)}>
      <div
        style={{
          fontWeight: 800,
          fontSize: 15,
          marginBottom: 5,
          overflow: "hidden",
          textOverflow: "ellipsis",
          whiteSpace: "nowrap",
        }}
      >
        {item.result.title}
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 12 }}>
        {isDiet ? (
          <Pill style={{ background: "var(--sage-2xl)", color: "var(--forest)" }}>Diet Check</Pill>
        ) : (
          <Pill>{GOALS.find((g) => g.id === item.goal)?.label || item.goal}</Pill>
        )}
        <span style={{ fontSize: 11, color: "var(--ink-3)", fontWeight: 500 }}>{date}</span>
      </div>
      {isDiet ? (
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontWeight: 800, fontSize: 22, color: dietTier?.color || "var(--forest)" }}>
            {item.result.diet_score ?? "—"}
          </div>
          <div>
            <div style={{ fontSize: 11, color: "var(--ink-3)" }}>/ 100</div>
            <div
              style={{ fontSize: 12, fontWeight: 600, color: dietTier?.color || "var(--forest)" }}
            >
              {dietTier?.emoji} {dietTier?.label}
            </div>
          </div>
          {item.result.summary && (
            <div
              style={{
                flex: 1,
                fontSize: 12,
                color: "var(--ink-2)",
                lineHeight: 1.5,
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 2,
                WebkitBoxOrient: "vertical",
              }}
            >
              {item.result.summary}
            </div>
          )}
        </div>
      ) : (
        <NutrientRibbon nutrition={item.result.nutrition_estimate} size="mini" />
      )}
      <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 12 }}>
        {!isDiet && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onCompare(item);
            }}
            style={{
              fontSize: 11,
              padding: "4px 12px",
              border: "1.5px solid var(--cream-d)",
              borderRadius: "var(--rad-p)",
              background: "transparent",
              color: "var(--ink-2)",
              cursor: "pointer",
              fontWeight: 600,
              fontFamily: "var(--font)",
              transition: "all .18s",
            }}
            onMouseEnter={(e) => {
              e.target.style.borderColor = "var(--sage)";
              e.target.style.color = "var(--forest)";
            }}
            onMouseLeave={(e) => {
              e.target.style.borderColor = "var(--cream-d)";
              e.target.style.color = "var(--ink-2)";
            }}
          >
            Compare
          </button>
        )}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete(item.id);
          }}
          style={{
            fontSize: 11,
            padding: "4px 12px",
            border: "1.5px solid var(--cream-d)",
            borderRadius: "var(--rad-p)",
            background: "transparent",
            color: "var(--ink-3)",
            cursor: "pointer",
            fontFamily: "var(--font)",
            transition: "all .18s",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "var(--red-s)";
            e.target.style.borderColor = "var(--red-s)";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "var(--ink-3)";
            e.target.style.borderColor = "var(--cream-d)";
          }}
        >
          ✕
        </button>
      </div>
    </Card>
  );
};
