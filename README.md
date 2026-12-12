# verifier-gate-pattern

A model checking its own work isn't verification. It's an opinion wearing a badge.

This is a minimal, runnable example of the fix: a **producer** agent generates a
deliverable, and a completely separate **verifier** agent checks it against a spec —
receiving *only* the spec and the output, nothing else. No shared context, no access
to the producer's reasoning, no way to know how the answer was arrived at. Pass, fail,
or needs_review — with a defect list, not a vibe.

## The shape

```
task + spec
     │
     ▼
 PRODUCER ──────────► output
                          │
                 (context dropped here)
                          │
                          ▼
                 VERIFIER(spec, output)
                          │
                          ▼
               { verdict, defects[] }
                          │
            ┌─────────────┼─────────────┐
            ▼             ▼             ▼
          pass       needs_review      fail
          SHIP           HOLD          BLOCK
```

## Run it (under a minute, zero external dependencies)

```bash
npm run pass     # clean output           → verdict: pass
npm run review   # technically-correct    → verdict: needs_review
                 # but vague output
npm run fail     # a deliberately broken  → verdict: fail, ships blocked
                 # output
```

Each run prints the producer's output, the verifier's verdict, and the defect list
(if any). Try editing the "bug" branch in `src/producer.mjs` and re-running
`npm run fail` to see the verifier catch a different kind of defect.

## The verdict shape

```json
{ "verdict": "pass" | "needs_review" | "fail", "defects": ["..."] }
```

`pass` ships. `needs_review` holds for a human. `fail` blocks — nothing ships with an
open defect. There's no fourth option where the producer talks the verifier out of it.

## Why this matters

In the system this pattern is drawn from, a meaningful share of the agent roster —
roughly four in ten — exists for exactly one purpose: independently checking another
agent's output before it ships. That ratio isn't incidental. Every time a workflow let
an agent grade its own work, defects that should have been caught made it through. The
fix wasn't "be more careful" — it was removing self-grading as an option entirely.

This repo is that idea, isolated down to the smallest version that still proves it.
