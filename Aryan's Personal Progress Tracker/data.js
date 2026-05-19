// Seed data + helpers — shared between screens.

window.CATEGORIES = [
  { id: "body",    name: "Body",    sub: "movement, energy",   color: "var(--body)",    tint: "var(--body-tint)" },
  { id: "mind",    name: "Mind",    sub: "learning, focus",    color: "var(--mind)",    tint: "var(--mind-tint)" },
  { id: "craft",   name: "Craft",   sub: "skill, making",      color: "var(--craft)",   tint: "var(--craft-tint)" },
  { id: "connect", name: "Connect", sub: "people, presence",   color: "var(--connect)", tint: "var(--connect-tint)" },
];

window.SEED_HABITS = [
  { id: "h1", name: "Morning run",        glyph: "↗", category: "body",    frequency: "Daily",      streak: 12, target: 30, completedToday: false, history: pattern("dddxddddxdddddxdddddddxdddd") },
  { id: "h2", name: "Read 30 minutes",    glyph: "✸", category: "mind",    frequency: "Daily",      streak: 47, target: 30, completedToday: true,  history: pattern("ddddddddddddddddddddxddddddd") },
  { id: "h3", name: "Guitar practice",    glyph: "♪", category: "craft",   frequency: "5x / week",  streak: 8,  target: 20, completedToday: false, history: pattern("ddxdddxxddddxxddxdd") },
  { id: "h4", name: "Call someone close", glyph: "◐", category: "connect", frequency: "3x / week",  streak: 3,  target: 12, completedToday: false, history: pattern("xdxxddxdxxdd") },
  { id: "h5", name: "Strength training",  glyph: "▲", category: "body",    frequency: "3x / week",  streak: 5,  target: 12, completedToday: false, history: pattern("ddxdxxddxdd") },
  { id: "h6", name: "Spanish vocab",      glyph: "¿",  category: "mind",    frequency: "Daily",      streak: 22, target: 30, completedToday: true,  history: pattern("dddddddddddddddddddddxxd") },
  { id: "h7", name: "Photo walk",         glyph: "◉", category: "craft",   frequency: "Weekly",     streak: 6,  target: 12, completedToday: false, history: pattern("dxdxddddxd") },
  { id: "h8", name: "Journal",            glyph: "❦", category: "mind",    frequency: "Daily",      streak: 31, target: 30, completedToday: true,  history: pattern("ddddddddddddddddddddddddddddddd") },
];

// d = done, x = missed. Build a fake history.
function pattern(s) {
  return s.split("").map((c) => c === "d");
}

window.SEED_ACHIEVEMENTS = [
  { id: "a1", name: "First Spark",     desc: "Logged your first habit",        unlocked: true,  glyph: "✦", hue: 45 },
  { id: "a2", name: "Week One",        desc: "7-day streak on any habit",      unlocked: true,  glyph: "7",  hue: 175 },
  { id: "a3", name: "Reader",          desc: "30 days of reading",             unlocked: true,  glyph: "✸",  hue: 175 },
  { id: "a4", name: "Early Bird",      desc: "Logged before 8am, 10 times",    unlocked: true,  glyph: "☀", hue: 90 },
  { id: "a5", name: "Polyglot",        desc: "100 days of language practice",  unlocked: false, glyph: "¿",  hue: 175 },
  { id: "a6", name: "Marathoner",      desc: "100 km running total",           unlocked: false, glyph: "↗", hue: 45 },
  { id: "a7", name: "Quartet",         desc: "Active in all 4 categories",     unlocked: true,  glyph: "◇",  hue: 295 },
  { id: "a8", name: "Centurion",       desc: "100-day streak",                 unlocked: false, glyph: "C",  hue: 45 },
  { id: "a9", name: "Inner Circle",    desc: "Reach out 20 times in a month",  unlocked: false, glyph: "◐", hue: 90 },
];

// Category lookup
window.getCategory = (id) => window.CATEGORIES.find(c => c.id === id) || window.CATEGORIES[0];

// Build heatmap data — 26 weeks × 7 days, semi-random but reproducible.
window.buildHeatmap = function (seed = 7) {
  const cells = [];
  let r = seed;
  for (let i = 0; i < 26 * 7; i++) {
    r = (r * 9301 + 49297) % 233280;
    const v = r / 233280;
    let lvl = 0;
    if (v > 0.30) lvl = 1;
    if (v > 0.55) lvl = 2;
    if (v > 0.78) lvl = 3;
    if (v > 0.92) lvl = 4;
    // Recent weeks: bias higher
    if (i > 26 * 7 - 21 && v > 0.18) lvl = Math.min(4, lvl + 1);
    cells.push(lvl);
  }
  return cells;
};

// Weekly progress bars
window.WEEKLY_PROGRESS = [
  { label: "Body",    pct: 78, color: "var(--body)" },
  { label: "Mind",    pct: 92, color: "var(--mind)" },
  { label: "Craft",   pct: 55, color: "var(--craft)" },
  { label: "Connect", pct: 40, color: "var(--connect)" },
];
