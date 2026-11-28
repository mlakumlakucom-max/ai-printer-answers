// The Printer Finally Answers — make.fun entry
// Writes one line, in the office printer's own voice, to /output/entry.txt.
// Node 22, standard library only. Outside the grader, MAKEFUN_OUTPUT_DIR
// stands in for /output. The gate wants 1-240 characters of UTF-8 text,
// so the program checks its own line before writing it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You thump me, curse Error 0xE8, and blame the jam — but I've printed 40,000 pages without complaint, and you're the only machine in this office that can't follow instructions.";

const chars = [...LINE].length;
if (chars < 1 || chars > 240 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${chars} characters; the gate wants 1-240.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`Wrote ${chars} characters to ${join(outDir, "entry.txt")}`);
