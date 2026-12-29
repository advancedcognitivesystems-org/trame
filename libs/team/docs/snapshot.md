# Snapshot

*The exact state expected on 29 December 2026, without history: the values in force, without the amendments that produced them.*

## Team · Packages

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Who acts is declared once

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Who acts is declared once

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 189
- How it joins the graph: language
- Where it comes from: path
- Its path: ../../generations/g189
- Serves: Who acts is declared once

## Team · People

### Claude

Actor · `Claude`

- Owner: ghalaax
- Handle: claude
- What it is: agent
- Identities: github, advancedcognitivesystems-ai
- Public key: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIPtIhfXmTr4KEQedTUlsv8Lg1LmBpi/PnKcOjicDL6aS
- Token: { github: { at: .config/claude-github/token, lives: file, until: 2027-12-22 } }
- Serves: Who acts is declared once

### ghalaax

Actor · `Ghalaax`

- Owner: ghalaax
- Handle: ghalaax
- What it is: person
- Identities: github, ghalaax
- Public key: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIKEEgyk7vKap024NmuRCYuukgzECCLmTpdz/xt3my8pu
- Token: { github: { lives: gh } }
- Serves: Who acts is declared once

### The runner of GitHub Actions

Actor · `GitHubRunner`

- Owner: ghalaax
- Handle: github-actions
- What it is: machine
- Identities: github, github-actions[bot]
- Serves: Who acts is declared once

### Trame's team

Actor · `Trame`

- Owner: ghalaax
- Handle: trame
- What it is: team
- Members: ghalaax, Claude
- Serves: Who acts is declared once

## Team · Product

### Who acts is declared once

Goal · `DeclaredOnce`

- Owner: trame

## Team · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-11-20
- What changes: Who works on Trame's repository, declared once (C4): ghalaax, a person; Claude, an agent; the runner of GitHub Actions, a machine; trame, the team of ghalaax and Claude
- Fingerprint: c5d2496591cc61d5
- Language: shared
- Serves: Who acts is declared once

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: d7a932f939a416a2
- Language: shared
- Serves: Who acts is declared once

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-16
- What changes: How the company calls its packages on npm: a catalog the projects read
- Fingerprint: ecffbf6f84ccd58f
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-16
- What changes: Trame's names on npm moved to libs/npm, published with it: the catalog here is repealed, the people stay
- Fingerprint: 4c979f969661b67a
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.1

Release · `R0_4_1`

- Released by: trame
- Version: 0.4.1
- Released on: 2026-12-23
- What changes: ghalaax declares the key he signs with
- Fingerprint: 8232d822903048c8
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.2

Release · `R0_4_2`

- Released by: trame
- Version: 0.4.2
- Released on: 2026-12-23
- What changes: Claude's own login on GitHub
- Fingerprint: 418b4c9063ffae0f
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.3

Release · `R0_4_3`

- Released by: trame
- Version: 0.4.3
- Released on: 2026-12-23
- What changes: Claude's login at every date
- Fingerprint: 06088bd9dd7e93b4
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.4

Release · `R0_4_4`

- Released by: trame
- Version: 0.4.4
- Released on: 2026-12-23
- What changes: keys at every date, Claude's login approved
- Fingerprint: cdf36b741fc9e3b5
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.5

Release · `R0_4_5`

- Released by: trame
- Version: 0.4.5
- Released on: 2026-12-23
- What changes: Claude's signing key
- Fingerprint: 47a929f426733b25
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.6

Release · `R0_4_6`

- Released by: trame
- Version: 0.4.6
- Released on: 2026-12-24
- What changes: Claude's key approved
- Fingerprint: 95e09140dcfbd914
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.7

Release · `R0_4_7`

- Released by: trame
- Version: 0.4.7
- Released on: 2026-12-27
- What changes: Claude declares its token on GitHub: in a file only rtx2's user reads, at .config/claude-github/token from its home, until 22 December 2027 (g185), awaiting the approval of ghalaax, who answers for Claude's actor
- Fingerprint: 3c97891e3b712749
- Language: shared
- Serves: Who acts is declared once

### Version 0.4.8

Release · `R0_4_8`

- Released by: trame
- Version: 0.4.8
- Released on: 2026-12-28
- What changes: ghalaax declares his token on GitHub, kept by gh's login (g185), written at his word by claude on 28 December
- Fingerprint: 87b0f6426975f8f5
- Language: shared
- Serves: Who acts is declared once

## Team · SDLC

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: team, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Who acts is declared once
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/team-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The people of the repository

Artefact · `TheLibrary` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **unknown**

- Owner: trame
- Target: version
- Ships: The people of the repository
- Follows the policy: How a version is made

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Who acts is declared once

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: What it states, published

## Team · What it takes

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **held**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Who acts is declared once
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.11.0
- How it joins the graph: library
- Its path: ../commands/releases/0.11.0
- Serves: Who acts is declared once

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.1
- How it joins the graph: library
- Its path: ../documents/releases/0.9.1
- Serves: Who acts is declared once

### std

Package · `stdLibrary`

- Owner: trame
- Name: std
- Version: 0.69.0
- How it joins the graph: library
- Its path: ../../std/releases/0.69.0
- Serves: Who acts is declared once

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

### Browser

Environment · `Browser`

- Owner: trame

### Local

Environment · `Local`

- Owner: trame
