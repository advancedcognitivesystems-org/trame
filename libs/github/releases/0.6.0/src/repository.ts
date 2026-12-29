/** GitHub · Repository */

import { code } from "#trame/kernel"
import { standard } from "#trame/kinds/standard"
import { implementation } from "#trame/kinds/implementation"
import { fn } from "#trame/kinds/function"
import { port } from "#trame/kinds/port"
import { adr } from "#trame/kinds/adr"
import { binding } from "#trame/kinds/binding"
import { Counts, Texts, ValueTypes } from "#std/algebra"
import { Sha256 } from "#std/algorithms"
import { Time } from "#std/measures"
import { AutoMerge, EvidenceArtefacts, MergeMethods, PullRequests, ReadBackPatience, RepositoryApi, RepositoryCompared, Runs } from "#std/repository"
import { ExitStatus, NodeCli, NodeEncodings, NodeEvents } from "#std/system"
import { EarlierVersions } from "#std/tooling"
import { Adapter } from "#std/patterns"
import { GitHubAProvider } from "./product"

// GitHub's adapters of std's ports (libs/github 0.6.0, decided by ghalaax on 29 December): its API and command line for
// a repository, its pull requests and their automatic merge, the runs of its workflows, and where a project's history
// is read on its site. std keeps the ports and their realizations in memory; a project chooses these where it runs.

/**
 * GitHub's API for a repository
 * The calls and the words that set a repository: its merge methods, automatic merges and merged branches deleted, its
 * rulesets (a branch, the rules that protect it: no deletion, no rewriting, a pull request, the status checks required),
 * the rules in force on a branch, its pages built by a workflow; and GitHub's command line, which makes the calls with
 * the token of whoever runs it.
 */
