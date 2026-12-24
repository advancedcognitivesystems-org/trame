# Layers

*The graph in force on 24 December 2026, ordered by distance to the goals.*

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
    n7["The newest version frozen<br/><small>Function</small>"]:::held
    n8["The library's commands<br/><small>Component</small>"]:::neutral
    n9["The repository's projects on npm<br/><small>Function</small>"]:::held
    n10["The line of the library's commands<br/><small>Standard</small>"]:::neutral
    n11["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n12["Every project of the repository, published on npm<br/><small>Entry point</small>"]:::held
    n13["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n14["Taken whole, under Trame's names<br/><small>Repeal</small>"]:::neutral
    n15["Published from a machine, taken whole, under Trame's names<br/><small>Architecture decision</small>"]:::neutral
    n16["Published on npm<br/><small>Entry point</small>"]:::held
    n17["A library's releases<br/><small>Function</small>"]:::unknown
    n18["Every project's workflow, trusted again<br/><small>Entry point</small>"]:::held
    n19["The line of the trust commands<br/><small>Standard</small>"]:::neutral
    n20["A package's workflow, trusted again<br/><small>Entry point</small>"]:::held
    n21["What the trust commands say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph registry["npm · The registry"]
    n22["In the project's modules<br/><small>Architecture decision</small>"]:::neutral
    n23["Trame's names<br/><small>Function</small>"]:::unknown
    n24["Trame under the scope acsai<br/><small>Amendment</small>"]:::neutral
    n25["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n26["npm's command line<br/><small>Port</small>"]:::neutral
    n27["The names on npm<br/><small>Port</small>"]:::neutral
    n28["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n29["npm's dev dependencies and Node's package fields<br/><small>Standard</small>"]:::neutral
    n30["npm's placeholder for staged publishing<br/><small>Standard</small>"]:::neutral
    n31["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n32["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n33["Packages from npm<br/><small>Implementation</small>"]:::held
    n34["npm's publishers of trust<br/><small>Standard</small>"]:::neutral
    n35["npm's publishers of trust, taken off<br/><small>Standard</small>"]:::neutral
    n36["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n37["Trame's repository in the organization<br/><small>Amendment</small>"]:::neutral
    n38["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n39["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n40["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n41["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n42["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n43["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n44["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n45["Version 0.5.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n46["A project published by hand<br/><small>Scenario</small>"]:::held
    n47["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n48["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n49["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n50["The newest version, published once<br/><small>Scenario</small>"]:::held
    n51["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n52["npm in memory<br/><small>Function</small>"]:::unknown
    n53["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n54["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n55["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n56["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n57["A version npm refuses<br/><small>Scenario</small>"]:::held
    n58["The small project<br/><small>Decision</small>"]:::neutral
    n59["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n60["The scenarios' repository<br/><small>Function</small>"]:::held
    n61["The repository, published<br/><small>Scenario</small>"]:::held
    n62["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n63["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n64["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n65["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n66["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n67["Test<br/><small>Environment</small>"]:::neutral
    n68["The small project, chosen<br/><small>Function</small>"]:::unknown
    n69["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n70["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n71["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n72["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n73["The next version<br/><small>Shipment</small>"]:::unknown
    n74["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n75["The npm workflow<br/><small>Artefact</small>"]:::held
    n76["On npm<br/><small>Shipment</small>"]:::unknown
    n77["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n78["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n79["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n80["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n81["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n82["What it states, published<br/><small>Obligation</small>"]:::neutral
    n83["The library of npm<br/><small>Artefact</small>"]:::unknown
    n84["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n85["Browser<br/><small>Environment</small>"]:::neutral
    n86["commands<br/><small>Package</small>"]:::neutral
    n87["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n88["documents<br/><small>Package</small>"]:::neutral
    n89["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n90["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n91["Local<br/><small>Environment</small>"]:::neutral
    n92["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n93["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n94["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n95["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Serves| n5
  n9 -->|Serves| n5
  n9 -->|Depends on| n27
  n10 -->|Serves| n5
  n11 -->|Written in| n95
  n12 -->|Serves| n5
  n12 -->|Part of| n8
  n12 -->|Depends on| n9
  n12 -->|Depends on| n10
  n12 -->|Depends on| n11
  n13 -->|Chooses| n16
  n13 -->|Chooses| n20
  n13 -->|Chooses| n33
  n13 -->|Chooses| n28
  n13 -->|Chooses| n23
  n13 -->|Chooses| n17
  n13 -->|Serves| n5
  n15 -->|Serves| n5
  n15 -->|Applied by| n13
  n16 -->|Serves| n5
  n16 -->|Part of| n8
  n16 -->|Depends on| n27
  n16 -->|Depends on| n6
  n16 -->|Depends on| n7
  n16 -->|Depends on| n26
  n16 -->|Depends on| n30
  n16 -->|Depends on| n11
  n17 -->|Serves| n5
  n17 -->|Implements| n6
  n17 -->|Depends on| n31
  n18 -->|Serves| n5
  n18 -->|Part of| n8
  n18 -->|Depends on| n9
  n18 -->|Depends on| n19
  n18 -->|Depends on| n21
  n19 -->|Serves| n5
  n20 -->|Serves| n5
  n20 -->|Part of| n8
  n20 -->|Depends on| n27
  n20 -->|Depends on| n6
  n20 -->|Depends on| n7
  n20 -->|Depends on| n26
  n20 -->|Depends on| n21
  n21 -->|Written in| n95
  n22 -->|Serves| n5
  n22 -->|Applied by| n31
  n22 -->|Applied by| n28
  n22 -->|Applied by| n32
  n23 -->|Serves| n5
  n23 -->|Implements| n27
  n23 -->|Depends on| n38
  n24 -->|Amends| n38
  n25 -->|Serves| n5
  n25 -->|Applied by| n33
  n25 -->|Applied by| n26
  n25 -->|Applied by| n27
  n28 -->|Implements| n26
  n28 -->|Depends on| n36
  n28 -->|Depends on| n29
  n28 -->|Depends on| n34
  n28 -->|Depends on| n35
  n28 -->|Depends on| n30
  n28 -->|Depends on| n31
  n29 -->|Serves| n5
  n30 -->|Serves| n5
  n33 -->|Depends on| n26
  n33 -->|Depends on| n27
  n33 -->|Depends on| n36
  n33 -->|Depends on| n29
  n33 -->|Depends on| n30
  n34 -->|Serves| n5
  n35 -->|Serves| n5
  n36 -->|Serves| n5
  n37 -->|Amends| n38
  n39 -->|Serves| n5
  n40 -->|Serves| n5
  n41 -->|Serves| n5
  n42 -->|Serves| n5
  n43 -->|Serves| n5
  n44 -->|Serves| n5
  n45 -->|Serves| n5
  n46 -->|Verifies| n16
  n46 -->|Verifies| n20
  n46 -->|In| n67
  n46 -->|Decides for itself| n58
  n46 -->|Depends on| n16
  n46 -->|Depends on| n20
  n46 -->|Depends on| n53
  n46 -->|Depends on| n65
  n46 -->|Depends on| n36
  n46 -->|Depends on| n51
  n47 -->|In| n67
  n47 -->|Serves| n5
  n48 -->|Serves| n5
  n48 -->|Applied by| n54
  n48 -->|Applied by| n55
  n48 -->|Applied by| n47
  n48 -->|Applied by| n56
  n49 -->|Serves| n5
  n49 -->|Implements| n27
  n49 -->|Depends on| n64
  n50 -->|Verifies| n16
  n50 -->|Verifies| n7
  n50 -->|In| n67
  n50 -->|Depends on| n16
  n50 -->|Depends on| n53
  n50 -->|Depends on| n64
  n50 -->|Depends on| n65
  n50 -->|Depends on| n36
  n50 -->|Depends on| n30
  n50 -->|Depends on| n51
  n51 -->|Written in| n95
  n52 -->|Serves| n5
  n52 -->|Implements| n26
  n52 -->|Implements| n53
  n52 -->|Depends on| n36
  n54 -->|Chooses| n52
  n54 -->|Chooses| n49
  n54 -->|Chooses| n17
  n54 -->|In| n67
  n54 -->|Serves| n5
  n55 -->|Chooses| n33
  n55 -->|In| n67
  n55 -->|Serves| n5
  n56 -->|Chooses| n68
  n56 -->|In| n67
  n56 -->|Serves| n5
  n57 -->|Verifies| n16
  n57 -->|In| n67
  n57 -->|Depends on| n16
  n57 -->|Depends on| n53
  n57 -->|Depends on| n51
  n59 -->|Chooses| n60
  n59 -->|In| n67
  n59 -->|Serves| n5
  n60 -->|Serves| n5
  n60 -->|Depends on| n65
  n61 -->|Verifies| n12
  n61 -->|Verifies| n9
  n61 -->|Verifies| n60
  n61 -->|In| n67
  n61 -->|Depends on| n12
  n61 -->|Depends on| n64
  n61 -->|Depends on| n65
  n61 -->|Depends on| n10
  n61 -->|Depends on| n11
  n61 -->|Depends on| n51
  n62 -->|Serves| n5
  n62 -->|Applied by| n59
  n63 -->|Verifies| n18
  n63 -->|Verifies| n9
  n63 -->|Verifies| n60
  n63 -->|In| n67
  n63 -->|Depends on| n18
  n63 -->|Depends on| n64
  n63 -->|Depends on| n65
  n63 -->|Depends on| n19
  n63 -->|Depends on| n21
  n63 -->|Depends on| n51
  n66 -->|Verifies| n33
  n66 -->|In| n67
  n66 -->|Depends on| n53
  n66 -->|Depends on| n64
  n66 -->|Depends on| n65
  n66 -->|Depends on| n36
  n66 -->|Depends on| n29
  n66 -->|Depends on| n51
  n68 -->|Serves| n5
  n68 -->|Depends on| n58
  n69 -->|Verifies| n20
  n69 -->|Verifies| n7
  n69 -->|In| n67
  n69 -->|Depends on| n20
  n69 -->|Depends on| n53
  n69 -->|Depends on| n64
  n69 -->|Depends on| n65
  n69 -->|Depends on| n51
  n70 -->|Verifies| n20
  n70 -->|In| n67
  n70 -->|Depends on| n20
  n70 -->|Depends on| n53
  n70 -->|Depends on| n64
  n70 -->|Depends on| n65
  n70 -->|Depends on| n51
  n71 -->|Verifies| n16
  n71 -->|In| n67
  n71 -->|Decides for itself| n64
  n71 -->|Depends on| n16
  n71 -->|Depends on| n53
  n71 -->|Depends on| n51
  n72 -->|Serves| n5
  n72 -->|Applied by| n77
  n73 -->|Ships| n83
  n73 -->|Follows the policy| n84
  n75 -->|Runs elsewhere| n76
  n75 -->|Its writer's settings| n74
  n76 -->|Ships| n83
  n76 -->|Deployed by| n16
  n76 -->|Programs assembled for| n91
  n77 -->|In| n91
  n78 -->|Serves| n5
  n80 -->|Runs elsewhere| n73
  n80 -->|Its writer's settings| n79
  n81 -->|Ships| n80
  n81 -->|Ships| n75
  n82 -->|Serves| n5
  n84 -->|Its obligations| n78
  n84 -->|Its obligations| n82
  n86 -->|Serves| n5
  n87 -->|In| n91
  n88 -->|Serves| n5
  n89 -->|Serves| n5
  n89 -->|Applied by| n90
  n90 -->|In| n67
  n90 -->|Serves| n5
  n92 -->|In| n85
  n93 -->|Chooses| n16
  n93 -->|Chooses| n20
  n93 -->|Chooses| n33
  n93 -->|Chooses| n28
  n93 -->|Chooses| n23
  n93 -->|Chooses| n17
  n93 -->|Takes| n13
  n93 -->|In| n91
  n94 -->|Serves| n5
  n94 -->|Applied by| n87
  n94 -->|Applied by| n92
  n94 -->|Applied by| n93
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n14,n24,n32,n37 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
