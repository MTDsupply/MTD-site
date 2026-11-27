import sharp from "sharp"; import { readdirSync, statSync } from "node:fs";
const src = "/Users/sully/MTD-site/more website assets"; const out = "/Users/sully/MTD-site/public/media/posts";
for (const f of readdirSync(src).filter((n) => n.endsWith(".png")).sort()) {
  const base = "g" + f.replace(/\.png$/, ""); const img = sharp(`${src}/${f}`).rotate().resize({ width: 1080 });
  for (const q of [82, 76, 70, 64]) {
    const p = `${out}/${base}.jpg`;
    await img.clone().jpeg({ quality: q, mozjpeg: true, progressive: true }).toFile(p);
    const kb = Math.round(statSync(p).size / 1024);
    if (kb <= 300) { console.log(base, `q${q}`, `${kb} KB`); break; }
  }
}
