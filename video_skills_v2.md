# Hoogway Motion Brand System v2 (Production-Ready) — `agents.md`

**Purpose:** Instruct an LLM agent to generate **production-ready, multi-format, brand-consistent** Hoogway.ai animated videos using **Remotion**.

**Primary style:** **Kinetic Typography (Type-First + Data Punctuation)**  
**Formats supported:** 9:16 vertical (Reels/Shorts), 16:9 horizontal, 1:1 square  

---

## Critical Improvements from v1

Based on production implementation learnings:

1. **Multi-format support** - Added 9:16 vertical with adjusted safe margins and font sizes
2. **Audio integration** - Added Openverse audio sourcing and beat-sync specifications  
3. **Asset generation** - Defined AI image generation requirements and dimensions
4. **Component contracts** - Explicit prop interfaces for all reusable components
5. **Error handling** - Build-time validation and fallback patterns
6. **Scene timing DSL** - Clear frame-based scene definitions

---

## 0) Brand North Star (Unchanged)
**Hoogway = Evidence over claims.**

Every video must communicate:
- **clarity** (Swiss editorial structure)
- **confidence** (bold type, crisp snaps)
- **verification** (stamps, highlights, counters)
- **focus** (qualified candidates only)

**Video should feel like:** "premium newspaper ad" meets "motion data viz" — *type as the hero*.

---

## 1) Visual Identity Rules (Hard-Locked)

### 1.1 Color Palette (Hard-Locked)
**TypeScript constant required:**
```typescript
export const colors = {
  paper: '#F8F8F4',      // Background (70-85%)
  charcoal: '#222222',   // Primary text (10-20%)
  teal: '#005F6B',       // Structure: pills, blocks (5-10%)
  yellow: '#FFD700',     // Emphasis ONLY (1-5%)
} as const;
```

**Usage enforcement:**
- Paper: backgrounds only
- Charcoal: all body text
- Teal: pills, action indicators, CTA accent
- Yellow: proof moments, stamps, highlights (PRECIOUS - max 3 uses per video)

**HARD DON'Ts:**
- ❌ No gradients
- ❌ No additional colors (no red except LeakMeter drain state)
- ❌ No neon/glow effects
- ❌ No full-screen yellow

---

### 1.2 Typography (Hard-Locked)

**Font stack with fallbacks:**
```typescript
export const fonts = {
  headline: "'Bebas Neue', 'Saira Condensed', 'Oswald', sans-serif",
  body: "'Inter', 'IBM Plex Sans', system-ui, sans-serif",
} as const;
```

**Format-specific font sizes:**
```typescript
// 9:16 VERTICAL (1080x1920)
export const fontSizeVertical = {
  H0: 120,    // Hero (use sparingly)
  H1: 96,     // Primary headlines
  H2: 72,     // Secondary
  H3: 56,     // Tertiary/pills
  MICRO: 32,  // Labels
  CTA: 40,    // Call-to-action
} as const;

// 16:9 HORIZONTAL (1920x1080)
export const fontSizeHorizontal = {
  H0: 180,
  H1: 140,
  H2: 100,
  H3: 72,
  MICRO: 36,
  CTA: 48,
} as const;
```

**Case rules:**
- Headlines: **ALL CAPS** (always)
- Micro labels: **ALL CAPS**
- Body text: Sentence case (rare)

**Tracking:**
- Headline: `-0.02em` to `-0.04em`
- Body: `0` to `0.01em`
- Micro: `0.05em` (slight expansion)

---

### 1.3 Layout & Grid (Format-Specific)

**Format definitions:**
```typescript
export const formats = {
  vertical: {
    width: 1080,
    height: 1920,
    aspectRatio: '9:16',
    SAFE: 64,        // Reduced from 96 for vertical
    GUTTER: 24,
    platform: 'Reels, Shorts, TikTok',
  },
  horizontal: {
    width: 1920,
    height: 1080,
    aspectRatio: '16:9',
    SAFE: 96,
    GUTTER: 24,
    platform: 'LinkedIn Feed, Website Hero',
  },
  square: {
    width: 1080,
    height: 1080,
    aspectRatio: '1:1',
    SAFE: 72,
    GUTTER: 24,
    platform: 'Instagram Feed',
  },
} as const;
```

