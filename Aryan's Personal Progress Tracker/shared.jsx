/* global React */
const { useEffect, useState, useRef } = React;

// ============================================================
// Progress Ring — animated SVG ring with display-serif numeral
// ============================================================
function ProgressRing({ value = 0, size = 130, stroke = 10, color = "var(--ink)", track = "var(--bg-2)", label, sub }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const [v, setV] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setV(value));
    return () => cancelAnimationFrame(id);
  }, [value]);
  const offset = c - (v / 100) * c;
  return (
    <div className="ring-wrap" style={{ width: size, height: size }}>
      <svg width={size} height={size}>
        <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={track} strokeWidth={stroke} />
        <circle
          cx={size/2} cy={size/2} r={r}
          fill="none" stroke={color} strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size/2} ${size/2})`}
          style={{ transition: "stroke-dashoffset 1s cubic-bezier(.2,.7,.3,1)" }}
        />
      </svg>
      <div className="ring-label" style={{ fontSize: size * 0.24 }}>
        {label ?? `${Math.round(v)}%`}
        {sub ? <small>{sub}</small> : null}
      </div>
    </div>
  );
}

// ============================================================
// Confetti — fires N pieces, auto-cleans up
// ============================================================
function Confetti({ x = 0.5, y = 0.4 }) {
  const colors = ["#d97757", "#1a1a1a", "#3b5bdb", "#1f8a5b", "#e8c547", "#c5613f"];
  const pieces = Array.from({ length: 28 }, (_, i) => {
    const angle = (Math.PI * (i / 28)) - Math.PI * 0.5 + (Math.random() - 0.5) * 0.6;
    const dist  = 80 + Math.random() * 220;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist;
    return {
      key: i,
      left: `calc(${x * 100}% + ${dx}px)`,
      top:  `calc(${y * 100}% + ${dy * 0.2}px)`,
      bg: colors[i % colors.length],
      delay: Math.random() * 80,
      rot: Math.random() * 360,
      w: 6 + Math.random() * 8,
      h: 10 + Math.random() * 10,
    };
  });
  return (
    <div className="confetti-layer">
      {pieces.map(p => (
        <span key={p.key} className="confetti-piece"
          style={{
            left: p.left, top: p.top,
            background: p.bg,
            width: p.w, height: p.h,
            transform: `rotate(${p.rot}deg)`,
            animationDelay: `${p.delay}ms`,
          }}
        />
      ))}
    </div>
  );
}

// ============================================================
// Habit Row — glyph, title, streak, check button
// ============================================================
function HabitRow({ habit, onToggle, onOpen }) {
  const cat = window.getCategory(habit.category);
  return (
    <div className={`habit ${habit.completedToday ? "done" : ""}`} onClick={(e) => {
      if (e.target.closest(".check")) return;
      onOpen?.(habit);
    }}>
      <div className="habit-glyph" style={{ background: cat.tint, color: cat.color }}>
        {habit.glyph}
      </div>
      <div className="col">
        <div className="habit-title">{habit.name}</div>
        <div className="habit-sub">
          <span style={{ color: cat.color, fontWeight: 600 }}>{cat.name}</span>
          {" · "}{habit.frequency}
        </div>
      </div>
      <div className={`streak ${habit.streak >= 7 ? "hot" : ""}`}>
        <FlameIcon style={{ width: 13, height: 13 }} />
        {habit.streak}
      </div>
      <button
        className={`check ${habit.completedToday ? "checked" : ""}`}
        onClick={(e) => { e.stopPropagation(); onToggle?.(habit); }}
        aria-label="Mark complete"
      >
        <CheckIcon className="tick ico" style={{ width: 18, height: 18 }} />
      </button>
    </div>
  );
}

// ============================================================
// Bar Row — labeled progress bar
// ============================================================
function BarRow({ label, pct, color = "var(--ink)" }) {
  const [v, setV] = useState(0);
  useEffect(() => { const id = requestAnimationFrame(() => setV(pct)); return () => cancelAnimationFrame(id); }, [pct]);
  return (
    <div className="bar-row">
      <div className="row gap-2" style={{ fontSize: 13.5, fontWeight: 500 }}>
        <span className="chip-dot" style={{ background: color }} /> {label}
      </div>
      <div className="bar-track">
        <div className="bar-fill" style={{ width: `${v}%`, background: color }} />
      </div>
      <div className="bar-num">{pct}%</div>
    </div>
  );
}

// ============================================================
// Flowbit — logo mark + wordmark
// The brand should NOT change when the user picks a different
// display/UI font tweak. Fonts are hardcoded.
// ============================================================
const FLOWBIT_FONT = '"Geist", "Inter Tight", "DM Sans", system-ui, sans-serif';

function FlowbitMark({ size = 22, accent = "var(--primary)" }) {
  // A flowing S-wave passing through a centred "bit".
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M4.5 16 C 8.5 8, 13 8, 16 16 S 23.5 24, 27.5 16"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="2.6" fill={accent} />
    </svg>
  );
}

function FlowbitWordmark({ size = 22, color = "currentColor", accent = "var(--primary)" }) {
  return (
    <span style={{
      fontFamily: FLOWBIT_FONT,
      fontWeight: 700,
      fontSize: size,
      letterSpacing: "-0.035em",
      lineHeight: 1,
      color,
      display: "inline-flex",
      alignItems: "baseline",
    }}>
      flowb
      <span style={{
        position: "relative",
        display: "inline-block",
        width: `${size * 0.32}px`,
        height: `${size}px`,
      }}>
        <span style={{ opacity: 0 }}>i</span>
        <span style={{
          position: "absolute",
          left: "50%",
          bottom: `${size * 0.05}px`,
          width: `${Math.max(2, size * 0.10)}px`,
          height: `${size * 0.58}px`,
          background: "currentColor",
          borderRadius: `${size * 0.04}px`,
          transform: "translateX(-50%)",
        }} />
        <span style={{
          position: "absolute",
          left: "50%",
          bottom: `${size * 0.72}px`,
          width: `${size * 0.20}px`,
          height: `${size * 0.20}px`,
          background: accent,
          borderRadius: "50%",
          transform: "translateX(-50%)",
        }} />
      </span>
      t
    </span>
  );
}

Object.assign(window, { FlowbitMark, FlowbitWordmark, FLOWBIT_FONT });

// ============================================================
// Page Header — eyebrow + title + actions
// ============================================================
function PageHeader({ eyebrow, title, sub, right }) {
  return (
    <div className="row between" style={{ alignItems: "flex-end", marginBottom: 24 }}>
      <div>
        {eyebrow ? <div className="eyebrow" style={{ marginBottom: 6 }}>{eyebrow}</div> : null}
        <h1 className="h1" dangerouslySetInnerHTML={{ __html: title }} />
        {sub ? <p className="body muted" style={{ marginTop: 8, maxWidth: 560 }}>{sub}</p> : null}
      </div>
      {right}
    </div>
  );
}

Object.assign(window, { ProgressRing, Confetti, HabitRow, BarRow, PageHeader });
