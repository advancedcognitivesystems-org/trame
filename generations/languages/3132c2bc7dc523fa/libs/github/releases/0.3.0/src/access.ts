/** GitHub · Access */

import { code } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { implementation } from "#trame/kinds/implementation"
import { catalog } from "#trame/kinds/catalog"
import { decision } from "#trame/kinds/decision"
import { adr } from "#trame/kinds/adr"
import { IdentityPlaces, GitHubRepositoryApi, TokenPlaces, MembersDecided, AccessJudged, GitSettings, GitConfiguration } from "#std/repository"
import { PersonNeeds } from "#std/tooling"
import { NodeCli, NodeEvents, ExitStatus } from "#std/system"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { TextFile } from "#std/text"
import { GitHubAProvider } from "./product"
import { GitHubRoles } from "./members"

// A person's token on GitHub (std 0.63.0's PersonNeeds and TokenPlaces, g185): where GitHub's command line keeps the
// login of whoever runs it, and what trame doctor --by asks of the token a person's actor declares: whose it is, the
// role it holds on the repository the project's roles give a right on, and the day GitHub ends it.

/**
 * A token on GitHub's API
 * What GitHub's command line and API say of the token a call is made with: whose it is (the user), the day it ends
 * (a header of each answer, for a token that ends), what it holds on a repository; and how gh is given it.
 */
export const GitHubTokens = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub REST API: Users (Get the authenticated user: login), Repositories (Get a repository: permissions), the GitHub-Authentication-Token-Expiration header of a token that ends; GitHub CLI manual: gh api (--include), gh auth token, environment (GH_TOKEN); RFC 9110, section 5.1 (a field line: its name, a colon, its value)",
  url: "https://docs.github.com/en/rest/users/users#get-the-authenticated-user",
  constants: {
    include: { value: "--include", meaning: "gh api prints the answer's status line and headers before its body" },
    user: { value: "user", meaning: "The user whose token makes the call" },
    login: { value: "login", meaning: "A user's login" },
    permissions: { value: "permissions", meaning: "What the user may do on a repository, by the words the API takes" },
    expiration: { value: "github-authentication-token-expiration", meaning: "The header that says when a token ends, in lower case: its day, then its time" },
    variable: { value: "GH_TOKEN", meaning: "The variable gh takes the token of a call from, before its own login" },
    auth: { value: "auth", meaning: "gh's command of its login" },
    token: { value: "token", meaning: "Prints the token gh's login holds" },
    fieldSeparator: { value: ":", meaning: "Between a header's name and its value" },
  },
})

/** The language the library's words are written in. */
export const WordsLanguage = decision<{ tag: string }>({ owner: "trame", value: { tag: "en-GB" } })

/**
 * What the library says of a person's access on GitHub
 */
export const GitHubAccessWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    platform: () => "GitHub",
    nothingAsked: (handle: string) => `nothing is asked of ${handle} on GitHub: they declare no token there, and no role gives them a right`,
    undeclared: (handle: string, right: string, place: string) => `${handle} declares no token on GitHub, where their roles give them ${right} on ${place}: declare on their actor where it lives`,
    noPlace: (handle: string, lives: string) => `nothing chosen reads the token of ${handle}, which lives in ${lives}`,
    unread: (handle: string, why: string) => `the token of ${handle} on GitHub cannot be read: ${why}`,
    noLogin: () => "gh holds no login on this machine: gh auth login",
    noCommitsAsked: (handle: string) => `nothing is asked of the address of ${handle}'s commits: they sign none, or are known on GitHub by no login`,
    accountUnread: (handle: string, login: string) => `GitHub cannot say which address it gives ${login}, and ${handle} declares none`,
    otherAddress: (handle: string, carried: string | undefined, expected: string) =>
      `the commits of ${handle} here carry ${carried ?? "no address"}, which GitHub verifies for none of their signatures: git config --local user.email ${expected}`,
    addressVerified: (handle: string, address: string) => `the commits of ${handle} here carry ${address}, which GitHub verifies for their account`,
  }),
})

/**
 * The token GitHub's command line holds
 * Where a token lives, named gh: the login GitHub's command line keeps for whoever runs it (gh auth token), whatever
 * keeps it for gh (the system's keychain, its configuration).
 */
export const TokenOfGitHubsCommandLine = implementation({
  owner: "trame",
  implements: [TokenPlaces],
  deps: { api: GitHubRepositoryApi, tokens: GitHubTokens, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts, say: GitHubAccessWords },
  body: code.file("./code/token-of-githubs-command-line.ts"),
})

