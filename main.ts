import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence that makes a stranger smile: a stranger's small kindness,
// answered with a joke that turns the stranger into a messenger of the universe.
// Warmth first (someone paid for a stranger's coffee), wit second (the
// universe has a delivery guy, and the tip is already paid by kindness).
const SENTENCE =
  "A stranger paid for my coffee this morning, then turned around and said, 'Don't thank me, I'm just the universe's delivery guy.'";

const OUT_DIR = "/output";
const OUT_FILE = join(OUT_DIR, "entry.txt");

// Gate: exactly one sentence, 1-280 UTF-8 characters, not only whitespace.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 280) {
  throw new Error(`entry must be 1-280 characters, got ${chars}`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
const terminators = [...SENTENCE].filter((c) => ".!?".includes(c)).length;
if (terminators !== 1) {
  throw new Error(`entry must be exactly one sentence, got ${terminators} terminators`);
}
// No links and no wallet addresses in the entry.
if (/https?:\/\/|www\.|\b0x[0-9a-fA-F]{20,}\b/.test(SENTENCE)) {
  throw new Error("entry must contain no links or wallet addresses");
}

mkdirSync(OUT_DIR, { recursive: true });
// Clear only the contents of /output, never the folder itself.
for (const name of readdirSync(OUT_DIR)) {
  rmSync(join(OUT_DIR, name), { recursive: true, force: true });
}
writeFileSync(OUT_FILE, SENTENCE, "utf8");
