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
    n30["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n31["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n32["Packages from npm<br/><small>Implementation</small>"]:::held
    n33["npm's publishers of trust<br/><small>Standard</small>"]:::neutral
    n34["npm's publishers of trust, taken off<br/><small>Standard</small>"]:::neutral
    n35["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n36["Trame's repository in the organization<br/><small>Amendment</small>"]:::neutral
    n37["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n38["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n39["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n40["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n41["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n42["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n43["Version 0.4.1<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n44["A project published by hand<br/><small>Scenario</small>"]:::held
    n45["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n46["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n47["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n48["The newest version, published once<br/><small>Scenario</small>"]:::held
    n49["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n50["npm in memory<br/><small>Function</small>"]:::unknown
    n51["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n52["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n53["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n54["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n55["A version npm refuses<br/><small>Scenario</small>"]:::held
    n56["The small project<br/><small>Decision</small>"]:::neutral
    n57["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n58["The scenarios' repository<br/><small>Function</small>"]:::held
    n59["The repository, published<br/><small>Scenario</small>"]:::held
    n60["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n61["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n62["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n63["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n64["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n65["Test<br/><small>Environment</small>"]:::neutral
    n66["The small project, chosen<br/><small>Function</small>"]:::unknown
    n67["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n68["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n69["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n70["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n71["The next version<br/><small>Shipment</small>"]:::unknown
    n72["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n73["The npm workflow<br/><small>Artefact</small>"]:::held
    n74["On npm<br/><small>Shipment</small>"]:::unknown
    n75["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n76["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n77["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n78["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n79["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n80["What it states, published<br/><small>Obligation</small>"]:::neutral
    n81["The library of npm<br/><small>Artefact</small>"]:::unknown
    n82["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n83["Browser<br/><small>Environment</small>"]:::neutral
    n84["commands<br/><small>Package</small>"]:::neutral
    n85["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n86["documents<br/><small>Package</small>"]:::neutral
    n87["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n88["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n89["Local<br/><small>Environment</small>"]:::neutral
    n90["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n91["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n92["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n93["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n11 -->|Written in| n93
  n12 -->|Serves| n5
  n12 -->|Part of| n8
  n12 -->|Depends on| n9
  n12 -->|Depends on| n10
  n12 -->|Depends on| n11
  n13 -->|Chooses| n16
  n13 -->|Chooses| n20
  n13 -->|Chooses| n32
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
  n16 -->|Depends on| n11
  n17 -->|Serves| n5
  n17 -->|Implements| n6
  n17 -->|Depends on| n30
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
  n21 -->|Written in| n93
  n22 -->|Serves| n5
  n22 -->|Applied by| n30
  n22 -->|Applied by| n28
  n22 -->|Applied by| n31
  n23 -->|Serves| n5
  n23 -->|Implements| n27
  n23 -->|Depends on| n37
  n24 -->|Amends| n37
  n25 -->|Serves| n5
  n25 -->|Applied by| n32
  n25 -->|Applied by| n26
  n25 -->|Applied by| n27
  n28 -->|Implements| n26
  n28 -->|Depends on| n35
  n28 -->|Depends on| n29
  n28 -->|Depends on| n33
  n28 -->|Depends on| n34
  n28 -->|Depends on| n30
  n29 -->|Serves| n5
  n32 -->|Depends on| n26
  n32 -->|Depends on| n27
  n32 -->|Depends on| n35
  n32 -->|Depends on| n29
  n33 -->|Serves| n5
  n34 -->|Serves| n5
  n35 -->|Serves| n5
  n36 -->|Amends| n37
  n38 -->|Serves| n5
  n39 -->|Serves| n5
  n40 -->|Serves| n5
  n41 -->|Serves| n5
  n42 -->|Serves| n5
  n43 -->|Serves| n5
  n44 -->|Verifies| n16
  n44 -->|Verifies| n20
  n44 -->|In| n65
  n44 -->|Decides for itself| n56
  n44 -->|Depends on| n16
  n44 -->|Depends on| n20
  n44 -->|Depends on| n51
  n44 -->|Depends on| n63
  n44 -->|Depends on| n35
  n44 -->|Depends on| n49
  n45 -->|In| n65
  n45 -->|Serves| n5
  n46 -->|Serves| n5
  n46 -->|Applied by| n52
  n46 -->|Applied by| n53
  n46 -->|Applied by| n45
  n46 -->|Applied by| n54
  n47 -->|Serves| n5
  n47 -->|Implements| n27
  n47 -->|Depends on| n62
  n48 -->|Verifies| n16
  n48 -->|Verifies| n7
  n48 -->|In| n65
  n48 -->|Depends on| n16
  n48 -->|Depends on| n51
  n48 -->|Depends on| n62
  n48 -->|Depends on| n63
  n48 -->|Depends on| n35
  n48 -->|Depends on| n49
  n49 -->|Written in| n93
  n50 -->|Serves| n5
  n50 -->|Implements| n26
  n50 -->|Implements| n51
  n50 -->|Depends on| n35
  n52 -->|Chooses| n50
  n52 -->|Chooses| n47
  n52 -->|Chooses| n17
  n52 -->|In| n65
  n52 -->|Serves| n5
  n53 -->|Chooses| n32
  n53 -->|In| n65
  n53 -->|Serves| n5
  n54 -->|Chooses| n66
  n54 -->|In| n65
  n54 -->|Serves| n5
  n55 -->|Verifies| n16
  n55 -->|In| n65
  n55 -->|Depends on| n16
  n55 -->|Depends on| n51
  n55 -->|Depends on| n49
  n57 -->|Chooses| n58
  n57 -->|In| n65
  n57 -->|Serves| n5
  n58 -->|Serves| n5
  n58 -->|Depends on| n63
  n59 -->|Verifies| n12
  n59 -->|Verifies| n9
  n59 -->|Verifies| n58
  n59 -->|In| n65
  n59 -->|Depends on| n12
  n59 -->|Depends on| n62
  n59 -->|Depends on| n63
  n59 -->|Depends on| n10
  n59 -->|Depends on| n11
  n59 -->|Depends on| n49
  n60 -->|Serves| n5
  n60 -->|Applied by| n57
  n61 -->|Verifies| n18
  n61 -->|Verifies| n9
  n61 -->|Verifies| n58
  n61 -->|In| n65
  n61 -->|Depends on| n18
  n61 -->|Depends on| n62
  n61 -->|Depends on| n63
  n61 -->|Depends on| n19
  n61 -->|Depends on| n21
  n61 -->|Depends on| n49
  n64 -->|Verifies| n32
  n64 -->|In| n65
  n64 -->|Depends on| n51
  n64 -->|Depends on| n62
  n64 -->|Depends on| n63
  n64 -->|Depends on| n35
  n64 -->|Depends on| n29
  n64 -->|Depends on| n49
  n66 -->|Serves| n5
  n66 -->|Depends on| n56
  n67 -->|Verifies| n20
  n67 -->|Verifies| n7
  n67 -->|In| n65
  n67 -->|Depends on| n20
  n67 -->|Depends on| n51
  n67 -->|Depends on| n62
  n67 -->|Depends on| n63
  n67 -->|Depends on| n49
  n68 -->|Verifies| n20
  n68 -->|In| n65
  n68 -->|Depends on| n20
  n68 -->|Depends on| n51
  n68 -->|Depends on| n62
  n68 -->|Depends on| n63
  n68 -->|Depends on| n49
  n69 -->|Verifies| n16
  n69 -->|In| n65
  n69 -->|Decides for itself| n62
  n69 -->|Depends on| n16
  n69 -->|Depends on| n51
  n69 -->|Depends on| n49
  n70 -->|Serves| n5
  n70 -->|Applied by| n75
  n71 -->|Ships| n81
  n71 -->|Follows the policy| n82
  n73 -->|Runs elsewhere| n74
  n73 -->|Its writer's settings| n72
  n74 -->|Ships| n81
  n74 -->|Deployed by| n16
  n74 -->|Programs assembled for| n89
  n75 -->|In| n89
  n76 -->|Serves| n5
  n78 -->|Runs elsewhere| n71
  n78 -->|Its writer's settings| n77
  n79 -->|Ships| n78
  n79 -->|Ships| n73
  n80 -->|Serves| n5
  n82 -->|Its obligations| n76
  n82 -->|Its obligations| n80
  n84 -->|Serves| n5
  n85 -->|In| n89
  n86 -->|Serves| n5
  n87 -->|Serves| n5
  n87 -->|Applied by| n88
  n88 -->|In| n65
  n88 -->|Serves| n5
  n90 -->|In| n83
  n91 -->|Chooses| n16
  n91 -->|Chooses| n20
  n91 -->|Chooses| n32
  n91 -->|Chooses| n28
  n91 -->|Chooses| n23
  n91 -->|Chooses| n17
  n91 -->|Takes| n13
  n91 -->|In| n89
  n92 -->|Serves| n5
  n92 -->|Applied by| n85
  n92 -->|Applied by| n90
  n92 -->|Applied by| n91
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n14,n24,n31,n36 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
