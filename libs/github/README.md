# libs/github

What a project asks GitHub, answered by strategies of std's ports, written once: GitHub as a provider, as libs/npm is
npm's. std keeps the ports; this library keeps GitHub's strategies, and takes std's own adapters of GitHub over time.

- `members`: who holds which role on a repository (std's extension point `PlatformMembers`), read from its
  collaborators and given by GitHub's command line, never taken away (`MembersOnGitHub`).

A project chooses a strategy by a binding of its own, and proves it where it runs it: Trame's `PeopleSet`.
