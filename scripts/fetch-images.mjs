// One-shot: download every Unsplash image referenced in the repo,
// transcode to WebP at width 800 / q=75, write into /public/images.
// Re-runnable; skips files that already exist.
//
// Usage:  node scripts/fetch-images.mjs
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '..', 'public', 'images');

// [unsplash photo id, output filename, target width]
// Width = 2× the largest CSS render width seen in the source.
// Carousel cards render at clamp(230px,34vw,490px) → 800px is plenty for 2x DPR.
// Portfolio cards are 280×340 fill → 600px. Healthcare panels are ~600px wide → 800px.
const IMAGES = [
  // CenterCardCarousel.tsx (5)
  ['1498050108023-c5249f4df085', 'service-web-development.webp', 800],
  ['1586717791821-3f44a563fa4c', 'service-ui-ux-design.webp', 800],
  ['1558494949-ef010cbdcc31', 'service-api-backend.webp', 800],
  ['1556742049-0cfed4f6a45d', 'service-ecommerce.webp', 800],
  ['1485827404703-89b55fcc595e', 'service-ai-interfaces.webp', 800],

  // app/data/portfolio.tsx (9)
  ['1558655146-9f40138edfeb', 'portfolio-brand-identity.webp', 600],
  ['1609921212029-bb5a28e60960', 'portfolio-ui-kit.webp', 600],
  ['1550745165-9bc0b252726f', 'portfolio-motion-lab.webp', 600],
  ['1512941937669-90a1b58e7e9c', 'portfolio-lumo-app.webp', 600],
  ['1563089145-599997674d42', 'portfolio-neon-typeface.webp', 600],
  ['1633356122544-f134324a6cee', 'portfolio-spatial-ui.webp', 600],
  ['1551288049-bebda4e38f71', 'portfolio-pulse-dashboard.webp', 600],
  ['1561070791-2526d30994b5', 'portfolio-void-campaign.webp', 600],
  ['1611532736597-de2d4265fba3', 'portfolio-atlas-icons.webp', 600],

  // app/industries/healthcare/page.tsx (6)
  ['1576091160550-2173dba999ef', 'healthcare-telemedicine.webp', 800],
  ['1519494026892-80bbd2d6fd0d', 'healthcare-hms.webp', 800],
  ['1581595220892-b0739db3ba8c', 'healthcare-ehr.webp', 800],
  ['1666214280557-f1b5022eb634', 'healthcare-patient-portal.webp', 800],
  ['1454165804606-c3d57bc86b40', 'healthcare-billing.webp', 800],
  ['1559757175-0eb30cd8c063', 'healthcare-iot.webp', 800],
];

const SOURCE_WIDTH = 1600; // pull a 2x source so resizing has headroom
const QUALITY = 75;
const MAX_BYTES = 200 * 1024;

async function transcode(buf, width) {
  // Iteratively drop quality if a single pass overshoots 200 KB.
  for (let q = QUALITY; q >= 50; q -= 5) {
    const out = await sharp(buf)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: q, effort: 6, smartSubsample: true })
      .toBuffer();
    if (out.byteLength <= MAX_BYTES || q === 50) {
      return { buffer: out, quality: q, bytes: out.byteLength };
    }
  }
  throw new Error('unreachable');
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });

  const results = [];
  for (const [id, name, width] of IMAGES) {
    const dest = path.join(OUT_DIR, name);
    try {
      const stat = await fs.stat(dest);
      results.push({ name, kb: (stat.size / 1024).toFixed(1), status: 'cached' });
      continue;
    } catch {}

    const url = `https://images.unsplash.com/photo-${id}?w=${SOURCE_WIDTH}&q=85&fm=jpg&auto=format`;
    process.stdout.write(`→ ${name}  `);
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (build script)' },
    });
    if (!res.ok) {
      console.error(`FAIL ${res.status}`);
      continue;
    }
    const src = Buffer.from(await res.arrayBuffer());
    const { buffer, quality, bytes } = await transcode(src, width);
    await fs.writeFile(dest, buffer);
    const kb = (bytes / 1024).toFixed(1);
    console.log(`${kb} KB  q=${quality}`);
    results.push({ name, kb, status: 'wrote', quality });
  }

  console.table(results);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
