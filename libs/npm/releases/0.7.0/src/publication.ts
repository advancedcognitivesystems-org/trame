/** npm · Publication */

import { code } from "#trame/kernel"
import { component } from "#trame/kinds/component"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { catalog } from "#trame/kinds/catalog"
import { binding } from "#trame/kinds/binding"
import { adr } from "#trame/kinds/adr"
import { repeal } from "#trame/kinds/repeal"
import { port } from "#trame/kinds/port"
import { fn } from "#trame/kinds/function"
import { standard } from "#trame/kinds/standard"
import { OriginSources, PackageOrigins, ProgramCommands, ProgramRuns, LongOptions, type PackagePublished } from "#std/tooling"
import { Runs } from "#std/repository"
import { PropagationSettings } from "#std/commands"
import { TheProject } from "#std/engine"
import { ExitStatus, DetailedExitCodes, Posix } from "#std/system"
import { Anyone, TheOperators } from "#std/access"
import { SemanticVersioning } from "#std/measures"
import { Counts, Sequences, Texts, ValueTypes } from "#std/algebra"
import { Command } from "#std/patterns"
import { NpmNames, NpmRegistry, NpmOnTheMachine, NpmPlacement, NamesOfTrame, NpmCli, NpmPlaceholder } from "./registry"
import { ReachedFromNpm } from "./product"
import { WordsLanguage } from "./words"

// A project of the repository publishes on npm the newest version it froze, once: on a person's machine the first
// time, with their login (npm attaches a publisher of trust only to a package it holds), then from GitHub Actions at
// each push on main, by trusted publishing. What a version publishes is the project's way of freezing its versions
// (since 0.2.0): a library's release, its sources, read with the packages of Trame its graph references and run with
// those that join nothing; the language's generation, its program and what it runs with. The first time, a person
// publishes every package of the repository with one command at its root (npm-publish-all --first, since 0.3.0). npm
// lets a publisher of trust expire unless its workflow publishes within two days of it being attached: since 0.5.0 the
// workflow is attached once a version waits for it and its run failed (npm-trust-all, at the root), then its run is run
// again, and the first publication attaches nothing.

/** The names of the library's commands: the entry points take them, and bodies receive them through PublicationLine. */
export const publicationCommands = {
  one: "npm-publish", all: "npm-publish-all", first: "first", trust: "npm-trust", trustAll: "npm-trust-all", onboard: "npm-onboard", dryRun: "dry-run",
} as const

/**
 * The line of the library's commands
 * The words a person types: the command that publishes the project at hand, the one that publishes every project of the
 * repository, the option that says a package's first version is published (since 0.3.0).
 */
export const PublicationLine = standard({
  owner: "trame",
  serves: [ReachedFromNpm],
  source: "libs/npm, its command line (the entry points of the module publication)",
  constants: {
    one: { value: publicationCommands.one, meaning: "Publishes on npm the newest version of the project at hand" },
    all: { value: publicationCommands.all, meaning: "Publishes on npm the newest version of every project of the repository npm names" },
    first: { value: publicationCommands.first, meaning: "The option that says a package's first version is published, and its workflow attached" },
  },
})

/**
 * The line of the trust commands
 * The words a person types to attach again the workflow of the package at hand whose version waits for it, and of every
 * project of the repository (since 0.5.0).
 */
export const TrustLine = standard({
  owner: "trame",
  serves: [ReachedFromNpm],
  source: "libs/npm, its command line (the entry points npm-trust and npm-trust-all)",
  constants: {
    one: { value: publicationCommands.trust, meaning: "Attaches again the workflow of the project at hand, whose version waits for it" },
    all: { value: publicationCommands.trustAll, meaning: "Attaches again the workflow of every project of the repository npm names whose version waits for it" },
  },
})

/**
 * The line of the onboarding onto npm
 * The command that brings every project of the repository npm names onto npm, and the option that has a command say
 * what it would do, doing nothing (since 0.6.0).
 */
