/* global React */
const { useState: useStateD, useMemo: useMemoD } = React;

// ============================================================
// Dashboard — Today view
// ============================================================
function Dashboard({ habits, onToggle, onOpen, onAdd, fireConfetti }) {
  const [filter, setFilter] = useStateD("all");

  const visible = useMemoD(() => {
    if (filter === "all") return habits;
    if (filter === "todo") return habits.filter(h => !h.completedToday);
    if (filter === "done") return habits.filter(h => h.completedToday);
    return habits.filter(h => h.category === filter);
  }, [habits, filter]);

  const doneToday = habits.filter(h => h.completedToday).length;
  const total = habits.length;
  const pct = Math.round((doneToday / total) * 100);

  const now = new Date();
  const hour = now.getHours();
  const greet = hour < 5 ? "Still up" : hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : hour < 21 ? "Good evening" : "Late night";
  const date = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });

  return (
    <div className="rise">
      <PageHeader
        eyebrow={date}
        title={`${greet}, <em>Aryan</em>.`}
        sub="Four worlds. Eight habits. One quiet step at a time."
        right={
          <button className="btn btn-accent" onClick={onAdd}>
            <PlusIcon /> New habit
          </button>
        }
      />

      {/* Top row: ring + category bars + flame */}
      <div style={{ display: "grid", gridTemplateColumns: "1.05fr 1.4fr 0.95fr", gap: 18, marginBottom: 28 }} className="dashboard-top">
        {/* Big day ring */}
        <div className="card" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 22, alignItems: "center" }}>
          <ProgressRing
            value={pct}
            size={140}
            stroke={11}
            color="var(--primary)"
            label={`${doneToday}/${total}`}
            sub="TODAY"
          />
          <div>
            <div className="eyebrow">Today's check-ins</div>
            <h2 className="h2" style={{ marginTop: 4 }}>{pct}% <em style={{ fontStyle: "italic", color: "var(--primary-2)" }}>done</em></h2>
            <p className="muted" style={{ fontSize: 13.5, marginTop: 6, marginBottom: 0 }}>
              {doneToday >= total ? "Beautiful day. Your future self is grinning." : `${total - doneToday} small things left to tend.`}
            </p>
          </div>
        </div>

        {/* Weekly category breakdown */}
        <div className="card">
          <div className="row between" style={{ marginBottom: 10 }}>
            <div className="eyebrow">This week, by world</div>
            <span className="muted" style={{ fontSize: 12 }}>vs last week ↗ +12%</span>
          </div>
          {window.WEEKLY_PROGRESS.map(b => (
            <BarRow key={b.label} label={b.label} pct={b.pct} color={b.color} />
          ))}
        </div>

        {/* Flame card */}
        <div className="card-ink" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="eyebrow" style={{ color: "var(--ink-4)" }}>Longest streak</div>
          <div>
            <div style={{ fontFamily: "var(--display)", fontSize: 72, lineHeight: 1, letterSpacing: "-0.02em" }}>
              47<span style={{ color: "var(--primary)", fontStyle: "italic" }}>.</span>
            </div>
            <div className="muted" style={{ color: "var(--ink-4)", fontSize: 13, marginTop: 4 }}>
              days · <span style={{ color: "var(--bg)" }}>Read 30 minutes</span>
            </div>
          </div>
          <div className="row gap-2" style={{ marginTop: 14, opacity: 0.8 }}>
            <FlameIcon style={{ color: "var(--primary)" }} />
            <span style={{ fontSize: 12.5, color: "var(--ink-4)" }}>Don't break the chain.</span>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="row between wrap gap-3" style={{ marginBottom: 16 }}>
        <div className="row gap-2 wrap">
          <FilterChip active={filter === "all"}    onClick={() => setFilter("all")}    label={`All · ${habits.length}`} />
          <FilterChip active={filter === "todo"}   onClick={() => setFilter("todo")}   label={`To do · ${total - doneToday}`} />
          <FilterChip active={filter === "done"}   onClick={() => setFilter("done")}   label={`Done · ${doneToday}`} />
          <span style={{ width: 1, height: 22, background: "var(--line-soft)", margin: "0 6px" }}/>
          {window.CATEGORIES.map(c => (
            <FilterChip key={c.id} active={filter === c.id} onClick={() => setFilter(c.id)}
              label={c.name} dot={c.color}/>
          ))}
        </div>
        <div className="row gap-2">
          <button className="btn btn-ghost"><FilterIcon /> Sort</button>
        </div>
      </div>

      {/* Habit list */}
      <div className="col gap-3 rise-stagger" style={{ display: "flex" }}>
        {visible.map(h => (
          <HabitRow
            key={h.id}
            habit={h}
            onToggle={(habit) => {
              const wasDone = habit.completedToday;
              onToggle(habit);
              if (!wasDone) fireConfetti?.();
            }}
            onOpen={onOpen}
          />
        ))}
        {visible.length === 0 && (
          <div className="card-flat" style={{ textAlign: "center", padding: 40 }}>
            <div className="h2" style={{ marginBottom: 8 }}>Nothing in this bucket.</div>
            <p className="muted" style={{ marginBottom: 16 }}>Switch the filter, or plant a new habit.</p>
            <button className="btn btn-accent" onClick={onAdd}><PlusIcon /> Add habit</button>
          </div>
        )}
      </div>
    </div>
  );
}

function FilterChip({ active, onClick, label, dot }) {
  return (
    <button className={`chip ${active ? "is-active" : ""}`} onClick={onClick} style={{ cursor: "pointer" }}>
      {dot ? <span className="chip-dot" style={{ background: dot, opacity: 1 }}/> : null}
      {label}
    </button>
  );
}

window.Dashboard = Dashboard;
