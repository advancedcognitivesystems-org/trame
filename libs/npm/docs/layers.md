# Layers

*The graph in force on 26 December 2026, ordered by distance to the goals.*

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
    n47["Version 0.5.2<br/><small>Release</small>"]:::neutral
    n48["Version 0.5.3<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n49["A project published by hand<br/><small>Scenario</small>"]:::held
    n50["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n51["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n52["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n53["The newest version, published once<br/><small>Scenario</small>"]:::held
    n54["The next version, left to the workflow<br/><small>Scenario</small>"]:::held
    n55["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n56["npm in memory<br/><small>Function</small>"]:::unknown
    n57["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n58["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n59["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n60["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n61["A version npm refuses<br/><small>Scenario</small>"]:::held
    n62["The small project<br/><small>Decision</small>"]:::neutral
    n63["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n64["The scenarios' repository<br/><small>Function</small>"]:::held
    n65["The repository, published<br/><small>Scenario</small>"]:::held
    n66["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n67["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n68["Runs that cannot be read<br/><small>Scenario</small>"]:::held
    n69["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n70["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n71["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n72["Test<br/><small>Environment</small>"]:::neutral
    n73["The small project, chosen<br/><small>Function</small>"]:::unknown
    n74["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n75["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n76["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n77["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n78["The next version<br/><small>Shipment</small>"]:::unknown
    n79["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n80["The npm workflow<br/><small>Artefact</small>"]:::held
    n81["On npm<br/><small>Shipment</small>"]:::unknown
    n82["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n83["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n84["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n85["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n86["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n87["What it states, published<br/><small>Obligation</small>"]:::neutral
    n88["The library of npm<br/><small>Artefact</small>"]:::unknown
    n89["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n90["Browser<br/><small>Environment</small>"]:::neutral
    n91["commands<br/><small>Package</small>"]:::neutral
    n92["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n93["documents<br/><small>Package</small>"]:::neutral
    n94["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n95["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n96["Local<br/><small>Environment</small>"]:::neutral
    n97["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n98["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n99["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n100["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n11 -->|Written in| n100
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
  n21 -->|Written in| n100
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
  n47 -->|Serves| n5
  n48 -->|Serves| n5
  n49 -->|Verifies| n16
  n49 -->|Verifies| n20
  n49 -->|In| n72
  n49 -->|Decides for itself| n62
  n49 -->|Depends on| n16
  n49 -->|Depends on| n20
  n49 -->|Depends on| n57
  n49 -->|Depends on| n70
  n49 -->|Depends on| n36
  n49 -->|Depends on| n55
  n50 -->|In| n72
  n50 -->|Serves| n5
  n51 -->|Serves| n5
  n51 -->|Applied by| n58
  n51 -->|Applied by| n59
  n51 -->|Applied by| n50
  n51 -->|Applied by| n60
  n52 -->|Serves| n5
  n52 -->|Implements| n27
  n52 -->|Depends on| n69
  n53 -->|Verifies| n16
  n53 -->|Verifies| n7
  n53 -->|In| n72
  n53 -->|Depends on| n16
  n53 -->|Depends on| n57
  n53 -->|Depends on| n69
  n53 -->|Depends on| n70
  n53 -->|Depends on| n36
  n53 -->|Depends on| n30
  n53 -->|Depends on| n55
  n54 -->|Verifies| n16
  n54 -->|In| n72
  n54 -->|Depends on| n16
  n54 -->|Depends on| n57
  n54 -->|Depends on| n69
  n54 -->|Depends on| n70
  n54 -->|Depends on| n30
  n54 -->|Depends on| n11
  n54 -->|Depends on| n55
  n55 -->|Written in| n100
  n56 -->|Serves| n5
  n56 -->|Implements| n26
  n56 -->|Implements| n57
  n56 -->|Depends on| n36
  n58 -->|Chooses| n56
  n58 -->|Chooses| n52
  n58 -->|Chooses| n17
  n58 -->|In| n72
  n58 -->|Serves| n5
  n59 -->|Chooses| n33
  n59 -->|In| n72
  n59 -->|Serves| n5
  n60 -->|Chooses| n73
  n60 -->|In| n72
  n60 -->|Serves| n5
  n61 -->|Verifies| n16
  n61 -->|In| n72
  n61 -->|Depends on| n16
  n61 -->|Depends on| n57
  n61 -->|Depends on| n55
  n63 -->|Chooses| n64
  n63 -->|In| n72
  n63 -->|Serves| n5
  n64 -->|Serves| n5
  n64 -->|Depends on| n70
  n65 -->|Verifies| n12
  n65 -->|Verifies| n9
  n65 -->|Verifies| n64
  n65 -->|In| n72
  n65 -->|Depends on| n12
  n65 -->|Depends on| n69
  n65 -->|Depends on| n70
  n65 -->|Depends on| n10
  n65 -->|Depends on| n11
  n65 -->|Depends on| n55
  n66 -->|Serves| n5
  n66 -->|Applied by| n63
  n67 -->|Verifies| n18
  n67 -->|Verifies| n9
  n67 -->|Verifies| n64
  n67 -->|In| n72
  n67 -->|Depends on| n18
  n67 -->|Depends on| n69
  n67 -->|Depends on| n70
  n67 -->|Depends on| n19
  n67 -->|Depends on| n21
  n67 -->|Depends on| n55
  n68 -->|Verifies| n20
  n68 -->|In| n72
  n68 -->|Depends on| n20
  n68 -->|Depends on| n57
  n68 -->|Depends on| n69
  n68 -->|Depends on| n70
  n68 -->|Depends on| n55
  n71 -->|Verifies| n33
  n71 -->|In| n72
  n71 -->|Depends on| n57
  n71 -->|Depends on| n69
  n71 -->|Depends on| n70
  n71 -->|Depends on| n36
  n71 -->|Depends on| n29
  n71 -->|Depends on| n55
  n73 -->|Serves| n5
  n73 -->|Depends on| n62
  n74 -->|Verifies| n20
  n74 -->|Verifies| n7
  n74 -->|In| n72
  n74 -->|Depends on| n20
  n74 -->|Depends on| n57
  n74 -->|Depends on| n69
  n74 -->|Depends on| n70
  n74 -->|Depends on| n55
  n75 -->|Verifies| n20
  n75 -->|In| n72
  n75 -->|Depends on| n20
  n75 -->|Depends on| n57
  n75 -->|Depends on| n69
  n75 -->|Depends on| n70
  n75 -->|Depends on| n55
  n76 -->|Verifies| n16
  n76 -->|In| n72
  n76 -->|Decides for itself| n69
  n76 -->|Depends on| n16
  n76 -->|Depends on| n57
  n76 -->|Depends on| n55
  n77 -->|Serves| n5
  n77 -->|Applied by| n82
  n78 -->|Ships| n88
  n78 -->|Follows the policy| n89
  n80 -->|Runs elsewhere| n81
  n80 -->|Its writer's settings| n79
  n81 -->|Ships| n88
  n81 -->|Deployed by| n16
  n81 -->|Programs assembled for| n96
  n82 -->|In| n96
  n83 -->|Serves| n5
  n85 -->|Runs elsewhere| n78
  n85 -->|Its writer's settings| n84
  n86 -->|Ships| n85
  n86 -->|Ships| n80
  n87 -->|Serves| n5
  n89 -->|Its obligations| n83
  n89 -->|Its obligations| n87
  n91 -->|Serves| n5
  n92 -->|In| n96
  n93 -->|Serves| n5
  n94 -->|Serves| n5
  n94 -->|Applied by| n95
  n95 -->|In| n72
  n95 -->|Serves| n5
  n97 -->|In| n90
  n98 -->|Chooses| n16
  n98 -->|Chooses| n20
  n98 -->|Chooses| n33
  n98 -->|Chooses| n28
  n98 -->|Chooses| n23
  n98 -->|Chooses| n17
  n98 -->|Takes| n13
  n98 -->|In| n96
  n99 -->|Serves| n5
  n99 -->|Applied by| n92
  n99 -->|Applied by| n97
  n99 -->|Applied by| n98
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n14,n24,n32,n37 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
