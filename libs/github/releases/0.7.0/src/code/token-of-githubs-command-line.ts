// The token GitHub's command line holds (std 0.63.0's TokenPlaces): where a token lives, named gh, read by gh auth
// token, whatever keeps gh's login (the system's keychain, its configuration); nothing when gh holds no login.

import { spawn } from "node:child_process"
import type { BodyOf } from "#trame/kernel"
import type { TokenOfGitHubsCommandLine } from "../access"

const body: BodyOf<typeof TokenOfGitHubsCommandLine> = ({ api, tokens, cli, events, exit, texts, say }) => ({
  place: api.program,
  // gh refreshes an expiring token it holds before its end (libs/github 0.7.0): its end is the moment's token's.
  renews: true,
  read: (_platform: string, _at: string | undefined) =>
    new Promise((done) => {
      const child = spawn(api.program, [tokens.auth, tokens.token], { stdio: [cli.ignore, cli.pipe, cli.ignore] })
      const chunks: string[] = []
      child.stdout.on(events.data, (chunk: unknown) => void chunks.push(String(chunk)))
      child.on(events.error, () => done({ why: say.noLogin() }))
      child.on(events.close, (status: number | null) => {
        const token = texts.concat(chunks).trim()
        done(status === exit.success && token ? { token } : { why: say.noLogin() })
      })
    }),
})

export default body
