# One-Star Earth v3 — builder notes

## Entry final
> "I put my spacesuit in the hotel laundry and it came back smaller, warmer, and smelling of someone else's holiday. The front desk called this a service — one star."

- 162 characters (measured with `wc -m` / node: body without trailing newline), 2 sentences, 1 line + trailing newline.
- Gate (competition.yaml): entry.txt 1–250 chars, max 2 sentences — PASS.
- Banned: gravity (v1 used it, R1 51.0%, #877/1,865).

## Why this line
- v2 failed: traffic-glaciers complaint, R2 40.5%, rank #863 of 2,262 — outside top 5.
- Advisor consensus: Groq (openai/gpt-oss-120b) ranked the laundry draft #1.
- Nvidia z-ai/glm-5.3-flash — the judge model itself — picked laundry head-to-head over the coffee draft: the alien identity sticks to the premise (a spacesuit, not a generic hotel gripe) and the whole complaint is one deadpan grievance ending on "called this a service".
- Judge brief, in order: alien POV first; fresh-eyes complaint about hotel / customs / transport; one specific vivid grievance; deadpan, not shouting; max two sentences, closing on a publishable verdict.

## Files
- main.ts — copies entry.txt to $MAKEFUN_OUTPUT_DIR (default /output), self-checks the 1–250 char / max-2-sentence gate. Paths resolve from this file's own location, never from cwd (Racing v3 lesson: grader runs `node /bot/main.ts` from cwd `/`), with MAKEFUN_BOT_DIR as fallback if entry.txt is not next to main.ts.
- entry.txt — the entry, with trailing newline.
- README.md — 3 make.fun badges (repo one-star-earth-alien-verdict-v3) + rationale.
- package.json / .makefun/owner.json — single-line JSON, no trailing newline.

## Verification (3 Des 2026, ~18:10 WIB)
- `node main.ts` from cwd `/` with MAKEFUN_OUTPUT_DIR=/tmp/... → OK, 162 chars, 2 sentences; output entry.txt byte-identical to repo entry.txt.
- Fallback test: main.ts alone in /tmp/fake-bot (no entry.txt beside it), MAKEFUN_BOT_DIR=repo-v3 → resolves entry.txt via fallback, output byte-identical.
- Default test: no MAKEFUN_OUTPUT_DIR → writes /output/entry.txt, byte-identical.
- `node --check main.ts` — OK.
