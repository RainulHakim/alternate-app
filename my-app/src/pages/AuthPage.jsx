import { useState } from "react";
import { HeroBg } from "../components/layout/HeroBg";
import { Logo } from "../components/layout/Logo";
import { Card, Btn, FieldLabel } from "../components/ui";

export const AuthPage = ({ onAuth, setPage }) => {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [name, setName] = useState("");
  const [err, setErr] = useState("");
  const [ld, setLd] = useState(false);
  const handle = async () => {
    if (!email || !pw) {
      setErr("Please fill in all fields.");
      return;
    }
    if (pw.length < 6) {
      setErr("Password must be at least 6 characters.");
      return;
    }
    setLd(true);
    setErr("");
    try {
      await onAuth(mode, email, pw, name);
    } catch (e) {
      setErr(e.message || "Something went wrong.");
    } finally {
      setLd(false);
    }
  };
  const inp = {
    width: "100%",
    padding: "11px 14px",
    border: "1.5px solid var(--cream-d)",
    borderRadius: "var(--rad)",
    fontFamily: "var(--font)",
    fontSize: 14,
    color: "var(--ink)",
    background: "var(--cream)",
    outline: "none",
    marginBottom: 14,
  };
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "var(--cream)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 24,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <HeroBg />
      <div
        style={{
          position: "relative",
          zIndex: 1,
          width: "100%",
          maxWidth: 420,
          animation: "fadeUp .6s both",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: 12 }}>
            <Logo onClick={() => setPage("home")} />
          </div>
          <p style={{ color: "var(--ink-2)", fontSize: 14 }}>
            {mode === "signin"
              ? "Sign in to save and compare your analyses"
              : "Create a free account — takes 10 seconds"}
          </p>
        </div>
        <Card style={{ padding: 28 }}>
          {mode === "signup" && (
            <>
              <FieldLabel>Name</FieldLabel>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                style={inp}
              />
            </>
          )}
          <FieldLabel>Email</FieldLabel>
          <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            type="email"
            placeholder="you@example.com"
            style={inp}
          />
          <FieldLabel>Password</FieldLabel>
          <input
            value={pw}
            onChange={(e) => setPw(e.target.value)}
            type="password"
            placeholder="••••••••"
            style={{ ...inp, marginBottom: 6 }}
          />
          {err && (
            <div style={{ fontSize: 13, color: "var(--red-s)", marginBottom: 10, fontWeight: 500 }}>
              {err}
            </div>
          )}
          <Btn
            loading={ld}
            onClick={handle}
            style={{ width: "100%", marginTop: 10, justifyContent: "center" }}
          >
            {mode === "signin" ? "Sign In →" : "Create Account →"}
          </Btn>
          <div
            style={{
              textAlign: "center",
              marginTop: 16,
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <button
              onClick={() => {
                setMode((m) => (m === "signin" ? "signup" : "signin"));
                setErr("");
              }}
              style={{
                fontFamily: "var(--font)",
                fontSize: 13,
                color: "var(--ink-2)",
                background: "none",
                border: "none",
                cursor: "pointer",
                textDecoration: "underline",
              }}
            >
              {mode === "signin"
                ? "No account? Create one free"
                : "Already have an account? Sign in"}
            </button>
            <button
              onClick={() => setPage("app")}
              style={{
                fontFamily: "var(--font)",
                fontSize: 12,
                color: "var(--ink-3)",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              Continue as guest (demo mode)
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};
