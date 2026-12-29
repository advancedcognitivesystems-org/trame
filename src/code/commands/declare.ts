// trame declare <kind> <name> <module> <value> --why … --by … [--dry-run] [--accept] (since g188): a node of a kind
// declared at the end of a module of the project, its owner whoever declares it. What it would change is said first
// (the function "A declaration prepared"); unless it is refused, or --dry-run, it is recorded where the project's
// declarations go.

import type { Handler } from "../../../kinds/entry-point"
import type { ProvidedBy } from "../../../trame/kernel"
import type { DeclarationPlace, Terminal } from "../../architecture"
import type { Texts } from "#std/algebra"
import type { CommandMessages } from "../../messages"
import type { Api as PreparationApi } from "./preparation"
import type { Api as DeclaringApi } from "./declaring"

export interface Deps {
  exitStatus: { success: number; failure: number }
  preparation: PreparationApi
  declaring: DeclaringApi
  place: DeclarationPlace
  text: { indent: string }
  texts: ProvidedBy<typeof Texts>
  terminal: Terminal
  messages: ProvidedBy<typeof CommandMessages>
}

const body = (deps: Deps): Handler => async (req) => {
  const { options, refuse } = deps.preparation
  const { messages, terminal } = deps
  const { indent } = deps.text
  const o = options(req.params.command, (req.body as { args: string[] }).args, req.params.commands)
  const [kind, name, module, value] = o.args
  if (kind === undefined || name === undefined || module === undefined || value === undefined || o.why === undefined || o.by === undefined) return refuse(o, [messages.declareUsage()])
  const prepared = await deps.declaring.declare(o, { kind, name, module, value, why: o.why, by: o.by, accept: o.accept, dryRun: o.dryRun }, deps.place)
  if (prepared.heading !== undefined) terminal.write(prepared.heading)
  for (const l of prepared.lines) terminal.write(indent + l)
  if (prepared.refused !== undefined || !prepared.record) return refuse(o, [prepared.refused ?? messages.declareUsage()])
  if (o.dryRun) {
    terminal.write(messages.amendDryRun())
    return { status: deps.exitStatus.success, body: prepared }
  }
  terminal.write(messages.amendWritten(prepared.record.name, deps.texts.optional(prepared.file)))
  return { status: deps.exitStatus.success, body: prepared }
}

export default body
