/* global React */
const { useState: useStateDet, useMemo: useMemoDet } = React;

// ============================================================
// Detail — single habit deep view
// ============================================================
function Detail({ habit, onBack, onToggle }) {
  if (!habit) return null;
  const cat = window.getCategory(habit.category);

  // Compute last 35 days for mini-heatmap (5 cols x 7 rows)
  const days = 35;
  const seriesH = [];
  for (let i = 0; i < days; i++) {
    const r = (habit.id.charCodeAt(1) * 911 + i * 47) % 100;
    seriesH.push(r > 22);
  }
  const completedDays = seriesH.filter(Boolean).length;

  // Fake intensity series for sparkline
  const spark = useMemoDet(() => {
    const arr = [];
    for (let i = 0; i < 14; i++) {
      const r = (habit.id.charCodeAt(1) * 31 + i * 17) % 100;
      arr.push(20 + r * 0.7);
    }
    return arr;
  }, [habit.id]);

  return (
    <div className="rise">
      <button className="btn btn-ghost" onClick={onBack} style={{ marginBottom: 18 }}>
        <ArrowLeftIcon /> Back
      </button>

      {/* Hero card */}
      <div className="card" style={{
        display: "grid",
        gridTemplateColumns: "auto 1fr auto",
        gap: 28, alignItems: "center",
        marginBottom: 18,
        background: cat.tint, borderColor: "transparent"
      }}>
        <div className="habit-glyph" style={{ width: 92, height: 92, borderRadius: 24, background: cat.color, color: "var(--ink)", fontSize: 46 }}>
          {habit.glyph}
        </div>
        <div>
          <div className="eyebrow" style={{ color: "var(--ink-2)" }}>{cat.name} · {habit.frequency}</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{habit.name}</h1>
          <div className="row gap-3 wrap" style={{ marginTop: 10 }}>
            <span className="streak hot"><FlameIcon style={{ width: 13, height: 13 }} /> {habit.streak}-day streak</span>
            <span className="chip" style={{ background: "rgba(26,26,26,0.08)" }}>{completedDays}/35 last 5 weeks</span>
            <span className="chip" style={{ background: "rgba(26,26,26,0.08)" }}>Target {habit.target} days</span>
          </div>
        </div>
        <div className="col gap-2" style={{ alignItems: "stretch" }}>
          <button className={`btn ${habit.completedToday ? "btn-ghost" : "btn-primary"}`} onClick={() => onToggle(habit)}>
            {habit.completedToday ? <><XIcon /> Undo today</> : <><CheckIcon /> Mark today done</>}
          </button>
          <button className="btn btn-ghost"><EditIcon /> Edit habit</button>
        </div>
      </div>

      {/* Body grid */}
      <div className="detail-grid" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {/* Mini heatmap */}
        <div className="card">
          <div className="row between" style={{ marginBottom: 14 }}>
            <h3 className="h3">Last 5 weeks</h3>
            <span className="muted" style={{ fontSize: 12 }}>{Math.round((completedDays/35)*100)}% consistency</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 5 }}>
            {seriesH.map((d, i) => (
              <div key={i} style={{
                aspectRatio: 1,
                borderRadius: 8,
                background: d ? cat.color : "var(--bg-2)",
                opacity: d ? 1 : 1,
              }}/>
            ))}
          </div>
          <div className="row between muted" style={{ fontSize: 11.5, marginTop: 12 }}>
            <span>5 weeks ago</span><span>Today</span>
          </div>
        </div>

        {/* Sparkline + best/worst */}
        <div className="card">
          <h3 className="h3" style={{ marginBottom: 14 }}>Energy & focus</h3>
          <Sparkline data={spark} color={cat.color} />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginTop: 18 }}>
            <Stat big="9:14" small="usual time" />
            <Stat big="22m" small="avg duration" />
            <Stat big={habit.streak >= 7 ? "Mon" : "Sat"} small="best day" />
          </div>
        </div>

        {/* Notes */}
        <div className="card" style={{ gridColumn: "span 2" }}>
          <div className="row between" style={{ marginBottom: 14 }}>
            <h3 className="h3">Quick notes</h3>
            <button className="btn btn-ghost"><PlusIcon /> Add note</button>
          </div>
          <div className="col gap-3">
            <Note when="yesterday" text="Felt unusually light — slept early." />
            <Note when="3 days ago" text="Tried a different route through the park. Worth the detour." />
            <Note when="last week"  text="Hard start, easy finish. The first 8 minutes are everything." />
          </div>
        </div>
      </div>
    </div>
  );
}

function Sparkline({ data, color }) {
  const w = 480, h = 110, p = 8;
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((v, i) => {
    const x = p + (i / (data.length - 1)) * (w - 2 * p);
    const y = h - p - ((v - min) / (max - min || 1)) * (h - 2 * p);
    return [x, y];
  });
  const d = pts.map((pt, i) => `${i === 0 ? "M" : "L"} ${pt[0]} ${pt[1]}`).join(" ");
  const area = `${d} L ${w - p} ${h - p} L ${p} ${h - p} Z`;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: "100%", height: 110 }}>
      <path d={area} fill={color} opacity="0.18"/>
      <path d={d} fill="none" stroke={color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((pt, i) => (
        <circle key={i} cx={pt[0]} cy={pt[1]} r={i === pts.length - 1 ? 5 : 2.5} fill={color}/>
      ))}
    </svg>
  );
}
function Stat({ big, small }) {
  return (
    <div className="card-flat" style={{ padding: 14 }}>
      <div style={{ fontFamily: "var(--display)", fontSize: 26, lineHeight: 1 }}>{big}</div>
      <div className="muted" style={{ fontSize: 11.5, marginTop: 4, letterSpacing: "0.04em", textTransform: "uppercase" }}>{small}</div>
    </div>
  );
}
function Note({ when, text }) {
  return (
    <div style={{ paddingLeft: 14, borderLeft: "2px solid var(--line-soft)" }}>
      <div className="muted" style={{ fontSize: 11.5, letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: 4 }}>{when}</div>
      <div style={{ fontSize: 14.5, fontFamily: "var(--display)", fontStyle: "italic", lineHeight: 1.35 }}>{text}</div>
    </div>
  );
}

window.Detail = Detail;