export const GitHubRepositoryApi = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub REST API: Repositories (Get, Update a repository), Rules (Get rules for a branch; Get, Create and Update a repository ruleset), Pages (Get, Create a GitHub Pages site, build_type workflow), Deployment environments (Get, Create or update an environment: reviewers, deployment_branch_policy), Deployment branch policies (List, Create), Users (Get a user); GitHub CLI manual: gh api (--method, --input)",
  url: "https://docs.github.com/en/rest/repos/rules",
  constants: {
    program: { value: "gh", meaning: "GitHub's command line, with the token of the person who runs it" },
    api: { value: "api", meaning: "Calls GitHub's API" },
    method: { value: "--method", meaning: "The method of the call" },
    patch: { value: "PATCH", meaning: "Changes what it names" },
    post: { value: "POST", meaning: "Creates" },
    put: { value: "PUT", meaning: "Replaces" },
    input: { value: "--input", meaning: "The body of the call, read from a file" },
    standardInput: { value: "-", meaning: "As a file: what the command is given" },
    repos: { value: "repos/", meaning: "Before the repository, owner/name" },
    rulesets: { value: "/rulesets", meaning: "After it: its rulesets" },
    branchRules: { value: "/rules/branches/", meaning: "After it, before a branch: the rules in force on the branch" },
    pages: { value: "/pages", meaning: "After it: its pages" },
    separator: { value: "/", meaning: "Between the steps of a path" },
    allowMerge: { value: "allow_merge_commit", meaning: "Whether a pull request may be merged with a merge commit" },
    allowSquash: { value: "allow_squash_merge", meaning: "Whether it may be squashed" },
    allowRebase: { value: "allow_rebase_merge", meaning: "Whether it may be rebased" },
    allowAutoMerge: { value: "allow_auto_merge", meaning: "Whether GitHub may merge it once it holds, when asked" },
    deleteBranch: { value: "delete_branch_on_merge", meaning: "Whether its branch is deleted once merged" },
    name: { value: "name", meaning: "The name of a ruleset" },
    target: { value: "target", meaning: "What a ruleset protects" },
    branchTarget: { value: "branch", meaning: "Branches" },
    enforcement: { value: "enforcement", meaning: "Whether a ruleset applies" },
    active: { value: "active", meaning: "It applies" },
    conditions: { value: "conditions", meaning: "Which branches it protects" },
    refName: { value: "ref_name", meaning: "By their names" },
    include: { value: "include", meaning: "Those it protects" },
    exclude: { value: "exclude", meaning: "Those it leaves out" },
    heads: { value: "refs/heads/", meaning: "Before a branch's name" },
    rules: { value: "rules", meaning: "Its rules" },
    type: { value: "type", meaning: "The kind of a rule" },
    parameters: { value: "parameters", meaning: "What a rule is given" },
    deletion: { value: "deletion", meaning: "The branch is never deleted" },
    nonFastForward: { value: "non_fast_forward", meaning: "The branch is never rewritten" },
    pullRequest: { value: "pull_request", meaning: "The branch receives nothing but pull requests" },
    approvals: { value: "required_approving_review_count", meaning: "How many approvals a pull request needs" },
    dismissStale: { value: "dismiss_stale_reviews_on_push", meaning: "Whether a push dismisses the approvals given (GitHub's default: no)" },
    codeOwners: { value: "require_code_owner_review", meaning: "Whether the owners of the files changed must approve (GitHub's default: no)" },
    lastPush: { value: "require_last_push_approval", meaning: "Whether the last push needs an approval of its own (GitHub's default: no)" },
    threads: { value: "required_review_thread_resolution", meaning: "Whether every thread of the review must be resolved (GitHub's default: no)" },
    methods: { value: "allowed_merge_methods", meaning: "How a pull request may be merged" },
    statusChecks: { value: "required_status_checks", meaning: "The checks a pull request must pass" },
    strict: { value: "strict_required_status_checks_policy", meaning: "Whether the branch must be up to date with the main one first" },
    context: { value: "context", meaning: "A check, by the name of the job that runs it" },
    buildType: { value: "build_type", meaning: "How the pages are built" },
    workflow: { value: "workflow", meaning: "By a workflow" },
    id: { value: "id", meaning: "The identifier of a ruleset, or of a user" },
    environments: { value: "/environments/", meaning: "After the repository, before an environment's name: a deployment environment" },
    branchPolicies: { value: "/deployment-branch-policies", meaning: "After an environment: the branches it deploys from" },
    users: { value: "users/", meaning: "Before a login: a user of GitHub" },
    reviewers: { value: "reviewers", meaning: "Who must approve a job that deploys to an environment" },
    reviewer: { value: "reviewer", meaning: "In a rule that protects an environment: one who approves" },
    user: { value: "User", meaning: "The type of a reviewer who is a person" },
    login: { value: "login", meaning: "A user's login" },
    protectionRules: { value: "protection_rules", meaning: "What protects an environment, as GitHub gives it" },
    branchPolicy: { value: "deployment_branch_policy", meaning: "From which branches an environment deploys" },
    protectedBranches: { value: "protected_branches", meaning: "Whether it deploys from every protected branch" },
    customPolicies: { value: "custom_branch_policies", meaning: "Whether it deploys from the branches its policies name" },
    policies: { value: "branch_policies", meaning: "The policies listed, as GitHub gives them" },
  },
})

/**
 * GitHub's command line
 * Applies the settings by gh api, with the token of whoever runs it: the merge methods, the automatic merge and the
 * deletion of merged branches; the ruleset named after the branch, created or replaced, whose rule of pull requests asks
 * nothing but the approvals decided (GitHub's defaults otherwise); the pages built by a workflow, created or replaced;
 * then reads the repository back until it holds what was applied, as patient as decided (std 0.55.0). Reads back the
 * repository, the rules in force on the branch, and its pages when asked. A call that fails stops what applies, and is
 * answered.
 */
export const GitHubCliRepository = implementation({
  owner: "trame", implements: [RepositoryApi],
  deps: {
    api: GitHubRepositoryApi, compared: RepositoryCompared, patience: ReadBackPatience, time: Time, cli: NodeCli, events: NodeEvents, exit: ExitStatus,
    methods: MergeMethods, counts: Counts, texts: Texts, values: ValueTypes,
  },
  body: code.file("./code/github-cli-repository.ts"),
})

/**
 * GitHub's API for pull requests
 * The calls that list the pull requests a branch has open, open one, and what GitHub answers of it.
 */
