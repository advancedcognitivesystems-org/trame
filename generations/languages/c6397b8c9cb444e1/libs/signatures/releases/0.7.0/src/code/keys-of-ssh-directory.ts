// Keys in the person's SSH directory (signatures 0.5.0): a key found by its public file in ~/.ssh, its private file
// beside it when there is one; a key made by ssh-keygen on the terminal, so that the person types its passphrase.

import { spawn } from "node:child_process"
import { existsSync, readdirSync, readFileSync } from "node:fs"
import { homedir } from "node:os"
import { join, resolve } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { KeysOfSshDirectory } from "../workspace"
import type { SigningKey } from "../seals"

const body: BodyOf<typeof KeysOfSshDirectory> = ({ ssh, keygen, git, encodings, cli, events, exit, counts }) => {
  /** A public file's key, as OpenSSH writes it without its comment. */
  const publicOf = (file: string) => {
    const [type, key] = readFileSync(file, encodings.utf8 as BufferEncoding).trim().split(keygen.field)
    return [type, key].join(keygen.field)
  }
  return {
    find: (keys: readonly string[]) => {
      const directory = join(homedir(), ssh.directory)
      if (!existsSync(directory)) return undefined
      const found = readdirSync(directory).filter((name) => name.endsWith(git.public)).map((name) => join(directory, name)).find((file) => keys.includes(publicOf(file)))
      if (found === undefined) return undefined
      const privateFile = found.slice(counts.zero, found.length - git.public.length)
      return existsSync(privateFile) ? privateFile : found
    },
    make: (at: string, comment: string) =>
      new Promise<SigningKey | undefined>((done) => {
        const file = resolve(homedir(), at)
        const child = spawn(keygen.program, [ssh.type, ssh.ed25519, ssh.file, file, ssh.comment, comment], { stdio: [cli.inherit, cli.inherit, cli.inherit] })
        child.on(events.error, () => done(undefined))
        child.on(events.close, (status: number | null) => done(status === exit.success && existsSync(file + git.public) ? { file, public: publicOf(file + git.public) } : undefined))
      }),
  }
}

export default body
