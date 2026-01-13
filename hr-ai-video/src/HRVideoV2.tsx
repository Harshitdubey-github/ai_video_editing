// HR AI Video v2 - Production-Ready Composition
// Following video_skills_v2.md specifications
// Focus: InterVet module (Resume Screening)

import React from 'react';
import {
    useCurrentFrame,
    AbsoluteFill,
    Img,
    staticFile,
    Sequence,
    interpolate
} from 'remotion';
import { colors, fonts, fontSize, layout, radii, easing, springConfig } from './brand';
import { BeatSyncAudio } from './BeatSyncAudio';

// ============================================
// V2 SCENE TIMING DSL (12s @ 30fps = 360 frames)
// ============================================
const scenes = {
    hook: { start: 0, end: 36 },           // 0-1.2s
    pain: { start: 36, end: 96 },          // 1.2-3.2s
    problem: { start: 96, end: 126 },      // 3.2-4.2s
    solution: { start: 126, end: 246 },    // 4.2-8.2s
    proof: { start: 246, end: 300 },       // 8.2-10.0s
    payoff: { start: 300, end: 330 },      // 10.0-11.0s
    ctaReset: { start: 330, end: 360 },    // 11.0-12.0s
} as const;

// ============================================
// V2 ANIMATION PRIMITIVES
// ============================================
const bezierEase = (t: number, bezier: readonly [number, number, number, number]) => {
    // Simplified cubic bezier approximation
    const [, y1, , y2] = bezier;
    return t * t * (3 * y1 - 2 * t * (y1 - y2 + t * (y1 - 2 * y2 + t)));
};

const snapIn = (
    frame: number,
    start: number,
    duration: number = 12,
    distance: number = 30,
    direction: 'up' | 'down' | 'left' | 'right' = 'up'
) => {
    const progress = Math.min(1, Math.max(0, (frame - start) / duration));
    const eased = bezierEase(progress, easing.snapIn);

    const offsets = {
        up: { x: 0, y: distance * (1 - eased) },
        down: { x: 0, y: -distance * (1 - eased) },
        left: { x: distance * (1 - eased), y: 0 },
        right: { x: -distance * (1 - eased), y: 0 },
    };

    return {
        opacity: eased,
        transform: `translate(${offsets[direction].x}px, ${offsets[direction].y}px)`,
    };
};

const maskReveal = (
    frame: number,
    start: number,
    duration: number = 14
) => {
    const progress = Math.min(1, Math.max(0, (frame - start) / duration));
    const eased = bezierEase(progress, easing.maskWipe);
    return { clipPath: `inset(0 ${100 - eased * 100}% 0 0)` };
};

const highlightSwipe = (frame: number, start: number, duration: number = 12) => {
    const progress = Math.min(1, Math.max(0, (frame - start) / duration));
    return { width: `${progress * 100}%` };
};

const stampPop = (frame: number, start: number, duration: number = 8, angle: number = -12) => {
    const progress = Math.min(1, Math.max(0, (frame - start) / duration));
    const eased = bezierEase(progress, easing.snapIn);
    return {
        opacity: eased,
        transform: `scale(${0.95 + 0.05 * eased}) rotate(${angle}deg)`,
    };
};

const counterTick = (frame: number, start: number, duration: number, from: number, to: number) => {
    const progress = Math.min(1, Math.max(0, (frame - start) / duration));
    const value = Math.round(from + (to - from) * progress);
    return { value, display: value.toLocaleString() };
};

const loopReset = (frame: number, start: number, duration: number = 12) => {
    const progress = Math.min(1, Math.max(0, (frame - start) / duration));
    return {
        clipPath: `inset(0 0 0 ${progress * 100}%)`,
        opacity: 1 - progress,
    };
};

// ============================================
// V2 COMPONENT LIBRARY
// ============================================

// TealPill - Product name display
interface TealPillProps {
    text: string;
    startFrame: number;
    size?: 'default' | 'large';
}

