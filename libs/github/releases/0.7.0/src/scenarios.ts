/** GitHub · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario } from "#trame/kinds/scenario"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { adr } from "#trame/kinds/adr"
import type { PersonAsked } from "#trame/kernel"
import { Strategy, Plugin } from "#std/patterns"
import { EarlierVersions } from "#std/tooling"
import { HistoryOnGitHub, PlaceOnGitHubSettings, type PlaceOnGitHub } from "./repository"
import { PersonNeeds, PersonPreparations } from "#std/tooling"
import { KeyInMemory, KeysKept } from "#signatures/seals"
import { KeysPublishedHere, KeysPublishedKept } from "#signatures/keys"
import { GitSettings, GitSettingsKept, GitSettingsInMemory, GitConfiguration, TokenPlaces, IdentityPlaces } from "#std/repository"
import { GitHubRepositoryApi } from "./repository"
import { AsTheLanguageSays } from "#judgment/hardening"
import { GitHubAProvider } from "./product"
import { GitHubUsers, CommitAddressOnGitHub, AddressPrepared, AddressExpected, WordsLanguage, GitHubForJoining, LoginPrepared, KeyPublishedOnGitHub, SigningKeyTitle, GitHubAccessWords } from "./access"

// What the library offers is played here in memory: GitHub's accounts as a scenario says them, git's configuration as
// it sets it. Its realizations on a machine (gh, GitHub's API) are proved where a project runs them.

/**
 * Test
 * Where the library's scenarios run.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/**
 * The language's judgment, in the scenarios
 */
export const JudgedAsTheLanguageSays = binding({ owner: "trame", chooses: [AsTheLanguageSays], environments: [Test], follows: [Strategy], serves: [GitHubAProvider] })

/** What a scenario says of GitHub's accounts: the id of a login. */
export interface AccountsScript {
  name(login: string, id: number | undefined): void
}

/** The accounts a scenario keeps. */
export const UsersKept = port<AccountsScript>({ owner: "trame", declaredEffects: [] })

/**
 * GitHub's users in memory
 * In a scenario, an account has the id the scenario says, none otherwise.
 */
export const UsersInMemory = fn({
  owner: "trame", implements: [GitHubUsers, UsersKept], serves: [GitHubAProvider],
  body: () => {
    const ids = new Map<string, number | undefined>()
    return { id: async (login: string) => ids.get(login), name: (login: string, id: number | undefined) => void ids.set(login, id) }
  },
})

/** What a scenario says of GitHub's command line: the token gh holds, the one it holds once logged in, whose a token is. */
export interface GitHubScript {
  hold(token: string | undefined): void
  logsIn(token: string | undefined): void
  owns(token: string, login: string): void
  /** The signing keys added: each the login of the token that added it, the public file, its title. */
  added(): readonly { readonly login: string; readonly file: string; readonly title: string }[]
}

/** GitHub's command line, as a scenario keeps it. */
export const GitHubKept = port<GitHubScript>({ owner: "trame", declaredEffects: [] })

/**
 * GitHub's command line in memory
 * In a scenario, gh holds the token the scenario says, holds another once logged in when the scenario says one, and
 * a token is the login's the scenario says; a key is added only with a token GitHub knows (libs/github 0.5.0).
 */
export const GitHubHere = fn({
  owner: "trame", implements: [TokenPlaces, GitHubForJoining, GitHubKept], serves: [GitHubAProvider],
  deps: { api: GitHubRepositoryApi, say: GitHubAccessWords },
  body: ({ api, say }) => {
    let held: string | undefined
    let logging: string | undefined
    const owners = new Map<string, string>()
    const added: { login: string; file: string; title: string }[] = []
    return {
      place: api.program,
      renews: true,
      read: async () => (held === undefined ? { why: say.notLoggedIn() } : { token: held }),
      logIn: async () => {
        held = logging
        return held !== undefined
      },
      whose: async (token: string) => owners.get(token),
      addSigningKey: async (token: string, file: string, title: string) => {
        const login = owners.get(token)
        if (login === undefined) return false
        added.push({ login, file, title })
        return true
      },
      hold: (token: string | undefined) => void (held = token),
      logsIn: (token: string | undefined) => void (logging = token),
      owns: (token: string, login: string) => void owners.set(token, login),
      added: () => [...added],
    }
  },
})

