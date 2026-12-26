# Layers

*The graph in force on 26 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph members["GitHub · Members"]
    n0["A repository's collaborators on GitHub<br/><small>Standard</small>"]:::neutral
    n1["A repository's roles on GitHub<br/><small>Standard</small>"]:::neutral
    n2["GitHub's members, by its command line<br/><small>Architecture decision</small>"]:::neutral
    n3["Members on GitHub, by its command line<br/><small>Implementation</small>"]:::neutral
  end
  subgraph packages["GitHub · Packages"]
    n4["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n5["The judgment<br/><small>Package</small>"]:::neutral
    n6["Trame<br/><small>Package</small>"]:::neutral
    n7["The people of the repository<br/><small>Package</small>"]:::neutral
    n8["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["GitHub · Product"]
    n9["GitHub, a provider<br/><small>Goal</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n10["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n11["The next version<br/><small>Shipment</small>"]:::unknown
    n12["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n13["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n14["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n15["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n16["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n17["What it states, published<br/><small>Obligation</small>"]:::neutral
    n18["The strategies of GitHub<br/><small>Artefact</small>"]:::unknown
    n19["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n20["Browser<br/><small>Environment</small>"]:::neutral
    n21["commands<br/><small>Package</small>"]:::neutral
    n22["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n23["documents<br/><small>Package</small>"]:::neutral
    n24["Local<br/><small>Environment</small>"]:::neutral
    n25["npm<br/><small>Package</small>"]:::neutral
    n26["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n27["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n28["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n9
  n1 -->|Serves| n9
  n2 -->|Serves| n9
  n2 -->|Applied by| n3
  n3 -->|Depends on| n0
  n3 -->|Depends on| n1
  n4 -->|Serves| n9
  n5 -->|Serves| n9
  n6 -->|Serves| n9
  n7 -->|Serves| n9
  n8 -->|Serves| n9
  n10 -->|Serves| n9
  n10 -->|Applied by| n12
  n11 -->|Ships| n18
  n11 -->|Follows the policy| n19
  n12 -->|In| n24
  n13 -->|Serves| n9
  n15 -->|Runs elsewhere| n11
  n15 -->|Its writer's settings| n14
  n16 -->|Ships| n15
  n17 -->|Serves| n9
  n19 -->|Its obligations| n13
  n19 -->|Its obligations| n17
  n21 -->|Serves| n9
  n22 -->|In| n24
  n23 -->|Serves| n9
  n25 -->|Serves| n9
  n26 -->|In| n20
  n27 -->|In| n24
  n28 -->|Serves| n9
  n28 -->|Applied by| n22
  n28 -->|Applied by| n26
  n28 -->|Applied by| n27
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
