// Preview helper: draws a labelled 10% grid over an image so plate coordinates can be read off.
// Usage: node tools/grid.mjs <input> <output> [width]
// sharp lives outside Google Drive (Drive breaks node_modules): C:/Users/oleja/olejar-tools
import { createRequire } from 'node:module';
const sharp = createRequire(process.env.OLEJAR_TOOLS || 'C:/Users/oleja/olejar-tools/')('sharp');
const [, , input, output, w = '900'] = process.argv;
const width = Number(w);
const meta = await sharp(input).metadata();
const height = Math.round(meta.height * width / meta.width);
let lines = '';
for (let i = 1; i < 10; i++) {
  const x = (width * i) / 10, y = (height * i) / 10;
  lines += `<line x1="${x}" y1="0" x2="${x}" y2="${height}" stroke="red" stroke-width="1"/>`;
  lines += `<line x1="0" y1="${y}" x2="${width}" y2="${y}" stroke="red" stroke-width="1"/>`;
  lines += `<text x="${x + 2}" y="14" fill="yellow" font-size="13" font-family="Arial">${i * 10}</text>`;
  lines += `<text x="2" y="${y - 2}" fill="yellow" font-size="13" font-family="Arial">${i * 10}</text>`;
}
const svg = Buffer.from(`<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">${lines}</svg>`);
await sharp(input).resize(width).composite([{ input: svg }]).jpeg({ quality: 80 }).toFile(output);
console.log(output, meta.width + 'x' + meta.height);
