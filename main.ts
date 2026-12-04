// news-image-20261204 entry (Node 22, standard library only).
//
// The entry is the PNG beside this file. This program copies it to the
// grader's output directory, then proves the copy is exact: it re-reads the
// file it just wrote and compares every byte with the source before it
// reports success. The image itself was drawn by draw.py in the work
// directory (PIL, no network, no randomness), so the copy is deterministic.
//
// Local run:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
//   -> out/entry.png, byte-identical to ./entry.png, every run.

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;

// A PNG starts with this 8-byte signature; its IHDR chunk (bytes 16..24)
// holds width and height as big-endian uint32.
const PNG_SIGNATURE = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

function fail(message) {
  console.error(`main.ts: ${message}`);
  process.exit(1);
}

function pngDimensions(buf) {
  if (buf.length < 24 || !buf.subarray(0, 8).equals(PNG_SIGNATURE)) return null;
  if (buf.toString("ascii", 12, 16) !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

function main() {
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = resolve(here, "entry.png");
  if (!existsSync(sourcePath)) fail(`entry.png is missing next to main.ts (${sourcePath})`);

  const image = readFileSync(sourcePath);
  if (image.length > MAX_BYTES) {
    fail(`entry.png is ${image.length} bytes, over the ${MAX_BYTES}-byte cap`);
  }
  const size = pngDimensions(image);
  if (size === null) fail("entry.png is not a PNG with a readable IHDR chunk");
  if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
    fail(`entry.png is ${size.width}x${size.height}, over the ${MAX_SIDE}x${MAX_SIDE} cap`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.png");
  writeFileSync(outPath, image);

  const written = readFileSync(outPath);
  if (!written.equals(image)) {
    fail(`copy check failed: ${outPath} differs from entry.png`);
  }
  // Hash the source too, so the log shows source and output side by side:
  // equal hashes are the visible proof the copy is exact.
  const sourceSha = createHash("sha256").update(image).digest("hex");
  const sha = createHash("sha256").update(written).digest("hex");
  console.log(
    `main.ts: wrote ${outPath} (${size.width}x${size.height}, ${written.length} bytes) — source sha256 ${sourceSha}, output sha256 ${sha}, copy verified byte-identical`,
  );
}

main();
