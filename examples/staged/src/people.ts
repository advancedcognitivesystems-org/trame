/** Staged · People */

import { ActorSort } from "#trame/kernel"
import { actor } from "#trame/kinds/actor"
import { amend } from "#trame/kinds/amendment"
import { PageInStages } from "./product"

// Who signs evidence on the page shipped in stages, for Trame's scenarios (since g179): a person whose key an
// amendment declares, from a day after the scenarios' day, as a person declares a key once they have one.

/**
 * Ada
 * Who signs the evidence of the page with her key.
 */
export const Ada = actor({ owner: "ada", handle: "ada", sort: ActorSort.person, serves: [PageInStages] })

/**
 * Ada's signing key
 * The key Ada signs with, declared on the fifteenth of November: the key of libs/signatures' samples of seals, whose
 * private part was thrown away once the samples were signed.
 */
export const AdaSigningKey = amend(Ada, { keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT8"] }, {
  owner: "ada", why: "Ada declares the key she signs with", from: "2026-11-15",
})
