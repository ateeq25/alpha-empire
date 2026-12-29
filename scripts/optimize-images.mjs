import sharp from "sharp";
import { readdir, mkdir, stat, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const sourceDirectory = "./src/assets/images";
const outputDirectory = "./src/assets/optimized-images";
const cacheDirectory = "./node_modules/.cache/alpha-image-optimizer";
const cacheFile = path.join(cacheDirectory, "manifest.json");

const imageSettings = {
  home: { widths: [640, 1280, 1920], quality: 82 },
  about: { widths: [480, 800, 1200], quality: 82 },

  weddings: { widths: [400, 600, 900, 1200, 1920], quality: 82 },
  portraits: { widths: [400, 600, 900, 1200, 1920], quality: 82 },
  values: { widths: [1280, 1920], quality: 82 },
  portfolio: { widths: [400, 600, 900, 1200], quality: 82 },
  graduations: { widths: [400, 600, 900, 1200, 1920], quality: 82 },
  fashion: { widths: [400, 600, 900, 1200, 1920], quality: 82 },
  events: { widths: [400, 600, 900, 1200, 1920], quality: 82 },
  "family-portraits": { widths: [400, 600, 900, 1200, 1920], quality: 82 },
};


await mkdir(cacheDirectory, { recursive: true });

let cache = {};

try {
  cache = JSON.parse(await readFile(cacheFile, "utf-8"));
} catch {
  console.log("No previous image cache found. Processing images...");
}

async function processDirectory(directory) {
  const entries = await readdir(directory, { withFileTypes: true });

  for (const entry of entries) {
    const inputPath = path.join(directory, entry.name);

    if (entry.isDirectory()) {
      await processDirectory(inputPath);
      continue;
    }

    if (!/\.(jpe?g|png|webp)$/i.test(entry.name)) continue;

    const category = path.basename(directory);
    const settings = imageSettings[category];

    if (!settings) continue;

    const sourceStats = await stat(inputPath);
    const metadata = await sharp(inputPath).metadata();

    const relativePath = path.relative(sourceDirectory, inputPath);
    const relativeDirectory = path.relative(sourceDirectory, directory);
    const destinationDirectory = path.join(outputDirectory, relativeDirectory);

    const baseName = path.parse(entry.name).name;

    const widths = [
      ...new Set(
        settings.widths.map((width) => Math.min(width, metadata.width)),
      ),
    ];

    const outputFiles = widths.map((width) => `${baseName}-${width}.webp`);

    const previous = cache[relativePath];

    const isUnchanged =
      previous &&
      previous.modified === sourceStats.mtimeMs &&
      previous.size === sourceStats.size &&
      previous.quality === settings.quality &&
      JSON.stringify(previous.widths) === JSON.stringify(widths) &&
      (
        await Promise.all(
          outputFiles.map(async (file) => {
            try {
              await stat(path.join(destinationDirectory, file));
              return true;
            } catch {
              return false;
            }
          }),
        )
      ).every(Boolean);

    if (isUnchanged) {
      console.log(`Skipped: ${relativePath} (already optimized)`);
      continue;
    }

    await mkdir(destinationDirectory, { recursive: true });

    for (const width of widths) {
      const outputPath = path.join(
        destinationDirectory,
        `${baseName}-${width}.webp`,
      );

      const result = await sharp(inputPath)
        .rotate()
        .resize({
          width,
          withoutEnlargement: true,
        })
        .webp({ quality: settings.quality })
        .toFile(outputPath);

      console.log(
        `Optimized: ${relativePath} → ${path.basename(outputPath)} (${result.width}px)`,
      );
    }

    cache[relativePath] = {
      modified: sourceStats.mtimeMs,
      size: sourceStats.size,
      widths,
      quality: settings.quality,
    };
  }
}

await processDirectory(sourceDirectory);

await writeFile(cacheFile, JSON.stringify(cache, null, 2));

console.log("\nImage optimization complete.");
