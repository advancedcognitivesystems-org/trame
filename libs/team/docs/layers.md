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
    n17["Version 0.4.3<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n18["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n19["The next version<br/><small>Shipment</small>"]:::held
    n20["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n21["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n22["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n23["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n24["What it states, published<br/><small>Obligation</small>"]:::neutral
    n25["The people of the repository<br/><small>Artefact</small>"]:::held
    n26["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n27["Browser<br/><small>Environment</small>"]:::neutral
    n28["commands<br/><small>Package</small>"]:::neutral
    n29["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n30["documents<br/><small>Package</small>"]:::neutral
    n31["Local<br/><small>Environment</small>"]:::neutral
    n32["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n33["std<br/><small>Package</small>"]:::neutral
    n34["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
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
  n18 -->|Serves| n10
  n18 -->|Applied by| n20
  n19 -->|Ships| n25
  n19 -->|Follows the policy| n26
  n20 -->|In| n31
  n22 -->|Runs elsewhere| n19
  n22 -->|Its writer's settings| n21
  n23 -->|Ships| n22
  n24 -->|Serves| n10
  n26 -->|Its obligations| n24
  n28 -->|Serves| n10
  n29 -->|In| n31
  n30 -->|Serves| n10
  n32 -->|In| n27
  n33 -->|Serves| n10
  n34 -->|Serves| n10
  n34 -->|Applied by| n29
  n34 -->|Applied by| n32
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n5,n7 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
