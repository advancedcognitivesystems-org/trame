# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 29 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **79 branches in 10 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 18 |
| Data | What the body receives, or what a port answers with it: the product's data | 33 |
| Decided | A decided value alone: a flag, a threshold | 1 |
| Answer | What a port answers alone, or a failure caught | 21 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 6 |

<a id="rule"></a>

## Rule

A decided value against what the body receives or is answered: a rule of the product

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:23` | a presence | `onNpm === undefined` | [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:34` | an equality | `first === true && cli.versions(onNpm).includes(placeholder.stage)` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:35` | a truth | `deprecates` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:36` | a truth | `counts.isEmpty(would)` | [npm's command line](registry.md#NpmCli), [The versions a project froze](publication.md#FrozenVersions), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject), [The sources of each origin](../.trame/std/docs/tooling.md#OriginSources) | not measured |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:47` | an equality | `first !== true \|\| !cli.versions(onNpm).includes(placeholder.stage) \|\| cli.deprecated(onNpm, placeholder.stage)` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [Published on npm](publication.md#PublishOnNpm) | `src/code/publish-on-npm.ts:48` | a truth | `cli.deprecate(onNpm, placeholder.stage, say.placeholderMessage())` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | `src/code/trust-on-npm.ts:22` | a presence | `onNpm === undefined` | [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | `src/code/trust-on-npm.ts:37` | a truth | `!found.read` | [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject), [The runs of a repository](../.trame/std/docs/repository.md#Runs) | not measured |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | `src/code/trust-on-npm.ts:39` | an equality | `last?.failed !== true` | [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject), [The runs of a repository](../.trame/std/docs/repository.md#Runs) | not measured |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | `src/code/trust-on-npm.ts:43` | a truth | `!cli.revoke(onNpm, id)` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | `src/code/trust-on-npm.ts:45` | a truth | `!cli.trust(onNpm, repository, file)` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject) | not measured |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | `src/code/trust-on-npm.ts:46` | a truth | `(await runs.rerun(repository, last.run))` | [The names on npm](registry.md#NpmNames), [The project at hand](../.trame/std/docs/engine.md#TheProject), [The runs of a repository](../.trame/std/docs/repository.md#Runs) | not measured |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:19` | a presence | `found === undefined` | [The names on npm](registry.md#NpmNames) | not measured |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:23` | an equality | `name === names.language` | [The names on npm](registry.md#NpmNames) | not measured |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:26` | an equality | `name === names.language && version.startsWith(before) && version.endsWith(after)` | [The names on npm](registry.md#NpmNames) | not measured |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:31` | a presence | `onIt === undefined` | [The names on npm](registry.md#NpmNames) | not measured |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:60` | a presence | `names.names[name] === undefined` | [The names on npm](registry.md#NpmNames) | not measured |
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:64` | a presence | `found === undefined \|\| name === undefined` | [npm's command line](registry.md#NpmCli), [The names on npm](registry.md#NpmNames) | not measured |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [The newest version frozen](publication.md#NewestFrozen) | 1 | 0 |
| [The repository, brought onto npm](publication.md#OntoNpm) | 4 | 0 |
| [Every project of the repository, published on npm](publication.md#PublishAllOnNpm) | 3 | 0 |
| [Published on npm](publication.md#PublishOnNpm) | 5 | 0 |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | 2 | 0 |
| [npm on the machine](registry.md#NpmOnTheMachine) | 5 | 0 |
| [Packages from npm](registry.md#NpmRegistry) | 7 | 0 |
| [npm in memory](scenarios.md#NpmInMemory) | 6 | 0 |

<a id="decided"></a>

## Decided

A decided value alone: a flag, a threshold

| Node | Place | Test | Condition | Decided by | Run by the scenarios |
|---|---|---|---|---|---|
| [Packages from npm](registry.md#NpmRegistry) | `src/code/npm-registry.ts:63` | a presence | `Object.entries(names.names).find(([, onIt]) => onIt === found?.name)` | [The names on npm](registry.md#NpmNames) | not measured |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [Published on npm](publication.md#PublishOnNpm) | 6 | 0 |
| [A library's releases](publication.md#ReleasesOfALibrary) | 1 | 0 |
| [Every project's workflow, trusted again](publication.md#TrustAllOnNpm) | 1 | 0 |
| [A package's workflow, trusted again](publication.md#TrustOnNpm) | 6 | 0 |
| [npm on the machine](registry.md#NpmOnTheMachine) | 7 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [The repository, brought onto npm](publication.md#OntoNpm) | 2 | 0 |
| [npm in memory](scenarios.md#NpmInMemory) | 4 | 0 |
