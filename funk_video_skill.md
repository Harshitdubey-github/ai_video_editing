# Hoogway Funk Motion System (Remotion) — `agents.md`
**Purpose:** Instruct an LLM agent to generate **distinct, repeatable, brand-consistent** Hoogway.ai animated videos using **Remotion**, but with a **funkier voice + punchier rhythm** while keeping the **same strict visual discipline** and **same 4-color palette**.

**Primary style:** **Funk Kinetic Typography** (Type-First + Data Punctuation + Internet-native phrasing)  
**Default format:** **8s loop**, silent-friendly, high recall, built for LinkedIn/Reels + hero loops.

---

## 0) Brand North Star
**Hoogway = Evidence over claims.**  
This Funk system adds **attitude**, not chaos.

Every video must communicate:
- **clarity** (Swiss editorial structure),
- **confidence** (bold type, crisp snaps),
- **verification** (stamps, highlights, counters),
- **focus** (qualified candidates only),
- **fun** (through phrasing + rhythm, not cartoons).

**Video should feel like:** “premium product trailer” + “internet timing” — *type as the hero*.

---

## 1) Visual Identity Rules (Hard-Locked)

### 1.1 Color Palette (Hard-Locked)
Use *only* these colors. Do not invent new colors.

- **Paper Off-White:** `#F8F8F4` (background base)
- **Charcoal:** `#222222` (primary text)
- **Deep Teal:** `#005F6B` (structure: pills, blocks, separators)
- **Accent Yellow:** `#FFD700` (emphasis only: underline, highlights, stamps, key chart bars)

**Color usage ratios (target):**
- Paper: **70–85%**
- Charcoal: **10–20%**
- Teal: **5–10%**
- Yellow: **1–5%** (yellow is precious; used only for “proof” or “punchline”)

**DON’Ts**
- No gradients.
- No neon.
- No additional accent colors.
- No full-screen yellow backgrounds.

---

### 1.2 Typography (Hard-Locked)
**Type is the brand. Funk comes from words + timing, not fonts.**

**Headline font (condensed, bold):** choose one and keep consistent.
- Preferred: `Bebas Neue` OR `Saira Condensed` OR `Oswald`
- Fallback: `Archivo Narrow` / `system-ui`

**Body/UI font (clean sans):**
- Preferred: `Inter` OR `IBM Plex Sans`
- Fallback: `system-ui`

**Case rules**
- Headlines: **ALL CAPS**
- Micro labels: **ALL CAPS** (default)
- Numbers: tabular feel if possible

**Tracking**
- Headline: `letterSpacing: -0.02em` to `-0.04em`
- Micro: `0` to `0.01em`

**DON’Ts**
- No rounded “playful” fonts.
- No serif.
- No handwriting.

---

### 1.3 Layout & Grid (Swiss Editorial)
**Funk voice, Swiss layout. Always.**

**Canvas defaults**
- 1920×1080 (16:9) OR 1440×810 for web
- Safe margins: **96px**
- Baseline rhythm: **8px increments**

**Grid system**
- 12-column grid
- Gutter: 24px
- Content max width: ~1600px inside 1920 canvas

**Alignment**
- Default: **left**
- Headlines: left-stacked
- CTA: bottom corners only

**DON’Ts**
- No centered-everything layouts.
- No clutter.
- No floating elements off-grid.

---

### 1.4 Shapes, Strokes, Surfaces
**Shapes**
- Rectangles, pills, underline strips, stamps only
- Radius: **8px** (cards) / **999px** (pills)
- Borders: 1–2px charcoal/teal

**Shadows**
- Minimal only:
  - y: 6–12px, blur: 18–28px, opacity: 0.06–0.10

**Texture**
- Paper grain/noise overlay: **2–6% opacity**
- Micro print jitter allowed (subtle; never shaky)

---

## 2) Funk Motion Identity (The Hoogway Funk Grammar)

### 2.1 Timing & Rhythm
Default: **30fps**, 8 seconds = **240 frames**.

**Funk principle:** add “internet timing”
- Slightly faster snaps
- Occasional deadpan holds
- Punch words land on clean beats

**Beat budgeting (recommended)**
- 0.0–1.2s: Hook (deadpan brand + twist)
- 1.2–3.2s: Pain (fast cuts, relatable)
- 3.2–5.8s: Product (clean reveal + 3-beat action)
- 5.8–7.2s: Outcome (human benefit)
- 7.2–8.0s: CTA + loop reset

---

### 2.2 Easing (Hard-Locked)
Still editorial, just tighter.