export const OnboardingLine = standard({
  owner: "trame",
  serves: [ReachedFromNpm],
  source: "libs/npm, its command line (the entry point npm-onboard, the option dry-run of npm-publish and npm-trust)",
  constants: {
    command: { value: publicationCommands.onboard, meaning: "Brings every project of the repository npm names onto npm: its first version, npm's placeholder deprecated, its workflow trusted again" },
    dryRun: { value: publicationCommands.dryRun, meaning: "The option that has a command say what it would do, and do nothing" },
  },
})

/** What a version publishes, besides its name and its number: where it leaves from, and what its manifest says. */
export type VersionPublished = Omit<PackagePublished, "name" | "version">

/** How a project's frozen versions are published. */
export interface VersionsFrozen {
  /** The versions the project froze, as a reference to its package names them: a library's releases, the language's generations by their number. */
  frozen(): Promise<readonly string[]>
  /** What the version, frozen, publishes: a directory made for it if need be. */
  published(version: string): Promise<VersionPublished>
}

/**
 * The versions a project froze
 * Which versions a project froze, and what each publishes, depend on how the project freezes them: a library releases
 * its sources, the language's home its generations (since 0.2.0).
 */
export const FrozenVersions = port<VersionsFrozen>({ owner: "trame", declaredEffects: { frozen: ["read", "asynchronous"], published: ["read", "write", "asynchronous"] } })

/**
 * A library's releases
 * The versions a library froze are its records of releases; one leaves from where the release froze it, holding its
 * sources, each module offered by its path under them; it is read with the packages of Trame the library's graph
 * references, and runs with those that join nothing (Playwright, say), each at the version its graph names.
 */
export const ReleasesOfALibrary = fn({
  owner: "trame", implements: [FrozenVersions], serves: [ReachedFromNpm],
  deps: { project: TheProject, placement: NpmPlacement, posix: Posix, values: ValueTypes },
  body: code.file<typeof import("./code/releases-of-a-library").default>("./code/releases-of-a-library.ts"),
})

/**
 * The newest version frozen
 * Of a project's versions, the newest: compared part by part from the major, the first part that differs decides (since
 * 0.5.0, moved from npm-publish, which npm-trust reads too).
 */
export const NewestFrozen = fn({
  owner: "trame", serves: [ReachedFromNpm],
  deps: { versions: SemanticVersioning },
  body: code.file<typeof import("./code/newest-frozen").default>("./code/newest-frozen.ts"),
})

/**
 * The repository's projects on npm
 * The projects of the repository npm names, in the order the repository decides, the language last (an engine published
 * runs with the libraries' versions), and the launcher each runs, as a path from the repository's root: the order
 * npm-publish-all and npm-trust-all go through them in (since 0.5.0, moved from npm-publish-all).
 */
export const ProjectsOnNpm = fn({
  owner: "trame", serves: [ReachedFromNpm],
  deps: { settings: PropagationSettings, names: NpmNames, posix: Posix, texts: Texts },
  body: code.file<typeof import("./code/projects-on-npm").default>("./code/projects-on-npm.ts"),
})

/**
 * The library's commands
 * The component whose entry points are the commands the library offers. It names no environment: a project assembles it
 * where its choice holds, in the engine's process.
 */
export const NpmPublication = component({
  owner: "trame",
  language: "typescript",
  deps: { exposure: ProgramCommands },
})

/**
 * What the publication says
 */
