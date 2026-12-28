# Architecture decisions

*The choices that shape the product without being values, in force on 28 December 2026: why each was taken, what was rejected, and the nodes that apply it.*

> **5 architecture decisions, 1 held by the nodes that apply them**

| Decision | Status | Applied by |
|---|---|---|
| [A person's access, asked of GitHub by its command line](access.md#AccessByGitHubsCommandLine) | unknown | [A person's access on GitHub](access.md#GitHubAccess), [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine) |
| [Commits that GitHub shows verified](access.md#CommitsVerifiedByTheirAddress) | unknown | [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub) |
| [GitHub's members, by its command line](members.md#MembersByGitHubsCommandLine) | unknown | [Members on GitHub, by its command line](members.md#MembersOnGitHub) |
| [What people decided is merged by a person](sdlc.md#MergedByPeopleWhenTheyDecided) | **held** | [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging) |
| [Taken from the libraries](taken.md#TakenFromTheLibraries) | **unknown** | [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken) |

## GitHub · Access

<a id="AccessByGitHubsCommandLine"></a>

### A person's access, asked of GitHub by its command line

`AccessByGitHubsCommandLine` · `src/access.ts:102` · published

What a person's token may do on GitHub is GitHub's to say: its command line asks it with the token, as std's adapters of GitHub do.

Context: Whose a token is, when it ends and what it holds on a repository, only GitHub says: the token's own settings are not readable, but each answer of its API says whose it is and, for a token that ends, when; a repository says what its user may do there.

Consequences: GitHubAccess asks GitHub's API by gh, with the token read where the person's actor says it lives (a file, or gh's own login: TokenOfGitHubsCommandLine), and judges what it says by std's AccessJudged; a project chooses them where its people's commands run, and proves them by a check that runs trame doctor --by.

| Rejected | Why |
|---|---|
| The token's permissions read one by one | GitHub says none of a fine-grained token's permissions: what a repository says its user may do, and the commands that use them, are what tell |
| A client of GitHub's API in the library | a package more to keep safe, where gh already makes the calls |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [A person's access on GitHub](access.md#GitHubAccess), [The token GitHub's command line holds](access.md#TokenOfGitHubsCommandLine)

<a id="CommitsVerifiedByTheirAddress"></a>

### Commits that GitHub shows verified

`CommitsVerifiedByTheirAddress` · `src/access.ts:151` · published

Decided by ghalaax on 28 December: the address of a person's commits is the one GitHub gives their account, unless their actor declares another.

Context: GitHub shows a commit signed by SSH verified only when the address it carries is one GitHub verifies for the account that holds the key: a commit carrying another address is shown unverified, whatever its signature.

Consequences: CommitAddressOnGitHub reads the address git gives the person's commits where they work (std's GitSettings) and compares it with the one their actor declares (identities.email), or else the one GitHub gives their account (its id and login, read from its public API without a token); it says the line that corrects it.

| Rejected | Why |
|---|---|
| Always declared on the actor | decided by ghalaax on 28 December: GitHub's own address by default, which nobody has to write |
| The account's addresses read by its token | a token that may read them is one more right a person grants, for what GitHub already gives everyone |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [The address of a person's commits, as GitHub verifies it](access.md#CommitAddressOnGitHub)

## GitHub · Members

<a id="MembersByGitHubsCommandLine"></a>

### GitHub's members, by its command line

`MembersByGitHubsCommandLine` · `src/members.ts:78` · published

Who holds which role on a repository is read and given through GitHub's command line, with the token of whoever runs it, as std's adapters of GitHub do.

Context: Who holds which role on a repository is GitHub's to say and to change, with an administrator's token; std's adapters of GitHub call its API by its command line, with the token of whoever runs it.

Consequences: MembersOnGitHub reads a repository's collaborators and gives a role by gh api; a project chooses it where its people are set, and proves it by a check that reads them.

| Rejected | Why |
|---|---|
| A client of GitHub's API in the library | a package more to keep safe, and a token for it to find, where gh already holds the person's |
| Roles taken away when the graph gives none | decided by ghalaax on 24 December: what the graph does not give is said, and taken away by an administrator, apart |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [Members on GitHub, by its command line](members.md#MembersOnGitHub)

## GitHub · SDLC

<a id="MergedByPeopleWhenTheyDecided"></a>

### What people decided is merged by a person

`MergedByPeopleWhenTheyDecided` · `src/sdlc.ts:88` · status: **held** · published

A pull request that changes a lock waits for a person; any other is merged by GitHub once it holds.

Context: Most pull requests change code, which its checks prove; a few change what people decided (a lock), which a check cannot approve for them.

Consequences: The project chooses std's way MergedUnlessDecided: GitHub merges a pull request once it holds, unless it changes a lock; the workflow keeps it from merging then, and pull-request says why.

| Rejected | Why |
|---|---|
| Merged by GitHub whatever it changes | what people decided would reach main without a person |
| Merged by a person, always | each pull request would wait for a person, even one that changes nothing people decided |

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [Merged once it holds, unless people decided](sdlc.md#OurWayOfMerging)

## GitHub · What it takes

<a id="TakenFromTheLibraries"></a>

### Taken from the libraries

`TakenFromTheLibraries` · `src/taken.ts:65` · status: **unknown** · published

The commands every project runs and its page, as the libraries compose them, taken whole.

Context: Every project runs the commands of libs/commands and shows its graph in libs/documents' page: the libraries compose what these need, with their reasons.

Consequences: The project takes each composition whole in its environments; what a release of a library adds reaches it with the release.

- Decided by: trame
- Serves: [GitHub, a provider](product.md#GitHubAProvider)
- Applied by: [What the libraries offer, taken: CommandsOnAMachine](taken.md#CommandsTaken), [What the libraries offer, taken: ThePageInABrowser](taken.md#PageTaken), [What libs/npm offers, taken: PublishedFromAMachine](taken.md#PublishedTaken)
- Adopts: [The commands, taken whole](../.trame/commands/docs/compositions.md#CommandsTakenWhole), [The documents' choices, taken whole](../.trame/documents/docs/compositions.md#DocumentsTakenWhole), [Published from a machine, taken whole, under Trame's names](../.trame/npm/docs/publication.md#PublishedUnderTrameNames)
