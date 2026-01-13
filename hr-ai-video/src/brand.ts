// Hoogway Motion Brand System - Global Constants
// Reference: video_skills.md Section 6.2

// ============================================
// COLOR PALETTE (Hard-Locked)
// ============================================
export const colors = {
  paper: '#F8F8F4',      // Background base (70-85%)
  charcoal: '#222222',   // Primary text (10-20%)
  teal: '#005F6B',       // Structure: pills, blocks, separators (5-10%)
  yellow: '#FFD700',     // Emphasis only (1-5%)
} as const;

// ============================================
// TYPOGRAPHY (Hard-Locked)
// ============================================
export const fonts = {
  headline: "'Bebas Neue', 'Saira Condensed', 'Oswald', sans-serif",
  body: "'Inter', 'IBM Plex Sans', system-ui, sans-serif",
} as const;

// Font sizes for 9:16 vertical (1080x1920)
export const fontSize = {
  H0: 120,    // Hero headlines
  H1: 96,     // Primary headlines
  H2: 72,     // Secondary headlines
  H3: 56,     // Tertiary
  MICRO: 32,  // Micro labels
  CTA: 40,    // Call to action
} as const;

export const letterSpacing = {
  headline: '-0.02em',
  headlineTight: '-0.04em',
  body: '0em',
  micro: '0.01em',
} as const;

// ============================================
// LAYOUT & GRID (Swiss Editorial)
// ============================================
export const layout = {
  // 9:16 vertical format for social
  width: 1080,
  height: 1920,
  // Safe margins
  SAFE: 64,           // Adjusted for vertical
  GUTTER: 24,
  // Grid
  columns: 12,
  // Content
  maxContentWidth: 952,  // width - 2*SAFE
} as const;

// ============================================
// SHAPES & RADII
// ============================================
export const radii = {
  card: 8,
  pill: 999,
  button: 12,
} as const;

// ============================================
// SHADOWS (Minimal)
// ============================================
export const shadows = {
  paper: '0 6px 18px rgba(0, 0, 0, 0.08)',
  subtle: '0 4px 12px rgba(0, 0, 0, 0.06)',
} as const;

// ============================================
// NOISE/TEXTURE
// ============================================
export const texture = {
  noiseOpacity: 0.04,
} as const;

// ============================================
// ANIMATION TIMING
// ============================================
export const timing = {
  fps: 30,
  durationSeconds: 12,
  durationFrames: 360,  // 12s @ 30fps
} as const;

// ============================================
// EASING (Hard-Locked)
// ============================================
// CSS Bezier equivalents for Remotion
export const easing = {
  // Snap in/out: confident, editorial
  snapIn: [0.2, 0.9, 0.2, 1.0] as [number, number, number, number],
  // Mask wipes: smooth reveal
  maskWipe: [0.3, 0.0, 0.2, 1.0] as [number, number, number, number],
} as const;

// Spring config (low bounciness as per brand)
export const springConfig = {
  default: {
    damping: 20,
    mass: 1,
    stiffness: 200,
  },
  snappy: {
    damping: 25,
    mass: 0.8,
    stiffness: 300,
  },
} as const;

// ============================================
// SCENE TIMING (12s video @ 30fps = 360 frames)
// ============================================
export const scenes = {
  // Scene 1: POV Hook (0.0-1.2s)
  povHook: { start: 0, end: 36 },
  // Scene 2: Rapid Cuts (1.2-3.2s)
  rapidCuts: { start: 36, end: 96 },
  // Scene 3: The Problem (3.2-4.2s)
  theProblem: { start: 96, end: 126 },
  // Scene 4: InterVet (4.2-6.8s)
  intervet: { start: 126, end: 204 },
  // Scene 5: InterFix (6.8-9.2s)
  interfix: { start: 204, end: 276 },
  // Scene 6: InterviewX (9.2-11.0s)
  interviewx: { start: 276, end: 330 },
  // Scene 7: Payoff + Loop Reset (11.0-12.0s)
  payoff: { start: 330, end: 360 },
} as const;
