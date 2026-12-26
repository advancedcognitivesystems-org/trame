// trame npm-publish-all, at the repository's root: npm-publish run in each project of the repository npm names, by the
// launcher each project runs, one after the other in the order the repository decides, the language last, with --first
// when the line says it. It stops at the first that fails, saying where; the projects npm does not name are left
// (since 0.3.0; the projects and their order, ProjectsOnNpm's since 0.5.0).

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishAllOnNpm } from "../publication"

const body: BodyOf<typeof PublishAllOnNpm> = ({ repository, programs, line, long, say, exit, texts }) => async (req) => {
  const { first } = (req as CommandRequest).body?.options ?? {}
  const args = first === true ? [line.one, texts.concat([long.prefix, line.first])] : [line.one]
  for (const p of repository.projects) {
    if ((await programs.run({ program: repository.launcher, args, dir: p.dir, said: say.publishing(p.name) })) !== exit.success) {
      return { status: exit.failure, body: [say.stoppedAt(p.name)] }
    }
  }
  return { status: exit.success, body: [say.publishedAll()] }
}

export default body
