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
    n26["Version 0.4.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["GitHub · Scenarios"]
    n27["The address of a person's commits, asked and prepared<br/><small>Scenario</small>"]:::held
    n28["Asked and prepared, in the scenarios<br/><small>Technical choice</small>"]:::held
    n29["What the scenario of the address checks<br/><small>Message catalog</small>"]:::neutral
    n30["A person whose commits GitHub verifies<br/><small>Decision</small>"]:::neutral
    n31["In memory<br/><small>Technical choice</small>"]:::held
    n32["The language's judgment, in the scenarios<br/><small>Technical choice</small>"]:::held
    n33["Played in memory<br/><small>Architecture decision</small>"]:::held
    n34["Test<br/><small>Environment</small>"]:::neutral
    n35["GitHub's users in memory<br/><small>Function</small>"]:::held
    n36["The accounts a scenario keeps.<br/><small>Port</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n37["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n38["The next version<br/><small>Shipment</small>"]:::held
    n39["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n40["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n41["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n42["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n43["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n44["What it states, published<br/><small>Obligation</small>"]:::neutral
    n45["The strategies of GitHub<br/><small>Artefact</small>"]:::held
    n46["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n47["Browser<br/><small>Environment</small>"]:::neutral
    n48["commands<br/><small>Package</small>"]:::neutral
    n49["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n50["documents<br/><small>Package</small>"]:::neutral
    n51["Local<br/><small>Environment</small>"]:::neutral
    n52["npm<br/><small>Package</small>"]:::neutral
    n53["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n54["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n55["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n26 -->|Serves| n22
  n27 -->|Verifies| n3
  n27 -->|Verifies| n2
  n27 -->|Verifies| n1
  n27 -->|Verifies| n35
  n27 -->|In| n34
  n27 -->|Depends on| n36
  n27 -->|Depends on| n30
  n27 -->|Depends on| n29
  n28 -->|Chooses| n3
  n28 -->|Chooses| n2
  n28 -->|In| n34
  n28 -->|Serves| n22
  n29 -->|Written in| n12
  n31 -->|Chooses| n35
  n31 -->|In| n34
  n31 -->|Serves| n22
  n32 -->|In| n34
  n32 -->|Serves| n22
  n33 -->|Serves| n22
  n33 -->|Applied by| n32
  n33 -->|Applied by| n31
  n33 -->|Applied by| n28
  n35 -->|Serves| n22
  n35 -->|Implements| n9
  n35 -->|Implements| n36
  n37 -->|Serves| n22
  n37 -->|Applied by| n39
  n38 -->|Ships| n45
  n38 -->|Follows the policy| n46
  n39 -->|In| n51
  n40 -->|Serves| n22
  n42 -->|Runs elsewhere| n38
  n42 -->|Its writer's settings| n41
  n43 -->|Ships| n42
  n44 -->|Serves| n22
  n46 -->|Its obligations| n40
  n46 -->|Its obligations| n44
  n48 -->|Serves| n22
  n49 -->|In| n51
  n50 -->|Serves| n22
  n52 -->|Serves| n22
  n53 -->|In| n47
  n54 -->|In| n51
  n55 -->|Serves| n22
  n55 -->|Applied by| n49
  n55 -->|Applied by| n53
  n55 -->|Applied by| n54
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