export const PublicationWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    /** No source of the origin npm is chosen where the command runs. */
    noSource: () => "npm-publish: no source of the origin npm is chosen here: a binding takes libs/npm's NpmRegistry",
    /** The project froze no version. */
    noVersion: () => "npm-publish: the project froze no version: trame release freezes one",
    /** The project does not publish itself on npm. */
    notNamed: (name: string) => `npm-publish: ${name} is not published on npm (the project names it nowhere there)`,
    /** npm holds no version of the package, and the first is a person's to publish. */
    firstByAPerson: (name: string) => `npm-publish: npm holds no version of ${name} yet: a person publishes its first from a machine, logged in to npm (trame npm-publish-all --first, at the repository's root); its workflow is attached as its publisher of trust once a version waits for it (trame npm-trust-all)`,
    /** The newest version is on npm already. */
    held: (name: string, version: string) => `npm-publish: ${name} ${version} is on npm already`,
    /** A version published. */
    published: (name: string, version: string, where: string) => `npm-publish: ${name} ${version} published as ${where}`,
    /** npm holds a version already, and the newest is the workflow's to publish (since 0.5.2). */
    leftToTheWorkflow: (name: string, version: string) => `npm-publish: npm holds a version of ${name} already: ${version} is its workflow's to publish, by trusted publishing (trame npm-trust-all, when npm refuses it)`,
    /** What npm's placeholder says, once deprecated (since 0.5.1). */
    placeholderMessage: () => "npm's placeholder for staged publishing, left by this package's first publication: not a version of it",
    /** npm's placeholder deprecated (since 0.5.1). */
    placeholderDeprecated: (name: string, version: string) => `npm-publish: npm's placeholder ${name}@${version}, left by its first publication, deprecated`,
    /** npm did not deprecate its placeholder (since 0.5.1). */
    placeholderRefused: (name: string, version: string) => `npm-publish: npm did not deprecate its placeholder ${name}@${version} (a second factor and write access to the package are needed): run the command again once it can`,
    /** npm refused the version (since 0.5.0). */
    publishRefused: (name: string, version: string) => `npm-publish: npm refused ${name} ${version} (what it said is above): when it says ENEEDAUTH, it no longer trusts this workflow, and a person logged in to npm runs trame npm-trust-all at the repository's root`,
    /** A project of the repository, published. */
    publishing: (name: string) => `npm-publish-all: ${name}`,
    /** The repository's publication stopped at a project. */
    stoppedAt: (name: string) => `npm-publish-all: stopped at ${name}, whose publication failed; the projects before it are done`,
    /** Every project npm names, done. */
    publishedAll: () => "npm-publish-all: every project npm names is published, or was already",
    /** A version it would publish, as a dry run (since 0.6.0). */
    wouldPublish: (name: string, version: string) => `npm-publish: would publish ${name} ${version}`,
    /** npm's placeholder it would deprecate, as a dry run (since 0.6.0). */
    wouldDeprecate: (name: string, version: string) => `npm-publish: would deprecate npm's placeholder ${name}@${version}`,
  }),
})

/**
 * What the trust commands say
 * (since 0.5.0)
 */
