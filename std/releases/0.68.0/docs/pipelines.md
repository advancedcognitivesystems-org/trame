# Pipelines

*What trame ship runs for each shipment on 29 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="NextVersion"></a>

## The next version

> **The next version does not ship yet: 63 of 64 obligations hold.**

For the target version.

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The standard library<br/><small>Artefact</small>"]:::unknown
  n1["Each caller is kept to their own records<br/><small>Architecture decision</small>"]:::held
  n2["A person joins act by act<br/><small>Architecture decision</small>"]:::held
  n3["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
  n4["What awaits the owner's act, asked one by one<br/><small>Architecture decision</small>"]:::held
  n5["The onboarding is the graph's<br/><small>Architecture decision</small>"]:::held
  n6["The engine is a provider<br/><small>Architecture decision</small>"]:::held
  n7["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
  n8["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  n9["What a person declares, committed<br/><small>Architecture decision</small>"]:::held
  n10["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
  n11["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
  n12["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
  n13["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
  n14["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
  n15["A token typed where it lives<br/><small>Architecture decision</small>"]:::held
  n16["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
  n17["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
  n18["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
  n19["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
  n20["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
  n21["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
  n22["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
  n23["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
  n24["Joined act by act<br/><small>Scenario</small>"]:::held
  n25["A site made from its projects<br/><small>Scenario</small>"]:::held
  n26["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
  n27["Onboarded by role<br/><small>Scenario</small>"]:::held
  n28["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
  n29["A pull request opened<br/><small>Scenario</small>"]:::held
  n30["A version carried across the projects<br/><small>Scenario</small>"]:::held
  n31["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
  n32["A payload of the graph<br/><small>Scenario</small>"]:::held
  n33["After a build, nothing changes<br/><small>Scenario</small>"]:::held
  n34["A plan says what a build would change<br/><small>Scenario</small>"]:::held
  n35["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
  n36["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
  n37["A view answers its document<br/><small>Scenario</small>"]:::held
  n38["A page exported<br/><small>Scenario</small>"]:::held
  n39["The languages read by the engine<br/><small>Scenario</small>"]:::held
  n40["The device, in memory<br/><small>Scenario</small>"]:::held
  n41["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
  n42["An environment kept in memory<br/><small>Scenario</small>"]:::held
  n43["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
  n44["A project's history on GitHub<br/><small>Scenario</small>"]:::held
  n45["Members given as decided<br/><small>Scenario</small>"]:::held
  n46["Merged by a person, played<br/><small>Scenario</small>"]:::held
  n47["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
  n48["Merged when it holds, played<br/><small>Scenario</small>"]:::held
  n49["A repository kept in memory<br/><small>Scenario</small>"]:::held
  n50["What a dry run says it would do<br/><small>Scenario</small>"]:::held
  n51["Runs that cannot be read<br/><small>Scenario</small>"]:::held
  n52["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
  n53["A token typed where it lives<br/><small>Scenario</small>"]:::held
  n54["trame dev serves the page<br/><small>Scenario</small>"]:::held
  n55["Running, in memory<br/><small>Scenario</small>"]:::held
  n56["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
  n57["The tooling, in memory<br/><small>Scenario</small>"]:::held
  n58["Documents without a format<br/><small>Scenario</small>"]:::held
  n59["The repository, brought onto npm<br/><small>Scenario</small>"]:::held
  n60["The repository, published<br/><small>Scenario</small>"]:::held
  n61["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
  n62["Playwright<br/><small>Package</small>"]:::held
  n63["The next version<br/><small>Shipment</small>"]:::unknown
  n63 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The standard library](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 29 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The standard library](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 29 December 2026 by claude  |
| 4 | prove | [Each caller is kept to their own records](access.md#KeptToTheirOwn) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The caller kept in memory](access.md#CallerInMemory) | **held** |  |
| 5 | prove | [A person joins act by act](commands.md#JoinedActByAct) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Join](commands.md#Join) | **held** |  |
| 6 | prove | [A library offers commands, a project chooses them](commands.md#CommandsOfALibrary) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The library's commands](commands.md#LibraryCommands) | **held** |  |
| 7 | prove | [What awaits the owner's act, asked one by one](commands.md#ActsAskedOneByOne) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Onboard](commands.md#Onboard) | **held** |  |
| 8 | prove | [The onboarding is the graph's](commands.md#OnboardingOfTheGraph) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Onboard](commands.md#Onboard) | **held** |  |
| 9 | prove | [The engine is a provider](engine.md#EngineAsAProvider) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Evidence kept in memory](engine.md#EvidenceInMemory) | **held** |  |
| 10 | prove | [The device's services, as ports](platform.md#DeviceAsPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Animation frames](platform.md#AnimationFrames) | **held** |  |
| 11 | prove | [A person's tokens, declared and checked](repository.md#TokensDeclaredAndChecked) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A person's access judged](repository.md#AccessJudged) | **held** |  |
| 12 | prove | [What a person declares, committed](repository.md#CommittedOnTheirBranch) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The commits](repository.md#Commits) | **held** |  |
| 13 | prove | [A repository is set by its project's graph](repository.md#RepositoryThroughItsApi) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [An environment compared with its settings](repository.md#EnvironmentCompared) | **held** |  |
| 14 | prove | [What a run kept comes back by a pull request](repository.md#RunsBroughtBack) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The artefact that keeps a shipment's evidence](repository.md#EvidenceArtefacts) | **held** |  |
| 15 | prove | [Git's settings, read where the person works](repository.md#GitReadWhereThePersonWorks) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Git's configuration of the workspace](repository.md#GitConfigOfTheWorkspace) | **held** |  |
| 16 | prove | [A page carries its day; its history is where the repository keeps it](repository.md#HistoryWhereTheRepositoryKeepsIt) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A project's history on GitHub](repository.md#HistoryOnGitHub) | **held** |  |
| 17 | prove | [How a pull request merges is a strategy](repository.md#MergingAsStrategies) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Merged by a person](repository.md#MergedByAPerson) | **held** |  |
| 18 | prove | [A token typed where it lives](repository.md#TokenTypedWhereItLives) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The files tokens live in, on the machine](repository.md#TokenFileOnTheMachine) | **held** |  |
| 19 | prove | [A command that keeps running asks the machine through ports](running.md#RunningThroughPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 20 | prove | [Every way of merging is played](scenarios.md#EachWayOfMergingPlayed) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [Each way of merging where it is played](scenarios.md#ByAPersonPlayed) | **held** |  |
| 21 | prove | [How the library's scenarios run](scenarios.md#HowTheScenariosRun) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The project of the onboarding's scenario, compiled by the engine that plays it](scenarios.md#CompiledByTheEngine) | **held** |  |
| 22 | prove | [Members kept in memory, in the scenarios](scenarios.md#MembersPlayedInMemory) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [The members of the scenarios](scenarios.md#MembersOfTheScenarios) | **held** |  |
| 23 | prove | [The SDLC's tooling is realized once](tooling.md#ToolingAsPorts) | — | [Its decisions applied](sdlc.md#DecisionsApplied) via [A browser kept in memory](tooling.md#BrowserInMemory) | **held** |  |
| 24 | prove | [Who calls, kept in memory](scenarios.md#CallerKeptInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [The caller kept in memory](access.md#CallerInMemory) | **held** |  |
| 25 | prove | [Seeded draws keep their promise](scenarios.md#DrawsKeepTheirPromise) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Seeded draws](algorithms.md#SeededDraws) | **held** |  |
| 26 | prove | [A run brought back only when GitHub attests it](scenarios.md#RunsBroughtBackWhenAttested) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Bring a run back](commands.md#BringBack) | **held** |  |
| 27 | prove | [Joined act by act](scenarios.md#JoinedActByActInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Join](commands.md#Join) | **held** |  |
| 28 | prove | [A site made from its projects](scenarios.md#SiteMadeFromItsProjects) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Make the repository's site](commands.md#MakeSite) | **held** |  |
| 29 | prove | [A pull request merged once it holds](scenarios.md#MergedOnceItHolds) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Merge a pull request](commands.md#MergePullRequest) | **held** |  |
| 30 | prove | [Onboarded by role](scenarios.md#OnboardedByRole) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Onboard](commands.md#Onboard) | **held** |  |
| 31 | prove | [What awaits the owner's act, asked](scenarios.md#OwnersActsAsked) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Onboard](commands.md#Onboard) | **held** |  |
| 32 | prove | [A pull request opened](scenarios.md#PullRequestOpened) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Open a pull request](commands.md#OpenPullRequest) | **held** |  |
| 33 | prove | [A version carried across the projects](scenarios.md#PropagatedInOrder) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Propagate](commands.md#Propagate) | **held** |  |
| 34 | prove | [A build writes the documents and the graph](../.trame/commands/docs/scenarios.md#BuildWritesTheDocuments) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 35 | prove | [A payload of the graph](../.trame/commands/docs/scenarios.md#PayloadOfTheSmallProject) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 36 | prove | [After a build, nothing changes](../.trame/commands/docs/scenarios.md#PlanAfterTheSameBuild) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 37 | prove | [A plan says what a build would change](../.trame/commands/docs/scenarios.md#PlanSaysWhatChanges) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 38 | prove | [Without a build, a plan says so](../.trame/commands/docs/scenarios.md#PlanWithoutABuild) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 39 | prove | [A snapshot writes the graph in force](../.trame/commands/docs/scenarios.md#SnapshotTaken) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 40 | prove | [A view answers its document](../.trame/commands/docs/scenarios.md#ViewAnswersItsDocument) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project compiled by the engine that plays the scenario](engine.md#ProjectCompiledHere) | **held** |  |
| 41 | prove | [A page exported](../.trame/commands/docs/scenarios.md#PageExported) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Read by the engine](engine.md#ReadByTheEngine) | **held** |  |
| 42 | prove | [The languages read by the engine](scenarios.md#LanguagesRead) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Read by the engine](engine.md#ReadByTheEngine) | **held** |  |
| 43 | prove | [The device, in memory](scenarios.md#DeviceInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [The screen kept awake, in memory](platform.md#AwakeInMemory) | **held** |  |
| 44 | prove | [A person's tokens judged as decided](scenarios.md#AccessJudgedOnItsCases) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A person's access judged](repository.md#AccessJudged) | **held** |  |
| 45 | prove | [An environment kept in memory](scenarios.md#EnvironmentInMemoryKeeps) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [An environment compared with its settings](repository.md#EnvironmentCompared) | **held** |  |
| 46 | prove | [Git's settings kept in memory](scenarios.md#GitSettingsAsSet) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Git's settings in memory](repository.md#GitSettingsInMemory) | **held** |  |
| 47 | prove | [A project's history on GitHub](scenarios.md#HistoryOnGitHubPlayed) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A project's history on GitHub](repository.md#HistoryOnGitHub) | **held** |  |
| 48 | prove | [Members given as decided](scenarios.md#MembersGivenAsDecided) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Members compared with what the roles give](repository.md#MembersCompared) | **held** |  |
| 49 | prove | [Merged by a person, played](scenarios.md#MergedByAPersonPlayed) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Merged by a person](repository.md#MergedByAPerson) | **held** |  |
| 50 | prove | [Merged unless people decided, played](scenarios.md#MergedUnlessDecidedPlayed) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Merged once it holds, unless people decided](repository.md#MergedUnlessDecided) | **held** |  |
| 51 | prove | [Merged when it holds, played](scenarios.md#MergedWhenItHoldsPlayed) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Merged when it holds](repository.md#MergedWhenItHolds) | **held** |  |
| 52 | prove | [A repository kept in memory](scenarios.md#RepositoryInMemoryKeeps) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A repository compared with its settings](repository.md#RepositoryCompared) | **held** |  |
| 53 | prove | [What a dry run says it would do](../.trame/npm/docs/scenarios.md#DryRunsSayWhatTheyWould) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Runs kept in memory](repository.md#RunsInMemory) | **held** |  |
| 54 | prove | [Runs that cannot be read](../.trame/npm/docs/scenarios.md#RunsUnreadSaid) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Runs kept in memory](repository.md#RunsInMemory) | **held** |  |
| 55 | prove | [The workflow, trusted again once refused](../.trame/npm/docs/scenarios.md#TrustedAgainOnceRefused) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Runs kept in memory](repository.md#RunsInMemory) | **held** |  |
| 56 | prove | [A token typed where it lives](scenarios.md#TokenTypedAndWritten) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A token's file, prepared](repository.md#TokenFilePrepared) | **held** |  |
| 57 | prove | [trame dev serves the page](../.trame/commands/docs/scenarios.md#DevServesThePage) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 58 | prove | [Running, in memory](scenarios.md#RunningInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A clock stopped](running.md#ClockStopped) | **held** |  |
| 59 | prove | [A command's line read, its answer written](scenarios.md#LinesReadAnswersWritten) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Documents in JSON](tooling.md#AnswersInJson) | **held** |  |
| 60 | prove | [The tooling, in memory](scenarios.md#ToolingInMemory) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A browser kept in memory](tooling.md#BrowserInMemory) | **held** |  |
| 61 | prove | [Documents without a format](scenarios.md#NoFormatChosen) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [A command's line, read](tooling.md#CommandLineRead) | **held** |  |
| 62 | prove | [The repository, brought onto npm](../.trame/npm/docs/scenarios.md#RepositoryOntoNpm) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Programs run in memory](tooling.md#ProgramRunsInMemory) | **held** |  |
| 63 | prove | [The repository, published](../.trame/npm/docs/scenarios.md#RepositoryPublished) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Programs run in memory](tooling.md#ProgramRunsInMemory) | **held** |  |
| 64 | prove | [The repository's workflows, trusted again](../.trame/npm/docs/scenarios.md#RepositoryTrusted) | — | [Its functions verified](sdlc.md#FunctionsVerified) via [Programs run in memory](tooling.md#ProgramRunsInMemory) | **held** |  |
| 65 | prove | [Playwright](tooling.md#PlaywrightPackage) | — | [Its packages safe](sdlc.md#PackagesSafe) via [Chromium, driven by Playwright](tooling.md#PlaywrightBrowser) | **held** | 1 December 2026 by   |
| 66 | record | [The next version](sdlc.md#NextVersion) | — | — | **unknown** | 29 December 2026 by claude `evidence/shipments/NextVersion-2026-12-29-cb2f43e2.json` |

`trame ship NextVersion --by <name>`

<a id="OnNpm"></a>

## On npm

> **On npm does not ship yet: 1 of 2 obligations holds.**

For the target npm; its programs are assembled for [Local](taken.md#Local).

Run elsewhere by [The npm workflow](sdlc.md#NpmWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The standard library<br/><small>Artefact</small>"]:::unknown
  n1["Published on npm<br/><small>Entry point</small>"]:::held
  n2["On npm<br/><small>Shipment</small>"]:::unknown
  n2 -->|Ships| n0
  n2 -->|Deployed by| n1
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The standard library](sdlc.md#TheLibrary) · `src` | — | — | **unknown** | 29 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The standard library](sdlc.md#TheLibrary) | — | the shipment | **unknown** | 29 December 2026 by claude  |
| 4 | deploy | [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm) | itself | — | **held** |  |
| 5 | record | [On npm](sdlc.md#OnNpm) | — | — | **unknown** |  |

`trame ship OnNpm --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere ships: every obligation holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The npm workflow<br/><small>Artefact</small>"]:::held
  n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n2["The pull requests' workflow<br/><small>Artefact</small>"]:::held
  n3["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
  n0 -->|Produced by| n1
  n2 -->|Produced by| n1
  n3 -->|Ships| n2
  n3 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The npm workflow](sdlc.md#NpmWorkflow) · `../.github/workflows/std-npm.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 29 December 2026 by claude  |
| 2 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `../.github/workflows/std-pull-request.yml` | [A workflow of GitHub Actions](../.trame/ci/docs/github.md#GitHubWorkflow) | — | **held** | 29 December 2026 by claude  |
| 3 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 4 | prove | [The npm workflow](sdlc.md#NpmWorkflow) | — | the shipment | **held** | 29 December 2026 by claude  |
| 5 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **held** | 29 December 2026 by claude  |
| 6 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **held** | 29 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-29-f156c0db.json` |

`trame ship RunnersWritten --by <name>`
