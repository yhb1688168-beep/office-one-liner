import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One joke about office life, turning on a meeting (max 280 chars).
// Revised: "confirming" + "booking a follow-up" tightens the punchline —
// the meeting exists only to confirm nothing happened, then spawns another.
const entry =
  "Our daily standup is the only meeting where fifteen people spend thirty minutes confirming that nobody has done anything since yesterday's standup — then booking a follow-up to discuss it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
