// HR AI Video - Main Composition
// "HR Time Leak → Plugged by AI" - 12s micro-video for LinkedIn/Reels

import React from 'react';
import {
    useCurrentFrame,
    AbsoluteFill,
    Img,
    staticFile,
    Sequence
} from 'remotion';
import { colors, fonts, fontSize, layout, scenes } from './brand';
import { snapIn, maskReveal, fadeIn, fadeOut, loopReset } from './anim';
import {
    TealPill,
    Stamp,
    Counter,
    HighlightedHeadline,
    LeakMeter,
    MicroText,
    BeatText,
    CTA
} from './components';
import { BeatSyncAudio, getBeatScale } from './BeatSyncAudio';

// ============================================
// MAIN COMPOSITION
// ============================================
export const HRVideo: React.FC = () => {
    const frame = useCurrentFrame();

    // Determine leak meter phase based on frame
    const isAfterPhase = frame >= scenes.intervet.start;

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
                startFrame={isAfterPhase ? scenes.intervet.start : 0}
                drainDuration={scenes.theProblem.end}
            />

            {/* Background Audio with beat-synced volume */}
            <BeatSyncAudio showPulse={false} />

            {/* Scene 1: POV Hook (0-36 frames / 0-1.2s) */}
            <Sequence from={scenes.povHook.start} durationInFrames={scenes.povHook.end - scenes.povHook.start}>
                <Scene1_POVHook />
            </Sequence>

            {/* Scene 2: Rapid Cuts (36-96 frames / 1.2-3.2s) */}
            <Sequence from={scenes.rapidCuts.start} durationInFrames={scenes.rapidCuts.end - scenes.rapidCuts.start}>
                <Scene2_RapidCuts />
            </Sequence>

            {/* Scene 3: The Problem (96-126 frames / 3.2-4.2s) */}
            <Sequence from={scenes.theProblem.start} durationInFrames={scenes.theProblem.end - scenes.theProblem.start}>
                <Scene3_TheProblem />
            </Sequence>

            {/* Scene 4: InterVet (126-204 frames / 4.2-6.8s) */}
            <Sequence from={scenes.intervet.start} durationInFrames={scenes.intervet.end - scenes.intervet.start}>
                <Scene4_InterVet />
            </Sequence>

            {/* Scene 5: InterFix (204-276 frames / 6.8-9.2s) */}
            <Sequence from={scenes.interfix.start} durationInFrames={scenes.interfix.end - scenes.interfix.start}>
                <Scene5_InterFix />
            </Sequence>

            {/* Scene 6: InterviewX (276-330 frames / 9.2-11.0s) */}
            <Sequence from={scenes.interviewx.start} durationInFrames={scenes.interviewx.end - scenes.interviewx.start}>
                <Scene6_InterviewX />
            </Sequence>

            {/* Scene 7: Payoff + Loop Reset (330-360 frames / 11.0-12.0s) */}
            <Sequence from={scenes.payoff.start} durationInFrames={scenes.payoff.end - scenes.payoff.start}>
                <Scene7_Payoff />
            </Sequence>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 1: POV Hook (0.0-1.2s)
// ============================================
const Scene1_POVHook: React.FC = () => {
    const frame = useCurrentFrame();
    const textAnim = snapIn(frame, 0, 12, 30, 'up');
    const microAnim = snapIn(frame, 20, 10, 20, 'up');

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            <div style={{ opacity: textAnim.opacity, transform: textAnim.transform }}>
                <div
                    style={{
                        fontFamily: fonts.body,
                        fontSize: fontSize.MICRO,
                        color: colors.charcoal,
                        opacity: 0.6,
                        marginBottom: 16,
                        textTransform: 'uppercase',
                        letterSpacing: '0.1em',
                    }}
                >
                    POV:
                </div>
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
                    YOU POSTED
                    <br />
                    A ROLE.
                </div>
            </div>

            <div
                style={{
                    position: 'absolute',
                    bottom: layout.SAFE + 200,
                    left: layout.SAFE,
                    fontFamily: fonts.body,
                    fontSize: fontSize.MICRO,
                    color: colors.charcoal,
                    opacity: microAnim.opacity * 0.7,
                    transform: microAnim.transform,
                    fontStyle: 'italic',
                }}
            >
                24 hours later…
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 2: Rapid Cuts (1.2-3.2s)
// ============================================
const Scene2_RapidCuts: React.FC = () => {
    const frame = useCurrentFrame();

    // Three rapid cuts, each ~20 frames (0.67s)
    const cut1End = 20;
    const cut2End = 40;
    const cut3End = 60;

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
            {/* Cut 1: Resume Avalanche */}
            {isCut1 && (
                <RapidCut1_ResumeAvalanche frame={frame} />
            )}

            {/* Cut 2: Calendar Ping-Pong */}
            {isCut2 && (
                <RapidCut2_Calendar frame={frame - cut1End} />
            )}

            {/* Cut 3: Inconsistent Screens */}
            {isCut3 && (
                <RapidCut3_Bias frame={frame - cut2End} />
            )}
        </AbsoluteFill>
    );
};

const RapidCut1_ResumeAvalanche: React.FC<{ frame: number }> = ({ frame }) => {
    const textAnim = snapIn(frame, 0, 6, 40, 'up');

    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    opacity: textAnim.opacity,
                    transform: textAnim.transform,
                    marginBottom: 24,
                }}
            >
                RESUME
                <br />
                AVALANCHE.
            </div>
            <Counter from={0} to={1842} startFrame={0} duration={18} />
        </div>
    );
};

