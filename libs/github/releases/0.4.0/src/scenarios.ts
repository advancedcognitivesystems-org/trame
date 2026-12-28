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
import { PersonNeeds, PersonPreparations } from "#std/tooling"
import { GitSettings, GitSettingsKept, GitSettingsInMemory, GitConfiguration } from "#std/repository"
import { AsTheLanguageSays } from "#judgment/hardening"
import { GitHubAProvider } from "./product"
import { GitHubUsers, CommitAddressOnGitHub, AddressPrepared, AddressExpected, WordsLanguage } from "./access"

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

/**
 * In memory
 * In the scenarios, GitHub's accounts and git's configuration are what a scenario says; doctor asks the address of the
 * commits, join prepares it.
 */
export const InMemory = binding({ owner: "trame", chooses: [UsersInMemory, GitSettingsInMemory], environments: [Test], follows: [Strategy], serves: [GitHubAProvider] })

/**
 * Asked and prepared, in the scenarios
 */
export const AddressAskedAndPrepared = binding({ owner: "trame", chooses: [CommitAddressOnGitHub, AddressPrepared], environments: [Test], follows: [Plugin], serves: [GitHubAProvider] })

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
  appliedBy: [JudgedAsTheLanguageSays, InMemory, AddressAskedAndPrepared],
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