**Alignment rules:**
- Default: **left-aligned** (Swiss style)
- Headlines: left-stacked, never orphaned
- CTA: bottom corners only (left or right)
- Never center-align everything

---

### 1.4 Shapes, Strokes, Surfaces

```typescript
export const radii = {
  card: 8,
  pill: 999,
  button: 12,
} as const;

export const shadows = {
  paper: '0 6px 18px rgba(0, 0, 0, 0.08)',
  subtle: '0 4px 12px rgba(0, 0, 0, 0.06)',
} as const;

export const texture = {
  noiseOpacity: 0.04,  // Paper grain overlay
} as const;
```

---

## 2) Motion Identity (The Hoogway Motion Grammar)

### 2.1 Timing & Duration

**Supported durations:**
```typescript
export const durations = {
  microLoop: { seconds: 8, frames: 240 },
  standardLoop: { seconds: 12, frames: 360 },
  extendedLoop: { seconds: 18, frames: 540 },
  heroLoop: { seconds: 8, frames: 240 },
} as const;
```

**Frame rate:** Always **30fps** (non-negotiable)

---

### 2.2 Easing Functions (Hard-Locked)

```typescript
export const easing = {
  snapIn: [0.2, 0.9, 0.2, 1.0] as [number, number, number, number],
  maskWipe: [0.3, 0.0, 0.2, 1.0] as [number, number, number, number],
} as const;

export const springConfig = {
  default: { damping: 20, mass: 1, stiffness: 200 },
  snappy: { damping: 25, mass: 0.8, stiffness: 300 },
} as const;
```

**HARD DON'Ts:**
- ❌ No elastic/bouncy (bounciness > 2)
- ❌ No overshoot > 2%
- ❌ No wobble/jelly effects

---

### 2.3 Transition Primitives (Required Implementation)

Every video must use ONLY these primitives:

**1. SNAP_IN**
```typescript
interface SnapInParams {
  frame: number;
  start: number;
  duration: 10-14;            // frames
  distance: 20-40;            // pixels
  direction: 'up' | 'down' | 'left' | 'right';
}
// Returns: { opacity: 0→1, transform: translateY/X }
```

**2. MASK_REVEAL**
```typescript
interface MaskRevealParams {
  frame: number;
  start: number;
  duration: 14-18;
  direction: 'left' | 'right' | 'up' | 'down';
}
// Returns: { clipPath: inset(...) }
```

**3. HIGHLIGHT_SWIPE** (Yellow underline)
```typescript
interface HighlightSwipeParams {
  frame: number;
  start: number;
  duration: 10-14;
}
// Returns: { width: '0%' → '100%' }
```

**4. STAMP_POP** (Stamps/badges)
```typescript
interface StampPopParams {
  frame: number;
  start: number;
  duration: 6-10;
  angle: -18 to 18;  // degrees
}
// Returns: { opacity: 0→1, transform: scale(0.95→1) rotate(angle) }
```

**5. COUNTER_TICK** (Number animation)
```typescript
interface CounterTickParams {
  frame: number;
  start: number;
  duration: number;
  from: number;
  to: number;
}
// Returns: { value: number, displayValue: string }
```

**6. LOOP_RESET** (Seamless loop)
```typescript
interface LoopResetParams {
  frame: number;
  start: number;
  duration: 10-16;
}
// Returns: { clipPath: mask out, opacity: 1→0 }
```

---

### 2.4 Micro-Graphics (Data Punctuation)

**Allowed:**
- Counter tick (animated numbers)
- Spark bars (yellow, max 3)
- Checkbox tick
- Node-dot pulse (teal dots, thin lines)
- Progress bars

**Rules:**
- ❌ No axes, no legends
- ❌ No full dashboards
- Always secondary to type
- Yellow for proof moments only

---

