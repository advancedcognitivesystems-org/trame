// The actor a name speaks for (since g178): who acts, or whom for, as a command's line names them (--by, --for). An
// actor's handle names it; so does one of its identities elsewhere when one actor alone declares it, such as the login
// on GitHub a workflow gives for the person who started it. Any other name is kept as it is: the role that signs refuses
// it then, by that name.

import { KindName, ActorField, type ProvidedBy } from "../../../trame/kernel"
import type { Counts, ValueTypes } from "#std/algebra"

export interface Deps {
  counts: ProvidedBy<typeof Counts>
  values: ProvidedBy<typeof ValueTypes>
}

/** What it reads of a graph: the nodes of a kind, and their fields. */
export interface ActorsOf {
  all(kind: string): { nodes(): readonly { field(path: string): unknown }[] }
}

export interface Api {
  /**
   * The handle of the actor the name speaks for, or the name itself when no actor, or several, answer to it. The graph is
   * the whole of it, the libraries' actors with the project's (a compilation's own view leaves a library's nodes out).
   */
  handleOf(g: ActorsOf, name: string): string
}

const body = ({ counts, values }: Deps): Api => ({
  handleOf: (g, name) => {
    const actors = g.all(KindName.actor).nodes()
    if (actors.some((a) => a.field(ActorField.handle) === name)) return name
    const known = actors.filter((a) => {
      const identities = a.field(ActorField.identities)
      return values.isObject(identities) && Object.values(identities).includes(name)
    })
    const [only] = known
    const handle = only?.field(ActorField.handle)
    return counts.single(known) && values.isText(handle) ? handle : name
  },
})

export default body
