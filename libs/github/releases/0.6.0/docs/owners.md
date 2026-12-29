# Owners

*What each person must decide, settle or watch on 29 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 4 | 93 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `coverage-awaited` | 6 nodes of code a scenario or a rule's cases check, with branches they must run each way, and no measure of what they run that speaks of the code as it is: trame coverage measures it | evidence | trame |  |
| warning | `composition-untaken` | A composition offered that no choice takes: it holds nowhere | [GitHub, from a machine](repository.md#GitHubFromAMachine) | trame |  |
| warning | `shipment-awaits` | To ship: The strategies of GitHub is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The strategies of GitHub](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [A person's access, asked of GitHub by its command line](access.md#AccessByGitHubsCommandLine) | Architecture decision |  |
| [The address a person's commits should carry](access.md#AddressExpected) | Function | **held** |
| [The address of a person's commits, prepared](access.md#AddressPrepared) | Function | **held** |
| [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) | Function | **held** |
| [Commits that GitHub shows verified](access.md#CommitsVerifiedByTheirAddress) | Architecture decision | **held** |
| [A person's access on GitHub](access.md#GitHubAccess) | Implementation |  |
| [What the library says of a person's access on GitHub](access.md#GitHubAccessWords) | Message catalog |  |
| [The address GitHub gives an account](access.md#GitHubCommitAddresses) | Standard |  |
| [GitHub, for a person who joins](access.md#GitHubForJoining) | Port |  |
| [Logins and keys by GitHub's command line](access.md#GitHubLoggingIn) | Standard |  |
| [A token on GitHub's API](access.md#GitHubTokens) | Standard |  |
| [GitHub's users](access.md#GitHubUsers) | Port |  |
| [Joined on GitHub](access.md#JoinedOnGitHub) | Architecture decision | **held** |
| [GitHub, for a person who joins, by its command line](access.md#JoiningByGitHubsCommandLine) | Implementation |  |
| [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub) | Function | **held** |
| [A person's login and token on GitHub, prepared](access.md#LoginPrepared) | Function | **held** |
| [What a signing key is called on GitHub](access.md#SigningKeyTitle) | Decision |  |
| [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine) | Implementation |  |
| [GitHub's users, by its public API](access.md#UsersOfGitHubsApi) | Implementation |  |
| [The language the library's words are written in.](access.md#WordsLanguage) | Decision |  |
| [A repository's collaborators on GitHub](members.md#GitHubCollaborators) | Standard |  |
| [A repository's roles on GitHub](members.md#GitHubRoles) | Standard |  |
| [GitHub's members, by its command line](members.md#MembersByGitHubsCommandLine) | Architecture decision |  |
| [Members on GitHub, by its command line](members.md#MembersOnGitHub) | Implementation |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [Signatures](packages.md#Signatures) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [GitHub, a provider](product.md#GitHubAProvider) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.5.0](releases.md#R0_5_0) | Release |  |
| [GitHub's adapters, in GitHub's library](repository.md#AdaptersOfGitHub) | Architecture decision | **held** |
| [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli) | Implementation |  |
| [The automatic merge, in a session of Claude Code](repository.md#AutoMergeInAClaudeSession) | Implementation |  |
| [GitHub's ways of asking a merge once it holds](repository.md#GitHubAutoMerge) | Standard |  |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | Implementation |  |
| [GitHub's command line](repository.md#GitHubCliRepository) | Implementation |  |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | Implementation |  |
| [GitHub's history of a path](repository.md#GitHubCommitsOfAPath) | Standard |  |
| [GitHub, from a machine](repository.md#GitHubFromAMachine) | Technical choice |  |
| [GitHub's API for pull requests](repository.md#GitHubPullRequestsApi) | Standard |  |
| [GitHub's API for a repository](repository.md#GitHubRepositoryApi) | Standard |  |
| [GitHub's runs, listed and run again](repository.md#GitHubRunsAgain) | Standard |  |
| [GitHub's runs and attestations](repository.md#GitHubRunsCli) | Standard |  |
| [GitHub, taken whole](repository.md#GitHubTakenWhole) | Architecture decision |  |
| [A project's history on GitHub](repository.md#HistoryOnGitHub) | Function | **held** |
| [Where a project is on GitHub](repository.md#PlaceOnGitHubSettings) | Port |  |
| [The address of a person's commits, asked and prepared](scenarios.md#AddressAsGitHubVerifies) | Scenario | **held** |
| [Asked and prepared, in the scenarios](scenarios.md#AddressAskedAndPrepared) | Technical choice | **held** |
| [What the scenario of the address checks](scenarios.md#AddressChecks) | Message catalog |  |
| [A person whose commits GitHub verifies](scenarios.md#AddressSamples) | Decision |  |
| [GitHub's command line in memory](scenarios.md#GitHubHere) | Function | **held** |
| [GitHub's command line, as a scenario keeps it.](scenarios.md#GitHubKept) | Port |  |
| [What the scenario of the history checks](scenarios.md#HistoryChecks) | Message catalog |  |
| [The history, on GitHub, in the scenarios](scenarios.md#HistoryHere) | Technical choice | **held** |
| [A project's history on GitHub](scenarios.md#HistoryOnGitHubPlayed) | Scenario | **held** |
| [Where the scenarios' project is on GitHub](scenarios.md#HistorySamples) | Decision |  |
| [In memory](scenarios.md#InMemory) | Technical choice | **held** |
| [What the scenario of joining on GitHub checks](scenarios.md#JoinChecks) | Message catalog |  |
| [Joined on GitHub, in memory](scenarios.md#JoinedOnGitHubInMemory) | Scenario | **held** |
| [Joined on GitHub, played in memory](scenarios.md#JoiningPlayedInMemory) | Architecture decision | **held** |
| [Someone who joins on GitHub](scenarios.md#JoinSamples) | Decision |  |
| [The language's judgment, in the scenarios](scenarios.md#JudgedAsTheLanguageSays) | Technical choice | **held** |
| [Where the scenarios' project is on GitHub, as its settings say](scenarios.md#PlaceOfTheScenarios) | Function | **held** |
| [Played in memory](scenarios.md#PlayedInMemory) | Architecture decision | **held** |
| [Test](scenarios.md#Test) | Environment |  |
| [gh's login and the keys published, in the scenarios](scenarios.md#TokenOfGhHere) | Technical choice | **held** |
| [GitHub's users in memory](scenarios.md#UsersInMemory) | Function | **held** |
| [The accounts a scenario keeps.](scenarios.md#UsersKept) | Port |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **held** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **held** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The strategies of GitHub](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [npm](taken.md#npmLibrary) | Package |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) | Technical choice | **unknown** |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **unknown** |
