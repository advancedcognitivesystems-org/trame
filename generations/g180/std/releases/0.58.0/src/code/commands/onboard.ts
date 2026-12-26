// trame onboard --by <handle> (std 0.58.0): each step of the project's onboarding whose role the person holds, in the
// order the project decides, run at the repository's root by its launcher, given who runs it when it is a shipment's;
// each is idempotent, so the command runs again as often as wanted. It stops at the first step that fails. Then each
// step left to others is said, for each of its people, with the line they type: what a person does for another is
// never one of their steps.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { Onboard, OnboardingStep } from "../../commands"

const body: BodyOf<typeof Onboard> = ({ settings, propagation, programs, say, exit, posix, texts, values }) => async (req) => {
  const { by } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.onboardUsage()] }
  const { engine } = propagation
  // The launcher, as a path from the repository's root: a name alone would be looked for where the system keeps programs.
  const launcher = texts.concat([posix.currentDirectory, posix.slash, engine.launcher])
  const lineFor = (step: OnboardingStep, handle: string) => (step.by === true ? [...step.line, engine.by, handle] : [...step.line])
  const typed = (line: readonly string[]) => [launcher, ...line].join(texts.space)
  for (const step of settings.steps.filter((s) => s.people.includes(by))) {
    const line = lineFor(step, by)
    const said = say.onboarding(step.role, typed(line))
    if ((await programs.run({ program: launcher, args: line, dir: posix.currentDirectory, said })) !== exit.success) {
      return { status: exit.failure, body: [say.onboardingStopped(said)] }
    }
  }
  const left = settings.steps.filter((s) => !s.people.includes(by)).flatMap((s) => s.people.map((p) => say.leftTo(p, s.role, typed(lineFor(s, p)))))
  return { status: exit.success, body: [say.onboarded(by), ...left] }
}

export default body
