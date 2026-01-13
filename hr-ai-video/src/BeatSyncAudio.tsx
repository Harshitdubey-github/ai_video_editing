// Beat-Synced Audio Component
// Plays background music with volume envelope synced to video transitions

import React from 'react';
import {
    Audio,
    useCurrentFrame,
    staticFile,
    interpolate,
    Sequence
} from 'remotion';
import { beatConfig } from './beatConfig';

// ============================================
// VOLUME INTERPOLATION
// ============================================
function getVolume(frame: number): number {
    const envelope = beatConfig.volumeEnvelope;

    // Find the two envelope points we're between
    let prevPoint = envelope[0];
    let nextPoint = envelope[envelope.length - 1];

    for (let i = 0; i < envelope.length - 1; i++) {
        if (frame >= envelope[i].frame && frame < envelope[i + 1].frame) {
            prevPoint = envelope[i];
            nextPoint = envelope[i + 1];
            break;
        }
    }

    // Interpolate between points
    return interpolate(
        frame,
        [prevPoint.frame, nextPoint.frame],
        [prevPoint.volume, nextPoint.volume],
        {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
        }
    );
}

// ============================================
// BEAT PULSE VISUAL (optional overlay)
// ============================================
interface BeatPulseProps {
    visible?: boolean;
}

export const BeatPulse: React.FC<BeatPulseProps> = ({ visible = false }) => {
    const frame = useCurrentFrame();

    if (!visible) return null;

    // Check if we're near a beat
    const beats = beatConfig.beats;
    const isNearBeat = beats.some(beat => {
        const distance = Math.abs(frame - beat);
        return distance < 3; // Within 3 frames of a beat
    });

    if (!isNearBeat) return null;

    // Find closest beat for pulse intensity
    const closestBeat = beats.reduce((closest, beat) =>
        Math.abs(frame - beat) < Math.abs(frame - closest) ? beat : closest
    );
    const distance = Math.abs(frame - closestBeat);
    const intensity = 1 - (distance / 3);

    return (
        <div
            style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: `rgba(0, 95, 107, ${intensity * 0.1})`,
                pointerEvents: 'none',
            }}
        />
    );
};

// ============================================
// BEAT-SYNCED AUDIO COMPONENT
// ============================================
interface BeatSyncAudioProps {
    showPulse?: boolean;
}

export const BeatSyncAudio: React.FC<BeatSyncAudioProps> = ({ showPulse = false }) => {
    const frame = useCurrentFrame();
    const volume = getVolume(frame);

    return (
        <>
            <Audio
                src={staticFile(`audio/${beatConfig.audioFile}`)}
                volume={volume}
                loop
                // Start from beginning and loop seamlessly
                startFrom={0}
            />
            {showPulse && <BeatPulse visible={showPulse} />}
        </>
    );
};

// ============================================
// BEAT-SYNCED TRANSITION HELPER
// ============================================
export function isBeatFrame(frame: number, tolerance: number = 2): boolean {
    return beatConfig.beats.some(beat => Math.abs(frame - beat) <= tolerance);
}

export function getClosestBeat(frame: number): number {
    return beatConfig.beats.reduce((closest, beat) =>
        Math.abs(frame - beat) < Math.abs(frame - closest) ? beat : closest
    );
}

export function getTimeSinceBeat(frame: number): number {
    const closestPrevBeat = beatConfig.beats
        .filter(beat => beat <= frame)
        .reduce((max, beat) => Math.max(max, beat), 0);
    return frame - closestPrevBeat;
}

// ============================================
// BEAT-SYNCED SCALE ANIMATION
// ============================================
export function getBeatScale(frame: number, baseScale: number = 1, pulseAmount: number = 0.02): number {
    const timeSinceBeat = getTimeSinceBeat(frame);

    if (timeSinceBeat > 10) return baseScale;

    // Quick scale up, then decay
    const scalePulse = interpolate(
        timeSinceBeat,
        [0, 2, 10],
        [pulseAmount, pulseAmount * 0.5, 0],
        { extrapolateRight: 'clamp' }
    );

    return baseScale + scalePulse;
}

export default BeatSyncAudio;
