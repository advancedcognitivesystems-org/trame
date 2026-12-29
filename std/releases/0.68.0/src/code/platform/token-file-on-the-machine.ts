// The files tokens live in, on the machine (std 0.68.0): at their paths from the person's home, written with the mode
// only their owner reads and writes, the directories they are in made only their owner opens.

import { existsSync, mkdirSync, writeFileSync } from "node:fs"
import { homedir } from "node:os"
import { dirname, resolve } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { TokenFileOnTheMachine } from "../../repository"

const body: BodyOf<typeof TokenFileOnTheMachine> = ({ modes }) => ({
  holds: (at: string) => existsSync(resolve(homedir(), at)),
  write: (at: string, token: string) => {
    const path = resolve(homedir(), at)
    try {
      mkdirSync(dirname(path), { recursive: true, mode: modes.directory })
      writeFileSync(path, token, { mode: modes.file })
      return true
    } catch {
      return false
    }
  },
})

export default body
