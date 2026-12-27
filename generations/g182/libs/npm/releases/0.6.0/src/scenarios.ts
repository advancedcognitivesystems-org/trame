/** npm · Scenarios */

import { environment } from "#trame/kinds/environment"
import { binding } from "#trame/kinds/binding"
import { decision } from "#trame/kinds/decision"
import { catalog } from "#trame/kinds/catalog"
import { scenario, decides } from "#trame/kinds/scenario"
import { adr } from "#trame/kinds/adr"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { PackageOrigins, OriginSources, FilesInMemory, ProgramRunsInMemory, ProgramRunsKept, LongOptions } from "#std/tooling"
import { PropagationSettings, type Propagation } from "#std/commands"
import { ProjectOfTheScenario, ProjectCompiledHere, type ProjectChosen } from "#std/engine"
import { ExitStatus, DetailedExitCodes, NpmManifest, NodeModuleSpecifiers, Posix } from "#std/system"
import { Counts, Sequences, Texts } from "#std/algebra"
import { Strategy, Adapter, Plugin } from "#std/patterns"
import { RunsInMemory, RunsKept } from "#std/repository"
import { NpmCli, NpmNames, NpmRegistry, NpmWords, NpmPackaging, NpmPlaceholder, type NamesOnNpm } from "./registry"
import {
  PublishOnNpm, PublishAllOnNpm, TrustOnNpm, TrustAllOnNpm, NewestFrozen, ProjectsOnNpm, PublicationWords, PublicationLine, TrustLine, TrustWords, ReleasesOfALibrary,
  OntoNpm, OnboardingLine, OnboardingWords,
} from "./publication"
import { ReachedFromNpm } from "./product"
import { WordsLanguage } from "./words"

// What the library offers is played here: npm's source over npm's command line kept in memory, where a scenario says
// which versions npm holds and reads what was installed and published; the command played on a real graph, a small
// project of the library's own compiled by the engine that plays the scenarios (std's ProjectCompiledHere). npm itself
// answers only on the network, with a person's or a workflow's identity: the projects that publish prove it there. The
// repository's publication runs each project's command as a program kept in memory (std's ProgramRunsInMemory), and the
// runs of its workflows are kept in memory too (std's RunsInMemory, since 0.5.0).

/**
 * Test
 * Where the library's scenarios run, and its build evaluates.
 */
export const Test = environment({ owner: "trame", evaluates: true })

/** What a scenario does with npm's command line in memory. */
export interface NpmScript {
  /** npm's registry holds these versions of a package from now on. */
  holds(name: string, versions: readonly string[]): void
  /** A package lies in a directory from now on, as if npm had placed it there. */
  lies(at: string, name: string, version: string): void
  /** What was installed, in order: the package, its version, the project. */
  installs(): readonly { readonly name: string; readonly version: string; readonly project: string }[]
  /** What was published, in order: the directory, and the manifest beside it. */
  published(): readonly { readonly from: string; readonly manifest: Readonly<Record<string, unknown>> }[]
  /** The workflows attached as publishers of trust, in order: the package, the repository, the workflow's file. */
  attached(): readonly { readonly name: string; readonly repository: string; readonly workflow: string }[]
  /** npm lists these publishers of trust for a package from now on, by their ids, expired or not (since 0.5.0). */
  listed(name: string, ids: readonly string[]): void
  /** The publishers taken off, in order: the package and the id (since 0.5.0). */
  revokes(): readonly { readonly name: string; readonly id: string }[]
  /** npm refuses to attach or take off a publisher of trust from now on: the person's npm is too old, or a second factor was not given. */
  refuses(): void
  /** npm refuses to publish from now on: it no longer trusts the workflow, say (since 0.5.0). */
  refusesPublishing(): void
  /** The versions deprecated, in order: the package, the version and the message (since 0.5.1). */
  deprecations(): readonly { readonly name: string; readonly version: string; readonly message: string }[]
}

/** npm's command line, as a scenario keeps it. */
export const NpmKept = port<NpmScript>({
  owner: "trame",
  declaredEffects: { holds: [], lies: [], installs: [], published: [], attached: [], listed: [], revokes: [], refuses: [], refusesPublishing: [], deprecations: [] },
})

/**
 * npm in memory
 * npm's registry holds what a scenario says; a version installed lies in the project's modules, a version published is
 * held from then on, under the name its manifest gives, unless the scenario said npm refuses to publish; a directory
 * holds the package placed there; a workflow attached is listed from then on, and a publisher taken off is not, unless
 * the scenario said npm refuses.
 */
