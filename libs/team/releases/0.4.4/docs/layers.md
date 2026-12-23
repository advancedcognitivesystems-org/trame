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
    n6["Claude's login on GitHub, approved by ghalaax, who answers for Claude's actor.<br/><small>Approval</small>"]:::neutral
    n7["ghalaax<br/><small>Actor</small>"]:::neutral
    n8["ghalaax's signing key<br/><small>Amendment</small>"]:::neutral
    n9["ghalaax's signing key, at every date<br/><small>Amendment</small>"]:::neutral
    n10["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n11["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n12["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n13["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n14["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n15["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n16["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n18["Version 0.4.2<br/><small>Release</small>"]:::neutral
    n19["Version 0.4.3<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n20["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n21["The next version<br/><small>Shipment</small>"]:::unknown
    n22["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n23["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n24["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n25["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n26["What it states, published<br/><small>Obligation</small>"]:::neutral
    n27["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n28["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n29["Browser<br/><small>Environment</small>"]:::neutral
    n30["commands<br/><small>Package</small>"]:::neutral
    n31["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n32["documents<br/><small>Package</small>"]:::neutral
    n33["Local<br/><small>Environment</small>"]:::neutral
    n34["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n35["std<br/><small>Package</small>"]:::neutral
    n36["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n12
  n2 -->|Serves| n12
  n3 -->|Serves| n12
  n4 -->|Serves| n12
  n5 -->|Amends| n4
  n6 -->|Approves| n5
  n7 -->|Serves| n12
  n8 -->|Amends| n7
  n9 -->|Amends| n7
  n9 -->|Replaces| n8
  n10 -->|Serves| n12
  n11 -->|Members| n7
  n11 -->|Members| n4
  n11 -->|Serves| n12
  n13 -->|Serves| n12
  n14 -->|Serves| n12
  n15 -->|Serves| n12
  n16 -->|Serves| n12
  n17 -->|Serves| n12
  n18 -->|Serves| n12
  n19 -->|Serves| n12
  n20 -->|Serves| n12
  n20 -->|Applied by| n22
  n21 -->|Ships| n27
  n21 -->|Follows the policy| n28
  n22 -->|In| n33
  n24 -->|Runs elsewhere| n21
  n24 -->|Its writer's settings| n23
  n25 -->|Ships| n24
  n26 -->|Serves| n12
  n28 -->|Its obligations| n26
  n30 -->|Serves| n12
  n31 -->|In| n33
  n32 -->|Serves| n12
  n34 -->|In| n29
  n35 -->|Serves| n12
  n36 -->|Serves| n12
  n36 -->|Applied by| n31
  n36 -->|Applied by| n34
  n8 -.-|Overlaps| n9
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n5,n6,n8,n9 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
