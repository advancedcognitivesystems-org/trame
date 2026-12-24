// trame npm-publish: the newest version the project at hand froze (as its way of freezing says), published on npm through
// the source of the origin npm, unless npm holds it, as the project's way of freezing versions says (since 0.2.0): what
// the version carries and offers, what it is read with and runs with. A project npm does not name, or that froze
// nothing, publishes nothing; nor does a package npm holds no version of, unless the line says it is the first
// (--first), which only a person publishes. Since 0.5.0 the first publication attaches no publisher of trust: npm lets
// one expire unless its workflow publishes within two days, and the workflow has nothing to publish then (trame
// npm-trust attaches it once a version waits for it). A version npm refuses says so, and how its workflow is attached
// again.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishOnNpm } from "../publication"

const body: BodyOf<typeof PublishOnNpm> = ({ project, sources, origins: [, , npm], names, frozen, newest, say, exit, posix, counts, sequences, texts }) => async (req) => {
  const { first } = (req as CommandRequest).body?.options ?? {}
  const { root } = await project.compiled()
  const name = sequences.last(root.split(posix.slash)) ?? root
  const source = sources.find((s) => s.origin === npm)
  if (source === undefined) return { status: exit.failure, body: [say.noSource()] }
  if (names.names[name] === undefined) return { status: exit.success, body: [say.notNamed(name)] }
  const [one, ...others] = await frozen.frozen()
  if (one === undefined) return { status: exit.success, body: [say.noVersion()] }
  const version = newest(one, others)
  const held = source.versions({ project: root, under: texts.empty, name })
  if (held.includes(version)) return { status: exit.success, body: [say.held(name, version)] }
  if (counts.isEmpty(held) && first !== true) return { status: exit.success, body: [say.firstByAPerson(name)] }
  const published = await frozen.published(version)
  try {
    return { status: exit.success, body: [say.published(name, version, source.publish({ name, version, ...published }))] }
  } catch {
    // npm wrote on the terminal why it refused.
    return { status: exit.failure, body: [say.publishRefused(name, version)] }
  }
}

export default body
