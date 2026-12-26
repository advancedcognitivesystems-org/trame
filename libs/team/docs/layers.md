# Layers

*The graph in force on 26 December 2026, ordered by distance to the goals.*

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
    n9["ghalaax<br/><small>Actor</small>"]:::neutral
    n10["ghalaax's signing key<br/><small>Amendment</small>"]:::neutral
    n11["ghalaax's signing key, at every date<br/><small>Amendment</small>"]:::neutral
    n12["The runner of GitHub Actions<br/><small>Actor</small>"]:::neutral
    n13["Trame's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph product["Team · Product"]
    n14["Who acts is declared once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Team · Releases"]
    n15["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n16["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n17["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n18["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n19["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n20["Version 0.4.2<br/><small>Release</small>"]:::neutral
    n21["Version 0.4.3<br/><small>Release</small>"]:::neutral
    n22["Version 0.4.4<br/><small>Release</small>"]:::neutral
    n23["Version 0.4.5<br/><small>Release</small>"]:::neutral
    n24["Version 0.4.6<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["Team · SDLC"]
    n25["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n26["The next version<br/><small>Shipment</small>"]:::unknown
    n27["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n28["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n29["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n30["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n31["What it states, published<br/><small>Obligation</small>"]:::neutral
    n32["The people of the repository<br/><small>Artefact</small>"]:::unknown
    n33["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Team · What it takes"]
    n34["Browser<br/><small>Environment</small>"]:::neutral
    n35["commands<br/><small>Package</small>"]:::neutral
    n36["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n37["documents<br/><small>Package</small>"]:::neutral
    n38["Local<br/><small>Environment</small>"]:::neutral
    n39["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n40["std<br/><small>Package</small>"]:::neutral
    n41["Taken from the libraries<br/><small>Architecture decision</small>"]:::held
  end
  n1 -->|Serves| n14
  n2 -->|Serves| n14
  n3 -->|Serves| n14
  n4 -->|Serves| n14
  n5 -->|Amends| n4
  n6 -->|Approves| n5
  n7 -->|Amends| n4
  n8 -->|Approves| n7
  n9 -->|Serves| n14
  n10 -->|Amends| n9
  n11 -->|Amends| n9
  n11 -->|Replaces| n10
  n12 -->|Serves| n14
  n13 -->|Members| n9
  n13 -->|Members| n4
  n13 -->|Serves| n14
  n15 -->|Serves| n14
  n16 -->|Serves| n14
  n17 -->|Serves| n14
  n18 -->|Serves| n14
  n19 -->|Serves| n14
  n20 -->|Serves| n14
  n21 -->|Serves| n14
  n22 -->|Serves| n14
  n23 -->|Serves| n14
  n24 -->|Serves| n14
  n25 -->|Serves| n14
  n25 -->|Applied by| n27
  n26 -->|Ships| n32
  n26 -->|Follows the policy| n33
  n27 -->|In| n38
  n29 -->|Runs elsewhere| n26
  n29 -->|Its writer's settings| n28
  n30 -->|Ships| n29
  n31 -->|Serves| n14
  n33 -->|Its obligations| n31
  n35 -->|Serves| n14
  n36 -->|In| n38
  n37 -->|Serves| n14
  n39 -->|In| n34
  n40 -->|Serves| n14
  n41 -->|Serves| n14
  n41 -->|Applied by| n36
  n41 -->|Applied by| n39
  n10 -.-|Overlaps| n11
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n5,n6,n7,n8,n10,n11 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
