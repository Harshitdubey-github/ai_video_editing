// Funk Animation Utilities - Faster snaps + deadpan holds
// Based on funk_video_skill.md

import { interpolate, spring } from 'remotion';
import { easing, springConfig } from './brand';

// ============================================
// FUNK TIMING - Shorter durations
// ============================================
const FUNK_SNAP_DURATION = 8;  // Faster than standard (was 10-14)
const FUNK_MASK_DURATION = 12; // Faster (was 14-18)

// Custom bezier interpolation
const bezierInterpolate = (
    frame: number,
    start: number,
    duration: number,
    bezier: [number, number, number, number]
) => {
    return interpolate(frame, [start, start + duration], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
        easing: (t) => {
            const [, y1, , y2] = bezier;
            return t * t * (3 * y1 - 2 * t * (y1 - y2 + t * (y1 - 2 * y2 + t)));
        },
    });
};

// ============================================
// SNAP_IN_FAST - Quicker, punchier
// ============================================
export const snapInFast = (
    frame: number,
    start: number,
    duration: number = FUNK_SNAP_DURATION,
    distance: number = 24,
    direction: 'up' | 'down' | 'left' | 'right' = 'up'
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.snapIn);

    const offsets = {
        up: { x: 0, y: distance },
        down: { x: 0, y: -distance },
        left: { x: distance, y: 0 },
        right: { x: -distance, y: 0 },
    };

    return {
        opacity: progress,
        transform: `translate(${offsets[direction].x * (1 - progress)}px, ${offsets[direction].y * (1 - progress)}px)`,
        x: offsets[direction].x * (1 - progress),
        y: offsets[direction].y * (1 - progress),
        progress,
    };
};

// ============================================
// DEADPAN_HOLD - Intentional stillness for comedic timing
// Duration: 2-6 frames, used at most once per video
// ============================================
export const deadpanHold = (
    frame: number,
    start: number,
    holdDuration: number = 4
) => {
    const isInHold = frame >= start && frame < start + holdDuration;
    const holdProgress = isInHold ? (frame - start) / holdDuration : 0;

    return {
        isHolding: isInHold,
        progress: holdProgress,
        // Slight emphasis during hold
        scale: isInHold ? 1.01 : 1,
        opacity: 1,
    };
};

// ============================================
// MASK_REVEAL_FAST - Quicker reveal
// ============================================
export const maskRevealFast = (
    frame: number,
    start: number,
    duration: number = FUNK_MASK_DURATION,
    direction: 'left' | 'right' | 'up' | 'down' = 'left'
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.maskWipe);

    const clips = {
        left: `inset(0 ${100 - progress * 100}% 0 0)`,
        right: `inset(0 0 0 ${100 - progress * 100}%)`,
        up: `inset(${100 - progress * 100}% 0 0 0)`,
        down: `inset(0 0 ${100 - progress * 100}% 0)`,
    };

    return {
        clipPath: clips[direction],
        progress,
    };
};

// ============================================
// HIGHLIGHT_SWIPE_YELLOW - Hard stop, no fade
// ============================================
export const highlightSwipeFunk = (
    frame: number,
    start: number,
    duration: number = 10
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.maskWipe);

    return {
        width: `${progress * 100}%`,
        scaleX: progress,
        progress,
    };
};

// ============================================
// STAMP_POP_FUNK - Punchier with angle
// ============================================
export const stampPopFunk = (
    frame: number,
    start: number,
    duration: number = 6,  // Faster
    angle: number = -15
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.snapIn);
    const scale = 0.94 + 0.06 * progress;  // More dramatic scale

    return {
        opacity: progress,
        transform: `scale(${scale}) rotate(${angle}deg)`,
        scale,
        progress,
    };
};

// ============================================
// COUNTER_TICK_FAST - Snappier counter
// ============================================
export const counterTickFast = (
    frame: number,
    start: number,
    duration: number,
    from: number,
    to: number
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.snapIn);
    const value = Math.round(from + (to - from) * progress);

    return {
        value,
        displayValue: value.toLocaleString(),
        progress,
    };
};

// ============================================
// LOOP_RESET_FUNK - Quick clean exit
// ============================================
export const loopResetFunk = (
    frame: number,
    start: number,
    duration: number = 10  // Faster
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.maskWipe);

    return {
        clipPath: `inset(0 0 0 ${progress * 100}%)`,
        opacity: 1 - progress,
        progress,
    };
};

// ============================================
// FUNK SCENE TIMING (8s @ 30fps = 240 frames)
// ============================================
export const funkScenes = {
    // 0.0–1.2s: Hook (deadpan brand + twist)
    hook: { start: 0, end: 36 },
    // 1.2–3.2s: Pain (fast cuts, relatable)
    pain: { start: 36, end: 96 },
    // 3.2–5.8s: Product (clean reveal + 3-beat action)
    product: { start: 96, end: 174 },
    // 5.8–7.2s: Outcome (human benefit)
    outcome: { start: 174, end: 216 },
    // 7.2–8.0s: CTA + loop reset
    ctaReset: { start: 216, end: 240 },
} as const;

export default {
    snapInFast,
    deadpanHold,
    maskRevealFast,
    highlightSwipeFunk,
    stampPopFunk,
    counterTickFast,
    loopResetFunk,
    funkScenes,
};
