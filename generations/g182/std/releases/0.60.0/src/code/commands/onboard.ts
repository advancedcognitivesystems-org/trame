// trame onboard --by <handle>, at the repository's root (std 0.58.0; the steps the graph's since 0.60.0): the machine
// asked first, whoever onboards; then each shipment of the project's onboarding whose role the person holds, shipped by
// them in the graph's order, each idempotent, so that the command runs again as often as wanted; it stops at the first
// that fails. Each other step is shipped as a dry run, which changes nothing, and is said by what its status says:
// already as the graph decides, left to the people of its role with the line they type, or left to them unread when
// the dry run fails. What a person does for another is never one of their steps.

import { KindName, RoleField, ShipmentEdge, ShipmentField } from "#trame/kernel"
import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { Onboard } from "../../commands"

/** A step of the onboarding: a shipment, the role whose people ship it, and those people. */
interface Step {
  readonly ref: string
  readonly title: string
  readonly role: string
  readonly people: readonly string[]
}

const body: BodyOf<typeof Onboard> = ({ settings, propagation, project, programs, say, exit, detailed, posix, texts, values }) => async (req) => {
  const { by } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.onboardUsage()] }
  const { engine } = propagation
  // The launcher, as a path from the repository's root: a name alone would be looked for where the system keeps programs.
  const launcher = texts.concat([posix.currentDirectory, posix.slash, engine.launcher])
  const typed = (line: readonly string[]) => [launcher, ...line].join(texts.space)
  const run = (line: readonly string[], said: string) => programs.run({ program: launcher, args: line, dir: posix.currentDirectory, said })

  // The machine first: nobody is onboarded on a machine that does not run the project.
  const machine = say.onboarding(say.onboardingMachine(), typed(settings.machine))
  if ((await run(settings.machine, machine)) !== exit.success) return { status: exit.failure, body: [say.onboardingStopped(machine)] }

  // The steps: each shipment of the onboarding, with the role whose people ship it, in the graph's order.
  const { graph } = await project.compiled()
  const steps: Step[] = graph.all(KindName.shipment).nodes().filter((s) => s.field(ShipmentField.onboarding) === true).flatMap((s) =>
    graph.from(s).out(ShipmentEdge.by).nodes().map((role) => {
      const people = role.field(RoleField.people)
      return { ref: s.ref, title: s.title, role: role.title, people: Array.isArray(people) ? people.filter(values.isText) : [] }
    }))
  const lineFor = (step: Step, handle: string) => [engine.ship, step.ref, engine.by, handle]

  for (const step of steps.filter((s) => s.people.includes(by))) {
    const said = say.onboarding(step.role, typed(lineFor(step, by)))
    if ((await run(lineFor(step, by), said)) !== exit.success) return { status: exit.failure, body: [say.onboardingStopped(said)] }
  }

  // Each other step, as a dry run that changes nothing: whether it still waits, and for whom.
  const left: string[] = []
  for (const step of steps.filter((s) => !s.people.includes(by))) {
    const dry = [...lineFor(step, by), settings.dryRun]
    const status = await run(dry, say.onboarding(step.role, typed(dry)))
    const said = status === exit.success ? [say.alreadyAsDecided(step.title)]
      : step.people.map((p) => (status === detailed.changes ? say.leftTo : say.leftUnchecked)(p, step.role, typed(lineFor(step, p))))
    left.push(...said)
  }
  return { status: exit.success, body: [say.onboarded(by), ...left] }
}

export default body
