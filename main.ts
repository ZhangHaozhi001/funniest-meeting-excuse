// The Funniest Excuse for Skipping a Meeting - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Skipping today: the agenda could have been an email, so I'm attending this meeting as an email instead.";

// Self-check before writing: the bounty gate is 1-140 characters of text.
if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(`entry length ${ENTRY.length} is outside the 1-140 gate`);
}
// The entry must be printable ASCII only, so the character count the gate
// sees is exactly the byte count on disk.
if (!/^[\x20-\x7E]+$/.test(ENTRY)) {
  throw new Error("entry must be printable ASCII only");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, "entry.txt");
writeFileSync(file, ENTRY, "utf8");

// Read back and verify the bytes on disk are exactly the entry, character
// for character - a silent write truncation must fail loudly, not score 0.
if (readFileSync(file, "utf8") !== ENTRY) {
  throw new Error("read-back mismatch: written file differs from ENTRY");
}
