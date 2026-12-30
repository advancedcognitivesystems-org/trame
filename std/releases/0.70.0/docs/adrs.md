# Architecture decisions

*The choices that shape the product without being values, in force on 30 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **26 architecture decisions, 23 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Each caller is kept to their own records](access.md#KeptToTheirOwn) | **held** | [The caller kept in memory](access.md#CallerInMemory), [The caller of the request](access.md#CallerOfTheRequest), [Who calls](access.md#TheCaller) |
| [A person joins act by act](commands.md#JoinedActByAct) | **held** | [Join](commands.md#Join), [What prepares a person's workspace](tooling.md#PersonPreparations) |
| [The onboarding is the graph's](commands.md#OnboardingOfTheGraph) | **held** | [Onboard](commands.md#Onboard), [How a project onboards](commands.md#OnboardingSettings) |
| [What awaits the owner's act, asked one by one](commands.md#ActsAskedOneByOne) | **held** | [Onboard](commands.md#Onboard), [The project's evidence](engine.md#ProjectEvidence), [Questions asked](tooling.md#Questions) |
| [A library offers commands, a project chooses them](commands.md#CommandsOfALibrary) | **held** | [The library's commands](commands.md#LibraryCommands), [Merge a pull request](commands.md#MergePullRequest), [Open a pull request](commands.md#OpenPullRequest), [Propagate](commands.md#Propagate), [Command](patterns.md#Command) |
| [The engine is a provider](engine.md#EngineAsAProvider) | **held** | [Evidence kept in memory](engine.md#EvidenceInMemory), [Recorded by the engine](engine.md#EvidenceInTheEngine), [The evidence a scenario keeps](engine.md#EvidenceKept), [Reading a language](engine.md#LanguageReading), [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere), [The project's evidence](engine.md#ProjectEvidence), [The project the engine prepared](engine.md#ProjectInTheEngine), [The project of a scenario](engine.md#ProjectOfTheScenario), [Read by the engine](engine.md#ReadByTheEngine), [The project at hand](engine.md#TheProject) |
| [A component in a browser starts with its page](platform.md#StartsWithThePage) | unknown | [The browser loads the page](platform.md#BrowserLoading), [Loading of a page](platform.md#PageLoading) |
| [The device's services, as ports](platform.md#DeviceAsPorts) | **held** | [Animation frames](platform.md#AnimationFrames), [The screen kept awake, in memory](platform.md#AwakeInMemory), [The browser's frames](platform.md#BrowserFrames), [The browser's languages](platform.md#BrowserLanguages), [The browser keeps the preferences](platform.md#BrowserPreferences), [The browser's voice](platform.md#BrowserSpeech), [The browser keeps the screen awake](platform.md#BrowserWakeLock), [Languages of the device](platform.md#DeviceLanguages), [Frames turned by hand](platform.md#FramesByHand), [Preferences kept in memory](platform.md#MemoryPreferences), [Preferences](platform.md#PreferencesStore), [Screen kept awake](platform.md#ScreenAwake), [Whether the screen is kept awake](platform.md#ScreenKeptAwake), [What was said](platform.md#SpeechHeard), [Speech](platform.md#SpeechVoice), [Time turned by hand](platform.md#TimeTurned), [A voice that writes down](platform.md#WrittenSpeech) |
| [How a pull request merges is a strategy](repository.md#MergingAsStrategies) | **held** | [Merged by a person](repository.md#MergedByAPerson), [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided), [Merged when it holds](repository.md#MergedWhenItHolds), [How a pull request is merged](repository.md#Merging) |
| [A repository is set by its project's graph](repository.md#RepositoryThroughItsApi) | **held** | [An environment compared with its settings](repository.md#EnvironmentCompared), [The parts of an environment](repository.md#EnvironmentParts), [Where an identity is kept](repository.md#IdentityPlaces), [How GitHub merges a pull request](repository.md#MergeMethods), [A repository on GitHub](repository.md#RepositoryApi), [A repository compared with its settings](repository.md#RepositoryCompared), [A repository kept in memory](repository.md#RepositoryInMemory), [The repositories a scenario keeps](repository.md#RepositoryKept), [The parts of a repository's settings](repository.md#RepositoryParts) |
| [What a run kept comes back by a pull request](repository.md#RunsBroughtBack) | **held** | [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts), [The runs of a repository](repository.md#Runs), [Runs kept in memory](repository.md#RunsInMemory), [The runs a scenario keeps](repository.md#RunsKept) |
| [A page carries its day; its history is where the repository keeps it](repository.md#HistoryWhereTheRepositoryKeepsIt) | **held** | [A place of earlier versions, decided](tooling.md#EarlierPlace), [Where the earlier versions are read](tooling.md#EarlierVersions), [Earlier versions where the project decides](tooling.md#EarlierVersionsDecided) |
| [A token typed where it lives](repository.md#TokenTypedWhereItLives) | **held** | [The files tokens live in, on the machine](repository.md#TokenFileOnTheMachine), [A token's file, prepared](repository.md#TokenFilePrepared) |
| [A token its place renews](repository.md#RenewedWhereItLives) | **held** | [A person's access judged](repository.md#AccessJudged), [A token a file holds](repository.md#TokenInAFile) |
| [A person's tokens, declared and checked](repository.md#TokensDeclaredAndChecked) | **held** | [A person's access judged](repository.md#AccessJudged), [The rights a project's roles give](repository.md#MembersDecided), [A token a file holds](repository.md#TokenInAFile), [Where a token lives](repository.md#TokenPlaces), [What a person needs on the machine](tooling.md#PersonNeeds) |
| [Git's settings, read where the person works](repository.md#GitReadWhereThePersonWorks) | **held** | [Git's configuration of the workspace](repository.md#GitConfigOfTheWorkspace), [Git's configuration written in the repository](repository.md#GitConfigWrittenLocally), [Git's settings where the person works](repository.md#GitSettings), [Git's settings in memory](repository.md#GitSettingsInMemory), [Git's settings, given where the person works](repository.md#GitSettingsWritten) |
| [What a person declares, committed](repository.md#CommittedOnTheirBranch) | **held** | [The commits](repository.md#Commits), [Commits kept in memory](repository.md#CommitsInMemory), [Commits by git's command line](repository.md#GitCliCommits) |
| [A command that keeps running asks the machine through ports](running.md#RunningThroughPorts) | **held** | [A clock stopped](running.md#ClockStopped), [Serving HTTP](running.md#HttpServing), [Lines kept](running.md#LinesInMemory), [Printing as it goes](running.md#LinesPrinted), [The machine's clock](running.md#MachineClock), [The machine's timers](running.md#MachineTimers), [A server of Node.js](running.md#NodeHttpServing), [A server in memory](running.md#ServerInMemory), [The standard output](running.md#StandardOutput), [The clock](running.md#TheClock), [Timers](running.md#Waiting) |
| [Members kept in memory, in the scenarios](scenarios.md#MembersPlayedInMemory) | **held** | [The members of the scenarios](scenarios.md#MembersOfTheScenarios) |
| [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | **held** | [The project of the onboarding's scenario, compiled by the engine that plays it](scenarios.md#CompiledByTheEngine), [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios), [The scenarios' history](scenarios.md#HistoryOfTheScenarios), [In memory](scenarios.md#InMemory), [What join prepares, in the scenarios](scenarios.md#PreparedInTheScenarios), [Read by the engine that builds](scenarios.md#ReadInTheEngine), [The scenarios' settings](scenarios.md#ScenarioSettings), [Waiting on the machine](scenarios.md#WaitingAsAPersonWould) |
| [Every way of merging is played](scenarios.md#EachWayOfMergingPlayed) | **held** | [Each way of merging where it is played](scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](scenarios.md#WhenItHoldsPlayed) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [GitHub taken from its library](taken.md#GitHubTakenFromItsLibrary) | unknown | [What libs/github offers, taken: GitHubFromAMachine](taken.md#GitHubTaken) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |
| [The library judges its own build](taken.md#JudgedWhereItIsMade) | **held** | [Judged as the language says](taken.md#LanguageJudgment) |
| [The SDLC's tooling is realized once](tooling.md#ToolingAsPorts) | **held** | [A browser kept in memory](tooling.md#BrowserInMemory), [Browser script](tooling.md#BrowserScripted), [Commands run in the engine](tooling.md#CommandsInTheEngine), [Project files](tooling.md#Files), [Files kept in memory](tooling.md#FilesInMemory), [Files written](tooling.md#FilesKept), [Headless browser](tooling.md#HeadlessBrowser), [The machine's files](tooling.md#MachineFiles), [What the machine must also have](tooling.md#MachineNeeds), [Node's command line](tooling.md#NodeProgramCommands), [Where a package comes from](tooling.md#PackageSources), [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser), [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled), [Commands of a program](tooling.md#ProgramCommands), [What repairs a project](tooling.md#ProjectRepairs) |

## Standard library · Access

<a id="KeptToTheirOwn"></a>

### Each caller is kept to their own records

`KeptToTheirOwn` · `src/access.ts:127` · status: **held** · published

The body of an entry point whose audience carries an identity runs within its caller's scope, which what keeps records reads: a caller reaches only their own, unless their audience reaches every owner's (C7).

Context: An entity says whose its records are (ownedBy), and an entry point's audience says who calls it; nothing kept a caller from another's records once in the body.

Consequences: The admission runs the body within the caller's scope; what keeps records (libs/data) reads it, and answers, writes and changes only the caller's records, as PostgreSQL's row-level security does; outside any scope (a deployment, a command of the operators), every record.

| Rejected | Why |
|---|---|
| The body checks the owner | a body that forgets shows another's records |
| The scope as a parameter of every port | each port would carry what only the store reads, and a body could pass another's |

- Decided by: trame
- Serves: [Who calls, named once](product.md#CallersNamed)
- Applied by: [Who calls](access.md#TheCaller), [The caller of the request](access.md#CallerOfTheRequest), [The caller kept in memory](access.md#CallerInMemory)

## Standard library · Commands

<a id="JoinedActByAct"></a>

### A person joins act by act

`JoinedActByAct` · `src/commands.ts:419` · status: **held** · published

Decided by ghalaax on 28 December: trame join prepares what doctor finds lacking, one question per act.

Context: doctor --by says what a person lacks where they work and the line that corrects it; each line is one more act a newcomer types, in an order only the guide says.

Consequences: trame join asks each add-on of PersonPreparations what the person lacks, in the choice's order, each act asked by its own question and made only on a yes, then asks the machine for them as doctor --by does; it changes nothing it was not told to, and run again asks only what still lacks.

| Rejected | Why |
|---|---|
| doctor corrects what it finds | decided by ghalaax on 28 December: doctor asks, join makes |
| Every act made at once | decided by ghalaax on 28 December: a question per act, as onboard asks for an approval |

- Decided by: trame
- Serves: [Commands chosen, not written again](product.md#ChosenCommands)
- Applied by: [Join](commands.md#Join), [What prepares a person's workspace](tooling.md#PersonPreparations)

<a id="OnboardingOfTheGraph"></a>

### The onboarding is the graph's

`OnboardingOfTheGraph` · `src/commands.ts:436` · status: **held** · published

What brings a project and its people onto a platform is a shipment its role ships, marked as a step of the onboarding; onboard reads them (std 0.60.0, decided by ghalaax on 26 December).

Context: Until 0.60.0 a project decided its onboarding as a list of lines, each with a role: who ships a shipment was said there, apart from the shipment, and what was left to others was said without being read.

Consequences: A shipment says the role whose people ship it (by), which trame ship holds to, and whether it is a step of the onboarding (onboarding); onboard asks the machine first, ships the steps of the person's roles, and ships the others' as a dry run, whose status says whether they wait (DetailedExitCodes). The project answers only the words of its line (OnboardingSettings).

| Rejected | Why |
|---|---|
| A list of steps the project decides | decided by ghalaax on 26 December: two sources of who ships what, and names nothing checks |
| Every shipment a role ships | decided by ghalaax on 26 December: an advance or a merge is no step of bringing the project onto a platform |
| The steps left to others only said | decided by ghalaax on 26 December: a dry run says whether they still wait |

- Decided by: trame
- Serves: [Commands chosen, not written again](product.md#ChosenCommands)
- Applied by: [Onboard](commands.md#Onboard), [How a project onboards](commands.md#OnboardingSettings)

<a id="ActsAskedOneByOne"></a>

### What awaits the owner's act, asked one by one

`ActsAskedOneByOne` · `src/commands.ts:454` · status: **held** · published

onboard asks each person what awaits their act, approvals and adoptions, by a question each, and gives it as their evidence only on a yes (std 0.61.0, decided by ghalaax on 27 December).

Context: An owner's acts, approving an amendment or adopting a library's decisions, waited until someone remembered them: written in the code at the owner's word, or typed by hand with trame evidence.

Consequences: After the steps, onboard reads the graph's issues that await the person's act (an approval of what they answer for and did not write, an adoption of what their decision adopts) and asks each by its own question (Questions: the terminal on a machine, nobody where there is none); on a yes it gives it as their evidence through the engine (ProjectEvidence), which seals it and refuses what is not theirs to give; on a no it leaves it; where nobody can answer, it only says it.

| Rejected | Why |
|---|---|
| Approve everything listed at once (--approve) | decided by ghalaax on 27 December: each act its own question, nothing given without a yes |
| Approvals written in the code by onboard | decided by ghalaax on 27 December: an approval is the owner's evidence, sealed, given by the engine |
| Only approvals | decided by ghalaax on 27 December: an adoption awaits its owner's act the same way |

- Decided by: trame
- Serves: [Commands chosen, not written again](product.md#ChosenCommands)
- Applied by: [Onboard](commands.md#Onboard), [Questions asked](tooling.md#Questions), [The project's evidence](engine.md#ProjectEvidence)

<a id="CommandsOfALibrary"></a>

### A library offers commands, a project chooses them

`CommandsOfALibrary` · `src/commands.ts:498` · status: **held** · published

The commands any project of a repository needs (open a pull request, carry a version across) are written once, in the library; a project runs one when a technical choice of its own chooses it, with its decisions as settings.

Context: Opening a pull request, carrying a version across the projects, were done by hand or by a script of whoever worked: nothing in the graph said how, nor checked it.

Consequences: The library's component LibraryCommands holds the commands; a project chooses those it runs by a binding that follows Command, with a function of its own for each port of settings (its repository, its way of merging, its projects); trame <name> runs them as the project's own commands. A command reads no value of a project but through its settings.

| Rejected | Why |
|---|---|
| A command written by each project | the same pull request opened six ways, none of them checked |
| Settings named by the binding | a new concept in two kinds, and nothing checks that the decision has the type the command reads |

- Decided by: trame
- Serves: [Commands chosen, not written again](product.md#ChosenCommands)
- Applied by: [The library's commands](commands.md#LibraryCommands), [Open a pull request](commands.md#OpenPullRequest), [Merge a pull request](commands.md#MergePullRequest), [Propagate](commands.md#Propagate), [Command](patterns.md#Command)

## Standard library · The engine

<a id="EngineAsAProvider"></a>

### The engine is a provider

`EngineAsAProvider` · `src/engine.ts:210` · status: **held** · published

What a command needs of the engine (the project compiled at a date, with what a view receives; a language read; later the evidence, the assembly, the publication, the engine's identity) is a port of the library, realized by an adapter that reads the API the language defines; a command, or a language, of a library or a project reaches the engine only through them.

Context: The engine's commands reached its modules directly; a command of a library or a project could not, and a command moved out of the engine would have lost what it computed with.

Consequences: Every command reaches the engine the same way, through ports versioned with the library; the API they read is the language's, given by the engine, and it grows with a generation when a command needs more. A library's scenario compiles a project of its own through the engine that plays it.

| Rejected | Why |
|---|---|
| A library of contracts | a third place for types the language already defines (what a view receives) and the ports std already holds |
| The engine's modules, given as they are | what a command reads would change with each generation, unseen by the types |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The project at hand](engine.md#TheProject), [The project of a scenario](engine.md#ProjectOfTheScenario), [The project the engine prepared](engine.md#ProjectInTheEngine), [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere), [The project's evidence](engine.md#ProjectEvidence), [Recorded by the engine](engine.md#EvidenceInTheEngine), [The evidence a scenario keeps](engine.md#EvidenceKept), [Evidence kept in memory](engine.md#EvidenceInMemory), [Reading a language](engine.md#LanguageReading), [Read by the engine](engine.md#ReadByTheEngine)
- Adopted by: [A command is played on a real graph](../.trame/commands/docs/scenarios.md#PlayedOnARealGraph), [The scenarios render as a project does](../.trame/documents/docs/scenarios.md#HowTheScenariosRender)

## Standard library · Platform

<a id="StartsWithThePage"></a>

### A component in a browser starts with its page

`StartsWithThePage` · `src/platform.ts:38` · published

A component that runs in a browser is exposed by the loading of its page: its entry points triggered by the loading run once the document is parsed, and the browser's realization is the one a product binds there.

Context: A page and the program it carries are opened together; the program must not reach for elements the browser has not parsed yet, and two products would write the same wait.

Consequences: The exposure of a browser's component is the port PageLoading; BrowserLoading runs the entry points triggered by the loading once the document is parsed (DOMContentLoaded, or at once when it already is).

| Rejected | Why |
|---|---|
| A script placed at the end of the body | the order of a document would decide when the program starts, and nothing would say it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Loading of a page](platform.md#PageLoading), [The browser loads the page](platform.md#BrowserLoading)

<a id="DeviceAsPorts"></a>

### The device's services, as ports

`DeviceAsPorts` · `src/platform.ts:283` · status: **held** · published

What a product needs of the device (its preferences, its languages, a voice, the screen awake, the frames of its screen) are ports, with the browser's realizations and, for scenarios, realizations that keep everything in memory.

Context: An app that runs in a browser, then on phones, reaches the same services through different platforms; and a scenario must run without any of them.

Consequences: Each service is a port with its effects; the browser's realizations are written here once, the phones' will be too; a product binds them by environment. A browser that refuses a service (no storage, no voice, no wake lock) leaves the product working without it.

| Rejected | Why |
|---|---|
| Each product calling the browser itself | every product would write the same guards, and none could run in a scenario |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Preferences](platform.md#PreferencesStore), [The browser keeps the preferences](platform.md#BrowserPreferences), [Preferences kept in memory](platform.md#MemoryPreferences), [Languages of the device](platform.md#DeviceLanguages), [The browser's languages](platform.md#BrowserLanguages), [Speech](platform.md#SpeechVoice), [The browser's voice](platform.md#BrowserSpeech), [A voice that writes down](platform.md#WrittenSpeech), [What was said](platform.md#SpeechHeard), [Screen kept awake](platform.md#ScreenAwake), [The browser keeps the screen awake](platform.md#BrowserWakeLock), [The screen kept awake, in memory](platform.md#AwakeInMemory), [Whether the screen is kept awake](platform.md#ScreenKeptAwake), [Animation frames](platform.md#AnimationFrames), [The browser's frames](platform.md#BrowserFrames), [Frames turned by hand](platform.md#FramesByHand), [Time turned by hand](platform.md#TimeTurned)

## Standard library · Repositories on GitHub

<a id="MergingAsStrategies"></a>

### How a pull request merges is a strategy

`MergingAsStrategies` · `src/repository.ts:92` · status: **held** · published

Three ways of merging, each a strategy of one port, which a project chooses where its commands and its workflows are written: the command that opens a pull request and the writer of its workflow ask the way, never a word for it.

Context: A project's way of merging was a word of a decision (ci's MergeWays) that std's command pull-request and ci's writer of workflows each compared to decide what to do: a strategy hidden in two bodies.

Consequences: The port Merging answers whether a person merges a pull request, given the locks it changes, and which of the lines a workflow offers keep GitHub from merging it; a project chooses MergedByAPerson, MergedWhenItHolds or MergedUnlessDecided by a binding. A new way is one more strategy.

| Rejected | Why |
|---|---|
| The word kept in the settings, the bodies comparing it | the primary rule: a way of doing chosen by a word is a strategy hidden in each body that reads it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [How a pull request is merged](repository.md#Merging), [Merged by a person](repository.md#MergedByAPerson), [Merged when it holds](repository.md#MergedWhenItHolds), [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided)

<a id="RepositoryThroughItsApi"></a>

### A repository is set by its project's graph

`RepositoryThroughItsApi` · `src/repository.ts:767` · status: **held** · published

The settings of a repository are a decision of the project's graph, applied through a port of the library and read back: realized once for a machine (GitHub's command line) and once in memory. So are its deployment environments (std 0.38.0): who approves a job that deploys there, and from which branch.

Context: A repository's settings decide what reaches its main branch: set by hand in GitHub's pages, nothing says why, and nothing tells when they drift from what the project decided.

Consequences: A project decides its settings (RepositorySettings) and applies them by a program of its SDLC that a shipment deploys, which reads them back and compares them (RepositoryCompared); its scenarios play that program with the repository kept in memory, and a check reads the repository as it is.

| Rejected | Why |
|---|---|
| A script the graph writes, which an administrator runs | nothing reads the repository back, and nothing records who set it |
| A writer in ci | a program that calls GitHub is code a project runs and verifies, not a file a place runs |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [How GitHub merges a pull request](repository.md#MergeMethods), [The parts of a repository's settings](repository.md#RepositoryParts), [A repository compared with its settings](repository.md#RepositoryCompared), [The parts of an environment](repository.md#EnvironmentParts), [An environment compared with its settings](repository.md#EnvironmentCompared), [Where an identity is kept](repository.md#IdentityPlaces), [A repository on GitHub](repository.md#RepositoryApi), [The repositories a scenario keeps](repository.md#RepositoryKept), [A repository kept in memory](repository.md#RepositoryInMemory)

<a id="RunsBroughtBack"></a>

### What a run kept comes back by a pull request

`RunsBroughtBack` · `src/repository.ts:922` · status: **held** · published

The evidence a stage records on GitHub is kept there by its workflow and attested by GitHub; a command brings it back into the project, refused while a file is not attested for the repository, and the project's evidence reaches main by a pull request, as any change (D2).

Context: A stage shipped on GitHub records its evidence on a runner GitHub throws away: the graph never saw what shipped there, and a pull request a workflow opens starts no check.

Consequences: The workflow keeps the evidence as an artefact and has GitHub attest it; trame bring-back <run> verifies each file and hands it to the engine, which adds what the project does not hold, sealed as it was; a person opens the pull request.

| Rejected | Why |
|---|---|
| A branch only the runner writes | the engine would read evidence from two places, and nothing would review what it adds |
| A pull request the runner opens | a pull request a workflow's token opens starts no other workflow: its checks never run, unless a GitHub App's secret makes it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts), [The runs of a repository](repository.md#Runs), [The runs a scenario keeps](repository.md#RunsKept), [Runs kept in memory](repository.md#RunsInMemory)

<a id="HistoryWhereTheRepositoryKeepsIt"></a>

### A page carries its day; its history is where the repository keeps it

`HistoryWhereTheRepositoryKeepsIt` · `src/repository.ts:942` · status: **held** · published

An exported page carries the day it was exported; its earlier days and versions are read where the project's repository keeps them, which the page links to (std 0.46.0).

Context: An exported page carried each date its graph changes at and the last days something was given, each compiled and packed: Trame's reached 20 MB, more than a hosted page holds. A repository already keeps each of those days whole: a commit keeps the documents and the graph as they were.

Consequences: Each add-on of EarlierVersions a project chooses gives a place the page links to. On GitHub, HistoryOnGitHub gives the commits of the project's branch that changed its documents, from where the project says it is (PlaceOnGitHubSettings). Another forge is one more add-on.

| Rejected | Why |
|---|---|
| Every date packed in the page | the page grows with the history, and compiles the graph again at each date it carries |
| Each day's documents published beside the page | a second store of what the repository already keeps |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Where the earlier versions are read](tooling.md#EarlierVersions), [Earlier versions where the project decides](tooling.md#EarlierVersionsDecided), [A place of earlier versions, decided](tooling.md#EarlierPlace)
- Adopted by: [An exported page carries its day](../.trame/commands/docs/commands.md#ExportedForItsDay)

<a id="TokenTypedWhereItLives"></a>

### A token typed where it lives

`TokenTypedWhereItLives` · `src/repository.ts:1155` · status: **held** · published

Decided by ghalaax on 29 December, for a person who changes machine: the token their actor declares in a file is asked at the terminal, unseen, and written where it lives, for them alone.

Context: On a new machine the file a person's token lives in is not there: doctor says so, and the person had to make it, with the right mode, at the path their actor declares.

Consequences: TokenFilePrepared, an add-on of trame join, asks the token by Questions.secret, typed unseen at the terminal, and writes it by TokenFiles (TokenFileOnTheMachine: mode 600, its directories 700); the token is never shown, kept in a record nor passed on a line.

| Rejected | Why |
|---|---|
| join says only where to put it | decided by ghalaax on 29 December: one command makes a new machine ready |
| The token given on the command line | a shell's history would keep it |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [A token's file, prepared](repository.md#TokenFilePrepared), [The files tokens live in, on the machine](repository.md#TokenFileOnTheMachine)

<a id="RenewedWhereItLives"></a>

### A token its place renews

`RenewedWhereItLives` · `src/repository.ts:1235` · status: **held** · published

Decided by ghalaax on 30 December: the place a token lives in says whether it renews it itself; the end the platform gives a token so renewed is the moment's token's, which nobody declares.

Context: gh's login now holds a token that expires within hours and that gh refreshes itself: doctor --by read its end as one the person did not declare, and refused a login that works.

Consequences: Each add-on of TokenPlaces says whether it renews what it holds (renews: TokenInAFile does not, gh's login does); AccessJudged leaves the end found aside for a renewed token, checking only whose it is and its right, and refuses an end declared for one.

| Rejected | Why |
|---|---|
| The end of gh's token declared each day | a declaration that is false eight hours later |
| A classic token without end given to gh | the person's choice, which doctor should not force on them |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [A person's access judged](repository.md#AccessJudged), [A token a file holds](repository.md#TokenInAFile)

<a id="TokensDeclaredAndChecked"></a>

### A person's tokens, declared and checked

`TokensDeclaredAndChecked` · `src/repository.ts:1251` · status: **held** · published

Where a person's tokens live, and what each may do, are checked where the person works, before anything needs them.

Context: A token lived where its person put it, unsaid: Claude's on GitHub in a file of rtx2, ghalaax's in gh's login; nothing said whose it was, what it could do, when it ended, until a command failed for want of it.

Consequences: An actor declares each token, by platform, where it lives and its end (g185), never the token; trame doctor --by asks the add-ons of PersonNeeds, which read it where it lives (TokenPlaces), ask its platform whose it is, what it holds on the place a project's roles give rights on (MembersDecided) and when it ends, and judge it (AccessJudged): said a month before its end (TokenEndNear).

| Rejected | Why |
|---|---|
| The token in the graph | a secret, which a repository shows to whoever reads it |
| Checked when a command needs it | a person learns their token fails in the middle of what it does, on a shipment or a merge |
| A step of trame onboard only | decided by ghalaax on 27 December: trame doctor --by, which onboard runs first |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [A token a file holds](repository.md#TokenInAFile), [A person's access judged](repository.md#AccessJudged), [Where a token lives](repository.md#TokenPlaces), [The rights a project's roles give](repository.md#MembersDecided), [What a person needs on the machine](tooling.md#PersonNeeds)

<a id="GitReadWhereThePersonWorks"></a>

### Git's settings, read where the person works

`GitReadWhereThePersonWorks` · `src/repository.ts:1364` · status: **held** · published

What signs a person's commits, and with which address, is git's configuration where they work.

Context: Whether a person's commits are signed, by which key and with which address, git's configuration says where they work: the repository's own, over the person's (on rtx2, ghalaax's global configuration and claude's in the repository).

Consequences: GitSettings reads one variable as git reads it there: GitConfigOfTheWorkspace by git config --get where a command runs, GitSettingsInMemory in a scenario; what checks a person's workspace reads it, never a file of git's.

| Rejected | Why |
|---|---|
| git's files read by hand | git's order of its files (the repository's, the person's, the system's, an include) is git's to say |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Git's configuration of the workspace](repository.md#GitConfigOfTheWorkspace), [Git's settings in memory](repository.md#GitSettingsInMemory), [Git's settings where the person works](repository.md#GitSettings), [Git's configuration written in the repository](repository.md#GitConfigWrittenLocally), [Git's settings, given where the person works](repository.md#GitSettingsWritten)

<a id="CommittedOnTheirBranch"></a>

### What a person declares, committed

`CommittedOnTheirBranch` · `src/repository.ts:1452` · status: **held** · published

A person's declarations are committed on a branch of their own, signed as git signs them there, and proposed by a pull request (std 0.66.0).

Context: What trame join declares changes the sources of the project that declares the person, which reach main only by a pull request.

Consequences: Commits makes the person's branch and commits every change on it (GitCliCommits by git's command line, CommitsInMemory in a scenario); the commit is signed as git's configuration signs it there, which join set.

| Rejected | Why |
|---|---|
| Commits made on main | main is reached by pull requests only |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Commits by git's command line](repository.md#GitCliCommits), [Commits kept in memory](repository.md#CommitsInMemory), [The commits](repository.md#Commits)

## Standard library · Running

<a id="RunningThroughPorts"></a>

### A command that keeps running asks the machine through ports

`RunningThroughPorts` · `src/running.ts:186` · status: **held** · published

trame dev serves a page, waits before it compiles again, says when it compiled: what it asks of the machine is a port of the library, which a project realizes where its commands run.

Context: trame dev leaves the engine for a library of commands: the server, the timers, the clock and the terminal it used were the engine's own ports, which no library reaches.

Consequences: A library's command that keeps running is played in memory like any other: its server asked as a browser would, its clock stopped, its lines kept; on a machine, Node.js answers.

| Rejected | Why |
|---|---|
| The engine's API serving the page | the engine would serve HTTP for a command, a platform it has no reason to give |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The clock](running.md#TheClock), [Timers](running.md#Waiting), [Serving HTTP](running.md#HttpServing), [Printing as it goes](running.md#LinesPrinted), [The machine's clock](running.md#MachineClock), [The machine's timers](running.md#MachineTimers), [A server of Node.js](running.md#NodeHttpServing), [The standard output](running.md#StandardOutput), [A clock stopped](running.md#ClockStopped), [A server in memory](running.md#ServerInMemory), [Lines kept](running.md#LinesInMemory)

## Standard library · Scenarios

<a id="MembersPlayedInMemory"></a>

### Members kept in memory, in the scenarios

`MembersPlayedInMemory` · `src/scenarios.ts:1172` · status: **held** · published

The library's scenarios play the members of a platform kept in memory, an add-on of PlatformMembers (std 0.57.0).

Context: Who holds which right on GitHub changes only with an administrator's token, and the library offers no realization of a platform's members: the providers' libraries do.

Consequences: The library's scenarios choose MembersInMemory as the add-on of PlatformMembers in Test, and prove MembersCompared and it on the data they decide.

| Rejected | Why |
|---|---|
| A platform's members in the scenarios | each build would need an administrator's token, and would change who may act |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [The members of the scenarios](scenarios.md#MembersOfTheScenarios)

<a id="HowTheScenariosRun"></a>

### How the library's scenarios run

`HowTheScenariosRun` · `src/scenarios.ts:1380` · status: **held** · published

Every port the library's code touches is played in memory, by the realizations the library offers for that (they keep their port's promise, as a project's scenarios need); a command's settings are the scenario's own; the library judges as the language says (a way the judgment library offers, since 1 December); its languages are read by the engine that builds it, whose grammars no library carries.

Context: The library offers realizations in memory to every project's scenarios: its own scenarios prove that they keep their ports' promises, before any project relies on them.

Consequences: A project that judges harder chooses EveryWarning or one of its own (C4); the library leaves its warnings as points to watch. Reading HTML and CSS needs an engine: the library's build has one.

| Rejected | Why |
|---|---|
| Scenarios on the machine | they would touch the disk, a browser and GitHub at each build of the library |
| Strict judgment for the library itself | a library's warnings are often what its projects decide (a port nobody realizes here) |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [In memory](scenarios.md#InMemory), [Waiting on the machine](scenarios.md#WaitingAsAPersonWould), [The scenarios' settings](scenarios.md#ScenarioSettings), [Read by the engine that builds](scenarios.md#ReadInTheEngine), [The formats of the scenarios](scenarios.md#FormatsOfTheScenarios), [The scenarios' history](scenarios.md#HistoryOfTheScenarios), [The project of the onboarding's scenario, compiled by the engine that plays it](scenarios.md#CompiledByTheEngine), [What join prepares, in the scenarios](scenarios.md#PreparedInTheScenarios)

<a id="EachWayOfMergingPlayed"></a>

### Every way of merging is played

`EachWayOfMergingPlayed` · `src/scenarios.ts:1490` · status: **held** · published

One environment chooses one way: the others are played in environments of the library's own.

Context: One environment chooses one realization of a port: three ways of merging cannot all be chosen where the other scenarios run.

Consequences: An environment of the library's own for the ways by a person and once it holds, with the binding that chooses each and its scenario; the way unless people decided is chosen where the others run.

| Rejected | Why |
|---|---|
| The ways wired directly by the scenarios | a project that chooses one by a binding would find it reached directly, not through its port |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Each way of merging where it is played](scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](scenarios.md#WhenItHoldsPlayed)

## Standard library · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:136` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Standard library · What it takes

<a id="GitHubTakenFromItsLibrary"></a>

### GitHub taken from its library

`GitHubTakenFromItsLibrary` · `src/taken.ts:74` · published

The project's workflows run on GitHub: the runs npm-trust reads are GitHub's, as libs/github composes them.

Context: libs/npm's command reads the runs of the project's workflows through std's port Runs, and chooses no provider (libs/npm 0.7.0).

Consequences: The project takes libs/github's GitHubFromAMachine where its commands run, and adopts its decision.

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [What libs/github offers, taken: GitHubFromAMachine](taken.md#GitHubTaken)
- Adopts: [GitHub, taken whole](../.trame/github/docs/repository.md#GitHubTakenWhole)

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:99` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole, under Trame's names](../.trame/npm/docs/publication.md#PublishedUnderTrameNames)

<a id="JudgedWhereItIsMade"></a>

### The library judges its own build

`JudgedWhereItIsMade` · `src/taken.ts:126` · status: **held** · published

How the library judges itself is part of how it makes its versions, which a version leaves out: its content imports no library (Trame in public, std 0.51.0).

Context: A library's warnings are often what its projects decide (a port nobody realizes here); how the library judges its own build concerns that build, never a project that imports a version of it.

Consequences: The library chooses judgment's way AsTheLanguageSays where its build evaluates, beside what else makes its versions; a project that imports it judges as it chooses.

| Rejected | Why |
|---|---|
| The choice among the scenarios | the scenarios go with each version, and would import the judgment library into std's content |
| Strict judgment for the library itself | a library's warnings are often what its projects decide |

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Judged as the language says](taken.md#LanguageJudgment)

## Standard library · Tooling

<a id="ToolingAsPorts"></a>

### The SDLC's tooling is realized once

`ToolingAsPorts` · `src/tooling.ts:833` · status: **held** · published

The files of a project and a headless browser are ports of the library, each realized for a machine and in memory: every project's checks and deployments use them, and play them in scenarios, rather than calling the machine itself.

Context: The code that builds, checks and deploys a product is code like the product's: written once, tested before it runs.

Consequences: A check opens the delivered page through HeadlessBrowser, a deployment copies through Files, a project reaches the packages it uses through PackageSources wherever they come from; scenarios play them with the realizations kept in memory.

- Decided by: trame
- Serves: [Ports of the platform, realized once](product.md#RealizedOnce)
- Applied by: [Commands of a program](tooling.md#ProgramCommands), [Node's command line](tooling.md#NodeProgramCommands), [Commands run in the engine](tooling.md#CommandsInTheEngine), [What the machine must also have](tooling.md#MachineNeeds), [Playwright's browser, installed](tooling.md#PlaywrightBrowserInstalled), [What repairs a project](tooling.md#ProjectRepairs), [Project files](tooling.md#Files), [Files written](tooling.md#FilesKept), [The machine's files](tooling.md#MachineFiles), [Files kept in memory](tooling.md#FilesInMemory), [Headless browser](tooling.md#HeadlessBrowser), [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser), [Browser script](tooling.md#BrowserScripted), [A browser kept in memory](tooling.md#BrowserInMemory), [Where a package comes from](tooling.md#PackageSources)
