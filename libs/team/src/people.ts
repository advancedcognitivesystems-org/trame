/** Team · People */

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { DeclaredOnce } from "./product"
import { amend } from "#trame/kinds/amendment"

// Who works on Trame's repository (C4): a person, an agent that acts for people, a machine that runs what they start,
// and the team they make, which owns most of the repository's nodes.

/**
 * ghalaax
 * The person who leads Trame and owns its repository on GitHub.
 */
export const Ghalaax = actor({ owner: "ghalaax", handle: "ghalaax", sort: ActorSort.person, identities: { github: "ghalaax" }, serves: [DeclaredOnce] })

/**
 * ghalaax's signing key
 * The key git signs ghalaax's commits and evidence with, as GitHub publishes it.
 */
export const GhalaaxSigningKey = amend(Ghalaax, { keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKEEgyk7vKap024NmuRCYuukgzECCLmTpdz/xt3my8pu"] }, {
    owner: "ghalaax", why: "ghalaax declares the key he signs with", from: "2026-12-21",
})
/**
 * Claude
 * An agent, Anthropic's model, who writes Trame with ghalaax and gives the evidence of what it runs, in its own name.
 */
export const Claude = actor({ owner: "ghalaax", handle: "claude", sort: ActorSort.agent, serves: [DeclaredOnce] })

/**
 * Claude on GitHub
 * Claude's own account on GitHub since 21 December, advancedcognitivesystems-ai, which ghalaax gave it: Claude opens
 * and merges pull requests with it, and what a workflow runs for that login is Claude's. The amendment has no date, as
 * NamesUnderAcsai: a project the engine compiles at the scenarios' day in the same process reads the same actors, and a
 * date after that day would leave the login out of the graph that a shipment reads.
 */
export const ClaudeOnGitHub = amend(Claude, { identities: { github: "advancedcognitivesystems-ai" } }, { owner: "claude", why: "Claude works on GitHub with its own account since 21 December" })

/**
 * The runner of GitHub Actions
 * The machine GitHub starts for a workflow of the repository: it ships what the workflow runs, for whoever started it.
 */
export const GitHubRunner = actor({ owner: "ghalaax", handle: "github-actions", sort: ActorSort.machine, identities: { github: "github-actions[bot]" }, serves: [DeclaredOnce] })

/**
 * Trame's team
 * The people who write Trame together: the owner of the nodes of the engine, the language and the libraries.
 */
export const Trame = actor({ owner: "ghalaax", handle: "trame", sort: ActorSort.team, members: [Ghalaax, Claude], serves: [DeclaredOnce] })
