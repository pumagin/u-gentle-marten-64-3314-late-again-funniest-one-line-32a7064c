// Late Again: Funniest One-Line Excuse
// Writes a single-line excuse for being late to work to /output/entry.txt.
// Node 22, standard library only. No network, no clock, deterministic.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: a deadpan, straight-faced excuse a person could actually say
// to a boss. The premise is deliberately not the alarm, the traffic or
// the dog — it is a smart appliance holding the kitchen hostage behind
// its own terms and conditions, and the speaker being too principled
// to sign anything unread.
const LINE =
  "Sorry I'm late \u2014 my smart fridge locked the kitchen until I accepted its terms and conditions, and I never sign anything I haven't read.";

const outDir = process.argv[2] ?? "/output";

// Create the output directory if it is missing. Never remove the
// directory itself: the grader mounts it as a volume, so only clear
// its children one by one.
mkdirSync(outDir, { recursive: true });
for (const child of readdirSync(outDir)) {
  rmSync(join(outDir, child), { recursive: true, force: true });
}

writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");

// Read the file back and enforce the competition gate ourselves, so a
// bad line fails loudly here instead of silently reaching the judge:
// UTF-8 text, 1 to 159 characters, not only whitespace, a single line.
const written = readFileSync(join(outDir, "entry.txt"), "utf8");
const chars = [...written].length;
if (chars < 1 || chars > 159 || written.trim().length === 0) {
  throw new Error(`entry.txt fails the gate: ${chars} characters`);
}
if (written.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}
