# Layers

*The graph in force on 28 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["GitHub · Scenarios"]
    n35["The address of a person's commits, asked and prepared<br/><small>Scenario</small>"]:::held
    n36["Asked and prepared, in the scenarios<br/><small>Technical choice</small>"]:::held
    n37["What the scenario of the address checks<br/><small>Message catalog</small>"]:::neutral
    n38["A person whose commits GitHub verifies<br/><small>Decision</small>"]:::neutral
    n39["GitHub's command line in memory<br/><small>Function</small>"]:::held
    n40["GitHub's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n41["In memory<br/><small>Technical choice</small>"]:::held
    n42["What the scenario of joining on GitHub checks<br/><small>Message catalog</small>"]:::neutral
    n43["Joined on GitHub, in memory<br/><small>Scenario</small>"]:::held
    n44["Joined on GitHub, played in memory<br/><small>Architecture decision</small>"]:::held
    n45["Someone who joins on GitHub<br/><small>Decision</small>"]:::neutral
    n46["The language's judgment, in the scenarios<br/><small>Technical choice</small>"]:::held
    n47["Played in memory<br/><small>Architecture decision</small>"]:::held
    n48["Test<br/><small>Environment</small>"]:::neutral
    n49["gh's login and the keys published, in the scenarios<br/><small>Technical choice</small>"]:::held
    n50["GitHub's users in memory<br/><small>Function</small>"]:::held
    n51["The accounts a scenario keeps.<br/><small>Port</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n52["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n53["The next version<br/><small>Shipment</small>"]:::unknown
    n54["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n55["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n56["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n57["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n58["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n59["What it states, published<br/><small>Obligation</small>"]:::neutral
    n60["The strategies of GitHub<br/><small>Artefact</small>"]:::unknown
    n61["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n62["Browser<br/><small>Environment</small>"]:::neutral
    n63["commands<br/><small>Package</small>"]:::neutral
    n64["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n65["documents<br/><small>Package</small>"]:::neutral
    n66["Local<br/><small>Environment</small>"]:::neutral
    n67["npm<br/><small>Package</small>"]:::neutral
    n68["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n69["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n70["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n35 -->|Verifies| n3
  n35 -->|Verifies| n2
  n35 -->|Verifies| n1
  n35 -->|Verifies| n50
  n35 -->|In| n48
  n35 -->|Depends on| n51
  n35 -->|Depends on| n38
  n35 -->|Depends on| n37
  n36 -->|Chooses| n3
  n36 -->|Chooses| n2
  n36 -->|Chooses| n15
  n36 -->|Chooses| n14
  n36 -->|In| n48
  n36 -->|Serves| n30
  n37 -->|Written in| n19
  n39 -->|Serves| n30
  n39 -->|Implements| n8
  n39 -->|Implements| n40
  n39 -->|Depends on| n6
  n41 -->|Chooses| n50
  n41 -->|In| n48
  n41 -->|Serves| n30
  n42 -->|Written in| n19
  n43 -->|Verifies| n15
  n43 -->|Verifies| n14
  n43 -->|Verifies| n39
  n43 -->|In| n48
  n43 -->|Depends on| n40
  n43 -->|Depends on| n16
  n43 -->|Depends on| n45
  n43 -->|Depends on| n42
  n44 -->|Serves| n30
  n44 -->|Applied by| n49
  n46 -->|In| n48
  n46 -->|Serves| n30
  n47 -->|Serves| n30
  n47 -->|Applied by| n46
  n47 -->|Applied by| n41
  n47 -->|Applied by| n36
  n47 -->|Applied by| n49
  n49 -->|Chooses| n39
  n49 -->|In| n48
  n49 -->|Serves| n30
  n50 -->|Serves| n30
  n50 -->|Implements| n11
  n50 -->|Implements| n51
  n52 -->|Serves| n30
  n52 -->|Applied by| n54
  n53 -->|Ships| n60
  n53 -->|Follows the policy| n61
  n54 -->|In| n66
  n55 -->|Serves| n30
  n57 -->|Runs elsewhere| n53
  n57 -->|Its writer's settings| n56
  n58 -->|Ships| n57
  n59 -->|Serves| n30
  n61 -->|Its obligations| n55
  n61 -->|Its obligations| n59
  n63 -->|Serves| n30
  n64 -->|In| n66
  n65 -->|Serves| n30
  n67 -->|Serves| n30
  n68 -->|In| n62
  n69 -->|In| n66
  n70 -->|Serves| n30
  n70 -->|Applied by| n64
  n70 -->|Applied by| n68
  n70 -->|Applied by| n69
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
