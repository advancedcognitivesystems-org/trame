/** Standard library · Commands */

import { code } from "#trame/kernel"
import { component } from "#trame/kinds/component"
import { port } from "#trame/kinds/port"
import { entryPoint, command } from "#trame/kinds/entry-point"
import { catalog } from "#trame/kinds/catalog"
import { decision } from "#trame/kinds/decision"
import { standard } from "#trame/kinds/standard"
import { adr } from "#trame/kinds/adr"
import { ChosenCommands } from "./product"
import { TheOperators } from "./access"
import { ProgramCommands, Files, ProgramRuns, CommandLanguage, Questions, PersonPreparations, type ActorDeclaration } from "./tooling"
import { Branches, PullRequests, Runs, GitHubPagesSite, Merging, Commits } from "./repository"
import type { MergeMethod } from "./repository"
import { ExitStatus, DetailedExitCodes, Posix } from "./system"
import { Counts, Sequences, Texts, ValueTypes } from "./algebra"
import { ProjectEvidence, TheProject, ReferenceSyntax } from "./engine"
import { Command } from "./patterns"

// The commands the library offers (E3, std 0.22.0). A project runs one when a technical choice of its own chooses it,
// with what answers the ports of its settings: a function of the project that gives its own decisions (the repository,
// the way pull requests merge, the projects of the repository). trame <name> then assembles the commands the project
// chose, for the environment the choice holds in, and runs the one named. A command never carries a value of a project.

/**
 * The library's commands
 * The component whose entry points are the commands the library offers: a program's command line, whose first argument
 * names the command. It names no environment: a project assembles it where its choice holds.
 */
export const LibraryCommands = component({
  owner: "trame",
  language: "typescript",
  deps: { exposure: ProgramCommands },
})

/** How a project's pull requests are opened and merged: what it decides. */
export interface PullRequestWay {
  /** The repository on GitHub, owner/name. */
  readonly repository: string
  /** The branch a pull request goes into. */
  readonly base: string
  /** How it is merged. */
  readonly method: MergeMethod
  /** The file a project freezes what people decide in. */
  readonly lock: string
  /** The repository's projects, by their name and directory from its root: a lock changed in one is what people decided. */
  readonly projects: readonly { readonly name: string; readonly dir: string }[]
}

/**
 * How pull requests are opened
 * The settings of the command pull-request: a project answers it with its own decisions.
 */
export const PullRequestSettings = port<PullRequestWay>({ owner: "trame", declaredEffects: [] })

/** A project of the repository, as a version is carried across them. */
export interface ProjectToPropagate {
  /** Its name, by which the others import it as a library. */
  readonly name: string
  /** Its directory from the repository's root. */
  readonly dir: string
  /** The day it builds at, when not today: its documents are compared at that day. */
  readonly day?: string
  /** The shipment that writes its files that run elsewhere. */
  readonly runners?: string
  /** The projects it reads besides its libraries, by name: what they write comes first. */
  readonly reads?: readonly string[]
}

/** How a version is carried across the projects of a repository: what the project at its root decides. */
export interface Propagation {
  /** The engine as each project runs it: its launcher from the repository's root, and the words of its command line. */
  readonly engine: {
    readonly launcher: string; readonly upgrade: string; readonly ship: string; readonly build: string; readonly by: string; readonly today: string
  }
  /** The file a project is described in, which names its libraries. */
  readonly configuration: string
  /**
   * The files that record the versions a project references, from its directory: what an upgrade moves (its
   * configuration, its module of packages); its files that run elsewhere are written again when one of them moved.
   */
  readonly references: readonly string[]
  /** The repository's projects. */
  readonly projects: readonly ProjectToPropagate[]
}

/**
 * How a version is carried
 * The settings of the command propagate: the project at the repository's root answers it with its own decisions.
 */
export const PropagationSettings = port<Propagation>({ owner: "trame", declaredEffects: [] })

/** Where a project's runs are brought back from: what it decides (D2, std 0.39.0). */
export interface BringingBackWay {
  /** The repository on GitHub, owner/name. */
  readonly repository: string
}

