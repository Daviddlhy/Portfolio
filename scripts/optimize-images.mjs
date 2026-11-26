import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const widths = [320, 480, 640, 828, 1080, 1200, 1920];
const sources = ["profile.jpeg", "japon-feuillage.jpg", "japon-lanterne.jpg"];
await mkdir("public/images", { recursive: true });

for (const source of sources) {
  const name = source.replace(/\.[^.]+$/, "");
  for (const width of widths) {
    await sharp(`public/${source}`).rotate().resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`public/images/${name}-${width}.webp`);
  }
}
console.log("Variantes WebP générées dans public/images.");
