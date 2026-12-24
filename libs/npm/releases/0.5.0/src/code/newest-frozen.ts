// The newest of a project's versions: part by part from the major, the first part that differs decides (none differs:
// no part, which is not a number, and neither is later). Since 0.5.0, moved from npm-publish, which npm-trust reads too.

import type { ProvidedBy } from "#trame/kernel"
import type { SemanticVersioning } from "#std/measures"

export interface Deps {
  versions: ProvidedBy<typeof SemanticVersioning>
}

const body = ({ versions }: Deps) => (first: string, others: readonly string[]): string => {
  const parts = (version: string) => version.split(versions.separator).map(Number)
  const later = (a: string, b: string) => {
    const [x, y] = [parts(a), parts(b)]
    const at = x.findIndex((n, i) => n !== y[i])
    return Number(x[at]) > Number(y[at])
  }
  return others.reduce((a, b) => (later(b, a) ? b : a), first)
}

export default body
