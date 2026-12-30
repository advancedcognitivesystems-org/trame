/** GitHub · Access */

import { code } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { implementation } from "#trame/kinds/implementation"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { ActorField, type PersonAsked } from "#trame/kernel"
import { catalog } from "#trame/kinds/catalog"
import { decision } from "#trame/kinds/decision"
import { adr } from "#trame/kinds/adr"
import { IdentityPlaces, TokenPlaces, MembersDecided, AccessJudged, GitSettings, GitSettingsWritten, GitConfiguration } from "#std/repository"
import { GitHubRepositoryApi } from "./repository"
import { PersonNeeds, PersonPreparations } from "#std/tooling"
import { NodeCli, NodeEvents, ExitStatus } from "#std/system"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { TextFile } from "#std/text"
import { GitHubAProvider } from "./product"
import { GitHubRoles } from "./members"
import { SigningKeys, GitSigning } from "#signatures/seals"
import { PublishedKeys } from "#signatures/published"
import { ReferenceSyntax } from "#std/engine"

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
    setAddress: (address: string) => `git here gives your commits ${address}, which GitHub verifies for your account: user.email, in this repository's configuration`,
    addressSet: (address: string) => `git here gives your commits ${address}`,
    logIn: () => "logged in to GitHub by gh (gh auth login, on this terminal), then your login and where your token lives declared on your actor",
    declareLogin: (login: string) => `your login on GitHub, ${login}, and your token, kept by gh's login, declared on your actor`,
    loginDeclared: (login: string) => `your actor declares ${login}, and your token in gh's login`,
    notLoggedIn: () => "gh holds no login on GitHub here",
    declaresLogin: (handle: string) => `${handle} declares their login on GitHub, read from gh's login by trame join`,
    declaresToken: (handle: string) => `${handle} declares where their token on GitHub lives: gh's login, by trame join`,
    publishKey: (file: string, login: string) => `${file} published on GitHub as a signing key of ${login}, with your token`,
    keyPublished: (file: string) => `${file} is published on GitHub as your signing key`,
    keyNotPublished: () => "GitHub refused the key: your token may lack the right to add signing keys (SSH signing keys, write)",
    noToken: (why: string) => `no token to publish it with: ${why}`,
  }),
})

/**
 * The token GitHub's command line holds
 * Where a token lives, named gh: the login GitHub's command line keeps for whoever runs it (gh auth token), whatever
 * keeps it for gh (the system's keychain, its configuration); a place that renews the token it holds (libs/github
 * 0.7.0: gh refreshes an expiring one before its end).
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

/** GitHub's accounts, as anyone reads them (libs/github 0.4.0). */
export interface GitHubAccounts {
  /** The id of the account a login names; nothing when GitHub cannot say. */
  id(login: string): Promise<number | undefined>
}

/**
 * GitHub's users
 * What GitHub says of an account a login names, without a token: its id.
 */
export const GitHubUsers = port<GitHubAccounts>({ owner: "trame", declaredEffects: { id: ["network", "asynchronous"] } })

/**
 * GitHub's users, by its public API
 * An account's id, read by Node.js's fetch from GitHub's public API, without a token; nothing when GitHub cannot be
 * reached or names no such account (libs/github 0.4.0).
 */
export const UsersOfGitHubsApi = implementation({
  owner: "trame",
  implements: [GitHubUsers],
  deps: { addresses: GitHubCommitAddresses, values: ValueTypes, texts: Texts },
  body: code.file("./code/users-of-githubs-api.ts"),
})

/**
 * The address a person's commits should carry
 * The one their actor declares (its identity email), or else the one GitHub gives their account: its id, a plus, its
 * login, GitHub's domain; nothing when neither can be said (libs/github 0.4.0).
 */
export const AddressExpected = fn({
  owner: "trame",
  serves: [GitHubAProvider],
  deps: { places: IdentityPlaces, users: GitHubUsers, addresses: GitHubCommitAddresses, texts: Texts },
  body: ({ places, users, addresses, texts }) => async (person: PersonAsked, login: string): Promise<string | undefined> => {
    const [, email] = places
    const declared = person.identities[String(email)]
    if (declared !== undefined) return declared
    const id = await users.id(login)
    return id === undefined ? undefined : texts.concat([String(id), addresses.plus, login, addresses.domain])
  },
})

/**
 * The address of a person's commits, as GitHub verifies it
 * An add-on of trame doctor --by (libs/github 0.3.0; a function over GitHub's users since 0.4.0): the commits of someone
 * who signs them, where they work, carry the address GitHub verifies for them (AddressExpected), without which GitHub
 * shows none of their signatures verified. Nothing is asked of someone who declares no key, or no login on GitHub.
 */
