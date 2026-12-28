# Owners

*What each person must decide, settle or watch on 28 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| trame | 0 | 0 | 4 | 40 |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `shipment-awaits` | To ship: The strategies of GitHub is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The strategies of GitHub](sdlc.md#TheLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [A person's access, asked of GitHub by its command line](access.md#AccessByGitHubsCommandLine) | Architecture decision |  |
| [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) | Implementation |  |
| [Commits that GitHub shows verified](access.md#CommitsVerifiedByTheirAddress) | Architecture decision |  |
| [A person's access on GitHub](access.md#GitHubAccess) | Implementation |  |
| [What the library says of a person's access on GitHub](access.md#GitHubAccessWords) | Message catalog |  |
| [The address GitHub gives an account](access.md#GitHubCommitAddresses) | Standard |  |
| [A token on GitHub's API](access.md#GitHubTokens) | Standard |  |
| [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine) | Implementation |  |
| [The language the library's words are written in.](access.md#WordsLanguage) | Decision |  |
| [A repository's collaborators on GitHub](members.md#GitHubCollaborators) | Standard |  |
| [A repository's roles on GitHub](members.md#GitHubRoles) | Standard |  |
| [GitHub's members, by its command line](members.md#MembersByGitHubsCommandLine) | Architecture decision |  |
| [Members on GitHub, by its command line](members.md#MembersOnGitHub) | Implementation |  |
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [The people of the repository](packages.md#People) | Package |  |
| [std](packages.md#StandardLibrary) | Package |  |
| [GitHub, a provider](product.md#GitHubAProvider) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [Its packages safe](sdlc.md#PackagesSafe) | Obligation |  |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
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