export const NpmInMemory = fn({
  owner: "trame", implements: [NpmCli, NpmKept], serves: [ReachedFromNpm],
  deps: { words: NpmWords, posix: Posix },
  body: ({ words, posix }) => {
    const held = new Map<string, readonly string[]>()
    const lying = new Map<string, { name: string; version: string }>()
    const installs: { name: string; version: string; project: string }[] = []
    const publications: { from: string; manifest: Readonly<Record<string, unknown>> }[] = []
    const trusts: { name: string; repository: string; workflow: string }[] = []
    const listed = new Map<string, readonly string[]>()
    const revokes: { name: string; id: string }[] = []
    const deprecations: { name: string; version: string; message: string }[] = []
    const refusing = { now: false, publishing: false }
    return {
      versions: (name: string) => held.get(name) ?? [],
      install: (name: string, version: string, project: string) => {
        const at = [project, words.modules, name].join(posix.slash)
        installs.push({ name, version, project })
        lying.set(at, { name, version })
        return at
      },
      installed: (at: string) => lying.get(at),
      publish: (from: string, manifest: Readonly<Record<string, unknown>>) => {
        const [called, version] = [String(manifest[words.name]), String(manifest[words.version])]
        if (refusing.publishing) throw new Error(called)
        publications.push({ from, manifest })
        held.set(called, [...(held.get(called) ?? []), version])
        return [called, version].join(words.at)
      },
      trusts: (name: string) => listed.get(name) ?? [],
      revoke: (name: string, id: string) => {
        if (refusing.now) return false
        revokes.push({ name, id })
        listed.set(name, (listed.get(name) ?? []).filter((i) => i !== id))
        return true
      },
      deprecated: (name: string, version: string) => deprecations.some((d) => d.name === name && d.version === version),
      deprecate: (name: string, version: string, message: string) => {
        if (refusing.now) return false
        deprecations.push({ name, version, message })
        return true
      },
      trust: (name: string, repository: string, workflow: string) => {
        if (refusing.now) return false
        trusts.push({ name, repository, workflow })
        listed.set(name, [...(listed.get(name) ?? []), workflow])
        return true
      },
      holds: (name: string, versions: readonly string[]) => void held.set(name, versions),
      lies: (at: string, name: string, version: string) => void lying.set(at, { name, version }),
      installs: () => installs,
      published: () => publications,
      attached: () => trusts,
      listed: (name: string, ids: readonly string[]) => void listed.set(name, ids),
      revokes: () => revokes,
      refuses: () => void (refusing.now = true),
      refusesPublishing: () => void (refusing.publishing = true),
      deprecations: () => deprecations,
    }
  },
})

/**
 * The names of the scenarios
 * How the scenarios' packages are called on npm: a scope of their own, the small project included, the people kept off.
 */
export const ScenarioNames = decision<NamesOnNpm>({
  owner: "trame",
  value: {
    names: { trame: "@acme/trame", std: "@acme/trame-std", released: "@acme/released", "by-hand": "@acme/by-hand" },
    language: "trame",
    generations: { before: "0.", after: ".0" },
    repository: "https://github.com/acme/trame",
  },
})

/**
 * Names, as the scenarios decide them
 */
export const NamesOfTheScenarios = fn({
  owner: "trame", implements: [NpmNames], serves: [ReachedFromNpm],
  deps: { names: ScenarioNames },
  body: ({ names }) => names,
})

/**
 * The small project
 * The project the command's scenarios compile: a version frozen before, a newest one, the language, std, the people,
 * Playwright.
 */
export const ReleasedProject = decision<ProjectChosen>({ owner: "trame", value: { root: "#npm/samples/released", today: "2026-12-16" } })

/**
 * The small project, chosen
 */
export const TheReleasedProject = fn({
  owner: "trame", implements: [ProjectOfTheScenario], serves: [ReachedFromNpm],
  deps: { released: ReleasedProject },
  body: ({ released }) => released,
})

/**
 * npm, in memory
 * npm answers only on the network, with an identity: the scenarios say what it holds and read what was published.
 */
export const NpmOfTheScenarios = binding({
  owner: "trame", chooses: [NpmInMemory, NamesOfTheScenarios, ReleasesOfALibrary], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "npm answers only on the network, with a person's or a workflow's identity, and what it holds changes with each publication.",
})

/**
 * npm's source, the one origin of the scenarios
 */
export const NpmSourceOfTheScenarios = binding({
  owner: "trame", chooses: [NpmRegistry], environments: [Test], follows: [Plugin], serves: [ReachedFromNpm],
  context: "The scenarios play the source the library offers; the path and the registry of the machine are Trame's.",
})

/**
 * The command, on a real graph
 * The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its
 * author thought the engine gives.
 */
export const CompiledByTheEngine = binding({
  owner: "trame", chooses: [ProjectCompiledHere], environments: [Test], follows: [Adapter], serves: [ReachedFromNpm],
  context: "The command reads the project the engine compiled: a graph a scenario wrote by hand would check it against what its author thought the engine gives.",
})

/**
 * Played on the small project
 */
export const PlayedOnTheReleasedProject = binding({
  owner: "trame", chooses: [TheReleasedProject], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.",
})

/**
 * What the scenarios use
 * The packages, versions and places the scenarios play the source with.
 */
export const ScenarioPackages = decision<{
  project: string; under: string
  library: { name: string; held: readonly string[]; version: string; from: string; offers: Readonly<Record<string, string>>; carries: readonly string[] }
  reads: string
  language: {
    name: string; held: readonly string[]; generations: readonly string[]; version: string; onNpm: string; from: string
    offers: Readonly<Record<string, string>>; commands: Readonly<Record<string, string>>
  }
  unnamed: string
  stranger: { at: string; name: string; version: string }
  peers: Readonly<Record<string, string>>; runsWith: Readonly<Record<string, string>>; dependencies: Readonly<Record<string, string>>
  generation: string
  trust: { repository: string; workflow: string; byHand: string; run: string; expired: string }
  repository: Propagation
}>({
  owner: "trame",
  value: {
    project: "/projects/released", under: ".trame",
    library: { name: "released", held: ["0.1.0", "0.2.0"], version: "0.2.0", from: "/projects/released/releases/0.2.0", offers: { "*": "src/*.ts" }, carries: ["src"] },
    reads: "std",
    language: {
      name: "trame", held: ["0.171.0", "0.172.0"], generations: ["171", "172"], version: "172", onNpm: "0.172.0", from: "/projects/trame/generations/g172",
      offers: { kernel: "trame/kernel.ts", "kinds/*": "kinds/*.ts" }, commands: { trame: "trame.mjs" },
    },
    unnamed: "team",
    stranger: { at: "/projects/released/node_modules/left-pad", name: "left-pad", version: "1.3.0" },
    peers: { trame: "171", std: "0.52.0", team: "0.2.0" }, runsWith: { std: "0.53.0" }, dependencies: { playwright: "1.63.0" },
    generation: "0.171.0",
    trust: { repository: "acme/trame", workflow: "released-npm.yml", byHand: "@acme/by-hand", run: "4242", expired: "expired-publisher" },
    repository: {
      engine: { launcher: "trame.sh", upgrade: "upgrade", ship: "ship", build: "build", by: "--by", today: "TRAME_TODAY" },
      configuration: "trame.json",
      references: ["trame.json"],
      projects: [{ name: "trame", dir: "." }, { name: "released", dir: "libs/released" }, { name: "team", dir: "libs/team" }, { name: "std", dir: "std" }],
    },
  },
})

