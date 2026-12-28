# Layers

*The graph in force on 28 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["GitHub · Access"]
    n0["A person's access, asked of GitHub by its command line<br/><small>Architecture decision</small>"]:::neutral
    n1["The address of a person's commits, as GitHub verifies it<br/><small>Implementation</small>"]:::neutral
    n2["Commits that GitHub shows verified<br/><small>Architecture decision</small>"]:::neutral
    n3["A person's access on GitHub<br/><small>Implementation</small>"]:::neutral
    n4["What the library says of a person's access on GitHub<br/><small>Message catalog</small>"]:::neutral
    n5["The address GitHub gives an account<br/><small>Standard</small>"]:::neutral
    n6["A token on GitHub's API<br/><small>Standard</small>"]:::neutral
    n7["The token GitHub's command line holds<br/><small>Implementation</small>"]:::neutral
    n8["The language the library's words are written in.<br/><small>Decision</small>"]:::neutral
  end
  subgraph members["GitHub · Members"]
    n9["A repository's collaborators on GitHub<br/><small>Standard</small>"]:::neutral
    n10["A repository's roles on GitHub<br/><small>Standard</small>"]:::neutral
    n11["GitHub's members, by its command line<br/><small>Architecture decision</small>"]:::neutral
    n12["Members on GitHub, by its command line<br/><small>Implementation</small>"]:::neutral
  end
  subgraph packages["GitHub · Packages"]
    n13["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n14["The judgment<br/><small>Package</small>"]:::neutral
    n15["Trame<br/><small>Package</small>"]:::neutral
    n16["The people of the repository<br/><small>Package</small>"]:::neutral
    n17["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["GitHub · Product"]
    n18["GitHub, a provider<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["GitHub · Releases"]
    n19["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n20["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n21["Version 0.3.0<br/><small>Release</small>"]:::neutral
  end
  subgraph sdlc["GitHub · SDLC"]
    n22["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n23["The next version<br/><small>Shipment</small>"]:::held
    n24["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n25["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n26["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n27["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n28["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n29["What it states, published<br/><small>Obligation</small>"]:::neutral
    n30["The strategies of GitHub<br/><small>Artefact</small>"]:::held
    n31["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["GitHub · What it takes"]
    n32["Browser<br/><small>Environment</small>"]:::neutral
    n33["commands<br/><small>Package</small>"]:::neutral
    n34["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n35["documents<br/><small>Package</small>"]:::neutral
    n36["Local<br/><small>Environment</small>"]:::neutral
    n37["npm<br/><small>Package</small>"]:::neutral
    n38["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n39["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n40["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n18
  n0 -->|Applied by| n3
  n0 -->|Applied by| n7
  n1 -->|Depends on| n5
  n1 -->|Depends on| n4
  n2 -->|Serves| n18
  n2 -->|Applied by| n1
  n3 -->|Depends on| n6
  n3 -->|Depends on| n10
  n3 -->|Depends on| n4
  n4 -->|Written in| n8
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n7 -->|Depends on| n6
  n7 -->|Depends on| n4
  n9 -->|Serves| n18
  n10 -->|Serves| n18
  n11 -->|Serves| n18
  n11 -->|Applied by| n12
  n12 -->|Depends on| n9
  n12 -->|Depends on| n10
  n13 -->|Serves| n18
  n14 -->|Serves| n18
  n15 -->|Serves| n18
  n16 -->|Serves| n18
  n17 -->|Serves| n18
  n19 -->|Serves| n18
  n20 -->|Serves| n18
  n21 -->|Serves| n18
  n22 -->|Serves| n18
  n22 -->|Applied by| n24
  n23 -->|Ships| n30
  n23 -->|Follows the policy| n31
  n24 -->|In| n36
  n25 -->|Serves| n18
  n27 -->|Runs elsewhere| n23
  n27 -->|Its writer's settings| n26
  n28 -->|Ships| n27
  n29 -->|Serves| n18
  n31 -->|Its obligations| n25
  n31 -->|Its obligations| n29
  n33 -->|Serves| n18
  n34 -->|In| n36
  n35 -->|Serves| n18
  n37 -->|Serves| n18
  n38 -->|In| n32
  n39 -->|In| n36
  n40 -->|Serves| n18
  n40 -->|Applied by| n34
  n40 -->|Applied by| n38
  n40 -->|Applied by| n39
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
