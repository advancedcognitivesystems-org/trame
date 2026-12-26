// Reads who holds which role on Trame's repository on GitHub and compares it with what the graph's roles give: it says
// whether every role given is held, each right still to give, and each person who holds a role the graph does not give.
// It fails only when no add-on of PlatformMembers answers for GitHub, or the repository cannot be read.

import type { BodyOf } from "../../../trame/kernel"
import type { ReadThePeople } from "../../sdlc"

const body: BodyOf<typeof ReadThePeople> = ({ members, places, name, decided, compared, say, exit, counts }) => async () => {
  const [github] = places
  const platform = members.find((m) => m.platform === github)
  if (platform === undefined) return { status: exit.failure, body: [say.noPlatform(String(github))] }
  const found = await platform.read(name.name)
  if (found === undefined) return { status: exit.failure, body: [say.peopleUnreadable(name.name)] }
  const { give, beyond } = compared(platform.rights, decided(), found)
  return counts.isEmpty(give) && counts.isEmpty(beyond)
    ? { status: exit.success, body: [say.peopleAsDecided(name.name)] }
    : {
      status: exit.success,
      body: [say.peopleNotAsDecided(name.name), ...give.map((g) => say.toGive(g.login, g.right)), ...beyond.map((b) => say.beyondRoles(b.login, b.right))],
    }
}

export default body
