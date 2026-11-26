// Entry for "Make the AI Judge Laugh" (make.fun).
// Writes one original line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// then reads it back to prove the round trip. Dependency-free, Node 22.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Our team-building exercise is a spreadsheet where we rank each other's enthusiasm for spreadsheets.";

const MAX_CODE_POINTS = 200;

function codePoints(s) {
  return [...s].length;
}

function main() {
  const trimmed = ENTRY.trim();
  if (trimmed.length === 0) throw new Error("entry is empty");
  if (trimmed.includes("\n") || trimmed.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  const n = codePoints(trimmed);
  if (n < 1 || n > MAX_CODE_POINTS) {
    throw new Error(`entry is ${n} code points, must be 1-${MAX_CODE_POINTS}`);
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, trimmed, "utf8");
  const roundTrip = readFileSync(outPath, "utf8");
  if (roundTrip !== trimmed) throw new Error("round-trip mismatch");
  console.log(`wrote ${n} code points to ${outPath}`);
}

main();
