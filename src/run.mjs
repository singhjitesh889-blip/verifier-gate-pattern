#!/usr/bin/env node
import { produce } from './producer.mjs'
import { verify } from './verifier.mjs'

const spec = {
  taskId: 'ticket-1',
  maxSentences: 2,
  requiredKeywords: ['refund'],
}

const arg = (process.argv[2] || '--clean').replace(/^--/, '')
if (!['clean', 'bug', 'ambiguous'].includes(arg)) {
  console.error('Usage: node src/run.mjs --clean | --bug | --ambiguous')
  process.exit(2)
}

const output = produce(spec.taskId, arg)

// The verifier NEVER sees `arg`, the raw ticket, or how the producer got here.
// It sees exactly what a human reviewer would see: the spec, and the deliverable.
const result = verify(spec, { content: output.content })

console.log('--- PRODUCER OUTPUT ---')
console.log(output.content)
console.log()
console.log('--- VERIFIER VERDICT ---')
console.log(`verdict: ${result.verdict}`)
if (result.defects.length) {
  console.log('defects:')
  result.defects.forEach(d => console.log(`  - ${d}`))
}
console.log()
console.log(
  result.verdict === 'pass' ? '✓ SHIP' :
  result.verdict === 'needs_review' ? '⚑ HOLD — route to human' :
  '✗ BLOCKED — do not ship'
)

process.exit(result.verdict === 'fail' ? 1 : 0)
