/* global React, ReactDOM */
const { useState: useStateApp, useEffect: useEffectApp, useRef: useRefApp } = React;

// Override useTweaks so every caller shares a single source of truth.
// The original keeps separate React state per hook instance, so Settings
// and the Tweaks panel would drift apart. We keep the canonical values
// on window.__tweakState and broadcast 'tweakchange' so every consumer
// re-reads from the same place — including components that mount AFTER
// some changes have already been made.
(function makeUseTweaksShared() {
  if (!window.__tweakState) window.__tweakState = {};
  window.useTweaks = function useSharedTweaks(defaults) {
    // Seed canonical state with any defaults not already set, on first call.
    React.useMemo(() => {
      for (const k in defaults) {
        if (!(k in window.__tweakState)) window.__tweakState[k] = defaults[k];
      }
    }, []);
    const [values, setValues] = React.useState(() => ({ ...window.__tweakState }));
    const setTweak = React.useCallback((keyOrEdits, val) => {
      const edits = typeof keyOrEdits === "object" && keyOrEdits !== null
        ? keyOrEdits : { [keyOrEdits]: val };
      // Write to canonical state first so any later mount reads the truth.
      Object.assign(window.__tweakState, edits);
      try { window.parent.postMessage({ type: "__edit_mode_set_keys", edits }, "*"); } catch (e) {}
      window.dispatchEvent(new CustomEvent("tweakchange", { detail: edits }));
    }, []);
    React.useEffect(() => {
      function onChange(e) {
        const edits = (e && e.detail) || {};
        setValues((prev) => ({ ...prev, ...edits }));
      }
      window.addEventListener("tweakchange", onChange);
      return () => window.removeEventListener("tweakchange", onChange);
    }, []);
    return [values, setTweak];
  };
})();

const TWEAKS_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#d97757",
  "displayFont": "Instrument Serif",
  "uiFont": "DM Sans",
  "density": "comfortable",
  "showOnboarding": false,
  "confetti": true,
  "viewMode": "phone",
  "theme": "light",
  "palette": "warm",
  "signedIn": false
}/*EDITMODE-END*/;

