import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One concrete morning mishap, punchline last. */
const line =
  "Sorry I'm late — I put both contacts in one eye and drove here with one eye in glorious 4K and the other buffering.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
