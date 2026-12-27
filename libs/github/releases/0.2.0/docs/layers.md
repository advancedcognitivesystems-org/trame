# Layers

*The graph in force on 27 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["GitHub · Access"]
    n0["A person's access, asked of GitHub by its command line<br/><small>Architecture decision</small>"]:::neutral
    n1["A person's access on GitHub<br/><small>Implementation</small>"]:::neutral
    n2["What the library says of a person's access on GitHub<br/><small>Message catalog</small>"]:::neutral
    n3["A token on GitHub's API<br/><small>Standard</small>"]:::neutral
    n4["The token GitHub's command line holds<br/><small>Implementation</small>"]:::neutral
    n5["The language the library's words are written in.<br/><small>Decision</small>"]:::neutral
  end
  subgraph members["GitHub · Members"]
    n6["A repository's collaborators on GitHub<br/><small>Standard</small>"]:::neutral
    n7["A repository's roles on GitHub<br/><small>Standard</small>"]:::neutral
    n8["GitHub's members, by its command line<br/><small>Architecture decision</small>"]:::neutral
    n9["Members on GitHub, by its command line<br/><small>Implementation</small>"]:::neutral
  end
  subgraph packages["GitHub · Packages"]
    n10["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n11["The judgment<br/><small>Package</small>"]:::neutral
    n12["Trame<br/><small>Package</small>"]:::neutral
    n13["The people of the repository<br/><small>Package</small>"]:::neutral
    n14["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["GitHub · Product"]
    n15["GitHub, a provider<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["GitHub · Releases"]
    n16["Version 0.1.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n17["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n18["The next version<br/><small>Shipment</small>"]:::unknown
    n19["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n20["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n21["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n22["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n23["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n24["What it states, published<br/><small>Obligation</small>"]:::neutral
    n25["The strategies of GitHub<br/><small>Artefact</small>"]:::unknown
    n26["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n27["Browser<br/><small>Environment</small>"]:::neutral
    n28["commands<br/><small>Package</small>"]:::neutral
    n29["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n30["documents<br/><small>Package</small>"]:::neutral
    n31["Local<br/><small>Environment</small>"]:::neutral
    n32["npm<br/><small>Package</small>"]:::neutral
    n33["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n34["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n35["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n15
  n0 -->|Applied by| n1
  n0 -->|Applied by| n4
  n1 -->|Depends on| n3
  n1 -->|Depends on| n7
  n1 -->|Depends on| n2
  n2 -->|Written in| n5
  n3 -->|Serves| n15
  n4 -->|Depends on| n3
  n4 -->|Depends on| n2
  n6 -->|Serves| n15
  n7 -->|Serves| n15
  n8 -->|Serves| n15
  n8 -->|Applied by| n9
  n9 -->|Depends on| n6
  n9 -->|Depends on| n7
  n10 -->|Serves| n15
  n11 -->|Serves| n15
  n12 -->|Serves| n15
  n13 -->|Serves| n15
  n14 -->|Serves| n15
  n16 -->|Serves| n15
  n17 -->|Serves| n15
  n17 -->|Applied by| n19
  n18 -->|Ships| n25
  n18 -->|Follows the policy| n26
  n19 -->|In| n31
  n20 -->|Serves| n15
  n22 -->|Runs elsewhere| n18
  n22 -->|Its writer's settings| n21
  n23 -->|Ships| n22
  n24 -->|Serves| n15
  n26 -->|Its obligations| n20
  n26 -->|Its obligations| n24
  n28 -->|Serves| n15
  n29 -->|In| n31
  n30 -->|Serves| n15
  n32 -->|Serves| n15
  n33 -->|In| n27
  n34 -->|In| n31
  n35 -->|Serves| n15
  n35 -->|Applied by| n29
  n35 -->|Applied by| n33
  n35 -->|Applied by| n34
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
