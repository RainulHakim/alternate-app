import { useState, useEffect, useCallback } from "react";
import { analyzeMeal, analyzeImageMeal } from "./api/client";
import { Nav } from "./components/layout/Nav";
import { Toast, Gate } from "./components/ui";
import { getLastWeekAnalyses, getDietTier } from "./lib/scoring";
import { loadHistory, saveHistory, loadPoints, savePoints } from "./lib/storage";
import { AppPage } from "./pages/AppPage";
import { AuthPage } from "./pages/AuthPage";
import { FriendsPage } from "./pages/FriendsPage";
import { HistoryPage } from "./pages/HistoryPage";
import { HomePage } from "./pages/HomePage";
import { InsightsPage } from "./pages/InsightsPage";
import { Styles } from "./styles/GlobalStyles";

export default function App() {
  const [page, setPage] = useState("home");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [homeRes, setHomeRes] = useState(null);
  const [homeRes2, setHomeRes2] = useState(null);
  const [homeLd2, setHomeLd2] = useState(false);
  const [history, setHistory] = useState([]);
  const [settings, setSettings] = useState({
    goal: "balance",
    restrictions: { tags: [] },
    name: "",
  });
  const [toast, setToast] = useState(null);
  const [points, setPoints] = useState(0);

  const showToast = useCallback((msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 5000);
  }, []);

  // load history + points from localStorage
  useEffect(() => {
    try {
      const h = loadHistory();
      if (h && h.length) setHistory(h);
    } catch {
      /* ignore */
    }
    try {
      const p = loadPoints();
      setPoints(p.total || 0);
    } catch {
      /* ignore */
    }
  }, []);

  const handleAnalyze = useCallback(
    async (input, isHome = false) => {
      if (!input.mealText?.trim() && !input.imageData) return;
      setLoading(true);
      try {
        const r = input.imageData ? await analyzeImageMeal(input) : await analyzeMeal(input);
        if (isHome) setHomeRes(r);
        else setResult(r);
      } catch (e) {
        showToast(e.message || "Analysis failed. Please try again.");
      } finally {
        setLoading(false);
      }
    },
    [showToast],
  );

  const handleAnalyzeHome2 = useCallback(
    async (input) => {
      if (!input.mealText?.trim() && !input.imageData) return;
      setHomeLd2(true);
      try {
        const r = input.imageData ? await analyzeImageMeal(input) : await analyzeMeal(input);
        setHomeRes2(r);
      } catch (e) {
        showToast(e.message || "Analysis failed. Please try again.");
      } finally {
        setHomeLd2(false);
      }
    },
    [showToast],
  );

  const handleSave = useCallback(() => {
    if (!result || !user) return;
    const entry = {
      id: Date.now().toString(),
      user_id: user.id,
      meal_text: result.title,
      goal: settings.goal,
      restrictions: settings.restrictions || { tags: [] },
      result,
      created_at: new Date().toISOString(),
    };
    const next = [entry, ...history];
    setHistory(next);
    saveHistory(next);
    // Award points: 10 per save
    const pts = loadPoints();
    const newTotal = (pts.total || 0) + 10;
    const newPts = { ...pts, total: newTotal };
    // Bonus: 25 pts for 5+ meals in last 7 days
    const weekCount = getLastWeekAnalyses(next).length;
    if (weekCount === 5) {
      newPts.total += 25;
      newPts.badges = [...(pts.badges || []), "5-meal week"];
    }
    savePoints(newPts);
    setPoints(newPts.total);
  }, [result, user, settings, history]);

  const handleDietPoints = useCallback(() => {
    const pts = loadPoints();
    const newTotal = (pts.total || 0) + 20;
    const newPts = { ...pts, total: newTotal };
    savePoints(newPts);
    setPoints(newTotal);
    showToast("🥗 +20 pts for completing a diet check!");
  }, [showToast]);

  const handleSaveDiet = useCallback(
    (dietResult) => {
      if (!user || !dietResult) return;
      const tier = getDietTier(dietResult.diet_score || 0);
      const entry = {
        id: Date.now().toString(),
        user_id: user.id,
        meal_text: "Diet Check",
        goal: "balance",
        restrictions: { tags: [] },
        type: "diet_check",
        result: {
          title: `Diet Check · ${tier.emoji} ${tier.label}`,
          diet_score: dietResult.diet_score,
          tier: dietResult.tier,
          summary: dietResult.summary,
          type: "diet_check",
        },
        created_at: new Date().toISOString(),
      };
      const next = [entry, ...history];
      setHistory(next);
      saveHistory(next);
      const pts = loadPoints();
      const newTotal = (pts.total || 0) + 10;
      savePoints({ ...pts, total: newTotal });
      setPoints(newTotal);
      showToast("✓ Diet check saved to Meal Log · +10 pts");
    },
    [user, history, showToast],
  );

  const handleScoreBonus = useCallback(() => {
    const pts = loadPoints();
    const newTotal = (pts.total || 0) + 50;
    const newPts = { ...pts, total: newTotal };
    savePoints(newPts);
    setPoints(newTotal);
    showToast("🏆 +50 pts — your weekly score is 80 or above!");
  }, [showToast]);

  const handleAuth = async (mode, email, pw, name) => {
    await new Promise((r) => setTimeout(r, 800));
    const u = { id: "u_" + Math.random().toString(36).slice(2), email, name };
    setUser(u);
    setSettings((s) => ({ ...s, name: name || email.split("@")[0] }));
    setPage("home");
  };

  return (
    <div>
      <Styles />
      <Nav
        page={page}
        setPage={setPage}
        user={user}
        points={points}
        onLogout={() => {
          setUser(null);
          setPage("home");
        }}
      />

      {page === "home" && (
        <HomePage
          setPage={setPage}
          onAnalyze={(v) => handleAnalyze(v, true)}
          loading={loading}
          result={homeRes}
          onAnalyze2={handleAnalyzeHome2}
          loading2={homeLd2}
          result2={homeRes2}
        />
      )}
      {(page === "app" || page === "app:diet") && (
        <AppPage
          key={page === "app:diet" ? "diet" : "meal"}
          user={user}
          onAnalyze={(v) => handleAnalyze(v, false)}
          loading={loading}
          result={result}
          onSave={handleSave}
          onDietPoints={handleDietPoints}
          onSaveDiet={handleSaveDiet}
          defaultTab={page === "app:diet" ? "diet" : "meal"}
        />
      )}
      {page === "history" &&
        (user ? (
          <HistoryPage
            history={history}
            setHistory={setHistory}
            showToast={showToast}
            settings={settings}
            onView={(item) => {
              setResult(item.result);
              setPage("app");
            }}
          />
        ) : (
          <Gate label="meal log" setPage={setPage} />
        ))}
      {page === "friends" &&
        (user ? (
          <FriendsPage history={history} user={user} points={points} />
        ) : (
          <Gate label="friends leaderboard" setPage={setPage} />
        ))}
      {page === "insights" &&
        (user ? (
          <InsightsPage
            history={history}
            settings={settings}
            showToast={showToast}
            onScoreBonus={handleScoreBonus}
          />
        ) : (
          <Gate label="insights" setPage={setPage} />
        ))}
      {/* Settings removed — preferences handled inline */}
      {page === "auth" && <AuthPage onAuth={handleAuth} setPage={setPage} />}

      {toast && <Toast message={toast} onClose={() => setToast(null)} />}
    </div>
  );
}