/**
 * Where the scenarios' project is on GitHub
 * A library's documents in a repository on GitHub, and the commits GitHub shows of them (libs/github 0.6.0).
 */
export const HistorySamples = decision<{ place: PlaceOnGitHub; url: string; name: string }>({
  owner: "trame",
  value: {
    place: { repository: "owner/project", branch: "main", path: "libs/a-library/docs" },
    url: "https://github.com/owner/project/commits/main/libs/a-library/docs", name: "GitHub",
  },
})

/**
 * Where the scenarios' project is on GitHub, as its settings say
 */
export const PlaceOfTheScenarios = fn({
  owner: "trame", implements: [PlaceOnGitHubSettings], serves: [GitHubAProvider],
  deps: { data: HistorySamples },
  body: ({ data }) => data.place,
})

/**
 * In memory
 * In the scenarios, GitHub's accounts, its command line, git's configuration, the key at hand and the keys published
 * are what a scenario says; doctor asks the address of the commits, join prepares it, with the login and the key.
 */
export const InMemory = binding({ owner: "trame", chooses: [UsersInMemory, GitSettingsInMemory, KeyInMemory, PlaceOfTheScenarios], environments: [Test], follows: [Strategy], serves: [GitHubAProvider] })

/**
 * The history, on GitHub, in the scenarios
 */
export const HistoryHere = binding({ owner: "trame", chooses: [HistoryOnGitHub], environments: [Test], follows: [Plugin], serves: [GitHubAProvider] })

/**
 * Asked and prepared, in the scenarios
 */
export const AddressAskedAndPrepared = binding({ owner: "trame", chooses: [CommitAddressOnGitHub, AddressPrepared, LoginPrepared, KeyPublishedOnGitHub], environments: [Test], follows: [Plugin], serves: [GitHubAProvider] })

/**
 * gh's login and the keys published, in the scenarios
 */
export const TokenOfGhHere = binding({ owner: "trame", chooses: [GitHubHere, KeysPublishedHere], environments: [Test], follows: [Plugin], serves: [GitHubAProvider] })

/**
 * Played in memory
 * GitHub answers only on the network, and a person's git is theirs: the scenarios say both.
 */
export const PlayedInMemory = adr({
  owner: "trame",
  context: "GitHub's API answers only on the network, and its accounts are other people's; a person's git configuration is theirs, on their machine.",
  consequences: "The scenarios choose UsersInMemory and std's GitSettingsInMemory in Test, and reach doctor's and join's add-ons through their extension points, as a project that takes them does.",
  rejected: { "GitHub's API in the scenarios": "a build would need the network, and its answers would change with GitHub" },
  serves: [GitHubAProvider],
  appliedBy: [JudgedAsTheLanguageSays, InMemory, AddressAskedAndPrepared, TokenOfGhHere, HistoryHere],
})

/**
 * A person whose commits GitHub verifies
 * Ada, known on GitHub as ada, account 7, who declares a key; the address GitHub gives her; another.
 */
export const AddressSamples = decision<{ person: PersonAsked; id: number; given: string; other: string }>({
  owner: "trame",
  value: {
    person: { handle: "ada", identities: { github: "ada" }, keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda"], tokens: {}, today: "2026-12-28" },
    id: 7,
    given: "7+ada@users.noreply.github.com",
    other: "ada@example.org",
  },
})

/**
 * What the scenario of the address checks
 */
export const AddressChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    unsigned: () => "of someone who declares no key, nothing is asked nor prepared",
    other: () => "commits carrying another address than GitHub's do not hold, and join sets GitHub's",
    given: () => "commits carrying the address GitHub gives the account hold, and nothing is prepared",
    declared: () => "an address the actor declares is the one expected",
    unread: () => "an account GitHub cannot say does not hold, and nothing is prepared",
  }),
})

/**
 * The address of a person's commits, asked and prepared
 * In memory: of someone who signs nothing, nothing; with another address, doctor fails and join sets the one GitHub
 * gives the account, which then holds; one the actor declares is the one expected; an account GitHub cannot say fails.
 */