const RapidCut2_Calendar: React.FC<{ frame: number }> = ({ frame }) => {
    const textAnim = snapIn(frame, 0, 6, 40, 'left');

    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    opacity: textAnim.opacity,
                    transform: textAnim.transform,
                }}
            >
                CALENDAR
                <br />
                PING-PONG.
            </div>
            <Img
                src={staticFile('assets/calendar_chaos.png')}
                style={{
                    position: 'absolute',
                    bottom: 200,
                    right: 100,
                    width: 200,
                    height: 200,
                    opacity: 0.5,
                }}
            />
        </div>
    );
};

const RapidCut3_Bias: React.FC<{ frame: number }> = ({ frame }) => {
    const textAnim = snapIn(frame, 0, 6, 40, 'right');

    return (
        <div style={{ textAlign: 'center' }}>
            <div
                style={{
                    fontFamily: fonts.headline,
                    fontSize: fontSize.H0,
                    color: colors.charcoal,
                    textTransform: 'uppercase',
                    letterSpacing: '-0.02em',
                    opacity: textAnim.opacity,
                    transform: textAnim.transform,
                    marginBottom: 32,
                }}
            >
                INCONSISTENT
                <br />
                SCREENS.
            </div>
            <Stamp text="BIAS RISK" color="charcoal" startFrame={8} angle={-8} />
        </div>
    );
};

// ============================================
// SCENE 3: The Problem (3.2-4.2s)
// ============================================
const Scene3_TheProblem: React.FC = () => {
    const frame = useCurrentFrame();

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
                    fontFamily: fonts.body,
                    fontSize: fontSize.MICRO,
                    color: colors.charcoal,
                    opacity: 0.6,
                    marginBottom: 16,
                    textTransform: 'uppercase',
                }}
            >
                THE REAL PROBLEM:
            </div>
            <HighlightedHeadline
                text="YOU SPEND THE SAME TIME ON EVERYONE."
                highlightWords={['SAME', 'TIME']}
                startFrame={0}
                highlightDelay={15}
            />
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 4: InterVet (4.2-6.8s)
// ============================================
const Scene4_InterVet: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            <TealPill text="InterVet" startFrame={0} />

            <div style={{ marginTop: 48 }}>
                <BeatText items={['FILTER', 'SHORTLIST', 'SCORE']} startFrame={15} />
            </div>

            <div style={{ marginTop: 32 }}>
                <MicroText text="Qualified only" startFrame={40} />
            </div>

            {/* Node pulse visual */}
            <Img
                src={staticFile('assets/node_pulse.png')}
                style={{
                    position: 'absolute',
                    bottom: 200,
                    right: layout.SAFE,
                    width: 300,
                    opacity: fadeIn(frame, 30, 15).opacity * 0.6,
                }}
            />
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 5: InterFix (6.8-9.2s)
// ============================================
const Scene5_InterFix: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            <TealPill text="InterFix" startFrame={0} />

            <div style={{ marginTop: 48 }}>
                <BeatText items={['CHAT', 'SCREEN', 'SCHEDULE']} startFrame={15} />
            </div>

            <div style={{ marginTop: 32 }}>
                <MicroText text="No back & forth" startFrame={40} />
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 6: InterviewX (9.2-11.0s)
// ============================================
const Scene6_InterviewX: React.FC = () => {
    const frame = useCurrentFrame();

    return (
        <AbsoluteFill
            style={{
                padding: layout.SAFE,
                justifyContent: 'center',
                alignItems: 'flex-start',
            }}
        >
            <TealPill text="InterviewX" startFrame={0} />

            <div style={{ marginTop: 48 }}>
                <BeatText items={['STRUCTURED', 'INTERVIEW']} startFrame={15} />
            </div>

            <div style={{ marginTop: 32 }}>
                <MicroText text="Consistent signals" startFrame={35} />
            </div>
        </AbsoluteFill>
    );
};

// ============================================
// SCENE 7: Payoff + Loop Reset (11.0-12.0s)
// ============================================
const Scene7_Payoff: React.FC = () => {
    const frame = useCurrentFrame();
    const duration = scenes.payoff.end - scenes.payoff.start; // 30 frames

    // Loop reset starts at last 12 frames
    const resetStart = duration - 12;
    const isResetting = frame >= resetStart;
    const resetAnim = isResetting ? loopReset(frame, resetStart, 12) : null;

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
            {/* Time comparison */}
            <div
                style={{
                    textAlign: 'center',
                    marginBottom: 48,
                }}
            >
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H1,
                        color: colors.charcoal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        textDecoration: 'line-through',
                        opacity: 0.4,
                    }}
                >
                    60 MIN / CANDIDATE
                </div>
                <div
                    style={{
                        fontFamily: fonts.headline,
                        fontSize: fontSize.H0 + 20,
                        color: colors.teal,
                        textTransform: 'uppercase',
                        letterSpacing: '-0.02em',
                        marginTop: 16,
                    }}
                >
                    0 MIN
                </div>
            </div>

            {/* Verified stamp */}
            <Stamp text="VERIFIED" color="yellow" startFrame={8} angle={-12} />

            {/* CTA */}
            <div
                style={{
                    position: 'absolute',
                    bottom: layout.SAFE,
                    right: layout.SAFE,
                }}
            >
                <CTA text="Start Free Trial" startFrame={12} />
            </div>
        </AbsoluteFill>
    );
};

export default HRVideo;
