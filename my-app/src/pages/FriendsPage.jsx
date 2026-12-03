import { Card, Btn } from "../components/ui";
import { MOCK_FRIENDS } from "../lib/constants";
import { getLastWeekAnalyses, getDietTier, calculateHealthScore } from "../lib/scoring";

export const FriendsPage = ({ history, user, points }) => {
  const weekAnalyses = getLastWeekAnalyses(history);
  const healthScore = calculateHealthScore(weekAnalyses);
  const userScore = healthScore ? healthScore.overall : history.length > 0 ? 15 : 0;
  const userMeals = history.length;
  const userStreak = weekAnalyses.length;
  const myTier = getDietTier(userScore);

  const all = [
    ...MOCK_FRIENDS,
    {
      name: user?.name || "You",
      emoji: "⭐",
      score: userScore,
      meals: userMeals,
      streak: userStreak,
      lastActivity: userMeals > 0 ? "logged a meal this week" : "hasn't logged meals yet",
      activityTime: "just now",
      pts: "+" + points,
      isMe: true,
    },
  ].sort((a, b) => b.score - a.score);
  const myRank = all.findIndex((f) => f.isMe) + 1;

  return (
    <div style={{ minHeight: "100vh", background: "var(--cream)", paddingTop: 62 }}>
      {/* Dark header band */}
      <div style={{ background: "var(--forest)", padding: "44px clamp(16px,5vw,52px) 56px" }}>
        <div style={{ maxWidth: 760, margin: "0 auto" }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--sage-l)",
              letterSpacing: ".13em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            Social Competition
          </div>
          <h1
            style={{
              fontWeight: 800,
              fontSize: "clamp(28px,4vw,40px)",
              color: "var(--white)",
              letterSpacing: "-.03em",
              marginBottom: 6,
              lineHeight: 1.1,
            }}
          >
            Leaderboard
          </h1>
          <p style={{ color: "rgba(255,255,255,.55)", fontSize: 14, marginBottom: 28 }}>
            Weekly health scores. The better you eat, the higher you climb.
          </p>
          {/* My rank card */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 16,
              background: "rgba(255,255,255,.09)",
              borderRadius: "var(--rad-l)",
              padding: "16px 22px",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(255,255,255,.1)",
            }}
          >
            <div style={{ fontSize: 32, lineHeight: 1 }}>🏆</div>
            <div>
              <div
                style={{ fontWeight: 800, fontSize: 18, color: "var(--white)", lineHeight: 1.15 }}
              >
                You're ranked #{myRank} this week
              </div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,.55)", marginTop: 4 }}>
                Score {userScore}/100 · {myTier.emoji} {myTier.label} · {userMeals} meal
                {userMeals !== 1 ? "s" : ""} logged
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 760,
          margin: "0 auto",
          padding: "0 clamp(16px,4vw,32px) 52px",
          marginTop: -24,
        }}
      >
        {/* Leaderboard card */}
        <Card
          style={{ padding: 0, overflow: "hidden", marginBottom: 20, boxShadow: "var(--sh-m)" }}
        >
          {/* Table header */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "48px 1fr auto",
              gap: 0,
              padding: "10px 20px",
              background: "var(--cream-d)",
              fontSize: 10,
              fontWeight: 700,
              color: "var(--ink-3)",
              letterSpacing: ".1em",
              textTransform: "uppercase",
            }}
          >
            <div style={{ textAlign: "center" }}>Rank</div>
            <div style={{ paddingLeft: 52 }}>Player</div>
            <div>Score</div>
          </div>

          {all.map((f, i) => {
            const t = getDietTier(f.score);
            const medals = ["🥇", "🥈", "🥉"];
            return (
              <div
                key={f.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 0,
                  padding: "14px 20px",
                  background: f.isMe
                    ? "var(--forest)"
                    : i % 2 === 0
                      ? "var(--white)"
                      : "var(--cream)",
                  borderBottom: "1px solid var(--cream-d)",
                  transition: "all .15s",
                  animation: `fadeUp .4s ${i * 0.06}s both`,
                }}
                onMouseEnter={(e) => {
                  if (!f.isMe) e.currentTarget.style.background = "var(--sage-2xl)";
                }}
                onMouseLeave={(e) => {
                  if (!f.isMe)
                    e.currentTarget.style.background =
                      i % 2 === 0 ? "var(--white)" : "var(--cream)";
                }}
              >
                {/* Rank */}
                <div style={{ width: 48, textAlign: "center", flexShrink: 0, fontSize: 18 }}>
                  {i < 3 ? (
                    medals[i]
                  ) : (
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 13,
                        color: f.isMe ? "rgba(255,255,255,.45)" : "var(--ink-3)",
                      }}
                    >
                      #{i + 1}
                    </span>
                  )}
                </div>
                {/* Avatar */}
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: f.isMe ? "rgba(255,255,255,.14)" : "var(--sage-2xl)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 20,
                    marginRight: 14,
                  }}
                >
                  {f.emoji}
                </div>
                {/* Name + bar */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 5 }}>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: 14,
                        color: f.isMe ? "var(--white)" : "var(--ink)",
                      }}
                    >
                      {f.name}
                    </span>
                    {f.isMe && (
                      <span
                        style={{
                          fontSize: 10,
                          background: "var(--sage)",
                          color: "var(--white)",
                          padding: "2px 8px",
                          borderRadius: "var(--rad-p)",
                          fontWeight: 700,
                        }}
                      >
                        You
                      </span>
                    )}
                    <span
                      style={{
                        marginLeft: "auto",
                        fontSize: 11,
                        fontWeight: 700,
                        color: f.isMe ? "var(--sage-l)" : t.color,
                      }}
                    >
                      {t.emoji} {t.label}
                    </span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div
                      style={{
                        flex: 1,
                        height: 5,
                        background: f.isMe ? "rgba(255,255,255,.15)" : "var(--cream-d)",
                        borderRadius: "var(--rad-p)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${f.score}%`,
                          background: f.isMe ? "var(--sage-l)" : t.color,
                          borderRadius: "var(--rad-p)",
                          transition: "width .9s var(--ease)",
                        }}
                      />
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        color: f.isMe ? "rgba(255,255,255,.4)" : "var(--ink-3)",
                        flexShrink: 0,
                        minWidth: 60,
                      }}
                    >
                      {f.meals} meal{f.meals !== 1 ? "s" : ""} · {f.streak}d streak
                    </span>
                  </div>
                </div>
                {/* Score */}
                <div
                  style={{
                    fontWeight: 800,
                    fontSize: 22,
                    color: f.isMe ? "var(--white)" : t.color,
                    flexShrink: 0,
                    minWidth: 46,
                    textAlign: "right",
                    marginLeft: 12,
                  }}
                >
                  {f.score}
                </div>
              </div>
            );
          })}

          <div style={{ padding: "16px 20px", background: "var(--cream)", textAlign: "center" }}>
            <Btn variant="ghost" style={{ fontSize: 13, padding: "8px 22px" }}>
              + Invite a Friend
            </Btn>
          </div>
        </Card>

        {/* Activity feed */}
        <div style={{ marginBottom: 8 }}>
          <div
            style={{
              fontSize: 10,
              fontWeight: 700,
              color: "var(--ink-3)",
              letterSpacing: ".1em",
              textTransform: "uppercase",
              marginBottom: 14,
              paddingLeft: 2,
            }}
          >
            Recent Activity
          </div>
          <Card style={{ padding: 0, overflow: "hidden" }}>
            {[...MOCK_FRIENDS].map((f, i) => (
              <div
                key={f.name}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  padding: "14px 20px",
                  borderBottom: i < MOCK_FRIENDS.length - 1 ? "1px solid var(--cream-d)" : "none",
                  background: "var(--white)",
                }}
              >
                <div
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    background: "var(--sage-2xl)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                    flexShrink: 0,
                  }}
                >
                  {f.emoji}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <span style={{ fontWeight: 600, fontSize: 13, color: "var(--ink)" }}>
                    {f.name}
                  </span>
                  <span style={{ fontSize: 13, color: "var(--ink-2)" }}> {f.lastActivity}</span>
                </div>
                <div style={{ fontSize: 11, color: "var(--ink-3)", flexShrink: 0 }}>
                  {f.activityTime}
                </div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: "var(--amber)",
                    background: "var(--amber-l)",
                    padding: "3px 10px",
                    borderRadius: "var(--rad-p)",
                    flexShrink: 0,
                  }}
                >
                  {f.pts}
                </div>
              </div>
            ))}
          </Card>
        </div>

        {/* Points card */}
        <Card style={{ padding: 22, marginTop: 8, marginBottom: 8 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 16,
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  color: "var(--ink-3)",
                  letterSpacing: ".1em",
                  textTransform: "uppercase",
                  marginBottom: 4,
                }}
              >
                Your Points
              </div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6 }}>
                <span
                  style={{ fontWeight: 800, fontSize: 36, color: "var(--forest)", lineHeight: 1 }}
                >
                  {points}
                </span>
                <span style={{ fontSize: 13, color: "var(--ink-3)", fontWeight: 500 }}>
                  pts total
                </span>
              </div>
            </div>
            <div
              style={{
                padding: "10px 16px",
                background: "var(--sage-2xl)",
                borderRadius: "var(--rad)",
                textAlign: "center",
              }}
            >
              <div style={{ fontSize: 11, color: "var(--forest)", fontWeight: 600 }}>This week</div>
              <div style={{ fontWeight: 800, fontSize: 20, color: "var(--forest)" }}>
                {userScore}/100
              </div>
              <div style={{ fontSize: 11, color: "var(--ink-3)" }}>
                {myTier.emoji} {myTier.label}
              </div>
            </div>
          </div>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: "var(--ink-3)",
              letterSpacing: ".09em",
              textTransform: "uppercase",
              marginBottom: 10,
            }}
          >
            How to Earn Points
          </div>
          <div
            style={{
              display: "grid",
              gap: 0,
              borderRadius: "var(--rad)",
              overflow: "hidden",
              border: "1px solid var(--cream-d)",
            }}
          >
            {[
              ["Save a meal analysis", "📊", "+10 pts"],
              ["Complete a diet check", "📋", "+20 pts"],
              ["Log 5+ meals in a week", "🔥", "+25 bonus"],
              ["Weekly health score ≥ 80", "🏆", "+50 bonus"],
            ].map(([action, icon, pts], i, arr) => (
              <div
                key={action}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "11px 16px",
                  background: i % 2 === 0 ? "var(--white)" : "var(--cream)",
                  borderBottom: i < arr.length - 1 ? "1px solid var(--cream-d)" : "none",
                }}
              >
                <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
                <span style={{ flex: 1, fontSize: 13, color: "var(--ink-2)" }}>{action}</span>
                <span
                  style={{ fontWeight: 800, fontSize: 14, color: "var(--forest)", flexShrink: 0 }}
                >
                  {pts}
                </span>
              </div>
            ))}
          </div>
        </Card>

        {/* Score tip */}
        <div
          style={{
            marginTop: 8,
            padding: "14px 18px",
            background: "var(--sage-2xl)",
            borderRadius: "var(--rad)",
            fontSize: 13,
            color: "var(--forest)",
            lineHeight: 1.65,
          }}
        >
          <strong>Tip:</strong> Log meals and complete diet checks to improve your score and climb
          the leaderboard. Score updates every week.
        </div>
      </div>
    </div>
  );
};