/**
 * The scenarios' repository
 * The projects of a repository, as the scenarios decide them: the language at the root, two libraries npm names, one it
 * does not (since 0.3.0).
 */
export const RepositoryOfTheScenarios = fn({
  owner: "trame", implements: [PropagationSettings], serves: [ReachedFromNpm],
  deps: { packages: ScenarioPackages },
  body: ({ packages }) => packages.repository,
})

/**
 * The repository's projects, run in memory
 * Each project's command runs as a program the scenario keeps, in a repository whose files are in memory; the runs of its
 * workflows are kept in memory too (since 0.5.0).
 */
export const RepositoryInMemory = binding({
  owner: "trame", chooses: [ProgramRunsInMemory, FilesInMemory, RepositoryOfTheScenarios, RunsInMemory], environments: [Test], follows: [Strategy], serves: [ReachedFromNpm],
  context: "A program the command runs would publish for real, and a run asked again would run on GitHub; the repository is the scenarios' own.",
})

/**
 * The repository's programs, in memory
 * The repository's publication runs each project's command as a program the scenario keeps (since 0.3.0).
 */
export const RepositoryRunInMemory = adr({
  owner: "trame",
  context: "trame npm-publish-all runs npm-publish in each project of the repository: run for real, each would publish on npm, with a person's identity.",
  consequences: "The scenarios run the programs in memory (std's ProgramRunsInMemory), in a repository of their own whose projects they decide (RepositoryOfTheScenarios): what ran, in which order and with which words, is read back.",
  rejected: { "The repository's own projects": "each would publish for real, and the scenario would depend on what npm holds" },
  serves: [ReachedFromNpm],
  appliedBy: [RepositoryInMemory],
})

/**
 * How the scenarios run
 * npm in memory, its source as the library offers it, the command on a small project the engine compiles.
 */
export const HowTheScenariosRun = adr({
  owner: "trame",
  context: "npm answers only on the network, with an identity, and what it holds changes; a command proved on a graph written by hand proves only what its author thought.",
  consequences: "The source and the command are played over npm kept in memory; the command reads a small project of the library's own, compiled by the engine. npm itself is proved where a project publishes.",
  rejected: { "npm's registry in the scenarios": "a build would need the network and an identity, and would publish" },
  serves: [ReachedFromNpm],
  appliedBy: [NpmOfTheScenarios, NpmSourceOfTheScenarios, CompiledByTheEngine, PlayedOnTheReleasedProject],
})

/**
 * What the scenarios check
 */
