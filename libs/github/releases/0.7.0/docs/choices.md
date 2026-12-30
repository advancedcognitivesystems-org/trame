# Technical choices

*What answers each port in each environment on 30 December 2026: a technical choice says what it chooses, where, the patterns it follows, why, and what it rejected. The code that uses a port never names what answers it.*

> **11 technical choices for 48 ports, in 3 environments**

| Port | Test | Local | Browser |
|---|---|---|---|
| [GitHub's users](access.md#GitHubUsers) | [GitHub's users in memory](scenarios.md#UsersInMemory) | — | — |
| [GitHub, for a person who joins](access.md#GitHubForJoining) | [GitHub's command line in memory](scenarios.md#GitHubHere) | — | — |
| [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) | [Where the scenarios' project is on GitHub, as its settings say](scenarios.md#PlaceOfTheScenarios) | — | — |
| [The accounts a scenario keeps.](scenarios.md#UsersKept) | [GitHub's users in memory](scenarios.md#UsersInMemory) | — | — |
| [GitHub's command line, as a scenario keeps it.](scenarios.md#GitHubKept) | [GitHub's command line in memory](scenarios.md#GitHubHere) | — | — |
| [Window of the page](../.trame/documents/docs/browser.md#PageWindow) | — | — | [The browser's window](../.trame/documents/docs/browser.md#BrowserWindow) |
| [Memory of the page](../.trame/documents/docs/browser.md#PageMemory) | — | — | [Local storage](../.trame/documents/docs/browser.md#BrowserMemory) |
| [Feed of the graph](../.trame/documents/docs/browser.md#GraphFeed) | — | — | [The globals of the page, and trame dev](../.trame/documents/docs/browser.md#BrowserFeed) |
| [Amendments from the page](../.trame/documents/docs/browser.md#PageAmendments) | — | — | [Amendments sent to trame dev](../.trame/documents/docs/browser.md#BrowserAmendments) |
| [Evidence from the page](../.trame/documents/docs/browser.md#PageEvidence) | — | — | [Evidence sent to trame dev](../.trame/documents/docs/browser.md#BrowserEvidence) |
| [Decompression](../.trame/documents/docs/browser.md#Decompression) | — | — | [The browser's gzip](../.trame/documents/docs/browser.md#BrowserDecompression) |
| [The language of the documents](../.trame/documents/docs/language.md#DocumentLanguage) | — | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) | [In the language decided](../.trame/documents/docs/language.md#InTheDecidedLanguage) |
| [Packing the graph](../.trame/documents/docs/page.md#GraphPacking) | — | [gzip, in base64](../.trame/documents/docs/page.md#GzipInBase64) | — |
| [The page's style sheets](../.trame/documents/docs/page.md#PageSheets) | — | [Style sheets beside the library](../.trame/documents/docs/page.md#SheetsBesideTheLibrary) | — |
| [Syntax of the documents written as files](../.trame/documents/docs/rendering.md#FileSyntax) | — | [Markdown writer](../.trame/documents/docs/rendering.md#MarkdownSyntax) | — |
| [Syntax of the terminal](../.trame/documents/docs/rendering.md#TerminalSyntax) | — | [Plain text writer](../.trame/documents/docs/rendering.md#PlainTextSyntax) | — |
| [Figures of the documents written as files](../.trame/documents/docs/rendering.md#FileFigures) | — | [Mermaid diagrams](../.trame/documents/docs/rendering.md#MermaidDiagrams) | — |
| [Figures of the terminal](../.trame/documents/docs/rendering.md#TerminalFigures) | — | [Figures as text](../.trame/documents/docs/rendering.md#TextFigures) | — |
| [Syntax of the page](../.trame/documents/docs/rendering.md#PageSyntax) | — | [HTML writer](../.trame/documents/docs/rendering.md#HtmlSyntax) | — |
| [Figures of the page](../.trame/documents/docs/rendering.md#PageFigures) | — | [Figures in SVG](../.trame/documents/docs/rendering.md#SvgFigures) | — |
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | — | — |
| [The versions a project froze](../.trame/npm/docs/publication.md#FrozenVersions) | — | [A library's releases](../.trame/npm/docs/publication.md#ReleasesOfALibrary) | — |
| [The names on npm](../.trame/npm/docs/registry.md#NpmNames) | — | [Trame's names](../.trame/npm/docs/registry.md#NamesOfTrame) | — |
| [npm's command line](../.trame/npm/docs/registry.md#NpmCli) | — | [npm on the machine](../.trame/npm/docs/registry.md#NpmOnTheMachine) | — |
| [The keys a scenario publishes](../.trame/signatures/docs/keys.md#KeysPublishedKept) | [Keys published in memory](../.trame/signatures/docs/keys.md#KeysPublishedHere) | — | — |
| [Where keys are published](../.trame/signatures/docs/published.md#PublishedKeys) | [Keys published in memory](../.trame/signatures/docs/keys.md#KeysPublishedHere) | — | — |
| [The key at hand](../.trame/signatures/docs/seals.md#SigningKeys) | [The key at hand, in memory](../.trame/signatures/docs/seals.md#KeyInMemory) | — | — |
| [The key a scenario gives](../.trame/signatures/docs/seals.md#KeysKept) | [The key at hand, in memory](../.trame/signatures/docs/seals.md#KeyInMemory) | — | — |
| [The project at hand](../.trame/std/docs/engine.md#TheProject) | — | [The project the engine prepared](../.trame/std/docs/engine.md#ProjectInTheEngine) | — |
| [Reading a language](../.trame/std/docs/engine.md#LanguageReading) | — | [Read by the engine](../.trame/std/docs/engine.md#ReadByTheEngine) | — |
| [Loading of a page](../.trame/std/docs/platform.md#PageLoading) | — | — | [The browser loads the page](../.trame/std/docs/platform.md#BrowserLoading) |
| [How a pull request is merged](../.trame/std/docs/repository.md#Merging) | — | [Merged once it holds, unless people decided](../.trame/std/docs/repository.md#MergedUnlessDecided) | — |
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | — | [GitHub's command line, for runs](repository.md#GitHubCliRuns) | — |
| [Where a token lives](../.trame/std/docs/repository.md#TokenPlaces) | [GitHub's command line in memory](scenarios.md#GitHubHere) | — | — |
| [Git's settings where the person works](../.trame/std/docs/repository.md#GitSettings) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | — | — |
| [Git's settings, given where the person works](../.trame/std/docs/repository.md#GitSettingsWritten) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | — | — |
| [Git's settings a scenario sets](../.trame/std/docs/repository.md#GitSettingsKept) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | — | — |
| [The clock](../.trame/std/docs/running.md#TheClock) | — | [The machine's clock](../.trame/std/docs/running.md#MachineClock) | — |
| [Timers](../.trame/std/docs/running.md#Waiting) | — | [The machine's timers](../.trame/std/docs/running.md#MachineTimers) | — |
| [Serving HTTP](../.trame/std/docs/running.md#HttpServing) | — | [A server of Node.js](../.trame/std/docs/running.md#NodeHttpServing) | — |
| [Printing as it goes](../.trame/std/docs/running.md#LinesPrinted) | — | [The standard output](../.trame/std/docs/running.md#StandardOutput) | — |
| [Commands of a program](../.trame/std/docs/tooling.md#ProgramCommands) | — | [Commands run in the engine](../.trame/std/docs/tooling.md#CommandsInTheEngine) | — |
| [Formats of an answer](../.trame/std/docs/tooling.md#AnswerFormats) | — | [Documents at a terminal](../.trame/documents/docs/rendering.md#AnswersAtATerminal), [Documents in Markdown](../.trame/documents/docs/rendering.md#AnswersInMarkdown), [Documents in JSON](../.trame/std/docs/tooling.md#AnswersInJson) | — |
| [What a person needs on the machine](../.trame/std/docs/tooling.md#PersonNeeds) | [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) | — | — |
| [What prepares a person's workspace](../.trame/std/docs/tooling.md#PersonPreparations) | [The address of a person's commits, prepared](access.md#AddressPrepared), [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub), [A person's login and token on GitHub, prepared](access.md#LoginPrepared) | — | — |
| [Where the earlier versions are read](../.trame/std/docs/tooling.md#EarlierVersions) | [A project's history on GitHub](repository.md#HistoryOnGitHub) | — | — |
| [Project files](../.trame/std/docs/tooling.md#Files) | — | [The machine's files](../.trame/std/docs/tooling.md#MachineFiles) | — |
| [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | — | [Packages from npm](../.trame/npm/docs/registry.md#NpmRegistry) | — |

| Pattern | Status | Followed by |
|---|---|---|
| [Strategy](../.trame/std/docs/patterns.md#Strategy) | **held** | [The language's judgment, in the scenarios](scenarios.md#JudgedAsTheLanguageSays), [In memory](scenarios.md#InMemory), [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging), [Played on a small project](../.trame/commands/docs/scenarios.md#PlayedOnASmallProject), [Files in Markdown, the terminal in text](../.trame/commands/docs/scenarios.md#DocumentsAsFiles), [Figures in Mermaid and in text](../.trame/commands/docs/scenarios.md#FiguresOfTheDocuments), [In the language libs/documents decided](../.trame/commands/docs/scenarios.md#DocumentsLanguage), [The page, as a project makes it](../.trame/commands/docs/scenarios.md#PageAsAProjectMakesIt), [Where the small project is, on GitHub](../.trame/commands/docs/scenarios.md#TheSmallProjectPlaced), [In the language decided](../.trame/documents/docs/compositions.md#DocumentsInTheirLanguage), [Documents in their syntaxes](../.trame/documents/docs/compositions.md#DocumentsInTheirSyntaxes), [The scenarios' language](../.trame/documents/docs/scenarios.md#InTheScenariosLanguage), [Files in Markdown](../.trame/documents/docs/scenarios.md#FilesInMarkdown), [Figures in Mermaid](../.trame/documents/docs/scenarios.md#FiguresInMermaid), [The terminal in text](../.trame/documents/docs/scenarios.md#TerminalInText), [Figures at a terminal, as text](../.trame/documents/docs/scenarios.md#TerminalFiguresAsText), [The page in HTML](../.trame/documents/docs/scenarios.md#PageInHtml), [The page's figures in SVG](../.trame/documents/docs/scenarios.md#PageFiguresDrawn), [Judged as the language says](../.trame/judgment/docs/scenarios.md#LanguageJudgment), [Judged strictly](../.trame/judgment/docs/scenarios.md#StrictJudgment), [npm, in memory](../.trame/npm/docs/scenarios.md#NpmOfTheScenarios), [Played on the small project](../.trame/npm/docs/scenarios.md#PlayedOnTheReleasedProject), [The repository's projects, run in memory](../.trame/npm/docs/scenarios.md#RepositoryInMemory), [Played on the project whose people sign](../.trame/signatures/docs/keys.md#PlayedOnTheKeyedProject), [Judged as the language says](../.trame/signatures/docs/scenarios.md#LanguageJudgment), [The key at hand, in memory](../.trame/signatures/docs/scenarios.md#KeyOfTheScenarios), [Git in the scenarios](../.trame/signatures/docs/workspace.md#GitOfTheScenarios), [Key files in the scenarios](../.trame/signatures/docs/workspace.md#KeyFilesOfTheScenarios), [In memory](../.trame/std/docs/scenarios.md#InMemory), [The scenarios' settings](../.trame/std/docs/scenarios.md#ScenarioSettings), [Each way of merging where it is played](../.trame/std/docs/scenarios.md#ByAPersonPlayed), [Merged when it holds, where it is played](../.trame/std/docs/scenarios.md#WhenItHoldsPlayed) |
| [Adapter](../.trame/std/docs/patterns.md#Adapter) | **held** | [GitHub, from a machine](repository.md#GitHubFromAMachine), [Compiled by the engine that plays them](../.trame/commands/docs/scenarios.md#CompiledByTheEngine), [The page's files and its reading, as on a machine](../.trame/commands/docs/scenarios.md#PageFilesAsOnAMachine), [Waiting as a person would](../.trame/commands/docs/scenarios.md#WaitingOnTheMachine), [The small project, served](../.trame/commands/docs/scenarios.md#ServedFromTheSmallProject), [The page made on a machine](../.trame/documents/docs/compositions.md#ThePageOnAMachine), [The page in a browser](../.trame/documents/docs/compositions.md#ThePageInABrowser), [Read by the engine](../.trame/documents/docs/scenarios.md#LanguagesRead), [Style sheets read beside the library](../.trame/documents/docs/scenarios.md#SheetsRead), [The command, on a real graph](../.trame/npm/docs/scenarios.md#CompiledByTheEngine), [Compiled by the engine that plays them](../.trame/signatures/docs/keys.md#KeysCompiledByTheEngine), [Git's key, read on the machine](../.trame/signatures/docs/scenarios.md#GitsKeyRead), [The project of the onboarding's scenario, compiled by the engine that plays it](../.trame/std/docs/scenarios.md#CompiledByTheEngine), [Waiting on the machine](../.trame/std/docs/scenarios.md#WaitingAsAPersonWould), [Read by the engine that builds](../.trame/std/docs/scenarios.md#ReadInTheEngine) |
| [Plugin](../.trame/std/docs/patterns.md#Plugin) | **held** | [The history, on GitHub, in the scenarios](scenarios.md#HistoryHere), [Asked and prepared, in the scenarios](scenarios.md#AddressAskedAndPrepared), [gh's login and the keys published, in the scenarios](scenarios.md#TokenOfGhHere), [The small project's history](../.trame/commands/docs/scenarios.md#HistoryOfTheSmallProject), [Answers in every format](../.trame/documents/docs/compositions.md#AnswersInEveryFormat), [The formats of the answers](../.trame/documents/docs/scenarios.md#FormatsOfTheAnswers), [npm's source, the one origin of the scenarios](../.trame/npm/docs/scenarios.md#NpmSourceOfTheScenarios), [Keys published in the scenarios](../.trame/signatures/docs/keys.md#KeysOfTheScenarios), [Sealed as a project would](../.trame/signatures/docs/scenarios.md#SealedInOrder), [Every way checked](../.trame/signatures/docs/scenarios.md#EveryWayChecked), [What the scenarios ask of a person](../.trame/signatures/docs/workspace.md#NeedsOfTheScenarios), [What prepares a person, in the scenarios](../.trame/signatures/docs/workspace.md#PreparationsOfTheScenarios), [What join prepares, in the scenarios](../.trame/std/docs/scenarios.md#PreparedInTheScenarios), [The members of the scenarios](../.trame/std/docs/scenarios.md#MembersOfTheScenarios), [The formats of the scenarios](../.trame/std/docs/scenarios.md#FormatsOfTheScenarios), [The scenarios' history](../.trame/std/docs/scenarios.md#HistoryOfTheScenarios) |

## GitHub · Repository

<a id="GitHubFromAMachine"></a>

### GitHub, from a machine

`GitHubFromAMachine` · `src/repository.ts:327`

What a project reads of GitHub where its commands run, as libs/github composes it (0.6.0): the runs of its workflows, by GitHub's command line, which npm-trust reads.

A composition offered: it names no environment, and holds where a choice takes it.

| Port | Answered by | Which is |
|---|---|---|
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | [GitHub's command line, for runs](repository.md#GitHubCliRuns) | an implementation |

Context: Every library publishes on npm with libs/npm's command, whose npm-trust reads the runs of the library's workflows: on GitHub, by its command line.

| Rejected | Why |
|---|---|
| The choice written by each project | the same adapter everywhere, copied, to keep in step with the library by hand |

- Decided by: trame
- Chooses: [GitHub's command line, for runs](repository.md#GitHubCliRuns)
- Follows: [Adapter](../.trame/std/docs/patterns.md#Adapter)
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applies: [GitHub's adapters, in GitHub's library](repository.md#AdaptersOfGitHub), [GitHub, taken whole](repository.md#GitHubTakenWhole)
- Taken by: [What libs/github offers itself, taken: GitHubFromAMachine](taken.md#GitHubTaken)

## GitHub · Scenarios

<a id="JudgedAsTheLanguageSays"></a>

### The language's judgment, in the scenarios

`JudgedAsTheLanguageSays` · `src/scenarios.ts:36` · status: **held**

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Hardening](../.trame/judgment/docs/hardening.md#Hardening) | [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays) | a function |

Context: 

- Decided by: trame
- Chooses: [As the language says](../.trame/judgment/docs/hardening.md#AsTheLanguageSays)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applies: [Played in memory](scenarios.md#PlayedInMemory)

<a id="InMemory"></a>

### In memory

`InMemory` · `src/scenarios.ts:132` · status: **held**

In the scenarios, GitHub's accounts, its command line, git's configuration, the key at hand and the keys published are what a scenario says; doctor asks the address of the commits, join prepares it, with the login and the key.

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) | [Where the scenarios' project is on GitHub, as its settings say](scenarios.md#PlaceOfTheScenarios) | a function |
| [GitHub's users](access.md#GitHubUsers), [The accounts a scenario keeps.](scenarios.md#UsersKept) | [GitHub's users in memory](scenarios.md#UsersInMemory) | a function |
| [The key a scenario gives](../.trame/signatures/docs/seals.md#KeysKept), [The key at hand](../.trame/signatures/docs/seals.md#SigningKeys) | [The key at hand, in memory](../.trame/signatures/docs/seals.md#KeyInMemory) | a function |
| [Git's settings where the person works](../.trame/std/docs/repository.md#GitSettings), [Git's settings a scenario sets](../.trame/std/docs/repository.md#GitSettingsKept), [Git's settings, given where the person works](../.trame/std/docs/repository.md#GitSettingsWritten) | [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory) | a function |

Context: 

- Decided by: trame
- Chooses: [GitHub's users in memory](scenarios.md#UsersInMemory), [Git's settings in memory](../.trame/std/docs/repository.md#GitSettingsInMemory), [The key at hand, in memory](../.trame/signatures/docs/seals.md#KeyInMemory), [Where the scenarios' project is on GitHub, as its settings say](scenarios.md#PlaceOfTheScenarios)
- In: [Test](scenarios.md#Test)
- Follows: [Strategy](../.trame/std/docs/patterns.md#Strategy)
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applies: [Played in memory](scenarios.md#PlayedInMemory)

<a id="HistoryHere"></a>

### The history, on GitHub, in the scenarios

`HistoryHere` · `src/scenarios.ts:137` · status: **held**

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [Where the earlier versions are read](../.trame/std/docs/tooling.md#EarlierVersions) | [A project's history on GitHub](repository.md#HistoryOnGitHub) | a function |

Context: 

- Decided by: trame
- Chooses: [A project's history on GitHub](repository.md#HistoryOnGitHub)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applies: [Played in memory](scenarios.md#PlayedInMemory)

<a id="AddressAskedAndPrepared"></a>

### Asked and prepared, in the scenarios

`AddressAskedAndPrepared` · `src/scenarios.ts:142` · status: **held**

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [What prepares a person's workspace](../.trame/std/docs/tooling.md#PersonPreparations) | [The address of a person's commits, prepared](access.md#AddressPrepared) | a function |
| [What a person needs on the machine](../.trame/std/docs/tooling.md#PersonNeeds) | [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) | a function |
| [What prepares a person's workspace](../.trame/std/docs/tooling.md#PersonPreparations) | [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub) | a function |
| [What prepares a person's workspace](../.trame/std/docs/tooling.md#PersonPreparations) | [A person's login and token on GitHub, prepared](access.md#LoginPrepared) | a function |

Context: 

- Decided by: trame
- Chooses: [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub), [The address of a person's commits, prepared](access.md#AddressPrepared), [A person's login and token on GitHub, prepared](access.md#LoginPrepared), [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applies: [Played in memory](scenarios.md#PlayedInMemory)

<a id="TokenOfGhHere"></a>

### gh's login and the keys published, in the scenarios

`TokenOfGhHere` · `src/scenarios.ts:147` · status: **held**

In [Test](scenarios.md#Test):

| Port | Answered by | Which is |
|---|---|---|
| [GitHub, for a person who joins](access.md#GitHubForJoining), [GitHub's command line, as a scenario keeps it.](scenarios.md#GitHubKept), [Where a token lives](../.trame/std/docs/repository.md#TokenPlaces) | [GitHub's command line in memory](scenarios.md#GitHubHere) | a function |
| [The keys a scenario publishes](../.trame/signatures/docs/keys.md#KeysPublishedKept), [Where keys are published](../.trame/signatures/docs/published.md#PublishedKeys) | [Keys published in memory](../.trame/signatures/docs/keys.md#KeysPublishedHere) | a function |

Context: 

- Decided by: trame
- Chooses: [GitHub's command line in memory](scenarios.md#GitHubHere), [Keys published in memory](../.trame/signatures/docs/keys.md#KeysPublishedHere)
- In: [Test](scenarios.md#Test)
- Follows: [Plugin](../.trame/std/docs/patterns.md#Plugin)
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applies: [Joined on GitHub, played in memory](scenarios.md#JoiningPlayedInMemory), [Played in memory](scenarios.md#PlayedInMemory)

## GitHub · SDLC

<a id="OurWayOfMerging"></a>

### Merged once it holds, unless people decided

`OurWayOfMerging` · `src/sdlc.ts:82` · status: **held**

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

## GitHub · What it takes

<a id="CommandsTaken"></a>

### What the libraries offer, taken: CommandsOnAMachine

`CommandsTaken` · `src/taken.ts:42` · status: **held**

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

`PageTaken` · `src/taken.ts:48` · status: **held**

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

### What libs/github offers itself, taken: GitHubFromAMachine

`GitHubTaken` · `src/taken.ts:66`

Taken whole where the commands run: npm-trust reads the runs of the library's workflows on GitHub (0.6.0).

In [Local](taken.md#Local):

Takes [GitHub, from a machine](repository.md#GitHubFromAMachine), and what it chooses:

| Port | Answered by | Which is |
|---|---|---|
| [The runs of a repository](../.trame/std/docs/repository.md#Runs) | [GitHub's command line, for runs](repository.md#GitHubCliRuns) | an implementation |

Context: Every library publishes on npm with libs/npm's command, whose npm-trust reads the runs of the library's workflows: on GitHub, by its command line.

- Decided by: trame
- Chooses: [GitHub's command line, for runs](repository.md#GitHubCliRuns)
- Takes: [GitHub, from a machine](repository.md#GitHubFromAMachine)
- In: [Local](taken.md#Local)
- Applies: [Taken from the libraries](taken.md#TakenFromTheLibraries)