const TealPill: React.FC<TealPillProps> = ({ text, startFrame, size = 'default' }) => {
    const frame = useCurrentFrame();
    const anim = snapIn(frame, startFrame, 10, 24, 'up');

    return (
        <div
            style={{
                display: 'inline-block',
                backgroundColor: colors.teal,
                color: colors.paper,
                fontFamily: fonts.headline,
                fontSize: size === 'large' ? fontSize.H1 : fontSize.H2,
                padding: size === 'large' ? '20px 56px' : '16px 48px',
                borderRadius: radii.pill,
                textTransform: 'uppercase',
                letterSpacing: '-0.02em',
                ...anim,
            }}
        >
            {text}
        </div>
    );
};

// Stamp - Verification badge
interface StampProps {
    text: string;
    color: 'yellow' | 'teal' | 'charcoal';
    startFrame: number;
    angle?: number;
}

const Stamp: React.FC<StampProps> = ({ text, color, startFrame, angle = -12 }) => {
    const frame = useCurrentFrame();
    const anim = stampPop(frame, startFrame, 8, angle);

    const bgColor = color === 'yellow' ? colors.yellow :
        color === 'teal' ? colors.teal : colors.charcoal;
    const txtColor = color === 'yellow' ? colors.charcoal : colors.paper;

    return (
        <div
            style={{
                display: 'inline-block',
                backgroundColor: bgColor,
                color: txtColor,
                fontFamily: fonts.headline,
                fontSize: fontSize.H3,
                padding: '12px 32px',
                border: `4px solid ${txtColor}`,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                ...anim,
            }}
        >
            {text}
        </div>
    );
};

// Counter - Animated numbers
interface CounterProps {
    from: number;
    to: number;
    startFrame: number;
    duration: number;
    prefix?: string;
    suffix?: string;
}

const Counter: React.FC<CounterProps> = ({ from, to, startFrame, duration, prefix = '', suffix = '' }) => {
    const frame = useCurrentFrame();
    const counter = counterTick(frame, startFrame, duration, from, to);

    return (
        <span
            style={{
                fontFamily: fonts.body,
                fontSize: fontSize.H0,
                fontWeight: 700,
                color: colors.charcoal,
                fontVariantNumeric: 'tabular-nums',
            }}
        >
            {prefix}{counter.display}{suffix}
        </span>
    );
};

// LeakMeter - Visual gimmick (v2 with improved styling)
interface LeakMeterProps {
    phase: 'draining' | 'saved';
    startFrame: number;
    drainDuration: number;
}

const LeakMeter: React.FC<LeakMeterProps> = ({ phase, startFrame, drainDuration }) => {
    const frame = useCurrentFrame();

    let fillPercent = 100;
    let label = 'HR TIME LEAK';
    let barColor = '#E53935';

    if (phase === 'draining') {
        const progress = Math.min(1, Math.max(0, (frame - startFrame) / drainDuration));
        fillPercent = 100 - (progress * 100);
    } else {
        const progress = Math.min(1, Math.max(0, (frame - startFrame) / 20));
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
                    }}
                />
            </div>
        </div>
    );
};

// BeatText - Feature list with arrows
interface BeatTextProps {
    items: string[];
    startFrame: number;
}

const BeatText: React.FC<BeatTextProps> = ({ items, startFrame }) => {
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
                flexWrap: 'wrap',
            }}
        >
            {items.map((item, i) => {
                const anim = snapIn(frame, startFrame + i * 8, 10, 20, 'left');
                return (
                    <React.Fragment key={i}>
                        <span style={anim}>{item}</span>
                        {i < items.length - 1 && (
                            <span style={{ color: colors.teal, fontSize: fontSize.H3, ...anim }}>→</span>
                        )}
                    </React.Fragment>
                );
            })}
        </div>
    );
};