export const AddressAsGitHubVerifies = scenario({
  owner: "trame",
  verifies: [CommitAddressOnGitHub, AddressPrepared, AddressExpected, UsersInMemory, GitSettingsInMemory],
  env: Test,
  deps: {
    needs: PersonNeeds, preparations: PersonPreparations, users: UsersKept, git: GitSettings, kept: GitSettingsKept, config: GitConfiguration,
    data: AddressSamples, checks: AddressChecks,
  },
  body: ({ needs, preparations, users, git, kept, config, data, checks }) => async (check) => {
    const [asked] = needs
    const [prepared] = preparations
    if (asked === undefined || prepared === undefined) return
    const { person, id, given, other } = data
    const [login] = Object.values(person.identities)
    if (login === undefined) return
    const unsigned = { ...person, keys: [] }
    check(checks.unsigned(), (await asked.ask(unsigned)).holds && !(await prepared.lacks(unsigned)).length)
    users.name(login, id)
    kept.set(config.email, other)
    const failing = await asked.ask(person)
    const [setting] = await prepared.lacks(person)
    const set = await setting?.act()
    check(checks.other(), !failing.holds && set?.done === true && git.get(config.email) === given)
    check(checks.given(), (await asked.ask(person)).holds && !(await prepared.lacks(person)).length)
    const declaring = { ...person, identities: { ...person.identities, email: other } }
    check(checks.declared(), !(await asked.ask(declaring)).holds && Boolean((await prepared.lacks(declaring)).length))
    users.name(login, undefined)
    check(checks.unread(), !(await asked.ask(person)).holds && !(await prepared.lacks(person)).length)
  },
})

/**
 * Someone who joins on GitHub
 * Ada, who declares nothing yet; the token gh holds once she logs in, and one GitHub knows nobody by; her key, by its
 * private file and its public one; another key.
 */
export const JoinSamples = decision<{ person: PersonAsked; login: string; token: string; unknown: string; file: string; publicFile: string; key: string; other: string; elsewhere: string }>({
  owner: "trame",
  value: {
    person: { handle: "ada", identities: {}, keys: [], tokens: {}, today: "2026-12-28" },
    login: "ada",
    token: "token-of-ada",
    unknown: "token-of-nobody",
    file: "/home/ada/.ssh/trame-signing",
    publicFile: "/home/ada/.ssh/trame-signing.pub",
    key: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda",
    other: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOtherOtherOtherOtherOtherOtherOtherOther",
    elsewhere: "a-keychain",
  },
})

/**
 * What the scenario of joining on GitHub checks
 */
export const JoinChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    notLoggedIn: () => "gh holding no login, join asks to log in, and declares nothing when the person does not",
    loggedIn: () => "logged in, the person declares the login gh holds and that their token lives there",
    held: () => "gh holding a login, join declares it with the token, the token alone when the login is declared, nothing for another login",
    declared: () => "a person who declares both is asked nothing",
    published: () => "a key the person declares and GitHub does not publish is added to their account as a signing key, by its public file",
    already: () => "a key GitHub publishes, one the person does not declare, or no key at hand, is not asked",
    refused: () => "without a token, where nothing reads it, or with one GitHub refuses, the key is not added",
  }),
})

/**
 * Joined on GitHub, in memory
 * Ada logs in by gh and declares her login and her token there; then her key is added to her account as a signing key.
 */
