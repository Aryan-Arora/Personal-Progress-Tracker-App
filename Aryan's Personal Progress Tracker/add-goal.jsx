/* global React */
const { useState: useStateAG } = React;

// ============================================================
// Add Goal — modal
// ============================================================
function AddGoal({ onClose, onCreate }) {
  const [name, setName] = useStateAG("");
  const [cat, setCat] = useStateAG("body");
  const [glyph, setGlyph] = useStateAG("↗");
  const [freq, setFreq] = useStateAG("Daily");
  const [days, setDays] = useStateAG(["M", "T", "W", "T", "F"]);
  const [reminder, setReminder] = useStateAG("8:00 AM");
  const [note, setNote] = useStateAG("");

  const glyphs = ["↗", "✸", "♪", "◐", "▲", "¿", "◉", "❦", "✦", "◇", "☀", "✿"];

  function submit(e) {
    e?.preventDefault?.();
    if (!name.trim()) return;
    onCreate?.({
      id: "h" + Date.now(),
      name: name.trim(),
      glyph,
      category: cat,
      frequency: freq,
      streak: 0,
      target: freq === "Daily" ? 30 : 12,
      completedToday: false,
      history: [],
    });
  }

  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="row between" style={{ marginBottom: 18 }}>
          <div>
            <div className="eyebrow">New habit</div>
            <h2 className="h2" style={{ marginTop: 4 }}>Plant something <em style={{ color: "var(--primary-2)" }}>small</em>.</h2>
          </div>
          <button className="btn btn-icon btn-ghost" onClick={onClose} aria-label="Close"><XIcon /></button>
        </div>

        <form onSubmit={submit} className="col gap-4">
          <div className="field">
            <label>WHAT WILL YOU DO?</label>
            <input className="input" autoFocus value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Stretch for 5 minutes" />
          </div>

          <div className="field">
            <label>WHICH WORLD?</label>
            <div className="cat-grid">
              {window.CATEGORIES.map(c => (
                <button type="button" key={c.id}
                  className={`cat-card ${cat === c.id ? "selected" : ""}`}
                  onClick={() => setCat(c.id)}>
                  <div className="cat-swatch" style={{ background: c.color }} />
                  <div className="cat-name">{c.name}</div>
                  <div className="cat-sub">{c.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>PICK A GLYPH</label>
            <div className="row gap-2 wrap">
              {glyphs.map(g => (
                <button type="button" key={g}
                  onClick={() => setGlyph(g)}
                  style={{
                    width: 40, height: 40, borderRadius: 12,
                    border: glyph === g ? "2px solid var(--ink)" : "1px solid var(--line-soft)",
                    background: glyph === g ? "var(--paper)" : "var(--bg)",
                    fontFamily: "var(--display)", fontSize: 22,
                    cursor: "pointer",
                  }}
                >{g}</button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>HOW OFTEN?</label>
            <div className="freq-grid" style={{ marginBottom: 10 }}>
              {["Daily", "5x / week", "3x / week", "Weekly", "Custom"].map(f => (
                <button type="button" key={f}
                  className={`freq-pill ${freq === f ? "selected" : ""}`}
                  onClick={() => setFreq(f)}>{f}</button>
              ))}
            </div>
            {freq === "Custom" && (
              <div className="day-pills">
                {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => {
                  const key = d + i;
                  const on = days.includes(key) || days.includes(d) && days.indexOf(d) === days.lastIndexOf(d);
                  return (
                    <button type="button" key={i}
                      className={`day-pill ${on ? "selected" : ""}`}
                      onClick={() => setDays(on ? days.filter(x => x !== d) : [...days, d])}
                    >{d}</button>
                  );
                })}
              </div>
            )}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <div className="field">
              <label>REMINDER</label>
              <input className="input" value={reminder} onChange={(e) => setReminder(e.target.value)} />
            </div>
            <div className="field">
              <label>TARGET STREAK</label>
              <input className="input" defaultValue="30 days" />
            </div>
          </div>

          <div className="field">
            <label>WHY DOES THIS MATTER TO YOU?</label>
            <textarea className="textarea" value={note} onChange={(e) => setNote(e.target.value)} placeholder="A sentence you'll read on hard days..."/>
          </div>

          <div className="row gap-3" style={{ justifyContent: "flex-end", marginTop: 4 }}>
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-accent" disabled={!name.trim()} style={{ opacity: name.trim() ? 1 : 0.5 }}>
              <PlusIcon /> Plant habit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

window.AddGoal = AddGoal;
