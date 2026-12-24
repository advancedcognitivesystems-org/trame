// trame npm-trust-all, at the repository's root (since 0.5.0): npm-trust run in each project of the repository npm
// names, by the launcher each project runs, in the order ProjectsOnNpm gives, the language last. It stops at the first
// that fails, saying where.

import type { BodyOf } from "#trame/kernel"
import type { TrustAllOnNpm } from "../publication"

const body: BodyOf<typeof TrustAllOnNpm> = ({ repository, programs, line, say, exit }) => async () => {
  for (const p of repository.projects) {
    if ((await programs.run({ program: repository.launcher, args: [line.one], dir: p.dir, said: say.trusting(p.name) })) !== exit.success) {
      return { status: exit.failure, body: [say.stoppedAt(p.name)] }
    }
  }
  return { status: exit.success, body: [say.trustedAll()] }
}

export default body
