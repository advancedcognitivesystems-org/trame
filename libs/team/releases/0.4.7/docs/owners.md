# Owners

*What each person must decide, settle or watch on 27 December 2026, and what they own.*

| Owner | To decide or settle | Errors | To watch | Owns |
|---|---|---|---|---|
| claude | 0 | 0 | 0 | 3 |
| ghalaax | 0 | 0 | 1 | 9 |
| trame | 0 | 0 | 5 | 31 |

<a id="claude"></a>

## claude

Nothing to decide or watch.

### Owns

| Node | Kind | State |
|---|---|---|
| [Claude on GitHub](people.md#ClaudeOnGitHub) | Amendment | in force |
| [Claude's signing key](people.md#ClaudeSigningKey) | Amendment | in force |
| [Claude's token on GitHub](people.md#ClaudeTokenOnGitHub) | Amendment | in force |

<a id="ghalaax"></a>

## ghalaax

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `amendment-awaits-approval` | Awaits the approval of ghalaax, who answers for “Claude” | [Claude's token on GitHub](people.md#ClaudeTokenOnGitHub) | ghalaax |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [Trame's names, published with libs/npm](npm.md#NamesMovedToNpm) | Repeal | in force |
| [Claude](people.md#Claude) | Actor |  |
| [Claude's login on GitHub, approved by ghalaax, who answers for Claude's actor.](people.md#ClaudeOnGitHubApproved) | Approval |  |
| [Claude's signing key, approved by ghalaax, who answers for Claude's actor.](people.md#ClaudeSigningKeyApproved) | Approval |  |
| [ghalaax](people.md#Ghalaax) | Actor |  |
| [ghalaax's signing key](people.md#GhalaaxSigningKey) | Amendment | in force |
| [ghalaax's signing key, at every date](people.md#GhalaaxSigningKeyAtEveryDate) | Amendment | in force |
| [The runner of GitHub Actions](people.md#GitHubRunner) | Actor |  |
| [Trame's team](people.md#Trame) | Actor |  |

<a id="trame"></a>

## trame

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `shipment-awaits` | To ship: The people of the repository is unknown | [The next version](sdlc.md#NextVersion) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | trame |  |
| warning | `shipment-awaits` | To ship: The pull requests' workflow is unknown | [The files that run it elsewhere](sdlc.md#RunnersWritten) | trame |  |
| warning | `artifact-stale` | Built from code that has changed since, or by another engine than the one pinned: trame ship builds it again | [The people of the repository](sdlc.md#TheLibrary) | trame |  |
| warning | `package-newer` | std 0.63.0 is out, the reference names 0.62.0: trame upgrade std moves it | [std](taken.md#stdLibrary) | trame |  |

### Owns

| Node | Kind | State |
|---|---|---|
| [The library of continuous integration](packages.md#ContinuousIntegration) | Package |  |
| [The judgment](packages.md#Judgment) | Package |  |
| [Trame](packages.md#Language) | Package |  |
| [Who acts is declared once](product.md#DeclaredOnce) | Goal |  |
| [Version 0.1.0](releases.md#R0_1_0) | Release |  |
| [Version 0.2.0](releases.md#R0_2_0) | Release |  |
| [Version 0.3.0](releases.md#R0_3_0) | Release |  |
| [Version 0.4.0](releases.md#R0_4_0) | Release |  |
| [Version 0.4.1](releases.md#R0_4_1) | Release |  |
| [Version 0.4.2](releases.md#R0_4_2) | Release |  |
| [Version 0.4.3](releases.md#R0_4_3) | Release |  |
| [Version 0.4.4](releases.md#R0_4_4) | Release |  |
| [Version 0.4.5](releases.md#R0_4_5) | Release |  |
| [Version 0.4.6](releases.md#R0_4_6) | Release |  |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | Architecture decision | **held** |
| [The next version](sdlc.md#NextVersion) | Shipment | **unknown** |
| [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) | Technical choice | **held** |
| [How a pull request is checked on GitHub](sdlc.md#PullRequestsOnGitHub) | Decision |  |
| [The pull requests' workflow](sdlc.md#PullRequestWorkflow) | Artefact | **unknown** |
| [The files that run it elsewhere](sdlc.md#RunnersWritten) | Shipment | **unknown** |
| [What it states, published](sdlc.md#StatementsPublished) | Obligation |  |
| [The people of the repository](sdlc.md#TheLibrary) | Artefact | **unknown** |
| [How a version is made](sdlc.md#VersionMode) | Policy |  |
| [Browser](taken.md#Browser) | Environment |  |
| [commands](taken.md#commandsLibrary) | Package |  |
| [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken) | Technical choice | **held** |
| [documents](taken.md#documentsLibrary) | Package |  |
| [Local](taken.md#Local) | Environment |  |
| [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken) | Technical choice | **held** |
| [std](taken.md#stdLibrary) | Package |  |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | Architecture decision | **held** |

## unassigned

| Severity | Code | What | Where | Owner | Consequence |
|---|---|---|---|---|---|
| warning | `not-connected-to-root` | Connected to no root (goal, architecture rule) | [Trame's names, published with libs/npm](npm.md#NamesMovedToNpm) | to be assigned |  |
