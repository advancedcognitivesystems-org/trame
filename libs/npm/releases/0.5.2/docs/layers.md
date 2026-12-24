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
    n46["Version 0.5.1<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n47["A project published by hand<br/><small>Scenario</small>"]:::held
    n48["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n49["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n50["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n51["The newest version, published once<br/><small>Scenario</small>"]:::held
    n52["The next version, left to the workflow<br/><small>Scenario</small>"]:::held
    n53["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n54["npm in memory<br/><small>Function</small>"]:::unknown
    n55["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n56["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n57["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n58["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n59["A version npm refuses<br/><small>Scenario</small>"]:::held
    n60["The small project<br/><small>Decision</small>"]:::neutral
    n61["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n62["The scenarios' repository<br/><small>Function</small>"]:::held
    n63["The repository, published<br/><small>Scenario</small>"]:::held
    n64["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n65["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n66["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n67["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n68["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n69["Test<br/><small>Environment</small>"]:::neutral
    n70["The small project, chosen<br/><small>Function</small>"]:::unknown
    n71["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n72["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n73["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n74["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n75["The next version<br/><small>Shipment</small>"]:::unknown
    n76["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n77["The npm workflow<br/><small>Artefact</small>"]:::held
    n78["On npm<br/><small>Shipment</small>"]:::unknown
    n79["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n80["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n81["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n82["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n83["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n84["What it states, published<br/><small>Obligation</small>"]:::neutral
    n85["The library of npm<br/><small>Artefact</small>"]:::unknown
    n86["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n87["Browser<br/><small>Environment</small>"]:::neutral
    n88["commands<br/><small>Package</small>"]:::neutral
    n89["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n90["documents<br/><small>Package</small>"]:::neutral
    n91["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n92["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n93["Local<br/><small>Environment</small>"]:::neutral
    n94["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n95["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n96["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n97["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n11 -->|Written in| n97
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
  n21 -->|Written in| n97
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
  n46 -->|Serves| n5
  n47 -->|Verifies| n16
  n47 -->|Verifies| n20
  n47 -->|In| n69
  n47 -->|Decides for itself| n60
  n47 -->|Depends on| n16
  n47 -->|Depends on| n20
  n47 -->|Depends on| n55
  n47 -->|Depends on| n67
  n47 -->|Depends on| n36
  n47 -->|Depends on| n53
  n48 -->|In| n69
  n48 -->|Serves| n5
  n49 -->|Serves| n5
  n49 -->|Applied by| n56
  n49 -->|Applied by| n57
  n49 -->|Applied by| n48
  n49 -->|Applied by| n58
  n50 -->|Serves| n5
  n50 -->|Implements| n27
  n50 -->|Depends on| n66
  n51 -->|Verifies| n16
  n51 -->|Verifies| n7
  n51 -->|In| n69
  n51 -->|Depends on| n16
  n51 -->|Depends on| n55
  n51 -->|Depends on| n66
  n51 -->|Depends on| n67
  n51 -->|Depends on| n36
  n51 -->|Depends on| n30
  n51 -->|Depends on| n53
  n52 -->|Verifies| n16
  n52 -->|In| n69
  n52 -->|Depends on| n16
  n52 -->|Depends on| n55
  n52 -->|Depends on| n66
  n52 -->|Depends on| n67
  n52 -->|Depends on| n30
  n52 -->|Depends on| n11
  n52 -->|Depends on| n53
  n53 -->|Written in| n97
  n54 -->|Serves| n5
  n54 -->|Implements| n26
  n54 -->|Implements| n55
  n54 -->|Depends on| n36
  n56 -->|Chooses| n54
  n56 -->|Chooses| n50
  n56 -->|Chooses| n17
  n56 -->|In| n69
  n56 -->|Serves| n5
  n57 -->|Chooses| n33
  n57 -->|In| n69
  n57 -->|Serves| n5
  n58 -->|Chooses| n70
  n58 -->|In| n69
  n58 -->|Serves| n5
  n59 -->|Verifies| n16
  n59 -->|In| n69
  n59 -->|Depends on| n16
  n59 -->|Depends on| n55
  n59 -->|Depends on| n53
  n61 -->|Chooses| n62
  n61 -->|In| n69
  n61 -->|Serves| n5
  n62 -->|Serves| n5
  n62 -->|Depends on| n67
  n63 -->|Verifies| n12
  n63 -->|Verifies| n9
  n63 -->|Verifies| n62
  n63 -->|In| n69
  n63 -->|Depends on| n12
  n63 -->|Depends on| n66
  n63 -->|Depends on| n67
  n63 -->|Depends on| n10
  n63 -->|Depends on| n11
  n63 -->|Depends on| n53
  n64 -->|Serves| n5
  n64 -->|Applied by| n61
  n65 -->|Verifies| n18
  n65 -->|Verifies| n9
  n65 -->|Verifies| n62
  n65 -->|In| n69
  n65 -->|Depends on| n18
  n65 -->|Depends on| n66
  n65 -->|Depends on| n67
  n65 -->|Depends on| n19
  n65 -->|Depends on| n21
  n65 -->|Depends on| n53
  n68 -->|Verifies| n33
  n68 -->|In| n69
  n68 -->|Depends on| n55
  n68 -->|Depends on| n66
  n68 -->|Depends on| n67
  n68 -->|Depends on| n36
  n68 -->|Depends on| n29
  n68 -->|Depends on| n53
  n70 -->|Serves| n5
  n70 -->|Depends on| n60
  n71 -->|Verifies| n20
  n71 -->|Verifies| n7
  n71 -->|In| n69
  n71 -->|Depends on| n20
  n71 -->|Depends on| n55
  n71 -->|Depends on| n66
  n71 -->|Depends on| n67
  n71 -->|Depends on| n53
  n72 -->|Verifies| n20
  n72 -->|In| n69
  n72 -->|Depends on| n20
  n72 -->|Depends on| n55
  n72 -->|Depends on| n66
  n72 -->|Depends on| n67
  n72 -->|Depends on| n53
  n73 -->|Verifies| n16
  n73 -->|In| n69
  n73 -->|Decides for itself| n66
  n73 -->|Depends on| n16
  n73 -->|Depends on| n55
  n73 -->|Depends on| n53
  n74 -->|Serves| n5
  n74 -->|Applied by| n79
  n75 -->|Ships| n85
  n75 -->|Follows the policy| n86
  n77 -->|Runs elsewhere| n78
  n77 -->|Its writer's settings| n76
  n78 -->|Ships| n85
  n78 -->|Deployed by| n16
  n78 -->|Programs assembled for| n93
  n79 -->|In| n93
  n80 -->|Serves| n5
  n82 -->|Runs elsewhere| n75
  n82 -->|Its writer's settings| n81
  n83 -->|Ships| n82
  n83 -->|Ships| n77
  n84 -->|Serves| n5
  n86 -->|Its obligations| n80
  n86 -->|Its obligations| n84
  n88 -->|Serves| n5
  n89 -->|In| n93
  n90 -->|Serves| n5
  n91 -->|Serves| n5
  n91 -->|Applied by| n92
  n92 -->|In| n69
  n92 -->|Serves| n5
  n94 -->|In| n87
  n95 -->|Chooses| n16
  n95 -->|Chooses| n20
  n95 -->|Chooses| n33
  n95 -->|Chooses| n28
  n95 -->|Chooses| n23
  n95 -->|Chooses| n17
  n95 -->|Takes| n13
  n95 -->|In| n93
  n96 -->|Serves| n5
  n96 -->|Applied by| n89
  n96 -->|Applied by| n94
  n96 -->|Applied by| n95
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n14,n24,n32,n37 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
