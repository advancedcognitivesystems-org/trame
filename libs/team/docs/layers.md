# Layers

*The graph in force on 29 December 2026, ordered by distance to the goals.*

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
    n8["Claude's signing key, approved by ghalaax, who answers for Claude's actor.<br/><small>Approval</small>"]:::neutral
    n9["Claude's token on GitHub<br/><small>Amendment</small>"]:::neutral
    n10["ghalaax<br/><small>Actor</small>"]:::neutral
    n11["ghalaax's signing key<br/><small>Amendment</small>"]:::neutral
    n12["ghalaax's signing key, at every date<br/><small>Amendment</small>"]:::neutral
    n13["ghalaax's token on GitHub<br/><small>Amendment</small>"]:::neutral
    n14["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n15["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n16["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n17["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n18["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n19["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n20["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n21["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n22["Version 0.4.2<br/><small>Release</small>"]:::neutral
    n23["Version 0.4.3<br/><small>Release</small>"]:::neutral
    n24["Version 0.4.4<br/><small>Release</small>"]:::neutral
    n25["Version 0.4.5<br/><small>Release</small>"]:::neutral
    n26["Version 0.4.6<br/><small>Release</small>"]:::neutral
    n27["Version 0.4.7<br/><small>Release</small>"]:::neutral
    n28["Version 0.4.8<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n29["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n30["The next version<br/><small>Shipment</small>"]:::unknown
    n31["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n32["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n33["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n34["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n35["What it states, published<br/><small>Obligation</small>"]:::neutral
    n36["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n37["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n38["Browser<br/><small>Environment</small>"]:::neutral
    n39["commands<br/><small>Package</small>"]:::neutral
    n40["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n41["documents<br/><small>Package</small>"]:::neutral
    n42["Local<br/><small>Environment</small>"]:::neutral
    n43["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n44["std<br/><small>Package</small>"]:::neutral
    n45["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n16
  n2 -->|Serves| n16
  n3 -->|Serves| n16
  n4 -->|Serves| n16
  n5 -->|Amends| n4
  n6 -->|Approves| n5
  n7 -->|Amends| n4
  n8 -->|Approves| n7
  n9 -->|Amends| n4
  n10 -->|Serves| n16
  n11 -->|Amends| n10
  n12 -->|Amends| n10
  n12 -->|Replaces| n11
  n13 -->|Amends| n10
  n14 -->|Serves| n16
  n15 -->|Members| n10
  n15 -->|Members| n4
  n15 -->|Serves| n16
  n17 -->|Serves| n16
  n18 -->|Serves| n16
  n19 -->|Serves| n16
  n20 -->|Serves| n16
  n21 -->|Serves| n16
  n22 -->|Serves| n16
  n23 -->|Serves| n16
  n24 -->|Serves| n16
  n25 -->|Serves| n16
  n26 -->|Serves| n16
  n27 -->|Serves| n16
  n28 -->|Serves| n16
  n29 -->|Serves| n16
  n29 -->|Applied by| n31
  n30 -->|Ships| n36
  n30 -->|Follows the policy| n37
  n31 -->|In| n42
  n33 -->|Runs elsewhere| n30
  n33 -->|Its writer's settings| n32
  n34 -->|Ships| n33
  n35 -->|Serves| n16
  n37 -->|Its obligations| n35
  n39 -->|Serves| n16
  n40 -->|In| n42
  n41 -->|Serves| n16
  n43 -->|In| n38
  n44 -->|Serves| n16
  n45 -->|Serves| n16
  n45 -->|Applied by| n40
  n45 -->|Applied by| n43
  n11 -.-|Overlaps| n12
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n5,n6,n7,n8,n9,n11,n12,n13 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