export const CommitAddressOnGitHub = fn({
  owner: "trame",
  implements: [PersonNeeds],
  serves: [GitHubAProvider],
  deps: { git: GitSettings, config: GitConfiguration, places: IdentityPlaces, expected: AddressExpected, counts: Counts, say: GitHubAccessWords },
  body: ({ git, config, places, expected, counts, say }) => ({
    ask: async (person: PersonAsked) => {
      const { handle } = person
      const [github] = places
      const login = person.identities[String(github)]
      if (login === undefined || counts.isEmpty(person.keys)) return { holds: true, says: say.noCommitsAsked(handle) }
      const address = await expected(person, login)
      if (address === undefined) return { holds: false, says: say.accountUnread(handle, login) }
      const carried = git.get(config.email)
      if (carried?.toLowerCase() !== address.toLowerCase()) return { holds: false, says: say.otherAddress(handle, carried, address) }
      return { holds: true, says: say.addressVerified(handle, address) }
    },
  }),
})

/**
 * The address of a person's commits, prepared
 * An add-on of trame join (libs/github 0.4.0): git here gives the commits of someone who signs them the address GitHub
 * verifies for them, when it gives another; nothing otherwise.
 */
export const AddressPrepared = fn({
  owner: "trame",
  implements: [PersonPreparations],
  serves: [GitHubAProvider],
  deps: { git: GitSettings, written: GitSettingsWritten, config: GitConfiguration, places: IdentityPlaces, expected: AddressExpected, counts: Counts, say: GitHubAccessWords },
  body: ({ git, written, config, places, expected, counts, say }) => ({
    lacks: async (person: PersonAsked) => {
      const [github] = places
      const login = person.identities[String(github)]
      if (login === undefined || counts.isEmpty(person.keys)) return []
      const address = await expected(person, login)
      if (address === undefined || git.get(config.email)?.toLowerCase() === address.toLowerCase()) return []
      return [{ says: say.setAddress(address), act: async () => ({ done: written.write(config.email, address), says: say.addressSet(address) }) }]
    },
  }),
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
  appliedBy: [CommitAddressOnGitHub, AddressPrepared, UsersOfGitHubsApi, AddressExpected],
})


// What joins a person on GitHub (libs/github 0.5.0, add-ons of trame join) -----------------------------------------------

/**
 * Logins and keys by GitHub's command line
 * How gh logs a person in on its terminal, says whose a token is, and adds a signing key to the account a token is of.
 */
export const GitHubLoggingIn = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub CLI manual: gh auth login (interactive), gh api user (login), gh ssh-key add (--type signing, --title)",
  url: "https://cli.github.com/manual/gh_ssh-key_add",
  constants: {
    login: { value: "login", meaning: "After auth: logs in, asking on the terminal" },
    sshKey: { value: "ssh-key", meaning: "gh's command of the account's SSH keys" },
    add: { value: "add", meaning: "Adds a public key's file" },
    type: { value: "--type", meaning: "What the key is for" },
    signing: { value: "signing", meaning: "Signing commits" },
    title: { value: "--title", meaning: "What the key is called on the account" },
  },
})

/**
 * What a signing key is called on GitHub
 * Decided on 28 December: the key trame join publishes is called after Trame, so that its person tells it from others.
 */
export const SigningKeyTitle = decision<{ title: string }>({
  owner: "trame",
  value: { title: "trame signing" },
  rejected: { "The machine's name": "a machine's name says where, not what the key signs" },
})

/** What GitHub's command line does for a person who joins (libs/github 0.5.0). */
export interface GitHubJoining {
  /** Logs in on the terminal, the person answering gh: whether they did. */
  logIn(): Promise<boolean>
  /** Whose a token is: the login, or nothing when GitHub refuses it. */
  whose(token: string): Promise<string | undefined>
  /** Adds a public key's file as a signing key of the account a token is of: whether GitHub did. */
  addSigningKey(token: string, publicFile: string, title: string): Promise<boolean>
}

/**
 * GitHub, for a person who joins
 * Logging in on the terminal, whose a token is, a signing key added to an account.
 */
export const GitHubForJoining = port<GitHubJoining>({
  owner: "trame",
  declaredEffects: { logIn: ["read", "process", "terminal", "asynchronous"], whose: ["read", "process", "network", "asynchronous"], addSigningKey: ["read", "process", "network", "asynchronous"] },
})

/**
 * GitHub, for a person who joins, by its command line
 * gh auth login on the terminal; gh api user and gh ssh-key add with the token given (libs/github 0.5.0).
 */
export const JoiningByGitHubsCommandLine = implementation({
  owner: "trame",
  implements: [GitHubForJoining],
  deps: { api: GitHubRepositoryApi, tokens: GitHubTokens, logging: GitHubLoggingIn, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts, values: ValueTypes },
  body: code.file("./code/joining-by-githubs-command-line.ts"),
})

/**
 * A person's login and token on GitHub, prepared
 * An add-on of trame join (libs/github 0.5.0): a person who declares no login on GitHub, or no token there, declares
 * the login gh holds and that their token lives in it; logged in first by gh when it holds none. Nothing when both are
 * declared.
 */