export const NpmChecks = catalog({
  owner: "trame",
  language: WordsLanguage,
  messages: () => ({
    versionsNamed: () => "The versions npm holds of a package the names give are read under its name on npm",
    versionsUnnamed: () => "A package the names give nowhere on npm is not looked for there",
    generationsRead: () => "The language's versions on npm are read back as its generations",
    installedInModules: () => "A version is installed in the project, its modules, and where it lies is given from the project's root",
    languageByGeneration: () => "The language is installed at its generation, as npm numbers it",
    placeWithoutVersion: () => "A package wanted at no version is not placed from npm",
    heldNamed: () => "A directory npm placed holds the package the graph names, the language by its generation",
    strangerNotHeld: () => "A directory holding no package, or one the names do not give, holds nothing the graph names",
    manifestNamed: () => "A version is published under its name on npm, with what it carries",
    peersOnNpm: () => "What it is read with is the packages the names give, each from the least version given, the language by its generation",
    dependenciesKept: () => "What its code runs with is kept at its versions",
    namesResolve: () => "Its modules are offered by name, and the names its files import resolve to itself and to the packages it is read with",
    nothingGiven: () => "A version published with nothing to be read with, run with nor offered says nothing of them",
    unnamedRefused: () => "A package the names give nowhere on npm is never published there",
    engineManifest: () => "An engine is published at its generation, offering the language by name, run with its libraries at their very versions, its launcher a command",
    firstLeft: () => "A package npm holds no version of is not published unless the line says it is the first",
    newestPublished: () => "The newest version the project froze is published, with the language by its generation and what its code runs with",
    heldLeft: () => "A version npm holds is not published again",
    unnamedLeft: () => "A project npm does not name publishes nothing",
    firstAttachesNothing: () => "Its first version published, no publisher of trust is attached: its workflow has nothing to publish within npm's two days",
    publishRefused: () => "A version npm refuses fails the command, nothing published",
    noneHeldLeft: () => "A package npm holds no version of has no publisher of trust attached, and no run is run again",
    notFailedLeft: () => "While the workflow's newest run did not fail, whether it ran well or never ran, no publisher is taken off nor attached",
    trustedAgain: () => "Once the newest version waits and the workflow's run failed, the publisher npm lists is taken off, the workflow attached again with the repository, and its run run again",
    nothingWaitingLeft: () => "Once npm holds the newest version, nothing more is taken off, attached nor run again",
    trustRefused: () => "A workflow npm refuses to attach fails the command, and its run is not run again",
    runsUnreadSaid: () => "Runs GitHub's command line cannot read fail the command, nothing taken off, attached nor run again",
    noWorkflowLeft: () => "A project that declares no workflow to publish it has no publisher of trust attached, nor taken off, and npm holding no placeholder of it, none is deprecated",
    placeholderNotHeld: () => "npm's placeholder for staged publishing is no version the package holds: its first version is still a person's",
    workflowPublishesTheNext: () => "Without the line saying it is the first, as the workflow runs it, the newest is published, and the placeholder left as it was",
    nextLeftToTheWorkflow: () => "Once npm holds a version, the line that says it is the first publishes none: the newest is the workflow's, and npm's placeholder is deprecated still",
    placeholderDeprecatedOnce: () => "Its first version published, npm's placeholder for it is deprecated with what it is, once, however often the line says it is the first",
    allTrustedInOrder: () => "Each project npm names has its workflow attached again in the repository's order, the language last, the others left",
    allInOrder: () => "Each project npm names is published in the repository's order, the language last, the others left",
    allFirst: () => "The first time, each project's command is told so",
    allStops: () => "The repository's publication stops at the first project that fails, saying which",
    dryFirstSaid: () => "As a dry run, a first version npm holds none of is said, nothing published, and its status says a change waits",
    dryPlaceholderSaid: () => "As a dry run, npm's placeholder not deprecated is said, nothing deprecated, and its status says a change waits",
    dryNothingWaits: () => "As a dry run, nothing left to do is said by a success",
    dryTrustSaid: () => "As a dry run, the workflow to attach again is said, nothing taken off, attached nor run again, and its status says a change waits",
    ontoInOrder: () => "Each project npm names has its first version, then its trust, in the repository's order, the language last",
    ontoDryRun: () => "As a dry run, each project's commands are given the option, and the status says whether a change waits anywhere",
    ontoStops: () => "Bringing the repository onto npm stops at the first project that fails, saying which",
  }),
})

/**
 * npm's source answers for the names
 * The versions npm holds, read under the names given, the language's as generations; a version installed in the
 * project's modules; the package a directory npm placed holds; a version published with what it is read with (only
 * what the names give), runs with and offers by name; an engine with its libraries and its launcher.
 */
export const SourceAnswersForTheNames = scenario({
  owner: "trame",
  verifies: [NpmRegistry],
  env: Test,
  deps: {
    sources: OriginSources, origins: PackageOrigins, kept: NpmKept, names: ScenarioNames, packages: ScenarioPackages, words: NpmWords, packaging: NpmPackaging,
    manifest: NpmManifest, specifiers: NodeModuleSpecifiers, posix: Posix, counts: Counts, say: NpmChecks,
  },
  body: ({ sources, origins: [, , npm], kept, names, packages, words, packaging, manifest, specifiers, posix, counts, say }) => async (check) => {
    const source = sources.find((s) => s.origin === npm)
    const { project, under, library, language, unnamed, stranger, reads } = packages
    const [called, onNpm, read] = [String(names.names[library.name]), String(names.names[language.name]), String(names.names[reads])]
    kept.holds(called, library.held)
    kept.holds(onNpm, language.held)
    check(say.versionsNamed(), source?.versions({ project, under, name: library.name }).join() === library.held.join())
    check(say.versionsUnnamed(), counts.isEmpty(source?.versions({ project, under, name: unnamed }) ?? []))
    check(say.generationsRead(), source?.versions({ project, under, name: language.name }).join() === language.generations.join())
    const placed = source?.place({ project, under, name: library.name, version: library.version })
    source?.place({ project, under, name: language.name, version: language.version })
    const [installed, engine] = kept.installs()
    check(say.installedInModules(), installed?.name === called && installed.project === project && placed !== undefined && !placed.startsWith(project) && placed.endsWith(called))
    check(say.languageByGeneration(), engine?.name === onNpm && engine.version === language.onNpm)
    let refused = false
    try {
      source?.place({ project, under, name: library.name })
    } catch {
      refused = true
    }
    check(say.placeWithoutVersion(), refused)
    const lying = (name: string) => [project, words.modules, name].join(posix.slash)
    const [heldLibrary, heldLanguage] = [source?.holds?.(lying(called)), source?.holds?.(lying(onNpm))]
    check(say.heldNamed(), heldLibrary?.name === library.name && heldLibrary.version === library.version && heldLanguage?.name === language.name && heldLanguage.version === language.version)
    kept.lies(stranger.at, stranger.name, stranger.version)
    check(say.strangerNotHeld(), source?.holds?.(stranger.at) === undefined && source?.holds?.(lying(unnamed)) === undefined)
    source?.publish({ name: library.name, version: library.version, from: library.from, peers: packages.peers, dependencies: packages.dependencies, offers: library.offers, carries: library.carries })
    source?.publish({ name: library.name, version: library.version, from: library.from })
    source?.publish({ name: language.name, version: language.version, from: language.from, runsWith: packages.runsWith, offers: language.offers, commands: language.commands })
    const [full, bare, published] = kept.published()
    const record = (m: Readonly<Record<string, unknown>> | undefined, field: string) => (m?.[field] ?? {}) as Readonly<Record<string, string>>
    const named = Object.keys(packages.peers).filter((p) => names.names[p] !== undefined)
    const pattern = (prefix: string) => [prefix, specifiers.pattern].join(specifiers.separator)
    check(say.manifestNamed(), full?.manifest[words.name] === called && full.from === library.from && JSON.stringify(full.manifest[words.files]) === JSON.stringify(library.carries))
    check(say.peersOnNpm(), Object.keys(record(full?.manifest, words.peerDependencies)).length === named.length
      && record(full?.manifest, words.peerDependencies)[onNpm] === words.least + packages.generation
      && record(full?.manifest, words.peerDependencies)[read] === words.least + packages.peers[reads])
    check(say.dependenciesKept(), JSON.stringify(record(full?.manifest, manifest.dependencies)) === JSON.stringify(packages.dependencies))
    const [[offered, file]] = Object.entries(library.offers)
    check(say.namesResolve(), record(full?.manifest, packaging.exports)[specifiers.current + offered] === specifiers.current + file
      && record(full?.manifest, manifest.imports)[[specifiers.imports + library.name, offered].join(specifiers.separator)] === specifiers.current + file
      && record(full?.manifest, manifest.imports)[specifiers.imports + pattern(language.name)] === pattern(onNpm))
    check(say.nothingGiven(), counts.isEmpty(Object.keys(record(bare?.manifest, words.peerDependencies))) && counts.isEmpty(Object.keys(record(bare?.manifest, manifest.dependencies)))
      && bare?.manifest[packaging.exports] === undefined && bare.manifest[words.files] === undefined && counts.isEmpty(Object.keys(record(bare.manifest, manifest.imports))))
    let unpublished = false
    try {
      source?.publish({ name: unnamed, version: library.version, from: library.from })
    } catch {
      unpublished = true
    }
    check(say.unnamedRefused(), unpublished)
    const [[kernel, kernelFile]] = Object.entries(language.offers)
    check(say.engineManifest(), published?.manifest[words.name] === onNpm
      && published.manifest[words.version] === language.onNpm
      && record(published.manifest, packaging.exports)[specifiers.current + kernel] === specifiers.current + kernelFile
      && record(published.manifest, manifest.imports)[[specifiers.imports + language.name, kernel].join(specifiers.separator)] === specifiers.current + kernelFile
      && record(published.manifest, manifest.imports)[specifiers.imports + pattern(reads)] === pattern(read)
      && record(published.manifest, manifest.dependencies)[read] === packages.runsWith[reads]
      && JSON.stringify(published.manifest[packaging.bin]) === JSON.stringify(language.commands)
      && counts.isEmpty(Object.keys(record(published.manifest, words.peerDependencies))))
  },
})

