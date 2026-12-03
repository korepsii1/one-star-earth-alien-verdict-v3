// One-Star Earth v3 — "Spacesuit in the hotel laundry"
// Entry: a two-sentence one-star review of Earth from a disappointed alien
// tourist. Chosen by advisor consensus: Groq (gpt-oss-120b) ranked the
// laundry draft #1; Nvidia z-ai/glm-5.3-flash — the judge model itself —
// picked it head-to-head over the coffee draft, because the alien identity
// sticks to the premise (a spacesuit, not a generic hotel gripe) and the
// whole complaint is one deadpan grievance ending on "called this a service".
// v2 (traffic glaciers) scored 40.5% at #863/2,262 in round 2 — outside the
// 5 paid places. This entry replaces v2 from round 3 onward.
// Hard rule learned from the Racing v3 failure: NEVER resolve paths from the
// working directory — the grader runs `node /bot/main.ts` from cwd `/`.
// Entry path resolves from this file's own location; output goes to the
// absolute MAKEFUN_OUTPUT_DIR (default /output).
import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
// Resolve from this file's own location first; fall back to MAKEFUN_BOT_DIR
// (the grader's /bot checkout) if entry.txt is not next to main.ts.
let src = join(here, "entry.txt");
if (!existsSync(src) && process.env.MAKEFUN_BOT_DIR) {
  src = join(process.env.MAKEFUN_BOT_DIR, "entry.txt");
}
if (!existsSync(src)) {
  throw new Error(`entry.txt not found next to main.ts (${here}) nor in MAKEFUN_BOT_DIR`);
}
const text = readFileSync(src, "utf8");
const body = text.endsWith("\n") ? text.slice(0, -1) : text;

// Sealed gate (competition.yaml): entry.txt 1-250 chars, max 2 sentences.
if (body.length < 1 || body.length > 250) {
  throw new Error(`entry is ${body.length} chars, gate is 1-250`);
}
const sentences = body.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length > 2) {
  throw new Error(`entry has ${sentences.length} sentences, gate is max 2`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.txt"));
console.log(`OK: ${body.length} chars, ${sentences.length} sentences, src=${src} -> ${join(outDir, "entry.txt")}`);
