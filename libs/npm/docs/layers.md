# Layers

*The graph in force on 30 December 2026, ordered by distance to the goals.*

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
    n53["Version 0.7.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["npm · Scenarios"]
    n54["A project published by hand<br/><small>Scenario</small>"]:::held
    n55["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n56["What a dry run says it would do<br/><small>Scenario</small>"]:::held
    n57["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n58["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n59["The newest version, published once<br/><small>Scenario</small>"]:::held
    n60["The next version, left to the workflow<br/><small>Scenario</small>"]:::held
    n61["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n62["npm in memory<br/><small>Function</small>"]:::unknown
    n63["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n64["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n65["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n66["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n67["A version npm refuses<br/><small>Scenario</small>"]:::held
    n68["The small project<br/><small>Decision</small>"]:::neutral
    n69["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n70["The scenarios' repository<br/><small>Function</small>"]:::held
    n71["The repository, brought onto npm<br/><small>Scenario</small>"]:::held
    n72["The repository, published<br/><small>Scenario</small>"]:::held
    n73["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n74["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n75["Runs that cannot be read<br/><small>Scenario</small>"]:::held
    n76["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n77["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n78["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n79["Test<br/><small>Environment</small>"]:::neutral
    n80["The small project, chosen<br/><small>Function</small>"]:::unknown
    n81["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n82["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n83["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n84["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n85["The next version<br/><small>Shipment</small>"]:::unknown
    n86["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n87["The npm workflow<br/><small>Artefact</small>"]:::held
    n88["On npm<br/><small>Shipment</small>"]:::unknown
    n89["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n90["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n91["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n92["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n93["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n94["What it states, published<br/><small>Obligation</small>"]:::neutral
    n95["The library of npm<br/><small>Artefact</small>"]:::unknown
    n96["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n97["Browser<br/><small>Environment</small>"]:::neutral
    n98["commands<br/><small>Package</small>"]:::neutral
    n99["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n100["documents<br/><small>Package</small>"]:::neutral
    n101["github<br/><small>Package</small>"]:::neutral
    n102["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n103["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n104["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n105["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n106["Local<br/><small>Environment</small>"]:::neutral
    n107["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n108["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n109["signatures<br/><small>Package</small>"]:::neutral
    n110["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n111["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Serves| n5
  n9 -->|Serves| n5
  n10 -->|Written in| n111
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
  n14 -->|Written in| n111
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
  n24 -->|Written in| n111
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
  n53 -->|Serves| n5
  n54 -->|Verifies| n19
  n54 -->|Verifies| n23
  n54 -->|In| n79
  n54 -->|Decides for itself| n68
  n54 -->|Depends on| n19
  n54 -->|Depends on| n23
  n54 -->|Depends on| n63
  n54 -->|Depends on| n77
  n54 -->|Depends on| n39
  n54 -->|Depends on| n61
  n55 -->|In| n79
  n55 -->|Serves| n5
  n56 -->|Verifies| n19
  n56 -->|Verifies| n23
  n56 -->|In| n79
  n56 -->|Depends on| n19
  n56 -->|Depends on| n23
  n56 -->|Depends on| n63
  n56 -->|Depends on| n76
  n56 -->|Depends on| n77
  n56 -->|Depends on| n33
  n56 -->|Depends on| n14
  n56 -->|Depends on| n24
  n56 -->|Depends on| n9
  n56 -->|Depends on| n61
  n57 -->|Serves| n5
  n57 -->|Applied by| n64
  n57 -->|Applied by| n65
  n57 -->|Applied by| n55
  n57 -->|Applied by| n66
  n58 -->|Serves| n5
  n58 -->|Implements| n30
  n58 -->|Depends on| n76
  n59 -->|Verifies| n19
  n59 -->|Verifies| n7
  n59 -->|In| n79
  n59 -->|Depends on| n19
  n59 -->|Depends on| n63
  n59 -->|Depends on| n76
  n59 -->|Depends on| n77
  n59 -->|Depends on| n39
  n59 -->|Depends on| n33
  n59 -->|Depends on| n61
  n60 -->|Verifies| n19
  n60 -->|In| n79
  n60 -->|Depends on| n19
  n60 -->|Depends on| n63
  n60 -->|Depends on| n76
  n60 -->|Depends on| n77
  n60 -->|Depends on| n33
  n60 -->|Depends on| n14
  n60 -->|Depends on| n61
  n61 -->|Written in| n111
  n62 -->|Serves| n5
  n62 -->|Implements| n29
  n62 -->|Implements| n63
  n62 -->|Depends on| n39
  n64 -->|Chooses| n62
  n64 -->|Chooses| n58
  n64 -->|Chooses| n20
  n64 -->|In| n79
  n64 -->|Serves| n5
  n65 -->|Chooses| n36
  n65 -->|In| n79
  n65 -->|Serves| n5
  n66 -->|Chooses| n80
  n66 -->|In| n79
  n66 -->|Serves| n5
  n67 -->|Verifies| n19
  n67 -->|In| n79
  n67 -->|Depends on| n19
  n67 -->|Depends on| n63
  n67 -->|Depends on| n61
  n69 -->|Chooses| n70
  n69 -->|In| n79
  n69 -->|Serves| n5
  n70 -->|Serves| n5
  n70 -->|Depends on| n77
  n71 -->|Verifies| n11
  n71 -->|Verifies| n12
  n71 -->|Verifies| n70
  n71 -->|In| n79
  n71 -->|Depends on| n11
  n71 -->|Depends on| n76
  n71 -->|Depends on| n77
  n71 -->|Depends on| n13
  n71 -->|Depends on| n22
  n71 -->|Depends on| n9
  n71 -->|Depends on| n10
  n71 -->|Depends on| n61
  n72 -->|Verifies| n15
  n72 -->|Verifies| n12
  n72 -->|Verifies| n70
  n72 -->|In| n79
  n72 -->|Depends on| n15
  n72 -->|Depends on| n76
  n72 -->|Depends on| n77
  n72 -->|Depends on| n13
  n72 -->|Depends on| n14
  n72 -->|Depends on| n61
  n73 -->|Serves| n5
  n73 -->|Applied by| n69
  n74 -->|Verifies| n21
  n74 -->|Verifies| n12
  n74 -->|Verifies| n70
  n74 -->|In| n79
  n74 -->|Depends on| n21
  n74 -->|Depends on| n76
  n74 -->|Depends on| n77
  n74 -->|Depends on| n22
  n74 -->|Depends on| n24
  n74 -->|Depends on| n61
  n75 -->|Verifies| n23
  n75 -->|In| n79
  n75 -->|Depends on| n23
  n75 -->|Depends on| n63
  n75 -->|Depends on| n76
  n75 -->|Depends on| n77
  n75 -->|Depends on| n61
  n78 -->|Verifies| n36
  n78 -->|In| n79
  n78 -->|Depends on| n63
  n78 -->|Depends on| n76
  n78 -->|Depends on| n77
  n78 -->|Depends on| n39
  n78 -->|Depends on| n32
  n78 -->|Depends on| n61
  n80 -->|Serves| n5
  n80 -->|Depends on| n68
  n81 -->|Verifies| n23
  n81 -->|Verifies| n7
  n81 -->|In| n79
  n81 -->|Depends on| n23
  n81 -->|Depends on| n63
  n81 -->|Depends on| n76
  n81 -->|Depends on| n77
  n81 -->|Depends on| n61
  n82 -->|Verifies| n23
  n82 -->|In| n79
  n82 -->|Depends on| n23
  n82 -->|Depends on| n63
  n82 -->|Depends on| n76
  n82 -->|Depends on| n77
  n82 -->|Depends on| n61
  n83 -->|Verifies| n19
  n83 -->|In| n79
  n83 -->|Decides for itself| n76
  n83 -->|Depends on| n19
  n83 -->|Depends on| n63
  n83 -->|Depends on| n61
  n84 -->|Serves| n5
  n84 -->|Applied by| n89
  n85 -->|Ships| n95
  n85 -->|Follows the policy| n96
  n87 -->|Runs elsewhere| n88
  n87 -->|Its writer's settings| n86
  n88 -->|Ships| n95
  n88 -->|Deployed by| n19
  n88 -->|Programs assembled for| n106
  n89 -->|In| n106
  n90 -->|Serves| n5
  n92 -->|Runs elsewhere| n85
  n92 -->|Its writer's settings| n91
  n93 -->|Ships| n92
  n93 -->|Ships| n87
  n94 -->|Serves| n5
  n96 -->|Its obligations| n90
  n96 -->|Its obligations| n94
  n98 -->|Serves| n5
  n99 -->|In| n106
  n100 -->|Serves| n5
  n101 -->|Serves| n5
  n102 -->|In| n106
  n103 -->|Serves| n5
  n103 -->|Applied by| n102
  n104 -->|Serves| n5
  n104 -->|Applied by| n105
  n105 -->|In| n79
  n105 -->|Serves| n5
  n107 -->|In| n97
  n108 -->|Chooses| n19
  n108 -->|Chooses| n23
  n108 -->|Chooses| n36
  n108 -->|Chooses| n31
  n108 -->|Chooses| n26
  n108 -->|Chooses| n20
  n108 -->|Takes| n16
  n108 -->|In| n106
  n109 -->|Serves| n5
  n110 -->|Serves| n5
  n110 -->|Applied by| n99
  n110 -->|Applied by| n107
  n110 -->|Applied by| n108
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n17,n27,n35,n40 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
