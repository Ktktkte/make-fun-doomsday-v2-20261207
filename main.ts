import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
// Resolve the entry location relative to this script file itself.
const entryPath = join(scriptDir, "entry.txt");
void entryPath;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The date is the punchline's partner: only Leap Day can foreclose on its own extra day.
const line =
  "February 29, 2028: Leap Day forecloses on the extra 24 hours, and Earth gets evicted.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
