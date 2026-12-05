// Green Checks, Broken Everything — entry writer.
// Deterministic: no randomness, no clock, no network at run time.
// Writes the entry to <outputDir>/entry.txt, defaulting to /output.
// Usage: node main.ts [outputDir]
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "All checks passed: I tested the mock, the mock works perfectly, and the real app was never invited.";

const outDir = process.argv[2] ?? process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
