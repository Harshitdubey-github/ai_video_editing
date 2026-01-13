// HR AI Video FUNK Edition - Main Composition
// "HR Time Leak → Plugged by AI" with internet-native phrasing
// Following funk_video_skill.md - 8s loop, deadpan holds, punchy rhythm

import React from 'react';
import {
    useCurrentFrame,
    AbsoluteFill,
    Img,
    staticFile,
    Sequence
} from 'remotion';
import { colors, fonts, fontSize, layout } from './brand';
import {
    snapInFast,
    deadpanHold,
    highlightSwipeFunk,
    stampPopFunk,
    counterTickFast,
    loopResetFunk,
    funkScenes
} from './animFunk';
import { BeatSyncAudio } from './BeatSyncAudio';
import { TealPill, LeakMeter, CTA } from './components';

// ============================================
// MAIN FUNK COMPOSITION (8s = 240 frames)
// ============================================
export const HRVideoFunk: React.FC = () => {
    const frame = useCurrentFrame();

    // Determine leak meter phase based on frame
    const isAfterPhase = frame >= funkScenes.product.start;

    return (
        <AbsoluteFill
            style={{
                backgroundColor: colors.paper,
                fontFamily: fonts.body,
            }}
        >
            {/* Paper texture background */}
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

            {/* Leak Meter - Always visible */}
            <LeakMeter
                phase={isAfterPhase ? 'saved' : 'draining'}
                startFrame={isAfterPhase ? funkScenes.product.start : 0}
                drainDuration={funkScenes.pain.end}
            />

            {/* Background Audio */}
            <BeatSyncAudio showPulse={false} />

            {/* Scene 1: Funk Hook (0-36 frames / 0-1.2s) */}
            <Sequence from={funkScenes.hook.start} durationInFrames={funkScenes.hook.end - funkScenes.hook.start}>
                <Scene1_FunkHook />
            </Sequence>

            {/* Scene 2: Pain (36-96 frames / 1.2-3.2s) */}
            <Sequence from={funkScenes.pain.start} durationInFrames={funkScenes.pain.end - funkScenes.pain.start}>
                <Scene2_Pain />
            </Sequence>

            {/* Scene 3: Product (96-174 frames / 3.2-5.8s) */}
            <Sequence from={funkScenes.product.start} durationInFrames={funkScenes.product.end - funkScenes.product.start}>
                <Scene3_Product />
            </Sequence>

            {/* Scene 4: Outcome (174-216 frames / 5.8-7.2s) */}
            <Sequence from={funkScenes.outcome.start} durationInFrames={funkScenes.outcome.end - funkScenes.outcome.start}>
                <Scene4_Outcome />
            </Sequence>

            {/* Scene 5: CTA + Reset (216-240 frames / 7.2-8.0s) */}
            <Sequence from={funkScenes.ctaReset.start} durationInFrames={funkScenes.ctaReset.end - funkScenes.ctaReset.start}>
                <Scene5_CTAReset />
            </Sequence>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 1: Funk Hook (0.0-1.2s) - Deadpan brand + twist
// ============================================
const Scene1_FunkHook: React.FC = () => {
    const frame = useCurrentFrame();

    // Brand anchor snaps in
    const brandAnim = snapInFast(frame, 0, 6, 20, 'up');

    // Funk hook with deadpan hold
    const hookAnim = snapInFast(frame, 10, 6, 30, 'up');
    const hold = deadpanHold(frame, 20, 4); // 4-frame deadpan hold

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            {/* Brand anchor - deadpan */}
            <div
                style={{
                    opacity: brandAnim.opacity,
                    transform: brandAnim.transform,
                    marginBottom: 24,
                }}
            >
                <div
                    style={{
                        fontFamily: fonts.body,
                        fontSize: fontSize.MICRO,
                        color: colors.teal,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                    }}
                >
                    HOOGWAY.
                </div>
            </div>

            {/* Funk hook line */}
            <div
                style={{
                    opacity: hookAnim.opacity,
                    transform: `${hookAnim.transform} scale(${hold.scale})`,
                }}
            >
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H0,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        lineHeight: 1,
                    }}
                >
                    HIRING.
                </div>
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H1,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        lineHeight: 1.2,
                        marginTop: 8,
                    }}
                >
                    BUT MAKE IT FAST.
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 2: Pain (1.2-3.2s) - Fast cuts, relatable
// ============================================
const Scene2_Pain: React.FC = () => {
    const frame = useCurrentFrame();

    // 3 rapid pain beats, each ~20 frames
    const cut1End = 20;
    const cut2End = 40;

    const isCut1 = frame < cut1End;
    const isCut2 = frame >= cut1End && frame < cut2End;
    const isCut3 = frame >= cut2End;

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            {/* Cut 1: Resume chaos */}
            {isCut1 && <PainBeat1 frame={frame} />}

            {/* Cut 2: Calendar nightmare */}
            {isCut2 && <PainBeat2 frame={frame - cut1End} />}

            {/* Cut 3: The punchline */}
            {isCut3 && <PainBeat3 frame={frame - cut2End} />}
        </AbsoluteFill>
    );
};

const PainBeat1: React.FC<{ frame: number }> = ({ frame }) => {
    const anim = snapInFast(frame, 0, 5, 36, 'up');
    const counter = counterTickFast(frame, 0, 15, 0, 1842);

    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    opacity: anim.opacity,
                    transform: anim.transform,
                }}
            >
                {counter.displayValue}
            </div>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H2,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    opacity: anim.opacity,
                    marginTop: 8,
                }}
            >
                RESUMES.
            </div>
        </div>
    );
};

