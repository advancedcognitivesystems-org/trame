// The address of a person's commits, as GitHub verifies it (libs/github 0.3.0, an add-on of trame doctor --by): the
// address git gives their commits where they work, against the one their actor declares, or else the one GitHub gives
// their account, read from its public API without a token. Nothing is asked of someone who declares no key, or who is
// known on GitHub by no login.

import type { BodyOf, PersonAsked } from "#trame/kernel"
import type { CommitAddressOnGitHub } from "../access"

const body: BodyOf<typeof CommitAddressOnGitHub> = ({ git, config, places, addresses, values, counts, texts, say }) => {
  const [github, email] = places
  /** The address GitHub gives the account: its id, a plus, its login, its domain; nothing when it cannot be read. */
  const given = async (login: string): Promise<string | undefined> => {
    try {
      const answer = await fetch(texts.concat([addresses.users, login]))
      const user: unknown = answer.ok ? await answer.json() : undefined
      const id = values.isObject(user) ? (user as Readonly<Record<string, unknown>>)[addresses.id] : undefined
      return values.isNumber(id) ? texts.concat([String(id), addresses.plus, login, addresses.domain]) : undefined
    } catch {
      return undefined
    }
  }
  return {
    ask: async (person: PersonAsked) => {
      const { handle } = person
      const login = person.identities[String(github)]
      if (login === undefined || counts.isEmpty(person.keys)) return { holds: true, says: say.noCommitsAsked(handle) }
      const expected = person.identities[String(email)] ?? (await given(login))
      if (expected === undefined) return { holds: false, says: say.accountUnread(handle, login) }
      const carried = git.get(config.email)
      if (carried?.toLowerCase() !== expected.toLowerCase()) return { holds: false, says: say.otherAddress(handle, carried, expected) }
      return { holds: true, says: say.addressVerified(handle, carried) }
    },
  }
}

export default body
