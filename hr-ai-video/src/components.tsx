// Reusable UI Components for Hoogway Brand Videos
import React from 'react';
import { useCurrentFrame, Img, staticFile } from 'remotion';
import { colors, fonts, fontSize, radii, layout } from './brand';
import { snapIn, maskReveal, stampPop, counterTick, highlightSwipe } from './anim';

// ============================================
// TEAL PILL - Product name display
// ============================================
interface TealPillProps {
    text: string;
    startFrame: number;
}

export const TealPill: React.FC<TealPillProps> = ({ text, startFrame }) => {
    const frame = useCurrentFrame();
    const anim = snapIn(frame, startFrame, 12, 30, 'up');

    return (
        <div
            style={{
                display: 'inline-block',
                backgroundColor: colors.teal,
                color: colors.paper,
                fontFamily: fonts.headline,
                fontSize: fontSize.H2,
                padding: '16px 48px',
                borderRadius: radii.pill,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                opacity: anim.opacity,
                transform: anim.transform,
            }}
        >
            {text}
        </div>
    );
};

// ============================================
// STAMP - VERIFIED, BIAS RISK, etc.
// ============================================
interface StampProps {
    text: string;
    color?: 'yellow' | 'teal' | 'charcoal';
    startFrame: number;
    angle?: number;
}

export const Stamp: React.FC<StampProps> = ({
    text,
    color = 'yellow',
    startFrame,
    angle = -12
}) => {
    const frame = useCurrentFrame();
    const anim = stampPop(frame, startFrame, 8, angle);

    const bgColor = color === 'yellow' ? colors.yellow :
        color === 'teal' ? colors.teal : colors.charcoal;
    const textColor = color === 'yellow' ? colors.charcoal : colors.paper;

    return (
        <div
            style={{
                display: 'inline-block',
                backgroundColor: bgColor,
                color: textColor,
                fontFamily: fonts.headline,
                fontSize: fontSize.H3,
                padding: '12px 32px',
                border: `4px solid ${textColor}`,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                opacity: anim.opacity,
                transform: anim.transform,
            }}
        >
            {text}
        </div>
    );
};

// ============================================
// ANIMATED COUNTER
// ============================================
interface CounterProps {
    from: number;
    to: number;
    startFrame: number;
    duration: number;
    prefix?: string;
    suffix?: string;
}

export const Counter: React.FC<CounterProps> = ({
    from,
    to,
    startFrame,
    duration,
    prefix = '',
    suffix = ''
}) => {
    const frame = useCurrentFrame();
    const anim = counterTick(frame, startFrame, duration, from, to);

    return (
        <span
            style={{
                fontFamily: fonts.body,
                fontSize: fontSize.H1,
                fontWeight: 700,
                color: colors.charcoal,
                fontVariantNumeric: 'tabular-nums',
            }}
        >
            {prefix}{anim.displayValue}{suffix}
        </span>
    );
};

// ============================================
// HEADLINE WITH YELLOW HIGHLIGHT
// ============================================
interface HighlightedHeadlineProps {
    text: string;
    highlightWords: string[];
    startFrame: number;
    highlightDelay?: number;
}

export const HighlightedHeadline: React.FC<HighlightedHeadlineProps> = ({
    text,
    highlightWords,
    startFrame,
    highlightDelay = 10
}) => {
    const frame = useCurrentFrame();

    const words = text.split(' ');

    return (
        <div
            style={{
                fontFamily: fonts.headline,
                fontSize: fontSize.H1,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                color: colors.charcoal,
                lineHeight: 1.1,
            }}
        >
            {words.map((word, i) => {
                const isHighlighted = highlightWords.includes(word.toUpperCase());
                const wordAnim = snapIn(frame, startFrame + i * 3, 8, 20, 'up');
                const highlightProgress = isHighlighted
                    ? highlightSwipe(frame, startFrame + highlightDelay + i * 3, 10)
                    : { width: '0%' };

                return (
                    <span
                        key={i}
                        style={{
                            display: 'inline-block',
                            position: 'relative',
                            marginRight: '0.3em',
                            opacity: wordAnim.opacity,
                            transform: wordAnim.transform,
                        }}
                    >
                        {isHighlighted && (
                            <span
                                style={{
                                    position: 'absolute',
                                    bottom: '0.1em',
                                    left: 0,
                                    height: '0.3em',
                                    width: highlightProgress.width,
                                    backgroundColor: colors.yellow,
                                    zIndex: -1,
                                }}
                            />
                        )}
                        {word}
                    </span>
                );
            })}
        </div>
    );
};

