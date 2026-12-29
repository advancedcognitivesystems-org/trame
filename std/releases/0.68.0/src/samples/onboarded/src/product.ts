/** An onboarded project · Product */

// The project std's scenario of trame onboard compiles (ProjectCompiledHere), as #std/samples/onboarded: its people,
// the roles they hold, the shipments that bring it onto its platforms, each by its role, and one more shipment that is
// no step of the onboarding; a decision Ada answers for, as one of the team that owns it (std 0.62.0), which Bea amends
// (std 0.61.0). It is never built: its graph is what the engine compiles of it.

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { goal } from "#trame/kinds/goal"
import { role } from "#trame/kinds/role"
import { shipment } from "#trame/kinds/shipment"
import { decision } from "#trame/kinds/decision"
import { amend } from "#trame/kinds/amendment"

/**
 * The project is where its people work
 * Its repository, its packages and its people's machines, each as its graph says.
 */
export const OnItsPlatforms = goal({ owner: "ada" })

/**
 * Ada
 * Who administers the project and maintains it.
 */
export const Ada = actor({ owner: "ada", handle: "ada", sort: ActorSort.person, serves: [OnItsPlatforms] })

/**
 * Bea
 * Who maintains the project.
 */
export const Bea = actor({ owner: "ada", handle: "bea", sort: ActorSort.person, serves: [OnItsPlatforms] })

/**
 * Keepers
 * The team that keeps the project's rules: Ada answers for what it owns.
 */
export const Keepers = actor({ owner: "ada", handle: "keepers", sort: ActorSort.team, members: [Ada], serves: [OnItsPlatforms] })

/**
 * Administrators
 * Who set the project's platforms.
 */
export const Administrators = role({ owner: "ada", people: ["ada"] })

/**
 * Maintainers
 * Who work on the project's code.
 */
export const Maintainers = role({ owner: "ada", people: ["ada", "bea"] })

/**
 * The repository on its forge
 * Its settings as the graph decides them.
 */
export const OnTheForge = shipment({ owner: "ada", target: "forge", ships: [], by: Administrators, onboarding: true })

/**
 * The packages on their registry
 * Each package there, its publisher trusted.
 */
export const OnTheRegistry = shipment({ owner: "ada", target: "registry", ships: [], by: Administrators, onboarding: true })

/**
 * The maintainers' machines
 * Each maintainer's machine set as the project needs it.
 */
export const MachinesSet = shipment({ owner: "ada", target: "machines", ships: [], by: Maintainers, onboarding: true })

/**
 * A version released
 * What the maintainers ship, which is no step of the onboarding.
 */
export const Released = shipment({ owner: "ada", target: "release", ships: [], by: Maintainers })

/**
 * How many people read a change
 * What the keepers decide for the project.
 */
export const Readers = decision<{ count: number }>({ owner: "keepers", value: { count: 1 } })

/**
 * Two readers
 * Bea asks for a second reader, which Ada, of the team that answers for it, approves or not.
 */
export const TwoReaders = amend(Readers, { value: { count: 2 } }, { owner: "bea", why: "Each change read by two people" })
