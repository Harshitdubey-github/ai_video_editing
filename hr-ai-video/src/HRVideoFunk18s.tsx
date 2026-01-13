// HR AI Video FUNK Edition - 18s Extended Version
// "HR Time Leak → Plugged by AI" with internet-native phrasing
// Extended timing: 18s = 540 frames @ 30fps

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
} from './animFunk';
import { BeatSyncAudio } from './BeatSyncAudio';
import { LeakMeter } from './components';

// ============================================
// 18s SCENE TIMING (540 frames @ 30fps)
// ============================================
const scenes18s = {
    // 0.0–2.0s: Hook (deadpan brand + twist)
    hook: { start: 0, end: 60 },
    // 2.0–5.0s: Pain (fast cuts, relatable) - more breathing room
    pain: { start: 60, end: 150 },
    // 5.0–10.0s: Product (clean reveal + detailed 3-beat action per product)
    product: { start: 150, end: 300 },
    // 10.0–14.0s: Outcome (human benefit + proof)
    outcome: { start: 300, end: 420 },
    // 14.0–18.0s: CTA + loop reset
    ctaReset: { start: 420, end: 540 },
};

// ============================================
// MAIN FUNK COMPOSITION (18s = 540 frames)
// ============================================
export const HRVideoFunk18s: React.FC = () => {
    const frame = useCurrentFrame();

    const isAfterPhase = frame >= scenes18s.product.start;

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

            {/* Leak Meter */}
            <LeakMeter
                phase={isAfterPhase ? 'saved' : 'draining'}
                startFrame={isAfterPhase ? scenes18s.product.start : 0}
                drainDuration={scenes18s.pain.end}
            />

            {/* Background Audio */}
            <BeatSyncAudio showPulse={false} />

            {/* Scene 1: Funk Hook (0-60 frames / 0-2.0s) */}
            <Sequence from={scenes18s.hook.start} durationInFrames={scenes18s.hook.end - scenes18s.hook.start}>
                <Scene1_FunkHook18s />
            </Sequence>

            {/* Scene 2: Pain (60-150 frames / 2.0-5.0s) */}
            <Sequence from={scenes18s.pain.start} durationInFrames={scenes18s.pain.end - scenes18s.pain.start}>
                <Scene2_Pain18s />
            </Sequence>

            {/* Scene 3: Product (150-300 frames / 5.0-10.0s) */}
            <Sequence from={scenes18s.product.start} durationInFrames={scenes18s.product.end - scenes18s.product.start}>
                <Scene3_Product18s />
            </Sequence>

            {/* Scene 4: Outcome (300-420 frames / 10.0-14.0s) */}
            <Sequence from={scenes18s.outcome.start} durationInFrames={scenes18s.outcome.end - scenes18s.outcome.start}>
                <Scene4_Outcome18s />
            </Sequence>

            {/* Scene 5: CTA + Reset (420-540 frames / 14.0-18.0s) */}
            <Sequence from={scenes18s.ctaReset.start} durationInFrames={scenes18s.ctaReset.end - scenes18s.ctaReset.start}>
                <Scene5_CTAReset18s />
            </Sequence>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 1: Funk Hook (0-2.0s) - Extended intro
// ============================================
const Scene1_FunkHook18s: React.FC = () => {
    const frame = useCurrentFrame();

    const brandAnim = snapInFast(frame, 0, 8, 20, 'up');
    const hookAnim = snapInFast(frame, 15, 8, 30, 'up');
    const hold = deadpanHold(frame, 35, 6); // Longer deadpan hold

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            <div
                style={{
                    opacity: brandAnim.opacity,
                    transform: brandAnim.transform,
                    marginBottom: 32,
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
                        marginTop: 16,
                    }}
                >
                    BUT MAKE IT FAST.
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 2: Pain (2.0-5.0s) - More detailed pain beats
// ============================================
const Scene2_Pain18s: React.FC = () => {
    const frame = useCurrentFrame();

    // 3 pain beats with more time: 30 frames each
    const cut1End = 30;
    const cut2End = 60;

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
            {isCut1 && <PainBeat1_18s frame={frame} />}
            {isCut2 && <PainBeat2_18s frame={frame - cut1End} />}
            {isCut3 && <PainBeat3_18s frame={frame - cut2End} />}
        </AbsoluteFill>
    );
};

const PainBeat1_18s: React.FC<{ frame: number }> = ({ frame }) => {
    const anim = snapInFast(frame, 0, 6, 36, 'up');
    const counter = counterTickFast(frame, 0, 20, 0, 1842);

    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0 + 20,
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
                    marginTop: 16,
                }}
            >
                RESUMES. ONE ROLE.
            </div>
        </div>
    );
};

