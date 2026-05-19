/* global React */
const { useState: useStateExtra, useMemo: useMemoExtra } = React;

// ============================================================
// Calendar — Heatmap year view
// ============================================================
function CalendarView() {
  const [habitFilter, setHabitFilter] = useStateExtra("all");
  const cells = useMemoExtra(() => window.buildHeatmap(habitFilter === "all" ? 7 : habitFilter.charCodeAt(0)), [habitFilter]);
  const total = cells.filter(c => c > 0).length;
  const perfect = cells.filter(c => c >= 4).length;

  // Group into weeks (columns)
  const weeks = [];
  for (let w = 0; w < 26; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) col.push(cells[w * 7 + d]);
    weeks.push(col);
  }

  const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May"];

  return (
    <div className="rise">
      <PageHeader
        eyebrow="Half-year heatmap"
        title="Six months, <em>at a glance</em>."
        sub="Every cell is a day. The darker the cell, the deeper the day."
      />

      {/* Filter */}
      <div className="row gap-2 wrap" style={{ marginBottom: 22 }}>
        <FilterChip active={habitFilter === "all"} onClick={() => setHabitFilter("all")} label="All habits"/>
        {window.CATEGORIES.map(c => (
          <FilterChip key={c.id} active={habitFilter === c.id} onClick={() => setHabitFilter(c.id)}
            label={c.name} dot={c.color}/>
        ))}
      </div>

      {/* Heatmap */}
      <div className="card" style={{ padding: 28 }}>
        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 14 }}>
          {/* Day labels */}
          <div className="col" style={{ paddingTop: 22, gap: 5, fontSize: 11, color: "var(--ink-3)" }}>
            {["", "Mon", "", "Wed", "", "Fri", ""].map((d, i) => (
              <div key={i} style={{ height: 14, lineHeight: "14px" }}>{d}</div>
            ))}
          </div>
          <div>
            {/* Month labels */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", fontSize: 11.5, color: "var(--ink-3)", marginBottom: 8 }}>
              {months.map(m => <div key={m}>{m}</div>)}
            </div>
            {/* Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(26, 1fr)", gap: 4 }}>
              {weeks.map((wk, wi) => (
                <div key={wi} className="col" style={{ gap: 4 }}>
                  {wk.map((lvl, di) => (
                    <div key={di} className={`heat-cell l${lvl}`} title={`Week ${wi + 1}, day ${di + 1}`} />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="row between" style={{ marginTop: 22 }}>
          <div className="row gap-3" style={{ fontSize: 12.5, color: "var(--ink-3)" }}>
            <span>{total} active days · {perfect} perfect days</span>
          </div>
          <div className="row gap-2" style={{ fontSize: 12 }}>
            <span style={{ color: "var(--ink-3)" }}>less</span>
            {[0,1,2,3,4].map(l => <div key={l} className={`heat-cell l${l}`} style={{ width: 14, height: 14 }} />)}
            <span style={{ color: "var(--ink-3)" }}>more</span>
          </div>
        </div>
      </div>

      {/* Bottom: monthly breakdown */}
      <div className="month-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 18, marginTop: 18 }}>
        <MonthStat month="March"  count={26} pct={84} />
        <MonthStat month="April"  count={24} pct={80} />
        <MonthStat month="May"    count={11} pct={73} />
      </div>
    </div>
  );
}

function MonthStat({ month, count, pct }) {
  return (
    <div className="card">
      <div className="row between" style={{ alignItems: "flex-end" }}>
        <h3 className="h2" style={{ fontSize: 22 }}>{month}</h3>
        <span className="muted" style={{ fontSize: 12 }}>{pct}% consistency</span>
      </div>
      <div style={{ fontFamily: "var(--display)", fontSize: 48, lineHeight: 1, marginTop: 8 }}>
        {count}<span style={{ color: "var(--ink-3)", fontSize: 18 }}> active days</span>
      </div>
      <div className="bar-track" style={{ marginTop: 14 }}>
        <div className="bar-fill" style={{ width: `${pct}%`, background: "var(--primary)" }} />
      </div>
    </div>
  );
}

