/** GitHub · Product */

import { goal } from "#trame/kinds/goal"

// What the library is for (decided by ghalaax on 24 December, with the onboarding): what a project asks GitHub is
// answered by strategies of std's ports written once here, as libs/npm answers for npm. std keeps the ports; who holds
// which right on a repository comes first, and std's own adapters of GitHub come here over time.

/**
 * GitHub, a provider
 * What a project asks GitHub (who holds which right on its repository, so far) is answered by strategies of std's ports
 * written once here: a project chooses one by a binding of its own, and proves it where it runs it.
 */
export const GitHubAProvider = goal({ owner: "trame" })
