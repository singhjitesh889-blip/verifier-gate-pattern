// producer.mjs — generates a deliverable for a task.
// Knows the task and the source material. Does NOT know the exact spec the
// verifier will check against — that asymmetry is intentional, it's what a
// real producer agent looks like: it's trying to do the job, not pass a test.

const tickets = {
  'ticket-1': {
    customer: 'Priya',
    raw: "Hi, I ordered on the 3rd and it's been 12 days with no refund even though I cancelled within the window. Please help, this is my second email.",
  },
}

export function produce(taskId, mode = 'clean') {
  const ticket = tickets[taskId]
  if (!ticket) throw new Error(`unknown taskId: ${taskId}`)

  if (mode === 'bug') {
    // Deliberately violates the spec: drops the required keyword, runs to 3 sentences.
    return {
      taskId,
      content: `${ticket.customer} wrote in about their order. They are not happy. Please look into this as soon as possible and get back to them today.`,
    }
  }

  if (mode === 'ambiguous') {
    // Technically satisfies the letter of the spec, but vague enough a human should look.
    return {
      taskId,
      content: `${ticket.customer} is following up again about a delayed refund; they've asked twice now.`,
    }
  }

  // Clean case
  return {
    taskId,
    content: `${ticket.customer}'s refund is 12 days overdue on an order cancelled within the window.`,
  }
}
