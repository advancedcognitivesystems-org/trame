import {
  defineKind, field, optional, edge, doc, keysOf, KindName, ChangeWay, EvidenceSource, ActorField, ActorEdge, type Graph, type View,
} from "../trame/kernel"
import words from "./words"

const say = words()

const edges = {
  approves: edge.one([KindName.amendment, KindName.removal], { label: say.approvalApproves(), inverse: say.approvalApprovedBy() }),
}
const E = keysOf(edges)

const fields = {
  owner: field.owner(say.approvalApprovedBy()),
  why: optional(field.text(say.amendmentReason())),
}
const F = keysOf(fields)

/**
 * Whether whoever answers for what an amendment or a removal changes approved it: by an approval written in the graph
 * (since g166), or by their evidence (since g183, decided by ghalaax on 27 December): sealed, given on it as it is
 * written, by that owner or one of the team that is, never by its author.
 */
export const approvedBy = (self: View, owner: string | undefined, g: Graph): boolean => {
  if (owner === undefined) return false
  if (g.from(self).in(E.approves).nodes().some((a) => a.owner === owner)) return true
  // The actors are read only when evidence approves it: a resolution then depends on who is of the team, never otherwise.
  const now = g.lib.fingerprint?.(self.decl?.sourceText)
  const given = self.evidence.filter((e) => e.source === EvidenceSource.approved && now !== undefined && e.fingerprint === now && e.by !== self.owner)
  if (g.lib.counts.isEmpty(given)) return false
  const team = g.all(KindName.actor).nodes().find((a) => a.field(ActorField.handle) === owner)
  const members = team === undefined ? [] : g.from(team).out(ActorEdge.members).nodes().map((m) => m.field(ActorField.handle))
  return given.some((e) => e.by === owner || members.includes(e.by))
}

/** An approval: someone approves an amendment or a removal (since g166). Shown inside what it approves. */
export const approval = defineKind({
  name: KindName.approval,
  label: { one: say.approvalApproval(), many: say.approvalApprovals() },
  history: true,
  inline: E.approves,
  fields,
  edges,
  /** An approval is a record (D1): once published, nothing of it changes. */
  changes: { [F.owner]: ChangeWay.stated, [F.why]: ChangeWay.stated, [E.approves]: ChangeWay.stated },

  render: (self) => [doc.para(...say.approvalApprovedByBecause(doc.person(self.owner), self.why))],
})
