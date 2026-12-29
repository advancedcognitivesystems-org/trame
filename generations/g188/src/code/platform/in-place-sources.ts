// Amendments and declarations in place: an amendment written in the sources, at the end of the module of the node it
// amends, as a person would write it, the import of amendments added when the module lacks it; a declaration (since
// g188) at the end of its module, its kind's function and the nodes its edges name imported when the module lacks them.

import { AmendmentField, type BodyOf } from "../../../trame/kernel"
import type { InPlaceSources } from "../../platform"

const body: BodyOf<typeof InPlaceSources> = ({ reading, writing, encodings, syntax, doc, exported, constant, call, object, property, text, list, imports, values, texts, counts }) => {
  const { endOfLine, importKeyword } = syntax
  /** A value as the code writes it: a text quoted, a list, an object, a number or a truth as it is. */
  const written = (v: unknown): string =>
    Array.isArray(v) ? list(v.map(written))
    : values.isText(v) ? text(v)
    : v !== null && values.isObject(v) ? object(Object.entries(v).map(([k, x]) => property(k, written(x))))
    : String(v)
  const linesOf = (file: string) => String(reading.readFileSync(file, encodings.utf8)).split(endOfLine)
  /** The module's lines, with a line of its own importing from a module the names none of its imports names. */
  const importing = (lines: readonly string[], names: readonly string[], spec: string): readonly string[] => {
    const quoted = text(spec)
    const missing = names.filter((n) => !lines.some((l) => l.startsWith(importKeyword) && l.includes(quoted) && l.includes(n)))
    if (!missing.length) return lines
    const afterImports = lines.reduce<number>((at, l, i) => (l.startsWith(importKeyword) ? counts.next(i) : at), counts.zero)
    return [...lines.slice(counts.zero, afterImports), imports(missing, spec), ...lines.slice(afterImports)]
  }
  /** The module written again, a declaration at its end under its documentation comment. */
  const appended = (file: string, head: readonly string[], comment: readonly string[], declaration: string) => {
    const before = texts.concat([...head]).trimEnd() === texts.empty ? texts.empty : head.join(endOfLine).trimEnd()
    writing.writeFileSync(file, [before, texts.empty, doc([...comment]), declaration, texts.empty].join(endOfLine))
    return { file }
  }
  return {
    record(a) {
      const head = importing(linesOf(a.file), [AmendmentField.facade], a.kind)
      const meta = object([
        property(AmendmentField.owner, text(a.owner)),
        property(AmendmentField.why, text(a.why)),
        property(AmendmentField.from, text(a.from)),
        ...(a.until === undefined ? [] : [property(AmendmentField.until, text(a.until))]),
      ])
      return appended(a.file, head, [a.why], exported(constant(a.name, call(AmendmentField.facade, [a.target, written(a.patch), meta]))))
    },
    declare(d) {
      // What its edges name from other modules, imported module by module after its kind's function.
      const elsewhere = Object.values(d.edges).flat()
      const modules = [...new Set(elsewhere.flatMap((t) => (t.from === undefined ? [] : [t.from])))]
      const head = modules.reduce<readonly string[]>(
        (lines, from) => importing(lines, elsewhere.filter((t) => t.from === from).map((t) => t.name), from),
        importing(linesOf(d.file), [d.facade], d.kind),
      )
      // Its owner (the word an amendment's owner takes too), its values, its edges by the names of their nodes.
      const fields = object([
        property(AmendmentField.owner, text(d.owner)),
        ...Object.entries(d.values).map(([k, v]) => property(k, written(v))),
        ...Object.entries(d.edges).map(([k, targets]) => property(k, list(targets.map((t) => t.name)))),
      ])
      return appended(d.file, head, [d.name, d.why], exported(constant(d.name, call(d.facade, [fields]))))
    },
  }
}

export default body
