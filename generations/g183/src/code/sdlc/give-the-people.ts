// Gives on Trame's repository on GitHub each right the graph's roles give and the repository does not hold, with the
// rights of whoever runs it (an administrator), then reads it back: it succeeds when every right given is held and
// nobody holds a role the graph does not give. It takes nothing away: who holds such a role is named, and the command
// fails, for an administrator to take it away or a role to give it.

import type { BodyOf } from "../../../trame/kernel"
import type { CommandRequest } from "../../../kinds/entry-point"
import type { GiveThePeople } from "../../sdlc"

const body: BodyOf<typeof GiveThePeople> = ({ members, places, name, decided, compared, say, exit, detailed, line, counts }) => async (req) => {
  const [github] = places
  const platform = members.find((m) => m.platform === github)
  if (platform === undefined) return { status: exit.failure, body: [say.noPlatform(String(github))] }
  const found = await platform.read(name.name)
  if (found === undefined) return { status: exit.failure, body: [say.peopleUnreadable(name.name)] }
  // As a dry run (since g182): nothing given; each right that would be, said, and by its status; who holds a role no
  // role of the graph gives, said too, as nothing takes it away.
  if (((req as CommandRequest).body?.args ?? []).includes(line.dryRun)) {
    const { give, beyond } = compared(platform.rights, decided(), found)
    const beyondSaid = beyond.map((b) => say.beyondRoles(b.login, b.right))
    return counts.isEmpty(give)
      ? { status: exit.success, body: [say.peopleSet(name.name), ...beyondSaid] }
      : { status: detailed.changes, body: [say.peopleWouldBeGiven(name.name), ...give.map((g) => say.toGive(g.login, g.right)), ...beyondSaid] }
  }
  const refused = await platform.grant(name.name, compared(platform.rights, decided(), found).give)
  if (refused !== undefined) return { status: exit.failure, body: [say.callRefused(refused)] }
  const after = await platform.read(name.name)
  if (after === undefined) return { status: exit.failure, body: [say.peopleUnreadable(name.name)] }
  const { give, beyond } = compared(platform.rights, decided(), after)
  return counts.isEmpty(give) && counts.isEmpty(beyond)
    ? { status: exit.success, body: [say.peopleSet(name.name)] }
    : {
      status: exit.failure,
      body: [say.peopleNotAsDecided(name.name), ...give.map((g) => say.toGive(g.login, g.right)), ...beyond.map((b) => say.beyondRoles(b.login, b.right))],
    }
}

export default body
