/** Signatures · Workspace */

import { standard } from "#trame/kinds/standard"
import { fn } from "#trame/kinds/function"
import { catalog } from "#trame/kinds/catalog"
import { decision } from "#trame/kinds/decision"
import { binding } from "#trame/kinds/binding"
import { scenario } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { ActorField, type PersonAsked } from "#trame/kernel"
import { PersonNeeds, PersonPreparations } from "#std/tooling"
import { GitSettings, GitSettingsKept, GitSettingsInMemory, GitSettingsWritten } from "#std/repository"
import { Counts } from "#std/algebra"
import { NodeEncodings, NodeCli, NodeEvents, ExitStatus } from "#std/system"
import { code } from "#trame/kernel"
import { port } from "#trame/kinds/port"
import { implementation } from "#trame/kinds/implementation"
import { Strategy, Plugin } from "#std/patterns"
import { SigningKeys, KeysKept, KeyInMemory, GitSigning, SshSignatureFormat, type SigningKey } from "./seals"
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


// What a person's workspace lacks to sign as them, prepared (signatures 0.5.0, an add-on of trame join) -----------------

/**
 * A key made by OpenSSH
 * Where a person's SSH keys are, and how ssh-keygen makes one: its type, its file, its comment.
 */
export const SshKeyMaking = standard({
  owner: "trame",
  serves: [KeysAsPublished],
  source: "OpenSSH manual: ssh-keygen (-t ed25519, -f its file, -C its comment); ssh (~/.ssh, a public key's file beside its private one)",
  url: "https://man.openbsd.org/ssh-keygen",
  constants: {
    directory: { value: ".ssh", meaning: "Where a person's keys are, from their home" },
    type: { value: "-t", meaning: "The type of the key made" },
    ed25519: { value: "ed25519", meaning: "An Ed25519 key, the one evidence is signed with" },
    file: { value: "-f", meaning: "Its file" },
    comment: { value: "-C", meaning: "Its comment" },
  },
})

/**
 * Where a new signing key is made
 * Decided on 28 December: a key of its own for signing, beside the person's others, so that none they use elsewhere
 * signs their commits and evidence unawares.
 */
export const NewSigningKey = decision<{ at: string }>({
  owner: "trame",
  value: { at: ".ssh/trame-signing" },
  rejected: { "The person's first key (id_ed25519)": "a key they log in with elsewhere would sign their commits and evidence" },
})

/** A person's key files on the machine (signatures 0.5.0). */
export interface KeyFilesAtHand {
  /** The file of the first of these public keys the person's keys hold on this machine; nothing when none. */
  find(keys: readonly string[]): string | undefined
  /** Makes a key at a path from the person's home, its passphrase theirs to type: its file and public key, or nothing. */
  make(at: string, comment: string): Promise<SigningKey | undefined>
}

/**
 * A person's key files
 * Where the keys of the person who runs a command are on the machine, found by their public part, and a new one made.
 */
export const KeyFiles = port<KeyFilesAtHand>({ owner: "trame", declaredEffects: { find: ["read"], make: ["write", "process", "terminal", "asynchronous"] } })

/**
 * Keys in the person's SSH directory
 * Finds a key by its public file in ~/.ssh (the private file beside it, when there is one); makes one by ssh-keygen,
 * on the terminal, so that the person types its passphrase (signatures 0.5.0).
 */
export const KeysOfSshDirectory = implementation({
  owner: "trame",
  implements: [KeyFiles],
  deps: { ssh: SshKeyMaking, keygen: SshSignatureFormat, git: GitSigning, encodings: NodeEncodings, cli: NodeCli, events: NodeEvents, exit: ExitStatus, counts: Counts },
  body: code.file("./code/keys-of-ssh-directory.ts"),
})

/** What a scenario sets of the key files kept in memory: the keys found by their public part, and the key made. */
export interface KeyFilesScript {
  hold(key: SigningKey): void
  makes(key: SigningKey | undefined): void
}

/** The key files a scenario keeps. */
export const KeyFilesKept = port<KeyFilesScript>({ owner: "trame", declaredEffects: [] })

