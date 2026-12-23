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
    n7["Claude's signing key<br/><small>Amendment</small>"]:::neutral
    n8["ghalaax<br/><small>Actor</small>"]:::neutral
    n9["ghalaax's signing key<br/><small>Amendment</small>"]:::neutral
    n10["ghalaax's signing key, at every date<br/><small>Amendment</small>"]:::neutral
    n11["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n12["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n13["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n14["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n15["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n16["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n18["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n19["Version 0.4.2<br/><small>Release</small>"]:::neutral
    n20["Version 0.4.3<br/><small>Release</small>"]:::neutral
    n21["Version 0.4.4<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n22["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n23["The next version<br/><small>Shipment</small>"]:::unknown
    n24["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n25["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n26["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n27["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n28["What it states, published<br/><small>Obligation</small>"]:::neutral
    n29["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n30["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n31["Browser<br/><small>Environment</small>"]:::neutral
    n32["commands<br/><small>Package</small>"]:::neutral
    n33["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n34["documents<br/><small>Package</small>"]:::neutral
    n35["Local<br/><small>Environment</small>"]:::neutral
    n36["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n37["std<br/><small>Package</small>"]:::neutral
    n38["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n13
  n2 -->|Serves| n13
  n3 -->|Serves| n13
  n4 -->|Serves| n13
  n5 -->|Amends| n4
  n6 -->|Approves| n5
  n7 -->|Amends| n4
  n8 -->|Serves| n13
  n9 -->|Amends| n8
  n10 -->|Amends| n8
  n10 -->|Replaces| n9
  n11 -->|Serves| n13
  n12 -->|Members| n8
  n12 -->|Members| n4
  n12 -->|Serves| n13
  n14 -->|Serves| n13
  n15 -->|Serves| n13
  n16 -->|Serves| n13
  n17 -->|Serves| n13
  n18 -->|Serves| n13
  n19 -->|Serves| n13
  n20 -->|Serves| n13
  n21 -->|Serves| n13
  n22 -->|Serves| n13
  n22 -->|Applied by| n24
  n23 -->|Ships| n29
  n23 -->|Follows the policy| n30
  n24 -->|In| n35
  n26 -->|Runs elsewhere| n23
  n26 -->|Its writer's settings| n25
  n27 -->|Ships| n26
  n28 -->|Serves| n13
  n30 -->|Its obligations| n28
  n32 -->|Serves| n13
  n33 -->|In| n35
  n34 -->|Serves| n13
  n36 -->|In| n31
  n37 -->|Serves| n13
  n38 -->|Serves| n13
  n38 -->|Applied by| n33
  n38 -->|Applied by| n36
  n9 -.-|Overlaps| n10
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n5,n6,n7,n9,n10 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
