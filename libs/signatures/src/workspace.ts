/** Signatures · Workspace */

import { standard } from "#trame/kinds/standard"
import { fn } from "#trame/kinds/function"
import { catalog } from "#trame/kinds/catalog"
import { decision } from "#trame/kinds/decision"
import { binding } from "#trame/kinds/binding"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import type { PersonAsked } from "#trame/kernel"
import { PersonNeeds } from "#std/tooling"
import { GitSettings, GitSettingsKept, GitSettingsInMemory } from "#std/repository"
import { Counts } from "#std/algebra"
import { Strategy, Plugin } from "#std/patterns"
import { SigningKeys, KeysKept, KeyInMemory, GitSigning, type SigningKey } from "./seals"
import { PublishedKeys } from "./published"
import { KeysPublishedHere, KeysPublishedKept } from "./keys"
import { Test } from "./scenarios"
import { KeysAsPublished } from "./product"
import { WordsLanguage } from "./words"

// Whether a person's workspace signs as them (signatures 0.4.0, an add-on of trame doctor --by, g186): git signs each
// commit there by SSH, with a key their actor declares, which each place they are known at publishes as theirs.

/**
 * Each commit signed
 * The variable of git's configuration that signs each commit, and the value that turns it on.
 */
export const SignedCommits = standard({
  owner: "trame",
  serves: [KeysAsPublished],
  source: "Git manual: git-config (commit.gpgSign: a boolean, whether every commit is signed)",
  url: "https://git-scm.com/docs/git-config#Documentation/git-config.txt-commitgpgSign",
  constants: {
    each: { value: "commit.gpgsign", meaning: "Whether git signs every commit" },
    on: { value: "true", meaning: "It does" },
  },
})

/**
 * What the library says of a person's workspace
 */
export const WorkspaceWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    signsNothing: (handle: string) => `${handle} declares no key, and git signs nothing here: nothing is signed as theirs`,
    unsigned: (handle: string) => `git signs no commit here by an SSH key, where ${handle} declares one: git config --local gpg.format ssh, then git config --local user.signingKey with the file of a key ${handle} declares`,
    undeclared: (handle: string, file: string) => `git signs here with ${file}, a key ${handle} does not declare: git config --local user.signingKey with the file of one they declare, or declare it on their actor`,
    notEach: (handle: string) => `git signs the commits of ${handle} here only when asked: git config --local commit.gpgsign true`,
    unread: (handle: string, place: string) => `the keys ${place} publishes for ${handle} cannot be read`,
    unpublished: (handle: string, place: string, login: string, file: string) => `${place} does not publish the key of ${file} as a signing key of ${login}: gh ssh-key add --type signing with its public file, logged in as ${login} (${handle})`,
    signs: (handle: string, file: string, places: readonly string[]) =>
      [`${handle} signs here with ${file}, a key their actor declares`, ...(places.length ? [`published on ${places.join(", ")}`] : [])].join(", "),
  }),
})

/**
 * The workspace signs as its person
 * An add-on of trame doctor --by (signatures 0.4.0): git signs each commit where the person works by SSH, with a key
 * their actor declares, which each place they are known at publishes as theirs; someone who declares no key and whose
 * git signs nothing is asked nothing. What is wrong is said with the line that corrects it.
 */
export const SignsAsTheirs = fn({
  owner: "trame",
  implements: [PersonNeeds],
  serves: [KeysAsPublished],
  deps: { keys: SigningKeys, git: GitSettings, commits: SignedCommits, published: PublishedKeys, counts: Counts, say: WorkspaceWords },
  body: ({ keys, git, commits, published, counts, say }) => ({
    ask: async (person: PersonAsked) => {
      const { handle } = person
      const fails = (says: string) => ({ holds: false, says })
      const atHand: SigningKey | undefined = keys.key()
      if (atHand === undefined) return counts.isEmpty(person.keys) ? { holds: true, says: say.signsNothing(handle) } : fails(say.unsigned(handle))
      if (!person.keys.includes(atHand.public)) return fails(say.undeclared(handle, atHand.file))
      if (git.get(commits.each) !== commits.on) return fails(say.notEach(handle))
      const where = published.flatMap((p) => {
        const login = person.identities[p.place]
        return login === undefined ? [] : [{ place: p, login }]
      })
      for (const { place, login } of where) {
        const listed = await place.keys(login)
        if (listed === undefined) return fails(say.unread(handle, place.place))
        if (!listed.includes(atHand.public)) return fails(say.unpublished(handle, place.place, login, atHand.file))
      }
      return { holds: true, says: say.signs(handle, atHand.file, where.map((w) => w.place.place)) }
    },
  }),
})

/**
 * Git in the scenarios
 * In the scenarios, git's configuration holds what a scenario sets.
 */
export const GitOfTheScenarios = binding({
  owner: "trame", chooses: [GitSettingsInMemory], environments: [Test], follows: [Strategy], serves: [KeysAsPublished],
  context: "A person's git configuration is theirs, on their machine: the scenarios say what it holds.",
})

