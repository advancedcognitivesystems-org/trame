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
    n17["Version 0.2.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n18["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n19["The next version<br/><small>Shipment</small>"]:::held
    n20["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n21["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n22["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n23["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n24["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n25["What it states, published<br/><small>Obligation</small>"]:::neutral
    n26["The strategies of GitHub<br/><small>Artefact</small>"]:::held
    n27["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n28["Browser<br/><small>Environment</small>"]:::neutral
    n29["commands<br/><small>Package</small>"]:::neutral
    n30["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n31["documents<br/><small>Package</small>"]:::neutral
    n32["Local<br/><small>Environment</small>"]:::neutral
    n33["npm<br/><small>Package</small>"]:::neutral
    n34["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n35["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n36["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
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
  n18 -->|Serves| n15
  n18 -->|Applied by| n20
  n19 -->|Ships| n26
  n19 -->|Follows the policy| n27
  n20 -->|In| n32
  n21 -->|Serves| n15
  n23 -->|Runs elsewhere| n19
  n23 -->|Its writer's settings| n22
  n24 -->|Ships| n23
  n25 -->|Serves| n15
  n27 -->|Its obligations| n21
  n27 -->|Its obligations| n25
  n29 -->|Serves| n15
  n30 -->|In| n32
  n31 -->|Serves| n15
  n33 -->|Serves| n15
  n34 -->|In| n28
  n35 -->|In| n32
  n36 -->|Serves| n15
  n36 -->|Applied by| n30
  n36 -->|Applied by| n34
  n36 -->|Applied by| n35
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