/**
 * A person's access on GitHub
 * An add-on of trame doctor --by: the token the person's actor declares on GitHub, read where it lives, is asked of
 * GitHub (whose it is, when it ends, what it holds on the repository their roles give a right on) and judged; nothing is
 * asked of someone who declares none and whom no role gives a right on GitHub.
 */
export const GitHubAccess = implementation({
  owner: "trame",
  implements: [PersonNeeds],
  deps: {
    places: TokenPlaces, decided: MembersDecided, judged: AccessJudged, identities: IdentityPlaces, api: GitHubRepositoryApi, tokens: GitHubTokens,
    roles: GitHubRoles, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts, counts: Counts, sequences: Sequences, values: ValueTypes,
    file: TextFile, say: GitHubAccessWords,
  },
  body: code.file("./code/github-access.ts"),
})

/**
 * A person's access, asked of GitHub by its command line
 * What a person's token may do on GitHub is GitHub's to say: its command line asks it with the token, as std's adapters
 * of GitHub do.
 */
export const AccessByGitHubsCommandLine = adr({
  owner: "trame",
  context: "Whose a token is, when it ends and what it holds on a repository, only GitHub says: the token's own settings are not readable, but each answer of its API says whose it is and, for a token that ends, when; a repository says what its user may do there.",
  consequences: "GitHubAccess asks GitHub's API by gh, with the token read where the person's actor says it lives (a file, or gh's own login: TokenOfGitHubsCommandLine), and judges what it says by std's AccessJudged; a project chooses them where its people's commands run, and proves them by a check that runs trame doctor --by.",
  rejected: {
    "The token's permissions read one by one": "GitHub says none of a fine-grained token's permissions: what a repository says its user may do, and the commands that use them, are what tell",
    "A client of GitHub's API in the library": "a package more to keep safe, where gh already makes the calls",
  },
  serves: [GitHubAProvider],
  appliedBy: [GitHubAccess, TokenOfGitHubsCommandLine],
})


/**
 * The address GitHub gives an account
 * The address GitHub gives each account for its commits, which it verifies for it: its id, a plus, its login, then its
 * domain; and where its public API says an account's id.
 */
export const GitHubCommitAddresses = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub Docs: Setting your commit email address (the noreply address, ID+USERNAME@users.noreply.github.com); Displaying verification statuses for all of your commits (the committer's address verified on the account that holds the key); REST API: Get a user (id), without a token",
  url: "https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address",
  constants: {
    users: { value: "https://api.github.com/users/", meaning: "Before a login: the account, as anyone reads it" },
    id: { value: "id", meaning: "The account's id" },
    plus: { value: "+", meaning: "Between the id and the login" },
    domain: { value: "@users.noreply.github.com", meaning: "After the login: GitHub's domain of the addresses it gives" },
  },
})

/**
 * The address of a person's commits, as GitHub verifies it
 * An add-on of trame doctor --by (libs/github 0.3.0): the commits of someone who signs them, where they work, carry the
 * address their actor declares (its identity email), or the one GitHub gives their account, without which GitHub shows
 * none of their signatures verified. Nothing is asked of someone who declares no key, or no login on GitHub.
 */
export const CommitAddressOnGitHub = implementation({
  owner: "trame",
  implements: [PersonNeeds],
  deps: { git: GitSettings, config: GitConfiguration, places: IdentityPlaces, addresses: GitHubCommitAddresses, values: ValueTypes, counts: Counts, texts: Texts, say: GitHubAccessWords },
  body: code.file("./code/commit-address-on-github.ts"),
})

/**
 * Commits that GitHub shows verified
 * Decided by ghalaax on 28 December: the address of a person's commits is the one GitHub gives their account, unless
 * their actor declares another.
 */
export const CommitsVerifiedByTheirAddress = adr({
  owner: "trame",
  context: "GitHub shows a commit signed by SSH verified only when the address it carries is one GitHub verifies for the account that holds the key: a commit carrying another address is shown unverified, whatever its signature.",
  consequences: "CommitAddressOnGitHub reads the address git gives the person's commits where they work (std's GitSettings) and compares it with the one their actor declares (identities.email), or else the one GitHub gives their account (its id and login, read from its public API without a token); it says the line that corrects it.",
  rejected: {
    "Always declared on the actor": "decided by ghalaax on 28 December: GitHub's own address by default, which nobody has to write",
    "The account's addresses read by its token": "a token that may read them is one more right a person grants, for what GitHub already gives everyone",
  },
  serves: [GitHubAProvider],
  appliedBy: [CommitAddressOnGitHub],
})
