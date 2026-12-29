// trame join --by <handle>, at the repository's root (std 0.65.0): what the person lacks where they work, as the
// add-ons of PersonPreparations the project chooses say it, each act asked by its own question and made only on a yes,
// the add-ons in their order, each reading what the one before made and declared; then the machine asked for them, as
// trame doctor --by answers it. Nobody to ask (no terminal), each act is only said. What the acts declare (std 0.66.0)
// is amended on their actor in the project that declares it (a library's, its own reference there), frozen there by
// publish; then, asked, committed on a branch of their own and proposed by their pull request. Someone the graph does
// not know (std 0.67.0) is asked first whether to be declared where the project declares its people: their actor is
// then declared whole by trame declare, a person who owns it, with what their workspace declared.

import { ActorField, ActorSort, EdgeName, KindName, type BodyOf, type PersonAsked } from "#trame/kernel"
import type { CommandRequest } from "#trame/kinds/entry-point"
import type { ActorDeclaration } from "../../tooling"
import type { Join } from "../../commands"

const body: BodyOf<typeof Join> = (deps) => async (req) => {
  const { settings, joining, propagation, project, preparations, programs, questions, commits, references, names, say, exit, posix, texts, counts, values } = deps
  const { by } = (req as CommandRequest).body?.options ?? {}
  if (!values.isText(by)) return { status: exit.failure, body: [say.joinUsage()] }
  const { graph, today } = await project.compiled()
  const found = graph.person(by)
  const { people } = joining
  if (found === undefined && people === undefined) return { status: exit.failure, body: [say.joinNoActor(by)] }
  // Someone the graph does not know: declared where the project declares its people, once they say so.
  if (found === undefined && people !== undefined) {
    const declaring = await questions.ask(say.joinDeclareQuestion(by, people.module))
    if (!declaring) return { status: exit.failure, body: [declaring === undefined ? say.joinNobodyToDeclare(by) : say.joinNotANewcomer(by)] }
  }
  const { engine } = propagation
  const launcher = texts.concat([posix.currentDirectory, posix.slash, engine.launcher])
  const run = (args: readonly string[], dir: string) => programs.run({ program: launcher, args, dir, said: say.joinDeclaring(dir, [launcher, ...args].join(texts.space)) })

  /** A value with what a path in it holds set: each step an object, the last one the value. */
  const setAt = (whole: unknown, [step, ...rest]: readonly string[], value: unknown): unknown =>
    step === undefined ? value : { ...(whole as object), [step]: setAt((whole as Readonly<Record<string, unknown>>)[step], rest, value) }

  // The person as declared, or as a newcomer declares nothing yet, with what this run declares: what the add-ons after read.
  let person: PersonAsked = found ?? { handle: by, identities: {}, keys: [], tokens: {}, today, ...(people?.library === undefined ? {} : { library: people.library }) }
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

  // Where the actor is declared: the project of the library that declares it, or the project itself.
  const library = person.library
  const where = library === undefined ? posix.currentDirectory : propagation.projects.find((p) => p.name === library)?.dir
  /** What was declared, frozen where the actor is, then proposed from a branch of their own when they say so. */
  const propose = async (dir: string) => {
    await run([joining.publish], dir)
    const answer = await questions.ask(say.joinProposeQuestion())
    if (!answer) return
    const branch = texts.concat([joining.branch, by])
    const proposed = (await commits.branch(branch)) && (await commits.commit(say.joinCommit(by)))
      && (await run([joining.pullRequest, say.joinCommit(by), say.joinPullRequestBody(by), ...joining.options], posix.currentDirectory)) === exit.success
    said.push(proposed ? say.joinProposed(branch) : say.joinNotProposed(branch))
  }
  if (found === undefined && people !== undefined) {
    // A newcomer: their actor declared whole, a person, under their handle as a name, with what their workspace declared.
    if (where === undefined) said.push(say.joinNowhere(by))
    else {
      const name = texts.concat(by.split(new RegExp(names.apart, names.flags)).map(([initial = texts.empty, ...rest]) => texts.concat([initial.toUpperCase(), ...rest])))
      const held = Object.entries({ [ActorField.identities]: person.identities, [ActorField.keys]: person.keys, [ActorField.tokens]: person.tokens }).filter(([, v]) => !counts.isEmpty(Object.keys(v)))
      const value = { [ActorField.handle]: by, [ActorField.sort]: ActorSort.person, ...Object.fromEntries(held), [EdgeName.serves]: people.serves }
      const declared = await run([joining.declare, KindName.actor, name, people.module, JSON.stringify(value), joining.why, say.joinDeclaresNewcomer(by), engine.by, by], where)
      said.push(declared === exit.success ? say.joinNewcomerDeclared(by, people.module) : say.joinNewcomerNotDeclared(by))
      if (declared === exit.success) await propose(where)
    }
  } else if (declarations.length) {
    // What was declared, amended where the actor is declared, frozen there, and proposed.
    const prefix = library === undefined ? texts.empty : texts.concat([library, references.library])
    const ref = person.ref?.startsWith(prefix) ? person.ref.slice(prefix.length) : undefined
    if (where === undefined || ref === undefined) said.push(say.joinNowhere(by))
    else {
      for (const { path, value, why } of declarations) {
        const amended = await run([joining.amend, ref, path, JSON.stringify(value), joining.why, why, engine.by, by], where)
        said.push(amended === exit.success ? say.joinDeclared(path) : say.joinNotDeclared(path))
      }
      await propose(where)
    }
  }

  // The machine asked for them, as it stands now.
  const doctor = [...settings.machine, engine.by, by]
  const status = await programs.run({ program: launcher, args: doctor, dir: posix.currentDirectory, said: say.onboarding(say.onboardingMachine(), [launcher, ...doctor].join(texts.space)) })
  return { status: status === exit.success ? exit.success : exit.failure, body: [say.joined(by), ...said] }
}

export default body