function App() {
  const [tweaks, setTweak] = window.useTweaks(TWEAKS_DEFAULTS);

  // Apply tweaks live
  useEffectApp(() => {
    document.documentElement.style.setProperty("--primary", tweaks.accent);
    // derive a darker primary-2 for hover/active states
    document.documentElement.style.setProperty("--primary-2",
      `color-mix(in oklab, ${tweaks.accent} 78%, #000)`);
    document.documentElement.style.setProperty("--display", `"${tweaks.displayFont}", serif`);
    document.documentElement.style.setProperty("--ui",      `"${tweaks.uiFont}", system-ui, sans-serif`);
  }, [tweaks.accent, tweaks.displayFont, tweaks.uiFont]);

  // Apply theme (light/dark) and palette via data-attrs on <html>
  useEffectApp(() => {
    document.documentElement.dataset.theme   = tweaks.theme;
    document.documentElement.dataset.palette = tweaks.palette;
  }, [tweaks.theme, tweaks.palette]);

  // body class for the phone stage
  useEffectApp(() => {
    document.body.classList.toggle("phone-stage", tweaks.viewMode === "phone");
  }, [tweaks.viewMode]);

  // scale the phone frame to fit viewport
  const [phoneScale, setPhoneScale] = useStateApp(1);
  useEffectApp(() => {
    if (tweaks.viewMode !== "phone") return;
    function fit() {
      const vw = window.innerWidth - 48;
      const vh = window.innerHeight - 48;
      const s = Math.min(vw / 402, vh / 874, 1);
      setPhoneScale(s);
    }
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [tweaks.viewMode]);

  // Routing
  const [screen, setScreen]       = useStateApp(
    !tweaks.signedIn ? "signin"
      : tweaks.showOnboarding ? "onboarding"
      : "today"
  );
  const [habits, setHabits]       = useStateApp(window.SEED_HABITS);
  const [openHabit, setOpenHabit] = useStateApp(null);
  const [adding, setAdding]       = useStateApp(false);
  const [confettiKey, setConfettiKey] = useStateApp(0);

  useEffectApp(() => {
    if (tweaks.showOnboarding && tweaks.signedIn) setScreen("onboarding");
  }, [tweaks.showOnboarding]);

  // Sync screen when signedIn toggles via the tweaks panel (sign out / sign in)
  useEffectApp(() => {
    if (!tweaks.signedIn) setScreen("signin");
    else if (screen === "signin") setScreen(tweaks.showOnboarding ? "onboarding" : "today");
  }, [tweaks.signedIn]);

  function fireConfetti() {
    if (!tweaks.confetti) return;
    setConfettiKey(k => k + 1);
    setTimeout(() => setConfettiKey(0), 1700);
  }
  function toggle(habit) {
    setHabits(habits.map(h => h.id === habit.id ? { ...h, completedToday: !h.completedToday, streak: h.completedToday ? Math.max(0, h.streak - 1) : h.streak + 1 } : h));
  }
  function openDetail(habit) { setOpenHabit(habit); setScreen("detail"); }
  function createHabit(h) { setHabits([h, ...habits]); setAdding(false); fireConfetti(); }

  // ===== Renderers =====
  function ScreenContent() {
    if (screen === "signin")      return <SignIn onSignIn={() => {
      setTweak("signedIn", true);
      setScreen(tweaks.showOnboarding ? "onboarding" : "today");
    }} />;
    if (screen === "onboarding")   return <Onboarding onFinish={() => { setTweak("showOnboarding", false); setScreen("today"); }} />;
    if (screen === "detail")       return <Detail habit={openHabit} onBack={() => setScreen("today")} onToggle={toggle} />;
    if (screen === "calendar")     return <CalendarView />;
    if (screen === "stats")        return <Stats habits={habits} />;
    if (screen === "achievements") return <Achievements />;
    if (screen === "settings")     return <Settings />;
    return <Dashboard habits={habits} onToggle={toggle} onOpen={openDetail} onAdd={() => setAdding(true)} fireConfetti={fireConfetti} />;
  }

  // ===== Phone view (default) =====
  if (tweaks.viewMode === "phone") {
    const isFullBleed = screen === "onboarding" || screen === "signin";
    return (
      <React.Fragment>
        <div className="phone-scale" style={{ zoom: phoneScale }}>
          <window.IOSDevice width={402} height={874} dark={tweaks.theme === "dark"}>
            <div className={`app is-phone ${isFullBleed ? "is-onboarding" : ""}`} style={{ height: "100%" }}>
              {!isFullBleed && <PhoneTopBar screen={screen} setScreen={setScreen} />}
              {isFullBleed ? (
                <ScreenContent />
              ) : (
                <main className="main">
                  <ScreenContent />
                </main>
              )}
                      {!isFullBleed && <PhoneTabBar current={screen} setScreen={setScreen} onFab={screen === "today" ? () => setAdding(true) : null} />}
              {adding && <AddGoal onClose={() => setAdding(false)} onCreate={createHabit} />}
              {confettiKey > 0 && <Confetti key={confettiKey} x={0.5} y={0.4} />}
            </div>
          </window.IOSDevice>
        </div>
        <AppTweaks />
      </React.Fragment>
    );
  }

  // ===== Desktop view =====
  if (screen === "signin") {
    return (
      <React.Fragment>
        <div className="app is-onboarding">
          <SignIn onSignIn={() => {
            setTweak("signedIn", true);
            setScreen(tweaks.showOnboarding ? "onboarding" : "today");
          }} />
        </div>
        <AppTweaks />
      </React.Fragment>
    );
  }
  if (screen === "onboarding") {
    return (
      <React.Fragment>
        <div className="app is-onboarding">
          <Onboarding onFinish={() => { setTweak("showOnboarding", false); setScreen("today"); }} />
        </div>
        <AppTweaks />
      </React.Fragment>
    );
  }
  return (
    <React.Fragment>
      <div className="app">
        <Sidebar current={screen} setScreen={setScreen} onAdd={() => setAdding(true)} />
        <main className="main">
          <ScreenContent />
        </main>
        {adding && <AddGoal onClose={() => setAdding(false)} onCreate={createHabit} />}
        {confettiKey > 0 && <Confetti key={confettiKey} x={0.5} y={0.4} />}
      </div>
      <AppTweaks />
    </React.Fragment>
  );
}

// ============================================================
// Phone Top Bar — title + greeting + bell
// ============================================================
const SCREEN_TITLES = {
  today: "Today", calendar: "Calendar", stats: "Stats",
  achievements: "Milestones", settings: "Settings", detail: "Habit",
};
function PhoneTopBar({ screen, setScreen }) {
  const title = screen === "today" ? "Today" : (SCREEN_TITLES[screen] || "—");
  return (
    <div className="phone-topbar">
      <div className="left">
        <div className="brand-mini"><window.FlowbitMark size={18} /></div>
        <div className="ttl">{title}</div>
      </div>
      <div className="row gap-2">
        <button className="btn btn-icon btn-ghost" aria-label="Notifications" style={{ width: 34, height: 34, borderColor: "transparent", background: "var(--bg-2)" }}>
          <BellIcon style={{ width: 16, height: 16 }} />
        </button>
        <button className="btn btn-icon btn-ghost" aria-label="Profile"
          onClick={() => setScreen("settings")}
          style={{ width: 34, height: 34, borderColor: "transparent", background: "var(--ink)", color: "var(--bg)", padding: 0 }}
        >
          <span style={{ fontWeight: 700, fontSize: 13 }}>A</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================
// Phone Tab Bar
// ============================================================
function PhoneTabBar({ current, setScreen, onFab }) {
  const tabs = [
    { id: "today",        label: "Today",     icon: <HomeIcon /> },
    { id: "calendar",     label: "Calendar",  icon: <CalendarIcon /> },
    { id: "stats",        label: "Stats",     icon: <ChartIcon /> },
    { id: "achievements", label: "Medals",    icon: <TrophyIcon /> },
    { id: "settings",     label: "Settings",  icon: <SettingsIcon /> },
  ];
  return (
    <div className="tabbar">
      {onFab && (
        <button className="fab" onClick={onFab} aria-label="New habit">
          <PlusIcon />
        </button>
      )}
      <div className="tabbar-inner">
        {tabs.map(t => (
          <button key={t.id}
            className={`tab ${current === t.id ? "active" : ""}`}
            onClick={() => setScreen(t.id)}
          >
            {t.icon}
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================
// Desktop sidebar (kept for the desktop view)
// ============================================================
function Sidebar({ current, setScreen, onAdd }) {
  const items = [
    { id: "today",        label: "Today",        icon: <HomeIcon /> },
    { id: "calendar",     label: "Calendar",     icon: <CalendarIcon /> },
    { id: "stats",        label: "Stats",        icon: <ChartIcon /> },
    { id: "achievements", label: "Milestones",   icon: <TrophyIcon /> },
  ];
  const bottom = [{ id: "settings", label: "Settings", icon: <SettingsIcon /> }];
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-mark"><window.FlowbitMark size={20} /></div>
        <window.FlowbitWordmark size={22} />
      </div>
      <button className="btn btn-accent" onClick={onAdd} style={{ width: "100%", justifyContent: "center" }}>
        <PlusIcon /> New habit
      </button>
      <div className="nav-section-label">Track</div>
      <nav className="nav">
        {items.map(it => (
          <button key={it.id} className={`nav-item ${current === it.id ? "active" : ""}`} onClick={() => setScreen(it.id)}>
            {it.icon} <span className="nav-label">{it.label}</span><span className="nav-dot" />
          </button>
        ))}
      </nav>
      <div className="nav-section-label">You</div>
      <nav className="nav">
        {bottom.map(it => (
          <button key={it.id} className={`nav-item ${current === it.id ? "active" : ""}`} onClick={() => setScreen(it.id)}>
            {it.icon} <span className="nav-label">{it.label}</span><span className="nav-dot" />
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="avatar">A</div>
        <div className="col">
          <div className="who">Aryan</div>
          <div className="meta">8 habits · 4 worlds</div>
        </div>
      </div>
    </aside>
  );
}

// ============================================================
// Tweaks panel
// ============================================================
function AppTweaks() {
  const [tweaks, setTweak] = window.useTweaks(TWEAKS_DEFAULTS);
  return (
    <window.TweaksPanel title="Tweaks">
      <window.TweakSection label="View" />
      <window.TweakRadio
        label="Frame"
        options={["phone", "desktop"]}
        value={tweaks.viewMode}
        onChange={(v) => setTweak("viewMode", v)}
      />

      <window.TweakSection label="Color" />
      <window.TweakRadio
        label="Mode"
        options={["light", "dark"]}
        value={tweaks.theme}
        onChange={(v) => setTweak("theme", v)}
      />
      <window.TweakColor
        label="Palette"
        options={[
          ["#d97757", "#f6f4ef", "#1a1a1a"],
          ["#3b5bdb", "#f4f5f8", "#14161c"],
          ["#1f8a5b", "#eff2ec", "#1a201a"],
          ["#7a5ae0", "#f4f1f7", "#1a1622"],
        ]}
        value={
          tweaks.palette === "cool"   ? ["#3b5bdb", "#f4f5f8", "#14161c"] :
          tweaks.palette === "forest" ? ["#1f8a5b", "#eff2ec", "#1a201a"] :
          tweaks.palette === "violet" ? ["#7a5ae0", "#f4f1f7", "#1a1622"] :
                                        ["#d97757", "#f6f4ef", "#1a1a1a"]
        }
        onChange={(v) => {
          const name = v[0] === "#3b5bdb" ? "cool"
                     : v[0] === "#1f8a5b" ? "forest"
                     : v[0] === "#7a5ae0" ? "violet"
                     : "warm";
          setTweak("palette", name);
        }}
      />
      <window.TweakColor
        label="Accent"
        options={["#d97757", "#3b5bdb", "#1f8a5b", "#b48be8", "#e8c547"]}
        value={tweaks.accent}
        onChange={(v) => setTweak("accent", v)}
      />

      <window.TweakSection label="Type" />
      <window.TweakSelect
        label="Display"
        options={["Instrument Serif", "Newsreader", "Fraunces", "DM Serif Display", "Playfair Display"]}
        value={tweaks.displayFont}
        onChange={(v) => setTweak("displayFont", v)}
      />
      <window.TweakSelect
        label="UI font"
        options={["DM Sans", "Geist", "Inter Tight", "Manrope", "Helvetica Neue"]}
        value={tweaks.uiFont}
        onChange={(v) => setTweak("uiFont", v)}
      />

      <window.TweakSection label="Behavior" />
      <window.TweakToggle
        label="Confetti rewards"
        value={tweaks.confetti}
        onChange={(v) => setTweak("confetti", v)}
      />
      <window.TweakToggle
        label="Show onboarding"
        value={tweaks.showOnboarding}
        onChange={(v) => setTweak("showOnboarding", v)}
      />
    </window.TweaksPanel>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
