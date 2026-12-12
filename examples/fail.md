# Example — deliberately broken, verdict: fail

Run: `npm run fail`

**Producer output:**
> Priya wrote in about their order. They are not happy. Please look into this as soon as possible and get back to them today.

**Verifier verdict:**
```json
{
  "verdict": "fail",
  "defects": [
    "exceeds max sentences: 3 > 2",
    "missing required keyword: one of [refund]"
  ]
}
```

The producer drifted from the spec — too long, and it dropped the one keyword that
made the summary useful. The verifier catches both without ever knowing *why* the
producer wrote what it wrote. It only had the spec and the output. That was enough.
