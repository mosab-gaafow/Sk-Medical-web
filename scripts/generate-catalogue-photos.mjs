import { createHash } from "node:crypto";
import { access, mkdir, readFile, writeFile } from "node:fs/promises";
import { basename, extname } from "node:path";
import sharp from "sharp";

const catalogue = JSON.parse(await readFile(new URL("../lib/catalogue-data.json", import.meta.url), "utf8"));
const photos = new Set(catalogue.flatMap(category =>
  category.products.flatMap(product => product.photos.map(photo => photo.file))
));
const output = new URL("../public/catalogue-photos/", import.meta.url);
const manifestPath = new URL("../lib/catalogue-photo-variants.json", import.meta.url);
const widths = [256, 320, 384, 480, 640, 768];
const encoder = { quality: 68, effort: 6, smartSubsample: true };
const recipe = JSON.stringify({ encoder, webp: sharp.versions.webp, vips: sharp.versions.vips });
const manifest = {};

await mkdir(output, { recursive: true });

for (const file of [...photos].sort()) {
  const source = await readFile(new URL(`../public/images/${file}`, import.meta.url));
  const { width, format } = await sharp(source).metadata();
  const version = createHash("sha256").update(recipe).update(source).digest("hex").slice(0, 12);
  const name = basename(file, extname(file));
  const availableWidths = [...new Set(widths.map(size => Math.min(width, size)))];
  manifest[file] = [];

  for (const size of availableWidths) {
    const asset = `${name}-${version}-${size}.webp`;
    const target = new URL(asset, output);
    try {
      await access(target);
    } catch (error) {
      if (error.code !== "ENOENT") throw error;
      const webp = await sharp(source).resize({ width: size }).webp(encoder).toBuffer();
      await writeFile(target, size === width && format === "webp" && source.length < webp.length ? source : webp);
    }
    manifest[file].push({ file: asset, width: size });
  }
}

await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
