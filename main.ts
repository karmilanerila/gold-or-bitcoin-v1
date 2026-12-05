// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
// Writes the single-line entry to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Stdlib only, deterministic: same input, same bytes, every run.

import { writeFileSync, readFileSync, mkdirSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold wins: when it fell 32% from its peak, central banks bought 321 tonnes; when Bitcoin fell, its ETFs sold $6.2 billion.";

function main(): void {
  // Enforce the sealed gate locally before writing: UTF-8 text,
  // 1 to 140 characters, a single line, not only whitespace.
  const chars = [...ENTRY];
  if (chars.length < 1 || chars.length > 140) {
    throw new Error(`entry is ${chars.length} chars, must be 1-140`);
  }
  if (ENTRY.includes("\n") || ENTRY.trim().length === 0) {
    throw new Error("entry must be a single non-blank line");
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, ENTRY, { encoding: "utf8" });
  chmodSync(target, 0o644);
  // Read back and confirm the bytes on disk are exactly the entry.
  const written = readFileSync(target, { encoding: "utf8" });
  if (written !== ENTRY) {
    throw new Error("entry.txt on disk does not match the entry");
  }
}

main();
