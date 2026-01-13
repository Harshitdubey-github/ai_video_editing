// Asset Generation Script using Together AI Flux Schnell
// Run with: node generate-assets.js

const fs = require('fs');
const path = require('path');
const https = require('https');

const TOGETHER_API_KEY = 'f95a44f54c812f6b2e6f8665516760b3c66c9349820c279c54e7cd46b00b3f6c';
const API_URL = 'https://api.together.xyz/v1/images/generations';
const MODEL = 'black-forest-labs/FLUX.1-schnell';

// Asset definitions with prompts optimized for Hoogway brand
const assets = [
    {
        name: 'paper_texture.png',
        prompt: 'Minimal off-white paper texture, subtle grain, clean and premium, soft ivory background, editorial design style, high resolution, seamless texture, very subtle noise',
        width: 1024,
        height: 1792,
    },
    {
        name: 'resume_pile.png',
        prompt: 'Minimalist abstract illustration of stacked paper documents, clean geometric shapes, white and light gray papers, subtle shadows, editorial design style, flat design, isolated on transparent background, professional business aesthetic',
        width: 512,
        height: 512,
    },
    {
        name: 'calendar_chaos.png',
        prompt: 'Abstract minimalist illustration of overlapping calendar events and message bubbles, geometric shapes, muted teal and gray colors, editorial flat design style, clean modern aesthetic, no text',
        width: 512,
        height: 512,
    },
    {
        name: 'checkmark_icon.png',
        prompt: 'Minimal geometric checkmark icon, bold clean design, teal color #005F6B, flat design, simple modern aesthetic, isolated on white background',
        width: 256,
        height: 256,
    },
    {
        name: 'node_pulse.png',
        prompt: 'Abstract minimal network nodes connected by thin lines, teal dots pulsing, clean geometric design, editorial style, subtle and professional, white background',
        width: 400,
        height: 224,
    },
];

async function generateImage(asset) {
    return new Promise((resolve, reject) => {
        const data = JSON.stringify({
            model: MODEL,
            prompt: asset.prompt,
            width: asset.width,
            height: asset.height,
            steps: 4,
            n: 1,
            response_format: 'b64_json',
        });

        const options = {
            hostname: 'api.together.xyz',
            port: 443,
            path: '/v1/images/generations',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${TOGETHER_API_KEY}`,
                'Content-Length': Buffer.byteLength(data),
            },
        };

        const req = https.request(options, (res) => {
            let responseData = '';

            res.on('data', (chunk) => {
                responseData += chunk;
            });

            res.on('end', () => {
                try {
                    const parsed = JSON.parse(responseData);
                    if (parsed.data && parsed.data[0] && parsed.data[0].b64_json) {
                        resolve(parsed.data[0].b64_json);
                    } else if (parsed.error) {
                        reject(new Error(parsed.error.message || 'API Error'));
                    } else {
                        reject(new Error('No image data in response'));
                    }
                } catch (e) {
                    reject(new Error(`Parse error: ${e.message}`));
                }
            });
        });

        req.on('error', (e) => {
            reject(new Error(`Request error: ${e.message}`));
        });

        req.write(data);
        req.end();
    });
}

async function saveImage(base64Data, filename) {
    const outputDir = path.join(__dirname, 'public', 'assets');

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const filepath = path.join(outputDir, filename);
    const buffer = Buffer.from(base64Data, 'base64');
    fs.writeFileSync(filepath, buffer);
    console.log(`✓ Saved: ${filepath}`);
    return filepath;
}

async function main() {
    console.log('🎨 Generating assets with Together AI Flux Schnell...\n');

    for (const asset of assets) {
        try {
            console.log(`Generating: ${asset.name}`);
            console.log(`  Prompt: "${asset.prompt.substring(0, 60)}..."`);
            console.log(`  Size: ${asset.width}x${asset.height}`);

            const base64 = await generateImage(asset);
            await saveImage(base64, asset.name);

            // Small delay between requests to avoid rate limiting
            await new Promise(r => setTimeout(r, 1000));
        } catch (error) {
            console.error(`✗ Failed to generate ${asset.name}: ${error.message}`);
        }
    }

    console.log('\n✅ Asset generation complete!');
}

main().catch(console.error);
