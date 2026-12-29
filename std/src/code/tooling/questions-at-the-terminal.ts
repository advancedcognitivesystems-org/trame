// A question asked at the terminal the command runs in (std 0.61.0): read from it, yes as the answers that say so,
// anything else no. A secret (std 0.68.0) is read in raw mode, key by key, never shown: Enter ends it, Ctrl-C or Ctrl-D
// gives up, Backspace takes back a character. Without a terminal (a runner, a pipe), nobody answers, and nothing is asked.

import { createInterface } from "node:readline"
import { EOL } from "node:os"
import type { BodyOf } from "#trame/kernel"
import type { QuestionsAtTheTerminal } from "../../tooling"

const body: BodyOf<typeof QuestionsAtTheTerminal> = ({ yes, keys, events, encodings, texts, counts, say }) => ({
  ask: async (question: string) => {
    if (process.stdin.isTTY !== true) return undefined
    const lines = createInterface({ input: process.stdin, output: process.stdout })
    const answer = await new Promise<string>((done) => lines.question(question + say.howToAnswer(), done))
    lines.close()
    return yes.includes(answer.trim().toLowerCase())
  },
  secret: (prompt: string) => {
    if (process.stdin.isTTY !== true) return Promise.resolve(undefined)
    process.stdout.write(prompt)
    process.stdin.setRawMode(true)
    process.stdin.resume()
    return new Promise<string | undefined>((done) => {
      let typed: string = texts.empty
      const end = (value: string | undefined) => {
        process.stdin.removeListener(events.data, read)
        process.stdin.setRawMode(false)
        process.stdin.pause()
        process.stdout.write(EOL)
        done(value)
      }
      const read = (chunk: Buffer) => {
        for (const key of chunk.toString(encodings.utf8 as BufferEncoding)) {
          if (key === keys.enter || key === keys.newline) return end(typed)
          if (key === keys.interrupt || key === keys.endOfInput) return end(undefined)
          typed = key === keys.erase ? typed.slice(counts.zero, typed.length - counts.one) : texts.concat([typed, key])
        }
      }
      process.stdin.on(events.data, read)
    })
  },
})

export default body
