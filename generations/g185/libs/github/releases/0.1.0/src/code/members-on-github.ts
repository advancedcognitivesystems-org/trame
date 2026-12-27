// Who holds which role on a repository of GitHub, and a role given, by GitHub's command line (gh api), with the token of
// whoever runs it: the repository's collaborators, its owners included, each with the role GitHub names, read as they
// are; a role given by putting the person as a collaborator with the permission the API takes for it (pull for read,
// push for write, the others by their names), never taking one away. A list that cannot be read is nothing; a call that
// fails stops what gives, answered by its path.

import { spawn } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { MemberRight } from "#std/repository"
import type { MembersOnGitHub } from "../members"

type Json = { readonly [key: string]: unknown }

const body: BodyOf<typeof MembersOnGitHub> = ({ api, collaborators, roles, places, cli, events, exit, texts }) => {
  /** Calls gh api with what it is given: what it answers, when it ends well; nothing otherwise. */
  const call = (args: readonly string[], input?: unknown) =>
    new Promise<string | undefined>((done) => {
      const given = input === undefined ? [] : [api.input, api.standardInput]
      const child = spawn(api.program, [api.api, ...args, ...given], { stdio: [cli.pipe, cli.pipe, cli.inherit] })
      const chunks: string[] = []
      child.stdout.on(events.data, (chunk: unknown) => void chunks.push(String(chunk)))
      child.on(events.error, () => done(undefined))
      child.on(events.close, (status: number | null) => done(status === exit.success ? texts.concat(chunks) : undefined))
      child.stdin.end(input === undefined ? texts.empty : JSON.stringify(input))
    })
  const [github] = places
  const given: Readonly<Record<string, string>> = { [roles.read]: roles.readGiven, [roles.write]: roles.writeGiven }
  const of = (place: string) => texts.concat([api.repos, place, collaborators.collaborators])
  return {
    platform: String(github),
    rights: [roles.read, roles.triage, roles.write, roles.maintain, roles.admin],
    read: async (place: string): Promise<readonly MemberRight[] | undefined> => {
      const listed = await call([texts.concat([of(place), collaborators.listed])])
      if (listed === undefined) return undefined
      return (JSON.parse(listed) as readonly Json[]).map((c) => ({ login: String(c[collaborators.login]), right: String(c[collaborators.role]) }))
    },
    grant: async (place: string, rights: readonly MemberRight[]) => {
      for (const { login, right } of rights) {
        const at = texts.concat([of(place), api.separator, login])
        if ((await call([api.method, api.put, at], { [collaborators.permission]: given[right] ?? right })) === undefined) return at
      }
      return undefined
    },
  }
}

export default body