export const LoginPrepared = fn({
  owner: "trame",
  implements: [PersonPreparations],
  serves: [GitHubAProvider],
  deps: { places: TokenPlaces, github: GitHubForJoining, identities: IdentityPlaces, api: GitHubRepositoryApi, references: ReferenceSyntax, texts: Texts, say: GitHubAccessWords },
  body: ({ places, github, identities, api, references, texts, say }) => {
    const [platform] = identities
    const gh = () => places.find((p) => p.place === api.program)
    /** Whose gh's login is: its login, or nothing. */
    const holder = async () => {
      const token = (await gh()?.read(String(platform), undefined))?.token
      return token === undefined ? undefined : github.whose(token)
    }
    return {
      lacks: async (person: PersonAsked) => {
        const login = person.identities[String(platform)]
        const token = person.tokens[String(platform)]
        if (login !== undefined && token !== undefined) return []
        /** What declares the login and the token, as far as each lacks. */
        const declaring = (held: string) => [
          ...(login === undefined ? [{ path: texts.concat([ActorField.identities, references.separator, String(platform)]), value: held, why: say.declaresLogin(person.handle) }] : []),
          ...(token === undefined ? [{ path: texts.concat([ActorField.tokens, references.separator, String(platform)]), value: { lives: api.program }, why: say.declaresToken(person.handle) }] : []),
        ]
        const held = await holder()
        if (held !== undefined) return login === undefined || login === held ? [{ says: say.declareLogin(held), act: async () => ({ done: true, says: say.loginDeclared(held), declares: declaring(held) }) }] : []
        return [{
          says: say.logIn(),
          act: async () => {
            const logged = (await github.logIn()) ? await holder() : undefined
            return logged === undefined ? { done: false, says: say.notLoggedIn() } : { done: true, says: say.loginDeclared(logged), declares: declaring(logged) }
          },
        }]
      },
    }
  },
})

/**
 * A person's signing key, published on GitHub
 * An add-on of trame join (libs/github 0.5.0): the key git signs with where the person works, when their actor declares
 * it (or this run did) and GitHub does not publish it as theirs, is added to their account as a signing key with the
 * token their actor declares there; GitHub refuses it when the token may not add signing keys, and join says so.
 */
export const KeyPublishedOnGitHub = fn({
  owner: "trame",
  implements: [PersonPreparations],
  serves: [GitHubAProvider],
  deps: { keys: SigningKeys, published: PublishedKeys, places: TokenPlaces, github: GitHubForJoining, identities: IdentityPlaces, git: GitSigning, title: SigningKeyTitle, texts: Texts, say: GitHubAccessWords },
  body: ({ keys, published, places, github, identities, git, title, texts, say }) => ({
    lacks: async (person: PersonAsked) => {
      const [platform] = identities
      const login = person.identities[String(platform)]
      const atHand = keys.key()
      if (login === undefined || atHand === undefined || !person.keys.includes(atHand.public)) return []
      const listed = await published.find((p) => p.place === platform)?.keys(login)
      if (listed?.includes(atHand.public)) return []
      const publicFile = atHand.file.endsWith(git.public) ? atHand.file : texts.concat([atHand.file, git.public])
      return [{
        says: say.publishKey(publicFile, login),
        act: async () => {
          const declared = person.tokens[String(platform)]
          const read = declared === undefined ? undefined : await places.find((p) => p.place === declared.lives)?.read(String(platform), declared.at)
          if (read?.token === undefined) return { done: false, says: say.noToken(read?.why ?? say.notLoggedIn()) }
          return (await github.addSigningKey(read.token, publicFile, title.title)) ? { done: true, says: say.keyPublished(publicFile) } : { done: false, says: say.keyNotPublished() }
        },
      }]
    },
  }),
})

/**
 * Joined on GitHub
 * Decided by ghalaax on 28 December, with trame join: a person's login, token and signing key on GitHub are declared
 * and published as they join.
 */
export const JoinedOnGitHub = adr({
  owner: "trame",
  context: "A person who joins has a login on GitHub and a token, which their actor does not declare yet, and a signing key GitHub does not publish yet: doctor --by says so, line by line.",
  consequences: "LoginPrepared declares the login gh holds and that the token lives in gh's login, logging in first when gh holds none; KeyPublishedOnGitHub adds the key the person signs with to their account as a signing key, with the token their actor declares (SigningKeyTitle); both by GitHub's command line (JoiningByGitHubsCommandLine), each asked by trame join.",
  rejected: {
    "A token made by join": "a token's rights and end are its person's to choose, on GitHub's site",
    "The key published with another's token": "a key goes to the account of the person whose token adds it",
  },
  serves: [GitHubAProvider],
  appliedBy: [LoginPrepared, KeyPublishedOnGitHub, JoiningByGitHubsCommandLine],
})
