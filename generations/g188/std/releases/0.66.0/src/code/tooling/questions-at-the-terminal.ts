// A question asked at the terminal the command runs in (std 0.61.0): read from it, yes as the answers that say so,
// anything else no. Without a terminal (a runner, a pipe), nobody answers, and nothing is asked.

import { createInterface } from "node:readline"
import type { BodyOf } from "#trame/kernel"
import type { QuestionsAtTheTerminal } from "../../tooling"

const body: BodyOf<typeof QuestionsAtTheTerminal> = ({ yes, say }) => ({
  ask: async (question: string) => {
    if (process.stdin.isTTY !== true) return undefined
    const lines = createInterface({ input: process.stdin, output: process.stdout })
    const answer = await new Promise<string>((done) => lines.question(question + say.howToAnswer(), done))
    lines.close()
    return yes.includes(answer.trim().toLowerCase())
  },
})

export default body
