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
    n8["A token on GitHub's API<br/><small>Standard</small>"]:::neutral
    n9["GitHub's users<br/><small>Port</small>"]:::neutral
    n10["The token GitHub's command line holds<br/><small>Implementation</small>"]:::neutral
    n11["GitHub's users, by its public API<br/><small>Implementation</small>"]:::neutral
    n12["The language the library's words are written in.<br/><small>Decision</small>"]:::neutral
  end
  subgraph members["GitHub · Members"]
    n13["A repository's collaborators on GitHub<br/><small>Standard</small>"]:::neutral
    n14["A repository's roles on GitHub<br/><small>Standard</small>"]:::neutral
    n15["GitHub's members, by its command line<br/><small>Architecture decision</small>"]:::neutral
    n16["Members on GitHub, by its command line<br/><small>Implementation</small>"]:::neutral
  end
  subgraph packages["GitHub · Packages"]
    n17["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n18["The judgment<br/><small>Package</small>"]:::neutral
    n19["Trame<br/><small>Package</small>"]:::neutral
    n20["The people of the repository<br/><small>Package</small>"]:::neutral
    n21["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["GitHub · Product"]
    n22["GitHub, a provider<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["GitHub · Releases"]
    n23["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n24["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n25["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["GitHub · Scenarios"]
    n26["The address of a person's commits, asked and prepared<br/><small>Scenario</small>"]:::held
    n27["Asked and prepared, in the scenarios<br/><small>Technical choice</small>"]:::held
    n28["What the scenario of the address checks<br/><small>Message catalog</small>"]:::neutral
    n29["A person whose commits GitHub verifies<br/><small>Decision</small>"]:::neutral
    n30["In memory<br/><small>Technical choice</small>"]:::held
    n31["The language's judgment, in the scenarios<br/><small>Technical choice</small>"]:::held
    n32["Played in memory<br/><small>Architecture decision</small>"]:::held
    n33["Test<br/><small>Environment</small>"]:::neutral
    n34["GitHub's users in memory<br/><small>Function</small>"]:::held
    n35["The accounts a scenario keeps.<br/><small>Port</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n36["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n37["The next version<br/><small>Shipment</small>"]:::unknown
    n38["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n39["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n40["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n41["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n42["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n43["What it states, published<br/><small>Obligation</small>"]:::neutral
    n44["The strategies of GitHub<br/><small>Artefact</small>"]:::unknown
    n45["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n46["Browser<br/><small>Environment</small>"]:::neutral
    n47["commands<br/><small>Package</small>"]:::neutral
    n48["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n49["documents<br/><small>Package</small>"]:::neutral
    n50["Local<br/><small>Environment</small>"]:::neutral
    n51["npm<br/><small>Package</small>"]:::neutral
    n52["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n53["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n54["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n22
  n0 -->|Applied by| n5
  n0 -->|Applied by| n10
  n1 -->|Serves| n22
  n1 -->|Depends on| n9
  n1 -->|Depends on| n7
  n2 -->|Serves| n22
  n2 -->|Depends on| n1
  n2 -->|Depends on| n6
  n3 -->|Serves| n22
  n3 -->|Depends on| n1
  n3 -->|Depends on| n6
  n4 -->|Serves| n22
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n4 -->|Applied by| n11
  n4 -->|Applied by| n1
  n5 -->|Depends on| n8
  n5 -->|Depends on| n14
  n5 -->|Depends on| n6
  n6 -->|Written in| n12
  n7 -->|Serves| n22
  n8 -->|Serves| n22
  n10 -->|Depends on| n8
  n10 -->|Depends on| n6
  n11 -->|Implements| n9
  n11 -->|Depends on| n7
  n13 -->|Serves| n22
  n14 -->|Serves| n22
  n15 -->|Serves| n22
  n15 -->|Applied by| n16
  n16 -->|Depends on| n13
  n16 -->|Depends on| n14
  n17 -->|Serves| n22
  n18 -->|Serves| n22
  n19 -->|Serves| n22
  n20 -->|Serves| n22
  n21 -->|Serves| n22
  n23 -->|Serves| n22
  n24 -->|Serves| n22
  n25 -->|Serves| n22
  n26 -->|Verifies| n3
  n26 -->|Verifies| n2
  n26 -->|Verifies| n1
  n26 -->|Verifies| n34
  n26 -->|In| n33
  n26 -->|Depends on| n35
  n26 -->|Depends on| n29
  n26 -->|Depends on| n28
  n27 -->|Chooses| n3
  n27 -->|Chooses| n2
  n27 -->|In| n33
  n27 -->|Serves| n22
  n28 -->|Written in| n12
  n30 -->|Chooses| n34
  n30 -->|In| n33
  n30 -->|Serves| n22
  n31 -->|In| n33
  n31 -->|Serves| n22
  n32 -->|Serves| n22
  n32 -->|Applied by| n31
  n32 -->|Applied by| n30
  n32 -->|Applied by| n27
  n34 -->|Serves| n22
  n34 -->|Implements| n9
  n34 -->|Implements| n35
  n36 -->|Serves| n22
  n36 -->|Applied by| n38
  n37 -->|Ships| n44
  n37 -->|Follows the policy| n45
  n38 -->|In| n50
  n39 -->|Serves| n22
  n41 -->|Runs elsewhere| n37
  n41 -->|Its writer's settings| n40
  n42 -->|Ships| n41
  n43 -->|Serves| n22
  n45 -->|Its obligations| n39
  n45 -->|Its obligations| n43
  n47 -->|Serves| n22
  n48 -->|In| n50
  n49 -->|Serves| n22
  n51 -->|Serves| n22
  n52 -->|In| n46
  n53 -->|In| n50
  n54 -->|Serves| n22
  n54 -->|Applied by| n48
  n54 -->|Applied by| n52
  n54 -->|Applied by| n53
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