/**
 * How runs are brought back
 * The settings of the command bring-back: a project answers it with its own decisions.
 */
export const BringingBackSettings = port<BringingBackWay>({ owner: "trame", declaredEffects: [] })

/**
 * What the library's commands say
 */
export const CommandWords = catalog({
  owner: "trame",
  language: CommandLanguage,
  messages: () => ({
    pullRequestUsage: () => `Give the pull request's title: trame pull-request "Title" ["What it changes"]`,
    noBranch: () => "No branch is checked out",
    onTheBase: (base: string) => `${base} is checked out: open a pull request from the branch of your work`,
    notPushed: (branch: string) => `The branch ${branch} could not be pushed`,
    changesUnread: (base: string) => `What the branch changes against ${base} could not be read`,
    openRefused: () => "GitHub refused to open the pull request",
    opened: (number: number, url: string) => `Pull request #${number} opened: ${url}`,
    alreadyOpen: (number: number, url: string) => `Pull request #${number} is already open: ${url}`,
    mergesOnceItHolds: (method: string) => `GitHub merges it once it holds, by ${method}`,
    mergeRefused: () => "GitHub did not take the merge once it holds: a person merges it",
    decided: (locks: readonly string[]) => `It changes what people decided (${locks.join(", ")}): a person merges it`,
    byHand: () => "A person merges it",
    pullRequestBody: (description: string, projects: readonly string[], locks: readonly string[]) =>
      [
        description,
        projects.length ? `Projects it changes: ${projects.join(", ")}.` : "It changes no project.",
        locks.length ? `It changes what people decided: ${locks.join(", ")}. A person merges it.` : "It changes nothing people decided.",
        "Opened by trame pull-request, from the graph.",
      ].filter(Boolean).join("\n\n"),
    mergeUsage: () => "Merge the pull request of the branch checked out, or name it: trame merge [number]",
    noPullRequest: (branch: string) => `No pull request is open from ${branch || "the branch checked out"}: name it by its number`,
    pullRequestUnread: (number: number) => `Pull request #${number} could not be read`,
    notOpen: (number: number) => `Pull request #${number} is no longer open`,
    checksUnread: (number: number) => `The checks of pull request #${number} could not be read`,
    noCheck: (number: number) => `No check ran on pull request #${number}: nothing proves it, it is not merged`,
    checksFailed: (number: number, names: readonly string[]) => `Pull request #${number} is not merged: ${names.join(", ")} failed`,
    checksRunning: (number: number, names: readonly string[]) => `Pull request #${number} is not merged yet: ${names.join(", ")} still running`,
    mergingDecided: (locks: readonly string[]) => `It changes what people decided (${locks.join(", ")}): merged by the person who asks it`,
    mergeRefusedNow: (number: number) => `GitHub refused to merge pull request #${number}`,
    merged: (number: number, method: string) => `Pull request #${number} merged, by ${method}`,
    baseUpdated: (base: string) => `${base} checked out, as the repository has it now`,
    baseNotUpdated: (base: string) => `${base} could not be checked out as the repository has it: do it before going on`,
    propagateUsage: (by: string) => `Give the name of the person who propagates: trame propagate ${by} <name>`,
    upgrading: (name: string) => `${name}: its packages at their newest versions`,
    writingRunners: (name: string, shipment: string) => `${name}: its files that run elsewhere, written again (${shipment})`,
    building: (name: string, day?: string) => (day ? `${name}: built at ${day}` : `${name}: built`),
    propagationStopped: (name: string, step: string) => `Propagation stopped in ${name}, when ${step}`,
    propagated: (names: readonly string[]) => `Propagated: ${names.join(", ")}`,
    onboardUsage: () => "Say who onboards, by their handle: trame onboard --by <handle>",
    joinUsage: () => "Say who joins, by their handle: trame join --by <handle>",
    joinNoActor: (handle: string) => `No actor of the graph is ${handle}: a maintainer declares them first`,
    joinDeclareQuestion: (handle: string, module: string) => `No actor of the graph is ${handle}: declare them in ${module}, a person who owns their actor?`,
    joinNotANewcomer: (handle: string) => `${handle} is not declared: nothing is prepared for someone the graph does not know`,
    joinNobodyToDeclare: (handle: string) => `No actor of the graph is ${handle}, and nobody is here to say whether to declare them: a terminal asks it`,
    joinDeclaresNewcomer: (handle: string) => `${handle} joins, declared by trame join with what their workspace holds`,
    joinNewcomerDeclared: (handle: string, module: string) => `  declared: ${handle}, a person, in ${module}`,
    joinNewcomerNotDeclared: (handle: string) => `  not declared, the declaration refused: ${handle}`,
    joinQuestion: (says: string) => `${says}?`,
    joinDone: (says: string) => `  done: ${says}`,
    joinFailed: (says: string) => `  failed: ${says}`,
    joinDeclined: (says: string) => `  left as it is: ${says}`,
    joinLeft: (says: string) => `  lacking (nobody to ask here: a terminal asks it): ${says}`,
    joined: (handle: string) => `What ${handle} lacked here, asked act by act`,
    joinDeclaring: (dir: string, line: string) => `${dir}: ${line}`,
    joinDeclared: (path: string) => `  declared on your actor: ${path}`,
    joinNotDeclared: (path: string) => `  not declared, its amendment refused: ${path}`,
    joinNowhere: (handle: string) => `  what ${handle} declares has nowhere to go: their actor's project is none of the repository's`,
    joinProposeQuestion: () => "Commit what you declared on a branch of your own, and open its pull request?",
    joinCommit: (handle: string) => `${handle} joins: what their workspace declares`,
    joinProposed: (branch: string) => `  proposed from ${branch}`,
    joinNotProposed: (branch: string) => `  not proposed: ${branch} could not be made, committed or pushed`,
    joinPullRequestBody: (handle: string) => `What trame join declared of ${handle}, where they work: it awaits the approval of whoever answers for their actor.`,
    onboarding: (role: string, line: string) => `${role}: ${line}`,
    onboardingMachine: () => "The machine",
    onboardingStopped: (step: string) => `Onboarding stopped at ${step}: the steps after it wait for it`,
    onboarded: (handle: string) => `Every step ${handle}'s roles take is done`,
    leftTo: (handle: string, role: string, line: string) => `  left to ${handle} (${role}): ${line}`,
    leftUnchecked: (handle: string, role: string, line: string) => `  left to ${handle} (${role}), what it would change unread: ${line}`,
    alreadyAsDecided: (step: string) => `  already as the graph decides: ${step}`,
    approveQuestion: (title: string, why: string) => `Approve "${title}"? ${why}`,
    adoptQuestion: (title: string) => `Adopt what "${title}" adopts, as it says now?`,
    actGiven: (title: string) => `  given: ${title}, sealed as yours`,
    actRefused: (title: string, why: string) => `  refused: ${title}: ${why}`,
    actLeft: (title: string) => `  left as it is, awaiting your act: ${title}`,
    awaitsYourAct: (title: string) => `  awaits your act (nobody to ask here: a terminal asks it): ${title}`,
    siteUsage: (by: string) => `Say who makes the site: trame make-site ${by} <name>`,
    exportingGraph: (dir: string, page: string) => `${dir}: its graph's page, into ${page}`,
    deliveringApp: (dir: string) => `${dir}: the app delivered again from its code`,
    shippingApp: (dir: string, shipment: string) => `${dir}: ${shipment}, which gives the app to the site`,
    siteStopped: (step: string) => `The site is not made: ${step} failed`,
    appMissing: (file: string) => `The app's file ${file} is not there after its shipment`,
    siteMade: (dir: string, graphs: number, apps: number) => `Site made in ${dir}: graphs' pages, ${graphs}; apps, ${apps}`,
    bringBackUsage: () => "Name the run on GitHub: trame bring-back <run>",
    runUnread: (run: string) => `The run ${run} could not be read on GitHub, or kept no evidence there`,
    runKeptNothing: (run: string) => `The run ${run} kept no evidence`,
    artefactLeft: (artefact: string, first: string, count: number) =>
      `${artefact} is left: GitHub does not attest ${first} (files not attested: ${count}), its stage stopped before its attestation`,
    nothingAttested: (run: string) => `GitHub attests none of what the run ${run} kept: nothing is brought back`,
    broughtBack: (run: string, records: number, dossiers: number) =>
      `From the run ${run}, brought back: records of evidence, ${records}; dossiers, ${dossiers}. A pull request brings them into main`,
  }),
})

