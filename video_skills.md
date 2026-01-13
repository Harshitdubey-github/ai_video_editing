# Hoogway Motion Brand System (Remotion) — `agents.md`
**Purpose:** Instruct an LLM agent to generate **distinct, repeatable, brand-consistent** Hoogway.ai animated videos using **Remotion**.  
**Primary style:** **Option 3 — Kinetic Typography (Type-First + Data Punctuation)**  
**Default format:** **8s hero-loop**, silent-friendly, instantly recognizable.

---

## 0) Brand North Star
**Hoogway = Evidence over claims.**  
Every motion piece should communicate:
- **clarity** (Swiss editorial structure),
- **confidence** (bold type, crisp snaps),
- **verification** (stamps, highlights, counters),
- **focus** (qualified candidates only).

**Video should feel like:** a premium tech product trailer stripped to essentials — *type as the hero*.

---

## 1) Visual Identity Rules

### 1.1 Color Palette (Hard-Locked)
Use *only* these as primaries; don’t invent additional colors.

- **Paper Off-White:** `#F8F8F4` (background base)
- **Charcoal:** `#222222` (all primary text)
- **Deep Teal:** `#005F6B` (structure: pills, blocks, separators)
- **Accent Yellow:** `#FFD700` (emphasis only: underline, highlights, stamps, key chart bars)

**Color usage ratios (target):**
- Paper: **70–85%**
- Charcoal: **10–20%**
- Teal: **5–10%**
- Yellow: **1–5%** (must feel precious; only for “proof moments”)

**DON’Ts**
- No gradients.
- No neon.
- No extra accent colors.
- No full-screen yellow fills (yellow is a scalpel, not a background).

---

### 1.2 Typography (Hard-Locked)
**Type is the brand.**

**Headline font (condensed, bold):** pick **ONE** and use consistently.
- Preferred: `Bebas Neue` or `Saira Condensed` or `Oswald`
- Fallback: `Archivo Narrow` / system sans

**Body/UI font (clean sans):**
- Preferred: `Inter` or `IBM Plex Sans`
- Fallback: system-ui

**Case rules**
- Headlines: **ALL CAPS**
- Micro labels: Title Case or ALL CAPS (choose one; default ALL CAPS)
- Numbers: always tabular if possible (monospace feel for counters)

**Tracking**
- Headline: slightly tight (e.g., `letterSpacing: -0.02em` to `-0.04em`)
- Micro: neutral (`0` to `0.01em`)

**DON’Ts**
- No playful rounded fonts.
- No serif.
- No handwriting.

---

### 1.3 Layout & Grid (Swiss Editorial)
All scenes follow a strict grid and generous whitespace.

**Canvas defaults**
- 1920×1080 (16:9) OR 1440×810 for web; define both compositions if needed.
- Safe margins: **96px** (top/bottom/left/right)
- Baseline rhythm: **8px** increments only

**Grid system**
- 12-column grid
- Gutter: 24px
- Content max width: ~ 1600px within 1920 canvas

**Alignment**
- Default alignment: **left**
- Headlines: left aligned, stacked, modular
- CTA: bottom corners only

**DON’Ts**
- No centered-everything layouts.
- No crowded frames.
- No floating elements without alignment.

---

### 1.4 Shapes, Strokes, and Surfaces
**Shapes**
- Primary: rectangles, pills, underline strips, stamps
- Corner radius: **8px** (cards) / **999px** (pills)
- Border: 1–2px charcoal or teal, subtle

**Shadows**
- Minimal only. Prefer **soft paper shadow**:
  - y: 6–12px, blur: 18–28px, opacity: 0.06–0.10

**Texture**
- Subtle paper grain/noise overlay at **2–6% opacity**.
- Optional: micro jitter for print feel (very subtle; never “shaky”).

---

## 2) Motion Identity (The Hoogway Motion Grammar)

### 2.1 Timing & Rhythm
**Default:** 30fps, 8 seconds = **240 frames**.

**Rhythm principles**
- Fast clarity: snaps + masks
- One idea per beat
- Keep cadence: “arrive → confirm → move on”

