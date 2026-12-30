# Architecture decisions

*The choices that shape the product without being values, in force on 30 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **10 architecture decisions, 6 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [A person's access, asked of GitHub by its command line](access.md#AccessByGitHubsCommandLine) | unknown | [A person's access on GitHub](access.md#GitHubAccess), [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine) |
| [Commits that GitHub shows verified](access.md#CommitsVerifiedByTheirAddress) | **held** | [The address a person's commits should carry](access.md#AddressExpected), [The address of a person's commits, prepared](access.md#AddressPrepared), [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub), [GitHub's users, by its public API](access.md#UsersOfGitHubsApi) |
| [Joined on GitHub](access.md#JoinedOnGitHub) | **held** | [GitHub, for a person who joins, by its command line](access.md#JoiningByGitHubsCommandLine), [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub), [A person's login and token on GitHub, prepared](access.md#LoginPrepared) |
| [GitHub's members, by its command line](members.md#MembersByGitHubsCommandLine) | unknown | [Members on GitHub, by its command line](members.md#MembersOnGitHub) |
| [GitHub, taken whole](repository.md#GitHubTakenWhole) | unknown | [GitHub, from a machine](repository.md#GitHubFromAMachine) |
| [GitHub's adapters, in GitHub's library](repository.md#AdaptersOfGitHub) | **held** | [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli), [The automatic merge, in a session of Claude Code](repository.md#AutoMergeInAClaudeSession), [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests), [GitHub's command line](repository.md#GitHubCliRepository), [GitHub's command line, for runs](repository.md#GitHubCliRuns), [GitHub, from a machine](repository.md#GitHubFromAMachine), [A project's history on GitHub](repository.md#HistoryOnGitHub), [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) |
| [Played in memory](scenarios.md#PlayedInMemory) | **held** | [Asked and prepared, in the scenarios](scenarios.md#AddressAskedAndPrepared), [The history, on GitHub, in the scenarios](scenarios.md#HistoryHere), [In memory](scenarios.md#InMemory), [The language's judgment, in the scenarios](scenarios.md#JudgedAsTheLanguageSays), [gh's login and the keys published, in the scenarios](scenarios.md#TokenOfGhHere) |
| [Joined on GitHub, played in memory](scenarios.md#JoiningPlayedInMemory) | **held** | [gh's login and the keys published, in the scenarios](scenarios.md#TokenOfGhHere) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What libs/github offers itself, taken: GitHubFromAMachine](taken.md#GitHubTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |

## GitHub · Access

<a id="AccessByGitHubsCommandLine"></a>

### A person's access, asked of GitHub by its command line

`AccessByGitHubsCommandLine` · `src/access.ts:122` · published

What a person's token may do on GitHub is GitHub's to say: its command line asks it with the token, as std's adapters of GitHub do.

Context: Whose a token is, when it ends and what it holds on a repository, only GitHub says: the token's own settings are not readable, but each answer of its API says whose it is and, for a token that ends, when; a repository says what its user may do there.

Consequences: GitHubAccess asks GitHub's API by gh, with the token read where the person's actor says it lives (a file, or gh's own login: TokenOfGitHubsCommandLine), and judges what it says by std's AccessJudged; a project chooses them where its people's commands run, and proves them by a check that runs trame doctor --by.

| Rejected | Why |
|---|---|
| The token's permissions read one by one | GitHub says none of a fine-grained token's permissions: what a repository says its user may do, and the commands that use them, are what tell |
| A client of GitHub's API in the library | a package more to keep safe, where gh already makes the calls |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [A person's access on GitHub](access.md#GitHubAccess), [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine)

<a id="CommitsVerifiedByTheirAddress"></a>

### Commits that GitHub shows verified

`CommitsVerifiedByTheirAddress` · `src/access.ts:248` · status: **held** · published

Decided by ghalaax on 28 December: the address of a person's commits is the one GitHub gives their account, unless their actor declares another.

Context: GitHub shows a commit signed by SSH verified only when the address it carries is one GitHub verifies for the account that holds the key: a commit carrying another address is shown unverified, whatever its signature.

Consequences: CommitAddressOnGitHub reads the address git gives the person's commits where they work (std's GitSettings) and compares it with the one their actor declares (identities.email), or else the one GitHub gives their account (its id and login, read from its public API without a token); it says the line that corrects it.

| Rejected | Why |
|---|---|
| Always declared on the actor | decided by ghalaax on 28 December: GitHub's own address by default, which nobody has to write |
| The account's addresses read by its token | a token that may read them is one more right a person grants, for what GitHub already gives everyone |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub), [The address of a person's commits, prepared](access.md#AddressPrepared), [GitHub's users, by its public API](access.md#UsersOfGitHubsApi), [The address a person's commits should carry](access.md#AddressExpected)

<a id="JoinedOnGitHub"></a>

### Joined on GitHub

`JoinedOnGitHub` · `src/access.ts:403` · status: **held** · published

Decided by ghalaax on 28 December, with trame join: a person's login, token and signing key on GitHub are declared and published as they join.

Context: A person who joins has a login on GitHub and a token, which their actor does not declare yet, and a signing key GitHub does not publish yet: doctor --by says so, line by line.

Consequences: LoginPrepared declares the login gh holds and that the token lives in gh's login, logging in first when gh holds none; KeyPublishedOnGitHub adds the key the person signs with to their account as a signing key, with the token their actor declares (SigningKeyTitle); both by GitHub's command line (JoiningByGitHubsCommandLine), each asked by trame join.

| Rejected | Why |
|---|---|
| A token made by join | a token's rights and end are its person's to choose, on GitHub's site |
| The key published with another's token | a key goes to the account of the person whose token adds it |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [A person's login and token on GitHub, prepared](access.md#LoginPrepared), [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub), [GitHub, for a person who joins, by its command line](access.md#JoiningByGitHubsCommandLine)

## GitHub · Members

<a id="MembersByGitHubsCommandLine"></a>

### GitHub's members, by its command line

`MembersByGitHubsCommandLine` · `src/members.ts:79` · published

Who holds which role on a repository is read and given through GitHub's command line, with the token of whoever runs it, as std's adapters of GitHub do.

Context: Who holds which role on a repository is GitHub's to say and to change, with an administrator's token; std's adapters of GitHub call its API by its command line, with the token of whoever runs it.

Consequences: MembersOnGitHub reads a repository's collaborators and gives a role by gh api; a project chooses it where its people are set, and proves it by a check that reads them.

| Rejected | Why |
|---|---|
| A client of GitHub's API in the library | a package more to keep safe, and a token for it to find, where gh already holds the person's |
| Roles taken away when the graph gives none | decided by ghalaax on 24 December: what the graph does not give is said, and taken away by an administrator, apart |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [Members on GitHub, by its command line](members.md#MembersOnGitHub)

## GitHub · Repository

<a id="GitHubTakenWhole"></a>

### GitHub, taken whole

`GitHubTakenWhole` · `src/repository.ts:340` · published

A project that runs on GitHub takes GitHubFromAMachine where its commands run, and adopts this decision.

Context: libs/npm's composition reads the runs of a project's workflows through std's port Runs and chooses no provider: each project says where its workflows run.

Consequences: A project whose workflows run on GitHub takes GitHubFromAMachine where its commands run, by a choice of its own, and adopts this decision.

| Rejected | Why |
|---|---|
| libs/npm choosing GitHub's runs | libs/npm would depend on libs/github, which takes libs/npm's composition to publish itself |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [GitHub, from a machine](repository.md#GitHubFromAMachine)

<a id="AdaptersOfGitHub"></a>

### GitHub's adapters, in GitHub's library

`AdaptersOfGitHub` · `src/repository.ts:353` · status: **held** · published

Decided by ghalaax on 29 December: std's adapters of GitHub moved here, std keeping the ports.

Context: std held GitHub's API and command line beside its ports: every project read GitHub's words through std, and another forge would have been a second provider in the same library.

Consequences: libs/github holds GitHub's adapters of std's ports (GitHubCliRepository, GitHubCliPullRequests, AutoMergeByGitHubCli, AutoMergeInAClaudeSession, GitHubCliRuns, HistoryOnGitHub) and the standards they cite; std keeps the ports and their realizations in memory, and a project chooses the adapters from libs/github where it runs.

| Rejected | Why |
|---|---|
| std re-exporting them for a version | decided by ghalaax on 29 December: every project of the repository moved at once |
| The pure ones left in std | decided by ghalaax on 29 December: what speaks GitHub's words is GitHub's library's |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [GitHub's command line](repository.md#GitHubCliRepository), [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests), [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli), [The automatic merge, in a session of Claude Code](repository.md#AutoMergeInAClaudeSession), [GitHub's command line, for runs](repository.md#GitHubCliRuns), [A project's history on GitHub](repository.md#HistoryOnGitHub), [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings), [GitHub, from a machine](repository.md#GitHubFromAMachine)

## GitHub · Scenarios

<a id="PlayedInMemory"></a>

### Played in memory

`PlayedInMemory` · `src/scenarios.ts:153` · status: **held** · published

GitHub answers only on the network, and a person's git is theirs: the scenarios say both.

Context: GitHub's API answers only on the network, and its accounts are other people's; a person's git configuration is theirs, on their machine.

Consequences: The scenarios choose UsersInMemory and std's GitSettingsInMemory in Test, and reach doctor's and join's add-ons through their extension points, as a project that takes them does.

| Rejected | Why |
|---|---|
| GitHub's API in the scenarios | a build would need the network, and its answers would change with GitHub |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [The language's judgment, in the scenarios](scenarios.md#JudgedAsTheLanguageSays), [In memory](scenarios.md#InMemory), [Asked and prepared, in the scenarios](scenarios.md#AddressAskedAndPrepared), [gh's login and the keys published, in the scenarios](scenarios.md#TokenOfGhHere), [The history, on GitHub, in the scenarios](scenarios.md#HistoryHere)

<a id="JoiningPlayedInMemory"></a>

### Joined on GitHub, played in memory

`JoiningPlayedInMemory` · `src/scenarios.ts:337` · status: **held** · published

Decided on 28 December: what join prepares on GitHub is played on gh as a scenario keeps it.

Context: Logging in, whose a token is and adding a key are GitHub's, on the network, and the person's, at their terminal.

Consequences: The scenarios choose GitHubHere for gh's login and command line, libs/signatures' KeyInMemory and KeysPublishedHere for the key at hand and the keys published.

| Rejected | Why |
|---|---|
| gh in the scenarios | a build would log someone in on GitHub |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [gh's login and the keys published, in the scenarios](scenarios.md#TokenOfGhHere)

## GitHub · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:88` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## GitHub · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:72` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken), [What libs/github offers itself, taken: GitHubFromAMachine](taken.md#GitHubTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole, under Trame's names](../.trame/npm/docs/publication.md#PublishedUnderTrameNames)
