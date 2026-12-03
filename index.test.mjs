import assert from "node:assert/strict"
import { test } from "node:test"
import { apply } from "./index.mjs"

test("apply registers the answer style section", () => {
  const sections = []
  apply({ systemPrompt: { section: (value) => sections.push(value) } })

  assert.equal(sections[0].name, "ai-short-answer-instructions")
  assert.match(sections[0].text, /shortest complete answer/)
  assert.match(sections[0].text, /asks for detail/)
})
