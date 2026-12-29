# Layers

*The graph in force on 29 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph angles["Geometry · Angles"]
    n0["Angle<br/><small>Quantity</small>"]:::neutral
    n1["How an angle is written in each of its units.<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Geometry · Packages"]
    n2["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n3["The judgment<br/><small>Package</small>"]:::neutral
    n4["Trame<br/><small>Package</small>"]:::neutral
    n5["The people of the repository<br/><small>Package</small>"]:::neutral
    n6["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Geometry · Product"]
    n7["Geometry written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Geometry · Releases"]
    n8["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n9["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n10["Version 0.2.1<br/><small>Release</small>"]:::neutral
    n11["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.4.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Geometry · SDLC"]
    n13["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n14["The next version<br/><small>Shipment</small>"]:::unknown
    n15["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n16["What it states, published<br/><small>Obligation</small>"]:::neutral
    n17["The library of geometry<br/><small>Artefact</small>"]:::unknown
    n18["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Geometry · What it takes"]
    n19["Browser<br/><small>Environment</small>"]:::neutral
    n20["commands<br/><small>Package</small>"]:::neutral
    n21["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n22["documents<br/><small>Package</small>"]:::neutral
    n23["github<br/><small>Package</small>"]:::neutral
    n24["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n25["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n26["Local<br/><small>Environment</small>"]:::neutral
    n27["npm<br/><small>Package</small>"]:::neutral
    n28["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n29["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n30["signatures<br/><small>Package</small>"]:::neutral
    n31["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph vectors["Geometry · Vectors"]
    n32["The axes<br/><small>Decision</small>"]:::neutral
    n33["The tolerance<br/><small>Decision</small>"]:::neutral
    n34["Vectors<br/><small>Algebraic structure</small>"]:::held
    n35["A vector is three numbers<br/><small>Architecture decision</small>"]:::held
  end
  n0 -->|Written with| n1
  n0 -->|Serves| n7
  n2 -->|Serves| n7
  n3 -->|Serves| n7
  n4 -->|Serves| n7
  n5 -->|Serves| n7
  n6 -->|Serves| n7
  n8 -->|Serves| n7
  n9 -->|Serves| n7
  n10 -->|Serves| n7
  n11 -->|Serves| n7
  n12 -->|Serves| n7
  n13 -->|Serves| n7
  n14 -->|Ships| n17
  n14 -->|Follows the policy| n18
  n15 -->|Serves| n7
  n16 -->|Serves| n7
  n18 -->|Its obligations| n13
  n18 -->|Its obligations| n15
  n18 -->|Its obligations| n16
  n20 -->|Serves| n7
  n21 -->|In| n26
  n22 -->|Serves| n7
  n23 -->|Serves| n7
  n24 -->|In| n26
  n25 -->|Serves| n7
  n25 -->|Applied by| n24
  n27 -->|Serves| n7
  n28 -->|In| n19
  n29 -->|In| n26
  n30 -->|Serves| n7
  n31 -->|Serves| n7
  n31 -->|Applied by| n21
  n31 -->|Applied by| n28
  n31 -->|Applied by| n29
  n34 -->|Serves| n7
  n34 -->|Depends on| n32
  n34 -->|Depends on| n33
  n34 -->|Depends on| n0
  n35 -->|Serves| n7
  n35 -->|Applied by| n34
  n35 -->|Applied by| n0
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