export const JoinedOnGitHubInMemory = scenario({
  owner: "trame",
  verifies: [LoginPrepared, KeyPublishedOnGitHub, GitHubHere],
  env: Test,
  deps: {
    preparations: PersonPreparations, github: GitHubKept, keys: KeysKept, published: KeysPublishedKept, places: TokenPlaces, api: GitHubRepositoryApi,
    identities: IdentityPlaces, title: SigningKeyTitle, data: JoinSamples, checks: JoinChecks,
  },
  body: ({ preparations, github, keys, published, places, api, identities, title, data, checks }) => async (check) => {
    const [, login, key] = preparations
    const [gh] = places
    if (login === undefined || key === undefined || gh === undefined) return
    const { person, token, unknown, file, publicFile, other, elsewhere } = data
    const [platform] = identities.map(String)
    if (platform === undefined) return
    const lives = { lives: api.program }
    const [loggingIn] = await login.lacks(person)
    const refused = await loggingIn?.act()
    check(checks.notLoggedIn(), refused?.done === false && refused.declares === undefined)
    github.logsIn(token)
    github.owns(token, data.login)
    const [again] = await login.lacks(person)
    const logged = await again?.act()
    check(checks.loggedIn(), logged?.done === true && JSON.stringify(logged.declares?.map((d) => d.value)) === JSON.stringify([data.login, lives]))
    const known = { ...person, identities: { [platform]: data.login } }
    const [tokenOnly] = await login.lacks(known)
    const declaredToken = await tokenOnly?.act()
    const someoneElse = { ...person, identities: { [platform]: elsewhere } }
    check(checks.held(), JSON.stringify(declaredToken?.declares?.map((d) => d.value)) === JSON.stringify([lives]) && !(await login.lacks(someoneElse)).length)
    const joined = { ...known, tokens: { [platform]: lives }, keys: [data.key] }
    check(checks.declared(), !(await login.lacks(joined)).length)

    keys.give({ file, public: data.key })
    const [publishing] = await key.lacks(joined)
    const done = await publishing?.act()
    keys.give({ file: publicFile, public: data.key })
    const [byItsPublicFile] = await key.lacks(joined)
    await byItsPublicFile?.act()
    const added = github.added()
    check(checks.published(), done?.done === true && JSON.stringify(added) === JSON.stringify([
      { login: data.login, file: publicFile, title: title.title },
      { login: data.login, file: publicFile, title: title.title },
    ]))
    published.publish(data.login, [other])
    const listedElsewhere = (await key.lacks(joined)).length
    published.publish(data.login, [data.key])
    const listed = (await key.lacks(joined)).length
    const undeclared = (await key.lacks({ ...joined, keys: [other] })).length
    keys.give(undefined)
    const noKey = (await key.lacks(joined)).length
    check(checks.already(), Boolean(listedElsewhere) && !listed && !undeclared && !noKey && !(await key.lacks(person)).length)

    published.publish(data.login, undefined)
    keys.give({ file, public: data.key })
    const [withoutToken] = await key.lacks({ ...joined, tokens: {} })
    const [unread] = await key.lacks({ ...joined, tokens: { [platform]: { lives: elsewhere } } })
    github.hold(unknown)
    const [unknownToken] = await key.lacks(joined)
    github.hold(undefined)
    const [nothingHeld] = await key.lacks(joined)
    const failed = await Promise.all([withoutToken, unread, unknownToken, nothingHeld].map(async (act) => (await act?.act())?.done === false))
    check(checks.refused(), failed.every(Boolean) && github.added().length === added.length)
  },
})

/**
 * Joined on GitHub, played in memory
 * Decided on 28 December: what join prepares on GitHub is played on gh as a scenario keeps it.
 */
export const JoiningPlayedInMemory = adr({
  owner: "trame",
  context: "Logging in, whose a token is and adding a key are GitHub's, on the network, and the person's, at their terminal.",
  consequences: "The scenarios choose GitHubHere for gh's login and command line, libs/signatures' KeyInMemory and KeysPublishedHere for the key at hand and the keys published.",
  rejected: { "gh in the scenarios": "a build would log someone in on GitHub" },
  serves: [GitHubAProvider],
  appliedBy: [TokenOfGhHere],
})

/**
 * What the scenario of the history checks
 */
export const HistoryChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    onGitHub: () => "a project's earlier versions are read on GitHub: the commits of its branch that changed its documents",
  }),
})

/**
 * A project's history on GitHub
 * Where the scenarios say a project is on GitHub, its earlier versions are the commits of its branch that changed its
 * documents, on GitHub's site (libs/github 0.6.0, played in std until 0.68.1).
 */
export const HistoryOnGitHubPlayed = scenario({
  owner: "trame",
  verifies: [HistoryOnGitHub, PlaceOfTheScenarios],
  env: Test,
  deps: { earlier: EarlierVersions, data: HistorySamples, checks: HistoryChecks },
  body: ({ earlier, data, checks }) => async (check) => {
    const { url, name } = data
    check(checks.onGitHub(), JSON.stringify(earlier.map((e) => e.where())) === JSON.stringify([{ url, name }]))
  },
})