// ============================================================
// Stats — bigger view with charts
// ============================================================
function Stats({ habits }) {
  const totalCompleted = habits.reduce((acc, h) => acc + h.streak, 0);
  const longest = Math.max(...habits.map(h => h.streak));
  // Weekly bar chart data (last 12 weeks)
  const weeks = useMemoExtra(() => {
    let r = 51;
    return Array.from({ length: 12 }, () => {
      r = (r * 9301 + 49297) % 233280;
      return 30 + Math.round((r / 233280) * 60);
    });
  }, []);

  // Category breakdown
  const catTotals = window.CATEGORIES.map(c => ({
    ...c,
    val: habits.filter(h => h.category === c.id).reduce((a, h) => a + h.streak, 0),
  }));
  const totalCat = catTotals.reduce((a, x) => a + x.val, 0);

  return (
    <div className="rise">
      <PageHeader
        eyebrow="Long view"
        title="The <em>shape</em> of your year."
        sub="Patterns become visible when you zoom out."
      />

      {/* KPI row */}
      <div className="stats-kpi" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14, marginBottom: 24 }}>
        <KPI big={totalCompleted} small="Total check-ins" tone="ink"/>
        <KPI big={longest} small="Longest streak" tone="primary"/>
        <KPI big="73%" small="6-month average" />
        <KPI big={habits.length} small="Active habits" />
      </div>

      <div className="stats-main" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 18 }}>
        {/* Bar chart */}
        <div className="card">
          <div className="row between" style={{ marginBottom: 18 }}>
            <h3 className="h3">Weekly check-ins · last 12 weeks</h3>
            <span className="muted" style={{ fontSize: 12 }}>↗ trending up</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 200 }}>
            {weeks.map((v, i) => (
              <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{
                  width: "100%",
                  height: `${(v / 100) * 180}px`,
                  background: i === weeks.length - 1 ? "var(--primary)" : "var(--ink)",
                  borderRadius: "8px 8px 4px 4px",
                  position: "relative",
                  transition: "height 800ms cubic-bezier(.2,.7,.3,1)",
                  transitionDelay: `${i * 30}ms`,
                }} />
                <span style={{ fontSize: 10.5, color: "var(--ink-3)" }}>W{i + 1}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Donut */}
        <div className="card">
          <h3 className="h3" style={{ marginBottom: 14 }}>By world</h3>
          <Donut data={catTotals} total={totalCat} />
          <div className="col gap-2" style={{ marginTop: 18 }}>
            {catTotals.map(c => {
              const pct = Math.round((c.val / totalCat) * 100);
              return (
                <div key={c.id} className="row between" style={{ fontSize: 13.5 }}>
                  <div className="row gap-2">
                    <span className="chip-dot" style={{ background: c.color, opacity: 1 }} />
                    <span>{c.name}</span>
                  </div>
                  <span className="muted">{pct}%</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Top habits */}
      <div className="card" style={{ marginTop: 18 }}>
        <h3 className="h3" style={{ marginBottom: 16 }}>Most consistent habits</h3>
        <div className="col gap-2">
          {[...habits].sort((a, b) => b.streak - a.streak).slice(0, 5).map(h => {
            const c = window.getCategory(h.category);
            const pct = Math.min(100, Math.round((h.streak / h.target) * 100));
            return (
              <div key={h.id} className="bar-row">
                <div className="row gap-2" style={{ fontSize: 13.5, fontWeight: 500 }}>
                  <span style={{ fontFamily: "var(--display)", color: c.color, fontSize: 18, width: 18, textAlign: "center" }}>{h.glyph}</span>
                  <span>{h.name}</span>
                </div>
                <div className="bar-track"><div className="bar-fill" style={{ width: `${pct}%`, background: c.color }} /></div>
                <div className="bar-num">{h.streak} days</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function KPI({ big, small, tone }) {
  const styles = {
    ink:     { background: "var(--ink)",     color: "var(--bg)" },
    primary: { background: "var(--primary)", color: "var(--ink)" },
  };
  return (
    <div className="card" style={{ ...(styles[tone] || {}) }}>
      <div className="eyebrow" style={{ color: tone ? "rgba(255,255,255,0.55)" : "var(--ink-3)" }}>{small}</div>
      <div style={{ fontFamily: "var(--display)", fontSize: 48, lineHeight: 1, marginTop: 6, letterSpacing: "-0.02em" }}>
        {big}
      </div>
    </div>
  );
}

function Donut({ data, total }) {
  const size = 180, stroke = 26, r = (size - stroke) / 2, c = 2 * Math.PI * r;
  let acc = 0;
  return (
    <div className="ring-wrap" style={{ width: size, height: size, margin: "0 auto" }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg-2)" strokeWidth={stroke}/>
        {data.map((d) => {
          const pct = d.val / total;
          const dash = pct * c;
          const offset = -acc;
          acc += dash;
          return (
            <circle key={d.id} cx={size/2} cy={size/2} r={r} fill="none" stroke={d.color} strokeWidth={stroke}
              strokeDasharray={`${dash} ${c}`}
              strokeDashoffset={offset}
              transform={`rotate(-90 ${size/2} ${size/2})`} />
          );
        })}
      </svg>
      <div className="ring-label" style={{ fontSize: 28 }}>
        {total}<small>days logged</small>
      </div>
    </div>
  );
}

// ============================================================
// Achievements
// ============================================================
function Achievements() {
  const items = window.SEED_ACHIEVEMENTS;
  const unlocked = items.filter(a => a.unlocked).length;
  return (
    <div className="rise">
      <PageHeader
        eyebrow={`${unlocked} of ${items.length} unlocked`}
        title="Quiet <em>milestones</em>."
        sub="No shiny pop-ups. Just a small record of who you've become."
      />

      <div className="achv-grid" style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 14 }}>
        {items.map(a => (
          <div key={a.id} className={`medal ${a.unlocked ? "" : "locked"}`}>
            <div className="medal-shape" style={{ background: `oklch(72% 0.13 ${a.hue})` }}>{a.glyph}</div>
            <div className="medal-name">{a.name}</div>
            <div className="medal-desc">{a.desc}</div>
            {!a.unlocked && <div className="eyebrow" style={{ marginTop: 10 }}>Locked</div>}
          </div>
        ))}
      </div>

      {/* Next up */}
      <div className="card-ink" style={{ marginTop: 22, display: "grid", gridTemplateColumns: "1fr auto", alignItems: "center", gap: 18 }}>
        <div>
          <div className="eyebrow" style={{ color: "var(--ink-4)" }}>Next milestone</div>
          <h2 className="h2" style={{ marginTop: 6 }}><em style={{ color: "var(--primary)" }}>Centurion</em> — 53 days away.</h2>
          <p style={{ color: "var(--ink-4)", fontSize: 13.5, marginTop: 4 }}>
            Keep your "Read 30 minutes" streak going.
          </p>
        </div>
        <ProgressRing value={47} size={110} stroke={10} color="var(--primary)" track="rgba(255,255,255,0.1)" label="47/100" sub="DAYS"/>
      </div>
    </div>
  );
}

// ============================================================
// Settings
// ============================================================
const TWEAKS_DEFAULTS_SETTINGS = window.TWEAKS_DEFAULTS_FOR_SETTINGS || {
  accent: "#d97757", displayFont: "Instrument Serif", uiFont: "DM Sans",
  theme: "light", palette: "warm", confetti: true, showOnboarding: false,
};

const PALETTES = [
  { id: "warm",   name: "Warm",   sub: "cream + ink",     swatches: ["#f6f4ef", "#fbfaf6", "#1a1a1a"], dark: ["#16140f", "#1d1b15", "#f4f1e9"] },
  { id: "cool",   name: "Cool",   sub: "paper + slate",   swatches: ["#f4f5f8", "#fbfbfd", "#14161c"], dark: ["#0e1116", "#161a20", "#e7eaf1"] },
  { id: "forest", name: "Forest", sub: "sage + pine",     swatches: ["#eff2ec", "#f5f7f1", "#1a201a"], dark: ["#0e120e", "#141a14", "#e6ecde"] },
  { id: "violet", name: "Violet", sub: "lilac + plum",    swatches: ["#f4f1f7", "#faf8fc", "#1a1622"], dark: ["#110e16", "#181421", "#ece6f3"] },
];
const ACCENTS = [
  { id: "terracotta", color: "#d97757", name: "Terracotta" },
  { id: "indigo",     color: "#3b5bdb", name: "Indigo" },
  { id: "moss",       color: "#1f8a5b", name: "Moss" },
  { id: "lavender",   color: "#b48be8", name: "Lavender" },
  { id: "amber",      color: "#e8c547", name: "Amber" },
  { id: "coral",      color: "#e8556b", name: "Coral" },
];
const DISPLAY_FONTS = ["Instrument Serif", "Newsreader", "Fraunces", "DM Serif Display", "Playfair Display"];
const UI_FONTS = ["DM Sans", "Geist", "Inter Tight", "Manrope", "Helvetica Neue"];

function Settings() {
  const [tweaks, setTweak] = window.useTweaks(TWEAKS_DEFAULTS_SETTINGS);
  const [name, setName] = useStateExtra("Aryan");
  const [reminderTime, setReminderTime] = useStateExtra("8:00 AM");
  const [weekStart, setWeekStart] = useStateExtra("Monday");
  const [sound, setSound] = useStateExtra(true);
  const [view, setView] = useStateExtra("main"); // "main" | "appearance"

  if (view === "appearance") {
    return <AppearancePanel tweaks={tweaks} setTweak={setTweak} onBack={() => setView("main")} />;
  }

  return (
    <div className="rise" style={{ maxWidth: 720 }}>
      <PageHeader
        eyebrow="Preferences"
        title="<em>Settings</em>."
        sub="Make this place yours."
      />

      {/* ====== PROFILE ====== */}
      <div className="card" style={{ marginBottom: 14 }}>
        <h3 className="h3" style={{ marginBottom: 18 }}>Profile</h3>
        <div className="row gap-4" style={{ alignItems: "center", marginBottom: 18 }}>
          <div className="avatar" style={{ width: 56, height: 56, fontSize: 22 }}>A</div>
          <div>
            <div style={{ fontWeight: 600, fontSize: 16 }}>{name}</div>
            <div className="muted" style={{ fontSize: 13 }}>Member since March '25</div>
          </div>
        </div>
        <div className="col gap-3">
          <div className="field"><label>NAME</label><input className="input" value={name} onChange={(e) => setName(e.target.value)}/></div>
          <div className="field"><label>EMAIL</label><input className="input" defaultValue="aryan@example.com"/></div>
        </div>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3 className="h3" style={{ marginBottom: 18 }}>Rhythm</h3>
        <Setting label="Daily reminder" desc="When to nudge you to check in">
          <input className="input" style={{ width: 130 }} value={reminderTime} onChange={(e) => setReminderTime(e.target.value)}/>
        </Setting>
        <hr className="divider" style={{ margin: "14px 0" }}/>
        <Setting label="Week starts on" desc="Affects calendar and stats">
          <select className="select" style={{ width: 130 }} value={weekStart} onChange={(e) => setWeekStart(e.target.value)}>
            <option>Sunday</option><option>Monday</option>
          </select>
        </Setting>
      </div>

      {/* ====== APPEARANCE (drilldown row — themes tucked away) ====== */}
      <div className="card" style={{ marginBottom: 14, padding: 0, overflow: "hidden" }}>
        <button
          onClick={() => setView("appearance")}
          style={{
            width: "100%",
            display: "grid",
            gridTemplateColumns: "auto 1fr auto",
            alignItems: "center",
            gap: 14,
            padding: 18,
            background: "transparent",
            border: "none",
            cursor: "pointer",
            textAlign: "left",
            color: "inherit",
          }}
        >
          {/* mini live-preview swatch */}
          <div style={{
            width: 40, height: 40, borderRadius: 12,
            background: "var(--bg-2)",
            border: "1px solid var(--line-soft)",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gridTemplateRows: "1fr 1fr",
            overflow: "hidden",
          }}>
            <div style={{ background: "var(--bg)" }} />
            <div style={{ background: "var(--paper)" }} />
            <div style={{ background: "var(--primary)", gridColumn: "1 / span 2", height: 6 }} />
            <div style={{ background: "var(--ink)", gridColumn: "1 / span 2" }} />
          </div>
          <div>
            <div style={{ fontWeight: 500, fontSize: 14.5 }}>Appearance</div>
            <div className="muted" style={{ fontSize: 12.5, marginTop: 2 }}>
              {(tweaks.theme === "dark" ? "Dark" : "Light")} · {capitalize(tweaks.palette || "warm")}
            </div>
          </div>
          <span style={{ color: "var(--ink-3)", fontSize: 18, lineHeight: 1 }}>›</span>
        </button>
      </div>

      <div className="card" style={{ marginBottom: 14 }}>
        <h3 className="h3" style={{ marginBottom: 18 }}>Feel</h3>
        <Setting label="Sound on check-off" desc="A soft chime when you log a habit">
          <Toggle on={sound} onClick={() => setSound(!sound)}/>
        </Setting>
        <hr className="divider" style={{ margin: "14px 0" }}/>
        <Setting label="Confetti rewards" desc="Confetti when you finish all of today's habits">
          <Toggle on={tweaks.confetti} onClick={() => setTweak("confetti", !tweaks.confetti)}/>
        </Setting>
      </div>

      <div className="card" style={{ marginBottom: 80 }}>
        <h3 className="h3" style={{ marginBottom: 18 }}>Data</h3>
        <div className="row gap-3">
          <button className="btn btn-ghost">Export as CSV</button>
          <button className="btn btn-ghost">Reset progress</button>
          <button
            onClick={() => setTweak("signedIn", false)}
            className="btn"
            style={{ background: "transparent", color: "var(--primary-2)", marginLeft: "auto" }}>Sign out</button>
        </div>
      </div>
    </div>
  );
}

function capitalize(s) { return s ? s[0].toUpperCase() + s.slice(1) : s; }

// Standalone Appearance panel — reached by drilling in from Settings.
function AppearancePanel({ tweaks, setTweak, onBack }) {
  const isDark = tweaks.theme === "dark";
  return (
    <div className="rise" style={{ maxWidth: 720 }}>
      {/* Header with back */}
      <button onClick={onBack} className="btn btn-ghost"
        style={{ marginBottom: 18, paddingLeft: 10 }}>
        <span style={{ fontSize: 16, lineHeight: 1, marginRight: 4 }}>‹</span> Settings
      </button>
      <PageHeader
        eyebrow="Theme"
        title="<em>Appearance</em>."
        sub="Mode, palette, and accent — applied everywhere."
      />

      <div className="card" style={{ marginBottom: 14 }}>
        {/* Mode switcher */}
        <div className="field" style={{ marginBottom: 18 }}>
          <label>MODE</label>
          <div className="row gap-2" style={{ marginTop: 4 }}>
            <ModeCard
              active={!isDark}
              onClick={() => setTweak("theme", "light")}
              label="Light"
              sub="Daytime · soft paper"
              icon="☀"
              bg="#f6f4ef" fg="#1a1a1a"
            />
            <ModeCard
              active={isDark}
              onClick={() => setTweak("theme", "dark")}
              label="Dark"
              sub="Nighttime · low glare"
              icon="☾"
              bg="#16140f" fg="#f4f1e9"
            />
          </div>
        </div>

        {/* Palette swatch cards */}
        <div className="field" style={{ marginBottom: 18 }}>
          <label>PALETTE</label>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: 8, marginTop: 4,
          }}>
            {PALETTES.map(p => {
              const selected = tweaks.palette === p.id;
              const colors = isDark ? p.dark : p.swatches;
              return (
                <button key={p.id} onClick={() => setTweak("palette", p.id)}
                  style={{
                    padding: 12,
                    borderRadius: 14,
                    border: `1.5px solid ${selected ? "var(--ink)" : "transparent"}`,
                    background: "var(--bg-2)",
                    textAlign: "left",
                    cursor: "pointer",
                    display: "grid", gridTemplateColumns: "auto 1fr", gap: 12,
                    alignItems: "center",
                  }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 10,
                    border: "1px solid var(--line-soft)",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gridTemplateRows: "1fr 1fr",
                    overflow: "hidden",
                  }}>
                    <div style={{ background: colors[0] }} />
                    <div style={{ background: colors[1] }} />
                    <div style={{ background: tweaks.accent, gridColumn: "1 / span 2", height: 6 }} />
                    <div style={{ background: colors[2], gridColumn: "1 / span 2" }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13.5 }}>{p.name}</div>
                    <div className="muted" style={{ fontSize: 11.5 }}>{p.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Accent picker */}
        <div className="field" style={{ marginBottom: 4 }}>
          <label>ACCENT</label>
          <div className="row gap-2 wrap" style={{ marginTop: 4 }}>
            {ACCENTS.map(a => {
              const selected = tweaks.accent.toLowerCase() === a.color.toLowerCase();
              return (
                <button key={a.id} onClick={() => setTweak("accent", a.color)}
                  aria-label={a.name} title={a.name}
                  style={{
                    width: 36, height: 36, borderRadius: "50%",
                    background: a.color,
                    border: `2px solid ${selected ? "var(--ink)" : "transparent"}`,
                    boxShadow: selected ? "0 0 0 2px var(--bg)" : "inset 0 0 0 1px rgba(0,0,0,0.08)",
                    cursor: "pointer",
                    padding: 0,
                  }}
                />
              );
            })}
          </div>
        </div>
      </div>

      {/* Advanced collapsible: typography */}
      <details className="card" style={{ marginBottom: 80 }}>
        <summary style={{
          cursor: "pointer", listStyle: "none",
          fontWeight: 600, fontSize: 14, color: "var(--ink-2)",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <span>Advanced · Typography</span>
          <span className="muted" style={{ fontSize: 12 }}>Optional</span>
        </summary>
        <div className="row gap-3 wrap" style={{ marginTop: 18 }}>
          <div className="field" style={{ flex: 1, minWidth: 160 }}>
            <label>DISPLAY FONT</label>
            <select className="select" value={tweaks.displayFont}
              onChange={(e) => setTweak("displayFont", e.target.value)}>
              {DISPLAY_FONTS.map(f => <option key={f}>{f}</option>)}
            </select>
            <div style={{ fontFamily: `"${tweaks.displayFont}", serif`, fontSize: 28, lineHeight: 1.1, marginTop: 6 }}>
              <em style={{ color: "var(--primary-2)" }}>Aa</em> headlines
            </div>
          </div>
          <div className="field" style={{ flex: 1, minWidth: 160 }}>
            <label>UI FONT</label>
            <select className="select" value={tweaks.uiFont}
              onChange={(e) => setTweak("uiFont", e.target.value)}>
              {UI_FONTS.map(f => <option key={f}>{f}</option>)}
            </select>
            <div style={{ fontFamily: `"${tweaks.uiFont}", system-ui, sans-serif`, fontSize: 14, marginTop: 6 }}>
              Aa · the quick brown fox
            </div>
          </div>
        </div>
      </details>
    </div>
  );
}

function ModeCard({ active, onClick, label, sub, icon, bg, fg }) {
  return (
    <button onClick={onClick}
      style={{
        flex: 1,
        padding: 14,
        borderRadius: 14,
        border: `1.5px solid ${active ? "var(--ink)" : "transparent"}`,
        background: "var(--bg-2)",
        textAlign: "left",
        cursor: "pointer",
        display: "grid", gridTemplateColumns: "auto 1fr", gap: 12,
        alignItems: "center",
      }}
    >
      <div style={{
        width: 44, height: 44, borderRadius: 12,
        background: bg, color: fg,
        display: "grid", placeItems: "center",
        fontSize: 22, lineHeight: 1,
        border: "1px solid var(--line-soft)",
      }}>{icon}</div>
      <div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>{label}</div>
        <div className="muted" style={{ fontSize: 11.5 }}>{sub}</div>
      </div>
    </button>
  );
}

function Setting({ label, desc, children }) {
  return (
    <div className="row between" style={{ alignItems: "center", gap: 24 }}>
      <div>
        <div style={{ fontWeight: 500 }}>{label}</div>
        <div className="muted" style={{ fontSize: 12.5, marginTop: 2 }}>{desc}</div>
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, onClick }) {
  return (
    <button onClick={onClick} style={{
      width: 46, height: 26, borderRadius: 999,
      background: on ? "var(--ink)" : "var(--bg-3)",
      border: "none", padding: 3,
      transition: "background 160ms ease",
      cursor: "pointer",
    }} aria-pressed={on}>
      <div style={{
        width: 20, height: 20, borderRadius: 50,
        background: "var(--bg)",
        transform: `translateX(${on ? 20 : 0}px)`,
        transition: "transform 200ms cubic-bezier(.2,.7,.3,1)",
      }}/>
    </button>
  );
}

Object.assign(window, { CalendarView, Stats, Achievements, Settings });