/**
 * What the scenarios ask of a person
 * In the scenarios, what trame doctor --by asks of a person is whether their workspace signs as them.
 */
export const NeedsOfTheScenarios = binding({
  owner: "trame", chooses: [SignsAsTheirs], environments: [Test], follows: [Plugin], serves: [KeysAsPublished],
  context: "A project that takes SignsAsTheirs chooses it as an add-on of PersonNeeds: the scenario reaches it as such a project does, through the extension point.",
})

/**
 * A workspace as a scenario sets it
 * Ada, known on GitHub as ada, who declares one key; the file and public part of that key, and of another she does not
 * declare.
 */
export const WorkspaceSamples = decision<{ person: PersonAsked; key: SigningKey; other: SigningKey }>({
  owner: "trame",
  value: {
    person: { handle: "ada", identities: { github: "ada" }, keys: ["ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda"], tokens: {}, today: "2026-12-28" },
    key: { file: "/home/ada/.ssh/signing", public: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda" },
    other: { file: "/home/ada/.ssh/id_ed25519", public: "ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOtherOtherOtherOtherOtherOtherOtherOther" },
  },
})

/**
 * What the scenario of the workspace checks
 */
export const WorkspaceChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    nothingAsked: () => "someone who declares no key, and whose git signs nothing, is asked nothing",
    unsigned: () => "a person who declares a key, where git signs nothing, does not hold",
    undeclared: () => "git signing with a key the person does not declare does not hold",
    notEach: () => "git signing only when asked does not hold",
    unread: () => "a place that cannot say what it publishes does not hold",
    unpublished: () => "a key its place does not publish as the person's does not hold",
    signs: () => "git signing each commit with a key the person declares, published where they are known, holds",
  }),
})

/**
 * A workspace signs as its person, or says why not
 * In memory, from a person who declares no key and whose git signs nothing, to one whose git signs each commit with
 * the key they declare, published on GitHub: each step on the way says what is wrong.
 */
export const WorkspaceSignsAsItsPerson = scenario({
  owner: "trame",
  verifies: [SignsAsTheirs, KeyInMemory, KeysPublishedHere, GitSettingsInMemory],
  env: Test,
  deps: {
    needs: PersonNeeds, keys: KeysKept, git: GitSettingsKept, published: KeysPublishedKept, commits: SignedCommits, data: WorkspaceSamples,
    say: WorkspaceWords, checks: WorkspaceChecks,
  },
  body: ({ needs, keys, git, published, commits, data, say, checks }) => async (check) => {
    const [signs] = needs
    if (signs === undefined) return
    const { person, key, other } = data
    const { handle } = person
    const [login] = Object.values(person.identities)
    const declaresNone = { ...person, keys: [] }
    keys.give(undefined)
    check(checks.nothingAsked(), (await signs.ask(declaresNone)).holds)
    const unsigned = await signs.ask(person)
    check(checks.unsigned(), !unsigned.holds && unsigned.says === say.unsigned(handle))
    keys.give(other)
    check(checks.undeclared(), (await signs.ask(person)).says === say.undeclared(handle, other.file))
    keys.give(key)
    check(checks.notEach(), (await signs.ask(person)).says === say.notEach(handle))
    git.set(commits.each, commits.on)
    if (login === undefined) return
    published.publish(login, undefined)
    check(checks.unread(), !(await signs.ask(person)).holds)
    published.publish(login, [other.public])
    check(checks.unpublished(), !(await signs.ask(person)).holds)
    published.publish(login, [key.public])
    const held = await signs.ask(person)
    check(checks.signs(), held.holds)
    git.unset(commits.each)
  },
})

/**
 * A person's workspace signs as them
 * Decided by ghalaax on 28 December, with the onboarding: trame doctor --by says whether git signs as the person where
 * they work, and the line that corrects it.
 */
export const SignedWhereTheyWork = adr({
  owner: "trame",
  context: "A person's commits and evidence are signed by the key git signs with where they work: on rtx2, ghalaax's key in the machine's configuration and claude's in the repository's; a key their actor does not declare, or GitHub does not publish as theirs, signs nothing anyone counts.",
  consequences: "SignsAsTheirs, an add-on of trame doctor --by, reads the key at hand (SigningKeys) and git's settings (std's GitSettings): each commit signed by SSH, with a key the actor declares, which each place they are known at publishes (PublishedKeys); it changes nothing, and says the line that corrects what is wrong.",
  rejected: {
    "doctor corrects git's configuration": "decided by ghalaax on 28 December: doctor asks, and says the line; trame join will make what lacks",
    "Only the keys declared, checked at each merge (KeysAsPublished)": "a workspace that signs with another key, or not at all, is found only when its records fail to count",
  },
  serves: [KeysAsPublished],
  appliedBy: [SignsAsTheirs, GitOfTheScenarios, NeedsOfTheScenarios],
})
