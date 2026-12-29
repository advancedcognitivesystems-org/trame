/** GitHub · Packages */

// The people of the repository, who own this project's nodes: loaded so that the graph declares them (C4).
import "#team/people"
import { pkg } from "#trame/kinds/package"
import { GitHubAProvider } from "./product"

/**
 * Trame
 * The language the library is written in, at the generation the repository runs, by its path.
 */
export const Language = pkg({ owner: "trame", packageName: "trame", version: "188", joins: "language", at: "../../generations/g188", serves: [GitHubAProvider] })

/**
 * std
 * The library whose ports the strategies answer: its extension point PlatformMembers, and what it says of GitHub's
 * command line and API.
 */
export const StandardLibrary = pkg({ owner: "trame", packageName: "std", version: "0.67.0", joins: "library", at: "../../std/releases/0.67.0", serves: [GitHubAProvider] })

/**
 * The library of continuous integration
 * The writers of the files that run a shipment elsewhere (GitHub Actions), at the version the project uses, by its path
 * in Trame's repository: the workflow that checks each pull request is written from the graph.
 */
export const ContinuousIntegration = pkg({
  owner: "trame", packageName: "ci", version: "0.16.0", joins: "library", from: "path", at: "../../ci/releases/0.16.0",
  serves: [GitHubAProvider],
})

/**
 * The people of the repository
 * Who works on Trame's repository, declared once as actors (C4): every owner of this project names one of them.
 */
export const People = pkg({
  owner: "trame", packageName: "team", version: "0.4.8", joins: "library", from: "path", at: "../team/releases/0.4.8",
  serves: [GitHubAProvider],
})

/**
 * Signatures
 * How evidence is sealed and the keys a person signs with: what joining a person reads of their signing key (libs/github
 * 0.5.0).
 */
export const Signatures = pkg({ owner: "trame", packageName: "signatures", version: "0.6.0", joins: "library", from: "path", at: "../signatures/releases/0.6.0", serves: [GitHubAProvider] })

/**
 * The judgment
 * The families of obligations the project's versions are judged by, its rules and its ways of judging: the judgment
 * library, which left std at 0.35.0 (P4), at the version the project uses.
 */
export const Judgment = pkg({ owner: "trame", packageName: "judgment", version: "0.8.0", joins: "library", from: "path", at: "../judgment/releases/0.8.0", serves: [GitHubAProvider] })