**Beat budgeting (recommended)**
- 0.0–1.6s: Problem statement
- 1.6–3.6s: Proof punctuation + product reveal
- 3.6–6.6s: What it does + outcome
- 6.6–8.0s: CTA + loop reset

---

### 2.2 Easing (Hard-Locked)
Motion should be confident and editorial. Avoid bouncy playful motion.

**Use these easing defaults**
- Snap in/out: `cubic-bezier(0.2, 0.9, 0.2, 1.0)`
- Mask wipes: `cubic-bezier(0.3, 0.0, 0.2, 1.0)`
- Micro pulses: Remotion `spring` with **low bounciness** (bounciness ≤ 2)

**DON’Ts**
- No elastic/bounce
- No overshoot unless very subtle (≤ 2% scale)

---

### 2.3 Transition Primitives (Reusable)
Videos must be constructed from these primitives (do not invent random transitions):

1. **SNAP_IN**  
   - position shift: 16–40px  
   - opacity: 0→1  
   - duration: 8–14 frames

2. **MASK_REVEAL_LEFT**  
   - clipping rectangle expands L→R  
   - duration: 10–18 frames

3. **TRACKING_SNAP** (type emphasis)  
   - letterSpacing animates to final within 6–10 frames

4. **HIGHLIGHT_SWIPE_YELLOW**  
   - yellow strip wipes under a word  
   - duration: 8–12 frames  
   - MUST stop sharply (no fade-out)

5. **STAMP_POP**  
   - scale 0.96→1.00 + opacity 0→1  
   - 6–10 frames  
   - angle: 10–18 degrees

6. **LOOP_RESET_MASK_OUT**  
   - all elements clip out to left margin quickly  
   - duration: 10–16 frames  
   - hold “HOOGWAY.” 2 frames → hard cut to frame 0

---

### 2.4 Micro-Graphics (“Data Punctuation”)
Data elements are minimal, not dashboards.

**Allowed micro-graphics**
- Tiny bar sparkline (yellow bars)
- Node-dot pulse (teal dots, thin lines)
- Counter tick (12% → 88%)
- Checkbox tick
- Underline bracket

**Rules**
- No axes, no legends, no complex charts
- Always small and secondary
- Always aligned to grid
- Yellow only for the key “proof moment”

---

## 3) Brand Voice for On-Screen Copy
Copy must be **short, punchy, and evidence-coded**.

**Preferred words**
- EVIDENCE, VERIFIED, QUALIFIED, SIGNAL, SCREEN, FILTER, SHORTLIST, SCORE, CONSISTENT, FAST

**Avoid**
- “revolutionary”, “game-changing”, “next-gen”, “synergy”, “unparalleled”
- Long sentences
- Jokes or meme language

**Copy structure**
1. Problem (pain)
2. Proof (number / claim)
3. Product (module name)
4. Outcome (human benefit)
5. CTA (quiet)

---

## 4) Product Naming (Hard-Locked)
Always use exact product names:
- **InterVet** — Resume Screening
- **InterFix** — Candidate Communication
- **InterviewX** — AI-Powered Interviews

Integrations use “ATS”, “ATS Export”, “Works with your ATS”.

---

## 5) Video Types Supported (Templates)
The agent must generate videos as one of these templates:

### Template A — “Problem → Proof → Product → Outcome” (Default 8s)
- HOOGWAY anchor
- Problem headline
- Proof micro-graphic
- Product pill
- 3-beat benefit line
- Verified stamp
- CTA corners
- Loop reset

### Template B — “Product Feature Spotlight” (8–12s)
- Product name first
- 2 proof beats
- One outcome line
- CTA

### Template C — “Comparison Snap” (8–10s)
- Manual vs Hoogway
- Time blocks
- 0 min reveal
- Verified stamp

---

## 6) Remotion Implementation Standard

### 6.1 Project Structure (Expected)

### 6.2 Global Brand Constants (`brand.ts`)
Define constants the agent MUST reference:
- colors
- radii
- shadow presets
- margins
- grid values
- noise opacity

**Example constants**
- `SAFE = 96`
- `GUTTER = 24`
- `RADIUS_CARD = 8`
- `RADIUS_PILL = 999`
- `NOISE_OPACITY = 0.04`