## 3) Component Library (Required)

### 3.1 Core Components

**TealPill** - Product name display
```typescript
interface TealPillProps {
  text: string;
  startFrame: number;
  size?: 'default' | 'large';
}
```

**Stamp** - Verification badges
```typescript
interface StampProps {
  text: string;
  color: 'yellow' | 'teal' | 'charcoal';
  startFrame: number;
  angle?: number;  // -18 to 18
}
```

**Counter** - Animated numbers
```typescript
interface CounterProps {
  from: number;
  to: number;
  startFrame: number;
  duration: number;
  prefix?: string;
  suffix?: string;
}
```

**HighlightedHeadline** - Type with yellow underlines
```typescript
interface HighlightedHeadlineProps {
  text: string;
  highlightWords: string[];
  startFrame: number;
  highlightDelay?: number;
}
```

**LeakMeter** - Visual gimmick
```typescript
interface LeakMeterProps {
  phase: 'draining' | 'saved';
  startFrame: number;
  drainDuration: number;
}
```

**BeatText** - Feature list with arrows
```typescript
interface BeatTextProps {
  items: string[];  // e.g., ['FILTER', 'SHORTLIST', 'SCORE']
  startFrame: number;
}
```

**CTA** - Call-to-action
```typescript
interface CTAProps {
  text: string;
  startFrame: number;
  style?: 'text' | 'pill';
}
```

---

## 4) Audio Integration (NEW)

### 4.1 Audio Sourcing
**Required source:** Openverse API (CC0/CC-BY licensed)

```bash
curl -sG "https://api.openverse.org/v1/audio/" \
  --data-urlencode "q=upbeat electronic loop" \
  --data-urlencode "page_size=20"
```

**Selection criteria (score-based):**
- Duration 10-30s: +50 points
- Contains "loop": +30 points
- Upbeat/electronic tags: +20 points
- CC0 license: +20 points
- 44100+ sample rate: +10 points

### 4.2 Beat Sync Configuration
```typescript
interface BeatConfig {
  beats: number[];           // Frame numbers where beats land
  volumeEnvelope: Array<{
    frame: number;
    volume: number;          // 0.0 to 1.0
  }>;
  audioFile: string;
  duration: number;
}
```

**Volume envelope rules:**
- Duck to 30-50% during text-heavy scenes
- Ramp to 60% for payoff/outcome
- Fade to 20% for loop reset

### 4.3 BeatSyncAudio Component
```typescript
interface BeatSyncAudioProps {
  showPulse?: boolean;  // Visual beat indicator
}
```

---

## 5) Asset Generation (NEW)

### 5.1 AI Image Generation
**API:** Together AI with Flux Schnell model

**Required assets per video:**
| Asset | Dimensions | Purpose |
|-------|------------|---------|
| paper_texture | 1024x1792 | Background grain |
| resume_pile | 512x512 | Pain point visual |
| calendar_chaos | 512x512 | Pain point visual |
| checkmark_icon | 256x256 | Success indicator |
| node_pulse | 400x224 | Data viz element |

**Prompt structure:**
```
[Subject], minimalist flat illustration, soft paper texture, 
off-white (#F8F8F4) background, subtle teal (#005F6B) accents, 
clean vector style, no text, professional corporate aesthetic
```

### 5.2 Dimension Constraints (Flux Schnell)
- Width: 64-2048px (multiples of 16)
- Height: 64-1792px (multiples of 16)

---

## 6) Scene Architecture (NEW)

### 6.1 Scene Timing DSL
```typescript
export const scenes = {
  hook: { start: 0, end: 36 },
  pain: { start: 36, end: 96 },
  problem: { start: 96, end: 126 },
  solution1: { start: 126, end: 204 },
  solution2: { start: 204, end: 276 },
  solution3: { start: 276, end: 330 },
  payoff: { start: 330, end: 360 },
} as const;

type SceneConfig = {
  start: number;  // frames
  end: number;    // frames
};
```