const PainBeat2: React.FC<{ frame: number }> = ({ frame }) => {
    const anim = snapInFast(frame, 0, 5, 36, 'left');

    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    opacity: anim.opacity,
                    transform: anim.transform,
                }}
            >
                NO MORE
                <br />
                PING-PONG.
            </div>
        </div>
    );
};

const PainBeat3: React.FC<{ frame: number }> = ({ frame }) => {
    const anim = snapInFast(frame, 0, 5, 36, 'right');
    const hold = deadpanHold(frame, 8, 4);

    return (
        <div
            style={{
                textAlign: 'center',
                transform: `scale(${hold.scale})`,
            }}
        >
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0 + 10,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    opacity: anim.opacity,
                    transform: anim.transform,
                }}
            >
                OKAY,
                <br />
                NOW WHAT?
            </div>
        </div>
    );
};

// ============================================
// SCENE 3: Product (3.2-5.8s) - Clean reveal + 3-beat action
// ============================================
const Scene3_Product: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            {/* Product chain: InterVet → InterFix → InterviewX */}
            <ProductChain frame={frame} />
        </AbsoluteFill>
    );
};

const ProductChain: React.FC<{ frame: number }> = ({ frame }) => {
    const products = [
        { name: 'INTERVET', action: 'FILTER', delay: 0 },
        { name: 'INTERFIX', action: 'SCHEDULE', delay: 25 },
        { name: 'INTERVIEWX', action: 'SCREEN', delay: 50 },
    ];

    return (
        <div>
            <div
                style={{
                    fontFamily: fonts.body,
                    fontSize: fontSize.MICRO,
                    color: colors.charcoal,
                    opacity: 0.6,
                    marginBottom: 24,
                    textTransform: 'uppercase',
                }}
            >
                SPEEDRUN.
            </div>

            {products.map((product, i) => {
                const pillAnim = snapInFast(frame, product.delay, 6, 24, 'up');
                const actionAnim = snapInFast(frame, product.delay + 8, 5, 16, 'left');

                return (
                    <div
                        key={i}
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 24,
                            marginBottom: 24,
                            opacity: pillAnim.opacity,
                            transform: pillAnim.transform,
                        }}
                    >
                        <div
                            style={{
                                backgroundColor: colors.teal,
                                color: colors.paper,
                                fontFamily: fonts.headline,
                                fontSize: fontSize.H3,
                                padding: '12px 32px',
                                borderRadius: 999,
                                textTransform: 'uppercase',
                            }}
                        >
                            {product.name}
                        </div>
                        <div
                            style={{
                                fontFamily: fonts.headline,
                                fontSize: fontSize.H2,
                                color: colors.charcoal,
                                opacity: actionAnim.opacity,
                                transform: actionAnim.transform,
                            }}
                        >
                            → {product.action}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// ============================================
// SCENE 4: Outcome (5.8-7.2s) - Human benefit
// ============================================
const Scene4_Outcome: React.FC = () => {
    const frame = useCurrentFrame();
    const textAnim = snapInFast(frame, 0, 8, 30, 'up');
    const stampAnim = stampPopFunk(frame, 20, 6, -15);
    const highlightAnim = highlightSwipeFunk(frame, 12, 10);

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <div style={{ textAlign: 'center' }}>
                {/* Time saved */}
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H1,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        textDecoration: 'line-through',
                        opacity: textAnim.opacity * 0.4,
                        transform: textAnim.transform,
                    }}
                >
                    60 MIN / CANDIDATE
                </div>

                {/* Outcome with highlight */}
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H0 + 30,
                        color: colors.teal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        marginTop: 16,
                        position: 'relative',
                        display: 'inline-block',
                    }}
                >
                    {/* Yellow highlight swipe */}
                    <span
                        style={{
                            position: 'absolute',
                            bottom: '0.1em',
                            left: 0,
                            height: '0.3em',
                            width: highlightAnim.width,
                            backgroundColor: colors.yellow,
                            zIndex: -1,
                        }}
                    />
                    0 MIN
                </div>

                {/* Verified stamp */}
                <div
                    style={{
                        marginTop: 32,
                        display: 'inline-block',
                        backgroundColor: colors.yellow,
                        color: colors.charcoal,
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H3,
                        padding: '12px 32px',
                        border: `4px solid ${colors.charcoal}`,
                        textTransform: 'uppercase',
                        opacity: stampAnim.opacity,
                        transform: stampAnim.transform,
                    }}
                >
                    BORING PART? GONE.
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 5: CTA + Loop Reset (7.2-8.0s)
// ============================================
const Scene5_CTAReset: React.FC = () => {
    const frame = useCurrentFrame();
    const duration = funkScenes.ctaReset.end - funkScenes.ctaReset.start;

    // CTA animation
    const ctaAnim = snapInFast(frame, 0, 6, 20, 'up');

    // Loop reset starts at last 10 frames  
    const resetStart = duration - 10;
    const isResetting = frame >= resetStart;
    const resetAnim = isResetting ? loopResetFunk(frame, resetStart, 10) : null;

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'center',
                clipPath: resetAnim?.clipPath,
                opacity: resetAnim?.opacity ?? 1,
            }}
        >
            {/* CTA */}
            <div
                style={{
                    textAlign: 'center',
                    opacity: ctaAnim.opacity,
                    transform: ctaAnim.transform,
                }}
            >
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H1,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        marginBottom: 24,
                    }}
                >
                    LESS CHAOS.
                </div>

                <div
                    style={{
                        fontFamily: fonts.body,
                        fontSize: fontSize.CTA,
                        fontWeight: 600,
                        color: colors.teal,
                    }}
                >
                    Start Free Trial →
                </div>
            </div>
        </AbsoluteFill>
    );
};

export default HRVideoFunk;