/**
 * Key files in memory
 * In a scenario, the machine holds the keys the scenario says, and makes the one it says (signatures 0.5.0).
 */
export const KeyFilesInMemory = fn({
  owner: "trame", implements: [KeyFiles, KeyFilesKept], serves: [KeysAsPublished],
  body: () => {
    const held: SigningKey[] = []
    let made: SigningKey | undefined
    return {
      find: (keys: readonly string[]) => held.find((k) => keys.includes(k.public))?.file,
      make: async () => made,
      hold: (key: SigningKey) => void held.push(key),
      makes: (key: SigningKey | undefined) => void (made = key),
    }
  },
})

/**
 * What the library says of what a workspace lacks
 */
export const PreparationWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    setGit: (file: string) => `git here signs each commit with ${file}: gpg.format ssh, user.signingKey, commit.gpgsign true, in this repository's configuration`,
    gitSet: (file: string) => `git here signs each commit with ${file}`,
    gitNotSet: () => "git's configuration of this repository could not be written",
    makeKey: (at: string) => `a signing key of your own made at ~/${at}, its passphrase yours, and git here signing each commit with it`,
    keyMade: (file: string, key: string) => `${file} made, git here signs with it: add ${key} to the keys your actor declares, beside your others`,
    keyMadeAndDeclared: (file: string) => `${file} made, git here signs with it, and your actor declares it`,
    declaresKey: (handle: string) => `${handle} declares the key they sign with, made by trame join`,
    keyNotMade: (at: string) => `no key was made at ~/${at}`,
    comment: (handle: string) => `${handle}, signing`,
  }),
})

/**
 * What a workspace lacks to sign as its person
 * An add-on of trame join (signatures 0.5.0): nothing when git signs each commit there with a key the person declares;
 * else git set to sign with the file of a key they declare, when the machine holds one, or with a key of their own made
 * for it, never the one git signs with now (on rtx2, another person's).
 */
export const SigningPrepared = fn({
  owner: "trame",
  implements: [PersonPreparations],
  serves: [KeysAsPublished],
  deps: {
    keys: SigningKeys, files: KeyFiles, git: GitSettings, written: GitSettingsWritten, signing: GitSigning, commits: SignedCommits, place: NewSigningKey,
    counts: Counts, say: PreparationWords,
  },
  body: ({ keys, files, git, written, signing, commits, place, counts, say }) => {
    /** git here set to sign each commit with this file: whether every variable was set. */
    const signWith = (file: string) => written.write(signing.format, signing.ssh) && written.write(signing.key, file) && written.write(commits.each, commits.on)
    return {
      lacks: async (person: PersonAsked) => {
        const atHand = keys.key()
        const declared = atHand !== undefined && person.keys.includes(atHand.public)
        if (declared && git.get(commits.each) === commits.on) return []
        const file = declared ? atHand.file : files.find(person.keys)
        if (file !== undefined) return [{ says: say.setGit(file), act: async () => ({ done: signWith(file), says: say.gitSet(file) }) }]
        return [{
          says: say.makeKey(place.at),
          act: async () => {
            const made = await files.make(place.at, say.comment(person.handle))
            if (made === undefined) return { done: false, says: say.keyNotMade(place.at) }
            if (!signWith(made.file)) return { done: false, says: say.gitNotSet() }
            // Their first key is declared on their actor (signatures 0.6.0); one beside others is theirs to add to the list.
            return counts.isEmpty(person.keys)
              ? { done: true, says: say.keyMadeAndDeclared(made.file), declares: [{ path: ActorField.keys, value: [made.public], why: say.declaresKey(person.handle) }] }
              : { done: true, says: say.keyMade(made.file, made.public) }
          },
        }]
      },
    }
  },
})

/**
 * Key files in the scenarios
 * In the scenarios, the machine holds the key files a scenario says.
 */
export const KeyFilesOfTheScenarios = binding({
  owner: "trame", chooses: [KeyFilesInMemory], environments: [Test], follows: [Strategy], serves: [KeysAsPublished],
  context: "A person's key files are theirs, on their machine, and ssh-keygen asks them their passphrase: the scenarios say what the machine holds.",
})

/**
 * What prepares a person, in the scenarios
 * In the scenarios, what trame join prepares is what a workspace lacks to sign as its person.
 */
