import { useState } from "react";
import { fetchCompare } from "../api/client";
import { HeroBg } from "../components/layout/HeroBg";
import { Logo } from "../components/layout/Logo";
import { CompareMealInput } from "../components/meal/CompareMealInput";
import { MealInputCard } from "../components/meal/MealInputCard";
import { ResultsView } from "../components/meal/ResultsView";
import { Pill, Card, Btn, StatNum } from "../components/ui";
import { useVis } from "../hooks/useAnimations";

export const HomePage = ({
  setPage,
  onAnalyze,
  loading,
  result,
  onAnalyze2,
  loading2,
  result2,
}) => {
  const [sRef, sVis] = useVis(0.18);
  const [gRef, gVis] = useVis(0.1);
  const [hRef, hVis] = useVis(0.1);
  const [iRef, iVis] = useVis(0.1);
  const [compareMode, setCompareMode] = useState(false);
  const [homeCmpVerdict, setHomeCmpVerdict] = useState(null);
  const [homeCmpVLoading, setHomeCmpVLoading] = useState(false);
  const generateHomeCmpVerdict = async () => {
    if (!result || !result2) return;
    setHomeCmpVLoading(true);
    try {
      const v = await fetchCompare({
        analysisA: { result },
        analysisB: { result: result2 },
        goal: "balance",
        restrictions: { tags: [] },
      });
      setHomeCmpVerdict(v);
    } catch {
      /* ignore */
    } finally {
      setHomeCmpVLoading(false);
    }
  };
  return (
    <div>
      <section
        style={{
          position: "relative",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "flex-start",
          padding: "100px clamp(16px,5vw,72px) 60px",
          overflow: "hidden",
          background: "var(--cream)",
        }}
      >
        <HeroBg />
        <div
          style={{
            maxWidth: 640,
            margin: "0 auto",
            width: "100%",
            position: "relative",
            zIndex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
          }}
        >
          <div>
            <div style={{ animation: "fadeUp .7s .05s both" }}>
              <Pill size="md">AI-Powered Nutrition Intelligence</Pill>
            </div>
            <h1
              style={{
                fontWeight: 800,
                fontSize: "clamp(38px,5vw,66px)",
                lineHeight: 1.06,
                letterSpacing: "-.03em",
                marginTop: 20,
                marginBottom: 22,
                animation: "fadeUp .7s .15s both",
              }}
            >
              Know your food.
              <br />
              <span style={{ color: "var(--forest-l)" }}>Own your health.</span>
            </h1>
            <p
              style={{
                fontSize: 16,
                color: "var(--ink-2)",
                lineHeight: 1.75,
                maxWidth: 460,
                marginBottom: 34,
                marginLeft: "auto",
                marginRight: "auto",
                animation: "fadeUp .7s .25s both",
              }}
            >
              Analyze meals, check your full diet, earn points for eating well, and compete with
              friends on the leaderboard.
            </p>
            <div
              style={{
                display: "flex",
                gap: 12,
                flexWrap: "wrap",
                justifyContent: "center",
                animation: "fadeUp .7s .35s both",
              }}
            >
              <Btn onClick={() => setPage("app:diet")}>Check My Diet</Btn>
              <Btn
                variant="ghost"
                onClick={() =>
                  document.getElementById("how")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                How it works ↓
              </Btn>
            </div>
            <div
              style={{
                display: "flex",
                gap: 28,
                marginTop: 38,
                paddingTop: 28,
                borderTop: "1px solid var(--cream-d)",
                justifyContent: "center",
                animation: "fadeUp .7s .45s both",
              }}
            >
              {[
                ["⭐ Points", "earn for healthy choices"],
                ["🏆 Leaderboard", "compete with friends"],
                ["📊 Diet Score", "track weekly progress"],
              ].map(([n, l]) => (
                <div key={n}>
                  <div
                    style={{
                      fontWeight: 800,
                      fontSize: 18,
                      color: "var(--forest-l)",
                      lineHeight: 1,
                    }}
                  >
                    {n}
                  </div>
                  <div
                    style={{
                      fontSize: 11,
                      color: "var(--ink-3)",
                      marginTop: 4,
                      lineHeight: 1.4,
                      maxWidth: 100,
                    }}
                  >
                    {l}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div
          style={{
            width: "100%",
            position: "relative",
            zIndex: 1,
            maxWidth: compareMode ? 840 : 520,
            margin: "48px auto 0",
            transition: "max-width .45s var(--ease)",
          }}
        >
          {/* Input area */}
          {compareMode ? (
            <div style={{ animation: "fadeUp .35s both" }}>
              <CompareMealInput
                onAnalyzeA={onAnalyze}
                onAnalyzeB={onAnalyze2}
                loading={loading || loading2}
              />
            </div>
          ) : (
            <MealInputCard onAnalyze={onAnalyze} loading={loading} />
          )}

          {/* Results */}
          {(result || result2) && compareMode ? (
            <div
              style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 18 }}
            >
              <div>
                {result && <ResultsView result={result} canSave={false} isDemo onSave={() => {}} />}
              </div>
              <div>
                {result2 && (
                  <ResultsView result={result2} canSave={false} isDemo onSave={() => {}} />
                )}
              </div>
            </div>
          ) : (
            result &&
            !compareMode && (
              <div style={{ marginTop: 18 }}>
                <ResultsView result={result} canSave={false} isDemo onSave={() => {}} />
              </div>
            )
          )}

          {/* Compare toggle */}
          <div style={{ textAlign: "center", marginTop: 14 }}>
            <button
              onClick={() => {
                setCompareMode((c) => !c);
                setHomeCmpVerdict(null);
              }}
              style={{
                fontFamily: "var(--font)",
                fontSize: 12,
                fontWeight: 600,
                padding: "7px 18px",
                borderRadius: "var(--rad-p)",
                cursor: "pointer",
                border: `1.5px solid ${compareMode ? "var(--sage-l)" : "var(--cream-dd)"}`,
                background: compareMode ? "var(--sage-2xl)" : "rgba(255,255,255,.75)",
                color: compareMode ? "var(--forest)" : "var(--ink-3)",
                backdropFilter: "blur(8px)",
                transition: "all .2s",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ fontSize: 14 }}>{compareMode ? "✕" : "⇄"}</span>
              {compareMode ? "Back to single meal" : "Compare two meals"}
            </button>
          </div>

          {/* Verdict */}
          {compareMode && result && result2 && (
            <div style={{ marginTop: 20, animation: "fadeUp .5s both" }}>
              <Card style={{ padding: 22 }}>
                <div
                  style={{ fontWeight: 800, fontSize: 15, marginBottom: 12, textAlign: "center" }}
                >
                  {result.title} <span style={{ color: "var(--ink-3)", fontWeight: 400 }}>vs.</span>{" "}
                  {result2.title}
                </div>
                {!homeCmpVerdict ? (
                  <div style={{ textAlign: "center" }}>
                    <Btn
                      loading={homeCmpVLoading}
                      onClick={generateHomeCmpVerdict}
                      style={{ fontSize: 13, padding: "9px 22px" }}
                    >
                      Get AI Verdict →
                    </Btn>
                  </div>
                ) : (
                  <div style={{ animation: "fadeUp .4s both" }}>
                    {homeCmpVerdict.verdict_title && (
                      <div style={{ textAlign: "center", marginBottom: 10 }}>
                        <div
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 8,
                            background: "var(--forest)",
                            color: "var(--white)",
                            padding: "8px 18px",
                            borderRadius: "var(--rad-p)",
                            fontWeight: 700,
                            fontSize: 13,
                          }}
                        >
                          ★ {homeCmpVerdict.verdict_title}
                        </div>
                      </div>
                    )}
                    {homeCmpVerdict.verdict_summary && (
                      <div
                        style={{
                          fontSize: 14,
                          color: "var(--ink-2)",
                          lineHeight: 1.65,
                          marginBottom: 10,
                          textAlign: "center",
                        }}
                      >
                        {homeCmpVerdict.verdict_summary}
                      </div>
                    )}
                    {homeCmpVerdict.recommendation && (
                      <div
                        style={{
                          padding: "10px 14px",
                          background: "var(--sage-2xl)",
                          borderRadius: "var(--rad)",
                          fontSize: 13,
                          color: "var(--forest)",
                          fontWeight: 600,
                          lineHeight: 1.6,
                          textAlign: "center",
                        }}
                      >
                        {homeCmpVerdict.recommendation}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section
        ref={sRef}
        style={{ background: "var(--forest)", padding: "80px clamp(16px,5vw,72px)" }}
      >
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <div
            style={{
              marginBottom: 52,
              opacity: sVis ? 1 : 0,
              transform: sVis ? "none" : "translateY(18px)",
              transition: "all .6s var(--ease)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage-l)",
                letterSpacing: ".14em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              The state of our health
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(28px,4vw,52px)",
                color: "var(--white)",
                lineHeight: 1.08,
                letterSpacing: "-.025em",
              }}
            >
              The data is clear.
              <br />
              <span style={{ color: "var(--sage-l)" }}>What we eat is hurting us.</span>
            </h2>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))" }}
          >
            {[
              { n: 50, s: "%", l: "of Americans have prediabetes or diabetes", src: "CDC 2024" },
              {
                n: 75,
                s: "%",
                l: "of adults have at least one chronic condition",
                src: "CDC 2023",
              },
              {
                n: 90,
                s: "%",
                l: "of US healthcare spending treats chronic disease",
                src: "realfood.gov",
              },
              {
                n: 68,
                s: "%",
                l: "of a US child's diet is ultra-processed food",
                src: "JAMA 2023",
              },
            ].map((st, i) => (
              <div
                key={i}
                style={{
                  padding: "40px 28px",
                  borderRight: i < 3 ? "1px solid rgba(255,255,255,.06)" : "none",
                  opacity: sVis ? 1 : 0,
                  transform: sVis ? "none" : "translateY(22px)",
                  transition: `all .55s ${0.08 + i * 0.1}s var(--ease)`,
                }}
              >
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: "clamp(50px,6vw,76px)",
                    lineHeight: 1,
                    color: "var(--sage-l)",
                    marginBottom: 14,
                    letterSpacing: "-.04em",
                  }}
                >
                  {sVis && <StatNum target={st.n} suffix={st.s} />}
                </div>
                <div
                  style={{
                    fontSize: 14,
                    color: "rgba(255,255,255,.62)",
                    lineHeight: 1.55,
                    marginBottom: 6,
                  }}
                >
                  {st.l}
                </div>
                <div
                  style={{
                    fontSize: 10,
                    color: "rgba(255,255,255,.25)",
                    fontWeight: 600,
                    letterSpacing: ".04em",
                  }}
                >
                  {st.src}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bridge */}
      <section
        style={{
          background: "var(--forest-l)",
          padding: "64px clamp(16px,5vw,72px)",
          textAlign: "center",
        }}
      >
        <div style={{ maxWidth: 680, margin: "0 auto" }}>
          <h2
            style={{
              fontWeight: 800,
              fontSize: "clamp(24px,3.8vw,48px)",
              color: "var(--white)",
              lineHeight: 1.1,
              letterSpacing: "-.025em",
            }}
          >
            Small swaps.
            <br />
            <span style={{ color: "var(--sage-xl)" }}>Massive impact over time.</span>
          </h2>
          <p
            style={{
              fontSize: 16,
              color: "rgba(255,255,255,.72)",
              marginTop: 18,
              lineHeight: 1.75,
            }}
          >
            AlternAte uses AI to find the version of your favourite meals that supports your goals —
            without removing the joy.
          </p>
        </div>
      </section>

      {/* Impact */}
      <section
        ref={iRef}
        style={{ background: "var(--cream-d)", padding: "80px clamp(16px,5vw,72px)" }}
      >
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <div
            style={{
              marginBottom: 48,
              opacity: iVis ? 1 : 0,
              transform: iVis ? "none" : "translateY(16px)",
              transition: "all .55s var(--ease)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage)",
                letterSpacing: ".14em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              What AlternAte delivers
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(26px,3.6vw,46px)",
                lineHeight: 1.1,
                letterSpacing: "-.025em",
              }}
            >
              Real improvements,
              <br />
              <span style={{ color: "var(--forest-l)" }}>without losing what you love.</span>
            </h2>
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit,minmax(200px,1fr))",
              gap: 14,
            }}
          >
            {[
              {
                n: 350,
                s: "kcal",
                l: "avg daily calorie reduction with consistent swaps",
                c: "var(--forest)",
              },
              {
                n: 2,
                s: "×",
                l: "protein improvement achievable in most meals",
                c: "var(--forest-l)",
              },
              {
                n: 78,
                s: "%",
                l: "of users say alternatives tasted just as good",
                c: "var(--sage)",
              },
              {
                n: 3,
                s: " swaps",
                l: "per day meaningfully shifts weekly nutritional balance",
                c: "var(--sage)",
              },
            ].map((item, i) => (
              <Card
                key={i}
                style={{
                  padding: "28px 22px",
                  opacity: iVis ? 1 : 0,
                  transform: iVis ? "none" : "translateY(18px)",
                  transition: `all .5s ${0.08 + i * 0.1}s var(--ease)`,
                }}
              >
                <div
                  style={{
                    fontWeight: 800,
                    color: item.c,
                    lineHeight: 1,
                    marginBottom: 10,
                    fontSize: "clamp(36px,4vw,54px)",
                    letterSpacing: "-.03em",
                  }}
                >
                  {iVis && <StatNum target={item.n} suffix={item.s} dur={1400} />}
                </div>
                <div style={{ fontSize: 13, color: "var(--ink-2)", lineHeight: 1.6 }}>{item.l}</div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Goals */}
      <section
        ref={gRef}
        style={{ background: "var(--white)", padding: "80px clamp(16px,5vw,72px)" }}
      >
        <div
          style={{
            maxWidth: 1040,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          <div
            style={{
              position: "sticky",
              top: 80,
              opacity: gVis ? 1 : 0,
              transform: gVis ? "none" : "translateY(16px)",
              transition: "all .55s var(--ease)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage)",
                letterSpacing: ".14em",
                textTransform: "uppercase",
                marginBottom: 14,
              }}
            >
              Our Purpose
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(28px,3.8vw,50px)",
                lineHeight: 1.06,
                letterSpacing: "-.025em",
                marginBottom: 18,
              }}
            >
              Our
              <br />
              <span style={{ color: "var(--forest-l)" }}>Goals</span>
            </h2>
            <p style={{ fontSize: 15, color: "var(--ink-2)", lineHeight: 1.75, maxWidth: 340 }}>
              We built AlternAte because nutrition advice is often overwhelming, judgmental, and
              disconnected from how real people actually eat.
            </p>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            {[
              {
                n: "01",
                t: "Diet Analyzer",
                d: "Drop what you eat in a day — AI scores it, finds gaps, and suggests real improvements in seconds.",
              },
              {
                n: "02",
                t: "Meal-by-meal analysis",
                d: "Type or photo any meal and get 3 smarter swaps that fit your goal without losing the taste.",
              },
              {
                n: "03",
                t: "Weekly health score",
                d: "An objective 0–100 score based on your actual eating habits — not guesswork.",
              },
              {
                n: "04",
                t: "Friends leaderboard",
                d: "See how your score stacks up and use friendly competition as your motivation to eat better.",
              },
              {
                n: "05",
                t: "Camera scan",
                d: "Point your camera at any food and let AI identify it and analyze its nutrition instantly.",
              },
            ].map((g, i) => (
              <div
                key={i}
                style={{
                  padding: "18px 22px",
                  borderLeft: `3px solid ${gVis ? "var(--sage-l)" : "transparent"}`,
                  background: gVis ? "var(--cream)" : "transparent",
                  borderRadius: "0 var(--rad) var(--rad) 0",
                  opacity: gVis ? 1 : 0,
                  transform: gVis ? "none" : "translateX(-16px)",
                  transition: `all .48s ${0.06 + i * 0.09}s var(--ease)`,
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateX(4px)";
                  e.currentTarget.style.background = "var(--sage-2xl)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "";
                  e.currentTarget.style.background = "var(--cream)";
                }}
              >
                <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: "var(--sage)",
                      paddingTop: 2,
                      flexShrink: 0,
                    }}
                  >
                    {g.n}
                  </span>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 3 }}>{g.t}</div>
                    <div style={{ color: "var(--ink-2)", fontSize: 13, lineHeight: 1.6 }}>
                      {g.d}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section
        id="how"
        ref={hRef}
        style={{ background: "var(--forest)", padding: "80px clamp(16px,5vw,72px)" }}
      >
        <div style={{ maxWidth: 1040, margin: "0 auto" }}>
          <div
            style={{
              marginBottom: 52,
              opacity: hVis ? 1 : 0,
              transform: hVis ? "none" : "translateY(16px)",
              transition: "all .55s var(--ease)",
            }}
          >
            <div
              style={{
                fontSize: 10,
                fontWeight: 700,
                color: "var(--sage-l)",
                letterSpacing: ".14em",
                textTransform: "uppercase",
                marginBottom: 12,
              }}
            >
              Simple by design
            </div>
            <h2
              style={{
                fontWeight: 800,
                fontSize: "clamp(26px,4vw,52px)",
                color: "var(--white)",
                lineHeight: 1.1,
                letterSpacing: "-.025em",
              }}
            >
              How it works
            </h2>
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))" }}
          >
            {[
              {
                n: "01",
                t: "Drop your diet or scan a meal",
                d: "Paste what you eat in a day, or type / photo a single meal — any format works.",
              },
              {
                n: "02",
                t: "AI scores and analyzes it",
                d: "Get a detailed breakdown of what's working, what's missing, and what's excessive.",
              },
              {
                n: "03",
                t: "Get smarter suggestions",
                d: "Specific food swaps and additions tailored to your goal — not generic advice.",
              },
              {
                n: "04",
                t: "Track your weekly score",
                d: "Watch your 0–100 health score improve over time as you log more meals.",
              },
              {
                n: "05",
                t: "Compete on the leaderboard",
                d: "Earn points, rank up among friends, and use competition as your daily motivator.",
              },
            ].map((s, i) => (
              <div
                key={i}
                style={{
                  padding: "36px 28px",
                  borderRight: i < 4 ? "1px solid rgba(255,255,255,.07)" : "none",
                  opacity: hVis ? 1 : 0,
                  transform: hVis ? "none" : "translateY(20px)",
                  transition: `all .5s ${0.08 + i * 0.12}s var(--ease)`,
                }}
              >
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: 28,
                    color: "rgba(255,255,255,.1)",
                    lineHeight: 1,
                    marginBottom: 14,
                  }}
                >
                  {s.n}
                </div>
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 17,
                    color: "var(--white)",
                    marginBottom: 8,
                    lineHeight: 1.3,
                  }}
                >
                  {s.t}
                </div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,.55)", lineHeight: 1.7 }}>
                  {s.d}
                </div>
              </div>
            ))}
          </div>
          <div
            style={{
              marginTop: 52,
              textAlign: "center",
              opacity: hVis ? 1 : 0,
              transition: "opacity .5s .5s",
            }}
          >
            <Btn
              onClick={() => setPage("app:diet")}
              style={{ background: "var(--sage)", color: "var(--forest)" }}
            >
              Check My Diet →
            </Btn>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        style={{
          background: "var(--sage)",
          padding: "72px clamp(16px,5vw,72px)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            fontWeight: 800,
            fontSize: "clamp(24px,4vw,52px)",
            color: "var(--white)",
            lineHeight: 1.08,
            letterSpacing: "-.025em",
            marginBottom: 16,
          }}
        >
          Your next meal is already good.
          <br />
          <span style={{ color: "var(--sage-xl)" }}>Let's make it a little better.</span>
        </h2>
        <p style={{ fontSize: 16, color: "rgba(255,255,255,.78)", marginBottom: 32 }}>
          Free to use. No subscriptions. No diet dogma.
        </p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Btn
            onClick={() => setPage("auth")}
            style={{ background: "var(--white)", color: "var(--forest)" }}
          >
            Create Free Account
          </Btn>
          <Btn
            variant="ghost"
            onClick={() => setPage("app")}
            style={{ borderColor: "rgba(255,255,255,.4)", color: "var(--white)" }}
          >
            Try as Guest
          </Btn>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ background: "var(--ink)", padding: "40px clamp(16px,5vw,72px)" }}>
        <div
          style={{
            maxWidth: 1040,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 20,
          }}
        >
          <Logo light />
          <div
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,.28)",
              maxWidth: 420,
              lineHeight: 1.65,
              textAlign: "right",
            }}
          >
            AlternAte does not provide medical, dietary, or clinical advice. All analysis is for
            informational purposes only.
          </div>
        </div>
      </footer>
    </div>
  );
};
