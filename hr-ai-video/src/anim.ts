// Hoogway Motion Brand System - Animation Utilities
// Reference: video_skills.md Sections 2.3 & 6.4

import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { easing, springConfig } from './brand';

// ============================================
// INTERPOLATION HELPERS
// ============================================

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
            // Simplified bezier approximation
            const [, y1, , y2] = bezier;
            return t * t * (3 * y1 - 2 * t * (y1 - y2 + t * (y1 - 2 * y2 + t)));
        },
    });
};

// ============================================
// TRANSITION PRIMITIVES (Section 2.3)
// ============================================

/**
 * SNAP_IN - Position shift with opacity
 * Duration: 8-14 frames
 * Distance: 16-40px
 */
export const snapIn = (
    frame: number,
    start: number,
    duration: number = 10,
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
    };
};

/**
 * MASK_REVEAL_LEFT - Clipping rectangle expands L→R
 * Duration: 10-18 frames
 */
export const maskReveal = (
    frame: number,
    start: number,
    duration: number = 14,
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

/**
 * TRACKING_SNAP - Letter spacing animation
 * Duration: 6-10 frames
 */
export const trackingSnap = (
    frame: number,
    start: number,
    duration: number = 8,
    from: string = '0.1em',
    to: string = '-0.02em'
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.snapIn);
    const fromValue = parseFloat(from);
    const toValue = parseFloat(to);
    const value = fromValue + (toValue - fromValue) * progress;

    return {
        letterSpacing: `${value}em`,
        progress,
    };
};

/**
 * HIGHLIGHT_SWIPE_YELLOW - Yellow strip wipes under word
 * Duration: 8-12 frames
 * MUST stop sharply (no fade-out)
 */
export const highlightSwipe = (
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

/**
 * STAMP_POP - Scale + opacity with slight rotation
 * Duration: 6-10 frames
 * Scale: 0.96 → 1.0
 * Angle: 10-18 degrees
 */
export const stampPop = (
    frame: number,
    start: number,
    duration: number = 8,
    angle: number = -12
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.snapIn);
    const scale = 0.96 + 0.04 * progress;

    return {
        opacity: progress,
        transform: `scale(${scale}) rotate(${angle}deg)`,
        scale,
        progress,
    };
};

/**
 * LOOP_RESET_MASK_OUT - Elements clip out to left margin
 * Duration: 10-16 frames
 */
export const loopReset = (
    frame: number,
    start: number,
    duration: number = 12
) => {
    const progress = bezierInterpolate(frame, start, duration, easing.maskWipe);

    return {
        clipPath: `inset(0 0 0 ${progress * 100}%)`,
        opacity: 1 - progress,
        progress,
    };
};

/**
 * COUNTER_TICK - Animated number counter
 * Duration: variable
 */
export const counterTick = (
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

/**
 * PULSE - Subtle scale pulse for emphasis
 * Uses spring for organic feel
 */
export const pulse = (
    frame: number,
    start: number,
    fps: number = 30
) => {
    const springValue = spring({
        frame: frame - start,
        fps,
        config: springConfig.snappy,
    });

    const scale = 1 + 0.05 * springValue;

    return {
        transform: `scale(${scale})`,
        scale,
    };
};

/**
 * FADE_IN - Simple opacity fade
 */
export const fadeIn = (
    frame: number,
    start: number,
    duration: number = 10
) => {
    const progress = interpolate(frame, [start, start + duration], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return { opacity: progress, progress };
};

/**
 * FADE_OUT - Simple opacity fade out
 */
export const fadeOut = (
    frame: number,
    start: number,
    duration: number = 10
) => {
    const progress = interpolate(frame, [start, start + duration], [1, 0], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
    });

    return { opacity: progress, progress };
};

// ============================================
// HOOKS
// ============================================

export const useSnapIn = (
    start: number,
    duration: number = 10,
    distance: number = 24,
    direction: 'up' | 'down' | 'left' | 'right' = 'up'
) => {
    const frame = useCurrentFrame();
    return snapIn(frame, start, duration, distance, direction);
};

export const useMaskReveal = (
    start: number,
    duration: number = 14,
    direction: 'left' | 'right' | 'up' | 'down' = 'left'
) => {
    const frame = useCurrentFrame();
    return maskReveal(frame, start, duration, direction);
};
