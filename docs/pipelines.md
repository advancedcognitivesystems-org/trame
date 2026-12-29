# Pipelines

*What trame ship runs for each shipment on 29 December 2026, in order, as the engine computes it: its artefacts produced, the checks a program makes, the obligations to prove, the programs that deploy it, the dossier.*

<a id="IntoMain"></a>

## Into the main branch

> **Into the main branch does not ship yet: 70 of 75 obligations hold.**

For the target main; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The pull requests' workflow](sdlc.md#PullRequestWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::held
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The engine<br/><small>Artefact</small>"]:::unknown
  n3["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
  n4["Keys<br/><small>Entry point</small>"]:::held
  n5["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
  n6["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
  n7["Plan<br/><small>Entry point</small>"]:::held
  n8["The candidate runs on the machine<br/><small>Check</small>"]:::held
  n9["Ask the machine<br/><small>Entry point</small>"]:::held
  n10["The person's access is asked<br/><small>Check</small>"]:::unknown
  n11["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n12["Only commands write<br/><small>Architecture rule</small>"]:::held
  n13["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n14["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
  n15["V8 counts each way<br/><small>Scenario</small>"]:::held
  n16["Evidence given for someone<br/><small>Scenario</small>"]:::held
  n17["A project repaired<br/><small>Scenario</small>"]:::held
  n18["An advance, in memory<br/><small>Scenario</small>"]:::held
  n19["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
  n20["A value amended<br/><small>Scenario</small>"]:::held
  n21["A component assembled<br/><small>Scenario</small>"]:::held
  n22["The packages audited<br/><small>Scenario</small>"]:::held
  n23["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
  n24["A command of the project<br/><small>Scenario</small>"]:::held
  n25["A node declared<br/><small>Scenario</small>"]:::held
  n26["The page delivered<br/><small>Scenario</small>"]:::held
  n27["The doctor<br/><small>Scenario</small>"]:::held
  n28["Evidence brought back<br/><small>Scenario</small>"]:::held
  n29["An adoption recorded<br/><small>Scenario</small>"]:::held
  n30["An approval recorded<br/><small>Scenario</small>"]:::held
  n31["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
  n32["An example's output written again<br/><small>Scenario</small>"]:::held
  n33["The examples of a project, met<br/><small>Scenario</small>"]:::held
  n34["A project started<br/><small>Scenario</small>"]:::held
  n35["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
  n36["Measured on demand<br/><small>Scenario</small>"]:::held
  n37["The engine's API<br/><small>Scenario</small>"]:::held
  n38["A library's team answers through the compilation<br/><small>Scenario</small>"]:::held
  n39["The graph as before<br/><small>Scenario</small>"]:::held
  n40["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
  n41["Declarations published<br/><small>Scenario</small>"]:::held
  n42["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
  n43["A published value changed<br/><small>Scenario</small>"]:::held
  n44["The registry filled<br/><small>Scenario</small>"]:::held
  n45["A library released<br/><small>Scenario</small>"]:::held
  n46["A component run<br/><small>Scenario</small>"]:::held
  n47["Stages shipped in order<br/><small>Scenario</small>"]:::held
  n48["The laws, tested by their command<br/><small>Scenario</small>"]:::held
  n49["The packages upgraded<br/><small>Scenario</small>"]:::held
  n50["The manifest written<br/><small>Scenario</small>"]:::held
  n51["The documents write in the decided language<br/><small>Scenario</small>"]:::held
  n52["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
  n53["A body amended runs amended<br/><small>Scenario</small>"]:::held
  n54["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
  n55["A library carries kinds<br/><small>Scenario</small>"]:::held
  n56["A part of a value removed<br/><small>Scenario</small>"]:::held
  n57["A compilation given back<br/><small>Scenario</small>"]:::held
  n58["The described engine compiles the example<br/><small>Scenario</small>"]:::held
  n59["A node named in a value<br/><small>Scenario</small>"]:::held
  n60["Another project read apart<br/><small>Scenario</small>"]:::held
  n61["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
  n62["EngineReckons<br/><small>Scenario</small>"]:::held
  n63["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
  n64["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
  n65["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  n66["The command line<br/><small>Scenario</small>"]:::held
  n67["A body is read and checked<br/><small>Scenario</small>"]:::held
  n68["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
  n69["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n70["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n71["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
  n72["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n73["Trame's join, as its line says it<br/><small>Scenario</small>"]:::held
  n74["Trame's onboarding, as its line says it<br/><small>Scenario</small>"]:::held
  n75["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
  n76["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
  n77["A program given the person who ships<br/><small>Scenario</small>"]:::held
  n78["A Terraform module is checked<br/><small>Scenario</small>"]:::held
  n79["Into the main branch<br/><small>Shipment</small>"]:::unknown
  n27 -->|Verifies| n9
  n27 -->|Depends on| n9
  n9 -->|Part of| n1
  n8 -->|Checks| n0
  n8 -->|Run by| n9
  n0 -->|Produced by| n1
  n79 -->|Ships| n2
  n79 -->|Requires| n5
  n79 -->|Requires| n6
  n79 -->|Requires| n3
  n3 -->|Run by| n4
  n6 -->|Run by| n7
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **held** | 29 December 2026 by claude  |
| 2 | produce | [The engine](sdlc.md#TheEngine) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 3 | check | [The keys our people declare are those GitHub publishes](sdlc.md#KeysAsPublished) | [Keys](../libs/signatures/releases/0.7.0/docs/published.md#KeysOfTheActors), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** |  |
| 4 | check | [The machine has what Trame needs](sdlc.md#MachineAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 10 December 2026 by claude  |
| 5 | check | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | [Plan](../libs/commands/releases/0.10.0/docs/commands.md#Plan), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 10 December 2026 by claude  |
| 6 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 7 | check | [The person's access is asked](sdlc.md#AccessAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 29 December 2026 by claude  |
| 8 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 9 | prove | [The engine](sdlc.md#TheEngine) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 10 | prove | [The keys our people declare are those GitHub publishes](sdlc.md#KeysAsPublished) | [Keys](../libs/signatures/releases/0.7.0/docs/published.md#KeysOfTheActors), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** |  |
| 11 | prove | [The machine has what Trame needs](sdlc.md#MachineAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 10 December 2026 by claude  |
| 12 | prove | [trame plan runs in the engine](sdlc.md#PlanRunsInTheEngine) | [Plan](../libs/commands/releases/0.10.0/docs/commands.md#Plan), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 10 December 2026 by claude  |
| 13 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 14 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 15 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 16 | prove | [Each branch classed by what decides it](scenarios.md#BranchesClassed) | — | [The engine is verified](sdlc.md#EngineVerified) via [How a branch is classed](branches.md#BranchClassing) | **held** |  |
| 17 | prove | [V8 counts each way](scenarios.md#CountedEachWay) | — | [The engine is verified](sdlc.md#EngineVerified) via [A sample of two ways](branches.md#TwoWays) | **held** |  |
| 18 | prove | [Evidence given for someone](command-scenarios.md#EvidenceForSomeone) | — | [The engine is verified](sdlc.md#EngineVerified) via [The actor a name speaks for](commands.md#ActorNamed) | **held** |  |
| 19 | prove | [A project repaired](command-scenarios.md#ProjectRepaired) | — | [The engine is verified](sdlc.md#EngineVerified) via [The add-ons of a command the engine keeps](commands.md#AddOns) | **held** |  |
| 20 | prove | [An advance, in memory](command-scenarios.md#AdvanceInMemory) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](commands.md#Advance) | **held** |  |
| 21 | prove | [An advance that stops, or refuses its candidate](command-scenarios.md#AdvanceStopsOrRefuses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](commands.md#Advance) | **held** |  |
| 22 | prove | [A value amended](command-scenarios.md#ValueAmended) | — | [The engine is verified](sdlc.md#EngineVerified) via [Amend](commands.md#Amend) | **held** |  |
| 23 | prove | [A component assembled](command-scenarios.md#ComponentAssembled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assemble a component](commands.md#Assemble) | **held** |  |
| 24 | prove | [The packages audited](command-scenarios.md#PackagesAudited) | — | [The engine is verified](sdlc.md#EngineVerified) via [Audit the packages](commands.md#Audit) | **held** |  |
| 25 | prove | [A command of a library the project chooses](command-scenarios.md#LibraryCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [A command of the project, or a view](commands.md#CommandOrView) | **held** |  |
| 26 | prove | [A command of the project](command-scenarios.md#ProjectCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [A command of the project, or a view](commands.md#CommandOrView) | **held** |  |
| 27 | prove | [A node declared](command-scenarios.md#NodeDeclared) | — | [The engine is verified](sdlc.md#EngineVerified) via [Declare](commands.md#Declare) | **held** |  |
| 28 | prove | [The page delivered](command-scenarios.md#PageDelivered) | — | [The engine is verified](sdlc.md#EngineVerified) via [Deliver](commands.md#Deliver) | **held** |  |
| 29 | prove | [The doctor](command-scenarios.md#DoctorAsks) | — | [The engine is verified](sdlc.md#EngineVerified) via [Ask the machine](commands.md#Doctor) | **held** |  |
| 30 | prove | [Evidence brought back](command-scenarios.md#EvidenceBroughtBack) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence brought back](commands.md#EvidenceBringing) | **held** |  |
| 31 | prove | [An adoption recorded](command-scenarios.md#AdoptionRecorded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 32 | prove | [An approval recorded](command-scenarios.md#ApprovalRecorded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 33 | prove | [Shipments run, evidence given](command-scenarios.md#ShipmentsRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 34 | prove | [An example's output written again](command-scenarios.md#ExampleOutputRewritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Rewriting an example](commands.md#ExampleRewriting) | **held** |  |
| 35 | prove | [The examples of a project, met](command-scenarios.md#ExamplesMet) | — | [The engine is verified](sdlc.md#EngineVerified) via [Examples](commands.md#Examples) | **held** |  |
| 36 | prove | [A project started](command-scenarios.md#ProjectStarted) | — | [The engine is verified](sdlc.md#EngineVerified) via [Start a project](commands.md#Init) | **held** |  |
| 37 | prove | [A project's packages installed where they lie](command-scenarios.md#PackagesInstalledWhereTheyLie) | — | [The engine is verified](sdlc.md#EngineVerified) via [Install the packages the project reads](commands.md#Install) | **held** |  |
| 38 | prove | [Measured on demand](command-scenarios.md#MeasuredOnDemand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Measure what the scenarios run](commands.md#Measure) | **held** |  |
| 39 | prove | [The engine's API](command-scenarios.md#EngineApiGiven) | — | [The engine is verified](sdlc.md#EngineVerified) via [Preparation](commands.md#Preparation) | **held** |  |
| 40 | prove | [A library's team answers through the compilation](command-scenarios.md#TeamsAnswerTogether) | — | [The engine is verified](sdlc.md#EngineVerified) via [Preparation](commands.md#Preparation) | **held** |  |
| 41 | prove | [The graph as before](scenarios.md#GraphLikeBefore) | — | [The engine is verified](sdlc.md#EngineVerified) via [Preparation](commands.md#Preparation) | **held** |  |
| 42 | prove | [The example's page, as it assembles it](command-scenarios.md#PageAsTheProjectAssemblesIt) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's page](commands.md#ProjectPage) | **held** |  |
| 43 | prove | [Declarations published](command-scenarios.md#DeclarationsPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 44 | prove | [Only the parts a project chooses are published](command-scenarios.md#PartsChosenPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 45 | prove | [A published value changed](command-scenarios.md#PublishedValueChanged) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 46 | prove | [The registry filled](command-scenarios.md#RegistryFilled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Fill the registry](commands.md#Registry) | **held** |  |
| 47 | prove | [A library released](command-scenarios.md#LibraryReleased) | — | [The engine is verified](sdlc.md#EngineVerified) via [Release a version](commands.md#Release) | **held** |  |
| 48 | prove | [A component run](command-scenarios.md#ComponentRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Run a component](commands.md#Run) | **held** |  |
| 49 | prove | [Stages shipped in order](command-scenarios.md#StagesShipped) | — | [The engine is verified](sdlc.md#EngineVerified) via [Ship](commands.md#Ship) | **held** |  |
| 50 | prove | [The laws, tested by their command](command-scenarios.md#LawsTested) | — | [The engine is verified](sdlc.md#EngineVerified) via [Test the laws](commands.md#TestKinds) | **held** |  |
| 51 | prove | [The packages upgraded](command-scenarios.md#PackagesUpgraded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Upgrade](commands.md#Upgrade) | **held** |  |
| 52 | prove | [The manifest written](command-scenarios.md#ManifestWritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Write the manifest](commands.md#WriteManifest) | **held** |  |
| 53 | prove | [The documents write in the decided language](scenarios.md#DocumentWords) | — | [The engine is verified](sdlc.md#EngineVerified) via [Visible text](documents.md#VisibleText) | **held** |  |
| 54 | prove | [What an audience asks is written before the body](scenarios.md#AdmissionWrittenBeforeTheBody) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assembly](engine.md#Assembly) | **held** |  |
| 55 | prove | [A body amended runs amended](scenarios.md#AmendedBodiesRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assembly](engine.md#Assembly) | **held** |  |
| 56 | prove | [The rules that guard an entry point are built with it](scenarios.md#GuardsBuiltWithTheEntry) | — | [The engine is verified](sdlc.md#EngineVerified) via [Assembly](engine.md#Assembly) | **held** |  |
| 57 | prove | [A library carries kinds](command-scenarios.md#KindsCarried) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 58 | prove | [A part of a value removed](command-scenarios.md#PartRemoved) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 59 | prove | [A compilation given back](scenarios.md#CompilationGivenBack) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 60 | prove | [The described engine compiles the example](scenarios.md#CompileExample) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 61 | prove | [A node named in a value](scenarios.md#NodesNamedInValues) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 62 | prove | [Another project read apart](scenarios.md#ReadApart) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 63 | prove | [A seal by a key an amendment declares](scenarios.md#SealByAnAmendedKey) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 64 | prove | [EngineReckons](scenarios.md#EngineReckons) | — | [The engine is verified](sdlc.md#EngineVerified) via [Cycles](engine.md#Cycles) | **held** |  |
| 65 | prove | [A project judges harder, never softer](scenarios.md#JudgingHarder) | — | [The engine is verified](sdlc.md#EngineVerified) via [Judged harder](engine.md#JudgedHarder) | **held** |  |
| 66 | prove | [The laws of the kinds hold](scenarios.md#KindLaws) | — | [The engine is verified](sdlc.md#EngineVerified) via [Laws](engine.md#Laws) | **held** |  |
| 67 | prove | [TypeScript 7 checks as TypeScript 6 does](scenarios.md#TypesCheckedAsTypeScriptSixChecks) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** |  |
| 68 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [System files, for reading](platform.md#DiskReading) | **held** | passed, 29 December 2026 by claude  |
| 69 | prove | [The command line](command-scenarios.md#CommandLineChooses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Terminal in memory](platform.md#MemoryTerminal) | **held** |  |
| 70 | prove | [A body is read and checked](command-scenarios.md#BodiesReadAndChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** |  |
| 71 | prove | [Add-ons, in the order chosen](scenarios.md#AddOnsInOrder) | — | [The engine is verified](sdlc.md#EngineVerified) via [The first sample add-on](scenarios.md#FirstSampleAddOn) | **held** |  |
| 72 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 73 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 74 | prove | [The roles are given as the graph gives them](sdlc.md#GivingThePeople) | — | [The engine is verified](sdlc.md#EngineVerified) via [Give the roles the graph gives](sdlc.md#GiveThePeople) | **held** |  |
| 75 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [What the graph page is asked](sdlc.md#GraphPageSelectors) | **held** |  |
| 76 | prove | [Trame's join, as its line says it](sdlc.md#TrameJoining) | — | [The engine is verified](sdlc.md#EngineVerified) via [Trame's join](sdlc.md#OurJoin) | **held** |  |
| 77 | prove | [Trame's onboarding, as its line says it](sdlc.md#TrameOnboarding) | — | [The engine is verified](sdlc.md#EngineVerified) via [Trame's onboarding](sdlc.md#OurOnboarding) | **held** |  |
| 78 | prove | [Trame's history is read on GitHub](sdlc.md#OurHistoryLinked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Where Trame is on GitHub](sdlc.md#OurPlaceOnGitHub) | **held** |  |
| 79 | prove | [Trame's settings, as std's commands read them](sdlc.md#OurCommandsSettled) | — | [The engine is verified](sdlc.md#EngineVerified) via [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | **held** |  |
| 80 | prove | [The person's access is asked](sdlc.md#AccessAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [The rights Trame's roles give on its repository](sdlc.md#RightsOnItsRepository) | **unknown** | passed, 29 December 2026 by claude  |
| 81 | prove | [A program given the person who ships](command-scenarios.md#ProgramsGivenThePerson) | — | [The engine is verified](sdlc.md#EngineVerified) via [Who a program is given](shipping.md#ProgramPerson) | **held** |  |
| 82 | prove | [A Terraform module is checked](command-scenarios.md#TerraformModulesChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checks of a Terraform module](terraform.md#TerraformChecks) | **held** |  |
| 83 | record | [Into the main branch](sdlc.md#IntoMain) | — | — | **unknown** | 19 November 2026 by claude `evidence/shipments/IntoMain-2026-11-19-6a9aa3c4.json` |

`trame ship IntoMain --by <name>`

<a id="NextGeneration"></a>

## The next generation

> **The next generation does not ship yet: 145 of 146 obligations hold.**

For the target generation; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::held
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The graph page<br/><small>Artefact</small>"]:::held
  n3["Export<br/><small>Entry point</small>"]:::held
  n4["The person's access is asked<br/><small>Check</small>"]:::unknown
  n5["What the scenarios run is measured<br/><small>Check</small>"]:::held
  n6["Coverage<br/><small>Entry point</small>"]:::held
  n7["Who holds which role, read from GitHub<br/><small>Check</small>"]:::held
  n8["Read who holds which role<br/><small>Entry point</small>"]:::held
  n9["The candidate plays the laws<br/><small>Check</small>"]:::held
  n10["Test the laws<br/><small>Entry point</small>"]:::held
  n11["The candidate runs on the machine<br/><small>Check</small>"]:::held
  n12["Ask the machine<br/><small>Entry point</small>"]:::held
  n13["The graph page opens<br/><small>Check</small>"]:::held
  n14["Open the graph page<br/><small>Entry point</small>"]:::held
  n15["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
  n16["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  n17["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
  n18["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
  n19["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
  n20["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
  n21["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
  n22["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
  n23["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
  n24["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
  n25["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
  n26["A package is used by its name<br/><small>Architecture decision</small>"]:::held
  n27["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
  n28["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
  n29["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
  n30["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
  n31["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
  n32["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
  n33["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
  n34["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
  n35["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
  n36["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
  n37["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
  n38["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  n39["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
  n40["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
  n41["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
  n42["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
  n43["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
  n44["Who acts is declared<br/><small>Architecture decision</small>"]:::held
  n45["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
  n46["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
  n47["A node named in a value is linked<br/><small>Architecture decision</small>"]:::held
  n48["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
  n49["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
  n50["The laws are requirements<br/><small>Architecture decision</small>"]:::held
  n51["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
  n52["The source carries the history<br/><small>Architecture decision</small>"]:::held
  n53["One output for each reader<br/><small>Architecture decision</small>"]:::held
  n54["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
  n55["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
  n56["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
  n57["An approval is its owner's signed act<br/><small>Architecture decision</small>"]:::held
  n58["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
  n59["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
  n60["Who may act, as the roles give it<br/><small>Architecture decision</small>"]:::held
  n61["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n62["Only commands write<br/><small>Architecture rule</small>"]:::held
  n63["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n64["tsx<br/><small>Package</small>"]:::held
  n65["TypeScript<br/><small>Package</small>"]:::held
  n66["Types of Node.js<br/><small>Package</small>"]:::held
  n67["TypeScript 7<br/><small>Package</small>"]:::held
  n68["web-tree-sitter<br/><small>Package</small>"]:::held
  n69["Grammar of TypeScript<br/><small>Package</small>"]:::held
  n70["Grammar of HTML<br/><small>Package</small>"]:::held
  n71["Grammar of CSS<br/><small>Package</small>"]:::held
  n72["Grammar of Bash<br/><small>Package</small>"]:::held
  n73["Grammar of YAML<br/><small>Package</small>"]:::held
  n74["Grammar of HCL<br/><small>Package</small>"]:::held
  n75["esbuild<br/><small>Package</small>"]:::held
  n76["The command line<br/><small>Scenario</small>"]:::held
  n77["EngineReckons<br/><small>Scenario</small>"]:::held
  n78["The described engine compiles the example<br/><small>Scenario</small>"]:::held
  n79["Another project read apart<br/><small>Scenario</small>"]:::held
  n80["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  n81["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
  n82["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
  n83["A library carries kinds<br/><small>Scenario</small>"]:::held
  n84["The documents write in the decided language<br/><small>Scenario</small>"]:::held
  n85["A body is read and checked<br/><small>Scenario</small>"]:::held
  n86["A component assembled<br/><small>Scenario</small>"]:::held
  n87["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
  n88["A body amended runs amended<br/><small>Scenario</small>"]:::held
  n89["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
  n90["A Terraform module is checked<br/><small>Scenario</small>"]:::held
  n91["An advance, in memory<br/><small>Scenario</small>"]:::held
  n92["The doctor<br/><small>Scenario</small>"]:::held
  n93["The manifest written<br/><small>Scenario</small>"]:::held
  n94["The packages upgraded<br/><small>Scenario</small>"]:::held
  n95["A library released<br/><small>Scenario</small>"]:::held
  n96["The registry filled<br/><small>Scenario</small>"]:::held
  n97["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
  n98["V8 counts each way<br/><small>Scenario</small>"]:::held
  n99["Measured on demand<br/><small>Scenario</small>"]:::held
  n100["A part of a value removed<br/><small>Scenario</small>"]:::held
  n101["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
  n102["A compilation given back<br/><small>Scenario</small>"]:::held
  n103["A node named in a value<br/><small>Scenario</small>"]:::held
  n104["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
  n105["Stages shipped in order<br/><small>Scenario</small>"]:::held
  n106["A library's team answers through the compilation<br/><small>Scenario</small>"]:::held
  n107["The graph as before<br/><small>Scenario</small>"]:::held
  n108["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
  n109["A published value changed<br/><small>Scenario</small>"]:::held
  n110["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
  n111["A command of the project<br/><small>Scenario</small>"]:::held
  n112["The engine's API<br/><small>Scenario</small>"]:::held
  n113["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
  n114["A value amended<br/><small>Scenario</small>"]:::held
  n115["A node declared<br/><small>Scenario</small>"]:::held
  n116["The packages audited<br/><small>Scenario</small>"]:::held
  n117["The page delivered<br/><small>Scenario</small>"]:::held
  n118["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
  n119["Evidence brought back<br/><small>Scenario</small>"]:::held
  n120["Evidence given for someone<br/><small>Scenario</small>"]:::held
  n121["An adoption recorded<br/><small>Scenario</small>"]:::held
  n122["An approval recorded<br/><small>Scenario</small>"]:::held
  n123["A project repaired<br/><small>Scenario</small>"]:::held
  n124["An example's output written again<br/><small>Scenario</small>"]:::held
  n125["The examples of a project, met<br/><small>Scenario</small>"]:::held
  n126["A project started<br/><small>Scenario</small>"]:::held
  n127["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
  n128["Declarations published<br/><small>Scenario</small>"]:::held
  n129["A program given the person who ships<br/><small>Scenario</small>"]:::held
  n130["A component run<br/><small>Scenario</small>"]:::held
  n131["The laws, tested by their command<br/><small>Scenario</small>"]:::held
  n132["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
  n133["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n134["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n135["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n136["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
  n137["Accept a candidate<br/><small>Requirement</small>"]:::held
  n138["Sort problems by severity<br/><small>Requirement</small>"]:::held
  n139["Ship only what holds<br/><small>Requirement</small>"]:::held
  n140["What belongs to a library<br/><small>Requirement</small>"]:::held
  n141["A release is settled<br/><small>Requirement</small>"]:::held
  n142["Answers without crashing<br/><small>Requirement</small>"]:::held
  n143["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
  n144["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
  n145["Complete declaration<br/><small>Requirement</small>"]:::held
  n146["Complete declaration of a view<br/><small>Requirement</small>"]:::held
  n147["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
  n148["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
  n149["Same input, same answer<br/><small>Requirement</small>"]:::held
  n150["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
  n151["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
  n152["Advance<br/><small>Entry point</small>"]:::held
  n153["The next generation<br/><small>Shipment</small>"]:::unknown
  n91 -->|Verifies| n152
  n91 -->|Depends on| n152
  n113 -->|Verifies| n152
  n113 -->|Depends on| n152
  n92 -->|Verifies| n12
  n92 -->|Depends on| n12
  n131 -->|Verifies| n10
  n131 -->|Depends on| n10
  n152 -->|Part of| n1
  n152 -->|Depends on| n137
  n12 -->|Part of| n1
  n10 -->|Part of| n1
  n150 -->|Refines| n149
  n150 -->|Depends on| n149
  n15 -->|Applied by| n1
  n15 -->|Applied by| n63
  n15 -->|Applied by| n62
  n15 -->|Applied by| n61
  n55 -->|Applied by| n152
  n55 -->|Applied by| n137
  n55 -->|Applied by| n107
  n17 -->|Applied by| n140
  n17 -->|Applied by| n152
  n24 -->|Applied by| n141
  n37 -->|Applied by| n61
  n37 -->|Applied by| n62
  n30 -->|Applied by| n63
  n26 -->|Applied by| n152
  n56 -->|Applied by| n152
  n56 -->|Applied by| n137
  n56 -->|Applied by| n78
  n56 -->|Applied by| n107
  n56 -->|Applied by| n108
  n18 -->|Applied by| n67
  n51 -->|Applied by| n108
  n9 -->|Checks| n0
  n9 -->|Run by| n10
  n11 -->|Checks| n0
  n11 -->|Run by| n12
  n5 -->|Run by| n6
  n5 -->|Verifies| n6
  n0 -->|Produced by| n1
  n136 -->|Verifies| n8
  n136 -->|Depends on| n8
  n2 -->|Produced by| n3
  n13 -->|Checks| n2
  n13 -->|Run by| n14
  n153 -->|Ships| n0
  n153 -->|Ships| n2
  n153 -->|Requires| n5
  n153 -->|Requires| n7
  n153 -->|Requires| n4
  n153 -->|Deployed by| n152
  n133 -->|Verifies| n14
  n133 -->|Depends on| n14
  n133 -->|Depends on| n2
  n14 -->|Depends on| n2
  n7 -->|Run by| n8
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **held** | 29 December 2026 by claude  |
| 2 | produce | [The graph page](sdlc.md#GraphPage) · `trame-page.html` | [Export](../libs/commands/releases/0.10.0/docs/commands.md#Export) | — | **held** | 29 December 2026 by claude  |
| 3 | check | [The person's access is asked](sdlc.md#AccessAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 29 December 2026 by claude  |
| 4 | check | [What the scenarios run is measured](sdlc.md#CoverageMeasured) | [Coverage](../libs/commands/releases/0.10.0/docs/commands.md#Coverage), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 5 | check | [Who holds which role, read from GitHub](sdlc.md#PeopleRead) | [Read who holds which role](sdlc.md#ReadThePeople), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 6 | check | [The candidate plays the laws](sdlc.md#CandidateKeepsTheLaws) | [Test the laws](commands.md#TestKinds), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 7 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 8 | check | [The graph page opens](sdlc.md#GraphPageOpens) | [Open the graph page](sdlc.md#OpenTheGraphPage), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 9 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 10 | prove | [The candidate engine](sdlc.md#EngineCandidate) | — | the shipment | **held** | 29 December 2026 by claude  |
| 11 | prove | [The graph page](sdlc.md#GraphPage) | — | the shipment | **held** | 29 December 2026 by claude  |
| 12 | prove | [The person's access is asked](sdlc.md#AccessAsked) | `trame doctor`, signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 29 December 2026 by claude  |
| 13 | prove | [What the scenarios run is measured](sdlc.md#CoverageMeasured) | [Coverage](../libs/commands/releases/0.10.0/docs/commands.md#Coverage), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **held** | passed, 29 December 2026 by claude  |
| 14 | prove | [Who holds which role, read from GitHub](sdlc.md#PeopleRead) | [Read who holds which role](sdlc.md#ReadThePeople), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **held** | passed, 29 December 2026 by claude  |
| 15 | prove | [The engine: a graph like any product's](principles.md#EngineLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Trame on the command line](architecture.md#TrameCli) | **held** |  |
| 16 | prove | [The words are in catalogs](principles.md#WordsInCatalogs) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Messages of the platform](messages.md#PlatformMessages) | **held** |  |
| 17 | prove | [A library is a Trame project, imported by path](principles.md#LibrariesAreProjects) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [What belongs to a library](libraries.md#LibraryOfAModule) | **held** |  |
| 18 | prove | [Types checked by TypeScript 7](principles.md#TypesCheckedByTypeScriptSeven) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** |  |
| 19 | prove | [The graph is written in TypeScript](principles.md#GraphInTypeScript) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Documentation comment](conventions.md#DocComment) | **held** |  |
| 20 | prove | [The punctuation is the language's](documents.md#PunctuationOfTheLanguage) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Language](messages.md#Language) | **held** | 30 November 2026 by claude  |
| 21 | prove | [A catalog counts in its language](messages.md#CountsInTheLanguage) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Messages of the compiler](messages.md#CompilerMessages) | **held** |  |
| 22 | prove | [The prelude: the runtime of the language](principles.md#PreludeLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [The prelude's public API](conventions.md#PreludeApi) | **held** |  |
| 23 | prove | [A key is made of its parts](principles.md#KeysOfParts) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Static reading](engine.md#StaticAnalysis) | **held** |  |
| 24 | prove | [A library is imported by its name](principles.md#LibrariesByName) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 25 | prove | [The prelude and the compiler know no kind of node](principles.md#NoKindInTheCore) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 26 | prove | [A package is used by its name](principles.md#PackagesByName) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 27 | prove | [Kinds and views: the vocabulary, as reviewed files](principles.md#VocabularyLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Project](engine.md#Project) | **held** |  |
| 28 | prove | [The data a product carries is a dataset](principles.md#DataAsDatasets) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Fingerprints](engine.md#Fingerprints) | **held** |  |
| 29 | prove | [The language receives the graph's values](engine.md#TheLanguageReceivesTheGraph) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 30 | prove | [The traversal API is the only way to read the graph](principles.md#OneWayToRead) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 31 | prove | [A rule's cases are measured](principles.md#RulesCasesMeasured) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 32 | prove | [A scenario decides for itself](principles.md#ScenariosDecideForThemselves) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Graph](engine.md#GraphApi) | **held** |  |
| 33 | prove | [A literal in a body is an error](principles.md#EveryLiteralDeclared) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 34 | prove | [A literal in a kind or a view is an error](principles.md#NoLiteralInTheLanguage) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 35 | prove | [tree-sitter says what it keeps aside](syntax.md#PredicatesAsTreeSitterReadsThem) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 36 | prove | [Every language is read alike, with tree-sitter](syntax.md#ReadLanguagesAlike) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Syntax reader](syntax.md#SyntaxReader) | **held** |  |
| 37 | prove | [Code holds no hidden decision](principles.md#NoHiddenDecision) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Checks of a body](syntax.md#BodyChecks) | **held** |  |
| 38 | prove | [What a writer writes is read back before it is written](languages.md#ReadBackWhatIsWritten) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Drivers](languages.md#Drivers) | **held** |  |
| 39 | prove | [An undecided value blocks; it does not crash](principles.md#UndecidedBlocks) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Wiring](engine.md#Wiring) | **held** |  |
| 40 | prove | [The sources of the origins are chosen](platform.md#OriginsChosen) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Packages by their origin](platform.md#PackagesByOrigin) | **held** |  |
| 41 | prove | [Every branch is classed by what decides it](branches.md#EveryBranchClassed) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [What a dependency brings a branch](branches.md#WhatADependencyGives) | **held** |  |
| 42 | prove | [The scenarios run each branch both ways](branches.md#BranchesRunBothWays) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Which branches the scenarios run both ways](branches.md#BranchesTested) | **held** |  |
| 43 | prove | [What the scenarios run is measured by V8](platform.md#MeasuredByV8OnTheMachine) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [V8's coverage](platform.md#V8Coverage) | **held** |  |
| 44 | prove | [Who acts is declared](principles.md#ActorsDeclared) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 45 | prove | [A change to a node is a claim](principles.md#ChangesAreClaims) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 46 | prove | [The graph: the description of a product](principles.md#GraphLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 47 | prove | [A node named in a value is linked](principles.md#NamedNodesLinked) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 48 | prove | [A project chooses the parts it publishes](principles.md#PublicationChosen) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 49 | prove | [A part of a value is removed by a removal](principles.md#RemovedByARemoval) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Compiler](engine.md#Compiler) | **held** |  |
| 50 | prove | [The laws are requirements](engine.md#LawsAreRequirements) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Laws](engine.md#Laws) | **held** |  |
| 51 | prove | [Without evidence, a status is unknown](principles.md#UnknownWithoutEvidence) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Laws](engine.md#Laws) | **held** |  |
| 52 | prove | [The source carries the history](principles.md#HistoryInTheSource) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Lock](engine.md#Lock) | **held** |  |
| 53 | prove | [One output for each reader](principles.md#OneOutputPerReader) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Machine outputs](engine.md#MachineOutputs) | **held** |  |
| 54 | prove | [What the scenarios run is measured on demand, and kept as evidence](commands.md#MeasureAsEvidence) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [A measure in a fresh process](engine.md#FreshMeasure) | **held** |  |
| 55 | prove | [Generations: frozen engines](principles.md#GenerationLayer) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Accept a candidate](generations.md#AcceptCandidate) | **held** |  |
| 56 | prove | [Trame builds Trame](principles.md#TrameBuildsTrame) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Accept a candidate](generations.md#AcceptCandidate) | **held** |  |
| 57 | prove | [An approval is its owner's signed act](principles.md#ApprovalsSigned) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 58 | prove | [A product is delivered by a node of the graph](principles.md#DeliveredByTheGraph) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Style of a delivered page](delivery.md#DeliveredStyle) | **held** |  |
| 59 | prove | [A project's packages installed by the engine, from the graph](commands.md#InstalledByTheEngine) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [Where the packages a project reads lie](engine.md#PackagesWhereTheyLie) | **held** |  |
| 60 | prove | [Who may act, as the roles give it](sdlc.md#PeopleAsTheRolesGive) | — | [The decisions of the architecture hold](sdlc.md#ArchitectureApplied) via [The roles, as the graph gives them on GitHub](sdlc.md#PeopleDecided) | **held** |  |
| 61 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 62 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 63 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 64 | prove | [The candidate plays the laws](sdlc.md#CandidateKeepsTheLaws) | [Test the laws](commands.md#TestKinds), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The candidate is checked by programs](sdlc.md#CandidateChecked) via [The candidate engine](sdlc.md#EngineCandidate) | **held** | passed, 29 December 2026 by claude  |
| 65 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The candidate is checked by programs](sdlc.md#CandidateChecked) via [The candidate engine](sdlc.md#EngineCandidate) | **held** | passed, 29 December 2026 by claude  |
| 66 | prove | [The graph page opens](sdlc.md#GraphPageOpens) | [Open the graph page](sdlc.md#OpenTheGraphPage), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The candidate is checked by programs](sdlc.md#CandidateChecked) via [The graph page](sdlc.md#GraphPage) | **held** | passed, 29 December 2026 by claude  |
| 67 | prove | [tsx](packages.md#TsxPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tsx loader](platform.md#TsxLoader) | **held** | 11 December 2026 by   |
| 68 | prove | [TypeScript](packages.md#TypeScriptPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [TypeScript compiler](platform.md#RealTypeScript) | **held** | 11 December 2026 by   |
| 69 | prove | [Types of Node.js](packages.md#NodeTypes) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [TypeScript compiler](platform.md#RealTypeScript) | **held** | 11 December 2026 by   |
| 70 | prove | [TypeScript 7](packages.md#TypeScriptSevenPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** | 11 December 2026 by   |
| 71 | prove | [web-tree-sitter](packages.md#WebTreeSitterPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 72 | prove | [Grammar of TypeScript](packages.md#TypeScriptGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 73 | prove | [Grammar of HTML](packages.md#HtmlGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 74 | prove | [Grammar of CSS](packages.md#CssGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 75 | prove | [Grammar of Bash](packages.md#BashGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 76 | prove | [Grammar of YAML](packages.md#YamlGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** | 11 December 2026 by   |
| 77 | prove | [Grammar of HCL](packages.md#HclGrammar) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [Terraform](terraform.md#Terraform) | **held** | 11 December 2026 by   |
| 78 | prove | [esbuild](packages.md#EsbuildPackage) | — | [The packages are safe](sdlc.md#EnginePackagesSafe) via [esbuild](platform.md#Esbuild) | **held** | 11 December 2026 by   |
| 79 | prove | [The command line](command-scenarios.md#CommandLineChooses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Command line](platform.md#NodeCommandLine) | **held** |  |
| 80 | prove | [EngineReckons](scenarios.md#EngineReckons) | — | [The engine is verified](sdlc.md#EngineVerified) via [Cycles](engine.md#Cycles) | **held** |  |
| 81 | prove | [The described engine compiles the example](scenarios.md#CompileExample) | — | [The engine is verified](sdlc.md#EngineVerified) via [Trame's prelude](platform.md#TramePrelude) | **held** |  |
| 82 | prove | [Another project read apart](scenarios.md#ReadApart) | — | [The engine is verified](sdlc.md#EngineVerified) via [tsx loader](platform.md#TsxLoader) | **held** |  |
| 83 | prove | [TypeScript 7 checks as TypeScript 6 does](scenarios.md#TypesCheckedAsTypeScriptSixChecks) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checked by TypeScript 7](platform.md#CheckedByTypeScriptSeven) | **held** |  |
| 84 | prove | [Shipments run, evidence given](command-scenarios.md#ShipmentsRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [SHA-256 hashes](platform.md#NodeHashing) | **held** |  |
| 85 | prove | [Each branch classed by what decides it](scenarios.md#BranchesClassed) | — | [The engine is verified](sdlc.md#EngineVerified) via [Static reading](engine.md#StaticAnalysis) | **held** |  |
| 86 | prove | [A library carries kinds](command-scenarios.md#KindsCarried) | — | [The engine is verified](sdlc.md#EngineVerified) via [Project](engine.md#Project) | **held** |  |
| 87 | prove | [The documents write in the decided language](scenarios.md#DocumentWords) | — | [The engine is verified](sdlc.md#EngineVerified) via [Order of versions](packages.md#VersionOrder) | **held** |  |
| 88 | prove | [A body is read and checked](command-scenarios.md#BodiesReadAndChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [tree-sitter in WebAssembly](platform.md#WebTreeSitter) | **held** |  |
| 89 | prove | [A component assembled](command-scenarios.md#ComponentAssembled) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 90 | prove | [What an audience asks is written before the body](scenarios.md#AdmissionWrittenBeforeTheBody) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 91 | prove | [A body amended runs amended](scenarios.md#AmendedBodiesRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 92 | prove | [The rules that guard an entry point are built with it](scenarios.md#GuardsBuiltWithTheEntry) | — | [The engine is verified](sdlc.md#EngineVerified) via [TypeScript writer](typescript.md#TypeScriptWriter) | **held** |  |
| 93 | prove | [A Terraform module is checked](command-scenarios.md#TerraformModulesChecked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Checks of a Terraform module](terraform.md#TerraformChecks) | **held** |  |
| 94 | prove | [An advance, in memory](command-scenarios.md#AdvanceInMemory) | — | [The engine is verified](sdlc.md#EngineVerified) via [The fingerprint of an engine](engine.md#EngineFingerprint) | **held** |  |
| 95 | prove | [The doctor](command-scenarios.md#DoctorAsks) | — | [The engine is verified](sdlc.md#EngineVerified) via [The runs of a project](engine.md#ProjectRuns) | **held** |  |
| 96 | prove | [The manifest written](command-scenarios.md#ManifestWritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages by their local path](platform.md#LocalPaths) | **held** |  |
| 97 | prove | [The packages upgraded](command-scenarios.md#PackagesUpgraded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages by their local path](platform.md#LocalPaths) | **held** |  |
| 98 | prove | [A library released](command-scenarios.md#LibraryReleased) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages from the local registry](platform.md#LocalRegistry) | **held** |  |
| 99 | prove | [The registry filled](command-scenarios.md#RegistryFilled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages from the local registry](platform.md#LocalRegistry) | **held** |  |
| 100 | prove | [A project judges harder, never softer](scenarios.md#JudgingHarder) | — | [The engine is verified](sdlc.md#EngineVerified) via [Judged harder](engine.md#JudgedHarder) | **held** |  |
| 101 | prove | [V8 counts each way](scenarios.md#CountedEachWay) | — | [The engine is verified](sdlc.md#EngineVerified) via [V8's coverage](platform.md#V8Coverage) | **held** |  |
| 102 | prove | [Measured on demand](command-scenarios.md#MeasuredOnDemand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 103 | prove | [A part of a value removed](command-scenarios.md#PartRemoved) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 104 | prove | [Only the parts a project chooses are published](command-scenarios.md#PartsChosenPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 105 | prove | [A compilation given back](scenarios.md#CompilationGivenBack) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 106 | prove | [A node named in a value](scenarios.md#NodesNamedInValues) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 107 | prove | [A seal by a key an amendment declares](scenarios.md#SealByAnAmendedKey) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compiler](engine.md#Compiler) | **held** |  |
| 108 | prove | [Stages shipped in order](command-scenarios.md#StagesShipped) | — | [The engine is verified](sdlc.md#EngineVerified) via [A shipment's pipeline](engine.md#ShipmentPipeline) | **held** |  |
| 109 | prove | [A library's team answers through the compilation](command-scenarios.md#TeamsAnswerTogether) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compilation API](engine.md#CompilationApi) | **held** |  |
| 110 | prove | [The graph as before](scenarios.md#GraphLikeBefore) | — | [The engine is verified](sdlc.md#EngineVerified) via [Compilation API](engine.md#CompilationApi) | **held** |  |
| 111 | prove | [The laws of the kinds hold](scenarios.md#KindLaws) | — | [The engine is verified](sdlc.md#EngineVerified) via [Laws](engine.md#Laws) | **held** |  |
| 112 | prove | [A published value changed](command-scenarios.md#PublishedValueChanged) | — | [The engine is verified](sdlc.md#EngineVerified) via [Lock](engine.md#Lock) | **held** |  |
| 113 | prove | [A command of a library the project chooses](command-scenarios.md#LibraryCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's commands](commands.md#ProjectCommands) | **held** |  |
| 114 | prove | [A command of the project](command-scenarios.md#ProjectCommandRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's commands](commands.md#ProjectCommands) | **held** |  |
| 115 | prove | [The engine's API](command-scenarios.md#EngineApiGiven) | — | [The engine is verified](sdlc.md#EngineVerified) via [Payload](engine.md#PayloadBuilder) | **held** |  |
| 116 | prove | [An advance that stops, or refuses its candidate](command-scenarios.md#AdvanceStopsOrRefuses) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](commands.md#Advance) | **held** |  |
| 117 | prove | [A value amended](command-scenarios.md#ValueAmended) | — | [The engine is verified](sdlc.md#EngineVerified) via [An amendment prepared](commands.md#Amending) | **held** |  |
| 118 | prove | [A node declared](command-scenarios.md#NodeDeclared) | — | [The engine is verified](sdlc.md#EngineVerified) via [Amendments and declarations in place](platform.md#InPlaceSources) | **held** |  |
| 119 | prove | [The packages audited](command-scenarios.md#PackagesAudited) | — | [The engine is verified](sdlc.md#EngineVerified) via [Audit the packages](commands.md#Audit) | **held** |  |
| 120 | prove | [The page delivered](command-scenarios.md#PageDelivered) | — | [The engine is verified](sdlc.md#EngineVerified) via [The names a bundle is led by](delivery.md#NamesLed) | **held** |  |
| 121 | prove | [The example's page, as it assembles it](command-scenarios.md#PageAsTheProjectAssemblesIt) | — | [The engine is verified](sdlc.md#EngineVerified) via [The project's page](commands.md#ProjectPage) | **held** |  |
| 122 | prove | [Evidence brought back](command-scenarios.md#EvidenceBroughtBack) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence of the SDLC](shipping.md#SdlcEvidence) | **held** |  |
| 123 | prove | [Evidence given for someone](command-scenarios.md#EvidenceForSomeone) | — | [The engine is verified](sdlc.md#EngineVerified) via [The actor a name speaks for](commands.md#ActorNamed) | **held** |  |
| 124 | prove | [An adoption recorded](command-scenarios.md#AdoptionRecorded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 125 | prove | [An approval recorded](command-scenarios.md#ApprovalRecorded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Evidence given](commands.md#EvidenceGiving) | **held** |  |
| 126 | prove | [A project repaired](command-scenarios.md#ProjectRepaired) | — | [The engine is verified](sdlc.md#EngineVerified) via [The add-ons of a command the engine keeps](commands.md#AddOns) | **held** |  |
| 127 | prove | [An example's output written again](command-scenarios.md#ExampleOutputRewritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Rewriting an example](commands.md#ExampleRewriting) | **held** |  |
| 128 | prove | [The examples of a project, met](command-scenarios.md#ExamplesMet) | — | [The engine is verified](sdlc.md#EngineVerified) via [Examples](commands.md#Examples) | **held** |  |
| 129 | prove | [A project started](command-scenarios.md#ProjectStarted) | — | [The engine is verified](sdlc.md#EngineVerified) via [A module of references](commands.md#ReferencesModule) | **held** |  |
| 130 | prove | [A project's packages installed where they lie](command-scenarios.md#PackagesInstalledWhereTheyLie) | — | [The engine is verified](sdlc.md#EngineVerified) via [What a project of Trame's repository reads](sdlc.md#ReadAsTheRepositorySays) | **held** |  |
| 131 | prove | [Declarations published](command-scenarios.md#DeclarationsPublished) | — | [The engine is verified](sdlc.md#EngineVerified) via [Publish](commands.md#Publish) | **held** |  |
| 132 | prove | [A program given the person who ships](command-scenarios.md#ProgramsGivenThePerson) | — | [The engine is verified](sdlc.md#EngineVerified) via [Who a program is given](shipping.md#ProgramPerson) | **held** |  |
| 133 | prove | [A component run](command-scenarios.md#ComponentRun) | — | [The engine is verified](sdlc.md#EngineVerified) via [Run a component](commands.md#Run) | **held** |  |
| 134 | prove | [The laws, tested by their command](command-scenarios.md#LawsTested) | — | [The engine is verified](sdlc.md#EngineVerified) via [Test the laws](commands.md#TestKinds) | **held** |  |
| 135 | prove | [Trame's history is read on GitHub](sdlc.md#OurHistoryLinked) | — | [The engine is verified](sdlc.md#EngineVerified) via [Where Trame is on GitHub](sdlc.md#OurPlaceOnGitHub) | **held** |  |
| 136 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [Open the graph page](sdlc.md#OpenTheGraphPage) | **held** |  |
| 137 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 138 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 139 | prove | [The roles are given as the graph gives them](sdlc.md#GivingThePeople) | — | [The engine is verified](sdlc.md#EngineVerified) via [The roles, as the graph gives them on GitHub](sdlc.md#PeopleDecided) | **held** |  |
| 140 | prove | [Accept a candidate](generations.md#AcceptCandidate) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Sort problems by severity](product.md#SeverityOrder) | **held** |  |
| 141 | prove | [Sort problems by severity](product.md#SeverityOrder) | — | [The language serves what it says](sdlc.md#LanguageServed) | **held** |  |
| 142 | prove | [Ship only what holds](shipping.md#ShipOnlyWhatHolds) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Sort problems by severity](product.md#SeverityOrder) | **held** |  |
| 143 | prove | [What belongs to a library](libraries.md#LibraryOfAModule) | — | [The language serves what it says](sdlc.md#LanguageServed) | **held** |  |
| 144 | prove | [A release is settled](libraries.md#ReleaseIsSettled) | — | [The language serves what it says](sdlc.md#LanguageServed) via [What belongs to a library](libraries.md#LibraryOfAModule) | **held** |  |
| 145 | prove | [Answers without crashing](laws.md#AnswersWithoutCrashing) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 146 | prove | [A blocking hole has an owner](laws.md#BlockingHoleHasOwner) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 147 | prove | [The resolution returns only what it is given](laws.md#ClosedResolution) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 148 | prove | [Complete declaration](laws.md#CompleteDeclaration) | — | [The language serves what it says](sdlc.md#LanguageServed) | **held** |  |
| 149 | prove | [Complete declaration of a view](laws.md#CompleteViewDeclaration) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 150 | prove | [A hole says what is wrong by its code](laws.md#HoleHasCode) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 151 | prove | [Produces only the intermediate format](laws.md#IntermediateFormatOnly) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 152 | prove | [Same input, same answer](laws.md#SameInputSameAnswer) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 153 | prove | [The resolution does not depend on the order](laws.md#OrderFree) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 154 | prove | [Without evidence, the status is unknown](laws.md#UnknownWithoutEvidence) | — | [The language serves what it says](sdlc.md#LanguageServed) via [Complete declaration](laws.md#CompleteDeclaration) | **held** |  |
| 155 | deploy | [Advance](commands.md#Advance) | itself | — | **held** | 29 December 2026 by claude  |
| 156 | record | [The next generation](sdlc.md#NextGeneration) | — | — | **unknown** | 29 December 2026 by claude `evidence/shipments/NextGeneration-2026-12-29-92064a7e.json` |

`trame ship NextGeneration --by <name>`

<a id="NpmSet"></a>

## The repository on npm

> **The repository on npm ships: every obligation holds.**

For the target npm; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::held
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The candidate runs on the machine<br/><small>Check</small>"]:::held
  n3["Ask the machine<br/><small>Entry point</small>"]:::held
  n4["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n5["Only commands write<br/><small>Architecture rule</small>"]:::held
  n6["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n7["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
  n8["The described engine compiles the example<br/><small>Scenario</small>"]:::held
  n9["The manifest written<br/><small>Scenario</small>"]:::held
  n10["The packages upgraded<br/><small>Scenario</small>"]:::held
  n11["A library released<br/><small>Scenario</small>"]:::held
  n12["The registry filled<br/><small>Scenario</small>"]:::held
  n13["The repository, brought onto npm<br/><small>Entry point</small>"]:::held
  n14["The repository on npm<br/><small>Shipment</small>"]:::held
  n3 -->|Part of| n1
  n2 -->|Checks| n0
  n2 -->|Run by| n3
  n0 -->|Produced by| n1
  n14 -->|Deployed by| n13
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **held** | 29 December 2026 by claude  |
| 2 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 3 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 4 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 5 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 6 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 7 | prove | [Trame's settings, as std's commands read them](sdlc.md#OurCommandsSettled) | — | [The engine is verified](sdlc.md#EngineVerified) via [How a version is carried across Trame's repository](sdlc.md#OurPropagation) | **held** |  |
| 8 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [Trees on disk](platform.md#DiskTrees) | **held** | passed, 29 December 2026 by claude  |
| 9 | prove | [The described engine compiles the example](scenarios.md#CompileExample) | — | [The engine is verified](sdlc.md#EngineVerified) via [Node paths](platform.md#NodePaths) | **held** |  |
| 10 | prove | [The manifest written](command-scenarios.md#ManifestWritten) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages by their local path](platform.md#LocalPaths) | **held** |  |
| 11 | prove | [The packages upgraded](command-scenarios.md#PackagesUpgraded) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages by their local path](platform.md#LocalPaths) | **held** |  |
| 12 | prove | [A library released](command-scenarios.md#LibraryReleased) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages from the local registry](platform.md#LocalRegistry) | **held** |  |
| 13 | prove | [The registry filled](command-scenarios.md#RegistryFilled) | — | [The engine is verified](sdlc.md#EngineVerified) via [Packages from the local registry](platform.md#LocalRegistry) | **held** |  |
| 14 | deploy | [The repository, brought onto npm](../libs/npm/releases/0.6.0/docs/publication.md#OntoNpm) | itself | — | **held** |  |
| 15 | record | [The repository on npm](sdlc.md#NpmSet) | — | — | **held** |  |

`trame ship NpmSet --by <name>`

<a id="OnNpm"></a>

## On npm

> **On npm does not ship yet: 1 of 2 obligations holds.**

For the target npm; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The npm workflow](sdlc.md#NpmWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The engine<br/><small>Artefact</small>"]:::unknown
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
| 1 | produce | [The engine](sdlc.md#TheEngine) · `src` | — | — | **unknown** | 10 December 2026 by claude  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The engine](sdlc.md#TheEngine) | — | the shipment | **unknown** | 10 December 2026 by claude  |
| 4 | deploy | [Published on npm](../libs/npm/releases/0.6.0/docs/publication.md#PublishOnNpm) | itself | — | **held** |  |
| 5 | record | [On npm](sdlc.md#OnNpm) | — | — | **unknown** |  |

`trame ship OnNpm --by <name>`

<a id="PeopleSet"></a>

## Who holds which role, as the graph gives it

> **Who holds which role, as the graph gives it ships: every obligation holds.**

For the target github; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::held
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["Who holds which role, read from GitHub<br/><small>Check</small>"]:::held
  n3["Read who holds which role<br/><small>Entry point</small>"]:::held
  n4["The candidate runs on the machine<br/><small>Check</small>"]:::held
  n5["Ask the machine<br/><small>Entry point</small>"]:::held
  n6["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n7["Only commands write<br/><small>Architecture rule</small>"]:::held
  n8["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n9["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
  n10["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n11["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n12["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n13["Give the roles the graph gives<br/><small>Entry point</small>"]:::held
  n14["Who holds which role, as the graph gives it<br/><small>Shipment</small>"]:::held
  n5 -->|Part of| n1
  n4 -->|Checks| n0
  n4 -->|Run by| n5
  n0 -->|Produced by| n1
  n9 -->|Verifies| n3
  n9 -->|Verifies| n13
  n9 -->|Depends on| n3
  n9 -->|Depends on| n13
  n2 -->|Run by| n3
  n14 -->|Requires| n2
  n14 -->|Deployed by| n13
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **held** | 29 December 2026 by claude  |
| 2 | check | [Who holds which role, read from GitHub](sdlc.md#PeopleRead) | [Read who holds which role](sdlc.md#ReadThePeople), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 3 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [Who holds which role, read from GitHub](sdlc.md#PeopleRead) | [Read who holds which role](sdlc.md#ReadThePeople), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **held** | passed, 29 December 2026 by claude  |
| 6 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 7 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 8 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 9 | prove | [The roles are given as the graph gives them](sdlc.md#GivingThePeople) | — | [The engine is verified](sdlc.md#EngineVerified) via [Give the roles the graph gives](sdlc.md#GiveThePeople) | **held** |  |
| 10 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [Node process](platform.md#NodeProcess) | **held** | passed, 29 December 2026 by claude  |
| 11 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 12 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 13 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [What the graph page is asked](sdlc.md#GraphPageSelectors) | **held** |  |
| 14 | deploy | [Give the roles the graph gives](sdlc.md#GiveThePeople) | itself | — | **held** |  |
| 15 | record | [Who holds which role, as the graph gives it](sdlc.md#PeopleSet) | — | — | **held** |  |

`trame ship PeopleSet --by <name>`

<a id="RepositorySet"></a>

## The repository as decided

> **The repository as decided does not ship yet: 9 of 10 obligations hold.**

For the target github; its programs are assembled for [Local](architecture.md#Local).

```mermaid
flowchart TB
  n0["The candidate engine<br/><small>Artefact</small>"]:::held
  n1["Trame on the command line<br/><small>Component</small>"]:::neutral
  n2["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
  n3["Read the repository's settings<br/><small>Entry point</small>"]:::held
  n4["The candidate runs on the machine<br/><small>Check</small>"]:::held
  n5["Ask the machine<br/><small>Entry point</small>"]:::held
  n6["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n7["Only commands write<br/><small>Architecture rule</small>"]:::held
  n8["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n9["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
  n10["A generation advanced in one command<br/><small>Scenario</small>"]:::held
  n11["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
  n12["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
  n13["Set the repository's settings<br/><small>Entry point</small>"]:::held
  n14["The repository as decided<br/><small>Shipment</small>"]:::unknown
  n5 -->|Part of| n1
  n4 -->|Checks| n0
  n4 -->|Run by| n5
  n0 -->|Produced by| n1
  n2 -->|Run by| n3
  n14 -->|Requires| n2
  n14 -->|Deployed by| n13
  n9 -->|Verifies| n3
  n9 -->|Verifies| n13
  n9 -->|Depends on| n3
  n9 -->|Depends on| n13
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The candidate engine](sdlc.md#EngineCandidate) · `out/local/trame-cli.ts` | [Trame on the command line](architecture.md#TrameCli) | — | **held** | 29 December 2026 by claude  |
| 2 | check | [The repository is read from GitHub](sdlc.md#RepositoryRead) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **unknown** | passed, 27 December 2026 by claude  |
| 3 | check | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | — | **held** | passed, 29 December 2026 by claude  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [The repository is read from GitHub](sdlc.md#RepositoryRead) | [Read the repository's settings](sdlc.md#ReadTheRepositorySettings), signed by [Trame's maintainers](sdlc.md#Maintainers) | the shipment | **unknown** | passed, 27 December 2026 by claude  |
| 6 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 7 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 8 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 9 | prove | [The repository is set as the graph decides](sdlc.md#SettingTheRepository) | — | [The engine is verified](sdlc.md#EngineVerified) via [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | **held** |  |
| 10 | prove | [The candidate runs on the machine](sdlc.md#CandidateRunsOnTheMachine) | [Ask the machine](commands.md#Doctor), signed by [Trame's maintainers](sdlc.md#Maintainers) | [The engine is verified](sdlc.md#EngineVerified) via [Node process](platform.md#NodeProcess) | **held** | passed, 29 December 2026 by claude  |
| 11 | prove | [A generation advanced in one command](sdlc.md#AdvancedInOneCommand) | — | [The engine is verified](sdlc.md#EngineVerified) via [Advance](sdlc.md#AdvanceAGeneration) | **held** |  |
| 12 | prove | [The roles are given as the graph gives them](sdlc.md#GivingThePeople) | — | [The engine is verified](sdlc.md#EngineVerified) via [The roles, as the graph gives them on GitHub](sdlc.md#PeopleDecided) | **held** |  |
| 13 | prove | [The graph page is opened as a person would](sdlc.md#OpeningTheGraphPage) | — | [The engine is verified](sdlc.md#EngineVerified) via [What the graph page is asked](sdlc.md#GraphPageSelectors) | **held** |  |
| 14 | deploy | [Set the repository's settings](sdlc.md#ApplyTheRepositorySettings) | itself | — | **held** | 19 December 2026 by claude  |
| 15 | record | [The repository as decided](sdlc.md#RepositorySet) | — | — | **unknown** | 19 December 2026 by claude `evidence/shipments/RepositorySet-2026-12-19-35bf7efb.json` |

`trame ship RepositorySet --by <name>`

<a id="RunnersWritten"></a>

## The files that run it elsewhere

> **The files that run it elsewhere does not ship yet: 1 of 4 obligations holds.**

For the target repository.

```mermaid
flowchart TB
  n0["The npm workflow<br/><small>Artefact</small>"]:::unknown
  n1["A workflow of GitHub Actions<br/><small>Syntax element</small>"]:::held
  n2["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
  n3["The site's workflow<br/><small>Artefact</small>"]:::unknown
  n4["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
  n0 -->|Produced by| n1
  n2 -->|Produced by| n1
  n4 -->|Ships| n2
  n4 -->|Ships| n3
  n4 -->|Ships| n0
  n3 -->|Produced by| n1
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The npm workflow](sdlc.md#NpmWorkflow) · `.github/workflows/trame-npm.yml` | [A workflow of GitHub Actions](../ci/releases/0.16.0/docs/github.md#GitHubWorkflow) | — | **unknown** | 28 December 2026 by claude  |
| 2 | produce | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) · `.github/workflows/trame-pull-request.yml` | [A workflow of GitHub Actions](../ci/releases/0.16.0/docs/github.md#GitHubWorkflow) | — | **unknown** | 28 December 2026 by claude  |
| 3 | produce | [The site's workflow](sdlc.md#SiteWorkflow) · `.github/workflows/trame-site.yml` | [A workflow of GitHub Actions](../ci/releases/0.16.0/docs/github.md#GitHubWorkflow) | — | **unknown** | 28 December 2026 by claude  |
| 4 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 5 | prove | [The npm workflow](sdlc.md#NpmWorkflow) | — | the shipment | **unknown** | 28 December 2026 by claude  |
| 6 | prove | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | — | the shipment | **unknown** | 28 December 2026 by claude  |
| 7 | prove | [The site's workflow](sdlc.md#SiteWorkflow) | — | the shipment | **unknown** | 28 December 2026 by claude  |
| 8 | record | [The files that run it elsewhere](sdlc.md#RunnersWritten) | — | — | **unknown** | 28 December 2026 by claude `evidence/shipments/RunnersWritten-2026-12-28-f5429263.json` |

`trame ship RunnersWritten --by <name>`

<a id="SiteOnPages"></a>

## The site on GitHub Pages

> **The site on GitHub Pages does not ship yet: 4 of 5 obligations hold.**

For the target pages; its programs are assembled for [Local](architecture.md#Local).

Run elsewhere by [The site's workflow](sdlc.md#SiteWorkflow), written from this pipeline by trame ship.

```mermaid
flowchart TB
  n0["The repository's site<br/><small>Artefact</small>"]:::unknown
  n1["Make the repository's site<br/><small>Entry point</small>"]:::held
  n2["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
  n3["Only commands write<br/><small>Architecture rule</small>"]:::held
  n4["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
  n5["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
  n0 -->|Produced by| n1
  n5 -->|Ships| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Its steps, one rank per stage: produce, check, prove, deploy, record.*

|  | Stage | Step | Run by | Why | Status | Latest evidence |
|---|---|---|---|---|---|---|
| 1 | produce | [The repository's site](sdlc.md#SiteFiles) · `site` | [Make the repository's site](../std/releases/0.68.0/docs/commands.md#MakeSite) | — | **unknown** |  |
| 2 | prove | The foundations | itself | every shipment: no literal in a body, a sound graph | **held** |  |
| 3 | prove | [The repository's site](sdlc.md#SiteFiles) | — | the shipment | **unknown** |  |
| 4 | prove | [Effects come from the vocabulary](architecture.md#KnownEffects) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 5 | prove | [Only commands write](architecture.md#OnlyCommandsWrite) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 6 | prove | [Rendering does not read the graph](architecture.md#RenderingWithoutGraph) | — | [The rules of the architecture hold](sdlc.md#ArchitectureRuled) | **held** |  |
| 7 | record | [The site on GitHub Pages](sdlc.md#SiteOnPages) | — | — | **unknown** |  |

`trame ship SiteOnPages --by <name>`