/**
 * The newest version, published once
 * trame npm-publish, on the small project: nothing while npm holds no version and the line does not say it is the first;
 * then its newest version published with the language by its generation and Playwright at its version, no publisher of
 * trust attached (since 0.5.0), npm's placeholder deprecated once (since 0.5.1); once npm holds it, nothing more.
 */
export const NewestPublishedOnce = scenario({
  owner: "trame",
  verifies: [PublishOnNpm, NewestFrozen],
  env: Test,
  deps: {
    publish: PublishOnNpm, kept: NpmKept, names: ScenarioNames, packages: ScenarioPackages, words: NpmWords, manifest: NpmManifest, placeholder: NpmPlaceholder,
    exit: ExitStatus, counts: Counts, say: NpmChecks,
  },
  body: ({ publish, kept, names, packages, words, manifest, placeholder, exit, counts, say }) => async (check) => {
    const onNpm = String(names.names[packages.library.name])
    kept.holds(onNpm, [placeholder.stage])
    const unasked = await publish({ params: {}, body: { args: [] } })
    check(say.firstLeft(), unasked.status === exit.success && counts.isEmpty(kept.published()) && counts.isEmpty(kept.attached()))
    check(say.placeholderNotHeld(), counts.isEmpty(kept.deprecations()))
    const first = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [published] = kept.published()
    const peers = (published?.manifest[words.peerDependencies] ?? {}) as Readonly<Record<string, string>>
    const language = Object.entries(names.names).find(([, called]) => peers[called] === words.least + packages.generation)
    check(say.newestPublished(), first.status === exit.success && published?.manifest[words.version] === packages.library.version && language !== undefined
      && JSON.stringify(published.manifest[manifest.dependencies]) === JSON.stringify(packages.dependencies))
    check(say.firstAttachesNothing(), counts.isEmpty(kept.attached()))
    const again = await publish({ params: {}, body: { args: [] } })
    check(say.heldLeft(), again.status === exit.success && kept.published().length === counts.one)
    const firstAgain = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [deprecated] = kept.deprecations()
    check(say.placeholderDeprecatedOnce(), firstAgain.status === exit.success && counts.single(kept.deprecations()) && deprecated?.name === onNpm
      && deprecated.version === placeholder.stage && kept.published().length === counts.one)
  },
})

/**
 * The next version, left to the workflow
 * npm holds an older version and its placeholder: npm-publish --first publishes nothing, the newest being the
 * workflow's, and deprecates the placeholder; run as the workflow runs it, the newest is published (since 0.5.2).
 */
