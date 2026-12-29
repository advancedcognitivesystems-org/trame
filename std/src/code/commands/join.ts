// trame join --by <handle>, at the repository's root (std 0.65.0): what the person lacks where they work, as the
// add-ons of PersonPreparations the project chooses say it, each act asked by its own question and made only on a yes,
// the add-ons in their order, each reading what the one before made and declared; then the machine asked for them, as
// trame doctor --by answers it. Nobody to ask (no terminal), each act is only said. What the acts declare (std 0.66.0)
// is amended on their actor in the project that declares it (a library's, its own reference there), frozen there by
// publish; then, asked, committed on a branch of their own and proposed by their pull request.

import type { BodyOf, PersonAsked } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { ActorDeclaration } from "../../tooling"
import type { Join } from "../../commands"

const body: BodyOf<typeof Join> = (deps) => async (req) => {
  const { settings, joining, propagation, project, preparations, programs, questions, commits, references, say, exit, posix, texts, values } = deps
  const { by } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.joinUsage()] }
  const { graph } = await project.compiled()
  const found = graph.person(by)
  if (found === undefined) return { status: exit.failure, body: [say.joinNoActor(by)] }
  const { engine } = propagation
  const launcher = texts.concat([posix.currentDirectory, posix.slash, engine.launcher])
  const run = (args: readonly string[], dir: string) => programs.run({ program: launcher, args, dir, said: say.joinDeclaring(dir, [launcher, ...args].join(texts.space)) })

  /** A value with what a path in it holds set: each step an object, the last one the value. */
  const setAt = (whole: unknown, [step, ...rest]: readonly string[], value: unknown): unknown =>
    step === undefined ? value : { ...(whole as object), [step]: setAt((whole as Readonly<Record<string, unknown>>)[step], rest, value) }

  // The person as declared, with what this run declares: what the add-ons after read.
  let person: PersonAsked = found
  const declarations: ActorDeclaration[] = []
  const said: string[] = []
  for (const preparation of preparations) {
    for (const act of await preparation.lacks(person)) {
      const answer = await questions.ask(say.joinQuestion(act.says))
      if (answer === undefined) said.push(say.joinLeft(act.says))
      else if (!answer) said.push(say.joinDeclined(act.says))
      else {
        const made = await act.act()
        said.push(made.done ? say.joinDone(made.says) : say.joinFailed(made.says))
        for (const declared of made.done ? made.declares ?? [] : []) {
          declarations.push(declared)
          person = setAt(person, declared.path.split(references.separator), declared.value) as PersonAsked
        }
      }
    }
  }

  // What was declared, amended where the actor is declared, frozen there, and proposed.
  if (declarations.length) {
    const library = person.library
    const where = library === undefined ? posix.currentDirectory : propagation.projects.find((p) => p.name === library)?.dir
    const prefix = library === undefined ? texts.empty : texts.concat([library, references.library])
    const ref = person.ref?.startsWith(prefix) ? person.ref.slice(prefix.length) : undefined
    if (where === undefined || ref === undefined) said.push(say.joinNowhere(by))
    else {
      for (const { path, value, why } of declarations) {
        const amended = await run([joining.amend, ref, path, JSON.stringify(value), joining.why, why, engine.by, by], where)
        said.push(amended === exit.success ? say.joinDeclared(path) : say.joinNotDeclared(path))
      }
      await run([joining.publish], where)
      const answer = await questions.ask(say.joinProposeQuestion())
      if (answer) {
        const branch = texts.concat([joining.branch, by])
        const proposed = (await commits.branch(branch)) && (await commits.commit(say.joinCommit(by)))
          && (await run([joining.pullRequest, say.joinCommit(by), say.joinPullRequestBody(by), ...joining.options], posix.currentDirectory)) === exit.success
        said.push(proposed ? say.joinProposed(branch) : say.joinNotProposed(branch))
      }
    }
  }

  // The machine asked for them, as it stands now.
  const doctor = [...settings.machine, engine.by, by]
  const status = await programs.run({ program: launcher, args: doctor, dir: posix.currentDirectory, said: say.onboarding(say.onboardingMachine(), [launcher, ...doctor].join(texts.space)) })
  return { status: status === exit.success ? exit.success : exit.failure, body: [say.joined(by), ...said] }
}

export default body
