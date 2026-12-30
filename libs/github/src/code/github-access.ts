// A person's access on GitHub (std 0.63.0's PersonNeeds, g185): the token their actor declares there, read where it
// lives, asked of GitHub by gh api with it (whose it is, the day it ends, what it holds on the repository their roles
// give a right on), then judged by std's AccessJudged. Nothing is asked of someone who declares no token there and whom
// no role gives a right on GitHub; a token none of the places chosen reads, or that cannot be read, fails, saying why.

import { spawn } from "node:child_process"
import type { BodyOf, PersonAsked } from "#trame/kernel"
import type { GitHubAccess } from "../access"

type Json = { readonly [key: string]: unknown }

const body: BodyOf<typeof GitHubAccess> = (deps) => {
  const { places, decided, judged, identities, api, tokens, roles, cli, events, exit, texts, counts, sequences, values, file, say } = deps
  const [github] = identities
  const order = [roles.read, roles.triage, roles.write, roles.maintain, roles.admin]
  const asGiven: Readonly<Record<string, string>> = { [roles.read]: roles.readGiven, [roles.write]: roles.writeGiven }

  /** gh api with the token given: its answer's headers, by their names in lower case, and its body; nothing when it fails. */
  const call = (token: string, path: string) =>
    new Promise<{ headers: ReadonlyMap<string, string>; body: Json } | undefined>((done) => {
      const child = spawn(api.program, [api.api, tokens.include, path], { stdio: [cli.ignore, cli.pipe, cli.ignore], env: { ...process.env, [tokens.variable]: token } })
      const chunks: string[] = []
      child.stdout.on(events.data, (chunk: unknown) => void chunks.push(String(chunk)))
      child.on(events.error, () => done(undefined))
      child.on(events.close, (status: number | null) => {
        if (status !== exit.success) return done(undefined)
        const lines = texts.concat(chunks).split(file.endOfLine).map((line) => line.trim())
        const blank = lines.indexOf(texts.empty)
        const headers = new Map(lines.slice(counts.zero, blank).flatMap((line): [string, string][] => {
          const at = line.indexOf(tokens.fieldSeparator)
          return at < counts.zero ? [] : [[line.slice(counts.zero, at).toLowerCase(), line.slice(counts.next(at)).trim()]]
        }))
        done({ headers, body: JSON.parse(lines.slice(blank).join(file.endOfLine)) as Json })
      })
    })

  return {
    ask: async (person: PersonAsked) => {
      const { handle } = person
      const login = person.identities[String(github)]
      const declared = person.tokens[String(github)]
      const [given] = decided.filter((d) => d.platform === github).flatMap((d) =>
        d.decided().filter((r) => login !== undefined && r.login.toLowerCase() === login.toLowerCase()).map((r) => ({ right: r.right, place: d.place })))
      if (declared === undefined) return given === undefined ? { holds: true, says: say.nothingAsked(handle) } : { holds: false, says: say.undeclared(handle, given.right, given.place) }
      const place = places.find((p) => p.place === declared.lives)
      if (place === undefined) return { holds: false, says: say.noPlace(handle, declared.lives) }
      const read = await place.read(String(github), declared.at)
      if (read.token === undefined) return { holds: false, says: say.unread(handle, read.why ?? declared.lives) }
      const user = await call(read.token, tokens.user)
      const repository = user === undefined || given === undefined ? undefined : await call(read.token, texts.concat([api.repos, given.place]))
      const permissions = repository?.body[tokens.permissions] as Json | undefined
      const right = permissions === undefined ? undefined : sequences.last(order.filter((r) => permissions[asGiven[r] ?? r] === true))
      const [until] = user?.headers.get(tokens.expiration)?.split(texts.space) ?? []
      const found = user?.body[tokens.login]
      return judged({
        platform: say.platform(), handle, order,
        expected: { ...(login === undefined ? {} : { login }), ...(given === undefined ? {} : { given }), ...(declared.until === undefined ? {} : { until: declared.until }) },
        found: { ...(values.isText(found) ? { login: found } : {}), ...(right === undefined ? {} : { right }), ...(until === undefined ? {} : { until }) },
        renewed: place.renews,
        today: person.today,
      })
    },
  }
}

export default body
