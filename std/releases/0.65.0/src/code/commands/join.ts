// trame join --by <handle>, at the repository's root (std 0.65.0): what the person lacks where they work, as the
// add-ons of PersonPreparations the project chooses say it, each act asked by its own question and made only on a yes,
// the add-ons in their order, each reading what the one before made; then the machine asked for them, as trame doctor
// --by answers it. Nobody to ask (no terminal), each act is only said.

import type { BodyOf } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { Join } from "../../commands"

const body: BodyOf<typeof Join> = ({ settings, propagation, project, preparations, programs, questions, say, exit, posix, texts, values }) => async (req) => {
  const { by } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.joinUsage()] }
  const { graph } = await project.compiled()
  const person = graph.person(by)
  if (person === undefined) return { status: exit.failure, body: [say.joinNoActor(by)] }

  const said: string[] = []
  for (const preparation of preparations) {
    for (const act of await preparation.lacks(person)) {
      const answer = await questions.ask(say.joinQuestion(act.says))
      if (answer === undefined) said.push(say.joinLeft(act.says))
      else if (!answer) said.push(say.joinDeclined(act.says))
      else {
        const made = await act.act()
        said.push(made.done ? say.joinDone(made.says) : say.joinFailed(made.says))
      }
    }
  }

  // The machine asked for them, as it stands now.
  const { engine } = propagation
  const launcher = texts.concat([posix.currentDirectory, posix.slash, engine.launcher])
  const doctor = [...settings.machine, engine.by, by]
  const status = await programs.run({ program: launcher, args: doctor, dir: posix.currentDirectory, said: say.onboarding(say.onboardingMachine(), [launcher, ...doctor].join(texts.space)) })
  return { status: status === exit.success ? exit.success : exit.failure, body: [say.joined(by), ...said] }
}

export default body
