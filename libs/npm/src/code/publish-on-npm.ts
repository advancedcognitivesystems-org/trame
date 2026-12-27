// trame npm-publish: the newest version the project at hand froze (as its way of freezing says), published on npm through
// the source of the origin npm, unless npm holds it, as the project's way of freezing versions says (since 0.2.0): what
// the version carries and offers, what it is read with and runs with. A project npm does not name, or that froze
// nothing, publishes nothing; nor does a package npm holds no version of, unless the line says it is the first
// (--first), which only a person publishes. Since 0.5.0 the first publication attaches no publisher of trust: npm lets
// one expire unless its workflow publishes within two days, and the workflow has nothing to publish then (trame
// npm-trust attaches it once a version waits for it). A version npm refuses says so, and how its workflow is attached
// again. npm's first publication of a package leaves its placeholder for staged publishing, which --first deprecates
// once, the version published or held (since 0.5.1). A person publishes the first version alone: once npm holds one,
// --first leaves the newest to the workflow, which publishes it by trusted publishing (since 0.5.2).

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { PublishOnNpm } from "../publication"

const body: BodyOf<typeof PublishOnNpm> = ({ project, sources, origins: [, , npm], names, frozen, newest, cli, placeholder, say, exit, detailed, line, posix, counts, sequences, texts }) => async (req) => {
  const { first, [line.dryRun]: dryRun } = (req as CommandRequest).body?.options ?? {}
  const { root } = await project.compiled()
  const name = sequences.last(root.split(posix.slash)) ?? root
  const source = sources.find((s) => s.origin === npm)
  if (source === undefined) return { status: exit.failure, body: [say.noSource()] }
  const onNpm = names.names[name]
  if (onNpm === undefined) return { status: exit.success, body: [say.notNamed(name)] }
  const [one, ...others] = await frozen.frozen()
  if (one === undefined) return { status: exit.success, body: [say.noVersion()] }
  const version = newest(one, others)
  const held = source.versions({ project: root, under: texts.empty, name })
  const none = counts.isEmpty(held)
  if (none && first !== true) return { status: exit.success, body: [say.firstByAPerson(name)] }
  let said = held.includes(version) ? say.held(name, version) : say.leftToTheWorkflow(name, version)
  const publishes = !held.includes(version) && (none || first !== true)
  // As a dry run (since 0.6.0): what it would publish and deprecate, nothing done; a change waiting is said by its status.
  if (dryRun === true) {
    const deprecates = first === true && cli.versions(onNpm).includes(placeholder.stage) && !cli.deprecated(onNpm, placeholder.stage)
    const would = [...(publishes ? [say.wouldPublish(name, version)] : []), ...(deprecates ? [say.wouldDeprecate(onNpm, placeholder.stage)] : [])]
    return counts.isEmpty(would) ? { status: exit.success, body: [said] } : { status: detailed.changes, body: would }
  }
  if (publishes) {
    const published = await frozen.published(version)
    try {
      said = say.published(name, version, source.publish({ name, version, ...published }))
    } catch {
      // npm wrote on the terminal why it refused.
      return { status: exit.failure, body: [say.publishRefused(name, version)] }
    }
  }
  if (first !== true || !cli.versions(onNpm).includes(placeholder.stage) || cli.deprecated(onNpm, placeholder.stage)) return { status: exit.success, body: [said] }
  return cli.deprecate(onNpm, placeholder.stage, say.placeholderMessage())
    ? { status: exit.success, body: [said, say.placeholderDeprecated(onNpm, placeholder.stage)] }
    : { status: exit.failure, body: [said, say.placeholderRefused(onNpm, placeholder.stage)] }
}

export default body
