// writtenBy('Closegamer', 2026)
// Short answers by default. Full detail only when the user asks for it.

const INSTRUCTION = `Answer style (ai-short-answer):
- Default to the shortest complete answer: 1-3 sentences, or a short numbered list.
- Put the result first. No preamble, no restating the question, no recap of steps already shown.
- After finishing work, report only what changed and what is next.
- Keep code, commands, error text, file paths, and safety warnings complete. Never elide them.
- When the user asks for detail ("explain", "why", "how", "in detail", "more", "expand", "step by step"), answer that reply in full detail. An explicit request for detail overrides the default brevity.`

export const name = "ai-short-answer"
export const inject = ["systemPrompt"]

export function apply(ctx) {
  ctx.systemPrompt.section({
    name: "ai-short-answer-instructions",
    order: 960,
    text: INSTRUCTION,
  })
}
