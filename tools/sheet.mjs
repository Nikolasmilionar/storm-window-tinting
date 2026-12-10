// Contact sheet: node tools/sheet.mjs <dir> <outPrefix> [perSheet]
import { createRequire } from 'node:module';
import fs from 'node:fs';
const sharp = createRequire(process.env.OLEJAR_TOOLS || 'C:/Users/oleja/olejar-tools/')('sharp');
const [, , dir, out, per = '20'] = process.argv;
const files = fs.readdirSync(dir).filter(f => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const T = Number(process.env.T || 340), cols = Number(process.env.C || 5), n = Number(per);
for (let s = 0; s * n < files.length; s++) {
  const chunk = files.slice(s * n, s * n + n), rows = Math.ceil(chunk.length / cols);
  const comps = [];
  for (const [i, f] of chunk.entries()) {
    const img = await sharp(`${dir}/${f}`).resize(T, T, { fit: 'contain', background: '#222' }).toBuffer();
    const x = (i % cols) * T, y = Math.floor(i / cols) * (T + 22);
    comps.push({ input: img, left: x, top: y });
    comps.push({ input: Buffer.from(`<svg width="${T}" height="22" xmlns="http://www.w3.org/2000/svg"><rect width="100%" height="100%" fill="#000"/><text x="4" y="16" fill="#ff0" font-size="14" font-family="Arial">${i + 1 + s * n}. ${f.replace(/\.\w+$/, '')}</text></svg>`), left: x, top: y + T });
  }
  await sharp({ create: { width: cols * T, height: rows * (T + 22), channels: 3, background: '#111' } }).composite(comps).jpeg({ quality: 78 }).toFile(`${out}-${s + 1}.jpg`);
  console.log(`${out}-${s + 1}.jpg`);
}
