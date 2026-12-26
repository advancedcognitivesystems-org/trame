# Snapshot

*The exact state expected on 26 December 2026, without history: the values in force, without the amendments that produced them.*

## GitHub · Members

### A repository's collaborators on GitHub

Standard · `GitHubCollaborators`

- Maintained by: trame
- Source: GitHub REST API: List repository collaborators (login, role_name; per_page at most 100), Add a repository collaborator (PUT, permission)
- Address: https://docs.github.com/en/rest/collaborators/collaborators
- Constants: { collaborators: { value: /collaborators, meaning: After a repository: its collaborators }, listed: { value: ?per_page=100, meaning: As many as GitHub lists on one page }, login: { value: login, meaning: A collaborator's login }, role: { value: role_name, meaning: The role a collaborator holds, as GitHub names it }, permission: { value: permission, meaning: The permission a collaborator is given } }
- Serves: GitHub, a provider

### A repository's roles on GitHub

Standard · `GitHubRoles`

- Maintained by: trame
- Source: GitHub Docs: Repository roles for an organization (read, triage, write, maintain, admin); REST API: Add a repository collaborator (permission: pull, triage, push, maintain, admin)
- Address: https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization
- Constants: { read: { value: read, meaning: Reads and clones the repository, opens issues and comments }, triage: { value: triage, meaning: Read, and manages issues and pull requests without writing }, write: { value: write, meaning: Triage, and pushes to the repository }, maintain: { value: maintain, meaning: Write, and manages the repository without its sensitive settings }, admin: { value: admin, meaning: Everything, its settings and who may act included }, readGiven: { value: pull, meaning: The word the API takes to give read }, writeGiven: { value: push, meaning: The word the API takes to give write } }
- Serves: GitHub, a provider

### GitHub's members, by its command line

Architecture decision · `MembersByGitHubsCommandLine`

- Decided by: trame
- Context: Who holds which role on a repository is GitHub's to say and to change, with an administrator's token; std's adapters of GitHub call its API by its command line, with the token of whoever runs it.
- Consequences: MembersOnGitHub reads a repository's collaborators and gives a role by gh api; a project chooses it where its people are set, and proves it by a check that reads them.
- Rejected: A client of GitHub's API in the library, a package more to keep safe, and a token for it to find, where gh already holds the person's; Roles taken away when the graph gives none, decided by ghalaax on 24 December: what the graph does not give is said, and taken away by an administrator, apart
- Serves: GitHub, a provider
- Applied by: Members on GitHub, by its command line

### Members on GitHub, by its command line

Implementation · `MembersOnGitHub`

- Owner: trame
- Parameters: { api: std/repository.GitHubRepositoryApi, collaborators: members.GitHubCollaborators, roles: members.GitHubRoles, places: std/repository.IdentityPlaces, cli: std/system.NodeCli, events: std/system.NodeEvents, exit: std/system.ExitStatus, texts: std/algebra.Texts }
- Depends on: A repository's collaborators on GitHub, A repository's roles on GitHub

## GitHub · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: GitHub, a provider

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: GitHub, a provider

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 181
- How it joins the graph: language
- Its path: ../../generations/g181
- Serves: GitHub, a provider

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.4.6
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.4.6
- Serves: GitHub, a provider

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.59.0
- How it joins the graph: library
- Its path: ../../std/releases/0.59.0
- Serves: GitHub, a provider

## GitHub · Product

### GitHub, a provider

Goal · `GitHubAProvider`

- Owner: trame

## GitHub · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-12-26
- What changes: GitHub as a provider: who holds which role on a repository, read from its collaborators and given by GitHub's command line, never taken away (MembersOnGitHub, an add-on of std 0.57.0's PlatformMembers), with GitHub's roles and its collaborators' API
- Fingerprint: 670ec3d823bc4451
- Language: shared
- Serves: GitHub, a provider

## GitHub · SDLC

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: github, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: GitHub, a provider
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/github-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The strategies of GitHub

Artefact · `TheLibrary` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **unknown**

- Owner: trame
- Target: version
- Ships: The strategies of GitHub
- Follows the policy: How a version is made

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: GitHub, a provider

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: GitHub, a provider

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its packages safe, What it states, published

## GitHub · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: GitHub, a provider
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, What libs/npm offers, taken: PublishedFromAMachine

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.10.0
- How it joins the graph: library
- Its path: ../commands/releases/0.10.0
- Serves: GitHub, a provider

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.1
- How it joins the graph: library
- Its path: ../documents/releases/0.9.1
- Serves: GitHub, a provider

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.5.3
- How it joins the graph: library
- Its path: ../npm/releases/0.5.3
- Serves: GitHub, a provider

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### What the libraries offer, taken: ThePageInABrowser

Technical choice · `PageTaken` · **held**

- Decided by: trame
- Context: A project assembles the library's page for its own environment of a browser: what the program asks of the browser is what every browser has.
- In: Browser

### What libs/npm offers, taken: PublishedFromAMachine

Technical choice · `PublishedTaken` · **unknown**

- Decided by: trame
- Context: Each project publishes its own versions: the command reads the project at hand, and asks npm through the source of its origin, npm itself on a machine.
- In: Local

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame
