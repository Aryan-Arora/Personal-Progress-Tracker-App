/* global React */
const { useState } = React;

// ============================================================
// Onboarding — 4 steps, full-bleed split layout
// ============================================================
function Onboarding({ onFinish }) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState("Aryan");
  const [picks, setPicks] = useState(["body", "mind"]);
  const [time, setTime] = useState("Morning");

  const steps = [
    {
      eyebrow: "Welcome",
      title: <>A quiet place to <em>grow</em> the parts of life you care about.</>,
      body: "No leaderboards. No streak shaming. Just a tracker that respects your attention and rewards consistency.",
      art: "garden",
    },
    {
      eyebrow: "Introduce yourself",
      title: <>What should we <em>call you</em>?</>,
      body: "We'll greet you here. Change it any time in Settings.",
      art: "hello",
    },
    {
      eyebrow: "Pick your worlds",
      title: <>What feels worth <em>tending</em> right now?</>,
      body: "Pick a couple. You can add or retire categories whenever.",
      art: "pick",
    },
    {
      eyebrow: "Your rhythm",
      title: <>When do you <em>log in</em> best?</>,
      body: "We'll send a gentle nudge if you haven't checked in by then.",
      art: "clock",
    },
  ];
  const s = steps[step];

  function next() {
    if (step < steps.length - 1) setStep(step + 1);
    else onFinish?.({ name, picks, time });
  }
  function back() { if (step > 0) setStep(step - 1); }

  return (
    <div className="onboard">
      {/* Left art panel */}
      <div className="onboard-art">
        <OnboardArt kind={s.art} picks={picks} time={time} name={name} />
        <div style={{ position: "absolute", bottom: 28, left: 40 }}>
          <window.FlowbitWordmark size={20} color="rgba(255,255,255,0.7)" />
        </div>
      </div>

      {/* Right form panel */}
      <div className="onboard-side">
        <div className="row between">
          <div className="row gap-2">
            <div className="brand-mark"><window.FlowbitMark size={20} /></div>
            <window.FlowbitWordmark size={22} />
          </div>
          <button className="btn btn-ghost" onClick={() => onFinish?.({ name, picks, time })}>Skip</button>
        </div>

        <div style={{ maxWidth: 460 }} className="rise" key={step}>
          <div className="eyebrow" style={{ marginBottom: 12 }}>{s.eyebrow} · {step + 1} / {steps.length}</div>
          <h1 className="h-display" style={{ marginBottom: 14 }}>{s.title}</h1>
          <p className="body" style={{ color: "var(--ink-2)", marginBottom: 28, maxWidth: 420 }}>{s.body}</p>

          {step === 1 && (
            <div className="field" style={{ maxWidth: 360 }}>
              <label>YOUR NAME</label>
              <input className="input" value={name} onChange={(e) => setName(e.target.value)} placeholder="What should we call you?" />
            </div>
          )}

          {step === 2 && (
            <div className="cat-grid" style={{ maxWidth: 460 }}>
              {window.CATEGORIES.map(c => {
                const on = picks.includes(c.id);
                return (
                  <button
                    key={c.id}
                    className={`cat-card ${on ? "selected" : ""}`}
                    onClick={() => setPicks(on ? picks.filter(x => x !== c.id) : [...picks, c.id])}
                  >
                    <div className="cat-swatch" style={{ background: c.color }} />
                    <div className="cat-name">{c.name}</div>
                    <div className="cat-sub">{c.sub}</div>
                  </button>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="freq-grid">
              {["Morning", "Midday", "Evening", "Night owl"].map(opt => (
                <button
                  key={opt}
                  className={`freq-pill ${time === opt ? "selected" : ""}`}
                  onClick={() => setTime(opt)}
                >{opt}</button>
              ))}
            </div>
          )}
        </div>

        <div className="row between">
          <div className="onboard-dots">
            {steps.map((_, i) => <span key={i} className={i === step ? "active" : ""} />)}
          </div>
          <div className="row gap-3">
            {step > 0 && <button className="btn btn-ghost" onClick={back}><ArrowLeftIcon /> Back</button>}
            <button className="btn btn-accent" onClick={next}>
              {step === steps.length - 1 ? "Begin" : "Continue"} <ArrowRightIcon />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Onboarding art panels — abstract organic shapes
// ============================================================
function OnboardArt({ kind, picks = [], time = "Morning", name = "" }) {
  if (kind === "garden") {
    return (
      <svg viewBox="0 0 400 400" width="78%" style={{ maxWidth: 520 }}>
        <defs>
          <linearGradient id="og1" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#d97757"/><stop offset="1" stopColor="#c5613f"/>
          </linearGradient>
        </defs>
        {/* concentric organic blobs */}
        <circle cx="200" cy="200" r="160" fill="none" stroke="rgba(246,244,239,0.12)" strokeWidth="1"/>
        <circle cx="200" cy="200" r="120" fill="none" stroke="rgba(246,244,239,0.18)" strokeWidth="1"/>
        <circle cx="200" cy="200" r="80"  fill="none" stroke="rgba(246,244,239,0.28)" strokeWidth="1"/>
        <path d="M200 60 Q260 120 260 200 T200 340 Q140 280 140 200 T200 60Z" fill="url(#og1)" opacity="0.95"/>
        <circle cx="200" cy="200" r="22" fill="#f6f4ef"/>
        <text x="200" y="208" textAnchor="middle" fontFamily="Instrument Serif" fontStyle="italic" fontSize="28" fill="#1a1a1a">a</text>
        {/* orbiting dots */}
        <circle cx="200" cy="60"  r="6" fill="#7cc9a6"/>
        <circle cx="340" cy="200" r="6" fill="#b48be8"/>
        <circle cx="200" cy="340" r="6" fill="#e8c547"/>
        <circle cx="60"  cy="200" r="6" fill="#d97757"/>
      </svg>
    );
  }
  if (kind === "hello") {
    return (
      <div style={{ display: "grid", placeItems: "center", textAlign: "center" }}>
        <div style={{ fontFamily: "var(--display)", fontStyle: "italic", fontSize: "min(20vw, 200px)", lineHeight: 0.95 }}>
          hi,
        </div>
        <div style={{ fontFamily: "var(--display)", fontSize: "min(8vw, 72px)", lineHeight: 1, marginTop: 8 }}>
          {name || "friend"}.
        </div>
      </div>
    );
  }
  if (kind === "pick") {
    return (
      <svg viewBox="0 0 400 400" width="80%" style={{ maxWidth: 520 }}>
        {window.CATEGORIES.map((c, i) => {
          const on = picks.includes(c.id);
          const cx = 100 + (i % 2) * 200;
          const cy = 100 + Math.floor(i / 2) * 200;
          return (
            <g key={c.id} style={{ transition: "transform 240ms ease" }}>
              <circle cx={cx} cy={cy} r={on ? 78 : 52} fill={c.color} opacity={on ? 1 : 0.35}/>
              <text x={cx} y={cy + 8} textAnchor="middle" fontFamily="Instrument Serif" fontStyle="italic" fontSize={on ? 30 : 22} fill="#1a1a1a">
                {c.name.toLowerCase()}
              </text>
            </g>
          );
        })}
      </svg>
    );
  }
  if (kind === "clock") {
    const angle = { "Morning": -45, "Midday": 0, "Evening": 60, "Night owl": 140 }[time] ?? 0;
    return (
      <svg viewBox="0 0 400 400" width="78%" style={{ maxWidth: 520 }}>
        <circle cx="200" cy="200" r="150" fill="none" stroke="rgba(246,244,239,0.2)" strokeWidth="1"/>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2 - Math.PI / 2;
          const x1 = 200 + Math.cos(a) * 140; const y1 = 200 + Math.sin(a) * 140;
          const x2 = 200 + Math.cos(a) * 150; const y2 = 200 + Math.sin(a) * 150;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#f6f4ef" strokeWidth="1.5" opacity="0.5"/>;
        })}
        <g style={{ transition: "transform 380ms cubic-bezier(.2,.7,.3,1)", transformOrigin: "200px 200px", transform: `rotate(${angle}deg)` }}>
          <line x1="200" y1="200" x2="200" y2="80" stroke="#d97757" strokeWidth="4" strokeLinecap="round"/>
        </g>
        <circle cx="200" cy="200" r="8" fill="#d97757"/>
        <text x="200" y="320" textAnchor="middle" fontFamily="Instrument Serif" fontStyle="italic" fontSize="34" fill="#f6f4ef">{time}.</text>
      </svg>
    );
  }
  return null;
}

window.Onboarding = Onboarding;
