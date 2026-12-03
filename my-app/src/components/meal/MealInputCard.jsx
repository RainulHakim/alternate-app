import { useState, useRef } from "react";
import { Card, Btn, Spinner, FieldLabel } from "../ui";
import { GOALS, RESTRICTIONS, EXAMPLES } from "../../lib/constants";

export const MealInputCard = ({ onAnalyze, loading }) => {
  const [meal, setMeal] = useState("");
  const [goal, setGoal] = useState("balance");
  const [restr, setRestr] = useState([]);
  const [shake, setShake] = useState(false);
  const [err, setErr] = useState("");
  const [imgPreview, setImgPreview] = useState(null);
  const [imgData, setImgData] = useState(null);
  const [imgLoading, setImgLoading] = useState(false);
  const fileRef = useRef(null);
  const toggle = (r) => setRestr((p) => (p.includes(r) ? p.filter((x) => x !== r) : [...p, r]));
  const submit = () => {
    if (!meal.trim()) {
      setShake(true);
      setErr("Please describe your meal or food.");
      setTimeout(() => setShake(false), 500);
      return;
    }
    if (meal.length > 2000) {
      setErr("Too long — max 2000 chars.");
      return;
    }
    setErr("");
    onAnalyze({ mealText: meal.trim(), goal, restrictions: { tags: restr } });
  };
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErr("Please select an image file.");
      return;
    }
    setImgLoading(true);
    setErr("");
    const reader = new FileReader();
    reader.onload = async (ev) => {
      const dataUrl = ev.target.result;
      const base64 = dataUrl.split(",")[1];
      setImgPreview(dataUrl);
      setImgData({ base64, mimeType: file.type });
      setImgLoading(false);
    };
    reader.onerror = () => {
      setErr("Could not read image.");
      setImgLoading(false);
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };
  const analyzeImage = async () => {
    if (!imgData) return;
    setErr("");
    try {
      onAnalyze({ imageData: imgData, goal, restrictions: { tags: restr } });
    } catch (e) {
      setErr(e.message || "Image analysis failed.");
    }
  };
  const clearImage = () => {
    setImgPreview(null);
    setImgData(null);
  };
  return (
    <Card style={{ padding: 28 }}>
      <div style={{ position: "relative" }}>
        <textarea
          value={meal}
          onChange={(e) => {
            setMeal(e.target.value);
            setErr("");
          }}
          placeholder="Type any food, drink, or meal… e.g. Pepsi, beef ramen, paneer curry, shawarma wrap"
          rows={4}
          maxLength={2000}
          style={{
            width: "100%",
            padding: "14px 16px",
            paddingRight: 48,
            border: `1.5px solid ${err ? "var(--red-s)" : "var(--cream-d)"}`,
            borderRadius: "var(--rad)",
            fontFamily: "var(--font)",
            fontSize: 15,
            color: "var(--ink)",
            background: "var(--cream)",
            resize: "none",
            outline: "none",
            lineHeight: 1.65,
            transition: "border-color .2s",
            animation: shake ? "shake .45s ease" : "none",
          }}
          onFocus={(e) => (e.target.style.borderColor = "var(--forest-l)")}
          onBlur={(e) => (e.target.style.borderColor = err ? "var(--red-s)" : "var(--cream-d)")}
        />
        <span
          style={{
            position: "absolute",
            bottom: 10,
            right: 12,
            fontSize: 10,
            color: meal.length > 1800 ? "var(--red-s)" : "var(--ink-3)",
            fontWeight: 500,
          }}
        >
          {meal.length}/2000
        </span>
        {/* Camera button */}
        <button
          onClick={() => fileRef.current?.click()}
          title="Analyze food from photo"
          style={{
            position: "absolute",
            top: 10,
            right: 10,
            width: 32,
            height: 32,
            border: "1.5px solid var(--cream-d)",
            borderRadius: 8,
            background: "var(--white)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            transition: "all .18s",
            zIndex: 2,
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.borderColor = "var(--sage)";
            e.currentTarget.style.background = "var(--sage-2xl)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.borderColor = "var(--cream-d)";
            e.currentTarget.style.background = "var(--white)";
          }}
        >
          📷
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleFileChange}
          style={{ display: "none" }}
        />
      </div>
      {/* Image preview */}
      {(imgPreview || imgLoading) && (
        <div
          style={{
            marginTop: 10,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            background: "var(--sage-2xl)",
            borderRadius: "var(--rad)",
          }}
        >
          {imgLoading ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "var(--forest-l)",
              }}
            >
              <Spinner size={16} color="var(--forest-l)" />
              Reading image…
            </div>
          ) : (
            <>
              <img
                src={imgPreview}
                alt="food"
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 8,
                  objectFit: "cover",
                  flexShrink: 0,
                }}
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{ fontSize: 13, fontWeight: 600, color: "var(--forest)", marginBottom: 4 }}
                >
                  Image ready
                </div>
                <div style={{ fontSize: 12, color: "var(--forest-l)" }}>
                  Click below to analyze with AI vision
                </div>
              </div>
              <button
                onClick={clearImage}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontSize: 18,
                  color: "var(--ink-3)",
                  lineHeight: 1,
                  padding: "0 4px",
                }}
              >
                ×
              </button>
            </>
          )}
        </div>
      )}
      <div
        style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 10, alignItems: "center" }}
      >
        <span
          style={{
            fontSize: 11,
            color: "var(--ink-3)",
            fontWeight: 700,
            letterSpacing: ".06em",
            textTransform: "uppercase",
          }}
        >
          Try:
        </span>
        {EXAMPLES.map((ex) => (
          <button
            key={ex}
            onClick={() => {
              setMeal(ex);
              setErr("");
              clearImage();
            }}
            style={{
              fontFamily: "var(--font)",
              fontSize: 12,
              padding: "4px 12px",
              border: "1.5px solid var(--cream-d)",
              borderRadius: "var(--rad-p)",
              background: "var(--cream)",
              color: "var(--ink-2)",
              cursor: "pointer",
              transition: "all .18s",
              fontWeight: 500,
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "var(--sage-2xl)";
              e.target.style.color = "var(--forest)";
              e.target.style.borderColor = "var(--sage-l)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "var(--cream)";
              e.target.style.color = "var(--ink-2)";
              e.target.style.borderColor = "var(--cream-d)";
            }}
          >
            {ex}
          </button>
        ))}
      </div>
      <div style={{ marginTop: 18 }}>
        <FieldLabel>Your Goal</FieldLabel>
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
                padding: "8px 6px",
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
      <div style={{ marginTop: 16 }}>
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
      </div>
      {err && (
        <div style={{ marginTop: 10, fontSize: 13, color: "var(--red-s)", fontWeight: 500 }}>
          {err}
        </div>
      )}
      {imgData ? (
        <Btn
          loading={loading}
          onClick={analyzeImage}
          style={{
            width: "100%",
            marginTop: 20,
            fontSize: 15,
            padding: "15px",
            justifyContent: "center",
          }}
        >
          {loading ? "Analyzing image with AI…" : "Analyze Photo →"}
        </Btn>
      ) : (
        <Btn
          loading={loading}
          onClick={submit}
          style={{
            width: "100%",
            marginTop: 20,
            fontSize: 15,
            padding: "15px",
            justifyContent: "center",
          }}
        >
          {loading ? "Analyzing with AI…" : "Analyze Meal →"}
        </Btn>
      )}
    </Card>
  );
};
