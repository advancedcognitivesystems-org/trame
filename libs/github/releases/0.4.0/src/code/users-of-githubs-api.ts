// GitHub's users, by its public API (libs/github 0.4.0): an account's id, read by Node.js's fetch without a token;
// nothing when GitHub cannot be reached or names no such account.

import type { BodyOf } from "#trame/kernel"
import type { UsersOfGitHubsApi } from "../access"

const body: BodyOf<typeof UsersOfGitHubsApi> = ({ addresses, values, texts }) => ({
  id: async (login: string) => {
    try {
      const answer = await fetch(texts.concat([addresses.users, login]))
      const user: unknown = answer.ok ? await answer.json() : undefined
      const id = values.isObject(user) ? (user as Readonly<Record<string, unknown>>)[addresses.id] : undefined
      return values.isNumber(id) ? id : undefined
    } catch {
      return undefined
    }
  },
})

export default body
