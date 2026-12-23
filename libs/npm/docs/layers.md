# Layers

*The graph in force on 23 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph packages["npm · Packages"]
    n0["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n1["The judgment<br/><small>Package</small>"]:::neutral
    n2["Trame<br/><small>Package</small>"]:::neutral
    n3["The people of the repository<br/><small>Package</small>"]:::neutral
    n4["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["npm · Product"]
    n5["Reached from npm<br/><small>Goal</small>"]:::neutral
  end
  subgraph publication["npm · Publication"]
    n6["The versions a project froze<br/><small>Port</small>"]:::neutral
    n7["The library's commands<br/><small>Component</small>"]:::neutral
    n8["The line of the library's commands<br/><small>Standard</small>"]:::neutral
    n9["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n10["Every project of the repository, published on npm<br/><small>Entry point</small>"]:::held
    n11["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n12["Taken whole, under Trame's names<br/><small>Repeal</small>"]:::neutral
    n13["Published from a machine, taken whole, under Trame's names<br/><small>Architecture decision</small>"]:::neutral
    n14["Published on npm<br/><small>Entry point</small>"]:::held
    n15["A library's releases<br/><small>Function</small>"]:::unknown
  end
  subgraph registry["npm · The registry"]
    n16["In the project's modules<br/><small>Architecture decision</small>"]:::neutral
    n17["Trame's names<br/><small>Function</small>"]:::unknown
    n18["Trame under the scope acsai<br/><small>Amendment</small>"]:::neutral
    n19["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n20["npm's command line<br/><small>Port</small>"]:::neutral
    n21["The names on npm<br/><small>Port</small>"]:::neutral
    n22["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n23["npm's dev dependencies and Node's package fields<br/><small>Standard</small>"]:::neutral
    n24["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n25["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n26["Packages from npm<br/><small>Implementation</small>"]:::held
    n27["npm's publishers of trust<br/><small>Standard</small>"]:::neutral
    n28["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n29["Trame's repository in the organization<br/><small>Amendment</small>"]:::neutral
    n30["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n31["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n33["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n35["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n36["Version 0.4.1<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n37["A project published by hand<br/><small>Scenario</small>"]:::held
    n38["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n39["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n40["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n41["The newest version, published once<br/><small>Scenario</small>"]:::held
    n42["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n43["npm in memory<br/><small>Function</small>"]:::unknown
    n44["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n45["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n46["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n47["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n48["The small project<br/><small>Decision</small>"]:::neutral
    n49["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n50["The scenarios' repository<br/><small>Function</small>"]:::held
    n51["The repository, published<br/><small>Scenario</small>"]:::held
    n52["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n53["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n54["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n55["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n56["Test<br/><small>Environment</small>"]:::neutral
    n57["The small project, chosen<br/><small>Function</small>"]:::unknown
    n58["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n59["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n60["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n61["The next version<br/><small>Shipment</small>"]:::unknown
    n62["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n63["The npm workflow<br/><small>Artefact</small>"]:::held
    n64["On npm<br/><small>Shipment</small>"]:::unknown
    n65["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n66["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n67["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n68["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n69["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n70["What it states, published<br/><small>Obligation</small>"]:::neutral
    n71["The library of npm<br/><small>Artefact</small>"]:::unknown
    n72["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n73["Browser<br/><small>Environment</small>"]:::neutral
    n74["commands<br/><small>Package</small>"]:::neutral
    n75["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n76["documents<br/><small>Package</small>"]:::neutral
    n77["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n78["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n79["Local<br/><small>Environment</small>"]:::neutral
    n80["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n81["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n82["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n83["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Serves| n5
  n9 -->|Written in| n83
  n10 -->|Serves| n5
  n10 -->|Part of| n7
  n10 -->|Depends on| n21
  n10 -->|Depends on| n8
  n10 -->|Depends on| n9
  n11 -->|Chooses| n14
  n11 -->|Chooses| n26
  n11 -->|Chooses| n22
  n11 -->|Chooses| n17
  n11 -->|Chooses| n15
  n11 -->|Serves| n5
  n13 -->|Serves| n5
  n13 -->|Applied by| n11
  n14 -->|Serves| n5
  n14 -->|Part of| n7
  n14 -->|Depends on| n21
  n14 -->|Depends on| n6
  n14 -->|Depends on| n20
  n14 -->|Depends on| n9
  n15 -->|Serves| n5
  n15 -->|Implements| n6
  n15 -->|Depends on| n24
  n16 -->|Serves| n5
  n16 -->|Applied by| n24
  n16 -->|Applied by| n22
  n16 -->|Applied by| n25
  n17 -->|Serves| n5
  n17 -->|Implements| n21
  n17 -->|Depends on| n30
  n18 -->|Amends| n30
  n19 -->|Serves| n5
  n19 -->|Applied by| n26
  n19 -->|Applied by| n20
  n19 -->|Applied by| n21
  n22 -->|Implements| n20
  n22 -->|Depends on| n28
  n22 -->|Depends on| n23
  n22 -->|Depends on| n27
  n22 -->|Depends on| n24
  n23 -->|Serves| n5
  n26 -->|Depends on| n20
  n26 -->|Depends on| n21
  n26 -->|Depends on| n28
  n26 -->|Depends on| n23
  n27 -->|Serves| n5
  n28 -->|Serves| n5
  n29 -->|Amends| n30
  n31 -->|Serves| n5
  n32 -->|Serves| n5
  n33 -->|Serves| n5
  n34 -->|Serves| n5
  n35 -->|Serves| n5
  n36 -->|Serves| n5
  n37 -->|Verifies| n14
  n37 -->|In| n56
  n37 -->|Decides for itself| n48
  n37 -->|Depends on| n14
  n37 -->|Depends on| n44
  n37 -->|Depends on| n54
  n37 -->|Depends on| n28
  n37 -->|Depends on| n42
  n38 -->|In| n56
  n38 -->|Serves| n5
  n39 -->|Serves| n5
  n39 -->|Applied by| n45
  n39 -->|Applied by| n46
  n39 -->|Applied by| n38
  n39 -->|Applied by| n47
  n40 -->|Serves| n5
  n40 -->|Implements| n21
  n40 -->|Depends on| n53
  n41 -->|Verifies| n14
  n41 -->|In| n56
  n41 -->|Depends on| n14
  n41 -->|Depends on| n44
  n41 -->|Depends on| n53
  n41 -->|Depends on| n54
  n41 -->|Depends on| n28
  n41 -->|Depends on| n42
  n42 -->|Written in| n83
  n43 -->|Serves| n5
  n43 -->|Implements| n20
  n43 -->|Implements| n44
  n43 -->|Depends on| n28
  n45 -->|Chooses| n43
  n45 -->|Chooses| n40
  n45 -->|Chooses| n15
  n45 -->|In| n56
  n45 -->|Serves| n5
  n46 -->|Chooses| n26
  n46 -->|In| n56
  n46 -->|Serves| n5
  n47 -->|Chooses| n57
  n47 -->|In| n56
  n47 -->|Serves| n5
  n49 -->|Chooses| n50
  n49 -->|In| n56
  n49 -->|Serves| n5
  n50 -->|Serves| n5
  n50 -->|Depends on| n54
  n51 -->|Verifies| n10
  n51 -->|Verifies| n50
  n51 -->|In| n56
  n51 -->|Depends on| n10
  n51 -->|Depends on| n53
  n51 -->|Depends on| n54
  n51 -->|Depends on| n8
  n51 -->|Depends on| n9
  n51 -->|Depends on| n42
  n52 -->|Serves| n5
  n52 -->|Applied by| n49
  n55 -->|Verifies| n26
  n55 -->|In| n56
  n55 -->|Depends on| n44
  n55 -->|Depends on| n53
  n55 -->|Depends on| n54
  n55 -->|Depends on| n28
  n55 -->|Depends on| n23
  n55 -->|Depends on| n42
  n57 -->|Serves| n5
  n57 -->|Depends on| n48
  n58 -->|Verifies| n14
  n58 -->|In| n56
  n58 -->|Depends on| n14
  n58 -->|Depends on| n44
  n58 -->|Depends on| n42
  n59 -->|Verifies| n14
  n59 -->|In| n56
  n59 -->|Decides for itself| n53
  n59 -->|Depends on| n14
  n59 -->|Depends on| n44
  n59 -->|Depends on| n42
  n60 -->|Serves| n5
  n60 -->|Applied by| n65
  n61 -->|Ships| n71
  n61 -->|Follows the policy| n72
  n63 -->|Runs elsewhere| n64
  n63 -->|Its writer's settings| n62
  n64 -->|Ships| n71
  n64 -->|Deployed by| n14
  n64 -->|Programs assembled for| n79
  n65 -->|In| n79
  n66 -->|Serves| n5
  n68 -->|Runs elsewhere| n61
  n68 -->|Its writer's settings| n67
  n69 -->|Ships| n68
  n69 -->|Ships| n63
  n70 -->|Serves| n5
  n72 -->|Its obligations| n66
  n72 -->|Its obligations| n70
  n74 -->|Serves| n5
  n75 -->|In| n79
  n76 -->|Serves| n5
  n77 -->|Serves| n5
  n77 -->|Applied by| n78
  n78 -->|In| n56
  n78 -->|Serves| n5
  n80 -->|In| n73
  n81 -->|Chooses| n14
  n81 -->|Chooses| n26
  n81 -->|Chooses| n22
  n81 -->|Chooses| n17
  n81 -->|Chooses| n15
  n81 -->|Takes| n11
  n81 -->|In| n79
  n82 -->|Serves| n5
  n82 -->|Applied by| n75
  n82 -->|Applied by| n80
  n82 -->|Applied by| n81
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n12,n18,n25,n29 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
