// Audio Search and Beat Matching Script
// Searches Openverse for audio, downloads best match, analyzes beats

const https = require('https');
const http = require('http');
const fs = require('fs');
const path = require('path');

// ============================================
// OPENVERSE AUDIO SEARCH
// ============================================
async function searchAudio(query, pageSize = 20) {
    return new Promise((resolve, reject) => {
        const url = `https://api.openverse.org/v1/audio/?q=${encodeURIComponent(query)}&page_size=${pageSize}`;

        https.get(url, (res) => {
            let data = '';
            res.on('data', chunk => data += chunk);
            res.on('end', () => {
                try {
                    resolve(JSON.parse(data));
                } catch (e) {
                    reject(e);
                }
            });
        }).on('error', reject);
    });
}

// ============================================
// SCORE AUDIO TRACKS FOR BEST FIT
// ============================================
function scoreTrack(track) {
    let score = 0;

    // Prefer shorter tracks (closer to 12s video length)
    const duration = track.duration / 1000; // Convert to seconds
    if (duration >= 10 && duration <= 30) score += 50;
    else if (duration >= 8 && duration <= 60) score += 30;
    else if (duration > 60) score += 10;

    // Prefer loops
    const title = (track.title || '').toLowerCase();
    const tags = (track.tags || []).map(t => (t.name || t).toLowerCase());

    if (title.includes('loop') || tags.includes('loop')) score += 30;
    if (title.includes('upbeat') || tags.includes('upbeat')) score += 20;
    if (title.includes('electronic') || tags.includes('electronic')) score += 15;
    if (title.includes('tech') || tags.includes('tech')) score += 15;
    if (title.includes('corporate') || tags.includes('corporate')) score += 10;

    // Prefer high quality
    if (track.bit_rate >= 128000) score += 10;
    if (track.sample_rate >= 44100) score += 10;

    // Prefer CC0 or permissive licenses
    const license = track.license || '';
    if (license.includes('cc0') || license.includes('zero')) score += 20;
    if (license.includes('by') && !license.includes('nc')) score += 10;

    return score;
}

// ============================================
// DOWNLOAD AUDIO FILE
// ============================================
async function downloadAudio(url, outputPath) {
    return new Promise((resolve, reject) => {
        const file = fs.createWriteStream(outputPath);
        const protocol = url.startsWith('https') ? https : http;

        const request = (currentUrl, redirectCount = 0) => {
            if (redirectCount > 5) {
                reject(new Error('Too many redirects'));
                return;
            }

            protocol.get(currentUrl, (res) => {
                // Handle redirects
                if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
                    request(res.headers.location, redirectCount + 1);
                    return;
                }

                if (res.statusCode !== 200) {
                    reject(new Error(`HTTP ${res.statusCode}`));
                    return;
                }

                res.pipe(file);
                file.on('finish', () => {
                    file.close();
                    resolve(outputPath);
                });
            }).on('error', (err) => {
                fs.unlink(outputPath, () => { });
                reject(err);
            });
        };

        request(url);
    });
}

// ============================================
// BEAT DETECTION (Simple onset detection)
// ============================================
// For Remotion, we'll define beat times to sync with scene transitions
// Video scenes at 30fps:
// Scene 1: 0-36 frames (0-1.2s)
// Scene 2: 36-96 frames (1.2-3.2s) - rapid cuts at 36, 56, 76
// Scene 3: 96-126 frames (3.2-4.2s)
// Scene 4: 126-204 frames (4.2-6.8s)
// Scene 5: 204-276 frames (6.8-9.2s)
// Scene 6: 276-330 frames (9.2-11.0s)
// Scene 7: 330-360 frames (11.0-12.0s)

const SCENE_BEAT_FRAMES = [
    0,    // Scene 1 start
    36,   // Scene 2 start - Resume Avalanche
    56,   // Scene 2 - Calendar Ping-Pong
    76,   // Scene 2 - Inconsistent Screens
    96,   // Scene 3 start - The Problem
    126,  // Scene 4 start - InterVet
    204,  // Scene 5 start - InterFix
    276,  // Scene 6 start - InterviewX
    330,  // Scene 7 start - Payoff
    348,  // Loop reset start
];

// Convert to seconds at 30fps
const SCENE_BEATS_SECONDS = SCENE_BEAT_FRAMES.map(f => f / 30);