const PainBeat2_18s: React.FC<{ frame: number }> = ({ frame }) => {
    const anim = snapInFast(frame, 0, 6, 36, 'left');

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
                CALENDAR
                <br />
                PING-PONG.
            </div>
            <div
                style={{
                    fontFamily: fonts.body,
                    fontSize: fontSize.MICRO,
                    color: colors.charcoal,
                    opacity: anim.opacity * 0.6,
                    marginTop: 16,
                }}
            >
                "Can we reschedule?"
            </div>
        </div>
    );
};

const PainBeat3_18s: React.FC<{ frame: number }> = ({ frame }) => {
    const anim = snapInFast(frame, 0, 6, 36, 'right');
    const hold = deadpanHold(frame, 12, 5);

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
// SCENE 3: Product (5.0-10.0s) - Full product showcase
// ============================================
const Scene3_Product18s: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            <ProductChain18s frame={frame} />
        </AbsoluteFill>
    );
};

const ProductChain18s: React.FC<{ frame: number }> = ({ frame }) => {
    const products = [
        { name: 'INTERVET', action: 'FILTER', micro: 'Qualified only', delay: 0 },
        { name: 'INTERFIX', action: 'SCHEDULE', micro: 'No back & forth', delay: 45 },
        { name: 'INTERVIEWX', action: 'SCREEN', micro: 'Consistent signals', delay: 90 },
    ];

    const headerAnim = snapInFast(frame, 0, 8, 20, 'up');

    return (
        <div>
            <div
                style={{
                    fontFamily: fonts.body,
                    fontSize: fontSize.MICRO,
                    color: colors.charcoal,
                    opacity: headerAnim.opacity * 0.6,
                    marginBottom: 32,
                    textTransform: 'uppercase',
                    transform: headerAnim.transform,
                }}
            >
                HIRING SPEEDRUN.
            </div>

            {products.map((product, i) => {
                const pillAnim = snapInFast(frame, product.delay + 10, 8, 24, 'up');
                const actionAnim = snapInFast(frame, product.delay + 20, 6, 16, 'left');
                const microAnim = snapInFast(frame, product.delay + 28, 6, 12, 'up');

                return (
                    <div
                        key={i}
                        style={{
                            marginBottom: 40,
                        }}
                    >
                        <div
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 24,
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
                                    padding: '16px 40px',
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
                        <div
                            style={{
                                fontFamily: fonts.body,
                                fontSize: fontSize.MICRO,
                                color: colors.charcoal,
                                opacity: microAnim.opacity * 0.6,
                                marginTop: 8,
                                marginLeft: 8,
                                transform: microAnim.transform,
                            }}
                        >
                            {product.micro}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};

// ============================================
// SCENE 4: Outcome (10.0-14.0s) - Extended payoff
// ============================================
const Scene4_Outcome18s: React.FC = () => {
    const frame = useCurrentFrame();

    const headerAnim = snapInFast(frame, 0, 8, 30, 'up');
    const oldTimeAnim = snapInFast(frame, 15, 8, 20, 'up');
    const newTimeAnim = snapInFast(frame, 30, 10, 30, 'up');
    const highlightAnim = highlightSwipeFunk(frame, 45, 12);
    const stampAnim = stampPopFunk(frame, 60, 8, -15);
    const proofAnim = snapInFast(frame, 80, 8, 16, 'up');

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'center',
            }}
        >
            <div style={{ textAlign: 'center' }}>
                {/* Header */}
                <div
                    style={{
                        fontFamily: fonts.body,
                        fontSize: fontSize.MICRO,
                        color: colors.charcoal,
                        opacity: headerAnim.opacity * 0.6,
                        marginBottom: 24,
                        textTransform: 'uppercase',
                        transform: headerAnim.transform,
                    }}
                >
                    THE RESULT:
                </div>

                {/* Old time - crossed out */}
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H1,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        textDecoration: 'line-through',
                        opacity: oldTimeAnim.opacity * 0.4,
                        transform: oldTimeAnim.transform,
                    }}
                >
                    60 MIN / CANDIDATE
                </div>

                {/* New time with highlight */}
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H0 + 40,
                        color: colors.teal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        marginTop: 24,
                        position: 'relative',
                        display: 'inline-block',
                        opacity: newTimeAnim.opacity,
                        transform: newTimeAnim.transform,
                    }}
                >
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

                {/* Funk stamp */}
                <div
                    style={{
                        marginTop: 40,
                        display: 'inline-block',
                        backgroundColor: colors.yellow,
                        color: colors.charcoal,
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H3,
                        padding: '16px 40px',
                        border: `4px solid ${colors.charcoal}`,
                        textTransform: 'uppercase',
                        opacity: stampAnim.opacity,
                        transform: stampAnim.transform,
                    }}
                >
                    BORING PART? GONE.
                </div>

                {/* Additional proof */}
                <div
                    style={{
                        fontFamily: fonts.body,
                        fontSize: fontSize.MICRO,
                        color: colors.charcoal,
                        opacity: proofAnim.opacity * 0.7,
                        marginTop: 24,
                        transform: proofAnim.transform,
                    }}
                >
                    Time saved: 80+ hours/month
                </div>
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 5: CTA + Loop Reset (14.0-18.0s) - Extended CTA
// ============================================
const Scene5_CTAReset18s: React.FC = () => {
    const frame = useCurrentFrame();
    const duration = scenes18s.ctaReset.end - scenes18s.ctaReset.start; // 120 frames

    const taglineAnim = snapInFast(frame, 0, 8, 20, 'up');
    const ctaAnim = snapInFast(frame, 20, 8, 20, 'up');
    const subAnim = snapInFast(frame, 40, 8, 16, 'up');

    // Loop reset starts at last 14 frames  
    const resetStart = duration - 14;
    const isResetting = frame >= resetStart;
    const resetAnim = isResetting ? loopResetFunk(frame, resetStart, 14) : null;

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
            <div style={{ textAlign: 'center' }}>
                {/* Tagline */}
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H0,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        marginBottom: 32,
                        opacity: taglineAnim.opacity,
                        transform: taglineAnim.transform,
                    }}
                >
                    LESS CHAOS.
                    <br />
                    MORE HIRES.
                </div>

                {/* CTA */}
                <div
                    style={{
                        display: 'inline-block',
                        backgroundColor: colors.teal,
                        color: colors.paper,
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H3,
                        padding: '20px 48px',
                        borderRadius: 999,
                        opacity: ctaAnim.opacity,
                        transform: ctaAnim.transform,
                    }}
                >
                    START FREE TRIAL →
                </div>

                {/* Subtext */}
                <div
                    style={{
                        fontFamily: fonts.body,
                        fontSize: fontSize.MICRO,
                        color: colors.charcoal,
                        opacity: subAnim.opacity * 0.6,
                        marginTop: 24,
                        transform: subAnim.transform,
                    }}
                >
                    Works with your ATS
                </div>
            </div>
        </AbsoluteFill>
    );
};

export default HRVideoFunk18s;
