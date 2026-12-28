# Switches

*Every branch of the product's code (each if, conditional expression, switch, logical operator outside a condition and catch), classed by what decides it, as of 28 December 2026. A word of a decision compared is a way of doing chosen inside a body: a strategy hidden there, refused until it is a strategy of a port that a binding chooses. The others are catalogued, the classes the product's scenarios must run both ways first.*

> **36 branches in 7 bodies; 0 strategies hidden**

| Class | What decides it | Branches |
|---|---|---|
| Word of a decision | A decided value compared with a word: a way of doing chosen inside the body, refused | 0 |
| Rule | A decided value against what the body receives or is answered: a rule of the product | 0 |
| Data | What the body receives, or what a port answers with it: the product's data | 29 |
| Decided | A decided value alone: a flag, a threshold | 0 |
| Answer | What a port answers alone, or a failure caught | 1 |
| Own workings | Nothing the graph passes: the body's constants and its own values | 6 |

<a id="business"></a>

## Data

What the body receives, or what a port answers with it: the product's data

| Node | Branches | Run both ways |
|---|---|---|
| [The address a person's commits should carry](access.md#AddressExpected) | 2 | 0 |
| [The address of a person's commits, prepared](access.md#AddressPrepared) | 2 | 0 |
| [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) | 3 | 0 |
| [A person's access on GitHub](access.md#GitHubAccess) | 13 | 0 |
| [GitHub's users, by its public API](access.md#UsersOfGitHubsApi) | 3 | 0 |
| [Members on GitHub, by its command line](members.md#MembersOnGitHub) | 6 | 0 |

<a id="answer"></a>

## Answer

What a port answers alone, or a failure caught

| Node | Branches | Run both ways |
|---|---|---|
| [GitHub's users, by its public API](access.md#UsersOfGitHubsApi) | 1 | 0 |

<a id="internal"></a>

## Own workings

Nothing the graph passes: the body's constants and its own values

| Node | Branches | Run both ways |
|---|---|---|
| [A person's access on GitHub](access.md#GitHubAccess) | 5 | 0 |
| [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine) | 1 | 0 |
