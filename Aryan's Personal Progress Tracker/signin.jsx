/* global React */
const { useState: useStateSignIn, useEffect: useEffectSignIn } = React;

// ============================================================
// SignIn — the entry to Flowbit.
// Two modes: "signin" (email + password + magic link) and
// "signup" (adds name). Submits onSignIn({ name, email }).
// Designed to render inside the iPhone frame at 402×874.
// ============================================================
function SignIn({ onSignIn }) {
  const [mode, setMode]     = useStateSignIn("signin");
  const [email, setEmail]   = useStateSignIn("aryan@example.com");
  const [pwd, setPwd]       = useStateSignIn("");
  const [name, setName]     = useStateSignIn("");
  const [showPwd, setShow]  = useStateSignIn(false);
  const [busy, setBusy]     = useStateSignIn(false);
  const [magic, setMagic]   = useStateSignIn(false);

  const isSignup = mode === "signup";

  function submit(e) {
    e.preventDefault();
    setBusy(true);
    setTimeout(() => onSignIn?.({ name: name || "Aryan", email }), 650);
  }
  function sendMagic() {
    setMagic(true);
    setTimeout(() => setMagic(false), 2600);
  }

  return (
    <div style={{
      minHeight: "100%",
      display: "flex",
      flexDirection: "column",
      padding: "62px 24px 26px",
      background: "var(--bg)",
      position: "relative",
      overflow: "hidden",
    }}>
      {/* faint backdrop curve — visual interest, theme-aware */}
      <svg viewBox="0 0 400 400" aria-hidden="true"
        style={{
          position: "absolute", top: -60, right: -120,
          width: 460, height: 460, opacity: 0.12,
          pointerEvents: "none",
          color: "var(--primary)",
        }}>
        <path d="M0 200 C 80 80, 180 80, 220 200 S 360 320, 440 200"
          stroke="currentColor" strokeWidth="36" fill="none" strokeLinecap="round"/>
      </svg>

      {/* Hero — logo badge + wordmark */}
      <div style={{
        display: "flex", flexDirection: "column", alignItems: "center",
        marginBottom: 26, position: "relative",
      }}>
        <div style={{
          width: 68, height: 68, borderRadius: 20,
          background: "var(--paper)",
          border: "1px solid var(--line-soft)",
          display: "grid", placeItems: "center",
          color: "var(--ink)",
          boxShadow: "0 10px 26px -12px rgba(0,0,0,0.22), 0 1px 0 rgba(0,0,0,0.04)",
          marginBottom: 14,
        }}>
          <window.FlowbitMark size={36} />
        </div>
        <window.FlowbitWordmark size={20} color="var(--ink-2)" />
      </div>

      {/* Title */}
      <h1 style={{
        fontFamily: "var(--display)",
        fontWeight: 400,
        fontSize: 40,
        lineHeight: 1.02,
        letterSpacing: "-0.02em",
        margin: 0, textAlign: "center",
        position: "relative",
      }}>
        {isSignup
          ? (<>Make <em style={{ color: "var(--primary-2)" }}>space</em>.</>)
          : (<>Welcome <em style={{ color: "var(--primary-2)" }}>back</em>.</>)}
      </h1>
      <p className="body muted" style={{
        textAlign: "center", marginTop: 8, marginBottom: 26,
        fontSize: 14, position: "relative",
      }}>
        {isSignup
          ? "Begin a quieter kind of progress."
          : "Sign in to keep your streak going."}
      </p>

      {/* Form */}
      <form onSubmit={submit} className="col gap-3" style={{ position: "relative" }}>
        {isSignup && (
          <div className="field">
            <label>NAME</label>
            <input className="input" type="text" autoComplete="name"
              value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
        )}
        <div className="field">
          <label>EMAIL</label>
          <input className="input" type="email" autoComplete="email" required
            value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="field">
          <label>PASSWORD</label>
          <div style={{ position: "relative" }}>
            <input className="input" type={showPwd ? "text" : "password"} required minLength={4}
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••"
              style={{ paddingRight: 56 }}/>
            <button type="button" aria-label={showPwd ? "Hide password" : "Show password"}
              onClick={() => setShow(s => !s)}
              style={{
                position: "absolute", right: 8, top: "50%", transform: "translateY(-50%)",
                height: 28, padding: "0 10px", borderRadius: 999,
                border: "none", background: "var(--bg-2)",
                color: "var(--ink-3)", cursor: "pointer",
                fontSize: 11.5, fontWeight: 600,
                letterSpacing: "0.04em", textTransform: "uppercase",
              }}>{showPwd ? "hide" : "show"}</button>
          </div>
          {!isSignup && (
            <div style={{ textAlign: "right", marginTop: 6 }}>
              <button type="button" style={{
                background: "transparent", border: "none", cursor: "pointer",
                fontSize: 12.5, color: "var(--ink-3)", padding: 0,
              }}>Forgot password?</button>
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-accent"
          disabled={busy}
          style={{
            width: "100%", justifyContent: "center",
            padding: "14px 16px", marginTop: 6,
            fontSize: 15, fontWeight: 600,
            opacity: busy ? 0.7 : 1,
            cursor: busy ? "wait" : "pointer",
          }}>
          {busy
            ? "Just a moment…"
            : (<><span>{isSignup ? "Get started" : "Continue"}</span><span style={{ marginLeft: 6 }}>→</span></>)}
        </button>
      </form>

      {/* Divider */}
      <div className="row" style={{ alignItems: "center", gap: 12, margin: "22px 0 14px" }}>
        <hr className="divider" style={{ flex: 1 }}/>
        <span className="muted" style={{
          fontSize: 11, letterSpacing: "0.18em", textTransform: "uppercase",
        }}>or</span>
        <hr className="divider" style={{ flex: 1 }}/>
      </div>

      {/* Magic link */}
      <button type="button" onClick={sendMagic}
        className="btn btn-ghost"
        style={{
          width: "100%", justifyContent: "center",
          padding: "12px 16px",
          background: "var(--paper)",
          fontSize: 14,
        }}>
        <MagicIcon /> Email me a sign-in link
      </button>
      {magic && (
        <div className="rise" style={{
          marginTop: 10, padding: "10px 14px",
          background: "var(--primary-tint)",
          color: "var(--primary-2)",
          borderRadius: 12, fontSize: 12.5,
          textAlign: "center",
        }}>
          Check your inbox · we sent a link to {email}
        </div>
      )}

      {/* Mode switcher */}
      <div style={{ textAlign: "center", marginTop: 22, fontSize: 13 }}>
        <span className="muted">
          {isSignup ? "Already have an account? " : "New to Flowbit? "}
        </span>
        <button onClick={() => setMode(isSignup ? "signin" : "signup")}
          style={{
            background: "transparent", border: "none", cursor: "pointer",
            color: "var(--primary-2)", fontWeight: 600, fontSize: 13,
            padding: 0,
          }}>
          {isSignup ? "Sign in" : "Create an account"}
        </button>
      </div>

      {/* Terms */}
      <p style={{
        textAlign: "center", marginTop: "auto",
        paddingTop: 22, fontSize: 11, color: "var(--ink-4)",
        lineHeight: 1.5,
      }}>
        By continuing, you agree to our{" "}
        <span style={{ textDecoration: "underline", textDecorationStyle: "dotted" }}>Terms</span>
        {" "}and{" "}
        <span style={{ textDecoration: "underline", textDecorationStyle: "dotted" }}>Privacy</span>.
      </p>
    </div>
  );
}

function MagicIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
      style={{ marginRight: 2 }}>
      <path d="M4 6h16v12H4z"/>
      <path d="M4 6l8 7 8-7"/>
    </svg>
  );
}

Object.assign(window, { SignIn });
