# Layers

*The graph in force on 29 December 2026, ordered by distance to the goals.*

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
    n9["The line of the onboarding onto npm<br/><small>Standard</small>"]:::neutral
    n10["What the onboarding onto npm says<br/><small>Message catalog</small>"]:::neutral
    n11["The repository, brought onto npm<br/><small>Entry point</small>"]:::held
    n12["The repository's projects on npm<br/><small>Function</small>"]:::held
    n13["The line of the library's commands<br/><small>Standard</small>"]:::neutral
    n14["What the publication says<br/><small>Message catalog</small>"]:::neutral
    n15["Every project of the repository, published on npm<br/><small>Entry point</small>"]:::held
    n16["Published on npm, from a machine<br/><small>Technical choice</small>"]:::neutral
    n17["Taken whole, under Trame's names<br/><small>Repeal</small>"]:::neutral
    n18["Published from a machine, taken whole, under Trame's names<br/><small>Architecture decision</small>"]:::neutral
    n19["Published on npm<br/><small>Entry point</small>"]:::held
    n20["A library's releases<br/><small>Function</small>"]:::unknown
    n21["Every project's workflow, trusted again<br/><small>Entry point</small>"]:::held
    n22["The line of the trust commands<br/><small>Standard</small>"]:::neutral
    n23["A package's workflow, trusted again<br/><small>Entry point</small>"]:::held
    n24["What the trust commands say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph registry["npm · The registry"]
    n25["In the project's modules<br/><small>Architecture decision</small>"]:::neutral
    n26["Trame's names<br/><small>Function</small>"]:::unknown
    n27["Trame under the scope acsai<br/><small>Amendment</small>"]:::neutral
    n28["npm, a source among the others<br/><small>Architecture decision</small>"]:::held
    n29["npm's command line<br/><small>Port</small>"]:::neutral
    n30["The names on npm<br/><small>Port</small>"]:::neutral
    n31["npm on the machine<br/><small>Implementation</small>"]:::neutral
    n32["npm's dev dependencies and Node's package fields<br/><small>Standard</small>"]:::neutral
    n33["npm's placeholder for staged publishing<br/><small>Standard</small>"]:::neutral
    n34["Where npm's versions go, now<br/><small>Decision</small>"]:::neutral
    n35["Installed in the project's modules<br/><small>Repeal</small>"]:::neutral
    n36["Packages from npm<br/><small>Implementation</small>"]:::held
    n37["npm's publishers of trust<br/><small>Standard</small>"]:::neutral
    n38["npm's publishers of trust, taken off<br/><small>Standard</small>"]:::neutral
    n39["npm's command line and manifest<br/><small>Standard</small>"]:::neutral
    n40["Trame's repository in the organization<br/><small>Amendment</small>"]:::neutral
    n41["Trame on npm<br/><small>Decision</small>"]:::neutral
  end
  subgraph releases["npm · Releases"]
    n42["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n43["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n44["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n45["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n46["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n47["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n48["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n49["Version 0.5.1<br/><small>Release</small>"]:::neutral
    n50["Version 0.5.2<br/><small>Release</small>"]:::neutral
    n51["Version 0.5.3<br/><small>Release</small>"]:::neutral
    n52["Version 0.6.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n53["A project published by hand<br/><small>Scenario</small>"]:::held
    n54["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n55["What a dry run says it would do<br/><small>Scenario</small>"]:::held
    n56["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n57["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n58["The newest version, published once<br/><small>Scenario</small>"]:::held
    n59["The next version, left to the workflow<br/><small>Scenario</small>"]:::held
    n60["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n61["npm in memory<br/><small>Function</small>"]:::unknown
    n62["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n63["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n64["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n65["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n66["A version npm refuses<br/><small>Scenario</small>"]:::held
    n67["The small project<br/><small>Decision</small>"]:::neutral
    n68["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n69["The scenarios' repository<br/><small>Function</small>"]:::held
    n70["The repository, brought onto npm<br/><small>Scenario</small>"]:::held
    n71["The repository, published<br/><small>Scenario</small>"]:::held
    n72["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n73["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n74["Runs that cannot be read<br/><small>Scenario</small>"]:::held
    n75["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n76["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n77["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n78["Test<br/><small>Environment</small>"]:::neutral
    n79["The small project, chosen<br/><small>Function</small>"]:::unknown
    n80["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n81["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n82["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n83["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n84["The next version<br/><small>Shipment</small>"]:::unknown
    n85["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n86["The npm workflow<br/><small>Artefact</small>"]:::held
    n87["On npm<br/><small>Shipment</small>"]:::unknown
    n88["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n89["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n90["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n91["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n92["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n93["What it states, published<br/><small>Obligation</small>"]:::neutral
    n94["The library of npm<br/><small>Artefact</small>"]:::unknown
    n95["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n96["Browser<br/><small>Environment</small>"]:::neutral
    n97["commands<br/><small>Package</small>"]:::neutral
    n98["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n99["documents<br/><small>Package</small>"]:::neutral
    n100["github<br/><small>Package</small>"]:::neutral
    n101["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n102["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n103["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n104["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n105["Local<br/><small>Environment</small>"]:::neutral
    n106["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n107["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n108["signatures<br/><small>Package</small>"]:::neutral
    n109["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n110["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Serves| n5
  n9 -->|Serves| n5
  n10 -->|Written in| n110
  n11 -->|Serves| n5
  n11 -->|Part of| n8
  n11 -->|Depends on| n12
  n11 -->|Depends on| n13
  n11 -->|Depends on| n22
  n11 -->|Depends on| n9
  n11 -->|Depends on| n10
  n12 -->|Serves| n5
  n12 -->|Depends on| n30
  n13 -->|Serves| n5
  n14 -->|Written in| n110
  n15 -->|Serves| n5
  n15 -->|Part of| n8
  n15 -->|Depends on| n12
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n16 -->|Chooses| n19
  n16 -->|Chooses| n23
  n16 -->|Chooses| n36
  n16 -->|Chooses| n31
  n16 -->|Chooses| n26
  n16 -->|Chooses| n20
  n16 -->|Serves| n5
  n18 -->|Serves| n5
  n18 -->|Applied by| n16
  n19 -->|Serves| n5
  n19 -->|Part of| n8
  n19 -->|Depends on| n30
  n19 -->|Depends on| n6
  n19 -->|Depends on| n7
  n19 -->|Depends on| n29
  n19 -->|Depends on| n33
  n19 -->|Depends on| n14
  n19 -->|Depends on| n9
  n20 -->|Serves| n5
  n20 -->|Implements| n6
  n20 -->|Depends on| n34
  n21 -->|Serves| n5
  n21 -->|Part of| n8
  n21 -->|Depends on| n12
  n21 -->|Depends on| n22
  n21 -->|Depends on| n24
  n22 -->|Serves| n5
  n23 -->|Serves| n5
  n23 -->|Part of| n8
  n23 -->|Depends on| n30
  n23 -->|Depends on| n6
  n23 -->|Depends on| n7
  n23 -->|Depends on| n29
  n23 -->|Depends on| n24
  n23 -->|Depends on| n9
  n24 -->|Written in| n110
  n25 -->|Serves| n5
  n25 -->|Applied by| n34
  n25 -->|Applied by| n31
  n25 -->|Applied by| n35
  n26 -->|Serves| n5
  n26 -->|Implements| n30
  n26 -->|Depends on| n41
  n27 -->|Amends| n41
  n28 -->|Serves| n5
  n28 -->|Applied by| n36
  n28 -->|Applied by| n29
  n28 -->|Applied by| n30
  n31 -->|Implements| n29
  n31 -->|Depends on| n39
  n31 -->|Depends on| n32
  n31 -->|Depends on| n37
  n31 -->|Depends on| n38
  n31 -->|Depends on| n33
  n31 -->|Depends on| n34
  n32 -->|Serves| n5
  n33 -->|Serves| n5
  n36 -->|Depends on| n29
  n36 -->|Depends on| n30
  n36 -->|Depends on| n39
  n36 -->|Depends on| n32
  n36 -->|Depends on| n33
  n37 -->|Serves| n5
  n38 -->|Serves| n5
  n39 -->|Serves| n5
  n40 -->|Amends| n41
  n42 -->|Serves| n5
  n43 -->|Serves| n5
  n44 -->|Serves| n5
  n45 -->|Serves| n5
  n46 -->|Serves| n5
  n47 -->|Serves| n5
  n48 -->|Serves| n5
  n49 -->|Serves| n5
  n50 -->|Serves| n5
  n51 -->|Serves| n5
  n52 -->|Serves| n5
  n53 -->|Verifies| n19
  n53 -->|Verifies| n23
  n53 -->|In| n78
  n53 -->|Decides for itself| n67
  n53 -->|Depends on| n19
  n53 -->|Depends on| n23
  n53 -->|Depends on| n62
  n53 -->|Depends on| n76
  n53 -->|Depends on| n39
  n53 -->|Depends on| n60
  n54 -->|In| n78
  n54 -->|Serves| n5
  n55 -->|Verifies| n19
  n55 -->|Verifies| n23
  n55 -->|In| n78
  n55 -->|Depends on| n19
  n55 -->|Depends on| n23
  n55 -->|Depends on| n62
  n55 -->|Depends on| n75
  n55 -->|Depends on| n76
  n55 -->|Depends on| n33
  n55 -->|Depends on| n14
  n55 -->|Depends on| n24
  n55 -->|Depends on| n9
  n55 -->|Depends on| n60
  n56 -->|Serves| n5
  n56 -->|Applied by| n63
  n56 -->|Applied by| n64
  n56 -->|Applied by| n54
  n56 -->|Applied by| n65
  n57 -->|Serves| n5
  n57 -->|Implements| n30
  n57 -->|Depends on| n75
  n58 -->|Verifies| n19
  n58 -->|Verifies| n7
  n58 -->|In| n78
  n58 -->|Depends on| n19
  n58 -->|Depends on| n62
  n58 -->|Depends on| n75
  n58 -->|Depends on| n76
  n58 -->|Depends on| n39
  n58 -->|Depends on| n33
  n58 -->|Depends on| n60
  n59 -->|Verifies| n19
  n59 -->|In| n78
  n59 -->|Depends on| n19
  n59 -->|Depends on| n62
  n59 -->|Depends on| n75
  n59 -->|Depends on| n76
  n59 -->|Depends on| n33
  n59 -->|Depends on| n14
  n59 -->|Depends on| n60
  n60 -->|Written in| n110
  n61 -->|Serves| n5
  n61 -->|Implements| n29
  n61 -->|Implements| n62
  n61 -->|Depends on| n39
  n63 -->|Chooses| n61
  n63 -->|Chooses| n57
  n63 -->|Chooses| n20
  n63 -->|In| n78
  n63 -->|Serves| n5
  n64 -->|Chooses| n36
  n64 -->|In| n78
  n64 -->|Serves| n5
  n65 -->|Chooses| n79
  n65 -->|In| n78
  n65 -->|Serves| n5
  n66 -->|Verifies| n19
  n66 -->|In| n78
  n66 -->|Depends on| n19
  n66 -->|Depends on| n62
  n66 -->|Depends on| n60
  n68 -->|Chooses| n69
  n68 -->|In| n78
  n68 -->|Serves| n5
  n69 -->|Serves| n5
  n69 -->|Depends on| n76
  n70 -->|Verifies| n11
  n70 -->|Verifies| n12
  n70 -->|Verifies| n69
  n70 -->|In| n78
  n70 -->|Depends on| n11
  n70 -->|Depends on| n75
  n70 -->|Depends on| n76
  n70 -->|Depends on| n13
  n70 -->|Depends on| n22
  n70 -->|Depends on| n9
  n70 -->|Depends on| n10
  n70 -->|Depends on| n60
  n71 -->|Verifies| n15
  n71 -->|Verifies| n12
  n71 -->|Verifies| n69
  n71 -->|In| n78
  n71 -->|Depends on| n15
  n71 -->|Depends on| n75
  n71 -->|Depends on| n76
  n71 -->|Depends on| n13
  n71 -->|Depends on| n14
  n71 -->|Depends on| n60
  n72 -->|Serves| n5
  n72 -->|Applied by| n68
  n73 -->|Verifies| n21
  n73 -->|Verifies| n12
  n73 -->|Verifies| n69
  n73 -->|In| n78
  n73 -->|Depends on| n21
  n73 -->|Depends on| n75
  n73 -->|Depends on| n76
  n73 -->|Depends on| n22
  n73 -->|Depends on| n24
  n73 -->|Depends on| n60
  n74 -->|Verifies| n23
  n74 -->|In| n78
  n74 -->|Depends on| n23
  n74 -->|Depends on| n62
  n74 -->|Depends on| n75
  n74 -->|Depends on| n76
  n74 -->|Depends on| n60
  n77 -->|Verifies| n36
  n77 -->|In| n78
  n77 -->|Depends on| n62
  n77 -->|Depends on| n75
  n77 -->|Depends on| n76
  n77 -->|Depends on| n39
  n77 -->|Depends on| n32
  n77 -->|Depends on| n60
  n79 -->|Serves| n5
  n79 -->|Depends on| n67
  n80 -->|Verifies| n23
  n80 -->|Verifies| n7
  n80 -->|In| n78
  n80 -->|Depends on| n23
  n80 -->|Depends on| n62
  n80 -->|Depends on| n75
  n80 -->|Depends on| n76
  n80 -->|Depends on| n60
  n81 -->|Verifies| n23
  n81 -->|In| n78
  n81 -->|Depends on| n23
  n81 -->|Depends on| n62
  n81 -->|Depends on| n75
  n81 -->|Depends on| n76
  n81 -->|Depends on| n60
  n82 -->|Verifies| n19
  n82 -->|In| n78
  n82 -->|Decides for itself| n75
  n82 -->|Depends on| n19
  n82 -->|Depends on| n62
  n82 -->|Depends on| n60
  n83 -->|Serves| n5
  n83 -->|Applied by| n88
  n84 -->|Ships| n94
  n84 -->|Follows the policy| n95
  n86 -->|Runs elsewhere| n87
  n86 -->|Its writer's settings| n85
  n87 -->|Ships| n94
  n87 -->|Deployed by| n19
  n87 -->|Programs assembled for| n105
  n88 -->|In| n105
  n89 -->|Serves| n5
  n91 -->|Runs elsewhere| n84
  n91 -->|Its writer's settings| n90
  n92 -->|Ships| n91
  n92 -->|Ships| n86
  n93 -->|Serves| n5
  n95 -->|Its obligations| n89
  n95 -->|Its obligations| n93
  n97 -->|Serves| n5
  n98 -->|In| n105
  n99 -->|Serves| n5
  n100 -->|Serves| n5
  n101 -->|In| n105
  n102 -->|Serves| n5
  n102 -->|Applied by| n101
  n103 -->|Serves| n5
  n103 -->|Applied by| n104
  n104 -->|In| n78
  n104 -->|Serves| n5
  n106 -->|In| n96
  n107 -->|Chooses| n19
  n107 -->|Chooses| n23
  n107 -->|Chooses| n36
  n107 -->|Chooses| n31
  n107 -->|Chooses| n26
  n107 -->|Chooses| n20
  n107 -->|Takes| n16
  n107 -->|In| n105
  n108 -->|Serves| n5
  n109 -->|Serves| n5
  n109 -->|Applied by| n98
  n109 -->|Applied by| n106
  n109 -->|Applied by| n107
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n17,n27,n35,n40 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
