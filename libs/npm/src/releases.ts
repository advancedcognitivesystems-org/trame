/** npm · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { ReachedFromNpm } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-12-16",
  what: "npm's source of Trame's packages (an add-on of std's OriginSources) and the command npm-publish, which publishes the newest version a project froze with what it is read with",
  fingerprint: "51f6cb2c68adbe06",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.1.1
 */
export const R0_1_1 = release({
  owner: "trame",
  version: "0.1.1",
  date: "2026-12-16",
  what: "A package npm holds no version of is published only with --first: a person publishes the first, from a machine",
  fingerprint: "4013d03bdea0d30f",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-16",
  what: "Trame's names on npm, published with the library; versions installed as exact dev dependencies; manifests Node resolves by name; which versions a project froze and what each publishes, a strategy",
  fingerprint: "d8debc1d902a9ea1",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-12-17",
  what: "trame npm-publish-all: every project of the repository published with one command at its root, the first time with --first, which attaches each package's workflow as its publisher of trust",
  fingerprint: "1069489c1f4e213d",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-12-17",
  what: "Trame's packages under the scope acsai on npm: acs belongs to someone else",
  fingerprint: "d18c16e23ed9a97d",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.4.1
 */
export const R0_4_1 = release({
  owner: "trame",
  version: "0.4.1",
  date: "2026-12-19",
  what: "Trame's repository in the organization advancedcognitivesystems-org, which npm checks provenance against",
  fingerprint: "58d80372d8c5f1fd",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.5.0
 */
export const R0_5_0 = release({
  owner: "trame",
  version: "0.5.0",
  date: "2026-12-24",
  what: "npm-trust and npm-trust-all: a workflow npm no longer trusts attached again once a version waits for it and its run failed, the publishers npm lists taken off first, then its run run again (std 0.54.0's Runs); the first publication attaches no publisher of trust, which npm lets expire unless its workflow publishes within two days; a version npm refuses says so",
  fingerprint: "d7380d857655d03a",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.5.1
 */
export const R0_5_1 = release({
  owner: "trame",
  version: "0.5.1",
  date: "2026-12-24",
  what: "npm-publish --first deprecates, once, the placeholder for staged publishing npm's first publication of a package leaves (0.0.0-stage), the version published or held; npm's source holds that placeholder as no version of the package",
  fingerprint: "9e98ef0add60b42d",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.5.2
 */
export const R0_5_2 = release({
  owner: "trame",
  version: "0.5.2",
  date: "2026-12-24",
  what: "A person publishes the first version alone: once npm holds one, npm-publish --first publishes none, the newest being the workflow's, by trusted publishing, and still deprecates npm's placeholder",
  fingerprint: "90457ba61812a2bf",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.5.3
 */
export const R0_5_3 = release({
  owner: "trame",
  version: "0.5.3",
  date: "2026-12-25",
  what: "npm-trust fails, and says what it needs, when GitHub's command line cannot read the workflow's runs (std 0.56.0's Runs.newest), rather than taking them as a run that did not fail",
  fingerprint: "b8ac96cedc61067b",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.6.0
 */
export const R0_6_0 = release({
  owner: "trame",
  version: "0.6.0",
  date: "2026-12-26",
  what: "trame npm-onboard, at the repository's root: in each project npm names, npm-publish --first then npm-trust, each doing only what is left; --dry-run on all three says what they would do and does nothing, a change waiting said by std's DetailedExitCodes",
  fingerprint: "355b6dfbd739264f",
  language: "shared",
  serves: [ReachedFromNpm],
})

/**
 * Version 0.7.0
 */
export const R0_7_0 = release({
  owner: "trame",
  version: "0.7.0",
  date: "2026-12-29",
  what: "Published from a machine without GitHub: the composition leaves the runs npm-trust reads to the project, which chooses them (libs/github 0.6.0's GitHubFromAMachine, taken here too)",
  fingerprint: "9efee9ede4de6115",
  language: "shared",
  serves: [ReachedFromNpm],
})
