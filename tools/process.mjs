// Image pipeline: assets/raw/fb (never modified) -> assets/img
// 1. blur number plates (fractions of the FULL raw image), 2. crop (fractions), 3. resize, 4. WebP + JPEG under 250 kB.
// Check images for manual plate verification go to _check/ (not served, not committed).
// sharp lives outside Google Drive (Drive breaks node_modules): C:/Users/oleja/olejar-tools
import { createRequire } from 'node:module';
const sharp = createRequire(process.env.OLEJAR_TOOLS || 'C:/Users/oleja/olejar-tools/')('sharp');
import { mkdirSync } from 'node:fs';

const RAW = 'assets/raw/fb/';
const OUT = 'assets/img/';
const CHECK = '_check/';
mkdirSync(OUT, { recursive: true });
mkdirSync(CHECK, { recursive: true });
const raw = (p) => 'fb' + p + '.jpg';

// plates: [x0, y0, x1, y1] as fractions of the raw image (measured 2026-12-10 on 10 % grids).
const jobs = [
  { p: '003', out: 'hero-bmw', widths: [800, 1400], crop: [0, 0.04, 1, 1], plates: [[0, 0.58, 0.075, 0.70]] },
  { p: '023', out: 'guide-civic', widths: [800, 1400], crop: [0, 0, 1, 0.72], plates: [] },
  { p: '018', out: 'work-a6', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [[0.92, 0.71, 1, 0.83]] },
  { p: '021', out: 'work-mini', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [[0.88, 0.47, 1, 0.66]] },
  { p: '028', out: 'work-x3', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [] },
  { p: '033', out: 'work-aclass', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [] },
  { p: '047', out: 'work-crv', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [[0, 0.45, 0.075, 0.64]] },
  { p: '056', out: 'work-giulia', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [] },
  { p: '059', out: 'work-audi', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [[0, 0.6, 0.045, 0.72]] },
  { p: '070', out: 'work-polo', widths: [600, 1000], crop: [0, 0, 1, 1], plates: [] },
  { p: '051', out: 'van-windows', widths: [700, 1200], crop: [0, 0, 1, 1], plates: [] },
];

async function prepared(job) {
  const file = raw(job.p);
  const meta = await sharp(RAW + file).metadata();
  const FW = meta.width, FH = meta.height;
  let buf = await sharp(RAW + file).removeAlpha().png().toBuffer();
  // blur on the full frame first, so boxes stay in raw coordinates
  const composites = [];
  for (const [x0, y0, x1, y1] of job.plates) {
    const left = Math.round(x0 * FW), top = Math.round(y0 * FH);
    const width = Math.round((x1 - x0) * FW), height = Math.round((y1 - y0) * FH);
    const patch = await sharp(buf).extract({ left, top, width, height }).blur(Math.max(14, height / 2.5)).toBuffer();
    composites.push({ input: patch, left, top });
  }
  if (composites.length) buf = await sharp(buf).composite(composites).png().toBuffer();
  let c = job.crop;
    const [x0, y0, x1, y1] = c;
  const left = Math.round(x0 * FW), top = Math.round(y0 * FH);
  const W = Math.round((x1 - x0) * FW), H = Math.round((y1 - y0) * FH);
  buf = await sharp(buf).extract({ left, top, width: W, height: H }).png().toBuffer();
  return { buf, W, H };
}

const LIMIT = 250 * 1024;
async function encode(pipeline, fmt, file) {
  for (let q = 82; q >= 40; q -= 6) {
    const b = fmt === 'webp' ? await pipeline.clone().webp({ quality: q }).toBuffer()
                             : await pipeline.clone().jpeg({ quality: q, mozjpeg: true }).toBuffer();
    if (b.length <= LIMIT || q <= 46) { await sharp(b).toFile(file); return b.length; }
  }
}

const only = process.argv[2];
for (const job of jobs) {
  if (only && job.out !== only) continue;
  const { buf, W, H } = await prepared(job);
  await sharp(buf).resize({ width: 900 }).jpeg({ quality: 82 }).toFile(`${CHECK}${job.out}.jpg`);
  for (const w of job.widths) {
    const width = Math.min(w, W);
    const p = sharp(buf).resize({ width, withoutEnlargement: true });
    const h = Math.round(H * width / W);
    const a = await encode(p, 'webp', `${OUT}${job.out}-${width}.webp`);
    const b = await encode(p, 'jpg', `${OUT}${job.out}-${width}.jpg`);
    console.log(`${job.out}-${width}  ${width}x${h}  webp ${(a / 1024).toFixed(0)}kB  jpg ${(b / 1024).toFixed(0)}kB`);
  }
}

// Open Graph image: 1200x630 band from the hero
if (!only) {
  const { buf, W, H } = await prepared(jobs[0]);
  const height = Math.round(W * 630 / 1200);
  const top = Math.round(H * 0.08);
  await sharp(buf).extract({ left: 0, top, width: W, height: Math.min(height, H - top) }).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 80, mozjpeg: true }).toFile(`${OUT}og-1200x630.jpg`);
  console.log('og-1200x630.jpg');
}
