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
  end
  subgraph scenarios["GitHub · Scenarios"]
    n36["The address of a person's commits, asked and prepared<br/><small>Scenario</small>"]:::held
    n37["Asked and prepared, in the scenarios<br/><small>Technical choice</small>"]:::held
    n38["What the scenario of the address checks<br/><small>Message catalog</small>"]:::neutral
    n39["A person whose commits GitHub verifies<br/><small>Decision</small>"]:::neutral
    n40["GitHub's command line in memory<br/><small>Function</small>"]:::held
    n41["GitHub's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n42["In memory<br/><small>Technical choice</small>"]:::held
    n43["What the scenario of joining on GitHub checks<br/><small>Message catalog</small>"]:::neutral
    n44["Joined on GitHub, in memory<br/><small>Scenario</small>"]:::held
    n45["Joined on GitHub, played in memory<br/><small>Architecture decision</small>"]:::held
    n46["Someone who joins on GitHub<br/><small>Decision</small>"]:::neutral
    n47["The language's judgment, in the scenarios<br/><small>Technical choice</small>"]:::held
    n48["Played in memory<br/><small>Architecture decision</small>"]:::held
    n49["Test<br/><small>Environment</small>"]:::neutral
    n50["gh's login and the keys published, in the scenarios<br/><small>Technical choice</small>"]:::held
    n51["GitHub's users in memory<br/><small>Function</small>"]:::held
    n52["The accounts a scenario keeps.<br/><small>Port</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n53["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n54["The next version<br/><small>Shipment</small>"]:::unknown
    n55["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n56["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n57["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n58["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n59["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n60["What it states, published<br/><small>Obligation</small>"]:::neutral
    n61["The strategies of GitHub<br/><small>Artefact</small>"]:::unknown
    n62["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n63["Browser<br/><small>Environment</small>"]:::neutral
    n64["commands<br/><small>Package</small>"]:::neutral
    n65["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n66["documents<br/><small>Package</small>"]:::neutral
    n67["Local<br/><small>Environment</small>"]:::neutral
    n68["npm<br/><small>Package</small>"]:::neutral
    n69["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n70["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n71["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n13 -->|Depends on| n10
  n13 -->|Depends on| n9
  n14 -->|Serves| n30
  n14 -->|Depends on| n8
  n14 -->|Depends on| n16
  n14 -->|Depends on| n6
  n15 -->|Serves| n30
  n15 -->|Depends on| n8
  n15 -->|Depends on| n6
  n17 -->|Depends on| n10
  n17 -->|Depends on| n6
  n18 -->|Implements| n11
  n18 -->|Depends on| n7
  n20 -->|Serves| n30
  n21 -->|Serves| n30
  n22 -->|Serves| n30
  n22 -->|Applied by| n23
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
  n36 -->|Verifies| n3
  n36 -->|Verifies| n2
  n36 -->|Verifies| n1
  n36 -->|Verifies| n51
  n36 -->|In| n49
  n36 -->|Depends on| n52
  n36 -->|Depends on| n39
  n36 -->|Depends on| n38
  n37 -->|Chooses| n3
  n37 -->|Chooses| n2
  n37 -->|Chooses| n15
  n37 -->|Chooses| n14
  n37 -->|In| n49
  n37 -->|Serves| n30
  n38 -->|Written in| n19
  n40 -->|Serves| n30
  n40 -->|Implements| n8
  n40 -->|Implements| n41
  n40 -->|Depends on| n6
  n42 -->|Chooses| n51
  n42 -->|In| n49
  n42 -->|Serves| n30
  n43 -->|Written in| n19
  n44 -->|Verifies| n15
  n44 -->|Verifies| n14
  n44 -->|Verifies| n40
  n44 -->|In| n49
  n44 -->|Depends on| n41
  n44 -->|Depends on| n16
  n44 -->|Depends on| n46
  n44 -->|Depends on| n43
  n45 -->|Serves| n30
  n45 -->|Applied by| n50
  n47 -->|In| n49
  n47 -->|Serves| n30
  n48 -->|Serves| n30
  n48 -->|Applied by| n47
  n48 -->|Applied by| n42
  n48 -->|Applied by| n37
  n48 -->|Applied by| n50
  n50 -->|Chooses| n40
  n50 -->|In| n49
  n50 -->|Serves| n30
  n51 -->|Serves| n30
  n51 -->|Implements| n11
  n51 -->|Implements| n52
  n53 -->|Serves| n30
  n53 -->|Applied by| n55
  n54 -->|Ships| n61
  n54 -->|Follows the policy| n62
  n55 -->|In| n67
  n56 -->|Serves| n30
  n58 -->|Runs elsewhere| n54
  n58 -->|Its writer's settings| n57
  n59 -->|Ships| n58
  n60 -->|Serves| n30
  n62 -->|Its obligations| n56
  n62 -->|Its obligations| n60
  n64 -->|Serves| n30
  n65 -->|In| n67
  n66 -->|Serves| n30
  n68 -->|Serves| n30
  n69 -->|In| n63
  n70 -->|In| n67
  n71 -->|Serves| n30
  n71 -->|Applied by| n65
  n71 -->|Applied by| n69
  n71 -->|Applied by| n70
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
