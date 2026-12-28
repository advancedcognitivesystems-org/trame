// Git's configuration written in the repository (std 0.65.0): a variable set by git config --local where the command
// runs, never the person's own configuration; whether git set it.

import { spawnSync } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { GitConfigWrittenLocally } from "../../repository"

const body: BodyOf<typeof GitConfigWrittenLocally> = ({ git, config, cli, exit }) => ({
  write: (name: string, value: string) =>
    spawnSync(git.program, [config.config, config.local, name, value], { stdio: [cli.ignore, cli.ignore, cli.ignore] }).status === exit.success,
})

export default body