export const TrustWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    /** No source of the origin npm is chosen where the command runs. */
    noSource: () => "npm-trust: no source of the origin npm is chosen here: a binding takes libs/npm's NpmRegistry",
    /** The project does not publish itself on npm. */
    notNamed: (name: string) => `npm-trust: ${name} is not published on npm (the project names it nowhere there)`,
    /** The project's graph declares no workflow that publishes it on npm. */
    noWorkflow: (name: string) => `npm-trust: ${name} declares no workflow that publishes it on npm: a person publishes its versions, and npm trusts no publisher for it`,
    /** The project froze no version. */
    noVersion: () => "npm-trust: the project froze no version: nothing waits for its workflow",
    /** npm holds no version of the package. */
    firstByAPerson: (name: string) => `npm-trust: npm holds no version of ${name} yet, and attaches a publisher of trust only to a package it holds: a person publishes its first (trame npm-publish-all --first)`,
    /** The newest version is on npm already. */
    nothingWaiting: (name: string, version: string) => `npm-trust: npm holds ${name} ${version}, the newest: nothing waits for its workflow, and its publisher of trust is left as it is`,
    /** The workflow's newest run did not fail. */
    notFailed: (name: string, workflow: string) => `npm-trust: the newest run of ${workflow} did not fail (it ran well, runs, or never ran): nothing is changed for ${name}`,
    /** GitHub's command line could not read the workflow's runs (since 0.5.3). */
    runsUnread: (name: string, workflow: string) => `npm-trust: GitHub's command line could not read the runs of ${workflow} (gh installed, on the PATH and logged in: gh auth status): nothing is changed for ${name}`,
    /** npm did not take a publisher off. */
    revokeRefused: (name: string, id: string) => `npm-trust: npm did not take the publisher ${id} off ${name} (a second factor and write access to the package are needed): run the command again once it can`,
    /** npm refused to attach the workflow. */
    trustRefused: (name: string, workflow: string) => `npm-trust: npm did not attach ${workflow} to ${name} (npm 11.15.0 or later, a second factor and write access to the package are needed): run the command again once it can`,
    /** GitHub did not run the run again. */
    rerunRefused: (name: string, workflow: string, run: string) => `npm-trust: ${workflow} is attached to ${name}, but GitHub did not run its run ${run} again (GitHub's command line, logged in with the right to run workflows, is needed): run its failed jobs again within two days, or npm lets it expire`,
    /** The workflow attached again, its run running again. */
    trustedAgain: (name: string, workflow: string, run: string) => `npm-trust: ${workflow} attached again to ${name} as its publisher of trust, and its run ${run} running again: it publishes the version waiting`,
    /** A project of the repository, trusted again. */
    trusting: (name: string) => `npm-trust-all: ${name}`,
    /** The repository's trust stopped at a project. */
    stoppedAt: (name: string) => `npm-trust-all: stopped at ${name}, which failed; the projects before it are done`,
    /** Every project npm names, done. */
    trustedAll: () => "npm-trust-all: every project npm names whose version waited has its workflow attached again and running, or had nothing waiting",
    /** The workflow it would attach again, as a dry run (since 0.6.0). */
    wouldTrustAgain: (name: string, workflow: string, run: string) => `npm-trust: would attach ${workflow} again to ${name} and run its run ${run} again`,
  }),
})

/**
 * What the onboarding onto npm says
 * (since 0.6.0)
 */
export const OnboardingWords = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    /** A project of the repository, brought onto npm. */
    onboarding: (name: string) => `npm-onboard: ${name}`,
    /** The onboarding stopped at a project. */
    stoppedAt: (name: string) => `npm-onboard: stopped at ${name}, which failed; the projects before it are done`,
    /** Every project npm names, on npm. */
    onNpm: () => "npm-onboard: every project npm names is on npm, its placeholder deprecated and its workflow trusted, or was already",
    /** As a dry run: something would change. */
    wouldChange: () => "npm-onboard: some project npm names is not on npm as it should be: what would change is said above",
    /** As a dry run: nothing would change. */
    nothingToChange: () => "npm-onboard: every project npm names is on npm as it should be",
  }),
})

/**
 * Published on npm
 * trame npm-publish: the newest version the project at hand froze, published on npm unless npm holds it, as the
 * project's way of freezing versions says (a library's release, the language's generation). A project npm does not name,
 * or that froze nothing, publishes nothing; a package npm holds no version of is published only when the line says it
 * is the first (--first): npm attaches a publisher of trust only to a package it holds, so a person publishes the
 * first, from a machine. A version npm refuses says so, and how its workflow is attached again (since 0.5.0). The first
 * publication leaves npm's placeholder for staged publishing, which --first deprecates once (since 0.5.1); once npm
 * holds a version, --first publishes none, the next ones being the workflow's (since 0.5.2).
 */
export const PublishOnNpm = entryPoint({
  owner: "trame",
  in: NpmPublication, for: Anyone,
  serves: [ReachedFromNpm],
  trigger: command(publicationCommands.one, {
    help: "Publishes on npm the newest version the project froze, unless npm holds it",
    options: [
      { name: publicationCommands.first, meaning: "a person's, from a machine: the package's first version, which npm holds none of yet, and npm's placeholder deprecated" },
      { name: publicationCommands.dryRun, meaning: "says what it would publish or deprecate, and does nothing: a change waiting is said by its status (since 0.6.0)" },
    ],
  }),
  deps: {
    project: TheProject, sources: OriginSources, origins: PackageOrigins, names: NpmNames, frozen: FrozenVersions, newest: NewestFrozen, cli: NpmCli,
    placeholder: NpmPlaceholder, say: PublicationWords, exit: ExitStatus, detailed: DetailedExitCodes, line: OnboardingLine, posix: Posix, counts: Counts,
    sequences: Sequences, texts: Texts,
  },
  body: code.file("./code/publish-on-npm.ts"),
})