export const GitHubPullRequestsApi = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub REST API: Pulls (List pull requests: head, state; Create a pull request: title, head, base, body; number, html_url; Get a pull request: head.ref, head.sha, base.ref, state; List pull requests files: filename; Merge a pull request: merge_method), Checks (List check runs for a Git reference: check_runs, name, status, conclusion); GitHub CLI manual: gh api (--method, --input, a query)",
  url: "https://docs.github.com/en/rest/pulls/pulls",
  constants: {
    pulls: { value: "/pulls", meaning: "After the repository: its pull requests" },
    query: { value: "?", meaning: "Opens the parameters of a call" },
    and: { value: "&", meaning: "Between two parameters" },
    equals: { value: "=", meaning: "Between a parameter and its value" },
    head: { value: "head", meaning: "The branch a pull request brings, owner:branch when listed" },
    owner: { value: ":", meaning: "Between the owner and the branch, in head" },
    state: { value: "state", meaning: "Which pull requests are listed" },
    openState: { value: "open", meaning: "Those still open" },
    base: { value: "base", meaning: "The branch it goes into" },
    title: { value: "title", meaning: "Its title" },
    body: { value: "body", meaning: "What it says" },
    number: { value: "number", meaning: "Its number in the repository" },
    url: { value: "html_url", meaning: "Where a person opens it" },
    ref: { value: "ref", meaning: "The name of a branch, in head and base" },
    sha: { value: "sha", meaning: "A commit, by its hash" },
    files: { value: "/files", meaning: "After a pull request: the files it changes" },
    filename: { value: "filename", meaning: "The path of a file it changes" },
    merging: { value: "/merge", meaning: "After a pull request: merges it" },
    method: { value: "merge_method", meaning: "How it is merged" },
    commits: { value: "/commits", meaning: "After the repository: its commits" },
    checkRuns: { value: "/check-runs", meaning: "After a commit: the checks run on it" },
    runs: { value: "check_runs", meaning: "The checks listed" },
    name: { value: "name", meaning: "A check's name" },
    status: { value: "status", meaning: "Whether a check still runs" },
    completed: { value: "completed", meaning: "A check that ended" },
    conclusion: { value: "conclusion", meaning: "How a check ended" },
    success: { value: "success", meaning: "A check that passed" },
    skipped: { value: "skipped", meaning: "A check that did not need to run: it does not keep a merge" },
    perPage: { value: "per_page", meaning: "How many are listed at once" },
    page: { value: "page", meaning: "Which page of a list, from the first" },
    first: { value: "1", meaning: "The first page" },
    most: { value: "100", meaning: "The most a page lists" },
  },
})

/**
 * GitHub's ways of asking a merge once it holds
 * GitHub's command line asks it by GraphQL (enablePullRequestAutoMerge); a session of Claude Code reaches GitHub through
 * a proxy that refuses GraphQL and offers a route of its own, PUT on the pull request's ccr/auto_merge, as it says when
 * GraphQL is called.
 */
export const GitHubAutoMerge = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub CLI manual: gh pr merge (--auto, --merge, --squash, --rebase, --repo); the proxy of a Claude Code session, answering a call to GraphQL: PUT /repos/{owner}/{repo}/pulls/{n}/ccr/auto_merge",
  url: "https://cli.github.com/manual/gh_pr_merge",
  constants: {
    pr: { value: "pr", meaning: "The commands of pull requests" },
    merge: { value: "merge", meaning: "Merges one, or asks it merged" },
    auto: { value: "--auto", meaning: "Once it holds: its checks passed" },
    byMerge: { value: "--merge", meaning: "By a merge commit" },
    bySquash: { value: "--squash", meaning: "Squashed into one commit" },
    byRebase: { value: "--rebase", meaning: "Its commits rebased" },
    repo: { value: "--repo", meaning: "The repository, owner/name" },
    route: { value: "/ccr/auto_merge", meaning: "After the pull request: the route of the proxy that asks GitHub to merge it once it holds" },
    method: { value: "merge_method", meaning: "How it is merged, in the body of that route" },
  },
})

/**
 * GitHub's pull requests, by its command line
 * Lists the pull requests a branch has open and opens one by gh api (REST), with the token of whoever runs it; asks the
 * merge once it holds through the automatic merge chosen where it runs.
 */
export const GitHubCliPullRequests = implementation({
  owner: "trame", implements: [PullRequests],
  deps: { repos: GitHubRepositoryApi, api: GitHubPullRequestsApi, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts, values: ValueTypes, merging: AutoMerge },
  body: code.file("./code/github-cli-pull-requests.ts"),
})

/**
 * The automatic merge, by GitHub's command line
 * gh pr merge --auto, by the method decided: GitHub's GraphQL, with the token of whoever runs it.
 */
