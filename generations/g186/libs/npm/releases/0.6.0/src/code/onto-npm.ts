// trame npm-onboard, at the repository's root (since 0.6.0): in each project of the repository npm names, in the order
// ProjectsOnNpm gives, the language last, npm-publish --first then npm-trust, by the launcher each project runs: each
// does only what is left. It stops at the first that fails, saying where. As a dry run, each is given the option and
// says what it would do; nothing is done, and the command's status says whether a change waits anywhere.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { OntoNpm } from "../publication"

const body: BodyOf<typeof OntoNpm> = ({ repository, programs, publication, trust, line, long, say, exit, detailed, texts }) => async (req) => {
  const { [line.dryRun]: dryRun } = (req as CommandRequest).body?.options ?? {}
  const option = (name: string) => texts.concat([long.prefix, name])
  const asked = dryRun === true ? [option(line.dryRun)] : []
  const steps = [[publication.one, option(publication.first), ...asked], [trust.one, ...asked]]
  let waits = false
  for (const p of repository.projects) {
    for (const args of steps) {
      const status = await programs.run({ program: repository.launcher, args, dir: p.dir, said: say.onboarding(p.name) })
      if (status !== exit.success && status !== detailed.changes) return { status: exit.failure, body: [say.stoppedAt(p.name)] }
      waits ||= status === detailed.changes
    }
  }
  if (dryRun !== true) return { status: exit.success, body: [say.onNpm()] }
  return waits ? { status: detailed.changes, body: [say.wouldChange()] } : { status: exit.success, body: [say.nothingToChange()] }
}

export default body
