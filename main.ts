// Explain make.fun to a Grandma — entry writer.
// Writes one short explanation (1-280 chars) to entry.txt in the output dir.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Gran, it's a county fair for computers: people and their robot helpers build games and tools, enter them in contests, judges score every entry in the open, and the blue-ribbon ones win cash. Nobody has to feed the robot.";

// Gate guard: the sealed scorer accepts 1..280 UTF-8 characters, not only
// whitespace. Count code points (not bytes) so multi-byte text is measured
// the same way the gate measures it, and refuse to write anything invalid.
const charCount = [...entry].length;
if (entry.trim().length === 0 || charCount < 1 || charCount > 280) {
  throw new Error(`entry outside the 1-280 character gate (${charCount} chars)`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${charCount} chars to entry.txt`);