function generateBeatSyncConfig(audioData) {
    return {
        beats: SCENE_BEAT_FRAMES,
        beatsInSeconds: SCENE_BEATS_SECONDS,
        bpm: 120, // Typical upbeat electronic BPM
        // Audio volume envelope - duck during speech moments
        volumeEnvelope: [
            { frame: 0, volume: 0.3 },
            { frame: 36, volume: 0.5 },   // Ramp up for rapid cuts
            { frame: 96, volume: 0.3 },   // Duck for "problem" text
            { frame: 126, volume: 0.4 },  // Solution phase
            { frame: 330, volume: 0.6 },  // Payoff - full energy
            { frame: 348, volume: 0.2 },  // Fade for loop
        ],
        audioFile: audioData.filename,
        duration: audioData.duration,
    };
}

// ============================================
// MAIN
// ============================================
async function main() {
    console.log('🎵 Searching Openverse for background audio...\n');

    // Search multiple queries to find best match
    const queries = [
        'upbeat electronic loop',
        'tech corporate loop',
        'energetic electronic beat',
        'modern tech loop',
    ];

    let allTracks = [];

    for (const query of queries) {
        try {
            console.log(`Searching: "${query}"`);
            const results = await searchAudio(query, 10);
            if (results.results) {
                allTracks = allTracks.concat(results.results);
            }
        } catch (e) {
            console.log(`  Error: ${e.message}`);
        }
    }

    // Remove duplicates by ID
    const uniqueTracks = [...new Map(allTracks.map(t => [t.id, t])).values()];
    console.log(`\nFound ${uniqueTracks.length} unique tracks\n`);

    // Score and sort tracks
    const scoredTracks = uniqueTracks
        .map(t => ({ ...t, score: scoreTrack(t) }))
        .sort((a, b) => b.score - a.score);

    // Display top 5
    console.log('Top 5 tracks:\n');
    scoredTracks.slice(0, 5).forEach((t, i) => {
        const duration = t.duration ? `${(t.duration / 1000).toFixed(1)}s` : 'unknown';
        console.log(`${i + 1}. [Score: ${t.score}] "${t.title}" (${duration})`);
        console.log(`   License: ${t.license}`);
        console.log(`   URL: ${t.url || 'N/A'}`);
        console.log('');
    });

    // Download best track
    const bestTrack = scoredTracks[0];
    if (!bestTrack) {
        console.log('No suitable tracks found!');
        return;
    }

    console.log(`\n📥 Downloading best track: "${bestTrack.title}"...`);

    const audioDir = path.join(__dirname, 'public', 'audio');
    if (!fs.existsSync(audioDir)) {
        fs.mkdirSync(audioDir, { recursive: true });
    }

    const ext = bestTrack.filetype || 'mp3';
    const filename = `background_music.${ext}`;
    const outputPath = path.join(audioDir, filename);

    // Get download URL
    const downloadUrl = bestTrack.url || bestTrack.audio || bestTrack.source;

    if (downloadUrl) {
        try {
            await downloadAudio(downloadUrl, outputPath);
            console.log(`✓ Saved to: ${outputPath}`);

            // Generate beat sync config
            const beatConfig = generateBeatSyncConfig({
                filename,
                duration: bestTrack.duration / 1000,
            });

            // Save beat config
            const configPath = path.join(__dirname, 'src', 'beatConfig.ts');
            const configContent = `// Auto-generated beat sync configuration
export const beatConfig = ${JSON.stringify(beatConfig, null, 2)};

export default beatConfig;
`;
            fs.writeFileSync(configPath, configContent);
            console.log(`✓ Beat config saved to: ${configPath}`);

            // Save track info
            const infoPath = path.join(audioDir, 'track_info.json');
            fs.writeFileSync(infoPath, JSON.stringify({
                title: bestTrack.title,
                creator: bestTrack.creator,
                license: bestTrack.license,
                license_url: bestTrack.license_url,
                source: bestTrack.foreign_landing_url,
                attribution: bestTrack.attribution,
            }, null, 2));
            console.log(`✓ Track info saved to: ${infoPath}`);

        } catch (e) {
            console.error(`✗ Download failed: ${e.message}`);
            console.log('\nTrying alternative download...');

            // Try foreign landing URL for manual download
            if (bestTrack.foreign_landing_url) {
                console.log(`Please manually download from: ${bestTrack.foreign_landing_url}`);
            }
        }
    } else {
        console.log('No direct download URL available');
        console.log(`Source page: ${bestTrack.foreign_landing_url}`);
    }

    console.log('\n✅ Audio search complete!');
}

main().catch(console.error);
