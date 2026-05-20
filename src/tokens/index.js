// ─── Colors ───────────────────────────────────────────────────────────────────
export const Colors = {
  // Warm palette
  bg:    '#f6f4ef',
  paper: '#fbfaf6',
  ink:   '#1a1a1a',
  ink2:  '#3d3d3d',
  ink3:  '#757575',
  ink4:  '#a8a8a8',
  line:  '#e6e3dc',

  // Accent (terracotta)
  accent:  '#d97757',
  accent2: '#c56a48',
  accentTint: '#fdf1ec',

  // Category colors
  body:        '#e8654a',
  bodyTint:    '#fdf0ec',
  mind:        '#4a9b8a',
  mindTint:    '#ecf6f4',
  craft:       '#8a6de8',
  craftTint:   '#f2eefb',
  connect:     '#e88a4a',
  connectTint: '#fdf3ec',

  // Semantic
  success: '#4a9b8a',
  error:   '#e8654a',
  warning: '#e8c547',

  white: '#ffffff',
};

// ─── Typography ───────────────────────────────────────────────────────────────
export const Typography = {
  // Display serif — for large numbers and dramatic headings
  display:   { fontFamily: 'Georgia, serif', fontSize: 52, fontWeight: '400', lineHeight: 54, letterSpacing: -1 },
  displayMd: { fontFamily: 'Georgia, serif', fontSize: 36, fontWeight: '400', lineHeight: 40, letterSpacing: -0.5 },
  displaySm: { fontFamily: 'Georgia, serif', fontSize: 26, fontWeight: '400', lineHeight: 30 },

  // UI sans — system font
  headingLg: { fontSize: 22, fontWeight: '700', lineHeight: 28 },
  headingMd: { fontSize: 17, fontWeight: '600', lineHeight: 23 },
  headingSm: { fontSize: 14, fontWeight: '600', lineHeight: 20 },
  body:      { fontSize: 15, fontWeight: '400', lineHeight: 23 },
  bodySm:    { fontSize: 13, fontWeight: '400', lineHeight: 20 },
  label:     { fontSize: 11, fontWeight: '600', lineHeight: 16, letterSpacing: 0.6, textTransform: 'uppercase' },
  eyebrow:   { fontSize: 11, fontWeight: '600', lineHeight: 15, letterSpacing: 0.8 },
};

// ─── Spacing ──────────────────────────────────────────────────────────────────
export const Space = {
  1:  4,
  2:  8,
  3:  12,
  4:  16,
  5:  20,
  6:  24,
  7:  28,
  8:  32,
  10: 40,
  12: 48,
};

// ─── Radius ───────────────────────────────────────────────────────────────────
export const Radius = {
  xs:   6,
  sm:   10,
  md:   14,
  lg:   20,
  xl:   28,
  full: 9999,
};

// ─── Shadows ──────────────────────────────────────────────────────────────────
export const Shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 8,
  },
};
