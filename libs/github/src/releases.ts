/** GitHub · Releases */

// Written by trame release at each version, from the releases already here and the one it freezes: do not edit. A
// release's own record is written after its sources are copied, so it is not in its own copy.

import { release } from "#trame/kinds/release"
import { GitHubAProvider } from "./product"

/**
 * Version 0.1.0
 */
export const R0_1_0 = release({
  owner: "trame",
  version: "0.1.0",
  date: "2026-12-26",
  what: "GitHub as a provider: who holds which role on a repository, read from its collaborators and given by GitHub's command line, never taken away (MembersOnGitHub, an add-on of std 0.57.0's PlatformMembers), with GitHub's roles and its collaborators' API",
  fingerprint: "670ec3d823bc4451",
  language: "shared",
  serves: [GitHubAProvider],
})
