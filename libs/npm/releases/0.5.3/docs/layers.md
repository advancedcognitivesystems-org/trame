# Layers

*The graph in force on 25 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["npm · Scenarios"]
    n48["A project published by hand<br/><small>Scenario</small>"]:::held
    n49["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n50["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n51["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n52["The newest version, published once<br/><small>Scenario</small>"]:::held
    n53["The next version, left to the workflow<br/><small>Scenario</small>"]:::held
    n54["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n55["npm in memory<br/><small>Function</small>"]:::unknown
    n56["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n57["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n58["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n59["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n60["A version npm refuses<br/><small>Scenario</small>"]:::held
    n61["The small project<br/><small>Decision</small>"]:::neutral
    n62["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n63["The scenarios' repository<br/><small>Function</small>"]:::held
    n64["The repository, published<br/><small>Scenario</small>"]:::held
    n65["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n66["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n67["Runs that cannot be read<br/><small>Scenario</small>"]:::held
    n68["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n69["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n70["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n71["Test<br/><small>Environment</small>"]:::neutral
    n72["The small project, chosen<br/><small>Function</small>"]:::unknown
    n73["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n74["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n75["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n76["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n77["The next version<br/><small>Shipment</small>"]:::unknown
    n78["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n79["The npm workflow<br/><small>Artefact</small>"]:::held
    n80["On npm<br/><small>Shipment</small>"]:::unknown
    n81["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n82["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n83["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n84["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n85["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n86["What it states, published<br/><small>Obligation</small>"]:::neutral
    n87["The library of npm<br/><small>Artefact</small>"]:::unknown
    n88["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n89["Browser<br/><small>Environment</small>"]:::neutral
    n90["commands<br/><small>Package</small>"]:::neutral
    n91["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n92["documents<br/><small>Package</small>"]:::neutral
    n93["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n94["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n95["Local<br/><small>Environment</small>"]:::neutral
    n96["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n97["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n98["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n99["The language of the library's words<br/><small>Decision</small>"]:::neutral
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
  n11 -->|Written in| n99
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
  n21 -->|Written in| n99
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
  n48 -->|Verifies| n16
  n48 -->|Verifies| n20
  n48 -->|In| n71
  n48 -->|Decides for itself| n61
  n48 -->|Depends on| n16
  n48 -->|Depends on| n20
  n48 -->|Depends on| n56
  n48 -->|Depends on| n69
  n48 -->|Depends on| n36
  n48 -->|Depends on| n54
  n49 -->|In| n71
  n49 -->|Serves| n5
  n50 -->|Serves| n5
  n50 -->|Applied by| n57
  n50 -->|Applied by| n58
  n50 -->|Applied by| n49
  n50 -->|Applied by| n59
  n51 -->|Serves| n5
  n51 -->|Implements| n27
  n51 -->|Depends on| n68
  n52 -->|Verifies| n16
  n52 -->|Verifies| n7
  n52 -->|In| n71
  n52 -->|Depends on| n16
  n52 -->|Depends on| n56
  n52 -->|Depends on| n68
  n52 -->|Depends on| n69
  n52 -->|Depends on| n36
  n52 -->|Depends on| n30
  n52 -->|Depends on| n54
  n53 -->|Verifies| n16
  n53 -->|In| n71
  n53 -->|Depends on| n16
  n53 -->|Depends on| n56
  n53 -->|Depends on| n68
  n53 -->|Depends on| n69
  n53 -->|Depends on| n30
  n53 -->|Depends on| n11
  n53 -->|Depends on| n54
  n54 -->|Written in| n99
  n55 -->|Serves| n5
  n55 -->|Implements| n26
  n55 -->|Implements| n56
  n55 -->|Depends on| n36
  n57 -->|Chooses| n55
  n57 -->|Chooses| n51
  n57 -->|Chooses| n17
  n57 -->|In| n71
  n57 -->|Serves| n5
  n58 -->|Chooses| n33
  n58 -->|In| n71
  n58 -->|Serves| n5
  n59 -->|Chooses| n72
  n59 -->|In| n71
  n59 -->|Serves| n5
  n60 -->|Verifies| n16
  n60 -->|In| n71
  n60 -->|Depends on| n16
  n60 -->|Depends on| n56
  n60 -->|Depends on| n54
  n62 -->|Chooses| n63
  n62 -->|In| n71
  n62 -->|Serves| n5
  n63 -->|Serves| n5
  n63 -->|Depends on| n69
  n64 -->|Verifies| n12
  n64 -->|Verifies| n9
  n64 -->|Verifies| n63
  n64 -->|In| n71
  n64 -->|Depends on| n12
  n64 -->|Depends on| n68
  n64 -->|Depends on| n69
  n64 -->|Depends on| n10
  n64 -->|Depends on| n11
  n64 -->|Depends on| n54
  n65 -->|Serves| n5
  n65 -->|Applied by| n62
  n66 -->|Verifies| n18
  n66 -->|Verifies| n9
  n66 -->|Verifies| n63
  n66 -->|In| n71
  n66 -->|Depends on| n18
  n66 -->|Depends on| n68
  n66 -->|Depends on| n69
  n66 -->|Depends on| n19
  n66 -->|Depends on| n21
  n66 -->|Depends on| n54
  n67 -->|Verifies| n20
  n67 -->|In| n71
  n67 -->|Depends on| n20
  n67 -->|Depends on| n56
  n67 -->|Depends on| n68
  n67 -->|Depends on| n69
  n67 -->|Depends on| n54
  n70 -->|Verifies| n33
  n70 -->|In| n71
  n70 -->|Depends on| n56
  n70 -->|Depends on| n68
  n70 -->|Depends on| n69
  n70 -->|Depends on| n36
  n70 -->|Depends on| n29
  n70 -->|Depends on| n54
  n72 -->|Serves| n5
  n72 -->|Depends on| n61
  n73 -->|Verifies| n20
  n73 -->|Verifies| n7
  n73 -->|In| n71
  n73 -->|Depends on| n20
  n73 -->|Depends on| n56
  n73 -->|Depends on| n68
  n73 -->|Depends on| n69
  n73 -->|Depends on| n54
  n74 -->|Verifies| n20
  n74 -->|In| n71
  n74 -->|Depends on| n20
  n74 -->|Depends on| n56
  n74 -->|Depends on| n68
  n74 -->|Depends on| n69
  n74 -->|Depends on| n54
  n75 -->|Verifies| n16
  n75 -->|In| n71
  n75 -->|Decides for itself| n68
  n75 -->|Depends on| n16
  n75 -->|Depends on| n56
  n75 -->|Depends on| n54
  n76 -->|Serves| n5
  n76 -->|Applied by| n81
  n77 -->|Ships| n87
  n77 -->|Follows the policy| n88
  n79 -->|Runs elsewhere| n80
  n79 -->|Its writer's settings| n78
  n80 -->|Ships| n87
  n80 -->|Deployed by| n16
  n80 -->|Programs assembled for| n95
  n81 -->|In| n95
  n82 -->|Serves| n5
  n84 -->|Runs elsewhere| n77
  n84 -->|Its writer's settings| n83
  n85 -->|Ships| n84
  n85 -->|Ships| n79
  n86 -->|Serves| n5
  n88 -->|Its obligations| n82
  n88 -->|Its obligations| n86
  n90 -->|Serves| n5
  n91 -->|In| n95
  n92 -->|Serves| n5
  n93 -->|Serves| n5
  n93 -->|Applied by| n94
  n94 -->|In| n71
  n94 -->|Serves| n5
  n96 -->|In| n89
  n97 -->|Chooses| n16
  n97 -->|Chooses| n20
  n97 -->|Chooses| n33
  n97 -->|Chooses| n28
  n97 -->|Chooses| n23
  n97 -->|Chooses| n17
  n97 -->|Takes| n13
  n97 -->|In| n95
  n98 -->|Serves| n5
  n98 -->|Applied by| n91
  n98 -->|Applied by| n96
  n98 -->|Applied by| n97
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n14,n24,n32,n37 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
