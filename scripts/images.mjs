// Builds web-sized copies of your photos. Originals stay in /originals (git-ignored).
// Photos are only resized and cropped. Never stretched, retouched or regenerated.
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const src = path.join(root, "originals");
const out = path.join(root, "public", "portraits");
fs.mkdirSync(out, { recursive: true });

const find = (name) =>
  ["png", "jpg", "jpeg", "webp"]
    .map((ext) => path.join(src, `${name}.${ext}`))
    .find((file) => fs.existsSync(file));

async function variants(input, base, widths, crop) {
  for (const width of widths) {
    const make = () => {
      let image = sharp(input).rotate();
      if (crop) image = image.extract(crop);
      return image.resize({ width, withoutEnlargement: true });
    };
    await make().avif({ quality: 62 }).toFile(path.join(out, `${base}-${width}.avif`));
    await make().webp({ quality: 84 }).toFile(path.join(out, `${base}-${width}.webp`));
    await make().jpeg({ quality: 86, mozjpeg: true }).toFile(path.join(out, `${base}-${width}.jpg`));
  }
}

const hero = find("hero");
if (hero) {
  const { width, height } = await sharp(hero).metadata();
  // Crop rectangles are fractions of the original, tuned for the supplied cinematic portrait.
  const rect = (x, y, w, h) => ({
    left: Math.round(x * width),
    top: Math.round(y * height),
    width: Math.round(w * width),
    height: Math.round(h * height),
  });
  await variants(hero, "hero", [960, 1536]);
  await variants(hero, "hero-mobile", [640, 940], rect(0.1953, 0, 0.612, 1));
  await sharp(hero).extract(rect(0, 0.08, 1, 0.787)).resize(1200, 630).jpeg({ quality: 84 }).toFile(path.join(root, "public", "og.jpg"));
}

// Profile icon: a square head-and-shoulders crop of the supplied photo. Cropping and resizing only.
const profile = find("profile");
if (profile) {
  const { width } = await sharp(profile).metadata();
  const side = Math.round(width * 0.6);
  const crop = { left: Math.round(width * 0.505 - side / 2), top: Math.round(width * 0.07), width: side, height: side };
  for (const size of [96, 192]) {
    await sharp(profile).extract(crop).resize(size, size).webp({ quality: 90 }).toFile(path.join(out, `avatar-${size}.webp`));
  }
}

// Home "About me" photo: the same supplied picture, trimmed at the sides to 4:5.
if (profile) {
  for (const width of [480, 960]) {
    await sharp(profile).resize(width, (width * 5) / 4, { fit: "cover" }).webp({ quality: 88 }).toFile(path.join(out, `me-${width}.webp`));
  }
}

// Article covers: the author's Medium images, plus one drawn replacement in art/.
const covers = path.join(root, "public", "covers");
fs.mkdirSync(covers, { recursive: true });
const sources = {
  "ai-coding": path.join(src, "covers", "ai-coding.png"),
  "multi-agent": path.join(root, "art", "multi-agent.svg"),
  reliability: path.join(src, "covers", "reliability.png"),
};
for (const [name, input] of Object.entries(sources)) {
  if (!fs.existsSync(input)) continue;
  for (const width of [640, 1280]) {
    const image = () => sharp(input).resize(width, Math.round((width * 9) / 16), { fit: "cover" });
    await image().avif({ quality: 60 }).toFile(path.join(covers, `${name}-${width}.avif`));
    await image().webp({ quality: 84 }).toFile(path.join(covers, `${name}-${width}.webp`));
  }
}

const about = find("about");
if (about) await variants(about, "about", [640, 1200]);

console.log(`Portraits ready (hero: ${hero ? "yes" : "using existing"}, about: ${about ? "yes" : "not supplied"}).`);
