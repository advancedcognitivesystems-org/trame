# Snapshot

*The exact state expected on 28 December 2026, without history: the values in force, without the amendments that produced them.*

## GitHub · Access

### The address GitHub gives an account

Standard · `GitHubCommitAddresses`

- Maintained by: trame
- Source: GitHub Docs: Setting your commit email address (the noreply address, ID+USERNAME@users.noreply.github.com); Displaying verification statuses for all of your commits (the committer's address verified on the account that holds the key); REST API: Get a user (id), without a token
- Address: https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-personal-account-on-github/managing-email-preferences/setting-your-commit-email-address
- Constants: { users: { value: https://api.github.com/users/, meaning: Before a login: the account, as anyone reads it }, id: { value: id, meaning: The account's id }, plus: { value: +, meaning: Between the id and the login }, domain: { value: @users.noreply.github.com, meaning: After the login: GitHub's domain of the addresses it gives } }
- Serves: GitHub, a provider

### Logins and keys by GitHub's command line

Standard · `GitHubLoggingIn`

- Maintained by: trame
- Source: GitHub CLI manual: gh auth login (interactive), gh api user (login), gh ssh-key add (--type signing, --title)
- Address: https://cli.github.com/manual/gh_ssh-key_add
- Constants: { login: { value: login, meaning: After auth: logs in, asking on the terminal }, sshKey: { value: ssh-key, meaning: gh's command of the account's SSH keys }, add: { value: add, meaning: Adds a public key's file }, type: { value: --type, meaning: What the key is for }, signing: { value: signing, meaning: Signing commits }, title: { value: --title, meaning: What the key is called on the account } }
- Serves: GitHub, a provider

### A token on GitHub's API

Standard · `GitHubTokens`

- Maintained by: trame
- Source: GitHub REST API: Users (Get the authenticated user: login), Repositories (Get a repository: permissions), the GitHub-Authentication-Token-Expiration header of a token that ends; GitHub CLI manual: gh api (--include), gh auth token, environment (GH_TOKEN); RFC 9110, section 5.1 (a field line: its name, a colon, its value)
- Address: https://docs.github.com/en/rest/users/users#get-the-authenticated-user
- Constants: { include: { value: --include, meaning: gh api prints the answer's status line and headers before its body }, user: { value: user, meaning: The user whose token makes the call }, login: { value: login, meaning: A user's login }, permissions: { value: permissions, meaning: What the user may do on a repository, by the words the API takes }, expiration: { value: github-authentication-token-expiration, meaning: The header that says when a token ends, in lower case: its day, then its time }, variable: { value: GH_TOKEN, meaning: The variable gh takes the token of a call from, before its own login }, auth: { value: auth, meaning: gh's command of its login }, token: { value: token, meaning: Prints the token gh's login holds }, fieldSeparator: { value: :, meaning: Between a header's name and its value } }
- Serves: GitHub, a provider

### What a signing key is called on GitHub

Decision · `SigningKeyTitle`

- Decided by: trame
- Value: { title: trame signing }
- Rejected: The machine's name, a machine's name says where, not what the key signs

### The language the library's words are written in.

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }

### A person's access, asked of GitHub by its command line

Architecture decision · `AccessByGitHubsCommandLine`

- Decided by: trame
- Context: Whose a token is, when it ends and what it holds on a repository, only GitHub says: the token's own settings are not readable, but each answer of its API says whose it is and, for a token that ends, when; a repository says what its user may do there.
- Consequences: GitHubAccess asks GitHub's API by gh, with the token read where the person's actor says it lives (a file, or gh's own login: TokenOfGitHubsCommandLine), and judges what it says by std's AccessJudged; a project chooses them where its people's commands run, and proves them by a check that runs trame doctor --by.
- Rejected: The token's permissions read one by one, GitHub says none of a fine-grained token's permissions: what a repository says its user may do, and the commands that use them, are what tell; A client of GitHub's API in the library, a package more to keep safe, where gh already makes the calls
- Serves: GitHub, a provider
- Applied by: A person's access on GitHub, The token GitHub's command line holds

### Commits that GitHub shows verified

Architecture decision · `CommitsVerifiedByTheirAddress` · **held**

- Decided by: trame
- Context: GitHub shows a commit signed by SSH verified only when the address it carries is one GitHub verifies for the account that holds the key: a commit carrying another address is shown unverified, whatever its signature.
- Consequences: CommitAddressOnGitHub reads the address git gives the person's commits where they work (std's GitSettings) and compares it with the one their actor declares (identities.email), or else the one GitHub gives their account (its id and login, read from its public API without a token); it says the line that corrects it.
- Rejected: Always declared on the actor, decided by ghalaax on 28 December: GitHub's own address by default, which nobody has to write; The account's addresses read by its token, a token that may read them is one more right a person grants, for what GitHub already gives everyone
- Serves: GitHub, a provider
- Applied by: The address of a person's commits, as GitHub verifies it, The address of a person's commits, prepared, GitHub's users, by its public API, The address a person's commits should carry

### Joined on GitHub

Architecture decision · `JoinedOnGitHub` · **held**

- Decided by: trame
- Context: A person who joins has a login on GitHub and a token, which their actor does not declare yet, and a signing key GitHub does not publish yet: doctor --by says so, line by line.
- Consequences: LoginPrepared declares the login gh holds and that the token lives in gh's login, logging in first when gh holds none; KeyPublishedOnGitHub adds the key the person signs with to their account as a signing key, with the token their actor declares (SigningKeyTitle); both by GitHub's command line (JoiningByGitHubsCommandLine), each asked by trame join.
- Rejected: A token made by join, a token's rights and end are its person's to choose, on GitHub's site; The key published with another's token, a key goes to the account of the person whose token adds it
- Serves: GitHub, a provider
- Applied by: A person's login and token on GitHub, prepared, A person's signing key, published on GitHub, GitHub, for a person who joins, by its command line

### GitHub, for a person who joins

Port · `GitHubForJoining`

- Owner: trame
- Declared effects: { logIn: read, process, terminal, asynchronous, whose: read, process, network, asynchronous, addSigningKey: read, process, network, asynchronous }

### GitHub's users

Port · `GitHubUsers`

- Owner: trame
- Declared effects: { id: network, asynchronous }

### The address a person's commits should carry

Function · `AddressExpected` · **held**

- Owner: trame
- Parameters: { places: std/repository.IdentityPlaces, users: access.GitHubUsers, addresses: access.GitHubCommitAddresses, texts: std/algebra.Texts }
- Serves: GitHub, a provider
- Depends on: GitHub's users, The address GitHub gives an account

### The address of a person's commits, prepared

Function · `AddressPrepared` · **held**

- Owner: trame
- Parameters: { git: std/repository.GitSettings, written: std/repository.GitSettingsWritten, config: std/repository.GitConfiguration, places: std/repository.IdentityPlaces, expected: access.AddressExpected, counts: std/algebra.Counts, say: access.GitHubAccessWords }
- Serves: GitHub, a provider
- Depends on: The address a person's commits should carry, What the library says of a person's access on GitHub

### The address of a person's commits, as GitHub verifies it

Function · `CommitAddressOnGitHub` · **held**

- Owner: trame
- Parameters: { git: std/repository.GitSettings, config: std/repository.GitConfiguration, places: std/repository.IdentityPlaces, expected: access.AddressExpected, counts: std/algebra.Counts, say: access.GitHubAccessWords }
- Serves: GitHub, a provider
- Depends on: The address a person's commits should carry, What the library says of a person's access on GitHub

### A person's signing key, published on GitHub

Function · `KeyPublishedOnGitHub` · **held**

- Owner: trame
- Parameters: { keys: signatures/seals.SigningKeys, published: signatures/published.PublishedKeys, places: std/repository.TokenPlaces, github: access.GitHubForJoining, identities: std/repository.IdentityPlaces, git: signatures/seals.GitSigning, title: access.SigningKeyTitle, texts: std/algebra.Texts, say: access.GitHubAccessWords }
- Serves: GitHub, a provider
- Depends on: GitHub, for a person who joins, What a signing key is called on GitHub, What the library says of a person's access on GitHub

### A person's login and token on GitHub, prepared

Function · `LoginPrepared` · **held**

- Owner: trame
- Parameters: { places: std/repository.TokenPlaces, github: access.GitHubForJoining, identities: std/repository.IdentityPlaces, api: std/repository.GitHubRepositoryApi, references: std/engine.ReferenceSyntax, texts: std/algebra.Texts, say: access.GitHubAccessWords }
- Serves: GitHub, a provider
- Depends on: GitHub, for a person who joins, What the library says of a person's access on GitHub

### What the library says of a person's access on GitHub

Message catalog · `GitHubAccessWords`

- Owner: trame
- Written in: The language the library's words are written in.

### A person's access on GitHub

Implementation · `GitHubAccess`

- Owner: trame
- Parameters: { places: std/repository.TokenPlaces, decided: std/repository.MembersDecided, judged: std/repository.AccessJudged, identities: std/repository.IdentityPlaces, api: std/repository.GitHubRepositoryApi, tokens: access.GitHubTokens, roles: members.GitHubRoles, cli: std/system.NodeCli, events: std/system.NodeEvents, exit: std/system.ExitStatus, texts: std/algebra.Texts, counts: std/algebra.Counts, sequences: std/algebra.Sequences, values: std/algebra.ValueTypes, file: std/text.TextFile, say: access.GitHubAccessWords }
- Depends on: A token on GitHub's API, A repository's roles on GitHub, What the library says of a person's access on GitHub

### GitHub, for a person who joins, by its command line

Implementation · `JoiningByGitHubsCommandLine`

- Owner: trame
- Parameters: { api: std/repository.GitHubRepositoryApi, tokens: access.GitHubTokens, logging: access.GitHubLoggingIn, cli: std/system.NodeCli, events: std/system.NodeEvents, exit: std/system.ExitStatus, texts: std/algebra.Texts, values: std/algebra.ValueTypes }
- Implements: GitHub, for a person who joins
- Depends on: A token on GitHub's API, Logins and keys by GitHub's command line

### The token GitHub's command line holds

Implementation · `TokenOfGitHubsCommandLine`

- Owner: trame
- Parameters: { api: std/repository.GitHubRepositoryApi, tokens: access.GitHubTokens, cli: std/system.NodeCli, events: std/system.NodeEvents, exit: std/system.ExitStatus, texts: std/algebra.Texts, say: access.GitHubAccessWords }
- Depends on: A token on GitHub's API, What the library says of a person's access on GitHub

### GitHub's users, by its public API

Implementation · `UsersOfGitHubsApi`

- Owner: trame
- Parameters: { addresses: access.GitHubCommitAddresses, values: std/algebra.ValueTypes, texts: std/algebra.Texts }
- Implements: GitHub's users
- Depends on: The address GitHub gives an account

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
- Version: 187
- How it joins the graph: language
- Its path: ../../generations/g187
- Serves: GitHub, a provider

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.4.8
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.4.8
- Serves: GitHub, a provider

### Signatures

Package · `Signatures`

- Owner: trame
- Name: signatures
- Version: 0.6.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../signatures/releases/0.6.0
- Serves: GitHub, a provider

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.66.0
- How it joins the graph: library
- Its path: ../../std/releases/0.66.0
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

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-27
- What changes: A person's access on GitHub, an add-on of trame doctor --by (std 0.63.0's PersonNeeds): the token their actor declares there, read where it lives, asked of GitHub by gh api (whose it is, when it ends, what it holds on the repository their roles give a right on) and judged by std's AccessJudged; and the token gh's own login holds, a place a token lives in (TokenOfGitHubsCommandLine)
- Fingerprint: 96a00d72382c7af8
- Language: shared
- Serves: GitHub, a provider

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-28
- What changes: The address of a person's commits, as GitHub verifies it, an add-on of trame doctor --by (CommitAddressOnGitHub): the address git gives them where they work, against the one their actor declares or the one GitHub gives their account (GitHubCommitAddresses), with the line that corrects it
- Fingerprint: e57b7ba6e0321fb8
- Language: shared
- Serves: GitHub, a provider

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-28
- What changes: The address of a person's commits, prepared by trame join (AddressPrepared), and asked by doctor --by as a function over GitHub's users (GitHubUsers: UsersOfGitHubsApi, UsersInMemory; AddressExpected), played in memory (AddressAsGitHubVerifies)
- Fingerprint: 5458c9e20d7373dc
- Language: shared
- Serves: GitHub, a provider

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-12-28
- What changes: trame join on GitHub: LoginPrepared declares the login gh holds and that the token lives there, logging in first; KeyPublishedOnGitHub adds the key the person declares to their account as a signing key, with their token (GitHubForJoining, JoiningByGitHubsCommandLine, standard GitHubLoggingIn, decision SigningKeyTitle, ADR JoinedOnGitHub); played in memory (GitHubHere, JoinedOnGitHubInMemory)
- Fingerprint: f57a2334b0a6c53a
- Language: shared
- Serves: GitHub, a provider

## GitHub · Scenarios

### A person whose commits GitHub verifies

Decision · `AddressSamples`

- Decided by: trame
- Value: { person: { handle: ada, identities: { github: ada }, keys: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda, tokens: {  }, today: 2026-12-28 }, id: 7, given: 7+ada@users.noreply.github.com, other: ada@example.org }

### Someone who joins on GitHub

Decision · `JoinSamples`

- Decided by: trame
- Value: { person: { handle: ada, identities: {  }, keys: , tokens: {  }, today: 2026-12-28 }, login: ada, token: token-of-ada, unknown: token-of-nobody, file: /home/ada/.ssh/trame-signing, publicFile: /home/ada/.ssh/trame-signing.pub, key: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda, other: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOtherOtherOtherOtherOtherOtherOtherOther, elsewhere: a-keychain }

### Joined on GitHub, played in memory

Architecture decision · `JoiningPlayedInMemory` · **held**

- Decided by: trame
- Context: Logging in, whose a token is and adding a key are GitHub's, on the network, and the person's, at their terminal.
- Consequences: The scenarios choose GitHubHere for gh's login and command line, libs/signatures' KeyInMemory and KeysPublishedHere for the key at hand and the keys published.
- Rejected: gh in the scenarios, a build would log someone in on GitHub
- Serves: GitHub, a provider
- Applied by: gh's login and the keys published, in the scenarios

### Played in memory

Architecture decision · `PlayedInMemory` · **held**

- Decided by: trame
- Context: GitHub's API answers only on the network, and its accounts are other people's; a person's git configuration is theirs, on their machine.
- Consequences: The scenarios choose UsersInMemory and std's GitSettingsInMemory in Test, and reach doctor's and join's add-ons through their extension points, as a project that takes them does.
- Rejected: GitHub's API in the scenarios, a build would need the network, and its answers would change with GitHub
- Serves: GitHub, a provider
- Applied by: The language's judgment, in the scenarios, In memory, Asked and prepared, in the scenarios, gh's login and the keys published, in the scenarios

### GitHub's command line, as a scenario keeps it.

Port · `GitHubKept`

- Owner: trame
- Declared effects: 

### The accounts a scenario keeps.

Port · `UsersKept`

- Owner: trame
- Declared effects: 

### GitHub's command line in memory

Function · `GitHubHere` · **held**

- Owner: trame
- Parameters: { api: std/repository.GitHubRepositoryApi, say: access.GitHubAccessWords }
- Serves: GitHub, a provider
- Implements: GitHub, for a person who joins, GitHub's command line, as a scenario keeps it.
- Depends on: What the library says of a person's access on GitHub

### GitHub's users in memory

Function · `UsersInMemory` · **held**

- Owner: trame
- Serves: GitHub, a provider
- Implements: GitHub's users, The accounts a scenario keeps.

### What the scenario of the address checks

Message catalog · `AddressChecks`

- Owner: trame
- Written in: The language the library's words are written in.

### What the scenario of joining on GitHub checks

Message catalog · `JoinChecks`

- Owner: trame
- Written in: The language the library's words are written in.

### Asked and prepared, in the scenarios

Technical choice · `AddressAskedAndPrepared` · **held**

- Decided by: trame
- Chooses: The address of a person's commits, as GitHub verifies it, The address of a person's commits, prepared, A person's login and token on GitHub, prepared, A person's signing key, published on GitHub
- In: Test
- Serves: GitHub, a provider

### In memory

Technical choice · `InMemory` · **held**

- Decided by: trame
- Chooses: GitHub's users in memory
- In: Test
- Serves: GitHub, a provider

### The language's judgment, in the scenarios

Technical choice · `JudgedAsTheLanguageSays` · **held**

- Decided by: trame
- In: Test
- Serves: GitHub, a provider

### gh's login and the keys published, in the scenarios

Technical choice · `TokenOfGhHere` · **held**

- Decided by: trame
- Chooses: GitHub's command line in memory
- In: Test
- Serves: GitHub, a provider

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### The address of a person's commits, asked and prepared

Scenario · `AddressAsGitHubVerifies` · **held**

- Owner: trame
- Parameters: { needs: std/tooling.PersonNeeds, preparations: std/tooling.PersonPreparations, users: scenarios.UsersKept, git: std/repository.GitSettings, kept: std/repository.GitSettingsKept, config: std/repository.GitConfiguration, data: scenarios.AddressSamples, checks: scenarios.AddressChecks }
- Verifies: The address of a person's commits, as GitHub verifies it, The address of a person's commits, prepared, The address a person's commits should carry, GitHub's users in memory
- In: Test
- Depends on: The accounts a scenario keeps., A person whose commits GitHub verifies, What the scenario of the address checks

### Joined on GitHub, in memory

Scenario · `JoinedOnGitHubInMemory` · **held**

- Owner: trame
- Parameters: { preparations: std/tooling.PersonPreparations, github: scenarios.GitHubKept, keys: signatures/seals.KeysKept, published: signatures/keys.KeysPublishedKept, places: std/repository.TokenPlaces, api: std/repository.GitHubRepositoryApi, identities: std/repository.IdentityPlaces, title: access.SigningKeyTitle, data: scenarios.JoinSamples, checks: scenarios.JoinChecks }
- Verifies: A person's login and token on GitHub, prepared, A person's signing key, published on GitHub, GitHub's command line in memory
- In: Test
- Depends on: GitHub's command line, as a scenario keeps it., What a signing key is called on GitHub, Someone who joins on GitHub, What the scenario of joining on GitHub checks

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

Artefact · `PullRequestWorkflow` · **unknown**

- Owner: trame
- Path: ../../.github/workflows/github-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The strategies of GitHub

Artefact · `TheLibrary` · **held**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **held**

- Owner: trame
- Target: version
- Ships: The strategies of GitHub
- Follows the policy: How a version is made

### The files that run it elsewhere

Shipment · `RunnersWritten` · **unknown**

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
- Version: 0.6.0
- How it joins the graph: library
- Its path: ../npm/releases/0.6.0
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
