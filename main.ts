// The Cat Clearly Did Not Knock Over That Mug
// Copies the square cat picture next to this file to entry.png in the
// output directory, where the grader looks for it.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The scene: one chubby orange tabby, paws neatly together, wide innocent
// eyes; one tipped mug, one coffee puddle, one damning paw print. The cat
// maintains it was never anywhere near the desk.
const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "cat.png"), join(outDir, "entry.png"));
console.log("entry.png written: one very innocent cat.");