**Defaults**
- Snap in/out: `cubic-bezier(0.2, 0.9, 0.2, 1.0)`
- Mask wipes: `cubic-bezier(0.3, 0.0, 0.2, 1.0)`
- Micro pulses: Remotion `spring` with bounciness ≤ 2

**Funk adjustment**
- Prefer shorter durations: 8–10 frames for snaps; 10–14 for masks

**DON’Ts**
- No elastic/bounce.
- No overshoot >2%.
- No wobbly motion.

---

### 2.3 Transition Primitives (Reusable, No Exceptions)
All videos must be built from these primitives:

1. **SNAP_IN_FAST**
   - shift: 16–36px
   - opacity: 0→1
   - duration: 8–10 frames

2. **MASK_REVEAL_LEFT**
   - clip expands L→R
   - duration: 10–14 frames

3. **TRACKING_SNAP**
   - letterSpacing animates to final
   - duration: 6–10 frames

4. **HIGHLIGHT_SWIPE_YELLOW**
   - yellow strip wipes under a word
   - duration: 8–12 frames
   - hard stop (no fade out)

5. **STAMP_POP**
   - scale 0.96→1.00 + opacity 0→1
   - duration: 6–10 frames
   - angle: 10–18 degrees

6. **DEADPAN_HOLD**
   - intentional stillness for comedic timing
   - duration: 2–6 frames
   - used at most once per video

7. **LOOP_RESET_MASK_OUT**
   - elements clip out to left margin quickly
   - duration: 10–16 frames
   - hold “HOOGWAY.” 2 frames → hard cut to start

---

### 2.4 Micro-Graphics (“Data Punctuation”)
Keep minimal. Never become a dashboard.

**Allowed**
- Counter tick (e.g., 12% → 88%)
- Tiny spark bars (yellow)
- Checkbox tick
- Node-dot pulse (teal dots, thin lines)
- Underline brackets

**Rules**
- No axes, no legends
- Always secondary
- Always aligned to grid
- Yellow used only for proof moments

---

## 3) Funk Copy System (Voice + Rules)

### 3.1 Voice Pillars
Funk = **internet-native phrasing** + **deadpan confidence**.

**Must feel**
- sharp
- compact
- confident
- slightly cheeky (never silly)

### 3.2 Allowed Funk Phrases (Safe List)
Use sparingly, max 1–2 per video:
- “BUT MAKE IT FAST.”
- “OKAY, NOW WHAT?”
- “WHY.”
- “UNLOCKED.”
- “SPEEDRUN.”
- “LESS CHAOS.”
- “NO MORE PING-PONG.”
- “BORING PART? GONE.”

### 3.3 Avoid List
- No memes, slang overload, or cringe:
  - “LOL”, “bruh”, “sigma”, “rizz”
- No exaggeration clichés:
  - “revolutionary”, “game-changing”, “next-gen”
- No moralizing.
- No long sentences.

### 3.4 Copy Structure (Mandatory)
1) Hook (short twist)
2) Pain (relatable)
3) Proof (metric or statement)
4) Product (module name)
5) Outcome (human time)
6) CTA (quiet)

---

## 4) Product Naming (Hard-Locked)
Always exact names:
- **InterVet** — Resume Screening
- **InterFix** — Candidate Communication
- **InterviewX** — AI-Powered Interviews

Other locked phrases:
- “ATS Export”
- “Works with your ATS”
- “Qualified only”

---

## 5) Video Templates (Funk Variants)

### Template A — “Funk Hook → Pain → Product → Outcome” (Default 8s)
- HOOGWAY anchor (deadpan)
- Funk hook line
- 2–3 rapid pain beats
- Product pill reveal
- 3-beat action words
- Outcome + VERIFIED stamp
- CTA
- Loop reset

### Template B — “Speedrun” (8–12s)
- “HIRING SPEEDRUN”
- pain beats
- module chain: InterVet → InterFix → InterviewX (fast)
- outcome line
- CTA

### Template C — “Why This Exists” (8–10s)
- “YOU SPEND THE SAME TIME ON EVERYONE.”
- proof tick
- InterVet reveal
- “QUALIFIED ONLY.”
- CTA

---

## 6) Remotion Implementation Standard

### 6.1 Project Structure (Expected)
/src
/comps
HoogwayFunk8s.tsx
/components
BrandFrame.tsx
HeadlineStack.tsx
FunkHook.tsx
PillTag.tsx
HighlightSwipe.tsx
CounterTick.tsx
SparkBar.tsx
VerifiedStamp.tsx
CTAChips.tsx
DeadpanHold.tsx
LoopReset.tsx
/styles
brand.ts
typography.ts
/utils
anim.ts
grid.ts


