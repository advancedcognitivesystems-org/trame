// The repository's projects npm names, in the order the repository decides, the language last (an engine published
// runs with the libraries' versions), and the launcher each runs, as a path from the repository's root: a name alone
// would be looked for where the system keeps programs. Since 0.5.0, moved from npm-publish-all, which npm-trust-all
// goes through them with too.

import type { ProvidedBy } from "#trame/kernel"
import type { PropagationSettings } from "#std/commands"
import type { Posix } from "#std/system"
import type { Texts } from "#std/algebra"
import type { NpmNames } from "../registry"

export interface Deps {
  settings: ProvidedBy<typeof PropagationSettings>
  names: ProvidedBy<typeof NpmNames>
  posix: ProvidedBy<typeof Posix>
  texts: ProvidedBy<typeof Texts>
}

const body = ({ settings, names, posix, texts }: Deps) => {
  const named = settings.projects.filter((p) => names.names[p.name] !== undefined)
  return {
    projects: [...named.filter((p) => p.name !== names.language), ...named.filter((p) => p.name === names.language)],
    launcher: texts.concat([posix.currentDirectory, posix.slash, settings.engine.launcher]),
  }
}

export default body
