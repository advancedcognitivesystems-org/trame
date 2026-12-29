# Layers

*The graph in force on 29 December 2026, ordered by distance to the goals.*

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
  end
  subgraph repository["GitHub · Repository"]
    n37["GitHub's adapters, in GitHub's library<br/><small>Architecture decision</small>"]:::held
    n38["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n39["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n40["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n41["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n42["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n43["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n44["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n45["GitHub, from a machine<br/><small>Technical choice</small>"]:::neutral
    n46["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n47["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n48["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n49["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n50["GitHub, taken whole<br/><small>Architecture decision</small>"]:::neutral
    n51["A project's history on GitHub<br/><small>Function</small>"]:::held
    n52["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["GitHub · Scenarios"]
    n53["The address of a person's commits, asked and prepared<br/><small>Scenario</small>"]:::held
    n54["Asked and prepared, in the scenarios<br/><small>Technical choice</small>"]:::held
    n55["What the scenario of the address checks<br/><small>Message catalog</small>"]:::neutral
    n56["A person whose commits GitHub verifies<br/><small>Decision</small>"]:::neutral
    n57["GitHub's command line in memory<br/><small>Function</small>"]:::held
    n58["GitHub's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n59["What the scenario of the history checks<br/><small>Message catalog</small>"]:::neutral
    n60["The history, on GitHub, in the scenarios<br/><small>Technical choice</small>"]:::held
    n61["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n62["Where the scenarios' project is on GitHub<br/><small>Decision</small>"]:::neutral
    n63["In memory<br/><small>Technical choice</small>"]:::held
    n64["What the scenario of joining on GitHub checks<br/><small>Message catalog</small>"]:::neutral
    n65["Joined on GitHub, in memory<br/><small>Scenario</small>"]:::held
    n66["Joined on GitHub, played in memory<br/><small>Architecture decision</small>"]:::held
    n67["Someone who joins on GitHub<br/><small>Decision</small>"]:::neutral
    n68["The language's judgment, in the scenarios<br/><small>Technical choice</small>"]:::held
    n69["Where the scenarios' project is on GitHub, as its settings say<br/><small>Function</small>"]:::held
    n70["Played in memory<br/><small>Architecture decision</small>"]:::held
    n71["Test<br/><small>Environment</small>"]:::neutral
    n72["gh's login and the keys published, in the scenarios<br/><small>Technical choice</small>"]:::held
    n73["GitHub's users in memory<br/><small>Function</small>"]:::held
    n74["The accounts a scenario keeps.<br/><small>Port</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n75["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n76["The next version<br/><small>Shipment</small>"]:::unknown
    n77["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n78["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n79["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n80["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n81["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n82["What it states, published<br/><small>Obligation</small>"]:::neutral
    n83["The strategies of GitHub<br/><small>Artefact</small>"]:::unknown
    n84["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n85["Browser<br/><small>Environment</small>"]:::neutral
    n86["commands<br/><small>Package</small>"]:::neutral
    n87["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n88["documents<br/><small>Package</small>"]:::neutral
    n89["What libs/github offers itself, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n90["Local<br/><small>Environment</small>"]:::neutral
    n91["npm<br/><small>Package</small>"]:::neutral
    n92["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n93["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n94["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n5 -->|Depends on| n47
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
  n13 -->|Depends on| n47
  n13 -->|Depends on| n10
  n13 -->|Depends on| n9
  n14 -->|Serves| n30
  n14 -->|Depends on| n8
  n14 -->|Depends on| n16
  n14 -->|Depends on| n6
  n15 -->|Serves| n30
  n15 -->|Depends on| n8
  n15 -->|Depends on| n47
  n15 -->|Depends on| n6
  n17 -->|Depends on| n47
  n17 -->|Depends on| n10
  n17 -->|Depends on| n6
  n18 -->|Implements| n11
  n18 -->|Depends on| n7
  n20 -->|Serves| n30
  n21 -->|Serves| n30
  n22 -->|Serves| n30
  n22 -->|Applied by| n23
  n23 -->|Depends on| n47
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
  n37 -->|Applied by| n42
  n37 -->|Applied by| n41
  n37 -->|Applied by| n38
  n37 -->|Applied by| n39
  n37 -->|Applied by| n43
  n37 -->|Applied by| n51
  n37 -->|Applied by| n52
  n37 -->|Applied by| n45
  n38 -->|Depends on| n40
  n38 -->|Depends on| n47
  n39 -->|Depends on| n40
  n39 -->|Depends on| n47
  n39 -->|Depends on| n46
  n40 -->|Serves| n30
  n41 -->|Depends on| n47
  n41 -->|Depends on| n46
  n42 -->|Depends on| n47
  n43 -->|Depends on| n49
  n43 -->|Depends on| n48
  n44 -->|Serves| n30
  n45 -->|Chooses| n43
  n45 -->|Serves| n30
  n46 -->|Serves| n30
  n47 -->|Serves| n30
  n48 -->|Serves| n30
  n49 -->|Serves| n30
  n50 -->|Serves| n30
  n50 -->|Applied by| n45
  n51 -->|Serves| n30
  n51 -->|Depends on| n52
  n51 -->|Depends on| n44
  n53 -->|Verifies| n3
  n53 -->|Verifies| n2
  n53 -->|Verifies| n1
  n53 -->|Verifies| n73
  n53 -->|In| n71
  n53 -->|Depends on| n74
  n53 -->|Depends on| n56
  n53 -->|Depends on| n55
  n54 -->|Chooses| n3
  n54 -->|Chooses| n2
  n54 -->|Chooses| n15
  n54 -->|Chooses| n14
  n54 -->|In| n71
  n54 -->|Serves| n30
  n55 -->|Written in| n19
  n57 -->|Serves| n30
  n57 -->|Implements| n8
  n57 -->|Implements| n58
  n57 -->|Depends on| n47
  n57 -->|Depends on| n6
  n59 -->|Written in| n19
  n60 -->|Chooses| n51
  n60 -->|In| n71
  n60 -->|Serves| n30
  n61 -->|Verifies| n51
  n61 -->|Verifies| n69
  n61 -->|In| n71
  n61 -->|Depends on| n62
  n61 -->|Depends on| n59
  n63 -->|Chooses| n73
  n63 -->|Chooses| n69
  n63 -->|In| n71
  n63 -->|Serves| n30
  n64 -->|Written in| n19
  n65 -->|Verifies| n15
  n65 -->|Verifies| n14
  n65 -->|Verifies| n57
  n65 -->|In| n71
  n65 -->|Depends on| n58
  n65 -->|Depends on| n47
  n65 -->|Depends on| n16
  n65 -->|Depends on| n67
  n65 -->|Depends on| n64
  n66 -->|Serves| n30
  n66 -->|Applied by| n72
  n68 -->|In| n71
  n68 -->|Serves| n30
  n69 -->|Serves| n30
  n69 -->|Implements| n52
  n69 -->|Depends on| n62
  n70 -->|Serves| n30
  n70 -->|Applied by| n68
  n70 -->|Applied by| n63
  n70 -->|Applied by| n54
  n70 -->|Applied by| n72
  n70 -->|Applied by| n60
  n72 -->|Chooses| n57
  n72 -->|In| n71
  n72 -->|Serves| n30
  n73 -->|Serves| n30
  n73 -->|Implements| n11
  n73 -->|Implements| n74
  n75 -->|Serves| n30
  n75 -->|Applied by| n77
  n76 -->|Ships| n83
  n76 -->|Follows the policy| n84
  n77 -->|In| n90
  n78 -->|Serves| n30
  n80 -->|Runs elsewhere| n76
  n80 -->|Its writer's settings| n79
  n81 -->|Ships| n80
  n82 -->|Serves| n30
  n84 -->|Its obligations| n78
  n84 -->|Its obligations| n82
  n86 -->|Serves| n30
  n87 -->|In| n90
  n88 -->|Serves| n30
  n89 -->|Chooses| n43
  n89 -->|Takes| n45
  n89 -->|In| n90
  n91 -->|Serves| n30
  n92 -->|In| n85
  n93 -->|In| n90
  n94 -->|Serves| n30
  n94 -->|Applied by| n87
  n94 -->|Applied by| n92
  n94 -->|Applied by| n93
  n94 -->|Applied by| n89
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
