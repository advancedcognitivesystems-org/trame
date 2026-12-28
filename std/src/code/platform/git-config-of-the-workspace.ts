// Git's configuration of the workspace (std 0.64.0): a variable read by git config --get where the command runs, the
// repository's own configuration over the person's; nothing when it is not set, or git cannot be run.

import { execFileSync } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { GitConfigOfTheWorkspace } from "../../repository"

const body: BodyOf<typeof GitConfigOfTheWorkspace> = ({ git, config, cli, encodings }) => ({
  get: (name: string) => {
    try {
      const value = execFileSync(git.program, [config.config, config.get, name], { encoding: encodings.utf8 as BufferEncoding, stdio: [cli.ignore, cli.pipe, cli.ignore] }).trim()
      return value || undefined
    } catch {
      return undefined
    }
  },
})

export default body
