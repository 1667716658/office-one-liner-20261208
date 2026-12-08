import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "My calendar said 'free time,' so my boss booked a meeting to ask why I had it.";
const cap = 280;

if (entry.includes("\n") || entry.includes("\r")) {
  throw new Error("Entry must be a single line.");
}
if ([...entry].length > cap) {
  throw new Error(`Entry exceeds ${cap} characters: ${[...entry].length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry + "\n", "utf8");
console.log(entry);
console.log(`Characters: ${[...entry].length}/${cap}`);