/**
 * Open a pull request
 * trame pull-request "Title" ["What it changes"]: pushes the branch checked out, opens its pull request into the base
 * (or finds the one open), saying which projects it changes and whether it changes what people decided (a project's
 * lock); then asks GitHub to merge it once it holds, unless it changes what people decided and the project's way says a
 * person merges it then. Refused on the base itself.
 */
export const OpenPullRequest = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("pull-request"),
  deps: {
    settings: PullRequestSettings, branches: Branches, pulls: PullRequests, merging: Merging, say: CommandWords, exit: ExitStatus, counts: Counts,
    posix: Posix, texts: Texts,
  },
  body: code.file("./code/commands/open-pull-request.ts"),
})

/**
 * Merge a pull request
 * trame merge [number]: the pull request of the branch checked out, or the one named by its number. Refused while no
 * check ran on its last commit, or one failed or still runs; says whose decisions it changes (a project's lock); merges
 * it now by the method decided; then, when its branch was the one checked out, checks the base out as the repository
 * has it.
 */
export const MergePullRequest = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("merge"),
  deps: { settings: PullRequestSettings, branches: Branches, pulls: PullRequests, say: CommandWords, exit: ExitStatus, counts: Counts, posix: Posix, texts: Texts, values: ValueTypes },
  body: code.file("./code/commands/merge-pull-request.ts"),
})

