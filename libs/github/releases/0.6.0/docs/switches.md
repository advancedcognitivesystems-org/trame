# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 29 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **107 branches in 15 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 2 |
| Data | What the body receives, or what a port answers with it: the product's data | 89 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 6 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 10 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub) | `src/access.ts:390` | a truth | `(await github.addSigningKey(read.token, publicFile, title.title))` | [GitHub, for a person who joins](access.md#GitHubForJoining), [The key at hand](../.trame/signatures/docs/seals.md#SigningKeys), [Where a token lives](../.trame/std/docs/repository.md#TokenPlaces), [What a signing key is called on GitHub](access.md#SigningKeyTitle) | not measured |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | `src/code/github-cli-runs.ts:47` | a truth | `!(await ends([gh.run, gh.download, run, gh.repo, repository, gh.pattern, pattern, gh.dir, dir]))` | [The artefact that keeps a shipment's evidence](../.trame/std/docs/repository.md#EvidenceArtefacts) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [The address a person's commits should carry](access.md#AddressExpected) | 2 | 0 |
| [The address of a person's commits, prepared](access.md#AddressPrepared) | 2 | 0 |
| [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) | 3 | 0 |
| [A person's access on GitHub](access.md#GitHubAccess) | 13 | 0 |
| [GitHub, for a person who joins, by its command line](access.md#JoiningByGitHubsCommandLine) | 5 | 0 |
| [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub) | 5 | 0 |
| [A person's login and token on GitHub, prepared](access.md#LoginPrepared) | 4 | 0 |
| [GitHub's users, by its public API](access.md#UsersOfGitHubsApi) | 3 | 0 |
| [Members on GitHub, by its command line](members.md#MembersOnGitHub) | 6 | 0 |
| [The automatic merge, by GitHub's command line](repository.md#AutoMergeByGitHubCli) | 1 | 0 |
| [GitHub's pull requests, by its command line](repository.md#GitHubCliPullRequests) | 17 | 0 |
| [GitHub's command line](repository.md#GitHubCliRepository) | 22 | 0 |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | 4 | 0 |
| [GitHub's command line in memory](scenarios.md#GitHubHere) | 2 | 0 |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [A person's signing key, published on GitHub](access.md#KeyPublishedOnGitHub) | 1 | 0 |
| [A person's login and token on GitHub, prepared](access.md#LoginPrepared) | 4 | 0 |
| [GitHub's users, by its public API](access.md#UsersOfGitHubsApi) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [A person's access on GitHub](access.md#GitHubAccess) | 5 | 0 |
| [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine) | 1 | 0 |
| [GitHub's command line](repository.md#GitHubCliRepository) | 2 | 0 |
| [GitHub's command line, for runs](repository.md#GitHubCliRuns) | 2 | 0 |
