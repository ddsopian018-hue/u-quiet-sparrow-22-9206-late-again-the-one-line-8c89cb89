import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

/* One concrete morning mishap, punchline last. */
const line =
  "Sorry I'm late — I put both contacts in one eye and spent ten minutes admiring the world in useless, glorious 4K.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