/**
 * Propagate
 * trame propagate --by <name>: carries the versions published across the projects of the repository, each after the
 * libraries it imports and the projects it reads (two that import each other: the one decided first): its packages at
 * their newest versions, its files that run elsewhere written again when a reference moved, its documents built again
 * (at its day, when it has one). It stops at the first step that fails, saying where.
 */
export const Propagate = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("propagate"),
  deps: { settings: PropagationSettings, files: Files, programs: ProgramRuns, say: CommandWords, exit: ExitStatus, sequences: Sequences, posix: Posix, texts: Texts },
  body: code.file("./code/commands/propagate.ts"),
})

/**
 * Bring a run back
 * trame bring-back <run>: the evidence a run of the project's workflows kept on GitHub (D2), artefact by artefact. It is
 * each artefact whose files GitHub all attests for the repository goes to the engine (std 0.41.0: one that is not is left,
 * and said; nothing attested, nothing is brought back),
 * which adds the records the project does not hold, sealed as they were, and the dossiers not there yet. A pull
 * request then brings them into main, as any change.
 */
export const BringBack = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("bring-back", {
    help: "The evidence a run on GitHub kept, verified, added to the project's",
    arguments: [{ name: "run", meaning: "The run's identifier on GitHub" }],
  }),
  deps: { settings: BringingBackSettings, runs: Runs, evidence: ProjectEvidence, say: CommandWords, exit: ExitStatus, counts: Counts, texts: Texts, posix: Posix },
  body: code.file("./code/commands/bring-back.ts"),
})

