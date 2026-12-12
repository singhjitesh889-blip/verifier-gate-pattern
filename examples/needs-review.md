# Example — technically-correct but vague, verdict: needs_review

Run: `npm run review`

**Producer output:**
> Priya is following up again about a delayed refund; they've asked twice now.

**Verifier verdict:**
```json
{
  "verdict": "needs_review",
  "defects": ["vague phrasing found: following up — a human should confirm this is specific enough"]
}
```

This technically satisfies the spec — one sentence, contains "refund" — but the
verifier's vague-phrasing check catches a pattern that's passed the letter of the
rule without the substance. It doesn't block, because it isn't provably wrong. It
also doesn't ship silently. It holds for a human.
