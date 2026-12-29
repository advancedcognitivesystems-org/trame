/** GitHub · Members */

import { code } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { implementation } from "#trame/kinds/implementation"
import { adr } from "#trame/kinds/adr"
import { PlatformMembers, IdentityPlaces } from "#std/repository"
import { GitHubRepositoryApi } from "./repository"
import { NodeCli, NodeEvents, ExitStatus } from "#std/system"
import { Texts } from "#std/algebra"
import { GitHubAProvider } from "./product"

// Who holds which right on a repository of GitHub (std 0.57.0's PlatformMembers): GitHub's roles on a repository, the
// least first, and its API for a repository's collaborators, over GitHub's command line. A role is given, never taken
// away: taking one away stays an administrator's act of its own.

/**
 * A repository's roles on GitHub
 * The roles GitHub gives a person on a repository of an organization, the least first, and the word its API takes to
 * give read and write (pull and push); it takes the others by their names.
 */
export const GitHubRoles = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub Docs: Repository roles for an organization (read, triage, write, maintain, admin); REST API: Add a repository collaborator (permission: pull, triage, push, maintain, admin)",
  url: "https://docs.github.com/en/organizations/managing-user-access-to-your-organizations-repositories/managing-repository-roles/repository-roles-for-an-organization",
  constants: {
    read: { value: "read", meaning: "Reads and clones the repository, opens issues and comments" },
    triage: { value: "triage", meaning: "Read, and manages issues and pull requests without writing" },
    write: { value: "write", meaning: "Triage, and pushes to the repository" },
    maintain: { value: "maintain", meaning: "Write, and manages the repository without its sensitive settings" },
    admin: { value: "admin", meaning: "Everything, its settings and who may act included" },
    readGiven: { value: "pull", meaning: "The word the API takes to give read" },
    writeGiven: { value: "push", meaning: "The word the API takes to give write" },
  },
})

/**
 * A repository's collaborators on GitHub
 * Where GitHub's API lists who holds a role on a repository, its owners included, each by their login and the role it
 * names, and where it gives one: a person put as a collaborator with a permission.
 */
export const GitHubCollaborators = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub REST API: List repository collaborators (login, role_name; per_page at most 100), Add a repository collaborator (PUT, permission)",
  url: "https://docs.github.com/en/rest/collaborators/collaborators",
  constants: {
    collaborators: { value: "/collaborators", meaning: "After a repository: its collaborators" },
    listed: { value: "?per_page=100", meaning: "As many as GitHub lists on one page" },
    login: { value: "login", meaning: "A collaborator's login" },
    role: { value: "role_name", meaning: "The role a collaborator holds, as GitHub names it" },
    permission: { value: "permission", meaning: "The permission a collaborator is given" },
  },
})

/**
 * Members on GitHub, by its command line
 * Who holds which role on a repository, read by gh api from its collaborators, its owners included (admin); a role
 * given by putting the person as a collaborator with the permission the API takes, never taking one away, with the
 * token of whoever runs it (an administrator, to give one). A list that cannot be read is nothing; a call that fails
 * stops what gives, answered by its path.
 */
export const MembersOnGitHub = implementation({
  owner: "trame",
  implements: [PlatformMembers],
  deps: {
    api: GitHubRepositoryApi, collaborators: GitHubCollaborators, roles: GitHubRoles, places: IdentityPlaces, cli: NodeCli, events: NodeEvents,
    exit: ExitStatus, texts: Texts,
  },
  body: code.file("./code/members-on-github.ts"),
})

/**
 * GitHub's members, by its command line
 * Who holds which role on a repository is read and given through GitHub's command line, with the token of whoever runs
 * it, as std's adapters of GitHub do.
 */
export const MembersByGitHubsCommandLine = adr({
  owner: "trame",
  context: "Who holds which role on a repository is GitHub's to say and to change, with an administrator's token; std's adapters of GitHub call its API by its command line, with the token of whoever runs it.",
  consequences: "MembersOnGitHub reads a repository's collaborators and gives a role by gh api; a project chooses it where its people are set, and proves it by a check that reads them.",
  rejected: {
    "A client of GitHub's API in the library": "a package more to keep safe, and a token for it to find, where gh already holds the person's",
    "Roles taken away when the graph gives none": "decided by ghalaax on 24 December: what the graph does not give is said, and taken away by an administrator, apart",
  },
  serves: [GitHubAProvider],
  appliedBy: [MembersOnGitHub],
})
