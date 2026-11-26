import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "Monday 9am: 'quick sync?' — no link, no agenda, and somehow the meeting is already my fault.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
