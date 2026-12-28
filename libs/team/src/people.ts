/** Team · People */

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { DeclaredOnce } from "./product"
import { amend } from "#trame/kinds/amendment"
import { approval } from "#trame/kinds/approval"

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
 * ghalaax's signing key, at every date
 * The same key, without a date, as ghalaax decided on 23 December: a project the engine compiles at the scenarios' day
 * in the same process reads the same actors, and a key dated after that day was left out of the graph that a runner's
 * shipment reads, where KeysAsPublished then found no key to check.
 */
export const GhalaaxSigningKeyAtEveryDate = amend(Ghalaax, { keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKEEgyk7vKap024NmuRCYuukgzECCLmTpdz/xt3my8pu"] }, {
  owner: "ghalaax", why: "ghalaax declares the key he signs with at every date; written at his word by claude on 23 December", replaces: [GhalaaxSigningKey],
})

/**
 * ghalaax's token on GitHub
 * The token ghalaax acts with on GitHub, which its command line keeps for his login (gh auth login): what trame doctor
 * --by ghalaax asks GitHub of (g185). Without an end, as gh's login has none; without a date, as his key.
 */
export const GhalaaxTokenOnGitHub = amend(Ghalaax, { tokens: { github: { lives: "gh" } } }, {
  owner: "ghalaax", why: "ghalaax declares where his token on GitHub lives; written at his word by claude on 28 December",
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

/** Claude's login on GitHub, approved by ghalaax, who answers for Claude's actor. */
export const ClaudeOnGitHubApproved = approval({ approves: ClaudeOnGitHub, owner: "ghalaax", why: "approved by ghalaax on 23 December 2026, written at his word by claude" })

/**
 * Claude's signing key
 * The key Claude signs its commits and its evidence with on rtx2, which its account on GitHub publishes as a signing key
 * since 23 December. Without a date, as its login; counted when a seal is checked since g179.
 */
export const ClaudeSigningKey = amend(Claude, { keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPtIhfXmTr4KEQedTUlsv8Lg1LmBpi/PnKcOjicDL6aS"] }, { owner: "claude", why: "Claude declares the key it signs with" })

/**
 * Claude's token on GitHub
 * The token Claude's account advancedcognitivesystems-ai acts with on rtx2, in a file only its user reads, which GitHub
 * ends on 22 December 2027: what trame doctor --by claude asks GitHub of (g185). Without a date, as its login.
 */
export const ClaudeTokenOnGitHub = amend(Claude, { tokens: { github: { lives: "file", at: ".config/claude-github/token", until: "2027-12-22" } } }, {
  owner: "claude", why: "Claude declares where its token on GitHub lives and when it ends",
})

/** Claude's signing key, approved by ghalaax, who answers for Claude's actor. */
export const ClaudeSigningKeyApproved = approval({ approves: ClaudeSigningKey, owner: "ghalaax", why: "approved by ghalaax on 24 December 2026, written at his word by claude" })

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