export const NextLeftToTheWorkflow = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  deps: { publish: PublishOnNpm, kept: NpmKept, names: ScenarioNames, packages: ScenarioPackages, placeholder: NpmPlaceholder, words: PublicationWords, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, names, packages, placeholder, words, exit, counts, say }) => async (check) => {
    const onNpm = String(names.names[packages.library.name])
    const [older] = packages.library.held
    kept.holds(onNpm, [placeholder.stage, String(older)])
    const run = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [said] = run.body as readonly string[]
    check(say.nextLeftToTheWorkflow(), run.status === exit.success && counts.isEmpty(kept.published()) && counts.single(kept.deprecations())
      && said === words.leftToTheWorkflow(packages.library.name, packages.library.version))
    const byTheWorkflow = await publish({ params: {}, body: { args: [] } })
    check(say.workflowPublishesTheNext(), byTheWorkflow.status === exit.success && counts.single(kept.published()) && counts.single(kept.deprecations()))
  },
})

/**
 * A version npm refuses
 * npm refuses the version (it no longer trusts the workflow, say): nothing is published, the command fails and says so
 * (since 0.5.0).
 */
export const PublishRefusedSaid = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  deps: { publish: PublishOnNpm, kept: NpmKept, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, exit, counts, say }) => async (check) => {
    kept.refusesPublishing()
    const run = await publish({ params: {}, body: { args: [], options: { first: true } } })
    check(say.publishRefused(), run.status === exit.failure && counts.isEmpty(kept.published()))
  },
})

/**
 * The workflow, trusted again once refused
 * trame npm-trust, on the small project (since 0.5.0): nothing while npm holds no version, nor while the workflow's
 * newest run did not fail; once the newest version waits and the run failed, the publisher npm lists is taken off, the
 * workflow attached again and its run run again; once npm holds the newest, nothing more.
 */
export const TrustedAgainOnceRefused = scenario({
  owner: "trame",
  verifies: [TrustOnNpm, NewestFrozen, RunsInMemory],
  env: Test,
  deps: { trust: TrustOnNpm, kept: NpmKept, ran: RunsKept, names: ScenarioNames, packages: ScenarioPackages, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ trust, kept, ran, names, packages, exit, counts, say }) => async (check) => {
    const onNpm = String(names.names[packages.library.name])
    const { repository, workflow, run, expired } = packages.trust
    const asked = () => trust({ params: {}, body: { args: [] } })
    const none = await asked()
    check(say.noneHeldLeft(), none.status === exit.success && counts.isEmpty(kept.attached()) && counts.isEmpty(ran.reruns()))
    const [older] = packages.library.held
    kept.holds(onNpm, [String(older)])
    kept.listed(onNpm, [expired])
    const neverRan = await asked()
    ran.ran(repository, workflow, run, false)
    const ranWell = await asked()
    check(say.notFailedLeft(), neverRan.status === exit.success && ranWell.status === exit.success
      && counts.isEmpty(kept.revokes()) && counts.isEmpty(kept.attached()) && counts.isEmpty(ran.reruns()))
    ran.ran(repository, workflow, run, true)
    const again = await asked()
    const [[revoked], [attached], [rerun]] = [kept.revokes(), kept.attached(), ran.reruns()]
    check(say.trustedAgain(), again.status === exit.success && revoked?.name === onNpm && revoked.id === expired
      && attached?.name === onNpm && attached.repository === repository && attached.workflow === workflow && rerun?.repository === repository && rerun.run === run)
    kept.holds(onNpm, packages.library.held)
    const held = await asked()
    check(say.nothingWaitingLeft(), held.status === exit.success && counts.single(kept.revokes()) && counts.single(kept.attached()) && counts.single(ran.reruns()))
  },
})

/**
 * A workflow npm refuses to attach
 * npm refuses to attach the workflow again (an older npm, no second factor): the command fails and says so, and its run
 * is not run again.
 */
export const TrustRefusedSaid = scenario({
  owner: "trame",
  verifies: [TrustOnNpm],
  env: Test,
  deps: { trust: TrustOnNpm, kept: NpmKept, ran: RunsKept, names: ScenarioNames, packages: ScenarioPackages, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ trust, kept, ran, names, packages, exit, counts, say }) => async (check) => {
    const [older] = packages.library.held
    kept.holds(String(names.names[packages.library.name]), [String(older)])
    ran.ran(packages.trust.repository, packages.trust.workflow, packages.trust.run, true)
    kept.refuses()
    const refused = await trust({ params: {}, body: { args: [] } })
    check(say.trustRefused(), refused.status === exit.failure && counts.isEmpty(kept.attached()) && counts.isEmpty(ran.reruns()))
  },
})

/**
 * Runs that cannot be read
 * GitHub's command line cannot read the workflow's runs (missing, logged in nowhere): the command fails and says so,
 * and changes nothing on npm (since 0.5.3).
 */
export const RunsUnreadSaid = scenario({
  owner: "trame",
  verifies: [TrustOnNpm, RunsInMemory],
  env: Test,
  deps: { trust: TrustOnNpm, kept: NpmKept, ran: RunsKept, names: ScenarioNames, packages: ScenarioPackages, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ trust, kept, ran, names, packages, exit, counts, say }) => async (check) => {
    const onNpm = String(names.names[packages.library.name])
    const [older] = packages.library.held
    kept.holds(onNpm, [String(older)])
    kept.listed(onNpm, [packages.trust.expired])
    ran.ran(packages.trust.repository, packages.trust.workflow, packages.trust.run, true)
    ran.unreadable()
    const unread = await trust({ params: {}, body: { args: [] } })
    check(say.runsUnreadSaid(), unread.status === exit.failure && counts.isEmpty(kept.revokes()) && counts.isEmpty(kept.attached()) && counts.isEmpty(ran.reruns()))
  },
})

