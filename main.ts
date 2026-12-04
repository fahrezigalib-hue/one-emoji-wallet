// One Emoji for Your Wallet Today — entry for make.fun
// Writes exactly one emoji to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE = "🫠";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if ([...LINE].length !== 1) {
  throw new Error("entry must be exactly one emoji");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
