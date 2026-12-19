# Layers

*The graph in force on 19 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["npm · Scenarios"]
    n36["A project published by hand<br/><small>Scenario</small>"]:::held
    n37["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n38["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n39["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n40["The newest version, published once<br/><small>Scenario</small>"]:::held
    n41["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n42["npm in memory<br/><small>Function</small>"]:::unknown
    n43["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n44["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n45["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n46["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n47["The small project<br/><small>Decision</small>"]:::neutral
    n48["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n49["The scenarios' repository<br/><small>Function</small>"]:::held
    n50["The repository, published<br/><small>Scenario</small>"]:::held
    n51["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n52["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n53["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n54["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n55["Test<br/><small>Environment</small>"]:::neutral
    n56["The small project, chosen<br/><small>Function</small>"]:::unknown
    n57["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n58["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n59["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n60["The next version<br/><small>Shipment</small>"]:::unknown
    n61["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n62["The npm workflow<br/><small>Artefact</small>"]:::held
    n63["On npm<br/><small>Shipment</small>"]:::unknown
    n64["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n65["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n66["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n67["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n68["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n69["What it states, published<br/><small>Obligation</small>"]:::neutral
    n70["The library of npm<br/><small>Artefact</small>"]:::unknown
    n71["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n72["Browser<br/><small>Environment</small>"]:::neutral
    n73["commands<br/><small>Package</small>"]:::neutral
    n74["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n75["documents<br/><small>Package</small>"]:::neutral
    n76["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n77["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n78["Local<br/><small>Environment</small>"]:::neutral
    n79["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n80["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n81["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n82["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n8 -->|Serves| n5
  n9 -->|Written in| n82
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
  n36 -->|Verifies| n14
  n36 -->|In| n55
  n36 -->|Decides for itself| n47
  n36 -->|Depends on| n14
  n36 -->|Depends on| n43
  n36 -->|Depends on| n53
  n36 -->|Depends on| n28
  n36 -->|Depends on| n41
  n37 -->|In| n55
  n37 -->|Serves| n5
  n38 -->|Serves| n5
  n38 -->|Applied by| n44
  n38 -->|Applied by| n45
  n38 -->|Applied by| n37
  n38 -->|Applied by| n46
  n39 -->|Serves| n5
  n39 -->|Implements| n21
  n39 -->|Depends on| n52
  n40 -->|Verifies| n14
  n40 -->|In| n55
  n40 -->|Depends on| n14
  n40 -->|Depends on| n43
  n40 -->|Depends on| n52
  n40 -->|Depends on| n53
  n40 -->|Depends on| n28
  n40 -->|Depends on| n41
  n41 -->|Written in| n82
  n42 -->|Serves| n5
  n42 -->|Implements| n20
  n42 -->|Implements| n43
  n42 -->|Depends on| n28
  n44 -->|Chooses| n42
  n44 -->|Chooses| n39
  n44 -->|Chooses| n15
  n44 -->|In| n55
  n44 -->|Serves| n5
  n45 -->|Chooses| n26
  n45 -->|In| n55
  n45 -->|Serves| n5
  n46 -->|Chooses| n56
  n46 -->|In| n55
  n46 -->|Serves| n5
  n48 -->|Chooses| n49
  n48 -->|In| n55
  n48 -->|Serves| n5
  n49 -->|Serves| n5
  n49 -->|Depends on| n53
  n50 -->|Verifies| n10
  n50 -->|Verifies| n49
  n50 -->|In| n55
  n50 -->|Depends on| n10
  n50 -->|Depends on| n52
  n50 -->|Depends on| n53
  n50 -->|Depends on| n8
  n50 -->|Depends on| n9
  n50 -->|Depends on| n41
  n51 -->|Serves| n5
  n51 -->|Applied by| n48
  n54 -->|Verifies| n26
  n54 -->|In| n55
  n54 -->|Depends on| n43
  n54 -->|Depends on| n52
  n54 -->|Depends on| n53
  n54 -->|Depends on| n28
  n54 -->|Depends on| n23
  n54 -->|Depends on| n41
  n56 -->|Serves| n5
  n56 -->|Depends on| n47
  n57 -->|Verifies| n14
  n57 -->|In| n55
  n57 -->|Depends on| n14
  n57 -->|Depends on| n43
  n57 -->|Depends on| n41
  n58 -->|Verifies| n14
  n58 -->|In| n55
  n58 -->|Decides for itself| n52
  n58 -->|Depends on| n14
  n58 -->|Depends on| n43
  n58 -->|Depends on| n41
  n59 -->|Serves| n5
  n59 -->|Applied by| n64
  n60 -->|Ships| n70
  n60 -->|Follows the policy| n71
  n62 -->|Runs elsewhere| n63
  n62 -->|Its writer's settings| n61
  n63 -->|Ships| n70
  n63 -->|Deployed by| n14
  n63 -->|Programs assembled for| n78
  n64 -->|In| n78
  n65 -->|Serves| n5
  n67 -->|Runs elsewhere| n60
  n67 -->|Its writer's settings| n66
  n68 -->|Ships| n67
  n68 -->|Ships| n62
  n69 -->|Serves| n5
  n71 -->|Its obligations| n65
  n71 -->|Its obligations| n69
  n73 -->|Serves| n5
  n74 -->|In| n78
  n75 -->|Serves| n5
  n76 -->|Serves| n5
  n76 -->|Applied by| n77
  n77 -->|In| n55
  n77 -->|Serves| n5
  n79 -->|In| n72
  n80 -->|Chooses| n14
  n80 -->|Chooses| n26
  n80 -->|Chooses| n22
  n80 -->|Chooses| n17
  n80 -->|Chooses| n15
  n80 -->|Takes| n11
  n80 -->|In| n78
  n81 -->|Serves| n5
  n81 -->|Applied by| n74
  n81 -->|Applied by| n79
  n81 -->|Applied by| n80
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n12,n18,n25,n29 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
