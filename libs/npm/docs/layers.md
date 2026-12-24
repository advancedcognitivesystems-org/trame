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
    n44["Version 0.5.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n45["A project published by hand<br/><small>Scenario</small>"]:::held
    n46["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n47["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n48["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n49["The newest version, published once<br/><small>Scenario</small>"]:::held
    n50["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n51["npm in memory<br/><small>Function</small>"]:::unknown
    n52["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n53["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n54["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n55["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n56["A version npm refuses<br/><small>Scenario</small>"]:::held
    n57["The small project<br/><small>Decision</small>"]:::neutral
    n58["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n59["The scenarios' repository<br/><small>Function</small>"]:::held
    n60["The repository, published<br/><small>Scenario</small>"]:::held
    n61["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n62["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n63["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n64["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n65["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n66["Test<br/><small>Environment</small>"]:::neutral
    n67["The small project, chosen<br/><small>Function</small>"]:::unknown
    n68["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n69["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n70["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n71["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n72["The next version<br/><small>Shipment</small>"]:::held
    n73["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n74["The npm workflow<br/><small>Artefact</small>"]:::held
    n75["On npm<br/><small>Shipment</small>"]:::held
    n76["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n77["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n78["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n79["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n80["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n81["What it states, published<br/><small>Obligation</small>"]:::neutral
    n82["The library of npm<br/><small>Artefact</small>"]:::held
    n83["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n84["Browser<br/><small>Environment</small>"]:::neutral
    n85["commands<br/><small>Package</small>"]:::neutral
    n86["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n87["documents<br/><small>Package</small>"]:::neutral
    n88["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n89["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n90["Local<br/><small>Environment</small>"]:::neutral
    n91["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n92["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n93["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n94["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n11 -->|Written in| n94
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
  n21 -->|Written in| n94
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
  n44 -->|Serves| n5
  n45 -->|Verifies| n16
  n45 -->|Verifies| n20
  n45 -->|In| n66
  n45 -->|Decides for itself| n57
  n45 -->|Depends on| n16
  n45 -->|Depends on| n20
  n45 -->|Depends on| n52
  n45 -->|Depends on| n64
  n45 -->|Depends on| n35
  n45 -->|Depends on| n50
  n46 -->|In| n66
  n46 -->|Serves| n5
  n47 -->|Serves| n5
  n47 -->|Applied by| n53
  n47 -->|Applied by| n54
  n47 -->|Applied by| n46
  n47 -->|Applied by| n55
  n48 -->|Serves| n5
  n48 -->|Implements| n27
  n48 -->|Depends on| n63
  n49 -->|Verifies| n16
  n49 -->|Verifies| n7
  n49 -->|In| n66
  n49 -->|Depends on| n16
  n49 -->|Depends on| n52
  n49 -->|Depends on| n63
  n49 -->|Depends on| n64
  n49 -->|Depends on| n35
  n49 -->|Depends on| n50
  n50 -->|Written in| n94
  n51 -->|Serves| n5
  n51 -->|Implements| n26
  n51 -->|Implements| n52
  n51 -->|Depends on| n35
  n53 -->|Chooses| n51
  n53 -->|Chooses| n48
  n53 -->|Chooses| n17
  n53 -->|In| n66
  n53 -->|Serves| n5
  n54 -->|Chooses| n32
  n54 -->|In| n66
  n54 -->|Serves| n5
  n55 -->|Chooses| n67
  n55 -->|In| n66
  n55 -->|Serves| n5
  n56 -->|Verifies| n16
  n56 -->|In| n66
  n56 -->|Depends on| n16
  n56 -->|Depends on| n52
  n56 -->|Depends on| n50
  n58 -->|Chooses| n59
  n58 -->|In| n66
  n58 -->|Serves| n5
  n59 -->|Serves| n5
  n59 -->|Depends on| n64
  n60 -->|Verifies| n12
  n60 -->|Verifies| n9
  n60 -->|Verifies| n59
  n60 -->|In| n66
  n60 -->|Depends on| n12
  n60 -->|Depends on| n63
  n60 -->|Depends on| n64
  n60 -->|Depends on| n10
  n60 -->|Depends on| n11
  n60 -->|Depends on| n50
  n61 -->|Serves| n5
  n61 -->|Applied by| n58
  n62 -->|Verifies| n18
  n62 -->|Verifies| n9
  n62 -->|Verifies| n59
  n62 -->|In| n66
  n62 -->|Depends on| n18
  n62 -->|Depends on| n63
  n62 -->|Depends on| n64
  n62 -->|Depends on| n19
  n62 -->|Depends on| n21
  n62 -->|Depends on| n50
  n65 -->|Verifies| n32
  n65 -->|In| n66
  n65 -->|Depends on| n52
  n65 -->|Depends on| n63
  n65 -->|Depends on| n64
  n65 -->|Depends on| n35
  n65 -->|Depends on| n29
  n65 -->|Depends on| n50
  n67 -->|Serves| n5
  n67 -->|Depends on| n57
  n68 -->|Verifies| n20
  n68 -->|Verifies| n7
  n68 -->|In| n66
  n68 -->|Depends on| n20
  n68 -->|Depends on| n52
  n68 -->|Depends on| n63
  n68 -->|Depends on| n64
  n68 -->|Depends on| n50
  n69 -->|Verifies| n20
  n69 -->|In| n66
  n69 -->|Depends on| n20
  n69 -->|Depends on| n52
  n69 -->|Depends on| n63
  n69 -->|Depends on| n64
  n69 -->|Depends on| n50
  n70 -->|Verifies| n16
  n70 -->|In| n66
  n70 -->|Decides for itself| n63
  n70 -->|Depends on| n16
  n70 -->|Depends on| n52
  n70 -->|Depends on| n50
  n71 -->|Serves| n5
  n71 -->|Applied by| n76
  n72 -->|Ships| n82
  n72 -->|Follows the policy| n83
  n74 -->|Runs elsewhere| n75
  n74 -->|Its writer's settings| n73
  n75 -->|Ships| n82
  n75 -->|Deployed by| n16
  n75 -->|Programs assembled for| n90
  n76 -->|In| n90
  n77 -->|Serves| n5
  n79 -->|Runs elsewhere| n72
  n79 -->|Its writer's settings| n78
  n80 -->|Ships| n79
  n80 -->|Ships| n74
  n81 -->|Serves| n5
  n83 -->|Its obligations| n77
  n83 -->|Its obligations| n81
  n85 -->|Serves| n5
  n86 -->|In| n90
  n87 -->|Serves| n5
  n88 -->|Serves| n5
  n88 -->|Applied by| n89
  n89 -->|In| n66
  n89 -->|Serves| n5
  n91 -->|In| n84
  n92 -->|Chooses| n16
  n92 -->|Chooses| n20
  n92 -->|Chooses| n32
  n92 -->|Chooses| n28
  n92 -->|Chooses| n23
  n92 -->|Chooses| n17
  n92 -->|Takes| n13
  n92 -->|In| n90
  n93 -->|Serves| n5
  n93 -->|Applied by| n86
  n93 -->|Applied by| n91
  n93 -->|Applied by| n92
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n14,n24,n31,n36 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
