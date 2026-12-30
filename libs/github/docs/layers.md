# Layers

*The graph in force on 30 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["GitHub · Access"]
    n0["A person's access, asked of GitHub by its command line<br/><small>Architecture decision</small>"]:::neutral
    n1["The address a person's commits should carry<br/><small>Function</small>"]:::held
    n2["The address of a person's commits, prepared<br/><small>Function</small>"]:::held
    n3["The address of a person's commits, as GitHub verifies it<br/><small>Function</small>"]:::held
    n4["Commits that GitHub shows verified<br/><small>Architecture decision</small>"]:::held
    n5["A person's access on GitHub<br/><small>Implementation</small>"]:::neutral
    n6["What the library says of a person's access on GitHub<br/><small>Message catalog</small>"]:::neutral
    n7["The address GitHub gives an account<br/><small>Standard</small>"]:::neutral
    n8["GitHub, for a person who joins<br/><small>Port</small>"]:::neutral
    n9["Logins and keys by GitHub's command line<br/><small>Standard</small>"]:::neutral
    n10["A token on GitHub's API<br/><small>Standard</small>"]:::neutral
    n11["GitHub's users<br/><small>Port</small>"]:::neutral
    n12["Joined on GitHub<br/><small>Architecture decision</small>"]:::held
    n13["GitHub, for a person who joins, by its command line<br/><small>Implementation</small>"]:::neutral
    n14["A person's signing key, published on GitHub<br/><small>Function</small>"]:::held
    n15["A person's login and token on GitHub, prepared<br/><small>Function</small>"]:::held
    n16["What a signing key is called on GitHub<br/><small>Decision</small>"]:::neutral
    n17["The token GitHub's command line holds<br/><small>Implementation</small>"]:::neutral
    n18["GitHub's users, by its public API<br/><small>Implementation</small>"]:::neutral
    n19["The language the library's words are written in.<br/><small>Decision</small>"]:::neutral
  end
  subgraph members["GitHub · Members"]
    n20["A repository's collaborators on GitHub<br/><small>Standard</small>"]:::neutral
    n21["A repository's roles on GitHub<br/><small>Standard</small>"]:::neutral
    n22["GitHub's members, by its command line<br/><small>Architecture decision</small>"]:::neutral
    n23["Members on GitHub, by its command line<br/><small>Implementation</small>"]:::neutral
  end
  subgraph packages["GitHub · Packages"]
    n24["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n25["The judgment<br/><small>Package</small>"]:::neutral
    n26["Trame<br/><small>Package</small>"]:::neutral
    n27["The people of the repository<br/><small>Package</small>"]:::neutral
    n28["Signatures<br/><small>Package</small>"]:::neutral
    n29["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["GitHub · Product"]
    n30["GitHub, a provider<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["GitHub · Releases"]
    n31["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n35["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n36["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n37["Version 0.7.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["GitHub · Repository"]
    n38["GitHub's adapters, in GitHub's library<br/><small>Architecture decision</small>"]:::held
    n39["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n40["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n41["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n42["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n43["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n44["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n45["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n46["GitHub, from a machine<br/><small>Technical choice</small>"]:::neutral
    n47["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n48["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n49["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n50["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n51["GitHub, taken whole<br/><small>Architecture decision</small>"]:::neutral
    n52["A project's history on GitHub<br/><small>Function</small>"]:::held
    n53["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["GitHub · Scenarios"]
    n54["The address of a person's commits, asked and prepared<br/><small>Scenario</small>"]:::held
    n55["Asked and prepared, in the scenarios<br/><small>Technical choice</small>"]:::held
    n56["What the scenario of the address checks<br/><small>Message catalog</small>"]:::neutral
    n57["A person whose commits GitHub verifies<br/><small>Decision</small>"]:::neutral
    n58["GitHub's command line in memory<br/><small>Function</small>"]:::held
    n59["GitHub's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n60["What the scenario of the history checks<br/><small>Message catalog</small>"]:::neutral
    n61["The history, on GitHub, in the scenarios<br/><small>Technical choice</small>"]:::held
    n62["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n63["Where the scenarios' project is on GitHub<br/><small>Decision</small>"]:::neutral
    n64["In memory<br/><small>Technical choice</small>"]:::held
    n65["What the scenario of joining on GitHub checks<br/><small>Message catalog</small>"]:::neutral
    n66["Joined on GitHub, in memory<br/><small>Scenario</small>"]:::held
    n67["Joined on GitHub, played in memory<br/><small>Architecture decision</small>"]:::held
    n68["Someone who joins on GitHub<br/><small>Decision</small>"]:::neutral
    n69["The language's judgment, in the scenarios<br/><small>Technical choice</small>"]:::held
    n70["Where the scenarios' project is on GitHub, as its settings say<br/><small>Function</small>"]:::held
    n71["Played in memory<br/><small>Architecture decision</small>"]:::held
    n72["Test<br/><small>Environment</small>"]:::neutral
    n73["gh's login and the keys published, in the scenarios<br/><small>Technical choice</small>"]:::held
    n74["GitHub's users in memory<br/><small>Function</small>"]:::held
    n75["The accounts a scenario keeps.<br/><small>Port</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n76["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n77["The next version<br/><small>Shipment</small>"]:::held
    n78["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n79["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n80["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n81["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n82["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n83["What it states, published<br/><small>Obligation</small>"]:::neutral
    n84["The strategies of GitHub<br/><small>Artefact</small>"]:::held
    n85["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n86["Browser<br/><small>Environment</small>"]:::neutral
    n87["commands<br/><small>Package</small>"]:::neutral
    n88["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n89["documents<br/><small>Package</small>"]:::neutral
    n90["What libs/github offers itself, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n91["Local<br/><small>Environment</small>"]:::neutral
    n92["npm<br/><small>Package</small>"]:::neutral
    n93["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n94["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n95["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n30
  n0 -->|Applied by| n5
  n0 -->|Applied by| n17
  n1 -->|Serves| n30
  n1 -->|Depends on| n11
  n1 -->|Depends on| n7
  n2 -->|Serves| n30
  n2 -->|Depends on| n1
  n2 -->|Depends on| n6
  n3 -->|Serves| n30
  n3 -->|Depends on| n1
  n3 -->|Depends on| n6
  n4 -->|Serves| n30
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n4 -->|Applied by| n18
  n4 -->|Applied by| n1
  n5 -->|Depends on| n48
  n5 -->|Depends on| n10
  n5 -->|Depends on| n21
  n5 -->|Depends on| n6
  n6 -->|Written in| n19
  n7 -->|Serves| n30
  n9 -->|Serves| n30
  n10 -->|Serves| n30
  n12 -->|Serves| n30
  n12 -->|Applied by| n15
  n12 -->|Applied by| n14
  n12 -->|Applied by| n13
  n13 -->|Implements| n8
  n13 -->|Depends on| n48
  n13 -->|Depends on| n10
  n13 -->|Depends on| n9
  n14 -->|Serves| n30
  n14 -->|Depends on| n8
  n14 -->|Depends on| n16
  n14 -->|Depends on| n6
  n15 -->|Serves| n30
  n15 -->|Depends on| n8
  n15 -->|Depends on| n48
  n15 -->|Depends on| n6
  n17 -->|Depends on| n48
  n17 -->|Depends on| n10
  n17 -->|Depends on| n6
  n18 -->|Implements| n11
  n18 -->|Depends on| n7
  n20 -->|Serves| n30
  n21 -->|Serves| n30
  n22 -->|Serves| n30
  n22 -->|Applied by| n23
  n23 -->|Depends on| n48
  n23 -->|Depends on| n20
  n23 -->|Depends on| n21
  n24 -->|Serves| n30
  n25 -->|Serves| n30
  n26 -->|Serves| n30
  n27 -->|Serves| n30
  n28 -->|Serves| n30
  n29 -->|Serves| n30
  n31 -->|Serves| n30
  n32 -->|Serves| n30
  n33 -->|Serves| n30
  n34 -->|Serves| n30
  n35 -->|Serves| n30
  n36 -->|Serves| n30
  n37 -->|Serves| n30
  n38 -->|Serves| n30
  n38 -->|Applied by| n43
  n38 -->|Applied by| n42
  n38 -->|Applied by| n39
  n38 -->|Applied by| n40
  n38 -->|Applied by| n44
  n38 -->|Applied by| n52
  n38 -->|Applied by| n53
  n38 -->|Applied by| n46
  n39 -->|Depends on| n41
  n39 -->|Depends on| n48
  n40 -->|Depends on| n41
  n40 -->|Depends on| n48
  n40 -->|Depends on| n47
  n41 -->|Serves| n30
  n42 -->|Depends on| n48
  n42 -->|Depends on| n47
  n43 -->|Depends on| n48
  n44 -->|Depends on| n50
  n44 -->|Depends on| n49
  n45 -->|Serves| n30
  n46 -->|Chooses| n44
  n46 -->|Serves| n30
  n47 -->|Serves| n30
  n48 -->|Serves| n30
  n49 -->|Serves| n30
  n50 -->|Serves| n30
  n51 -->|Serves| n30
  n51 -->|Applied by| n46
  n52 -->|Serves| n30
  n52 -->|Depends on| n53
  n52 -->|Depends on| n45
  n54 -->|Verifies| n3
  n54 -->|Verifies| n2
  n54 -->|Verifies| n1
  n54 -->|Verifies| n74
  n54 -->|In| n72
  n54 -->|Depends on| n75
  n54 -->|Depends on| n57
  n54 -->|Depends on| n56
  n55 -->|Chooses| n3
  n55 -->|Chooses| n2
  n55 -->|Chooses| n15
  n55 -->|Chooses| n14
  n55 -->|In| n72
  n55 -->|Serves| n30
  n56 -->|Written in| n19
  n58 -->|Serves| n30
  n58 -->|Implements| n8
  n58 -->|Implements| n59
  n58 -->|Depends on| n48
  n58 -->|Depends on| n6
  n60 -->|Written in| n19
  n61 -->|Chooses| n52
  n61 -->|In| n72
  n61 -->|Serves| n30
  n62 -->|Verifies| n52
  n62 -->|Verifies| n70
  n62 -->|In| n72
  n62 -->|Depends on| n63
  n62 -->|Depends on| n60
  n64 -->|Chooses| n74
  n64 -->|Chooses| n70
  n64 -->|In| n72
  n64 -->|Serves| n30
  n65 -->|Written in| n19
  n66 -->|Verifies| n15
  n66 -->|Verifies| n14
  n66 -->|Verifies| n58
  n66 -->|In| n72
  n66 -->|Depends on| n59
  n66 -->|Depends on| n48
  n66 -->|Depends on| n16
  n66 -->|Depends on| n68
  n66 -->|Depends on| n65
  n67 -->|Serves| n30
  n67 -->|Applied by| n73
  n69 -->|In| n72
  n69 -->|Serves| n30
  n70 -->|Serves| n30
  n70 -->|Implements| n53
  n70 -->|Depends on| n63
  n71 -->|Serves| n30
  n71 -->|Applied by| n69
  n71 -->|Applied by| n64
  n71 -->|Applied by| n55
  n71 -->|Applied by| n73
  n71 -->|Applied by| n61
  n73 -->|Chooses| n58
  n73 -->|In| n72
  n73 -->|Serves| n30
  n74 -->|Serves| n30
  n74 -->|Implements| n11
  n74 -->|Implements| n75
  n76 -->|Serves| n30
  n76 -->|Applied by| n78
  n77 -->|Ships| n84
  n77 -->|Follows the policy| n85
  n78 -->|In| n91
  n79 -->|Serves| n30
  n81 -->|Runs elsewhere| n77
  n81 -->|Its writer's settings| n80
  n82 -->|Ships| n81
  n83 -->|Serves| n30
  n85 -->|Its obligations| n79
  n85 -->|Its obligations| n83
  n87 -->|Serves| n30
  n88 -->|In| n91
  n89 -->|Serves| n30
  n90 -->|Chooses| n44
  n90 -->|Takes| n46
  n90 -->|In| n91
  n92 -->|Serves| n30
  n93 -->|In| n86
  n94 -->|In| n91
  n95 -->|Serves| n30
  n95 -->|Applied by| n88
  n95 -->|Applied by| n93
  n95 -->|Applied by| n94
  n95 -->|Applied by| n90
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
