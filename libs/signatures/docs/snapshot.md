# Snapshot

*The exact state expected on 30 December 2026, without history: the values in force, without the amendments that produced them.*

## Signatures · Scenarios of the keys

### The project whose people sign

Decision · `KeyedProject`

- Decided by: trame
- Value: { root: #signatures/samples/keyed, today: 2026-12-10 }

### Played on a graph, published in memory

Architecture decision · `KeysPlayedOnAGraph` · **held**

- Decided by: trame
- Context: A command that reads actors from a graph a scenario wrote would prove only what its author thought the engine gives; GitHub answers only on the network.
- Consequences: The scenarios compile a small project of the library's own, whose people declare their keys, and publish what they say in memory; the keys read on GitHub are proved where a project runs the command.
- Rejected: GitHub's API in the scenarios, a build would need the network, and its answers would change with its users' keys
- Serves: Keys as their people publish them
- Applied by: Compiled by the engine that plays them, Played on the project whose people sign, Keys published in the scenarios

### The keys a scenario publishes

Port · `KeysPublishedKept`

- Owner: trame
- Declared effects: 

### Keys published in memory

Function · `KeysPublishedHere` · **held**

- Owner: trame
- Parameters: { places: std/repository.IdentityPlaces }
- Serves: Keys as their people publish them
- Implements: Where keys are published, The keys a scenario publishes

### Which project the scenarios compile

Function · `TheKeyedProject` · **held**

- Owner: trame
- Parameters: { keyed: keys.KeyedProject }
- Serves: Keys as their people publish them
- Depends on: The project whose people sign

### What the scenarios of the keys check

Message catalog · `KeysChecksSaid`

- Owner: trame
- Written in: The language of the library's words

### Compiled by the engine that plays them

Technical choice · `KeysCompiledByTheEngine` · **held**

- Decided by: trame
- Context: The command reads the actors the engine compiled: a graph a scenario wrote by hand would check the command against what its author thought the engine gives.
- In: Test
- Serves: Keys as their people publish them

### Keys published in the scenarios

Technical choice · `KeysOfTheScenarios` · **held**

- Decided by: trame
- Context: GitHub answers only on the network, and its users' keys change: the scenarios say what is published.
- Chooses: Keys published in memory
- In: Test
- Serves: Keys as their people publish them

### Played on the project whose people sign

Technical choice · `PlayedOnTheKeyedProject` · **held**

- Decided by: trame
- Context: The library's own project is the one being compiled when its scenarios play: they compile another, small and of the library's own.
- Chooses: Which project the scenarios compile
- In: Test
- Serves: Keys as their people publish them

### Keys as their people publish them

Scenario · `KeysAsTheirPeoplePublish` · **held**

- Owner: trame
- Parameters: { keys: published.KeysOfTheActors, project: std/engine.TheProject, publishing: keys.KeysPublishedKept, places: std/repository.IdentityPlaces, say: published.KeysWords, lines: documents/text.TerminalText, exit: std/system.ExitStatus, counts: std/algebra.Counts, values: std/algebra.ValueTypes, said: keys.KeysChecksSaid }
- Verifies: Keys, Keys published in memory, Which project the scenarios compile
- In: Test
- Depends on: Keys, The keys a scenario publishes, What the keys command says, What the scenarios of the keys check

### Keys not as published

Scenario · `KeysNotAsPublished` · **held**

- Owner: trame
- Parameters: { keys: published.KeysOfTheActors, project: std/engine.TheProject, publishing: keys.KeysPublishedKept, places: std/repository.IdentityPlaces, say: published.KeysWords, lines: documents/text.TerminalText, exit: std/system.ExitStatus, counts: std/algebra.Counts, values: std/algebra.ValueTypes, said: keys.KeysChecksSaid }
- Verifies: Keys, Keys published in memory, Which project the scenarios compile
- In: Test
- Depends on: Keys, The keys a scenario publishes, What the keys command says, What the scenarios of the keys check

## Signatures · Packages

### commands

Package · `commandsLibrary`

- Owner: trame
- Name: commands
- Version: 0.11.0
- How it joins the graph: library
- Its path: ../commands/releases/0.11.0
- Serves: Versions that hold

### The library of continuous integration

Package · `ContinuousIntegration`

- Owner: trame
- Name: ci
- Version: 0.16.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../../ci/releases/0.16.0
- Serves: Versions that hold

### documents

Package · `documentsLibrary`

- Owner: trame
- Name: documents
- Version: 0.9.1
- How it joins the graph: library
- Its path: ../documents/releases/0.9.1
- Serves: Versions that hold

### The judgment

Package · `Judgment`

- Owner: trame
- Name: judgment
- Version: 0.8.0
- How it joins the graph: library
- Where it comes from: path
- Its path: ../judgment/releases/0.8.0
- Serves: Versions that hold

### Trame

Package · `Language`

- Owner: trame
- Name: trame
- Version: 189
- How it joins the graph: language
- Its path: ../../generations/g189
- Serves: Versions that hold

### The people of the repository

Package · `People`

- Owner: trame
- Name: team
- Version: 0.4.8
- How it joins the graph: library
- Where it comes from: path
- Its path: ../team/releases/0.4.8
- Serves: Versions that hold

### std

Package · `StandardLibrary`

- Owner: trame
- Name: std
- Version: 0.70.0
- How it joins the graph: library
- Its path: ../../std/releases/0.70.0
- Serves: Versions that hold

## Signatures · Product

### Keys as their people publish them

Goal · `KeysAsPublished`

- Owner: trame

### Evidence sealed as its project chooses

Goal · `SealedAsChosen`

- Owner: trame

### Versions that hold

Goal · `VersionsThatHold`

- Owner: trame

## Signatures · Keys published

### GitHub's signing keys

Standard · `GitHubSigningKeys`

- Maintained by: trame
- Source: GitHub REST API: Users, SSH signing keys (List SSH signing keys for a user, GET /users/{username}/ssh_signing_keys)
- Address: https://docs.github.com/en/rest/users/ssh-signing-keys#list-ssh-signing-keys-for-a-user
- Constants: { users: { value: https://api.github.com/users/, meaning: Before a login: a user of GitHub, in its REST API }, signingKeys: { value: /ssh_signing_keys, meaning: After it: the SSH keys the user signs with }, key: { value: key, meaning: In each object of the list: a key, its type and the key in base64 } }
- Serves: Keys as their people publish them

### Keys checked where their people publish them

Architecture decision · `KeysCheckedWherePublished` · **held**

- Decided by: trame
- Context: An actor declares its keys in the graph, which the engine trusts for the signatures it counts: a key copied wrong, or one its person no longer signs with, would go unseen.
- Consequences: Each place people publish keys at is an add-on of PublishedKeys (GitHub's, SigningKeysOnGitHub, so far); the command keys looks for each key declared where its actor is known, and fails on one that is not published there. A project takes it by KeysCheckedOnAMachine, chooses the places it reads, and has a check of its shipments run it, which proves them.
- Rejected: Keys read from GitHub at each build, every build would need the network, and the limit of calls without a token; Keys taken from GitHub, none declared, the graph would no longer say whose signature counts: what GitHub answers today would
- Serves: Keys as their people publish them
- Applied by: Where keys are published, Signing keys on GitHub, Keys, Keys checked on a machine

### The library's commands

Component · `SignatureCommands`

- Owner: trame
- Language: typescript
- Startup: { exposure: std/tooling.ProgramCommands }

### Where keys are published

Port · `PublishedKeys`

- Owner: trame
- Declared effects: { place: , keys: network, asynchronous }
- Extension point: true

### Keys

Entry point · `KeysOfTheActors` · **held**

- Owner: trame
- Trigger: { type: command, name: keys, help: Whether the public keys the actors declare are those their people publish }
- Parameters: { project: std/engine.TheProject, places: published.PublishedKeys, lines: documents/text.TerminalText, say: published.KeysWords, exit: std/system.ExitStatus, values: std/algebra.ValueTypes, counts: std/algebra.Counts, texts: std/algebra.Texts }
- Serves: Keys as their people publish them
- Part of: The library's commands
- Depends on: Where keys are published, What the keys command says

### What the keys command says

Message catalog · `KeysWords`

- Owner: trame
- Parameters: { language: words.WordsLanguage }
- Written in: The language of the library's words
- Depends on: The language of the library's words

### Signing keys on GitHub

Implementation · `SigningKeysOnGitHub`

- Owner: trame
- Parameters: { github: published.GitHubSigningKeys, places: std/repository.IdentityPlaces, format: seals.SshSignatureFormat, texts: std/algebra.Texts, values: std/algebra.ValueTypes }
- Implements: Where keys are published
- Depends on: GitHub's signing keys, SSH signatures

### Keys checked on a machine

Technical choice · `KeysCheckedOnAMachine`

- Decided by: trame
- Context: A key copied wrong into the graph counts no signature, and one its person no longer signs with counts old ones still: the graph alone cannot tell.
- Chooses: Keys
- Serves: Keys as their people publish them

## Signatures · Releases

### Version 0.1.0

Release · `R0_1_0`

- Released by: trame
- Version: 0.1.0
- Released on: 2026-12-10
- What changes: How evidence is sealed, a project's strategy: attribution, and signatures by SSH key, each record saying its way
- Fingerprint: 8256c58c0f905112
- Language: shared
- Serves: Evidence sealed as its project chooses, Versions that hold

### Version 0.1.1

Release · `R0_1_1`

- Released by: trame
- Version: 0.1.1
- Released on: 2026-12-10
- What changes: A way seals what the record says with the way that sealed it, as the record keeps it
- Fingerprint: c525ff50a40e637b
- Language: shared
- Serves: Evidence sealed as its project chooses, Versions that hold

### Version 0.2.0

Release · `R0_2_0`

- Released by: trame
- Version: 0.2.0
- Released on: 2026-12-10
- What changes: Whether the keys the actors declare are those their people publish: the extension point PublishedKeys, GitHub's signing keys (SigningKeysOnGitHub), the command keys and the composition KeysCheckedOnAMachine; a signature made for another namespace and a record given through an agent played
- Fingerprint: 5d8d850ac4e2f173
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

### Version 0.3.0

Release · `R0_3_0`

- Released by: trame
- Version: 0.3.0
- Released on: 2026-12-16
- What changes: Its version leaves how it is made out: where its packages come from, its releases, its shipment, the commands it takes
- Fingerprint: 7d8b550878f35f0f
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

### Version 0.4.0

Release · `R0_4_0`

- Released by: trame
- Version: 0.4.0
- Released on: 2026-12-28
- What changes: Whether a person's workspace signs as them, an add-on of trame doctor --by (SignsAsTheirs): git signs each commit there by SSH, with a key their actor declares, published where they are known, or the line that corrects it; trame keys reads every actor the graph declares, a library's too (g186's actors)
- Fingerprint: 3e11729cbe5c8f14
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

### Version 0.4.1

Release · `R0_4_1`

- Released by: trame
- Version: 0.4.1
- Released on: 2026-12-28
- What changes: The scenario of a person's workspace reaches SignsAsTheirs through PersonNeeds, as a project that takes it does: played again in Trame, it reached the add-on directly
- Fingerprint: 0c5e8312b5ec0dd7
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

### Version 0.5.0

Release · `R0_5_0`

- Released by: trame
- Version: 0.5.0
- Released on: 2026-12-28
- What changes: What a workspace lacks to sign as its person, an add-on of trame join (SigningPrepared): git here set to sign each commit with the file of a key the person declares (KeyFiles: KeysOfSshDirectory), or a key of their own made for it by ssh-keygen (NewSigningKey), never the one git signs with now
- Fingerprint: 46d8554384964184
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

### Version 0.6.0

Release · `R0_6_0`

- Released by: trame
- Version: 0.6.0
- Released on: 2026-12-28
- What changes: trame join declares the key it makes: a person who declares no key yet declares the one SigningPrepared made for them (an ActorDeclaration of std 0.66.0); one beside others is theirs to add
- Fingerprint: e1a6dded4c8cbaed
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

### Version 0.7.0

Release · `R0_7_0`

- Released by: trame
- Version: 0.7.0
- Released on: 2026-12-29
- What changes: trame join on a new machine: the key SigningPrepared makes is declared beside the keys the actor declares already, which stay as they are
- Fingerprint: 79faca66a98028c7
- Language: shared
- Serves: Keys as their people publish them, Evidence sealed as its project chooses, Versions that hold

## Signatures · Scenarios

### Seals of the scenarios

Decision · `SealSamples`

- Decided by: trame
- Value: { record: { node: sample.Check, source: check, at: 2026-12-10, value: 1, by: ada, signature: ssh }, changed: { node: sample.Check, source: check, at: 2026-12-10, value: 0, by: ada, signature: ssh }, signature: -----BEGIN SSH SIGNATURE-----
U1NIU0lHAAAAAQAAADMAAAALc3NoLWVkMjU1MTkAAAAgMrZk/Q85PxH/cewOcGC6WXZ2EF
LVIgmA0jp4CLflxPwAAAAOdHJhbWUtZXZpZGVuY2UAAAAAAAAABnNoYTUxMgAAAFMAAAAL
c3NoLWVkMjU1MTkAAABAles2PdEoJrT7V6UR7NUFeh+dfdYilxjEdI9LQY9sADWexuovW/
vH+XFY9cd2i5McZL6J1yYAmj3b592N03l6Aw==
-----END SSH SIGNATURE-----, key: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT8, other: { file: /nowhere/id_ed25519, public: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIDK2ZP0POT8R/3HsDnBgull2dhBS1SIJgNI6eAi35cT9 }, elsewhere: -----BEGIN SSH SIGNATURE-----
U1NIU0lHAAAAAQAAADMAAAALc3NoLWVkMjU1MTkAAAAgD8wophbV4nuOvPKlE5FYs3FLzr
BVl0SRKKh5dvpfGegAAAADZ2l0AAAAAAAAAAZzaGE1MTIAAABTAAAAC3NzaC1lZDI1NTE5
AAAAQFIHTnss9gnohHaW+F550lcN0w8kTK7BeAIr/79hu8y0JEW9QadKLXZu/4q/dfh+Gk
f6u/Gurzu/62KfB2JUUw4=
-----END SSH SIGNATURE----- }

### Played on what a project runs

Architecture decision · `PlayedAsAProjectRuns` · **held**

- Decided by: trame
- Context: A seal that checks badly counts a forged record: a double of the hashing or of the verification would agree with the scenarios whatever Node.js does.
- Consequences: The scenarios hash and verify for real; the signature they check is a sample ssh-keygen made once, its key thrown away; the key at hand is the one a scenario gives.
- Rejected: Signing in the scenarios, it takes ssh-keygen and a key on the machine that plays them
- Serves: Evidence sealed as its project chooses
- Applied by: Judged as the language says, Sealed as a project would, Every way checked, The key at hand, in memory, Git's key, read on the machine

### What the scenarios check

Message catalog · `SealChecksSaid`

- Owner: trame
- Written in: The language of the library's words

### Every way checked

Technical choice · `EveryWayChecked` · **held**

- Decided by: trame
- Context: The engine knows every way: the scenarios check each one.
- Chooses: Attribution, checked, SSH signatures, checked
- In: Test
- Serves: Evidence sealed as its project chooses

### Git's key, read on the machine

Technical choice · `GitsKeyRead` · **held**

- Decided by: trame
- Context: What git says of the key it signs with differs from one machine to the next: the scenario reads it as it is.
- Chooses: Git's key for signing
- In: On the machine
- Serves: Evidence sealed as its project chooses

### The key at hand, in memory

Technical choice · `KeyOfTheScenarios` · **held**

- Decided by: trame
- Context: Signing for real takes ssh-keygen and a person's key: the scenarios say which key is at hand.
- Chooses: The key at hand, in memory
- In: Test
- Serves: Evidence sealed as its project chooses

### Judged as the language says

Technical choice · `LanguageJudgment` · **held**

- Decided by: trame
- Context: The library raises nothing the language does not.
- In: Test
- Serves: Evidence sealed as its project chooses

### Sealed as a project would

Technical choice · `SealedInOrder` · **held**

- Decided by: trame
- Context: A project chooses its ways in order: the scenarios play the order a project that signs by key would choose.
- Chooses: Signed by SSH key, Attribution
- In: Test
- Serves: Evidence sealed as its project chooses

### On the machine

Environment · `OnTheMachine`

- Owner: trame

### Test

Environment · `Test`

- Owner: trame
- The build evaluates here: true

### Git's key, as the machine has it

Scenario · `GitsKeyAsTheMachineHasIt` · **held**

- Owner: trame
- Parameters: { keys: seals.SigningKeys, format: seals.SshSignatureFormat, said: scenarios.SealChecksSaid }
- Verifies: Git's key for signing
- In: On the machine
- Depends on: The key at hand, SSH signatures, What the scenarios check

### Records sealed in the project's order

Scenario · `SealedInTheProjectsOrder` · **held**

- Owner: trame
- Parameters: { ways: seals.Signatures, checks: seals.SealChecks, keys: seals.KeysKept, words: seals.SealWays, samples: scenarios.SealSamples, said: scenarios.SealChecksSaid }
- Verifies: Signed by SSH key, Attribution, Attribution, checked, What a seal covers, The key at hand, in memory
- In: Test
- Depends on: Signatures, The checks of seals, The key a scenario gives, The ways of sealing, Seals of the scenarios, What the scenarios check

### Signatures checked by Node.js

Scenario · `SignaturesChecked` · **held**

- Owner: trame
- Parameters: { checks: seals.SealChecks, words: seals.SealWays, samples: scenarios.SealSamples, said: scenarios.SealChecksSaid }
- Verifies: SSH signatures, checked, What a seal covers
- In: Test
- Depends on: The checks of seals, The ways of sealing, Seals of the scenarios, What the scenarios check

## Signatures · SDLC

### How a version is published on npm

Decision · `NpmSettings`

- Decided by: trame
- Value: { on: { branches: main }, job: signatures-npm, runsOn: ubuntu-24.04, node: 24, artefacts: { days: 1 }, runner: github-actions, packages: true }
- Rejected: Published from a person's machine at each version, a token would live on a machine, and nothing would say which workflow published; Published by hand, on demand, a version merged would wait for someone to remember it

### How a pull request is checked on GitHub

Decision · `PullRequestsOnGitHub`

- Decided by: trame
- Value: { on: { pullRequests: main }, job: signatures, runsOn: ubuntu-24.04, node: 22, artefacts: { days: 30 }, runner: github-actions, pullRequest: { review: false } }
- Rejected: Only when a pull request touches the project, GitHub keeps a pull request waiting for a check it requires and that never ran; Merged by GitHub whatever it changes, what people decided would reach main without a person

### What people decided is merged by a person

Architecture decision · `MergedByPeopleWhenTheyDecided` · **held**

- Decided by: trame
- Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.
- Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.
- Rejected: Merged by GitHub whatever it changes, what people decided would reach main without a person; Merged by a person, always, each pull request would wait for a person, even one that changes nothing people decided
- Serves: Versions that hold
- Applied by: Merged once it holds, unless people decided

### Merged once it holds, unless people decided

Technical choice · `OurWayOfMerging` · **held**

- Decided by: trame
- In: Local

### The npm workflow

Artefact · `NpmWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/signatures-npm.yml
- Media type: application/yaml
- Runs elsewhere: On npm
- Its writer's settings: How a version is published on npm

### The pull requests' workflow

Artefact · `PullRequestWorkflow` · **held**

- Owner: trame
- Path: ../../.github/workflows/signatures-pull-request.yml
- Media type: application/yaml
- Runs elsewhere: The next version
- Its writer's settings: How a pull request is checked on GitHub

### The library of signatures

Artefact · `TheLibrary` · **unknown**

- Owner: trame
- Path: src
- A version of the project: true
- Leaves out the modules: packages, releases, sdlc, taken

### The next version

Shipment · `NextVersion` · **unknown**

- Owner: trame
- Target: version
- Ships: The library of signatures
- Follows the policy: How a version is made

### On npm

Shipment · `OnNpm` · **unknown**

- Owner: trame
- Target: npm
- Ships: The library of signatures
- Programs assembled for: Local

### The files that run it elsewhere

Shipment · `RunnersWritten` · **held**

- Owner: trame
- Target: repository
- Ships: The pull requests' workflow, The npm workflow

### Its code verified

Obligation · `CodeVerified`

- Owner: trame
- A gap weighs: error
- Serves: Versions that hold

### Its decisions applied

Obligation · `DecisionsApplied`

- Owner: trame
- Serves: Versions that hold

### Its packages safe

Obligation · `PackagesSafe`

- Owner: trame
- Serves: Versions that hold

### Its requirements held

Obligation · `RequirementsServed`

- Owner: trame
- Serves: Versions that hold

### What it states, published

Obligation · `StatementsPublished`

- Owner: trame
- A gap weighs: error
- Serves: Versions that hold

### How a version is made

Policy · `VersionMode`

- Owner: trame
- Its obligations: Its code verified, Its requirements held, Its decisions applied, Its packages safe, What it states, published

## Signatures · Seals

### Git's signing of commits

Standard · `GitSigning`

- Maintained by: trame
- Source: Git manual: git-config (--get; user.signingKey, gpg.format)
- Address: https://git-scm.com/docs/git-config#Documentation/git-config.txt-usersigningKey
- Constants: { program: { value: git, meaning: Git's command line }, config: { value: config, meaning: Reads its configuration }, get: { value: --get, meaning: The value of one variable }, format: { value: gpg.format, meaning: How commits are signed }, ssh: { value: ssh, meaning: By an SSH key }, key: { value: user.signingKey, meaning: The key commits are signed with }, literal: { value: key::, meaning: Before a key given itself, not by its file }, public: { value: .pub, meaning: The ending of a public key's file beside its private one } }
- Serves: Evidence sealed as its project chooses

### SSH signatures

Standard · `SshSignatureFormat`

- Maintained by: trame
- Source: OpenSSH, PROTOCOL.sshsig (SSH signature format, version 1); ssh-keygen(1), -Y sign and -Y verify
- Address: https://github.com/openssh/openssh-portable/blob/master/PROTOCOL.sshsig
- Constants: { magic: { value: SSHSIG, meaning: The preamble of a signature and of what it signs }, version: { value: 1, meaning: The version of the format }, length: { value: 4, meaning: Bytes of the length before each string, big-endian (RFC 4251, § 5) }, begin: { value: -----BEGIN SSH SIGNATURE-----, meaning: The first line of an armored signature }, end: { value: -----END SSH SIGNATURE-----, meaning: Its last line }, hash: { value: sha512, meaning: The hash of the message a signature signs }, ed25519: { value: ssh-ed25519, meaning: An Ed25519 key, and its signatures (RFC 8709) }, field: { value:  , meaning: Between the fields of a public key's line: its type, the key in base64, a comment }, endOfLine: { value: 
, meaning: Between the lines of an armored signature }, armor: { value: base64, meaning: How an armored signature and a public key's line write their bytes (RFC 4648, § 4) }, jwk: { value: jwk, meaning: The form Node.js reads an Ed25519 public key in: a JSON Web Key (RFC 8037) }, jwkType: { value: OKP, meaning: The type of an Ed25519 key as a JSON Web Key (RFC 8037, § 2) }, jwkCurve: { value: Ed25519, meaning: Its curve (RFC 8037, § 2) }, jwkBytes: { value: base64url, meaning: How a JSON Web Key writes the key's bytes (RFC 7515, § 2) }, program: { value: ssh-keygen, meaning: OpenSSH's program that makes a signature }, sign: { value: -Y, meaning: Its signing and checking operations }, signing: { value: sign, meaning: Signs what it reads, the signature written out }, keyFile: { value: -f, meaning: The key: its private file, or its public file when an agent holds it }, namespace: { value: -n, meaning: The namespace a signature is made for } }
- Serves: Evidence sealed as its project chooses

### The ways of sealing

Vocabulary · `SealWays`

- Owner: trame
- Words: { attribution: The SHA-256 of what the record says: it tells a record changed by hand, and proves no one's identity, ssh: A signature by the signer's SSH key, which the graph declares as theirs: it proves who signed }
- Serves: Evidence sealed as its project chooses

### What evidence is signed for

Decision · `EvidenceNamespace`

- Decided by: trame
- Value: trame-evidence
- Rejected: git's namespace, a signature of a commit would then pass for one of evidence

### Evidence sealed as its project chooses

Architecture decision · `SealedByTheWaysChosen` · **held**

- Decided by: trame
- Context: Every record was sealed by attribution, a law of the engine: it tells a record changed by hand, and proves no one's identity. A person who signs their commits with a key could not sign their evidence with it, and the language said how evidence is signed (a role's signature, the prelude's SignatureType).
- Consequences: A project chooses its ways of sealing in order (Signatures, an extension point): SshSignatures first seals with the key at hand when the graph declares it as its signer's, Attribution seals every record. Each record says its way; the engine checks it by that way (SealChecks), and counts a signature only when its key is declared for its signer. The language no longer says how evidence is signed.
- Rejected: A law of the language, how a project signs is its choice, as its other strategies; Keys fetched from GitHub at each build, every build would need the network; a check compares the declared keys with GitHub's; A record refused when its signer has no key, an agent in a container thrown away, a runner of GitHub, hold no durable key: their evidence is sealed by attribution, and says so
- Serves: Evidence sealed as its project chooses
- Applied by: Signatures, The checks of seals, The ways of sealing, Attribution, Attribution, checked, The key at hand, Git's key for signing, Signed by SSH key, SSH signatures, checked

### The key a scenario gives

Port · `KeysKept`

- Owner: trame
- Declared effects: 

### The checks of seals

Port · `SealChecks`

- Owner: trame
- Declared effects: 
- Extension point: true

### Signatures

Port · `Signatures`

- Owner: trame
- Declared effects: { seal: read, process }
- Extension point: true

### The key at hand

Port · `SigningKeys`

- Owner: trame
- Declared effects: { key: read, process }

### What a seal covers

Function · `CanonicalRecord` · **held**

- Owner: trame
- Parameters: { values: std/algebra.ValueTypes }
- Serves: Evidence sealed as its project chooses

### The key at hand, in memory

Function · `KeyInMemory` · **held**

- Owner: trame
- Serves: Evidence sealed as its project chooses
- Implements: The key at hand, The key a scenario gives

### Attribution

Implementation · `Attribution` · **held**

- Owner: trame
- Parameters: { covered: seals.CanonicalRecord, sha256: std/algorithms.Sha256, encodings: std/system.NodeEncodings, ways: seals.SealWays }
- Implements: Signatures
- Depends on: What a seal covers, The ways of sealing

### Attribution, checked

Implementation · `AttributionCheck` · **held**

- Owner: trame
- Parameters: { covered: seals.CanonicalRecord, sha256: std/algorithms.Sha256, encodings: std/system.NodeEncodings, ways: seals.SealWays }
- Implements: The checks of seals
- Depends on: What a seal covers, The ways of sealing

### Git's key for signing

Implementation · `GitSigningKey` · **held**

- Owner: trame
- Parameters: { git: seals.GitSigning, format: seals.SshSignatureFormat, encodings: std/system.NodeEncodings }
- Implements: The key at hand
- Depends on: Git's signing of commits, SSH signatures

### SSH signatures, checked

Implementation · `SshSignatureCheck` · **held**

- Owner: trame
- Parameters: { covered: seals.CanonicalRecord, format: seals.SshSignatureFormat, namespace: seals.EvidenceNamespace, ways: seals.SealWays, encodings: std/system.NodeEncodings, counts: std/algebra.Counts }
- Implements: The checks of seals
- Depends on: What a seal covers, SSH signatures, What evidence is signed for, The ways of sealing

### Signed by SSH key

Implementation · `SshSignatures` · **held**

- Owner: trame
- Parameters: { covered: seals.CanonicalRecord, keys: seals.SigningKeys, format: seals.SshSignatureFormat, namespace: seals.EvidenceNamespace, ways: seals.SealWays, encodings: std/system.NodeEncodings }
- Implements: Signatures
- Depends on: What a seal covers, The key at hand, SSH signatures, What evidence is signed for, The ways of sealing

## Signatures · What it takes

### GitHub taken from its library

Architecture decision · `GitHubTakenFromItsLibrary`

- Decided by: trame
- Context: libs/npm's command reads the runs of the project's workflows through std's port Runs, and chooses no provider (libs/npm 0.7.0).
- Consequences: The project takes libs/github's GitHubFromAMachine where its commands run, and adopts its decision.
- Serves: Versions that hold
- Applied by: What libs/github offers, taken: GitHubFromAMachine

### Taken from the libraries

Architecture decision · `TakenFromTheLibraries` · **unknown**

- Decided by: trame
- Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.
- Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.
- Serves: Versions that hold
- Applied by: What the libraries offer, taken: CommandsOnAMachine, What the libraries offer, taken: ThePageInABrowser, The library's keys command, What libs/npm offers, taken: PublishedFromAMachine

### github

Package · `githubLibrary`

- Owner: trame
- Name: github
- Version: 0.7.0
- How it joins the graph: library
- Its path: ../github/releases/0.7.0
- Serves: Versions that hold

### npm

Package · `npmLibrary`

- Owner: trame
- Name: npm
- Version: 0.7.0
- How it joins the graph: library
- Its path: ../npm/releases/0.7.0
- Serves: Versions that hold

### What the libraries offer, taken: CommandsOnAMachine

Technical choice · `CommandsTaken` · **held**

- Decided by: trame
- Context: Every project runs the same commands on its own graph: the engine's own reached its modules, out of reach of any project's choice.
- In: Local

### What libs/github offers, taken: GitHubFromAMachine

Technical choice · `GitHubTaken`

- Decided by: trame
- Context: Every library publishes on npm with libs/npm's command, whose npm-trust reads the runs of the library's workflows: on GitHub, by its command line.
- In: Local

### The library's keys command

Technical choice · `KeysCheckedHere` · **held**

- Decided by: trame
- Context: A key copied wrong into the graph counts no signature, and one its person no longer signs with counts old ones still: the graph alone cannot tell.
- Chooses: Keys
- Takes: Keys checked on a machine
- In: Local
- Serves: Keys as their people publish them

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

## Signatures · Words

### The language of the library's words

Decision · `WordsLanguage`

- Decided by: trame
- Value: { tag: en-GB }

## Signatures · Workspace

### Each commit signed

Standard · `SignedCommits`

- Maintained by: trame
- Source: Git manual: git-config (commit.gpgSign: a boolean, whether every commit is signed)
- Address: https://git-scm.com/docs/git-config#Documentation/git-config.txt-commitgpgSign
- Constants: { each: { value: commit.gpgsign, meaning: Whether git signs every commit }, on: { value: true, meaning: It does } }
- Serves: Keys as their people publish them

### A key made by OpenSSH

Standard · `SshKeyMaking`

- Maintained by: trame
- Source: OpenSSH manual: ssh-keygen (-t ed25519, -f its file, -C its comment); ssh (~/.ssh, a public key's file beside its private one)
- Address: https://man.openbsd.org/ssh-keygen
- Constants: { directory: { value: .ssh, meaning: Where a person's keys are, from their home }, type: { value: -t, meaning: The type of the key made }, ed25519: { value: ed25519, meaning: An Ed25519 key, the one evidence is signed with }, file: { value: -f, meaning: Its file }, comment: { value: -C, meaning: Its comment } }
- Serves: Keys as their people publish them

### Where a new signing key is made

Decision · `NewSigningKey`

- Decided by: trame
- Value: { at: .ssh/trame-signing }
- Rejected: The person's first key (id_ed25519), a key they log in with elsewhere would sign their commits and evidence

### A workspace as a scenario sets it

Decision · `WorkspaceSamples`

- Decided by: trame
- Value: { person: { handle: ada, identities: { github: ada }, keys: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda, tokens: {  }, today: 2026-12-28 }, key: { file: /home/ada/.ssh/signing, public: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAdaAda }, other: { file: /home/ada/.ssh/id_ed25519, public: ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIOtherOtherOtherOtherOtherOtherOtherOther } }

### A workspace prepared to sign as its person

Architecture decision · `PreparedToSign` · **held**

- Decided by: trame
- Context: doctor --by says that git does not sign as the person where they work, and the line that corrects it; a newcomer types each line, and on a shared machine git's own configuration signs with another's key.
- Consequences: SigningPrepared, an add-on of trame join, sets this repository's git to sign each commit with the file of a key the person declares, found in their SSH directory (KeyFiles: KeysOfSshDirectory), or with a key of their own made for it by ssh-keygen, their passphrase typed by them (NewSigningKey); never the key git signs with now, and nothing outside this repository's configuration and ~/.ssh.
- Rejected: The key git signs with now declared as theirs, on a shared machine it is another's (rtx2's is ghalaax's); A passphrase join chooses, the key is theirs, and so is what protects it
- Serves: Keys as their people publish them
- Applied by: What a workspace lacks to sign as its person, Keys in the person's SSH directory, Key files in the scenarios, What prepares a person, in the scenarios

### A person's workspace signs as them

Architecture decision · `SignedWhereTheyWork` · **held**

- Decided by: trame
- Context: A person's commits and evidence are signed by the key git signs with where they work: on rtx2, ghalaax's key in the machine's configuration and claude's in the repository's; a key their actor does not declare, or GitHub does not publish as theirs, signs nothing anyone counts.
- Consequences: SignsAsTheirs, an add-on of trame doctor --by, reads the key at hand (SigningKeys) and git's settings (std's GitSettings): each commit signed by SSH, with a key the actor declares, which each place they are known at publishes (PublishedKeys); it changes nothing, and says the line that corrects what is wrong.
- Rejected: doctor corrects git's configuration, decided by ghalaax on 28 December: doctor asks, and says the line; trame join will make what lacks; Only the keys declared, checked at each merge (KeysAsPublished), a workspace that signs with another key, or not at all, is found only when its records fail to count
- Serves: Keys as their people publish them
- Applied by: The workspace signs as its person, Git in the scenarios, What the scenarios ask of a person

### A person's key files

Port · `KeyFiles`

- Owner: trame
- Declared effects: { find: read, make: write, process, terminal, asynchronous }

### The key files a scenario keeps.

Port · `KeyFilesKept`

- Owner: trame
- Declared effects: 

### Key files in memory

Function · `KeyFilesInMemory` · **held**

- Owner: trame
- Serves: Keys as their people publish them
- Implements: A person's key files, The key files a scenario keeps.

### What a workspace lacks to sign as its person

Function · `SigningPrepared` · **held**

- Owner: trame
- Parameters: { keys: seals.SigningKeys, files: workspace.KeyFiles, git: std/repository.GitSettings, written: std/repository.GitSettingsWritten, signing: seals.GitSigning, commits: workspace.SignedCommits, place: workspace.NewSigningKey, say: workspace.PreparationWords }
- Serves: Keys as their people publish them
- Depends on: The key at hand, A person's key files, Git's signing of commits, Each commit signed, Where a new signing key is made, What the library says of what a workspace lacks

### The workspace signs as its person

Function · `SignsAsTheirs` · **held**

- Owner: trame
- Parameters: { keys: seals.SigningKeys, git: std/repository.GitSettings, commits: workspace.SignedCommits, published: published.PublishedKeys, counts: std/algebra.Counts, say: workspace.WorkspaceWords }
- Serves: Keys as their people publish them
- Depends on: The key at hand, Each commit signed, Where keys are published, What the library says of a person's workspace

### What the scenario of the preparation checks

Message catalog · `PreparationChecks`

- Owner: trame
- Written in: The language of the library's words

### What the library says of what a workspace lacks

Message catalog · `PreparationWords`

- Owner: trame
- Written in: The language of the library's words

### What the scenario of the workspace checks

Message catalog · `WorkspaceChecks`

- Owner: trame
- Written in: The language of the library's words

### What the library says of a person's workspace

Message catalog · `WorkspaceWords`

- Owner: trame
- Written in: The language of the library's words

### Keys in the person's SSH directory

Implementation · `KeysOfSshDirectory`

- Owner: trame
- Parameters: { ssh: workspace.SshKeyMaking, keygen: seals.SshSignatureFormat, git: seals.GitSigning, encodings: std/system.NodeEncodings, cli: std/system.NodeCli, events: std/system.NodeEvents, exit: std/system.ExitStatus, counts: std/algebra.Counts }
- Implements: A person's key files
- Depends on: A key made by OpenSSH, SSH signatures, Git's signing of commits

### Git in the scenarios

Technical choice · `GitOfTheScenarios` · **held**

- Decided by: trame
- Context: A person's git configuration is theirs, on their machine: the scenarios say what it holds.
- In: Test
- Serves: Keys as their people publish them

### Key files in the scenarios

Technical choice · `KeyFilesOfTheScenarios` · **held**

- Decided by: trame
- Context: A person's key files are theirs, on their machine, and ssh-keygen asks them their passphrase: the scenarios say what the machine holds.
- Chooses: Key files in memory
- In: Test
- Serves: Keys as their people publish them

### What the scenarios ask of a person

Technical choice · `NeedsOfTheScenarios` · **held**

- Decided by: trame
- Context: A project that takes SignsAsTheirs chooses it as an add-on of PersonNeeds: the scenario reaches it as such a project does, through the extension point.
- Chooses: The workspace signs as its person
- In: Test
- Serves: Keys as their people publish them

### What prepares a person, in the scenarios

Technical choice · `PreparationsOfTheScenarios` · **held**

- Decided by: trame
- Context: A project that takes SigningPrepared chooses it as an add-on of PersonPreparations: the scenario reaches it so.
- Chooses: What a workspace lacks to sign as its person
- In: Test
- Serves: Keys as their people publish them

### A workspace prepared to sign as its person

Scenario · `WorkspacePreparedToSign` · **held**

- Owner: trame
- Parameters: { preparations: std/tooling.PersonPreparations, keys: seals.KeysKept, files: workspace.KeyFilesKept, git: std/repository.GitSettings, kept: std/repository.GitSettingsKept, signing: seals.GitSigning, commits: workspace.SignedCommits, data: workspace.WorkspaceSamples, checks: workspace.PreparationChecks }
- Verifies: What a workspace lacks to sign as its person, Key files in memory, The key at hand, in memory
- In: Test
- Depends on: The key a scenario gives, The key files a scenario keeps., Git's signing of commits, Each commit signed, A workspace as a scenario sets it, What the scenario of the preparation checks

### A workspace signs as its person, or says why not

Scenario · `WorkspaceSignsAsItsPerson` · **held**

- Owner: trame
- Parameters: { needs: std/tooling.PersonNeeds, keys: seals.KeysKept, git: std/repository.GitSettingsKept, published: keys.KeysPublishedKept, commits: workspace.SignedCommits, data: workspace.WorkspaceSamples, say: workspace.WorkspaceWords, checks: workspace.WorkspaceChecks }
- Verifies: The workspace signs as its person, The key at hand, in memory, Keys published in memory
- In: Test
- Depends on: The key a scenario gives, The keys a scenario publishes, Each commit signed, A workspace as a scenario sets it, What the library says of a person's workspace, What the scenario of the workspace checks
