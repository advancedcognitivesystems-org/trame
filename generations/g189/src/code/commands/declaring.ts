// A declaration prepared (since g188): a node of a kind, its values and its edges given on the line, checked against its
// kind and the project, compiled with the project to say what it would change, then recorded by the command that asks
// it where the project's declarations go.

import { AmendmentField, FieldType, Severity, type ProvidedBy } from "../../../trame/kernel"
import type { DeclarationPlace, DeclarationToRecord, Layout, Paths, Prelude } from "../../architecture"
import type { CommandMessages } from "../../messages"
import type { Api as PreparationApi, Options } from "./preparation"
import type { Api as MachineApi } from "../engine/machine"
import type { BuildComparison } from "#commands/commands"
import type { Build } from "#commands/code/comparison"
import type { Api as ProjectApi } from "../engine/project"
import type { Counts, Texts, ValueTypes } from "#std/algebra"
import type { NodeModuleSpecifiers, Posix } from "#std/system"
import type { TypeScript } from "#std/languages"

/** A declaration asked for: of which kind, under which name, in which module, with which values, by whom and why. */
export interface DeclarationAsked {
  kind: string
  name: string
  module: string
  /** Its values and its edges, as JSON writes an object. */
  value: string
  why: string
  by: string
  accept: boolean
  dryRun: boolean
}

/** What a declaration would do: why it is refused, or what it would change and what to record. */
export interface DeclarationPrepared {
  refused?: string
  heading?: string
  lines: string[]
  record?: DeclarationToRecord
}

export interface Deps {
  preparation: PreparationApi
  machine: MachineApi
  comparison: ProvidedBy<typeof BuildComparison>
  prelude: Prelude
  project: ProjectApi
  specifiers: ProvidedBy<typeof NodeModuleSpecifiers>
  layout: Layout
  values: ProvidedBy<typeof ValueTypes>
  texts: ProvidedBy<typeof Texts>
  counts: ProvidedBy<typeof Counts>
  posix: ProvidedBy<typeof Posix>
  typescript: ProvidedBy<typeof TypeScript>
  paths: Paths
  messages: ProvidedBy<typeof CommandMessages>
}