export const AutoMergeByGitHubCli = implementation({
  owner: "trame", implements: [AutoMerge],
  deps: { auto: GitHubAutoMerge, repos: GitHubRepositoryApi, methods: MergeMethods, cli: NodeCli, events: NodeEvents, exit: ExitStatus },
  body: code.file("./code/auto-merge-by-github-cli.ts"),
})

/**
 * The automatic merge, in a session of Claude Code
 * The route of the session's proxy, by gh api: PUT on the pull request's ccr/auto_merge, with the method decided.
 */
export const AutoMergeInAClaudeSession = implementation({
  owner: "trame", implements: [AutoMerge],
  deps: { auto: GitHubAutoMerge, repos: GitHubRepositoryApi, api: GitHubPullRequestsApi, cli: NodeCli, events: NodeEvents, exit: ExitStatus, texts: Texts },
  body: code.file("./code/auto-merge-in-a-claude-session.ts"),
})

/**
 * GitHub's runs and attestations
 * The commands that download the artefacts of a run, each into a directory named after it, and verify a file's
 * attestation for a repository (Sigstore, GitHub's artifact attestations).
 */
export const GitHubRunsCli = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub CLI manual: gh run download (--repo, --pattern, --dir); gh attestation verify (--repo)",
  url: "https://cli.github.com/manual/gh_attestation_verify",
  constants: {
    program: { value: "gh", meaning: "GitHub's command line, with the token of whoever runs it" },
    run: { value: "run", meaning: "The runs of workflows" },
    download: { value: "download", meaning: "Downloads a run's artefacts, each into a directory named after it" },
    repo: { value: "--repo", meaning: "The repository, owner/name" },
    pattern: { value: "--pattern", meaning: "The artefacts whose names match, as a glob" },
    dir: { value: "--dir", meaning: "Where they are downloaded" },
    attestation: { value: "attestation", meaning: "The attestations of artefacts" },
    verify: { value: "verify", meaning: "Verifies a file's attestation: it ends well when GitHub attested it for the repository" },
    any: { value: "*", meaning: "In a pattern of names, any characters (a glob, as gh run download --pattern reads it)" },
    prefix: { value: "trame-run-", meaning: "Before the name of the directory a run is downloaded into, in the machine's temporary directory" },
  },
})

/**
 * GitHub's runs, listed and run again
 * The commands that list a workflow's runs, newest first, with the fields asked as JSON, and run the jobs of a run that
 * failed again (std 0.54.0).
 */
export const GitHubRunsAgain = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub CLI manual: gh run list (--workflow, --limit, --json, its fields databaseId and conclusion); gh run rerun (--failed)",
  url: "https://cli.github.com/manual/gh_run_rerun",
  constants: {
    list: { value: "list", meaning: "Lists a repository's runs, newest first" },
    workflow: { value: "--workflow", meaning: "The runs of one workflow, named by its file" },
    limit: { value: "--limit", meaning: "How many runs are listed" },
    newest: { value: "1", meaning: "The newest run alone" },
    json: { value: "--json", meaning: "The fields of each run, written as JSON" },
    separator: { value: ",", meaning: "Separates the fields asked" },
    id: { value: "databaseId", meaning: "The field that holds a run's number" },
    conclusion: { value: "conclusion", meaning: "The field that says how a run ended, empty while it runs" },
    failure: { value: "failure", meaning: "The conclusion of a run that failed" },
    rerun: { value: "rerun", meaning: "Runs a run again" },
    failed: { value: "--failed", meaning: "Only the jobs that failed" },
  },
})

/**
 * GitHub's command line, for runs
 * Downloads the artefacts of a run that keep evidence (any name, then the joint and the word) into a directory of its own,
 * verifies each distinct content once (std 0.41.0),, in the machine's temporary directory, reads
 * each file, verifies each file's attestation for the repository, then removes the directory. A workflow's newest run is
 * the first gh run list gives of it, and a run's failed jobs are run again by gh run rerun --failed (std 0.54.0).
 */
export const GitHubCliRuns = implementation({
  owner: "trame", implements: [Runs],
  deps: { gh: GitHubRunsCli, again: GitHubRunsAgain, named: EvidenceArtefacts, sha: Sha256, cli: NodeCli, events: NodeEvents, exit: ExitStatus, encodings: NodeEncodings, texts: Texts },
  body: code.file("./code/github-cli-runs.ts"),
})

/** Where a project is on GitHub: its repository (owner/name), the branch its versions reach, the path of its documents. */
export interface PlaceOnGitHub {
  readonly repository: string
  readonly branch: string
  readonly path: string
}