/** How a repository's site is made: what a project decides (std 0.40.0). */
export interface SiteWay {
  /** The engine's launcher, from the repository's root, and the words of the commands and options it runs. */
  readonly engine: {
    readonly launcher: string; readonly export: string; readonly deliver: string; readonly ship: string; readonly by: string; readonly for: string
  }
  /** The directory the site is made in, from the repository's root. */
  readonly dir: string
  /** The page of each project's graph: the project's directory, and where it goes in the site (the empty path: its root). */
  readonly graphs: readonly { readonly dir: string; readonly at: string }[]
  /**
   * Each app the site serves: its project's directory, the shipment of that project that gives it to the site (one
   * that follows the shipment that made it public), the file it serves from the project's directory, and where it goes.
   */
  readonly apps: readonly { readonly dir: string; readonly shipment: string; readonly file: string; readonly at: string }[]
}

/**
 * How a site is made
 * The settings of the command make-site: a project answers it with its own decisions.
 */
export const SiteSettings = port<SiteWay>({ owner: "trame", declaredEffects: [] })

/** What a project's onboarding asks of the engine's line (std 0.60.0). */
export interface Onboarding {
  /** The line, after the launcher, that asks the machine whether it runs the project: everyone's first step. */
  readonly machine: readonly string[]
  /** The option that has a shipment say what it would change, and change nothing. */
  readonly dryRun: string
  /** The verdict of an approval of an amendment or a removal, as trame evidence takes it (std 0.61.0). */
  readonly approved: string
  /** The verdict of an adoption of a library's decisions, as trame evidence takes it (std 0.61.0). */
  readonly adopted: string
}

/**
 * How a project onboards
 * What onboard types to ask the machine, and to have a shipment say what it would change (std 0.60.0); the steps are
 * the graph's: each shipment of the onboarding, by the role whose people ship it.
 */
export const OnboardingSettings = port<Onboarding>({ owner: "trame", declaredEffects: [] })

/**
 * Onboard
 * trame onboard --by <handle>, at the repository's root: the machine asked first, whoever onboards; then each shipment
 * of the project's onboarding whose role the person holds, shipped by them in the graph's order, each idempotent (it
 * reads, applies what differs only, and reads back), so that it runs again as often as wanted; it stops at the first
 * that fails. Each other step is shipped as a dry run, which changes nothing: already as the graph decides, or left to
 * the people of its role with the line they type, or left to them unread when the dry run fails. What a person does for
 * another is never one of their steps (std 0.58.0; the steps the graph's shipments since 0.60.0). Then what awaits the
 * person's act (since 0.61.0): each amendment or removal whose approval waits on them (they answer for what it changes,
 * and did not write it), each decision of a library their decision adopts; each asked by its own question, and given as
 * their evidence only on a yes; where nobody can answer, only said.
 */
export const Onboard = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("onboard", {
    help: "The machine asked, every shipment of the onboarding the person's roles ship, idempotent; then what is left to others, checked by a dry run",
    options: [{ name: "by", meaning: "Who onboards: the person whose roles say which steps are theirs", takes: "a handle" }],
  }),
  deps: {
    settings: OnboardingSettings, propagation: PropagationSettings, project: TheProject, programs: ProgramRuns, evidence: ProjectEvidence, questions: Questions,
    say: CommandWords, exit: ExitStatus, detailed: DetailedExitCodes, posix: Posix, texts: Texts, values: ValueTypes,
  },
  body: code.file("./code/commands/onboard.ts"),
})

/** How join writes what a person declares, and proposes it (std 0.66.0). */
export interface Joining {
  /** The command that amends an actor, and its option that says why. */
  readonly amend: string
  readonly why: string
  /** The command that freezes what was declared. */
  readonly publish: string
  /** The command that opens a pull request, and the options it takes here. */
  readonly pullRequest: string
  readonly options: readonly string[]
  /** The branch a person's pull request is opened from, before their handle. */
  readonly branch: string
  /** The command that declares a node (std 0.67.0, trame declare of g188). */
  readonly declare: string
  /**
   * Where a newcomer is declared, when the project declares its people so (std 0.67.0): the library that declares them
   * (none: the project itself), its module, and what their actor serves, by the references there. None: a maintainer
   * declares them first.
   */
  readonly people?: { readonly library?: string; readonly module: string; readonly serves: readonly string[] }
}