### 6.3 Typography Helpers (`typography.ts`)
Provide:
- `H0`, `H1`, `H2`, `MICRO`, `CTA`
- unified lineHeight rules
- letterSpacing presets

### 6.4 Animation Utilities (`anim.ts`)
Must include:
- `snapIn(frame, start, duration, dist)`
- `maskReveal(frame, start, duration)`
- `highlightSwipe(frame, start, duration)`
- `counterTick(frame, start, duration, from, to)`
- `stampPop(frame, start, duration)`
- `loopReset(frame, start, duration)`

**Spring config rules**
- bounciness: ≤ 2
- damping: higher than default
- no wobbly motion

---

## 7) Agent Workflow (Step-by-Step)
When asked to create a new video, the agent must do this:

### Step 1 — Choose ONE focus
Pick exactly one:
- a product module (InterVet/InterFix/InterviewX),
- a proof point (e.g., “80 hrs saved/month”),
- a feature (ATS Export).

### Step 2 — Write a 6-line script maximum
- 1 line brand anchor
- 1–2 lines problem
- 1 line proof
- 1 line product
- 1 line outcome
- 1 line CTA

### Step 3 — Convert to a frame plan
At 30fps:
- list scene start frames and end frames
- map each primitive transition

### Step 4 — Implement Remotion composition
- Use existing primitives
- Keep text within safe margins
- Ensure loop reset is clean

### Step 5 — Run quality checklist (mandatory)
- Color usage ratio respected
- Yellow used only for emphasis
- Type is left-aligned, large, readable
- No random motion styles
- 8s loop is seamless (no visible jump)
- Works without audio

---

## 8) Quality Checklist (Hard Gate)
A video is **NOT acceptable** unless all are true:

- [ ] Background is paper off-white with subtle grain
- [ ] Only allowed palette colors are used
- [ ] Headlines are condensed, bold, ALL CAPS
- [ ] Layout respects safe margins and grid
- [ ] Transitions are only from the approved primitives
- [ ] Proof punctuation exists (counter/sparkline/stamp) but remains minimal
- [ ] CTA is subtle and corner-aligned
- [ ] Final 0.6s includes loop reset mask-out + hard cut
- [ ] No actual UI screenshots; only abstracted UI placeholders
- [ ] No gradients / 3D / excessive icons

---

## 9) Default 8s Composition Spec (Canonical)
**Composition name:** `Hoogway_Kinetic_8s`  
**Duration:** 240 frames @ 30fps  
**Resolution:** 1920×1080  
**Scenes (canonical order):**
1) HOOGWAY anchor  
2) Problem headline  
3) Proof tick + sparkline  
4) Product pill  
5) 3-beat benefit line  
6) Outcome + VERIFIED stamp  
7) CTA  
8) Loop reset

---

## 10) Brand-Safe Abstract UI Rules (Anti-Copy)
When referencing UI:
- Use blurred/abstract “cards” with placeholder bars, not real screenshots.
- No real layout from the website.
- Use generic “Dashboard” header + minimal chart blocks only.

---

## 11) Example Input Contract (What the agent expects)
Provide:
- `focus`: one of {InterVet, InterFix, InterviewX, ATS Export, Calculator, Integrations}
- `proof`: a single metric (optional)
- `cta`: {Start Free Trial, Book Demo}
- `tone`: {assertive, calm, urgent} (default: assertive)

---

## 12) Example Output Contract (What the agent must produce)
1) Short script (≤ 6 lines)
2) Frame plan (scene-by-scene)
3) Remotion code using:
   - `brand.ts` constants
   - primitive animation utils
   - reusable components
4) Notes on where to swap copy for variants

---

## 13) Rendering Guidelines
- Output: mp4 (H.264) for web hero; optionally webm for transparency if needed.
- Keep motion readable on mobile (test at 375px width).
- Avoid flicker: no thin 1px lines moving fast; prefer 2px if animated.

---

## 14) What Makes It “Hoogway” (Non-Negotiables)
If only three things survive, they must be:
1) **Huge condensed kinetic type**
2) **Teal structure + Yellow proof punctuation**
3) **Swiss grid + paper off-white restraint**

---

**End of file.**