/**
 * Where a project is on GitHub
 * What a project decides when its history is read on GitHub: its repository, the branch its versions merge into, the
 * directory of its documents in the repository.
 */
export const PlaceOnGitHubSettings = port<PlaceOnGitHub>({ owner: "trame", declaredEffects: [] })

/**
 * GitHub's history of a path
 * GitHub's site shows the commits of a branch that changed a path (the history of a file or a directory), each a link
 * to the repository as that commit left it.
 */
export const GitHubCommitsOfAPath = standard({
  owner: "trame",
  serves: [GitHubAProvider],
  source: "GitHub Docs, Differences between commit views (the history of a file or directory: the commits of a branch that changed it)",
  url: "https://docs.github.com/en/pull-requests/committing-changes-to-your-project/viewing-and-comparing-commits/differences-between-commit-views",
  constants: {
    site: { value: "https://github.com", meaning: "GitHub's site, before the repository's owner and name" },
    name: { value: "GitHub", meaning: "What the place is called" },
    commits: { value: "commits", meaning: "After the repository, before the branch: the commits of the branch" },
    separator: { value: "/", meaning: "Between the steps of an address" },
  },
})

/**
 * A project's history on GitHub
 * The place an exported page links to for its earlier days and versions: the commits of the project's branch that
 * changed its documents, on GitHub's site.
 */
export const HistoryOnGitHub = fn({
  owner: "trame", implements: [EarlierVersions], serves: [GitHubAProvider],
  deps: { place: PlaceOnGitHubSettings, github: GitHubCommitsOfAPath },
  body: ({ place, github }) => ({
    where: () => ({ url: [github.site, place.repository, github.commits, place.branch, place.path].join(github.separator), name: github.name }),
  }),
})

/**
 * GitHub, from a machine
 * What a project reads of GitHub where its commands run, as libs/github composes it (0.6.0): the runs of its workflows,
 * by GitHub's command line, which npm-trust reads.
 */
export const GitHubFromAMachine = binding({
  owner: "trame",
  chooses: [GitHubCliRuns],
  follows: [Adapter],
  serves: [GitHubAProvider],
  context: "Every library publishes on npm with libs/npm's command, whose npm-trust reads the runs of the library's workflows: on GitHub, by its command line.",
  rejected: { "The choice written by each project": "the same adapter everywhere, copied, to keep in step with the library by hand" },
})

/**
 * GitHub, taken whole
 * A project that runs on GitHub takes GitHubFromAMachine where its commands run, and adopts this decision.
 */
export const GitHubTakenWhole = adr({
  owner: "trame",
  context: "libs/npm's composition reads the runs of a project's workflows through std's port Runs and chooses no provider: each project says where its workflows run.",
  consequences: "A project whose workflows run on GitHub takes GitHubFromAMachine where its commands run, by a choice of its own, and adopts this decision.",
  rejected: { "libs/npm choosing GitHub's runs": "libs/npm would depend on libs/github, which takes libs/npm's composition to publish itself" },
  serves: [GitHubAProvider],
  appliedBy: [GitHubFromAMachine],
})

/**
 * GitHub's adapters, in GitHub's library
 * Decided by ghalaax on 29 December: std's adapters of GitHub moved here, std keeping the ports.
 */
export const AdaptersOfGitHub = adr({
  owner: "trame",
  context: "std held GitHub's API and command line beside its ports: every project read GitHub's words through std, and another forge would have been a second provider in the same library.",
  consequences: "libs/github holds GitHub's adapters of std's ports (GitHubCliRepository, GitHubCliPullRequests, AutoMergeByGitHubCli, AutoMergeInAClaudeSession, GitHubCliRuns, HistoryOnGitHub) and the standards they cite; std keeps the ports and their realizations in memory, and a project chooses the adapters from libs/github where it runs.",
  rejected: {
    "std re-exporting them for a version": "decided by ghalaax on 29 December: every project of the repository moved at once",
    "The pure ones left in std": "decided by ghalaax on 29 December: what speaks GitHub's words is GitHub's library's",
  },
  serves: [GitHubAProvider],
  appliedBy: [GitHubCliRepository, GitHubCliPullRequests, AutoMergeByGitHubCli, AutoMergeInAClaudeSession, GitHubCliRuns, HistoryOnGitHub, PlaceOnGitHubSettings, GitHubFromAMachine],
})
