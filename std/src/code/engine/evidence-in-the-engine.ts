// The project's evidence, on a machine: recorded by the engine for the project it prepared to find the command (since
// g149), read when the command asks. Run without an engine, it has none; run by a generation before g149, nothing comes
// back, and it says so.

import { runningEngine } from "#trame/kernel"
import type { BodyOf, BroughtBack, EvidenceAsked } from "#trame/kernel"
import type { EvidenceInTheEngine } from "../../engine"

const body: BodyOf<typeof EvidenceInTheEngine> = ({ say }) => {
  /** The project the engine prepared to find the command. */
  const preparedProject = () => {
    const engine = runningEngine()
    if (!engine) throw new Error(say.noEngine())
    const prepared = engine.api.prepared()
    if (!prepared) throw new Error(say.nothingPrepared())
    return prepared
  }
  return {
    bringBack: async (brought: BroughtBack) => {
      const prepared = preparedProject()
      if (prepared.bringBack === undefined) return { refused: say.noWayBack() }
      return prepared.bringBack(brought)
    },
    // What a person gives (std 0.61.0), as trame evidence records it, by the engine: since g146.
    give: async (asked: EvidenceAsked) => {
      const prepared = preparedProject()
      if (prepared.evidence === undefined) return { refused: say.noEvidenceGiven() }
      return prepared.evidence(asked)
    },
  }
}

export default body
