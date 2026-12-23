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
    n5["ghalaax<br/><small>Actor</small>"]:::neutral
    n6["ghalaax's signing key<br/><small>Amendment</small>"]:::neutral
    n7["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n8["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n9["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n10["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n11["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n12["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n13["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.4.1<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n15["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n16["The next version<br/><small>Shipment</small>"]:::held
    n17["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n18["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n19["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n20["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n21["What it states, published<br/><small>Obligation</small>"]:::neutral
    n22["The people of the repository<br/><small>Artefact</small>"]:::held
    n23["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n24["Browser<br/><small>Environment</small>"]:::neutral
    n25["commands<br/><small>Package</small>"]:::neutral
    n26["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n27["documents<br/><small>Package</small>"]:::neutral
    n28["Local<br/><small>Environment</small>"]:::neutral
    n29["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n30["std<br/><small>Package</small>"]:::neutral
    n31["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n9
  n2 -->|Serves| n9
  n3 -->|Serves| n9
  n4 -->|Serves| n9
  n5 -->|Serves| n9
  n6 -->|Amends| n5
  n7 -->|Serves| n9
  n8 -->|Members| n5
  n8 -->|Members| n4
  n8 -->|Serves| n9
  n10 -->|Serves| n9
  n11 -->|Serves| n9
  n12 -->|Serves| n9
  n13 -->|Serves| n9
  n14 -->|Serves| n9
  n15 -->|Serves| n9
  n15 -->|Applied by| n17
  n16 -->|Ships| n22
  n16 -->|Follows the policy| n23
  n17 -->|In| n28
  n19 -->|Runs elsewhere| n16
  n19 -->|Its writer's settings| n18
  n20 -->|Ships| n19
  n21 -->|Serves| n9
  n23 -->|Its obligations| n21
  n25 -->|Serves| n9
  n26 -->|In| n28
  n27 -->|Serves| n9
  n29 -->|In| n24
  n30 -->|Serves| n9
  n31 -->|Serves| n9
  n31 -->|Applied by| n26
  n31 -->|Applied by| n29
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n6 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