/**
 * A project published by hand
 * A project that declares no workflow to publish it: its first version is published, and no publisher of trust is
 * attached nor taken off.
 */
export const ByHandLeftUntrusted = scenario({
  owner: "trame",
  verifies: [PublishOnNpm, TrustOnNpm],
  env: Test,
  given: [decides(ReleasedProject, { root: "#npm/samples/by-hand", today: "2026-12-16" })],
  deps: { publish: PublishOnNpm, trust: TrustOnNpm, kept: NpmKept, packages: ScenarioPackages, words: NpmWords, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, trust, kept, packages, words, exit, counts, say }) => async (check) => {
    const run = await publish({ params: {}, body: { args: [], options: { first: true } } })
    const [published] = kept.published()
    const trusted = await trust({ params: {}, body: { args: [] } })
    check(say.noWorkflowLeft(), run.status === exit.success && trusted.status === exit.success && published?.manifest[words.name] === packages.trust.byHand
      && counts.isEmpty(kept.attached()) && counts.isEmpty(kept.revokes()) && counts.isEmpty(kept.deprecations()))
  },
})

/**
 * The repository, published
 * trame npm-publish-all, in a repository of four projects: npm-publish run in each one npm names, the language last,
 * with --first when the line says it; a project that fails stops it there.
 */
export const RepositoryPublished = scenario({
  owner: "trame",
  verifies: [PublishAllOnNpm, ProjectsOnNpm, ProgramRunsInMemory, RepositoryOfTheScenarios],
  env: Test,
  deps: {
    all: PublishAllOnNpm, runs: ProgramRunsKept, names: ScenarioNames, packages: ScenarioPackages, line: PublicationLine, words: PublicationWords,
    exit: ExitStatus, sequences: Sequences, say: NpmChecks,
  },
  body: ({ all, runs, names, packages, line, words, exit, sequences, say }) => async (check) => {
    const { projects } = packages.repository
    const expected = [...projects.filter((p) => names.names[p.name] !== undefined && p.name !== names.language), ...projects.filter((p) => p.name === names.language)]
    const done = await all({ params: {}, body: { args: [] } })
    const ran = [...runs.runs()]
    check(say.allInOrder(), done.status === exit.success && JSON.stringify(ran.map((r) => r.dir)) === JSON.stringify(expected.map((p) => p.dir))
      && ran.every((r) => JSON.stringify(r.args) === JSON.stringify([line.one])))
    const firstTime = await all({ params: {}, body: { args: [], options: { first: true } } })
    const asked = runs.runs().slice(ran.length)
    check(say.allFirst(), firstTime.status === exit.success && asked.length === expected.length && asked.every((r) => r.args.some((a) => a.endsWith(line.first))))
    const [, failing] = expected
    runs.failIn(String(failing?.dir))
    const before = runs.runs().length
    const stopped = await all({ params: {}, body: { args: [] } })
    const after = runs.runs().slice(before)
    check(say.allStops(), stopped.status === exit.failure && JSON.stringify(stopped.body) === JSON.stringify([words.stoppedAt(String(failing?.name))])
      && sequences.last(after)?.dir === failing?.dir && after.every((r) => r.dir !== sequences.last(expected)?.dir))
  },
})

/**
 * What a dry run says it would do
 * On the small project (since 0.6.0): npm-publish --first as a dry run, while npm holds no version, says the first it
 * would publish and publishes nothing; once npm holds the newest and its placeholder, says the placeholder it would
 * deprecate, and deprecates nothing; once deprecated, succeeds. npm-trust as a dry run, the newest waiting and its run
 * failed, says the workflow it would attach again, and does nothing.
 */
export const DryRunsSayWhatTheyWould = scenario({
  owner: "trame",
  verifies: [PublishOnNpm, TrustOnNpm, RunsInMemory],
  env: Test,
  deps: {
    publish: PublishOnNpm, trust: TrustOnNpm, kept: NpmKept, ran: RunsKept, names: ScenarioNames, packages: ScenarioPackages, placeholder: NpmPlaceholder,
    words: PublicationWords, trustWords: TrustWords, line: OnboardingLine, exit: ExitStatus, detailed: DetailedExitCodes, counts: Counts, say: NpmChecks,
  },
  body: ({ publish, trust, kept, ran, names, packages, placeholder, words, trustWords, line, exit, detailed, counts, say }) => async (check) => {
    const onNpm = String(names.names[packages.library.name])
    const dry = (first: boolean) => publish({ params: {}, body: { args: [], options: { first, [line.dryRun]: true } } })
    const none = await dry(true)
    check(say.dryFirstSaid(), none.status === detailed.changes && counts.isEmpty(kept.published())
      && JSON.stringify(none.body) === JSON.stringify([words.wouldPublish(packages.library.name, packages.library.version)]))
    kept.holds(onNpm, [placeholder.stage, packages.library.version])
    const held = await dry(true)
    check(say.dryPlaceholderSaid(), held.status === detailed.changes && counts.isEmpty(kept.deprecations())
      && JSON.stringify(held.body) === JSON.stringify([words.wouldDeprecate(onNpm, placeholder.stage)]))
    await publish({ params: {}, body: { args: [], options: { first: true } } })
    const done = await dry(true)
    const workflowsRun = await dry(false)
    check(say.dryNothingWaits(), done.status === exit.success && workflowsRun.status === exit.success && counts.single(kept.deprecations()))

    const { repository, workflow, run, expired } = packages.trust
    const [older] = packages.library.held
    kept.holds(onNpm, [String(older)])
    kept.listed(onNpm, [expired])
    ran.ran(repository, workflow, run, true)
    const waiting = await trust({ params: {}, body: { args: [], options: { [line.dryRun]: true } } })
    check(say.dryTrustSaid(), waiting.status === detailed.changes && counts.isEmpty(kept.revokes()) && counts.isEmpty(kept.attached())
      && counts.isEmpty(ran.reruns()) && JSON.stringify(waiting.body) === JSON.stringify([trustWords.wouldTrustAgain(onNpm, workflow, run)]))
  },
})

