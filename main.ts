import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One funny line about daily life with AI assistants, capped at 140 chars.
const line =
  "I asked AI to remind me to drink water. Now we ignore the reminder together, like coworkers avoiding a meeting.";

const length = [...line].length;
if (!line.trim()) throw new Error("entry line is empty");
if (/[\r\n]/.test(line)) throw new Error("entry line must not contain line breaks");
if (length > 140) throw new Error(`entry line is ${length} chars; the cap is 140`);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true }); // tolerate a not-yet-created output dir
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
console.log(`${target}: ${length} chars`);