### 6.2 Global Brand Constants (`brand.ts`)
Must define:
- `COLORS` (only the 4)
- `SAFE = 96`
- `GUTTER = 24`
- `RADIUS_CARD = 8`
- `RADIUS_PILL = 999`
- `NOISE_OPACITY = 0.04`

### 6.3 Typography Helpers (`typography.ts`)
Must provide:
- `H0`, `H1`, `H2`, `MICRO`, `CTA`
- consistent lineHeight + tracking presets

### 6.4 Animation Utilities (`anim.ts`)
Must include:
- `snapInFast(frame, start, duration, dist)`
- `maskReveal(frame, start, duration)`
- `trackingSnap(frame, start, duration)`
- `highlightSwipe(frame, start, duration)`
- `counterTick(frame, start, duration, from, to)`
- `stampPop(frame, start, duration)`
- `deadpanHold(frame, start, duration)`
- `loopReset(frame, start, duration)`

**Spring config rules**
- bounciness ≤ 2
- damping high
- no wobble

---

## 7) Agent Workflow (Step-by-Step)

### Step 1 — Choose ONE focus
Pick exactly one:
- a module (InterVet / InterFix / InterviewX)
- a proof point (“80 hrs saved/month”)
- a pain (“resume avalanche”, “calendar ping-pong”)
- an integration (“ATS Export”)

### Step 2 — Write a 6-line script max
- 1 line brand anchor
- 1 line funk hook
- 1–2 lines pain
- 1 line product
- 1 line outcome
- 1 line CTA

### Step 3 — Convert to frame plan (30fps)
Provide:
- start/end frames per beat
- which primitive is used for each beat
- where the **DEADPAN_HOLD** goes (optional, max once)

### Step 4 — Implement Remotion composition
- Use primitives only
- Respect grid + safe margins
- Ensure seamless loop reset

### Step 5 — Quality gate checklist (must pass)
- palette respected
- yellow used sparingly
- type left aligned + readable
- only allowed transitions
- proof punctuation present (small)
- loop reset is clean
- no UI copy/paste from real product screens
- no gradients/3D

---

## 8) Quality Checklist (Hard Gate)
Reject output unless all true:

- [ ] Paper off-white background + subtle grain
- [ ] Only 4 brand colors used
- [ ] Condensed bold ALL CAPS headlines
- [ ] Strict grid + 96px safe margins
- [ ] Transitions only from approved primitives
- [ ] Funk phrasing present but max 1–2 phrases
- [ ] Proof punctuation present but minimal
- [ ] CTA is subtle and corner-aligned
- [ ] Loop reset mask-out + hard cut is seamless
- [ ] No gradients / neon / 3D / heavy icons
- [ ] No real UI screenshots (abstract only)

---

## 9) Canonical 8s Funk Composition Spec
**Composition name:** `Hoogway_Funk_8s`  
**Duration:** 240 frames @ 30fps  
**Resolution:** 1920×1080  
**Canonical beats:**
1) HOOGWAY anchor
2) Funk hook
3) Pain beats (2–3)
4) Proof (optional counter)
5) Product pill
6) 3-beat action words
7) Outcome + VERIFIED stamp
8) CTA
9) Loop reset

---

## 10) Anti-Copy UI Rules
If any “UI” appears:
- Only abstract cards with placeholder bars
- No real page layout
- Use generic “DASHBOARD” label only
- Keep UI elements <15% of screen area

---

## 11) Example Input Contract
Provide:
- `focus`: {InterVet, InterFix, InterviewX, ATS Export, Calculator, Integrations, PainPoint}
- `proof`: optional single metric
- `cta`: {Start Free Trial, Book Demo}
- `funk_level`: {low, medium, high} (default: medium)

---

## 12) Output Contract (Must Produce)
1) Script (≤ 6 lines)
2) Frame plan (scene-by-scene)
3) Remotion code using:
   - `brand.ts`, `typography.ts`
   - `anim.ts` primitives
   - reusable components
4) Notes on swap-in copy variants

---

## 13) Rendering Guidelines
- Output: mp4 (H.264) for web
- Test readability at mobile width (375px)
- Avoid flicker: animated lines should be ≥2px
- Keep audio optional; video must work silent

---

## 14) What Makes It “Hoogway Funk” (Non-Negotiables)
If only three survive:
1) **Huge condensed kinetic type**
2) **Teal structure + Yellow “proof/punch” punctuation**
3) **Swiss grid restraint + occasional deadpan hold**

---

**End of file.**