const body = (deps: Deps) => {
  const { prepare, alsoWith } = deps.preparation
  const { meta, refOf, instantiate, kinds } = deps.prelude.internal
  const { messages, values, texts, counts, paths, posix, layout } = deps
  const refused = (why: string): DeclarationPrepared => ({ refused: why, lines: [] })
  /** A word written in camel case: the name of a kind's function (entry-point, entryPoint). */
  const camel = (name: string) => {
    const [first = texts.empty, ...others] = name.split(layout.wordJoint)
    return texts.concat([first, ...others.map(([initial = texts.empty, ...rest]) => texts.concat([initial.toUpperCase(), ...rest]))])
  }
  /** A file as a module imports it from a directory: its path without its extension, from here. */
  const importedFrom = (dir: string, file: string) => {
    const relative = paths.relative(dir, file)
    const extension = deps.typescript.extensions.find((e) => relative.endsWith(e)) ?? texts.empty
    const bare = relative.slice(counts.zero, relative.length - extension.length)
    return bare.startsWith(posix.currentDirectory) ? bare : texts.concat([posix.currentDirectory, posix.slash, bare])
  }

  async function prepareDeclaration(o: Options, d: DeclarationAsked): Promise<DeclarationPrepared> {
    const { c } = await prepare(o)
    const def = kinds.find((k) => k.name === d.kind)
    if (!def) return refused(messages.declareNoSuchKind(d.kind))
    const own = c.nodes.filter((n) => c.graph.view(n).library === undefined)
    // The module: one of the project's, by the name its nodes are declared under; the name, one it does not declare.
    const inModule = own.filter((n) => meta(n).module === d.module)
    const [neighbour] = inModule
    const declared = neighbour === undefined ? undefined : c.graph.view(neighbour).decl
    if (!declared) return refused(messages.declareNoSuchModule(d.module))
    if (inModule.some((n) => meta(n).id === d.name)) return refused(messages.declareNameTaken(d.name, d.module))

    // Its values, each a field its kind holds that is not written in the code; its edges, nodes of the project.
    const given = ((): unknown => {
      try {
        return JSON.parse(d.value)
      } catch {
        return undefined
      }
    })()
    if (!values.isObject(given) || Array.isArray(given)) return refused(messages.declareNotAnObject())
    const entries = Object.entries(given as Readonly<Record<string, unknown>>)
    const unknown = entries.find(([k]) => def.fields[k] === undefined && def.edges[k] === undefined)
    if (unknown) {
      const [field] = unknown
      return refused(messages.declareNoSuchField(d.kind, field))
    }
    const inCode = entries.find(([k]) => k === AmendmentField.owner || def.fields[k]?.type === FieldType.body || def.fields[k]?.type === FieldType.fn)
    if (inCode) {
      const [field] = inCode
      return refused(messages.declareNotOnTheLine(field))
    }
    const file = paths.join(o.root, declared.file)
    const dir = paths.dirname(file)
    const fieldValues = Object.fromEntries(entries.filter(([k]) => def.fields[k] !== undefined))
    const edgeTargets: Record<string, { node: (typeof own)[number]; name: string; from?: string }[]> = {}
    for (const [k, v] of entries.filter(([key]) => def.edges[key] !== undefined)) {
      const refs = Array.isArray(v) ? v : [v]
      const targets = []
      for (const r of refs) {
        const [target, ...others] = own.filter((n) => refOf(n) === r || meta(n).id === r)
        if (!target || others.length) return refused(messages.amendNoSuchNode(String(r)))
        const targetFile = c.graph.view(target).decl?.file
        const name = meta(target).id ?? String(r)
        targets.push(meta(target).module === d.module || targetFile === undefined ? { node: target, name } : { node: target, name, from: importedFrom(dir, paths.join(o.root, targetFile)) })
      }
      edgeTargets[k] = targets
    }

    // What it would change: the graph today, without it and with it.
    const node = instantiate(def, { [AmendmentField.owner]: d.by, ...fieldValues, ...Object.fromEntries(Object.entries(edgeTargets).map(([k, ts]) => [k, ts.map((t) => t.node)])) })
    meta(node).id = d.name
    meta(node).module = d.module
    const withIt = (await alsoWith(o, [node], o.today)).c
    const before = JSON.parse(deps.machine.graphJson(c)) as Build
    const now = JSON.parse(deps.machine.graphJson(withIt)) as Build
    const plan = deps.comparison.compare(before, now)
    const heading = messages.declareWouldChange(d.kind, d.name, d.module)
    const lines = deps.comparison.lines(plan, before, now)
    const errorsOf = (cc: typeof c) => new Set(cc.diags.filter((x) => x.severity === Severity.error).map((x) => JSON.stringify([x.node && refOf(x.node), x.what])))
    const had = errorsOf(c)
    const raised = [...errorsOf(withIt)].filter((e) => !had.has(e))
    if (raised.length && !d.accept) return { refused: messages.declareRefused(raised.length), heading, lines }

    // Where it would be recorded: at the end of its module, its kind's function as that file imports it.
    const kind = deps.project.languageModule(o.root, dir, paths.join(layout.kinds, d.kind).split(paths.sep).join(deps.specifiers.separator))
    const edges = Object.fromEntries(Object.entries(edgeTargets).map(([k, ts]) => [k, ts.map(({ name, from }) => (from === undefined ? { name } : { name, from }))]))
    return { heading, lines, record: { file, name: d.name, facade: camel(d.kind), kind, owner: d.by, values: fieldValues, edges, why: d.why } }
  }

  /** A declaration prepared, then recorded by the command that asks it where the project's declarations go, unless refused or only previewed. */
  async function declare(o: Options, d: DeclarationAsked, place: DeclarationPlace): Promise<DeclarationPrepared & { file?: string }> {
    const prepared = await prepareDeclaration(o, d)
    if (prepared.refused !== undefined || !prepared.record || d.dryRun) return prepared
    const recorded = place.declare(prepared.record)
    return { ...prepared, file: paths.relative(o.root, recorded.file) }
  }

  return { prepareDeclaration, declare }
}

export type Api = ReturnType<typeof body>
export default body
