// Compress the 12 campaign photos: 1080 px wide, AVIF + WebP + JPG, each under 300 KB.
import sharp from "sharp"; import { readdirSync, statSync } from "node:fs";
const src = "/Users/sully/MTD-site/website photos"; const out = "/Users/sully/MTD-site/public/media/posts";
for (const f of readdirSync(src).filter((n) => n.endsWith(".png")).sort()) {
  const base = f.replace(/\.png$/, ""); const img = sharp(`${src}/${f}`).rotate().resize({ width: 1080 });
  const tries = { jpg: [82, 76, 70, 64], webp: [78, 70, 62, 55], avif: [52, 45, 38, 32] };
  for (const [ext, qs] of Object.entries(tries)) {
    for (const q of qs) {
      const p = `${out}/${base}.${ext}`;
      if (ext === "jpg") await img.clone().jpeg({ quality: q, mozjpeg: true, progressive: true }).toFile(p);
      if (ext === "webp") await img.clone().webp({ quality: q }).toFile(p);
      if (ext === "avif") await img.clone().avif({ quality: q, effort: 6 }).toFile(p);
      const kb = Math.round(statSync(p).size / 1024);
      if (kb <= 300) { console.log(base, ext, `q${q}`, `${kb} KB`); break; }
    }
  }
}
