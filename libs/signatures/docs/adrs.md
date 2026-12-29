# Architecture decisions

*The choices that shape the product without being values, in force on 29 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **9 architecture decisions, 7 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [Played on a graph, published in memory](keys.md#KeysPlayedOnAGraph) | **held** | [Compiled by the engine that plays them](keys.md#KeysCompiledByTheEngine), [Keys published in the scenarios](keys.md#KeysOfTheScenarios), [Played on the project whose people sign](keys.md#PlayedOnTheKeyedProject) |
| [Keys checked where their people publish them](published.md#KeysCheckedWherePublished) | **held** | [Keys checked on a machine](published.md#KeysCheckedOnAMachine), [Keys](published.md#KeysOfTheActors), [Where keys are published](published.md#PublishedKeys), [Signing keys on GitHub](published.md#SigningKeysOnGitHub) |
| [Played on what a project runs](scenarios.md#PlayedAsAProjectRuns) | **held** | [Every way checked](scenarios.md#EveryWayChecked), [Git's key, read on the machine](scenarios.md#GitsKeyRead), [The key at hand, in memory](scenarios.md#KeyOfTheScenarios), [Judged as the language says](scenarios.md#LanguageJudgment), [Sealed as a project would](scenarios.md#SealedInOrder) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Evidence sealed as its project chooses](seals.md#SealedByTheWaysChosen) | **held** | [Attribution](seals.md#Attribution), [Attribution, checked](seals.md#AttributionCheck), [Git's key for signing](seals.md#GitSigningKey), [The checks of seals](seals.md#SealChecks), [The ways of sealing](seals.md#SealWays), [Signatures](seals.md#Signatures), [The key at hand](seals.md#SigningKeys), [SSH signatures, checked](seals.md#SshSignatureCheck), [Signed by SSH key](seals.md#SshSignatures) |
| [GitHub taken from its library](taken.md#GitHubTakenFromItsLibrary) | unknown | [What libs/github offers, taken: GitHubFromAMachine](taken.md#GitHubTaken) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [The library's keys command](taken.md#KeysCheckedHere), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |
| [A person's workspace signs as them](workspace.md#SignedWhereTheyWork) | **held** | [Git in the scenarios](workspace.md#GitOfTheScenarios), [What the scenarios ask of a person](workspace.md#NeedsOfTheScenarios), [The workspace signs as its person](workspace.md#SignsAsTheirs) |
| [A workspace prepared to sign as its person](workspace.md#PreparedToSign) | **held** | [Key files in the scenarios](workspace.md#KeyFilesOfTheScenarios), [Keys in the person's SSH directory](workspace.md#KeysOfSshDirectory), [What prepares a person, in the scenarios](workspace.md#PreparationsOfTheScenarios), [What a workspace lacks to sign as its person](workspace.md#SigningPrepared) |

## Signatures · Scenarios of the keys

<a id="KeysPlayedOnAGraph"></a>

### Played on a graph, published in memory

`KeysPlayedOnAGraph` · `src/keys.ts:104` · status: **held** · published

The keys command reads a graph the engine compiled; only what GitHub publishes is in memory.

Context: A command that reads actors from a graph a scenario wrote would prove only what its author thought the engine gives; GitHub answers only on the network.

Consequences: The scenarios compile a small project of the library's own, whose people declare their keys, and publish what they say in memory; the keys read on GitHub are proved where a project runs the command.

| Rejected | Why |
|---|---|
| GitHub's API in the scenarios | a build would need the network, and its answers would change with its users' keys |

- Decided by: trame
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applied by: [Compiled by the engine that plays them](keys.md#KeysCompiledByTheEngine), [Played on the project whose people sign](keys.md#PlayedOnTheKeyedProject), [Keys published in the scenarios](keys.md#KeysOfTheScenarios)

## Signatures · Keys published

<a id="KeysCheckedWherePublished"></a>

### Keys checked where their people publish them

`KeysCheckedWherePublished` · `src/published.ts:143` · status: **held** · published

A check runs the keys command where a project's commands run: the keys its actors declare against those GitHub publishes, never at a build.

Context: An actor declares its keys in the graph, which the engine trusts for the signatures it counts: a key copied wrong, or one its person no longer signs with, would go unseen.

Consequences: Each place people publish keys at is an add-on of PublishedKeys (GitHub's, SigningKeysOnGitHub, so far); the command keys looks for each key declared where its actor is known, and fails on one that is not published there. A project takes it by KeysCheckedOnAMachine, chooses the places it reads, and has a check of its shipments run it, which proves them.

| Rejected | Why |
|---|---|
| Keys read from GitHub at each build | every build would need the network, and the limit of calls without a token |
| Keys taken from GitHub, none declared | the graph would no longer say whose signature counts: what GitHub answers today would |

- Decided by: trame
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applied by: [Where keys are published](published.md#PublishedKeys), [Signing keys on GitHub](published.md#SigningKeysOnGitHub), [Keys](published.md#KeysOfTheActors), [Keys checked on a machine](published.md#KeysCheckedOnAMachine)

## Signatures · Scenarios

<a id="PlayedAsAProjectRuns"></a>

### Played on what a project runs

`PlayedAsAProjectRuns` · `src/scenarios.ts:197` · status: **held** · published

The ways are played on Node.js's hashing and signatures; only the key at hand is in memory.

Context: A seal that checks badly counts a forged record: a double of the hashing or of the verification would agree with the scenarios whatever Node.js does.

Consequences: The scenarios hash and verify for real; the signature they check is a sample ssh-keygen made once, its key thrown away; the key at hand is the one a scenario gives.

| Rejected | Why |
|---|---|
| Signing in the scenarios | it takes ssh-keygen and a key on the machine that plays them |

- Decided by: trame
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applied by: [Judged as the language says](scenarios.md#LanguageJudgment), [Sealed as a project would](scenarios.md#SealedInOrder), [Every way checked](scenarios.md#EveryWayChecked), [The key at hand, in memory](scenarios.md#KeyOfTheScenarios), [Git's key, read on the machine](scenarios.md#GitsKeyRead)

## Signatures · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:114` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## Signatures · Seals

<a id="SealedByTheWaysChosen"></a>

### Evidence sealed as its project chooses

`SealedByTheWaysChosen` · `src/seals.ts:257` · status: **held** · published

Each record says the way that sealed it; a project chooses its ways in order, the engine knows them all.

Context: Every record was sealed by attribution, a law of the engine: it tells a record changed by hand, and proves no one's identity. A person who signs their commits with a key could not sign their evidence with it, and the language said how evidence is signed (a role's signature, the prelude's SignatureType).

Consequences: A project chooses its ways of sealing in order (Signatures, an extension point): SshSignatures first seals with the key at hand when the graph declares it as its signer's, Attribution seals every record. Each record says its way; the engine checks it by that way (SealChecks), and counts a signature only when its key is declared for its signer. The language no longer says how evidence is signed.

| Rejected | Why |
|---|---|
| A law of the language | how a project signs is its choice, as its other strategies |
| Keys fetched from GitHub at each build | every build would need the network; a check compares the declared keys with GitHub's |
| A record refused when its signer has no key | an agent in a container thrown away, a runner of GitHub, hold no durable key: their evidence is sealed by attribution, and says so |

- Decided by: trame
- Serves: [Evidence sealed as its project chooses](product.md#SealedAsChosen)
- Applied by: [Signatures](seals.md#Signatures), [The checks of seals](seals.md#SealChecks), [The ways of sealing](seals.md#SealWays), [Attribution](seals.md#Attribution), [Attribution, checked](seals.md#AttributionCheck), [The key at hand](seals.md#SigningKeys), [Git's key for signing](seals.md#GitSigningKey), [Signed by SSH key](seals.md#SshSignatures), [SSH signatures, checked](seals.md#SshSignatureCheck)

## Signatures · What it takes

<a id="GitHubTakenFromItsLibrary"></a>

### GitHub taken from its library

`GitHubTakenFromItsLibrary` · `src/taken.ts:72` · published

The project's workflows run on GitHub: the runs npm-trust reads are GitHub's, as libs/github composes them.

Context: libs/npm's command reads the runs of the project's workflows through std's port Runs, and chooses no provider (libs/npm 0.7.0).

Consequences: The project takes libs/github's GitHubFromAMachine where its commands run, and adopts its decision.

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [What libs/github offers, taken: GitHubFromAMachine](taken.md#GitHubTaken)
- Adopts: [GitHub, taken whole](../.trame/github/docs/repository.md#GitHubTakenWhole)

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:91` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [Versions that hold](product.md#VersionsThatHold)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [The library's keys command](taken.md#KeysCheckedHere), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole, under Trame's names](../.trame/npm/docs/publication.md#PublishedUnderTrameNames)

## Signatures · Workspace

<a id="SignedWhereTheyWork"></a>

### A person's workspace signs as them

`SignedWhereTheyWork` · `src/workspace.ts:190` · status: **held** · published

Decided by ghalaax on 28 December, with the onboarding: trame doctor --by says whether git signs as the person where they work, and the line that corrects it.

Context: A person's commits and evidence are signed by the key git signs with where they work: on rtx2, ghalaax's key in the machine's configuration and claude's in the repository's; a key their actor does not declare, or GitHub does not publish as theirs, signs nothing anyone counts.

Consequences: SignsAsTheirs, an add-on of trame doctor --by, reads the key at hand (SigningKeys) and git's settings (std's GitSettings): each commit signed by SSH, with a key the actor declares, which each place they are known at publishes (PublishedKeys); it changes nothing, and says the line that corrects what is wrong.

| Rejected | Why |
|---|---|
| doctor corrects git's configuration | decided by ghalaax on 28 December: doctor asks, and says the line; trame join will make what lacks |
| Only the keys declared, checked at each merge (KeysAsPublished) | a workspace that signs with another key, or not at all, is found only when its records fail to count |

- Decided by: trame
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applied by: [The workspace signs as its person](workspace.md#SignsAsTheirs), [Git in the scenarios](workspace.md#GitOfTheScenarios), [What the scenarios ask of a person](workspace.md#NeedsOfTheScenarios)

<a id="PreparedToSign"></a>

### A workspace prepared to sign as its person

`PreparedToSign` · `src/workspace.ts:428` · status: **held** · published

Decided by ghalaax on 28 December, with trame join: what doctor finds lacking to sign as the person is prepared, act by act.

Context: doctor --by says that git does not sign as the person where they work, and the line that corrects it; a newcomer types each line, and on a shared machine git's own configuration signs with another's key.

Consequences: SigningPrepared, an add-on of trame join, sets this repository's git to sign each commit with the file of a key the person declares, found in their SSH directory (KeyFiles: KeysOfSshDirectory), or with a key of their own made for it by ssh-keygen, their passphrase typed by them (NewSigningKey); never the key git signs with now, and nothing outside this repository's configuration and ~/.ssh.

| Rejected | Why |
|---|---|
| The key git signs with now declared as theirs | on a shared machine it is another's (rtx2's is ghalaax's) |
| A passphrase join chooses | the key is theirs, and so is what protects it |

- Decided by: trame
- Serves: [Keys as their people publish them](product.md#KeysAsPublished)
- Applied by: [What a workspace lacks to sign as its person](workspace.md#SigningPrepared), [Keys in the person's SSH directory](workspace.md#KeysOfSshDirectory), [Key files in the scenarios](workspace.md#KeyFilesOfTheScenarios), [What prepares a person, in the scenarios](workspace.md#PreparationsOfTheScenarios)
