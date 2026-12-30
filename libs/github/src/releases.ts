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

/**
 * Version 0.2.0
 */
export const R0_2_0 = release({
  owner: "trame",
  version: "0.2.0",
  date: "2026-12-27",
  what: "A person's access on GitHub, an add-on of trame doctor --by (std 0.63.0's PersonNeeds): the token their actor declares there, read where it lives, asked of GitHub by gh api (whose it is, when it ends, what it holds on the repository their roles give a right on) and judged by std's AccessJudged; and the token gh's own login holds, a place a token lives in (TokenOfGitHubsCommandLine)",
  fingerprint: "96a00d72382c7af8",
  language: "shared",
  serves: [GitHubAProvider],
})

/**
 * Version 0.3.0
 */
export const R0_3_0 = release({
  owner: "trame",
  version: "0.3.0",
  date: "2026-12-28",
  what: "The address of a person's commits, as GitHub verifies it, an add-on of trame doctor --by (CommitAddressOnGitHub): the address git gives them where they work, against the one their actor declares or the one GitHub gives their account (GitHubCommitAddresses), with the line that corrects it",
  fingerprint: "e57b7ba6e0321fb8",
  language: "shared",
  serves: [GitHubAProvider],
})

/**
 * Version 0.4.0
 */
export const R0_4_0 = release({
  owner: "trame",
  version: "0.4.0",
  date: "2026-12-28",
  what: "The address of a person's commits, prepared by trame join (AddressPrepared), and asked by doctor --by as a function over GitHub's users (GitHubUsers: UsersOfGitHubsApi, UsersInMemory; AddressExpected), played in memory (AddressAsGitHubVerifies)",
  fingerprint: "5458c9e20d7373dc",
  language: "shared",
  serves: [GitHubAProvider],
})

/**
 * Version 0.5.0
 */
export const R0_5_0 = release({
  owner: "trame",
  version: "0.5.0",
  date: "2026-12-28",
  what: "trame join on GitHub: LoginPrepared declares the login gh holds and that the token lives there, logging in first; KeyPublishedOnGitHub adds the key the person declares to their account as a signing key, with their token (GitHubForJoining, JoiningByGitHubsCommandLine, standard GitHubLoggingIn, decision SigningKeyTitle, ADR JoinedOnGitHub); played in memory (GitHubHere, JoinedOnGitHubInMemory)",
  fingerprint: "f57a2334b0a6c53a",
  language: "shared",
  serves: [GitHubAProvider],
})

/**
 * Version 0.6.0
 */
export const R0_6_0 = release({
  owner: "trame",
  version: "0.6.0",
  date: "2026-12-29",
  what: "GitHub's adapters, moved from std: its API and command line for a repository (GitHubCliRepository), its pull requests and their automatic merge (GitHubCliPullRequests, AutoMergeByGitHubCli, AutoMergeInAClaudeSession), the runs of its workflows (GitHubCliRuns), a project's history on its site (HistoryOnGitHub, PlaceOnGitHubSettings), with the standards they cite; the composition GitHubFromAMachine (ADR AdaptersOfGitHub, GitHubTakenWhole)",
  fingerprint: "de176cb51dc57b3d",
  language: "shared",
  serves: [GitHubAProvider],
})

/**
 * Version 0.7.0
 */
export const R0_7_0 = release({
  owner: "trame",
  version: "0.7.0",
  date: "2026-12-30",
  what: "gh's login renews the token it holds: TokenOfGitHubsCommandLine says so (std 0.70.0's TokenPlace.renews), and GitHubAccess hands it to AccessJudged, which leaves aside the end of the moment's token",
  fingerprint: "f676af05e36972a6",
  language: "shared",
  serves: [GitHubAProvider],
})