/**
 * The repository, brought onto npm
 * trame npm-onboard, in a repository of four projects (since 0.6.0): in each one npm names, the language last,
 * npm-publish --first then npm-trust; as a dry run, each given the option, its status a change waiting when one project
 * says so, a success when none does; a project that fails stops it there.
 */
export const RepositoryOntoNpm = scenario({
  owner: "trame",
  verifies: [OntoNpm, ProjectsOnNpm, ProgramRunsInMemory, RepositoryOfTheScenarios],
  env: Test,
  deps: {
    onto: OntoNpm, runs: ProgramRunsKept, names: ScenarioNames, packages: ScenarioPackages, publication: PublicationLine, trustLine: TrustLine, line: OnboardingLine,
    long: LongOptions, words: OnboardingWords, exit: ExitStatus, detailed: DetailedExitCodes, texts: Texts, say: NpmChecks,
  },
  body: ({ onto, runs, names, packages, publication, trustLine, line, long, words, exit, detailed, texts, say }) => async (check) => {
    const { projects } = packages.repository
    const expected = [...projects.filter((p) => names.names[p.name] !== undefined && p.name !== names.language), ...projects.filter((p) => p.name === names.language)]
    const option = (name: string) => texts.concat([long.prefix, name])
    const steps = (dry: readonly string[]) => [[publication.one, option(publication.first), ...dry], [trustLine.one, ...dry]]
    const done = await onto({ params: {}, body: { args: [] } })
    const ran = [...runs.runs()]
    check(say.ontoInOrder(), done.status === exit.success && JSON.stringify(done.body) === JSON.stringify([words.onNpm()])
      && JSON.stringify(ran.map((r) => [r.dir, r.args])) === JSON.stringify(expected.flatMap((p) => steps([]).map((args) => [p.dir, args]))))

    const dry = () => onto({ params: {}, body: { args: [], options: { [line.dryRun]: true } } })
    const quiet = await dry()
    const [first, failing] = expected
    runs.answerIn(String(first?.dir), trustLine.one, detailed.changes)
    const before = runs.runs().length
    const waiting = await dry()
    const asked = runs.runs().slice(before)
    check(say.ontoDryRun(), quiet.status === exit.success && JSON.stringify(quiet.body) === JSON.stringify([words.nothingToChange()])
      && waiting.status === detailed.changes && JSON.stringify(waiting.body) === JSON.stringify([words.wouldChange()])
      && JSON.stringify(asked.map((r) => r.args)) === JSON.stringify(expected.flatMap(() => steps([option(line.dryRun)]))))
    runs.succeedIn(String(first?.dir))

    runs.failIn(String(failing?.dir))
    const stopped = await onto({ params: {}, body: { args: [] } })
    check(say.ontoStops(), stopped.status === exit.failure && JSON.stringify(stopped.body) === JSON.stringify([words.stoppedAt(String(failing?.name))]))
  },
})

/**
 * The repository's workflows, trusted again
 * trame npm-trust-all, in a repository of four projects: npm-trust run in each one npm names, the language last (since
 * 0.5.0).
 */
export const RepositoryTrusted = scenario({
  owner: "trame",
  verifies: [TrustAllOnNpm, ProjectsOnNpm, ProgramRunsInMemory, RepositoryOfTheScenarios],
  env: Test,
  deps: { all: TrustAllOnNpm, runs: ProgramRunsKept, names: ScenarioNames, packages: ScenarioPackages, line: TrustLine, words: TrustWords, exit: ExitStatus, say: NpmChecks },
  body: ({ all, runs, names, packages, line, words, exit, say }) => async (check) => {
    const { projects } = packages.repository
    const expected = [...projects.filter((p) => names.names[p.name] !== undefined && p.name !== names.language), ...projects.filter((p) => p.name === names.language)]
    const done = await all({ params: {}, body: { args: [] } })
    const ran = [...runs.runs()]
    check(say.allTrustedInOrder(), done.status === exit.success && JSON.stringify(done.body) === JSON.stringify([words.trustedAll()])
      && JSON.stringify(ran.map((r) => r.dir)) === JSON.stringify(expected.map((p) => p.dir)) && ran.every((r) => JSON.stringify(r.args) === JSON.stringify([line.one])))
  },
})

/**
 * A project npm does not name
 * The same project, in a company that keeps it off npm: nothing is published.
 */
export const UnnamedProjectLeft = scenario({
  owner: "trame",
  verifies: [PublishOnNpm],
  env: Test,
  given: [decides(ScenarioNames, { names: {}, language: "trame", generations: { before: "0.", after: ".0" }, repository: "https://github.com/acme/trame" })],
  deps: { publish: PublishOnNpm, kept: NpmKept, exit: ExitStatus, counts: Counts, say: NpmChecks },
  body: ({ publish, kept, exit, counts, say }) => async (check) => {
    const run = await publish({ params: {}, body: { args: [] } })
    check(say.unnamedLeft(), run.status === exit.success && counts.isEmpty(kept.published()))
  },
})