/**
 * Every project of the repository, published on npm
 * trame npm-publish-all, at the repository's root: npm-publish run in each project of the repository npm names, one
 * after the other, the language last (it runs with the libraries), with --first when the line says it; it stops at the
 * first that fails. What a person types once to bring the repository onto npm (since 0.3.0).
 */
export const PublishAllOnNpm = entryPoint({
  owner: "trame",
  in: NpmPublication, for: TheOperators,
  serves: [ReachedFromNpm],
  trigger: command(publicationCommands.all, {
    help: "Publishes on npm the newest version of every project of the repository npm names, unless npm holds it",
    options: [{ name: publicationCommands.first, meaning: "a person's, from a machine: each package's first version, and npm's placeholder deprecated" }],
  }),
  deps: { repository: ProjectsOnNpm, programs: ProgramRuns, line: PublicationLine, long: LongOptions, say: PublicationWords, exit: ExitStatus, texts: Texts },
  body: code.file("./code/publish-all-on-npm.ts"),
})

/**
 * A package's workflow, trusted again
 * trame npm-trust: npm lets a publisher of trust expire unless its workflow publishes within two days of it being
 * attached, and lists it expired as in force. When the newest version the project froze waits for its workflow (npm
 * holds it not) and the workflow's newest run failed, each publisher npm lists for the package is taken off, the
 * workflow the project's graph declares is attached again, then the run's failed jobs run again, which publish it within
 * the two days; nothing waits, nothing is done (since 0.5.0). A person's, logged in to npm, who gives a second factor.
 */
export const TrustOnNpm = entryPoint({
  owner: "trame",
  in: NpmPublication, for: Anyone,
  serves: [ReachedFromNpm],
  trigger: command(publicationCommands.trust, {
    help: "Attaches again the workflow of the package whose version waits for it and whose run failed, then runs it again",
    options: [{ name: publicationCommands.dryRun, meaning: "says whether it would attach the workflow again, and does nothing: a change waiting is said by its status (since 0.6.0)" }],
  }),
  deps: {
    project: TheProject, sources: OriginSources, origins: PackageOrigins, names: NpmNames, frozen: FrozenVersions, newest: NewestFrozen, cli: NpmCli, runs: Runs,
    say: TrustWords, exit: ExitStatus, detailed: DetailedExitCodes, line: OnboardingLine, posix: Posix, counts: Counts, sequences: Sequences, texts: Texts,
  },
  body: code.file("./code/trust-on-npm.ts"),
})

/**
 * Every project's workflow, trusted again
 * trame npm-trust-all, at the repository's root: npm-trust run in each project of the repository npm names, one after
 * the other, the language last; it stops at the first that fails. What a person types when npm refused a workflow
 * (since 0.5.0).
 */
export const TrustAllOnNpm = entryPoint({
  owner: "trame",
  in: NpmPublication, for: TheOperators,
  serves: [ReachedFromNpm],
  trigger: command(publicationCommands.trustAll, { help: "Attaches again, in every project of the repository npm names, the workflow whose version waits and whose run failed" }),
  deps: { repository: ProjectsOnNpm, programs: ProgramRuns, line: TrustLine, say: TrustWords, exit: ExitStatus },
  body: code.file("./code/trust-all-on-npm.ts"),
})

