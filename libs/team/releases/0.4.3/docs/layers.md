# Layers

*The graph in force on 23 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph npm["Team · On npm"]
    n0["Trame's names, published with libs/npm<br/><small>Repeal</small>"]:::neutral
  end
  subgraph packages["Team · Packages"]
    n1["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n2["The judgment<br/><small>Package</small>"]:::neutral
    n3["Trame<br/><small>Package</small>"]:::neutral
  end
  subgraph people["Team · People"]
    n4["Claude<br/><small>Actor</small>"]:::neutral
    n5["Claude on GitHub<br/><small>Amendment</small>"]:::neutral
    n6["ghalaax<br/><small>Actor</small>"]:::neutral
    n7["ghalaax's signing key<br/><small>Amendment</small>"]:::neutral
    n8["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n9["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n10["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n11["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n13["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n15["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n16["Version 0.4.2<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n17["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n18["The next version<br/><small>Shipment</small>"]:::unknown
    n19["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n20["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n21["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n22["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n23["What it states, published<br/><small>Obligation</small>"]:::neutral
    n24["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n25["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n26["Browser<br/><small>Environment</small>"]:::neutral
    n27["commands<br/><small>Package</small>"]:::neutral
    n28["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n29["documents<br/><small>Package</small>"]:::neutral
    n30["Local<br/><small>Environment</small>"]:::neutral
    n31["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n32["std<br/><small>Package</small>"]:::neutral
    n33["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n10
  n2 -->|Serves| n10
  n3 -->|Serves| n10
  n4 -->|Serves| n10
  n5 -->|Amends| n4
  n6 -->|Serves| n10
  n7 -->|Amends| n6
  n8 -->|Serves| n10
  n9 -->|Members| n6
  n9 -->|Members| n4
  n9 -->|Serves| n10
  n11 -->|Serves| n10
  n12 -->|Serves| n10
  n13 -->|Serves| n10
  n14 -->|Serves| n10
  n15 -->|Serves| n10
  n16 -->|Serves| n10
  n17 -->|Serves| n10
  n17 -->|Applied by| n19
  n18 -->|Ships| n24
  n18 -->|Follows the policy| n25
  n19 -->|In| n30
  n21 -->|Runs elsewhere| n18
  n21 -->|Its writer's settings| n20
  n22 -->|Ships| n21
  n23 -->|Serves| n10
  n25 -->|Its obligations| n23
  n27 -->|Serves| n10
  n28 -->|In| n30
  n29 -->|Serves| n10
  n31 -->|In| n26
  n32 -->|Serves| n10
  n33 -->|Serves| n10
  n33 -->|Applied by| n28
  n33 -->|Applied by| n31
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n5,n7 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
