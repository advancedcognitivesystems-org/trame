// trame npm-trust (since 0.5.0): the workflow that publishes the package at hand on npm, attached again when npm refused
// it. npm lets a publisher of trust expire unless its workflow publishes within two days of it being attached, and
// lists it expired as in force: when the newest version the project froze waits for its workflow (npm holds it not)
// and the workflow's newest run failed, each publisher npm lists for the package is taken off, the workflow the
// project's graph declares (its own artefact that runs its shipment to npm) is attached again, then the run's failed
// jobs run again, within the two days. Nothing waits, nothing is done: a publisher attached then would expire before a
// version came. A person's, logged in to npm: npm asks a second factor, and GitHub's command line runs the run again
// with the person's login. Runs GitHub's command line cannot read fail the command, saying what it needs (since 0.5.3).

import { ArtifactEdge, ArtifactField, KindName, ShipmentField } from "#trame/kernel"
import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { TrustOnNpm } from "../publication"

const body: BodyOf<typeof TrustOnNpm> = ({ project, sources, origins: [, , npm], names, frozen, newest, cli, runs, say, exit, detailed, line, posix, counts, sequences, texts }) => async (req) => {
  const { [line.dryRun]: dryRun } = (req as CommandRequest).body?.options ?? {}
  const { root, graph } = await project.compiled()
  const name = sequences.last(root.split(posix.slash)) ?? root
  const source = sources.find((s) => s.origin === npm)
  if (source === undefined) return { status: exit.failure, body: [say.noSource()] }
  const onNpm = names.names[name]
  if (onNpm === undefined) return { status: exit.success, body: [say.notNamed(name)] }
  const workflow = graph.all(KindName.artifact).where((v) => v.library === undefined)
    .where((v) => graph.from(v).out(ArtifactEdge.runs).where((s) => s.field(ShipmentField.target) === npm).exists()).first()
  if (workflow === undefined) return { status: exit.success, body: [say.noWorkflow(onNpm)] }
  const file = String(sequences.last(String(workflow.field(ArtifactField.path)).split(posix.slash)))
  const [one, ...others] = await frozen.frozen()
  if (one === undefined) return { status: exit.success, body: [say.noVersion()] }
  const version = newest(one, others)
  const held = source.versions({ project: root, under: texts.empty, name })
  if (counts.isEmpty(held)) return { status: exit.success, body: [say.firstByAPerson(onNpm)] }
  if (held.includes(version)) return { status: exit.success, body: [say.nothingWaiting(onNpm, version)] }
  // The repository as GitHub names it, its owner and its name: the last two steps of where it is.
  const [called, owner] = [...names.repository.split(posix.slash)].reverse()
  const repository = [owner, called].join(posix.slash)
  const found = await runs.newest(repository, file)
  if (!found.read) return { status: exit.failure, body: [say.runsUnread(onNpm, file)] }
  const last = found.newest
  if (last?.failed !== true) return { status: exit.success, body: [say.notFailed(onNpm, file)] }
  // As a dry run (since 0.6.0): what it would attach again and run, nothing done; the change waiting said by its status.
  if (dryRun === true) return { status: detailed.changes, body: [say.wouldTrustAgain(onNpm, file, last.run)] }
  for (const id of cli.trusts(onNpm)) {
    if (!cli.revoke(onNpm, id)) return { status: exit.failure, body: [say.revokeRefused(onNpm, id)] }
  }
  if (!cli.trust(onNpm, repository, file)) return { status: exit.failure, body: [say.trustRefused(onNpm, file)] }
  return (await runs.rerun(repository, last.run))
    ? { status: exit.success, body: [say.trustedAgain(onNpm, file, last.run)] }
    : { status: exit.failure, body: [say.rerunRefused(onNpm, file, last.run)] }
}

export default body
