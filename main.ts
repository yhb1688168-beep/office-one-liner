import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One joke about office life, turning on a meeting (max 280 chars).
// Revised: "discovering" lands the punchline on the standup itself.
const entry =
  "Our daily standup is the only meeting where fifteen people spend thirty minutes discovering that nobody has done anything since yesterday's standup — then schedule a follow-up to discuss it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
