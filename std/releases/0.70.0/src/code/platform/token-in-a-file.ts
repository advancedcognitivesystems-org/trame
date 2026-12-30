// A token a file holds (std 0.63.0): read at its path from the person's home (an absolute path as it is), its spaces
// and lines left out; a file that others than its owner may read, or that holds nothing, gives none, saying why.

import { readFileSync, statSync } from "node:fs"
import { homedir } from "node:os"
import { resolve } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { TokenInAFile } from "../../repository"

const body: BodyOf<typeof TokenInAFile> = ({ lives, modes, encodings, counts, say }) => {
  const [file] = lives
  return {
    place: String(file),
    renews: false,
    read: async (_platform: string, at: string | undefined) => {
      if (at === undefined) return { why: say.fileUnsaid() }
      const path = resolve(homedir(), at)
      try {
        if ((statSync(path).mode & modes.othersBits) !== counts.zero) return { why: say.fileOpen(path) }
        const token = readFileSync(path, encodings.utf8).trim()
        return token ? { token } : { why: say.fileEmpty(path) }
      } catch {
        return { why: say.fileMissing(path) }
      }
    },
  }
}

export default body