// ============================================
// LEAK METER - Visual gimmick
// ============================================
interface LeakMeterProps {
    phase: 'draining' | 'saved';
    startFrame: number;
    drainDuration: number;
}

export const LeakMeter: React.FC<LeakMeterProps> = ({
    phase,
    startFrame,
    drainDuration
}) => {
    const frame = useCurrentFrame();

    let fillPercent = 100;
    let label = 'HR TIME LEAK';
    let barColor = '#E53935'; // Red for leak

    if (phase === 'draining') {
        const progress = Math.min(1, Math.max(0, (frame - startFrame) / drainDuration));
        fillPercent = 100 - (progress * 100);
    } else {
        // Saved phase - refill and lock
        const refillStart = startFrame;
        const progress = Math.min(1, Math.max(0, (frame - refillStart) / 20));
        fillPercent = progress * 100;
        label = 'TIME SAVED';
        barColor = colors.teal;
    }

    return (
        <div
            style={{
                position: 'absolute',
                top: 80,
                right: 64,
                width: 180,
                textAlign: 'center',
            }}
        >
            <div
                style={{
                    fontFamily: fonts.body,
                    fontSize: 18,
                    fontWeight: 700,
                    color: colors.charcoal,
                    marginBottom: 8,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                }}
            >
                {label}
            </div>
            <div
                style={{
                    width: '100%',
                    height: 16,
                    backgroundColor: '#E0E0E0',
                    borderRadius: 8,
                    overflow: 'hidden',
                }}
            >
                <div
                    style={{
                        width: `${fillPercent}%`,
                        height: '100%',
                        backgroundColor: barColor,
                        borderRadius: 8,
                        transition: 'width 0.1s',
                    }}
                />
            </div>
        </div>
    );
};

// ============================================
// MICRO TEXT - Small supporting text
// ============================================
interface MicroTextProps {
    text: string;
    startFrame: number;
}

export const MicroText: React.FC<MicroTextProps> = ({ text, startFrame }) => {
    const frame = useCurrentFrame();
    const anim = maskReveal(frame, startFrame, 12, 'left');

    return (
        <div
            style={{
                fontFamily: fonts.body,
                fontSize: fontSize.MICRO,
                color: colors.charcoal,
                opacity: 0.7,
                clipPath: anim.clipPath,
            }}
        >
            {text}
        </div>
    );
};

// ============================================
// BEAT TEXT - Feature text with arrows
// ============================================
interface BeatTextProps {
    items: string[];
    startFrame: number;
}

export const BeatText: React.FC<BeatTextProps> = ({ items, startFrame }) => {
    const frame = useCurrentFrame();

    return (
        <div
            style={{
                fontFamily: fonts.headline,
                fontSize: fontSize.H2,
                color: colors.charcoal,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                display: 'flex',
                alignItems: 'center',
                gap: 20,
            }}
        >
            {items.map((item, i) => {
                const anim = snapIn(frame, startFrame + i * 8, 10, 20, 'left');
                return (
                    <React.Fragment key={i}>
                        <span style={{ opacity: anim.opacity, transform: anim.transform }}>
                            {item}
                        </span>
                        {i < items.length - 1 && (
                            <span style={{
                                color: colors.teal,
                                opacity: anim.opacity,
                                fontSize: fontSize.H3,
                            }}>
                                →
                            </span>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

// ============================================
// CTA BUTTON
// ============================================
interface CTAProps {
    text: string;
    startFrame: number;
}

export const CTA: React.FC<CTAProps> = ({ text, startFrame }) => {
    const frame = useCurrentFrame();
    const anim = snapIn(frame, startFrame, 10, 16, 'up');

    return (
        <div
            style={{
                fontFamily: fonts.body,
                fontSize: fontSize.CTA,
                fontWeight: 600,
                color: colors.teal,
                opacity: anim.opacity,
                transform: anim.transform,
            }}
        >
            {text} →
        </div>
    );
};