// CTA - Call-to-action (v2 with pill option)
interface CTAProps {
    text: string;
    startFrame: number;
    style?: 'text' | 'pill';
}

const CTA: React.FC<CTAProps> = ({ text, startFrame, style = 'text' }) => {
    const frame = useCurrentFrame();
    const anim = snapIn(frame, startFrame, 10, 16, 'up');

    if (style === 'pill') {
        return (
            <div
                style={{
                    display: 'inline-block',
                    backgroundColor: colors.teal,
                    color: colors.paper,
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H3,
                    padding: '16px 40px',
                    borderRadius: radii.pill,
                    textTransform: 'uppercase',
                    ...anim,
                }}
            >
                {text} →
            </div>
        );
    }

    return (
        <div
            style={{
                fontFamily: fonts.body,
                fontSize: fontSize.CTA,
                fontWeight: 600,
                color: colors.teal,
                ...anim,
            }}
        >
            {text} →
        </div>
    );
};

// ============================================
// MAIN V2 COMPOSITION
// ============================================
export const HRVideoV2: React.FC = () => {
    const frame = useCurrentFrame();
    const isAfterPhase = frame >= scenes.solution.start;

    return (
        <AbsoluteFill style={{ backgroundColor: colors.paper, fontFamily: fonts.body }}>
            {/* Layer 1: Background texture */}
            <Img
                src={staticFile('assets/paper_texture.png')}
                style={{
                    position: 'absolute',
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    opacity: 0.3,
                }}
            />

            {/* Layer 2: Persistent UI */}
            <LeakMeter
                phase={isAfterPhase ? 'saved' : 'draining'}
                startFrame={isAfterPhase ? scenes.solution.start : 0}
                drainDuration={scenes.problem.end}
            />

            {/* Layer 3: Audio */}
            <BeatSyncAudio showPulse={false} />

            {/* Layer 4: Scenes via Sequence */}
            <Sequence from={scenes.hook.start} durationInFrames={scenes.hook.end - scenes.hook.start}>
                <SceneHook />
            </Sequence>

            <Sequence from={scenes.pain.start} durationInFrames={scenes.pain.end - scenes.pain.start}>
                <ScenePain />
            </Sequence>

            <Sequence from={scenes.problem.start} durationInFrames={scenes.problem.end - scenes.problem.start}>
                <SceneProblem />
            </Sequence>

            <Sequence from={scenes.solution.start} durationInFrames={scenes.solution.end - scenes.solution.start}>
                <SceneSolution />
            </Sequence>

            <Sequence from={scenes.proof.start} durationInFrames={scenes.proof.end - scenes.proof.start}>
                <SceneProof />
            </Sequence>

            <Sequence from={scenes.payoff.start} durationInFrames={scenes.payoff.end - scenes.payoff.start}>
                <ScenePayoff />
            </Sequence>

            <Sequence from={scenes.ctaReset.start} durationInFrames={scenes.ctaReset.end - scenes.ctaReset.start}>
                <SceneCTAReset />
            </Sequence>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE COMPONENTS
// ============================================

const SceneHook: React.FC = () => {
    const frame = useCurrentFrame();
    const headerAnim = snapIn(frame, 0, 10, 20, 'up');
    const mainAnim = snapIn(frame, 8, 12, 30, 'up');

    return (
        <AbsoluteFill style={{ padding: layout.SAFE, justifyContent: 'center', alignItems: 'flex-start' }}>
            <div style={headerAnim}>
                <span style={{ fontFamily: fonts.body, fontSize: fontSize.MICRO, color: colors.teal, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    POV:
                </span>
            </div>
            <div style={{ marginTop: 16, ...mainAnim }}>
                <div style={{ fontFamily: fonts.headline, fontSize: fontSize.H0, color: colors.charcoal, textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 0.95 }}>
                    YOU POSTED
                    <br />
                    A ROLE.
                </div>
            </div>
            <div style={{ ...snapIn(frame, 24, 8, 16, 'up'), marginTop: 32 }}>
                <span style={{ fontFamily: fonts.body, fontSize: fontSize.MICRO, color: colors.charcoal, opacity: 0.6, fontStyle: 'italic' }}>
                    24 hours later…
                </span>
            </div>
        </AbsoluteFill>
    );
};

const ScenePain: React.FC = () => {
    const frame = useCurrentFrame();
    const cut1 = frame < 20;
    const cut2 = frame >= 20 && frame < 40;
    const cut3 = frame >= 40;

    return (
        <AbsoluteFill style={{ padding: layout.SAFE, justifyContent: 'center', alignItems: 'center' }}>
            {cut1 && (
                <div style={{ textAlign: 'center', ...snapIn(frame, 0, 6, 40, 'up') }}>
                    <Counter from={0} to={1842} startFrame={0} duration={15} />
                    <div style={{ fontFamily: fonts.headline, fontSize: fontSize.H2, color: colors.charcoal, marginTop: 16 }}>RESUMES.</div>
                </div>
            )}
            {cut2 && (
                <div style={{ textAlign: 'center', ...snapIn(frame - 20, 0, 6, 40, 'left') }}>
                    <div style={{ fontFamily: fonts.headline, fontSize: fontSize.H0, color: colors.charcoal, textTransform: 'uppercase' }}>
                        CALENDAR
                        <br />
                        CHAOS.
                    </div>
                </div>
            )}
            {cut3 && (
                <div style={{ textAlign: 'center', ...snapIn(frame - 40, 0, 6, 40, 'right') }}>
                    <div style={{ fontFamily: fonts.headline, fontSize: fontSize.H0, color: colors.charcoal, textTransform: 'uppercase' }}>
                        BIAS
                        <br />
                        RISK.
                    </div>
                    <div style={{ marginTop: 24 }}>
                        <Stamp text="WARNING" color="charcoal" startFrame={8} angle={-8} />
                    </div>
                </div>
            )}
        </AbsoluteFill>
    );
};

const SceneProblem: React.FC = () => {
    const frame = useCurrentFrame();
    const textAnim = snapIn(frame, 0, 10, 24, 'up');
    const highlightAnim = highlightSwipe(frame, 12, 12);

    return (
        <AbsoluteFill style={{ padding: layout.SAFE, justifyContent: 'center', alignItems: 'flex-start' }}>
            <div style={{ fontFamily: fonts.body, fontSize: fontSize.MICRO, color: colors.charcoal, opacity: 0.6, textTransform: 'uppercase', marginBottom: 16 }}>
                THE PROBLEM:
            </div>
            <div style={{ ...textAnim, fontFamily: fonts.headline, fontSize: fontSize.H1, color: colors.charcoal, textTransform: 'uppercase', letterSpacing: '-0.02em', lineHeight: 1.1 }}>
                YOU SPEND THE{' '}
                <span style={{ position: 'relative', display: 'inline-block' }}>
                    <span style={{ position: 'absolute', bottom: '0.1em', left: 0, height: '0.3em', backgroundColor: colors.yellow, zIndex: -1, ...highlightAnim }} />
                    SAME TIME
                </span>
                <br />
                ON EVERYONE.
            </div>
        </AbsoluteFill>
    );
};

const SceneSolution: React.FC = () => {
    const frame = useCurrentFrame();

    const solutions = [
        { name: 'INTERVET', beats: ['FILTER', 'SHORTLIST', 'SCORE'], micro: 'Qualified only', delay: 0 },
        { name: 'INTERFIX', beats: ['CHAT', 'SCREEN', 'SCHEDULE'], micro: 'No back & forth', delay: 40 },
        { name: 'INTERVIEWX', beats: ['STRUCTURED', 'INTERVIEW'], micro: 'Consistent signals', delay: 80 },
    ];

    return (
        <AbsoluteFill style={{ padding: layout.SAFE, justifyContent: 'center', alignItems: 'flex-start' }}>
            {solutions.map((sol, i) => {
                const isVisible = frame >= sol.delay && frame < sol.delay + 40;
                if (!isVisible) return null;

                const localFrame = frame - sol.delay;
                const pillAnim = snapIn(localFrame, 0, 8, 24, 'up');
                const microAnim = snapIn(localFrame, 25, 8, 12, 'up');

                return (
                    <div key={i} style={{ width: '100%' }}>
                        <div style={pillAnim}>
                            <TealPill text={sol.name} startFrame={0} size="large" />
                        </div>
                        <div style={{ marginTop: 32 }}>
                            <BeatText items={sol.beats} startFrame={10} />
                        </div>
                        <div style={{ marginTop: 24, fontFamily: fonts.body, fontSize: fontSize.MICRO, color: colors.charcoal, opacity: 0.7, ...microAnim }}>
                            {sol.micro}
                        </div>
                    </div>
                );
            })}
        </AbsoluteFill>
    );
};

const SceneProof: React.FC = () => {
    const frame = useCurrentFrame();
    const counterAnim = snapIn(frame, 0, 10, 24, 'up');
    const labelAnim = snapIn(frame, 10, 8, 16, 'up');
    const stampAnim = frame >= 30;

    return (
        <AbsoluteFill style={{ padding: layout.SAFE, justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={counterAnim}>
                    <span style={{ fontFamily: fonts.headline, fontSize: fontSize.H0 + 40, color: colors.teal }}>80+</span>
                </div>
                <div style={{ ...labelAnim, fontFamily: fonts.headline, fontSize: fontSize.H2, color: colors.charcoal, marginTop: 8 }}>
                    HOURS SAVED / MONTH
                </div>
                {stampAnim && (
                    <div style={{ marginTop: 32 }}>
                        <Stamp text="VERIFIED" color="yellow" startFrame={30} angle={-15} />
                    </div>
                )}
            </div>
        </AbsoluteFill>
    );
};

const ScenePayoff: React.FC = () => {
    const frame = useCurrentFrame();
    const oldAnim = snapIn(frame, 0, 8, 20, 'up');
    const newAnim = snapIn(frame, 8, 10, 30, 'up');

    return (
        <AbsoluteFill style={{ padding: layout.SAFE, justifyContent: 'center', alignItems: 'center' }}>
            <div style={{ textAlign: 'center' }}>
                <div style={{ ...oldAnim, fontFamily: fonts.headline, fontSize: fontSize.H1, color: colors.charcoal, textDecoration: 'line-through', opacity: 0.4 }}>
                    60 MIN / CANDIDATE
                </div>
                <div style={{ ...newAnim, fontFamily: fonts.headline, fontSize: fontSize.H0 + 20, color: colors.teal, marginTop: 24 }}>
                    0 MIN
                </div>
            </div>
        </AbsoluteFill>
    );
};

const SceneCTAReset: React.FC = () => {
    const frame = useCurrentFrame();
    const duration = scenes.ctaReset.end - scenes.ctaReset.start;
    const resetStart = duration - 12;
    const isResetting = frame >= resetStart;
    const resetAnim = isResetting ? loopReset(frame, resetStart, 12) : {};

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'center',
                clipPath: isResetting ? resetAnim.clipPath : undefined,
                opacity: isResetting ? resetAnim.opacity : 1,
            }}
        >
            <div style={{ textAlign: 'center' }}>
                <div style={{ marginBottom: 32, ...snapIn(frame, 0, 8, 20, 'up') }}>
                    <span style={{ fontFamily: fonts.headline, fontSize: fontSize.H1, color: colors.charcoal }}>
                        HIRE SMARTER.
                    </span>
                </div>
                <CTA text="START FREE TRIAL" startFrame={10} style="pill" />
            </div>
        </AbsoluteFill>
    );
};

export default HRVideoV2;