export const PreparationsOfTheScenarios = binding({
  owner: "trame", chooses: [SigningPrepared], environments: [Test], follows: [Plugin], serves: [KeysAsPublished],
  context: "A project that takes SigningPrepared chooses it as an add-on of PersonPreparations: the scenario reaches it so.",
})

/**
 * What the scenario of the preparation checks
 */
export const PreparationChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    nothing: () => "a workspace that signs each commit with a key the person declares lacks nothing",
    found: () => "where git signs otherwise, and the machine holds a key the person declares, git is set to sign with it",
    made: () => "where the machine holds none of their keys, one is made and git signs with it, never the key git signed with",
    notMade: () => "a key not made sets nothing",
    declared: () => "a person who declares no key yet declares the one made for them",
  }),
})

/**
 * A workspace prepared to sign as its person
 * In memory: Ada's git signs each commit with her key, nothing lacks; signing with another's key, her own file held is
 * set; held nowhere, a key is made for her and git set to sign with it; a key that cannot be made sets nothing.
 */
export const WorkspacePreparedToSign = scenario({
  owner: "trame",
  verifies: [SigningPrepared, KeyFilesInMemory, KeyInMemory, GitSettingsInMemory],
  env: Test,
  deps: {
    preparations: PersonPreparations, keys: KeysKept, files: KeyFilesKept, git: GitSettings, kept: GitSettingsKept, signing: GitSigning, commits: SignedCommits,
    data: WorkspaceSamples, checks: PreparationChecks,
  },
  body: ({ preparations, keys, files, git, kept, signing, commits, data, checks }) => async (check) => {
    const [prepared] = preparations
    if (prepared === undefined) return
    const { person, key, other } = data
    keys.give(key)
    kept.set(commits.each, commits.on)
    check(checks.nothing(), !(await prepared.lacks(person)).length)
    keys.give(other)
    files.hold(key)
    const [setting] = await prepared.lacks(person)
    const set = await setting?.act()
    check(checks.found(), set?.done === true && git.get(signing.key) === key.file && git.get(signing.format) === signing.ssh)
    keys.give(undefined)
    const elsewhere = { ...person, keys: [other.public] }
    files.makes(undefined)
    const [failing] = await prepared.lacks(elsewhere)
    check(checks.notMade(), (await failing?.act())?.done === false)
    files.makes(other)
    kept.unset(signing.key)
    const [making] = await prepared.lacks(elsewhere)
    const made = await making?.act()
    check(checks.made(), made?.done === true && git.get(signing.key) === other.file && git.get(commits.each) === commits.on && made.declares === undefined)
    const first = { ...person, keys: [] }
    const [declaring] = await prepared.lacks(first)
    const declared = await declaring?.act()
    const [declaration] = declared?.declares ?? []
    check(checks.declared(), declared?.done === true && declaration?.path === ActorField.keys && JSON.stringify(declaration.value) === JSON.stringify([other.public]))
  },
})

/**
 * A workspace prepared to sign as its person
 * Decided by ghalaax on 28 December, with trame join: what doctor finds lacking to sign as the person is prepared, act
 * by act.
 */
export const PreparedToSign = adr({
  owner: "trame",
  context: "doctor --by says that git does not sign as the person where they work, and the line that corrects it; a newcomer types each line, and on a shared machine git's own configuration signs with another's key.",
  consequences: "SigningPrepared, an add-on of trame join, sets this repository's git to sign each commit with the file of a key the person declares, found in their SSH directory (KeyFiles: KeysOfSshDirectory), or with a key of their own made for it by ssh-keygen, their passphrase typed by them (NewSigningKey); never the key git signs with now, and nothing outside this repository's configuration and ~/.ssh.",
  rejected: {
    "The key git signs with now declared as theirs": "on a shared machine it is another's (rtx2's is ghalaax's)",
    "A passphrase join chooses": "the key is theirs, and so is what protects it",
  },
  serves: [KeysAsPublished],
  appliedBy: [SigningPrepared, KeysOfSshDirectory, KeyFilesOfTheScenarios, PreparationsOfTheScenarios],
})