/**
 * A handle as a name
 * What a newcomer's actor is declared under (std 0.67.0): the handle's words, letters and digits in Unicode, each
 * starting with a capital, as Trame's nodes are named (ada, Ada; lea-b, LeaB).
 */
export const HandleAsAName = standard({
  owner: "trame",
  serves: [ChosenCommands],
  source: "ECMAScript 2025, § 12.7 Names and Keywords (an identifier's letters and digits, by their Unicode properties) and § 22.2 RegExp (the u flag)",
  url: "https://tc39.es/ecma262/#sec-names-and-keywords",
  constants: {
    apart: { value: "[^\\p{L}\\p{Nd}]+", meaning: "What separates a handle's words: anything but a letter or a digit" },
    flags: { value: "u", meaning: "Read in Unicode" },
  },
})

/**
 * How a project joins its people
 * The settings of trame join: the words of the lines it types to declare, freeze and propose what a person declares.
 */
export const JoinSettings = port<Joining>({ owner: "trame", declaredEffects: [] })

/**
 * Join
 * trame join --by <handle>, at the repository's root (std 0.65.0): what the person lacks where they work, as the add-ons
 * of PersonPreparations the project chooses say it (a key, git signing as them, their commits' address), each act asked
 * by its own question and made only on a yes, the add-ons in their order, each reading what the one before made; then
 * the machine asked for them, as trame doctor --by answers it. Run again, it asks only what still lacks. What the acts
 * declare (std 0.66.0) is amended on their actor in the project that declares it, frozen there, then, asked, committed
 * on a branch of their own and proposed by their pull request.
 */
export const Join = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("join", {
    help: "Prepares what the person who joins lacks where they work, each act asked first; then asks the machine for them",
    options: [{ name: "by", meaning: "Who joins: the person whose actor says what they need", takes: "a handle" }],
  }),
  deps: {
    settings: OnboardingSettings, joining: JoinSettings, propagation: PropagationSettings, project: TheProject, preparations: PersonPreparations,
    programs: ProgramRuns, questions: Questions, commits: Commits, references: ReferenceSyntax, names: HandleAsAName, say: CommandWords, exit: ExitStatus,
    posix: Posix, texts: Texts, counts: Counts, values: ValueTypes,
  },
  body: code.file("./code/commands/join.ts"),
})

/**
 * A person joins act by act
 * Decided by ghalaax on 28 December: trame join prepares what doctor finds lacking, one question per act.
 */
export const JoinedActByAct = adr({
  owner: "trame",
  context: "doctor --by says what a person lacks where they work and the line that corrects it; each line is one more act a newcomer types, in an order only the guide says.",
  consequences: "trame join asks each add-on of PersonPreparations what the person lacks, in the choice's order, each act asked by its own question and made only on a yes, then asks the machine for them as doctor --by does; it changes nothing it was not told to, and run again asks only what still lacks.",
  rejected: {
    "doctor corrects what it finds": "decided by ghalaax on 28 December: doctor asks, join makes",
    "Every act made at once": "decided by ghalaax on 28 December: a question per act, as onboard asks for an approval",
  },
  serves: [ChosenCommands],
  appliedBy: [Join, PersonPreparations],
})

/**
 * The onboarding is the graph's
 * What brings a project and its people onto a platform is a shipment its role ships, marked as a step of the
 * onboarding; onboard reads them (std 0.60.0, decided by ghalaax on 26 December).
 */
export const OnboardingOfTheGraph = adr({
  owner: "trame",
  context: "Until 0.60.0 a project decided its onboarding as a list of lines, each with a role: who ships a shipment was said there, apart from the shipment, and what was left to others was said without being read.",
  consequences: "A shipment says the role whose people ship it (by), which trame ship holds to, and whether it is a step of the onboarding (onboarding); onboard asks the machine first, ships the steps of the person's roles, and ships the others' as a dry run, whose status says whether they wait (DetailedExitCodes). The project answers only the words of its line (OnboardingSettings).",
  rejected: {
    "A list of steps the project decides": "decided by ghalaax on 26 December: two sources of who ships what, and names nothing checks",
    "Every shipment a role ships": "decided by ghalaax on 26 December: an advance or a merge is no step of bringing the project onto a platform",
    "The steps left to others only said": "decided by ghalaax on 26 December: a dry run says whether they still wait",
  },
  serves: [ChosenCommands],
  appliedBy: [Onboard, OnboardingSettings],
})

