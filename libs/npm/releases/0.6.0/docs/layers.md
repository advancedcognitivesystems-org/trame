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
  end
  subgraph scenarios["npm · Scenarios"]
    n52["A project published by hand<br/><small>Scenario</small>"]:::held
    n53["The command, on a real graph<br/><small>Technical choice</small>"]:::held
    n54["What a dry run says it would do<br/><small>Scenario</small>"]:::held
    n55["How the scenarios run<br/><small>Architecture decision</small>"]:::unknown
    n56["Names, as the scenarios decide them<br/><small>Function</small>"]:::unknown
    n57["The newest version, published once<br/><small>Scenario</small>"]:::held
    n58["The next version, left to the workflow<br/><small>Scenario</small>"]:::held
    n59["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n60["npm in memory<br/><small>Function</small>"]:::unknown
    n61["npm's command line, as a scenario keeps it.<br/><small>Port</small>"]:::neutral
    n62["npm, in memory<br/><small>Technical choice</small>"]:::unknown
    n63["npm's source, the one origin of the scenarios<br/><small>Technical choice</small>"]:::held
    n64["Played on the small project<br/><small>Technical choice</small>"]:::unknown
    n65["A version npm refuses<br/><small>Scenario</small>"]:::held
    n66["The small project<br/><small>Decision</small>"]:::neutral
    n67["The repository's projects, run in memory<br/><small>Technical choice</small>"]:::held
    n68["The scenarios' repository<br/><small>Function</small>"]:::held
    n69["The repository, brought onto npm<br/><small>Scenario</small>"]:::held
    n70["The repository, published<br/><small>Scenario</small>"]:::held
    n71["The repository's programs, in memory<br/><small>Architecture decision</small>"]:::held
    n72["The repository's workflows, trusted again<br/><small>Scenario</small>"]:::held
    n73["Runs that cannot be read<br/><small>Scenario</small>"]:::held
    n74["The names of the scenarios<br/><small>Decision</small>"]:::neutral
    n75["What the scenarios use<br/><small>Decision</small>"]:::neutral
    n76["npm's source answers for the names<br/><small>Scenario</small>"]:::held
    n77["Test<br/><small>Environment</small>"]:::neutral
    n78["The small project, chosen<br/><small>Function</small>"]:::unknown
    n79["The workflow, trusted again once refused<br/><small>Scenario</small>"]:::held
    n80["A workflow npm refuses to attach<br/><small>Scenario</small>"]:::held
    n81["A project npm does not name<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["npm · SDLC"]
    n82["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n83["The next version<br/><small>Shipment</small>"]:::unknown
    n84["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n85["The npm workflow<br/><small>Artefact</small>"]:::held
    n86["On npm<br/><small>Shipment</small>"]:::unknown
    n87["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n88["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n89["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n90["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n91["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n92["What it states, published<br/><small>Obligation</small>"]:::neutral
    n93["The library of npm<br/><small>Artefact</small>"]:::unknown
    n94["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["npm · What it takes"]
    n95["Browser<br/><small>Environment</small>"]:::neutral
    n96["commands<br/><small>Package</small>"]:::neutral
    n97["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n98["documents<br/><small>Package</small>"]:::neutral
    n99["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n100["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n101["Local<br/><small>Environment</small>"]:::neutral
    n102["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n103["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n104["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["npm · Words"]
    n105["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  n0 -->|Serves| n5
  n1 -->|Serves| n5
  n2 -->|Serves| n5
  n3 -->|Serves| n5
  n4 -->|Serves| n5
  n7 -->|Serves| n5
  n9 -->|Serves| n5
  n10 -->|Written in| n105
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
  n14 -->|Written in| n105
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
  n24 -->|Written in| n105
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
  n52 -->|Verifies| n19
  n52 -->|Verifies| n23
  n52 -->|In| n77
  n52 -->|Decides for itself| n66
  n52 -->|Depends on| n19
  n52 -->|Depends on| n23
  n52 -->|Depends on| n61
  n52 -->|Depends on| n75
  n52 -->|Depends on| n39
  n52 -->|Depends on| n59
  n53 -->|In| n77
  n53 -->|Serves| n5
  n54 -->|Verifies| n19
  n54 -->|Verifies| n23
  n54 -->|In| n77
  n54 -->|Depends on| n19
  n54 -->|Depends on| n23
  n54 -->|Depends on| n61
  n54 -->|Depends on| n74
  n54 -->|Depends on| n75
  n54 -->|Depends on| n33
  n54 -->|Depends on| n14
  n54 -->|Depends on| n24
  n54 -->|Depends on| n9
  n54 -->|Depends on| n59
  n55 -->|Serves| n5
  n55 -->|Applied by| n62
  n55 -->|Applied by| n63
  n55 -->|Applied by| n53
  n55 -->|Applied by| n64
  n56 -->|Serves| n5
  n56 -->|Implements| n30
  n56 -->|Depends on| n74
  n57 -->|Verifies| n19
  n57 -->|Verifies| n7
  n57 -->|In| n77
  n57 -->|Depends on| n19
  n57 -->|Depends on| n61
  n57 -->|Depends on| n74
  n57 -->|Depends on| n75
  n57 -->|Depends on| n39
  n57 -->|Depends on| n33
  n57 -->|Depends on| n59
  n58 -->|Verifies| n19
  n58 -->|In| n77
  n58 -->|Depends on| n19
  n58 -->|Depends on| n61
  n58 -->|Depends on| n74
  n58 -->|Depends on| n75
  n58 -->|Depends on| n33
  n58 -->|Depends on| n14
  n58 -->|Depends on| n59
  n59 -->|Written in| n105
  n60 -->|Serves| n5
  n60 -->|Implements| n29
  n60 -->|Implements| n61
  n60 -->|Depends on| n39
  n62 -->|Chooses| n60
  n62 -->|Chooses| n56
  n62 -->|Chooses| n20
  n62 -->|In| n77
  n62 -->|Serves| n5
  n63 -->|Chooses| n36
  n63 -->|In| n77
  n63 -->|Serves| n5
  n64 -->|Chooses| n78
  n64 -->|In| n77
  n64 -->|Serves| n5
  n65 -->|Verifies| n19
  n65 -->|In| n77
  n65 -->|Depends on| n19
  n65 -->|Depends on| n61
  n65 -->|Depends on| n59
  n67 -->|Chooses| n68
  n67 -->|In| n77
  n67 -->|Serves| n5
  n68 -->|Serves| n5
  n68 -->|Depends on| n75
  n69 -->|Verifies| n11
  n69 -->|Verifies| n12
  n69 -->|Verifies| n68
  n69 -->|In| n77
  n69 -->|Depends on| n11
  n69 -->|Depends on| n74
  n69 -->|Depends on| n75
  n69 -->|Depends on| n13
  n69 -->|Depends on| n22
  n69 -->|Depends on| n9
  n69 -->|Depends on| n10
  n69 -->|Depends on| n59
  n70 -->|Verifies| n15
  n70 -->|Verifies| n12
  n70 -->|Verifies| n68
  n70 -->|In| n77
  n70 -->|Depends on| n15
  n70 -->|Depends on| n74
  n70 -->|Depends on| n75
  n70 -->|Depends on| n13
  n70 -->|Depends on| n14
  n70 -->|Depends on| n59
  n71 -->|Serves| n5
  n71 -->|Applied by| n67
  n72 -->|Verifies| n21
  n72 -->|Verifies| n12
  n72 -->|Verifies| n68
  n72 -->|In| n77
  n72 -->|Depends on| n21
  n72 -->|Depends on| n74
  n72 -->|Depends on| n75
  n72 -->|Depends on| n22
  n72 -->|Depends on| n24
  n72 -->|Depends on| n59
  n73 -->|Verifies| n23
  n73 -->|In| n77
  n73 -->|Depends on| n23
  n73 -->|Depends on| n61
  n73 -->|Depends on| n74
  n73 -->|Depends on| n75
  n73 -->|Depends on| n59
  n76 -->|Verifies| n36
  n76 -->|In| n77
  n76 -->|Depends on| n61
  n76 -->|Depends on| n74
  n76 -->|Depends on| n75
  n76 -->|Depends on| n39
  n76 -->|Depends on| n32
  n76 -->|Depends on| n59
  n78 -->|Serves| n5
  n78 -->|Depends on| n66
  n79 -->|Verifies| n23
  n79 -->|Verifies| n7
  n79 -->|In| n77
  n79 -->|Depends on| n23
  n79 -->|Depends on| n61
  n79 -->|Depends on| n74
  n79 -->|Depends on| n75
  n79 -->|Depends on| n59
  n80 -->|Verifies| n23
  n80 -->|In| n77
  n80 -->|Depends on| n23
  n80 -->|Depends on| n61
  n80 -->|Depends on| n74
  n80 -->|Depends on| n75
  n80 -->|Depends on| n59
  n81 -->|Verifies| n19
  n81 -->|In| n77
  n81 -->|Decides for itself| n74
  n81 -->|Depends on| n19
  n81 -->|Depends on| n61
  n81 -->|Depends on| n59
  n82 -->|Serves| n5
  n82 -->|Applied by| n87
  n83 -->|Ships| n93
  n83 -->|Follows the policy| n94
  n85 -->|Runs elsewhere| n86
  n85 -->|Its writer's settings| n84
  n86 -->|Ships| n93
  n86 -->|Deployed by| n19
  n86 -->|Programs assembled for| n101
  n87 -->|In| n101
  n88 -->|Serves| n5
  n90 -->|Runs elsewhere| n83
  n90 -->|Its writer's settings| n89
  n91 -->|Ships| n90
  n91 -->|Ships| n85
  n92 -->|Serves| n5
  n94 -->|Its obligations| n88
  n94 -->|Its obligations| n92
  n96 -->|Serves| n5
  n97 -->|In| n101
  n98 -->|Serves| n5
  n99 -->|Serves| n5
  n99 -->|Applied by| n100
  n100 -->|In| n77
  n100 -->|Serves| n5
  n102 -->|In| n95
  n103 -->|Chooses| n19
  n103 -->|Chooses| n23
  n103 -->|Chooses| n36
  n103 -->|Chooses| n31
  n103 -->|Chooses| n26
  n103 -->|Chooses| n20
  n103 -->|Takes| n16
  n103 -->|In| n101
  n104 -->|Serves| n5
  n104 -->|Applied by| n97
  n104 -->|Applied by| n102
  n104 -->|Applied by| n103
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n17,n27,n35,n40 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
