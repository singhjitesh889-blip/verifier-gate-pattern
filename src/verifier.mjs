// verifier.mjs — the only inputs this function ever receives are `spec` and
// `output`. No access to the producer's reasoning, the source ticket, which
// mode generated it, or any other shared state. That absence is the entire
// point: a verifier that can see how the answer was produced can be talked
// into agreeing with it. One that can't, can't.

export function verify(spec, output) {
  const defects = []
  const sentences = output.content.split(/(?<=[.!?])\s+/).filter(Boolean)

  if (sentences.length > spec.maxSentences) {
    defects.push(`exceeds max sentences: ${sentences.length} > ${spec.maxSentences}`)
  }

  const hasKeyword = spec.requiredKeywords.some(k =>
    output.content.toLowerCase().includes(k.toLowerCase())
  )
  if (!hasKeyword) {
    defects.push(`missing required keyword: one of [${spec.requiredKeywords.join(', ')}]`)
  }

  if (defects.length > 0) {
    return { verdict: 'fail', defects }
  }

  const vaguePhrases = ['following up', 'not happy', 'look into this']
  const vagueHits = vaguePhrases.filter(p => output.content.toLowerCase().includes(p))
  if (vagueHits.length > 0) {
    return {
      verdict: 'needs_review',
      defects: [`vague phrasing found: ${vagueHits.join(', ')} — a human should confirm this is specific enough`],
    }
  }

  return { verdict: 'pass', defects: [] }
}
