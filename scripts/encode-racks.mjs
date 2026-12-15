// Run from the project root after rendering the three views in Blender.
import { join } from "node:path";
import sharp from "sharp";

const source = process.argv[2] ?? "coverage/studio";
await sharp(join(source, "rack-000.png"))
  .webp({ quality: 90, effort: 6 })
  .toFile("public/media/racks.webp");
await sharp(join(source, "close", "rack-000.png"))
  .webp({ quality: 85, effort: 6 })
  .toFile("src/components/home/rack/detail.webp");

// Blender's border starts at (330, 320) in the 1500 × 1000 camera frame.
// Store just the moving region. Frame zero is supplied by the full still.
const width = 400;
const height = 660;
const columns = 6;
const rows = 5;
const tiles = [];
for (let i = 0; i < columns * rows; i++) {
  const name = `rack-${String(i + 1).padStart(3, "0")}.png`;
  const input = await sharp(join(source, "slides", name))
    .extract({ left: 30, top: 20, width, height })
    .toBuffer();
  tiles.push({ input, left: (i % columns) * width, top: Math.floor(i / columns) * height });
}

await sharp({ create: { width: width * columns, height: height * rows, channels: 3, background: "black" } })
  .composite(tiles)
  .avif({ quality: 55, effort: 5, chromaSubsampling: "4:2:0" })
  .toFile("public/media/rack-trays.avif");