/**
 * What awaits the owner's act, asked one by one
 * onboard asks each person what awaits their act, approvals and adoptions, by a question each, and gives it as their
 * evidence only on a yes (std 0.61.0, decided by ghalaax on 27 December).
 */
export const ActsAskedOneByOne = adr({
  owner: "trame",
  context: "An owner's acts, approving an amendment or adopting a library's decisions, waited until someone remembered them: written in the code at the owner's word, or typed by hand with trame evidence.",
  consequences: "After the steps, onboard reads the graph's issues that await the person's act (an approval of what they answer for and did not write, an adoption of what their decision adopts) and asks each by its own question (Questions: the terminal on a machine, nobody where there is none); on a yes it gives it as their evidence through the engine (ProjectEvidence), which seals it and refuses what is not theirs to give; on a no it leaves it; where nobody can answer, it only says it.",
  rejected: {
    "Approve everything listed at once (--approve)": "decided by ghalaax on 27 December: each act its own question, nothing given without a yes",
    "Approvals written in the code by onboard": "decided by ghalaax on 27 December: an approval is the owner's evidence, sealed, given by the engine",
    "Only approvals": "decided by ghalaax on 27 December: an adoption awaits its owner's act the same way",
  },
  serves: [ChosenCommands],
  appliedBy: [Onboard, Questions, ProjectEvidence],
})

/**
 * Make the repository's site
 * trame make-site --by <name> [--for <name>]: the site of a repository of Trame projects, made in its directory: the page
 * of each project's graph (trame export), then each app, delivered again from its code as it is and given to the site
 * by its project's shipment for the same person, which proves it is the file the shipment it follows made public; its
 * file copied there. It stops at the first step that fails. A shipment that publishes the site runs it to produce it
 * (since g150, trame ship gives it who ships).
 */
export const MakeSite = entryPoint({
  owner: "trame",
  in: LibraryCommands, for: TheOperators,
  serves: [ChosenCommands],
  trigger: command("make-site", {
    help: "The repository's site: each project's graph, each app as its project ships it to the site",
    options: [
      { name: "by", meaning: "Who makes it: the person each app's shipment is attributed to", takes: "a handle" },
      { name: "for", meaning: "For whom, when an agent makes it under a delegation", takes: "a handle" },
    ],
  }),
  deps: {
    settings: SiteSettings, files: Files, programs: ProgramRuns, pages: GitHubPagesSite, say: CommandWords, exit: ExitStatus, posix: Posix, texts: Texts,
    values: ValueTypes, counts: Counts,
  },
  body: code.file("./code/commands/make-site.ts"),
})

/**
 * A library offers commands, a project chooses them
 * The commands any project of a repository needs (open a pull request, carry a version across) are written once, in
 * the library; a project runs one when a technical choice of its own chooses it, with its decisions as settings.
 */
export const CommandsOfALibrary = adr({
  owner: "trame",
  context: "Opening a pull request, carrying a version across the projects, were done by hand or by a script of whoever worked: nothing in the graph said how, nor checked it.",
  consequences: "The library's component LibraryCommands holds the commands; a project chooses those it runs by a binding that follows Command, with a function of its own for each port of settings (its repository, its way of merging, its projects); trame <name> runs them as the project's own commands. A command reads no value of a project but through its settings.",
  rejected: {
    "A command written by each project": "the same pull request opened six ways, none of them checked",
    "Settings named by the binding": "a new concept in two kinds, and nothing checks that the decision has the type the command reads",
  },
  serves: [ChosenCommands],
  appliedBy: [LibraryCommands, OpenPullRequest, MergePullRequest, Propagate, Command],
})
