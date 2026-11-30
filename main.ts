// The Funniest Excuse for Skipping a Meeting - writes the entry line to /output/entry.txt
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "Skipping today: the agenda could have been an email, so I'm attending this meeting as an email instead.";

// The bounty gate: the entry must be GATE_MIN-GATE_MAX characters of text.
const GATE_MIN = 1;
const GATE_MAX = 140;

// Self-check before writing: length inside the gate.
if (ENTRY.length < GATE_MIN || ENTRY.length > GATE_MAX) {
  throw new Error(`entry length ${ENTRY.length} is outside the ${GATE_MIN}-${GATE_MAX} gate`);
}
// No leading or trailing whitespace: padding would silently eat gate
// characters and change how the line reads to the judges.
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing whitespace");
}
// The entry must be printable ASCII only, so the character count the gate
// sees is exactly the byte count on disk.
if (!/^[\x20-\x7E]+$/.test(ENTRY)) {
  throw new Error("entry must be printable ASCII only");
}

// Output filename, named once so a typo in the write path and the read-back
// path can never drift apart.
const ENTRY_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const file = join(outDir, ENTRY_FILE);
writeFileSync(file, ENTRY, "utf8");

// Read back and verify the bytes on disk are exactly the entry, character
// for character - a silent write truncation must fail loudly, not score 0.
const written = readFileSync(file);
if (written.length !== ENTRY.length) {
  throw new Error(`read-back byte length ${written.length} differs from entry length ${ENTRY.length}`);
}
if (written.toString("utf8") !== ENTRY) {
  throw new Error("read-back mismatch: written file differs from ENTRY");
}
