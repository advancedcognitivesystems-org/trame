# Technical choices

*What answers each port in each environment on 29 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **19 technical choices for 46 ports, in 4 environments**

| Port | Test | On the machine | Local | Browser |
|---|---|---|---|---|
| [The keys a scenario publishes](keys.md#KeysPublishedKept) | [Keys published in memory](keys.md#KeysPublishedHere) | — | — | — |
| [Where keys are published](published.md#PublishedKeys) | [Keys published in memory](keys.md#KeysPublishedHere) | — | — | — |
| [Signatures](seals.md#Signatures) | [Attribution](seals.md#Attribution), [Signed by SSH key](seals.md#SshSignatures) | — | — | — |
| [The checks of seals](seals.md#SealChecks) | [Attribution, checked](seals.md#AttributionCheck), [SSH signatures, checked](seals.md#SshSignatureCheck) | — | — | — |
| [The key at hand](seals.md#SigningKeys) | [The key at hand, in memory](seals.md#KeyInMemory) | [Git's key for signing](seals.md#GitSigningKey) | — | — |
| [The key a scenario gives](seals.md#KeysKept) | [The key at hand, in memory](seals.md#KeyInMemory) | — | — | — |
| [A person's key files](workspace.md#KeyFiles) | [Key files in memory](workspace.md#KeyFilesInMemory) | — | — | — |
| [The key files a scenario keeps.](workspace.md#KeyFilesKept) | [Key files in memory](workspace.md#KeyFilesInMemory) | — | — | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | — | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | — | — | — |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | — | — | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | — |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | — | — | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | — |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | — | — | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere) | — | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [The project of a scenario](../.trame/std/docs/engine.md#ProjectOfTheScenario) | [Which project the scenarios compile](keys.md#TheKeyedProject) | — | — | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | — | — | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | — | — | [GitHub's command line, for runs](../.trame/github/docs/repository.md#GitHubCliRuns) | — |
| [Git's settings where the person works](../.trame/std/docs/repository.md#GitSettings) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | — | — | — |
| [Git's settings, given where the person works](../.trame/std/docs/repository.md#GitSettingsWritten) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | — | — | — |
| [Git's settings a scenario sets](../.trame/std/docs/repository.md#GitSettingsKept) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | — | — | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | — | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [What a person needs on the machine](../.trame/std/docs/tooling.md#PersonNeeds) | [The workspace signs as its person](workspace.md#SignsAsTheirs) | — | — | — |
| [What prepares a person's workspace](../.trame/std/docs/tooling.md#PersonPreparations) | [What a workspace lacks to sign as its person](workspace.md#SigningPrepared) | — | — | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | — | — | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | — | — | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [Played on the project whose people sign](keys.md#PlayedOnTheKeyedProject), [Judged as the language says](scenarios.md#LanguageJudgment), [The key at hand, in memory](scenarios.md#KeyOfTheScenarios), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Git in the scenarios](workspace.md#GitOfTheScenarios), [Key files in the scenarios](workspace.md#KeyFilesOfTheScenarios), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [The language's judgment, in the scenarios](../.trame/github/docs/scenarios.md#JudgedAsTheLanguageSays), [In memory](../.trame/github/docs/scenarios.md#InMemory), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [npm, in memory](../.trame/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../.trame/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](../.trame/npm/docs/scenarios.md#RepositoryInMemory), [In memory](../.trame/std/docs/scenarios.md#InMemory), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [Compiled by the engine that plays them](keys.md#KeysCompiledByTheEngine), [Git's key, read on the machine](scenarios.md#GitsKeyRead), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [GitHub, from a machine](../.trame/github/docs/repository.md#GitHubFromAMachine), [The command, on a real graph](../.trame/npm/docs/scenarios.md#CompiledByTheEngine), [The project of the onboarding's scenario, compiled by the engine that plays it](../.trame/std/docs/scenarios.md#CompiledByTheEngine), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Command](../.trame/std/docs/patterns.md#Command) | **held** | [Keys checked on a machine](published.md#KeysCheckedOnAMachine), [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine), [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [Keys published in the scenarios](keys.md#KeysOfTheScenarios), [Sealed as a project would](scenarios.md#SealedInOrder), [Every way checked](scenarios.md#EveryWayChecked), [What the scenarios ask of a person](workspace.md#NeedsOfTheScenarios), [What prepares a person, in the scenarios](workspace.md#PreparationsOfTheScenarios), [The small project's history](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [The history, on GitHub, in the scenarios](../.trame/github/docs/scenarios.md#HistoryHere), [Asked and prepared, in the scenarios](../.trame/github/docs/scenarios.md#AddressAskedAndPrepared), [gh's login and the keys published, in the scenarios](../.trame/github/docs/scenarios.md#TokenOfGhHere), [npm's source, the one origin of the scenarios](../.trame/npm/docs/scenarios.md#NpmSourceOfTheScenarios), [What join prepares, in the scenarios](../.trame/std/docs/scenarios.md#PreparedInTheScenarios), [The members of the scenarios](../.trame/std/docs/scenarios.md#MembersOfTheScenarios), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## Signatures · Scenarios of the keys

<a id="KeysCompiledByTheEngine"></a>

### Compiled by the engine that plays them

`KeysCompiledByTheEngine` · `src/keys.ts:77` · status: **held**

In the scenarios of the keys, the project at hand is compiled by the engine that plays them, as on a machine by the engine that runs the command.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere) | an implementation |

Context: The command reads the actors the engine compiled: a graph a scenario wrote by hand would check the command against what its author thought the engine gives.

- Decided by: trame
- Chooses: [A project compiled by the engine that plays the scenario](../.trame/std/docs/engine.md#ProjectCompiledHere)
- In: [Test](scenarios.md#Test)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [Played on a graph, published in memory](keys.md#KeysPlayedOnAGraph)

<a id="PlayedOnTheKeyedProject"></a>

### Played on the project whose people sign

`PlayedOnTheKeyedProject` · `src/keys.ts:86` · status: **held**

In the scenarios, the project at hand is the one whose people sign.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The project of a scenario](../.trame/std/docs/engine.md#ProjectOfTheScenario) | [Which project the scenarios compile](keys.md#TheKeyedProject) | a function |

Context: The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.

- Decided by: trame
- Chooses: [Which project the scenarios compile](keys.md#TheKeyedProject)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [Played on a graph, published in memory](keys.md#KeysPlayedOnAGraph)

<a id="KeysOfTheScenarios"></a>

### Keys published in the scenarios

`KeysOfTheScenarios` · `src/keys.ts:95` · status: **held**

In the scenarios, the keys are published where a scenario says.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The keys a scenario publishes](keys.md#KeysPublishedKept), [Where keys are published](published.md#PublishedKeys) | [Keys published in memory](keys.md#KeysPublishedHere) | a function |

Context: GitHub answers only on the network, and its users' keys change: the scenarios say what is published.

- Decided by: trame
- Chooses: [Keys published in memory](keys.md#KeysPublishedHere)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [Played on a graph, published in memory](keys.md#KeysPlayedOnAGraph)

## Signatures · Keys published

<a id="KeysCheckedOnAMachine"></a>

### Keys checked on a machine

`KeysCheckedOnAMachine` · `src/published.ts:130`

The keys command: a project takes it where its commands run, chooses there the places it reads keys at (GitHub's, SigningKeysOnGitHub), and has a check of its shipments run it.

A composition offered: it names no environment, and holds where a choice takes it.

| Port | Answered by | Which is |
|---|---|---|
| the command keys | [Keys](published.md#KeysOfTheActors) | a command of a library |

Context: A key copied wrong into the graph counts no signature, and one its person no longer signs with counts old ones still: the graph alone cannot tell.

- Decided by: trame
- Chooses: [Keys](published.md#KeysOfTheActors)
- Follows: [Command](../.trame/std/docs/patterns.md#Command)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [Keys checked where their people publish them](published.md#KeysCheckedWherePublished)
- Taken by: [The library's keys command](taken.md#KeysCheckedHere)

## Signatures · Scenarios

<a id="LanguageJudgment"></a>

### Judged as the language says

`LanguageJudgment` · `src/scenarios.ts:33` · status: **held**

Where the library's build evaluates, it raises nothing.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | a function |

Context: The library raises nothing the language does not.

- Decided by: trame
- Chooses: [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="SealedInOrder"></a>

### Sealed as a project would

`SealedInOrder` · `src/scenarios.ts:42` · status: **held**

The SSH way first, attribution after, as a project that signs by key chooses them; both checked.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Signatures](seals.md#Signatures) | [Attribution](seals.md#Attribution) | an implementation |
| [Signatures](seals.md#Signatures) | [Signed by SSH key](seals.md#SshSignatures) | an implementation |

Context: A project chooses its ways in order: the scenarios play the order a project that signs by key would choose.

- Decided by: trame
- Chooses: [Signed by SSH key](seals.md#SshSignatures), [Attribution](seals.md#Attribution)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="EveryWayChecked"></a>

### Every way checked

`EveryWayChecked` · `src/scenarios.ts:51` · status: **held**

The checks of each way the library offers.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The checks of seals](seals.md#SealChecks) | [Attribution, checked](seals.md#AttributionCheck) | an implementation |
| [The checks of seals](seals.md#SealChecks) | [SSH signatures, checked](seals.md#SshSignatureCheck) | an implementation |

Context: The engine knows every way: the scenarios check each one.

- Decided by: trame
- Chooses: [Attribution, checked](seals.md#AttributionCheck), [SSH signatures, checked](seals.md#SshSignatureCheck)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="KeyOfTheScenarios"></a>

### The key at hand, in memory

`KeyOfTheScenarios` · `src/scenarios.ts:60` · status: **held**

In the scenarios, the key at hand is the one a scenario gives.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [The key a scenario gives](seals.md#KeysKept), [The key at hand](seals.md#SigningKeys) | [The key at hand, in memory](seals.md#KeyInMemory) | a function |

Context: Signing for real takes ssh-keygen and a person's key: the scenarios say which key is at hand.

- Decided by: trame
- Chooses: [The key at hand, in memory](seals.md#KeyInMemory)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

<a id="GitsKeyRead"></a>

### Git's key, read on the machine

`GitsKeyRead` · `src/scenarios.ts:172` · status: **held**

Where the scenarios read the machine, the key at hand is git's.

In [On the machine](scenarios.md#OnTheMachine):

| Port | Answered by | Which is |
|---|---|---|
| [The key at hand](seals.md#SigningKeys) | [Git's key for signing](seals.md#GitSigningKey) | an implementation |

Context: What git says of the key it signs with differs from one machine to the next: the scenario reads it as it is.

- Decided by: trame
- Chooses: [Git's key for signing](seals.md#GitSigningKey)
- In: [On the machine](scenarios.md#OnTheMachine)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applies: [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns)

## Signatures · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:108` · status: **held**

GitHub merges a pull request once its checks hold, unless it changes what people decided (a lock of the repository's projects): a person merges it then. std's way of merging, chosen where the project's commands run and its workflows are written (std 0.44.0, ci 0.13.0).

In [Local](taken.md#Local):

| Port | Answered by | Which is |
|---|---|---|
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | a function |

Context: 

- Decided by: trame
- Chooses: [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided)
- In: [Local](taken.md#Local)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Applies: [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided)

## Signatures · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:30` · status: **held**

Taken whole in Local, written by trame init.

In [Local](taken.md#Local):

Takes [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command build | [Build](../.trame/commands/docs/commands.md#Build) | a command of a library |
| the command coverage | [Coverage](../.trame/commands/docs/commands.md#Coverage) | a command of a library |
| the command dev | [Dev](../.trame/commands/docs/commands.md#Dev) | a command of a library |
| the command export | [Export](../.trame/commands/docs/commands.md#Export) | a command of a library |
| the command payload | [Payload](../.trame/commands/docs/commands.md#Payload) | a command of a library |
| the command plan | [Plan](../.trame/commands/docs/commands.md#Plan) | a command of a library |
| the command snapshot | [Snapshot](../.trame/commands/docs/commands.md#Snapshot) | a command of a library |
| the command view | [View](../.trame/commands/docs/commands.md#View) | a command of a library |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | an implementation |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal) | a function |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown) | a function |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | a function |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | a function |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | a function |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | a function |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | a function |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | a function |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | an implementation |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | an implementation |
| [The clock](../.trame/std/docs/running.md#TheClock) | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | an implementation |
| [Timers](../.trame/std/docs/running.md#Waiting) | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | an implementation |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | an implementation |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | [The standard output](../.trame/std/docs/running.md#StandardOutput) | an implementation |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | a function |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | an implementation |
| [Project files](../.trame/std/docs/tooling.md#Files) | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | an implementation |

Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax), [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams), [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax), [Figures as text](../.trame/documents/docs/rendering.md#TextFigures), [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax), [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures), [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson), [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary), [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64), [Plan](../.trame/commands/docs/commands.md#Plan), [Build](../.trame/commands/docs/commands.md#Build), [Snapshot](../.trame/commands/docs/commands.md#Snapshot), [View](../.trame/commands/docs/commands.md#View), [Payload](../.trame/commands/docs/commands.md#Payload), [Export](../.trame/commands/docs/commands.md#Export), [Dev](../.trame/commands/docs/commands.md#Dev), [Coverage](../.trame/commands/docs/commands.md#Coverage), [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine), [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine), [The machine's files](../.trame/std/docs/tooling.md#MachineFiles), [The machine's clock](../.trame/std/docs/running.md#MachineClock), [The machine's timers](../.trame/std/docs/running.md#MachineTimers), [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing), [The standard output](../.trame/std/docs/running.md#StandardOutput), [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine)
- Takes: [The commands on a machine](../.trame/commands/docs/compositions.md#CommandsOnAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PageTaken"></a>

### What the libraries offer, taken: ThePageInABrowser

`PageTaken` · `src/taken.ts:36` · status: **held**

Taken whole in Browser, written by trame init.

In [Browser](taken.md#Browser):

Takes [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) | an implementation |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) | an implementation |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) | an implementation |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) | an implementation |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) | an implementation |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) | an implementation |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | a function |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) | an implementation |

Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.

- Decided by: trame
- Chooses: [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage), [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading), [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow), [Local storage](../.trame/documents/docs/browser.md#BrowserMemory), [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed), [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments), [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence), [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression)
- Takes: [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser)
- In: [Browser](taken.md#Browser)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="KeysCheckedHere"></a>

### The library's keys command

`KeysCheckedHere` · `src/taken.ts:43` · status: **held**

The library offers its command and runs it where its commands run, reading no place: the people it names are declared in libs/team, whose keys the projects that choose GitHub's place check.

In [Local](taken.md#Local):

Takes [Keys checked on a machine](published.md#KeysCheckedOnAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command keys | [Keys](published.md#KeysOfTheActors) | a command of a library |

Context: A key copied wrong into the graph counts no signature, and one its person no longer signs with counts old ones still: the graph alone cannot tell.

- Decided by: trame
- Chooses: [Keys](published.md#KeysOfTheActors)
- Takes: [Keys checked on a machine](published.md#KeysCheckedOnAMachine)
- In: [Local](taken.md#Local)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="PublishedTaken"></a>

### What libs/npm offers, taken: PublishedFromAMachine

`PublishedTaken` · `src/taken.ts:60` · status: **unknown**

Taken whole where the commands run: trame npm-publish publishes the newest version the project froze.

In [Local](taken.md#Local):

Takes [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| the command npm-publish | [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm) | a command of a library |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | a function |
| the command npm-trust | [A package's workflow, trusted again](../.trame/npm/docs/publication.md#TrustOnNpm) | a command of a library |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | a function |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | an implementation |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | an implementation |

Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.

- Decided by: trame
- Chooses: [Published on npm](../.trame/npm/docs/publication.md#PublishOnNpm), [A package's workflow, trusted again](../.trame/npm/docs/publication.md#TrustOnNpm), [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry), [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine), [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame), [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary)
- Takes: [Published on npm, from a machine](../.trame/npm/docs/publication.md#PublishedFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)

<a id="GitHubTaken"></a>

### What libs/github offers, taken: GitHubFromAMachine

`GitHubTaken` · `src/taken.ts:66`

Taken whole where the commands run: npm-trust reads the runs of the project's workflows on GitHub.

In [Local](taken.md#Local):

Takes [GitHub, from a machine](../.trame/github/docs/repository.md#GitHubFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | [GitHub's command line, for runs](../.trame/github/docs/repository.md#GitHubCliRuns) | an implementation |

Context: Every library publishes on npm with libs/npm's command, whose npm-trust reads the runs of the library's workflows: on GitHub, by its command line.

- Decided by: trame
- Chooses: [GitHub's command line, for runs](../.trame/github/docs/repository.md#GitHubCliRuns)
- Takes: [GitHub, from a machine](../.trame/github/docs/repository.md#GitHubFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [GitHub taken from its library](taken.md#GitHubTakenFromItsLibrary)

## Signatures · Workspace

<a id="GitOfTheScenarios"></a>

### Git in the scenarios

`GitOfTheScenarios` · `src/workspace.ts:99` · status: **held**

In the scenarios, git's configuration holds what a scenario sets.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Git's settings where the person works](../.trame/std/docs/repository.md#GitSettings), [Git's settings a scenario sets](../.trame/std/docs/repository.md#GitSettingsKept), [Git's settings, given where the person works](../.trame/std/docs/repository.md#GitSettingsWritten) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | a function |

Context: A person's git configuration is theirs, on their machine: the scenarios say what it holds.

- Decided by: trame
- Chooses: [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [A person's workspace signs as them](workspace.md#SignedWhereTheyWork)

<a id="NeedsOfTheScenarios"></a>

### What the scenarios ask of a person

`NeedsOfTheScenarios` · `src/workspace.ts:108` · status: **held**

In the scenarios, what trame doctor --by asks of a person is whether their workspace signs as them.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [What a person needs on the machine](../.trame/std/docs/tooling.md#PersonNeeds) | [The workspace signs as its person](workspace.md#SignsAsTheirs) | a function |

Context: A project that takes SignsAsTheirs chooses it as an add-on of PersonNeeds: the scenario reaches it as such a project does, through the extension point.

- Decided by: trame
- Chooses: [The workspace signs as its person](workspace.md#SignsAsTheirs)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [A person's workspace signs as them](workspace.md#SignedWhereTheyWork)

<a id="KeyFilesOfTheScenarios"></a>

### Key files in the scenarios

`KeyFilesOfTheScenarios` · `src/workspace.ts:349` · status: **held**

In the scenarios, the machine holds the key files a scenario says.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [A person's key files](workspace.md#KeyFiles), [The key files a scenario keeps.](workspace.md#KeyFilesKept) | [Key files in memory](workspace.md#KeyFilesInMemory) | a function |

Context: A person's key files are theirs, on their machine, and ssh-keygen asks them their passphrase: the scenarios say what the machine holds.

- Decided by: trame
- Chooses: [Key files in memory](workspace.md#KeyFilesInMemory)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [A workspace prepared to sign as its person](workspace.md#PreparedToSign)

<a id="PreparationsOfTheScenarios"></a>

### What prepares a person, in the scenarios

`PreparationsOfTheScenarios` · `src/workspace.ts:358` · status: **held**

In the scenarios, what trame join prepares is what a workspace lacks to sign as its person.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [What prepares a person's workspace](../.trame/std/docs/tooling.md#PersonPreparations) | [What a workspace lacks to sign as its person](workspace.md#SigningPrepared) | a function |

Context: A project that takes SigningPrepared chooses it as an add-on of PersonPreparations: the scenario reaches it so.

- Decided by: trame
- Chooses: [What a workspace lacks to sign as its person](workspace.md#SigningPrepared)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applies: [A workspace prepared to sign as its person](workspace.md#PreparedToSign)