/**
 * The repository, brought onto npm
 * trame npm-onboard, at the repository's root (since 0.6.0): in each project of the repository npm names, the language
 * last, npm-publish --first (its first version where npm holds none, npm's placeholder deprecated), then npm-trust (its
 * workflow trusted again where a version waits for it and its run failed): each does only what is left, so that it runs
 * again as often as wanted, and it stops at the first that fails. As a dry run (--dry-run), each says what it would do,
 * and nothing is done; its status says whether a change waits. What a person logged in to npm types to bring the
 * repository onto npm, a step of its onboarding.
 */
export const OntoNpm = entryPoint({
  owner: "trame",
  in: NpmPublication, for: TheOperators,
  serves: [ReachedFromNpm],
  trigger: command(publicationCommands.onboard, {
    help: "Brings every project of the repository npm names onto npm: its first version, npm's placeholder deprecated, its workflow trusted again",
    options: [{ name: publicationCommands.dryRun, meaning: "says what it would do in each project, and does nothing: a change waiting is said by its status" }],
  }),
  deps: {
    repository: ProjectsOnNpm, programs: ProgramRuns, publication: PublicationLine, trust: TrustLine, line: OnboardingLine, long: LongOptions, say: OnboardingWords,
    exit: ExitStatus, detailed: DetailedExitCodes, texts: Texts,
  },
  body: code.file("./code/onto-npm.ts"),
})

/**
 * Published on npm, from a machine
 * The command, with npm's source of the packages: a project takes it where its commands run, with npm's command line
 * there (NpmOnTheMachine), Trame's names on npm and a library's releases (since 0.2.0); the command that attaches its
 * workflow again (since 0.5.0), whose runs the project reads through std's Runs, as it chooses (libs/github's
 * composition, since 0.7.0).
 */
export const PublishedFromAMachine = binding({
  owner: "trame",
  chooses: [PublishOnNpm, TrustOnNpm, NpmRegistry, NpmOnTheMachine, NamesOfTrame, ReleasesOfALibrary],
  follows: [Command],
  serves: [ReachedFromNpm],
  context: "Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.",
  consequences: "A project takes it where its commands run, beside libs/commands' CommandsOnAMachine (the engine's project, the commands in the engine's process): a library publishes its releases under Trame's names on npm.",
  rejected: { "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand" },
})

/**
 * Published from a machine, taken whole
 * A project takes the command with npm's source and npm's command line, as the library composes them.
 */
export const PublishedTakenWhole = adr({
  owner: "trame",
  context: "Every project that publishes on npm chooses the same command and the same realizations for it: written in each, the list would be copied.",
  consequences: "A project takes PublishedFromAMachine by a choice of its own and adopts this decision; a project's names on npm stay its own.",
  rejected: { "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand" },
  serves: [ReachedFromNpm],
  appliedBy: [],
})

/**
 * Published from a machine, taken whole, under Trame's names
 * A project takes the command with npm's source, npm's command line, Trame's names on npm and a library's releases, as
 * the library composes them (since 0.2.0).
 */
export const PublishedUnderTrameNames = adr({
  owner: "trame",
  context: "Every project of Trame that publishes on npm chooses the same command, the same realizations and the same names: written in each, the list would be copied, and the names kept where no engine installed from npm reads them.",
  consequences: "A project takes PublishedFromAMachine by a choice of its own and adopts this decision: it publishes its releases under the names of libs/npm's catalog, TrameOnNpm.",
  rejected: {
    "The choices written by each project": "the same list everywhere, copied, to keep in step with the library by hand",
    "Names of its own, answered by a function of its own": "they came from the company's catalog of its people, never published: an engine installed from npm could not read them",
  },
  serves: [ReachedFromNpm],
  appliedBy: [PublishedFromAMachine],
})

/**
 * Taken whole, under Trame's names
 * The names a project publishes under are Trame's, chosen with the command (libs/npm 0.2.0).
 */
export const PublishedTakenWholeRepealed = repeal(PublishedTakenWhole, {
  owner: "trame",
  why: "A project's names on npm are no longer its own: the composition chooses Trame's, published with libs/npm (PublishedUnderTrameNames)",
})
