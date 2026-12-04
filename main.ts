import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const botDir = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

const raw = readFileSync(join(botDir, "entry.txt"), "utf8");
const entry = raw.endsWith("\n") ? raw.slice(0, -1) : raw;
if (entry.includes("\n") || entry.length < 1 || entry.length > 130 || entry.trim().length === 0) {
  throw new Error("entry.txt must be a single line of 1-130 characters");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), raw);
