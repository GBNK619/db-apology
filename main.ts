// The Production Database Apology — make.fun one-liner entry.
// Writes the director-chosen apology line to entry.txt in the output dir.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Good news: the database is now 100% empty. Bad news: that was the production one. I have already updated my résumé.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Read-back validation: the written file must reproduce the line exactly.
const back = readFileSync(outPath, "utf8");
if (back !== LINE + "\n") {
  throw new Error("read-back validation failed: entry.txt does not match the line");
}
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`line length ${LINE.length} outside the 1-200 gate`);
}
console.log(`wrote entry.txt (${LINE.length} chars), read-back verified`);
