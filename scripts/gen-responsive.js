// Pre-builds resized WebP copies into public/_img, for hosts that cannot run the
// Next image optimizer (see lib/image-loader.ts). Re-run after changing a photo.
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const WIDTHS = [640, 828, 1080, 1600]; // keep in sync with lib/image-loader.ts
const sources = [
  ...["images", "images/trips"].flatMap((dir) =>
    fs.readdirSync(`public/${dir}`).filter((f) => f.endsWith(".jpg")).map((f) => `${dir}/${f}`),
  ),
  "logo-mark.png",
  "logo-mark-light.png",
];

(async () => {
  for (const file of sources) {
    for (const width of WIDTHS) {
      const out = `public/_img/${file.replace(/\.\w+$/, "")}-${width}.webp`;
      fs.mkdirSync(path.dirname(out), { recursive: true });
      await sharp(`public/${file}`).resize({ width, withoutEnlargement: true }).webp({ quality: 70 }).toFile(out);
    }
  }
  console.log(`${sources.length} sources x ${WIDTHS.length} widths`);
})();