### 6.2 Composition Structure
```tsx
export const MainVideo: React.FC = () => {
  const frame = useCurrentFrame();
  
  return (
    <AbsoluteFill style={{ backgroundColor: colors.paper }}>
      {/* Layer 1: Background texture */}
      <Img src={staticFile('assets/paper_texture.png')} />
      
      {/* Layer 2: Persistent UI (LeakMeter, etc.) */}
      <LeakMeter phase={...} />
      
      {/* Layer 3: Audio */}
      <BeatSyncAudio />
      
      {/* Layer 4: Scenes via Sequence */}
      <Sequence from={scenes.hook.start} durationInFrames={...}>
        <SceneHook />
      </Sequence>
      {/* ... more scenes */}
      
      {/* Layer 5: Loop reset mask */}
    </AbsoluteFill>
  );
};
```

---

## 7) Product Naming (Hard-Locked)

**Exact names (no variations):**
- **InterVet** — Resume Screening
- **InterFix** — Candidate Communication  
- **InterviewX** — AI-Powered Interviews

**Approved phrases:**
- "ATS Export"
- "Works with your ATS"
- "Qualified only"
- "Consistent signals"
- "No back & forth"

---

## 8) Copy System

### 8.1 Voice Guidelines
- Assertive, not aggressive
- Compact, not cryptic
- Data-backed, not salesy

### 8.2 Forbidden Copy
- ❌ "Revolutionary", "game-changing", "next-gen"
- ❌ "Synergy", "leverage", "paradigm"
- ❌ Questions as hooks ("Ever wonder...?")

### 8.3 Script Template
```
1. HOOK: [POV/situation statement] (1-2s)
2. PAIN: [Rapid cuts of problems] (2s)
3. PROBLEM: [Core insight with highlight] (1s)
4. SOLUTION: [Product modules with beat text] (3-4s)
5. PROOF: [Counter/stamp] (1s)
6. PAYOFF: [Before→After with verified stamp] (1s)
7. CTA: [Subtle corner CTA + loop reset] (1s)
```

---

## 9) Quality Checklist (MUST PASS)

**Visual:**
- [ ] Paper off-white background with grain texture
- [ ] Only 4 brand colors used
- [ ] Condensed bold ALL CAPS headlines
- [ ] Left-aligned, no full-width centering
- [ ] Safe margins respected

**Motion:**
- [ ] Only approved primitives used
- [ ] Easing matches brand specs
- [ ] No bounce/elastic effects
- [ ] Loop reset is seamless

**Audio:**
- [ ] CC0/CC-BY licensed audio
- [ ] Volume ducking during text
- [ ] Attribution saved in track_info.json

**Technical:**
- [ ] Renders without errors
- [ ] 30fps maintained
- [ ] File size reasonable (<5MB for 12s)

---

## 10) Rendering Guidelines

**Output formats:**
```bash
# Standard render
npx remotion render CompositionName out/video.mp4

# With custom codec
npx remotion render CompositionName out/video.mp4 --codec h264
```

**Quality settings:**
- Codec: H.264 (default)
- CRF: 18-23 (quality vs size)
- Test readability at mobile width (375px)

---

## 11) Project Structure (Required)

```
hr-ai-video/
├── src/
│   ├── brand.ts              # Colors, fonts, layout, timing
│   ├── anim.ts               # Animation primitives
│   ├── components.tsx        # Reusable UI components
│   ├── [VideoName].tsx       # Main composition
│   ├── BeatSyncAudio.tsx     # Audio with beat sync
│   ├── beatConfig.ts         # Auto-generated beat timing
│   └── Root.tsx              # Remotion entry point
├── public/
│   ├── assets/               # AI-generated images
│   └── audio/                # Background music + track_info.json
├── generate-assets.js        # Together AI script
├── search-audio.js           # Openverse API script
└── out/                      # Rendered videos
```

---

## 12) What Makes It "Hoogway" (Non-Negotiables)

If only three things survive:
1. **Huge condensed kinetic type**
2. **Teal structure + Yellow proof punctuation**
3. **Swiss grid + paper off-white restraint**

---

**End of file.**
