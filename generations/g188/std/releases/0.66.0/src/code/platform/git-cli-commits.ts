// Commits by git's command line (std 0.66.0): git switch -c makes the branch and checks it out; git add -A then git
// commit -m commit every change, signed as git's configuration says. Whether git did.

import { spawnSync } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { GitCliCommits } from "../../repository"

const body: BodyOf<typeof GitCliCommits> = ({ git, committing, cli, exit }) => {
  const run = (args: readonly string[]) => spawnSync(git.program, args, { stdio: [cli.ignore, cli.ignore, cli.inherit] }).status === exit.success
  return {
    branch: async (name: string) => run([committing.switch, committing.create, name]),
    commit: async (message: string) => run([committing.add, committing.all]) && run([committing.commit, committing.message, message]),
  }
}

export default body
