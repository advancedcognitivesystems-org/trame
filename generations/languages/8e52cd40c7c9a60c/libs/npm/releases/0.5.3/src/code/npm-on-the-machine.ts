// npm's command line on the machine: what npm view gives, read as JSON (one version is given alone, several as a list;
// a package npm does not know, nothing); a version installed in a project, an exact dev dependency of its manifest,
// without its scripts, unless its manifest names that version already and the project holds it (since 0.2.0); the manifest of a directory, read
// as npm wrote it; a version published from a copy of its directory with its manifest beside it, npm writing on the
// terminal (it may ask the person a second factor), the copy removed after; the publishers npm trusts for a package, by
// their ids, as npm trust list --json writes them, one object after the other, each read once its lines make one (none,
// when it writes nothing it can read; since 0.5.0); a publisher taken off by its id, and a workflow attached, npm asking
// the person a second factor on the terminal (since 0.3.0, 0.5.0); whether a version is deprecated, as npm view gives
// its message, and a version deprecated, npm asking the person a second factor (since 0.5.1).

import { execFileSync } from "node:child_process"
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import type { BodyOf } from "#trame/kernel"
import type { NpmOnTheMachine } from "../registry"

const body: BodyOf<typeof NpmOnTheMachine> = ({ words, packaging, trusting, revoking, placeholder, text, place, node, encodings, json }) => {
  const installed = (at: string) => {
    const file = join(at, words.manifest)
    if (!existsSync(file)) return undefined
    const read = JSON.parse(readFileSync(file, encodings.utf8 as BufferEncoding)) as Record<string, unknown>
    return { name: String(read[words.name]), version: String(read[words.version]) }
  }
  return {
    versions: (name) => {
      try {
        const read: unknown = JSON.parse(execFileSync(words.program, [words.view, name, words.versions, words.json], { encoding: encodings.utf8 as BufferEncoding }))
        return Array.isArray(read) ? read.map(String) : [String(read)]
      } catch {
        return []
      }
    },
    install: (name, version, project) => {
      const at = join(project, words.modules, name)
      // Installed and named by the project's manifest at that version: nothing to do. Installed as what another package
      // is read with (npm's peers), it is installed again, so that the manifest names it.
      const manifest = join(project, words.manifest)
      const named = existsSync(manifest) ? (JSON.parse(readFileSync(manifest, encodings.utf8 as BufferEncoding)) as Record<string, Record<string, string> | undefined>)[packaging.devDependencies]?.[name] : undefined
      if (installed(at)?.version !== version || named !== version) {
        execFileSync(words.program, [words.install, words.prefix, project, packaging.saveDev, packaging.saveExact, words.scripts, [name, version].join(words.at)], { stdio: node.inherit as "inherit" })
      }
      return at
    },
    installed,
    publish: (from, manifest) => {
      const staging = mkdtempSync(join(tmpdir(), place.staging))
      try {
        cpSync(from, staging, { recursive: true })
        writeFileSync(join(staging, words.manifest), JSON.stringify(manifest, null, json.indentation))
        execFileSync(words.program, [words.publish, words.access, words.everyone], { cwd: staging, stdio: node.inherit as "inherit" })
        return [manifest[words.name], manifest[words.version]].join(words.at)
      } finally {
        rmSync(staging, { recursive: true, force: true })
      }
    },
    trusts: (name) => {
      try {
        // npm may ask a second factor on the terminal: only what it writes as its answer is read.
        const written = execFileSync(words.program, [trusting.trust, trusting.list, name, words.json], {
          encoding: encodings.utf8 as BufferEncoding, stdio: [node.inherit, node.pipe, node.inherit] as ("inherit" | "pipe")[],
        })
        const ids: string[] = []
        let lines: readonly string[] = []
        for (const line of written.split(text.endOfLine)) {
          lines = [...lines, line]
          try {
            const id: unknown = Object(JSON.parse(lines.join(text.endOfLine)))[revoking.field]
            if (id !== undefined) ids.push(String(id))
            lines = []
          } catch {
            // Not an object yet: its next line goes on with it.
          }
        }
        return ids
      } catch {
        return []
      }
    },
    deprecated: (name, version) => {
      try {
        const said = execFileSync(words.program, [words.view, [name, version].join(words.at), placeholder.deprecated, words.json], { encoding: encodings.utf8 as BufferEncoding })
        return Boolean(said.trim())
      } catch {
        return false
      }
    },
    deprecate: (name, version, message) => {
      try {
        execFileSync(words.program, [placeholder.deprecate, [name, version].join(words.at), message], { stdio: node.inherit as "inherit" })
        return true
      } catch {
        return false
      }
    },
    revoke: (name, id) => {
      try {
        execFileSync(words.program, [trusting.trust, revoking.revoke, name, revoking.id, id], { stdio: node.inherit as "inherit" })
        return true
      } catch {
        return false
      }
    },
    trust: (name, repository, workflow) => {
      try {
        execFileSync(words.program, [trusting.trust, trusting.github, name, trusting.file, workflow, trusting.repo, repository, trusting.allowPublish, trusting.yes], { stdio: node.inherit as "inherit" })
        return true
      } catch {
        return false
      }
    },
  }
}

export default body
