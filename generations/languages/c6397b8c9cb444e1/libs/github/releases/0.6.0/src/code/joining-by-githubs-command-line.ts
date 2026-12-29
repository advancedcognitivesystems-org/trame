// GitHub, for a person who joins, by its command line (libs/github 0.5.0): gh auth login on the terminal, the person
// answering gh; gh api user and gh ssh-key add with the token given, in gh's variable.

import { spawn } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { JoiningByGitHubsCommandLine } from "../access"

const body: BodyOf<typeof JoiningByGitHubsCommandLine> = ({ api, tokens, logging, cli, events, exit, texts, values }) => {
  /** gh with these arguments, the token given or the terminal: its output, and whether it ended well. */
  const gh = (args: readonly string[], token?: string) =>
    new Promise<{ ok: boolean; out: string }>((done) => {
      const env = token === undefined ? process.env : { ...process.env, [tokens.variable]: token }
      const child = spawn(api.program, args, { stdio: token === undefined ? [cli.inherit, cli.inherit, cli.inherit] : [cli.ignore, cli.pipe, cli.ignore], env })
      const chunks: string[] = []
      child.stdout?.on(events.data, (chunk: unknown) => void chunks.push(String(chunk)))
      child.on(events.error, () => done({ ok: false, out: texts.empty }))
      child.on(events.close, (status: number | null) => done({ ok: status === exit.success, out: texts.concat(chunks) }))
    })
  return {
    logIn: async () => (await gh([tokens.auth, logging.login])).ok,
    whose: async (token: string) => {
      const answer = await gh([api.api, tokens.user], token)
      if (!answer.ok) return undefined
      const user: unknown = JSON.parse(answer.out)
      const login = values.isObject(user) ? (user as Readonly<Record<string, unknown>>)[tokens.login] : undefined
      return values.isText(login) ? login : undefined
    },
    addSigningKey: async (token: string, publicFile: string, title: string) =>
      (await gh([logging.sshKey, logging.add, publicFile, logging.type, logging.signing, logging.title, title], token)).ok,
  }
}

export default body
