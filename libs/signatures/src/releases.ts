/** Signatures · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { KeysAsPublished, SealedAsChosen, VersionsThatHold } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-12-10",
  what: "How evidence is sealed, a project's strategy: attribution, and signatures by SSH key, each record saying its way",
  fingerprint: "8256c58c0f905112",
  language: "shared",
  serves: [SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.1.1
 */
export const R0_1_1 = release({
  owner: "trame",
  version: "0.1.1",
  date: "2026-12-10",
  what: "A way seals what the record says with the way that sealed it, as the record keeps it",
  fingerprint: "c525ff50a40e637b",
  language: "shared",
  serves: [SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-10",
  what: "Whether the keys the actors declare are those their people publish: the extension point PublishedKeys, GitHub's signing keys (SigningKeysOnGitHub), the command keys and the composition KeysCheckedOnAMachine; a signature made for another namespace and a record given through an agent played",
  fingerprint: "5d8d850ac4e2f173",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-12-16",
  what: "Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes",
  fingerprint: "7d8b550878f35f0f",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-12-28",
  what: "Whether a person's workspace signs as them, an add-on of trame doctor --by (SignsAsTheirs): git signs each commit there by SSH, with a key their actor declares, published where they are known, or the line that corrects it; trame keys reads every actor the graph declares, a library's too (g186's actors)",
  fingerprint: "3e11729cbe5c8f14",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.4.1
 */
export const R0_4_1 = release({
  owner: "trame",
  version: "0.4.1",
  date: "2026-12-28",
  what: "The scenario of a person's workspace reaches SignsAsTheirs through PersonNeeds, as a project that takes it does: played again in Trame, it reached the add-on directly",
  fingerprint: "0c5e8312b5ec0dd7",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.5.0
 */
export const R0_5_0 = release({
  owner: "trame",
  version: "0.5.0",
  date: "2026-12-28",
  what: "What a workspace lacks to sign as its person, an add-on of trame join (SigningPrepared): git here set to sign each commit with the file of a key the person declares (KeyFiles: KeysOfSshDirectory), or a key of their own made for it by ssh-keygen (NewSigningKey), never the one git signs with now",
  fingerprint: "46d8554384964184",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.6.0
 */
export const R0_6_0 = release({
  owner: "trame",
  version: "0.6.0",
  date: "2026-12-28",
  what: "trame join declares the key it makes: a person who declares no key yet declares the one SigningPrepared made for them (an ActorDeclaration of std 0.66.0); one beside others is theirs to add",
  fingerprint: "e1a6dded4c8cbaed",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})

/**
 * Version 0.7.0
 */
export const R0_7_0 = release({
  owner: "trame",
  version: "0.7.0",
  date: "2026-12-29",
  what: "trame join on a new machine: the key SigningPrepared makes is declared beside the keys the actor declares already, which stay as they are",
  fingerprint: "79faca66a98028c7",
  language: "shared",
  serves: [KeysAsPublished, SealedAsChosen, VersionsThatHold],
})
