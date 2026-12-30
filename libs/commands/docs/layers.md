# Layers

*The graph in force on 30 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph commands["Commands · Commands"]
    n0["Build<br/><small>Entry point</small>"]:::held
    n1["Two builds compared<br/><small>Function</small>"]:::held
    n2["The library's commands<br/><small>Component</small>"]:::neutral
    n3["What the commands say<br/><small>Message catalog</small>"]:::neutral
    n4["Coverage<br/><small>Entry point</small>"]:::held
    n5["Dev<br/><small>Entry point</small>"]:::held
    n6["Debouncing of saves<br/><small>Decision</small>"]:::neutral
    n7["The port of trame dev<br/><small>Decision</small>"]:::neutral
    n8["Export<br/><small>Entry point</small>"]:::held
    n9["An exported page carries its day<br/><small>Architecture decision</small>"]:::held
    n10["Payload<br/><small>Entry point</small>"]:::held
    n11["What the last change changed<br/><small>Function</small>"]:::held
    n12["Plan<br/><small>Entry point</small>"]:::held
    n13["The graph rendered for a page<br/><small>Function</small>"]:::held
    n14["A date's documents as today's<br/><small>Function</small>"]:::held
    n15["Snapshot<br/><small>Entry point</small>"]:::held
    n16["View<br/><small>Entry point</small>"]:::held
    n17["Why a view gives no document, said<br/><small>Function</small>"]:::held
    n18["The language the commands speak<br/><small>Decision</small>"]:::neutral
  end
  subgraph compositions["Commands · Compositions"]
    n19["The commands on a machine<br/><small>Technical choice</small>"]:::neutral
    n20["The commands, taken whole<br/><small>Architecture decision</small>"]:::neutral
  end
  subgraph packages["Commands · Packages"]
    n21["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n22["The renderers of documents<br/><small>Package</small>"]:::neutral
    n23["The judgment<br/><small>Package</small>"]:::neutral
    n24["Trame<br/><small>Package</small>"]:::neutral
    n25["The people of the repository<br/><small>Package</small>"]:::neutral
    n26["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Commands · Product"]
    n27["Commands every project runs, written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Commands · Releases"]
    n28["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n29["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n30["Version 0.1.2<br/><small>Release</small>"]:::neutral
    n31["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n35["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n36["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n37["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n38["Version 0.6.1<br/><small>Release</small>"]:::neutral
    n39["Version 0.6.2<br/><small>Release</small>"]:::neutral
    n40["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n41["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n42["Version 0.8.1<br/><small>Release</small>"]:::neutral
    n43["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Commands · Scenarios"]
    n44["A build writes the documents and the graph<br/><small>Scenario</small>"]:::held
    n45["Compared and differed by hand<br/><small>Scenario</small>"]:::held
    n46["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n47["What the scenarios run, measured<br/><small>Scenario</small>"]:::held
    n48["trame dev serves the page<br/><small>Scenario</small>"]:::held
    n49["Files in Markdown, the terminal in text<br/><small>Technical choice</small>"]:::held
    n50["In the language libs/documents decided<br/><small>Technical choice</small>"]:::held
    n51["Figures in Mermaid and in text<br/><small>Technical choice</small>"]:::held
    n52["Builds and payloads written by hand<br/><small>Decision</small>"]:::neutral
    n53["The small project's history<br/><small>Technical choice</small>"]:::held
    n54["The page, as a project makes it<br/><small>Technical choice</small>"]:::held
    n55["A page exported<br/><small>Scenario</small>"]:::held
    n56["The page's files and its reading, as on a machine<br/><small>Technical choice</small>"]:::held
    n57["The small project's page<br/><small>Decision</small>"]:::neutral
    n58["A payload of the graph<br/><small>Scenario</small>"]:::held
    n59["After a build, nothing changes<br/><small>Scenario</small>"]:::held
    n60["A plan says what a build would change<br/><small>Scenario</small>"]:::held
    n61["Without a build, a plan says so<br/><small>Scenario</small>"]:::held
    n62["A command is played on a real graph<br/><small>Architecture decision</small>"]:::held
    n63["Played on a small project<br/><small>Technical choice</small>"]:::held
    n64["Views the scenarios ask for<br/><small>Decision</small>"]:::neutral
    n65["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n66["Served<br/><small>Environment</small>"]:::neutral
    n67["The small project, served<br/><small>Technical choice</small>"]:::held
    n68["Who owns the small project<br/><small>Decision</small>"]:::neutral
    n69["The small project<br/><small>Decision</small>"]:::neutral
    n70["Where the small project's history is<br/><small>Function</small>"]:::held
    n71["A snapshot writes the graph in force<br/><small>Scenario</small>"]:::held
    n72["Test<br/><small>Environment</small>"]:::neutral
    n73["Which project the scenarios compile<br/><small>Function</small>"]:::held
    n74["Where the small project is, on GitHub<br/><small>Technical choice</small>"]:::held
    n75["The small project, served<br/><small>Implementation</small>"]:::held
    n76["A view answers its document<br/><small>Scenario</small>"]:::held
    n77["Waiting as a person would<br/><small>Technical choice</small>"]:::held
    n78["A command writes documents as a project does<br/><small>Architecture decision</small>"]:::held
  end
  subgraph sdlc["Commands · SDLC"]
    n79["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n80["Its code verified<br/><small>Obligation</small>"]:::neutral
    n81["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n82["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n83["The next version<br/><small>Shipment</small>"]:::unknown
    n84["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n85["The npm workflow<br/><small>Artefact</small>"]:::held
    n86["On npm<br/><small>Shipment</small>"]:::unknown
    n87["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n88["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n89["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n90["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n91["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n92["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n93["What it states, published<br/><small>Obligation</small>"]:::neutral
    n94["The commands of every project<br/><small>Artefact</small>"]:::unknown
    n95["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph taken["Commands · What it takes"]
    n96["Browser<br/><small>Environment</small>"]:::neutral
    n97["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n98["github<br/><small>Package</small>"]:::neutral
    n99["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n100["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n101["Local<br/><small>Environment</small>"]:::neutral
    n102["npm<br/><small>Package</small>"]:::neutral
    n103["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n104["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n105["signatures<br/><small>Package</small>"]:::neutral
    n106["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n27
  n0 -->|Part of| n2
  n0 -->|Depends on| n3
  n1 -->|Serves| n27
  n1 -->|Depends on| n3
  n3 -->|Written in| n18
  n3 -->|Depends on| n18
  n4 -->|Serves| n27
  n4 -->|Part of| n2
  n4 -->|Depends on| n3
  n5 -->|Serves| n27
  n5 -->|Part of| n2
  n5 -->|Depends on| n11
  n5 -->|Depends on| n7
  n5 -->|Depends on| n6
  n5 -->|Depends on| n3
  n8 -->|Serves| n27
  n8 -->|Part of| n2
  n8 -->|Depends on| n13
  n8 -->|Depends on| n3
  n9 -->|Serves| n27
  n9 -->|Applied by| n8
  n9 -->|Applied by| n13
  n10 -->|Serves| n27
  n10 -->|Part of| n2
  n10 -->|Depends on| n13
  n10 -->|Depends on| n14
  n11 -->|Serves| n27
  n11 -->|Depends on| n3
  n12 -->|Serves| n27
  n12 -->|Part of| n2
  n12 -->|Depends on| n1
  n12 -->|Depends on| n3
  n13 -->|Serves| n27
  n14 -->|Serves| n27
  n15 -->|Serves| n27
  n15 -->|Part of| n2
  n15 -->|Depends on| n3
  n16 -->|Serves| n27
  n16 -->|Part of| n2
  n16 -->|Depends on| n17
  n17 -->|Serves| n27
  n17 -->|Depends on| n3
  n19 -->|Chooses| n12
  n19 -->|Chooses| n0
  n19 -->|Chooses| n15
  n19 -->|Chooses| n16
  n19 -->|Chooses| n10
  n19 -->|Chooses| n8
  n19 -->|Chooses| n5
  n19 -->|Chooses| n4
  n19 -->|Serves| n27
  n20 -->|Serves| n27
  n20 -->|Applied by| n19
  n21 -->|Serves| n27
  n22 -->|Serves| n27
  n23 -->|Serves| n27
  n24 -->|Serves| n27
  n25 -->|Serves| n27
  n26 -->|Serves| n27
  n28 -->|Serves| n27
  n29 -->|Serves| n27
  n30 -->|Serves| n27
  n31 -->|Serves| n27
  n32 -->|Serves| n27
  n33 -->|Serves| n27
  n34 -->|Serves| n27
  n35 -->|Serves| n27
  n36 -->|Serves| n27
  n37 -->|Serves| n27
  n38 -->|Serves| n27
  n39 -->|Serves| n27
  n40 -->|Serves| n27
  n41 -->|Serves| n27
  n42 -->|Serves| n27
  n43 -->|Serves| n27
  n44 -->|Verifies| n0
  n44 -->|Verifies| n73
  n44 -->|In| n72
  n44 -->|Depends on| n0
  n44 -->|Depends on| n3
  n44 -->|Depends on| n65
  n45 -->|Verifies| n1
  n45 -->|Verifies| n11
  n45 -->|Verifies| n17
  n45 -->|In| n72
  n45 -->|Depends on| n1
  n45 -->|Depends on| n11
  n45 -->|Depends on| n17
  n45 -->|Depends on| n52
  n45 -->|Depends on| n65
  n46 -->|In| n72
  n46 -->|Serves| n27
  n47 -->|Verifies| n4
  n47 -->|Verifies| n75
  n47 -->|Verifies| n73
  n47 -->|In| n66
  n47 -->|Depends on| n4
  n47 -->|Depends on| n68
  n47 -->|Depends on| n57
  n47 -->|Depends on| n3
  n47 -->|Depends on| n65
  n48 -->|Verifies| n5
  n48 -->|Verifies| n75
  n48 -->|Verifies| n73
  n48 -->|In| n66
  n48 -->|Depends on| n5
  n48 -->|Depends on| n57
  n48 -->|Depends on| n3
  n48 -->|Depends on| n65
  n48 -->|Depends on| n52
  n48 -->|Depends on| n7
  n49 -->|In| n72
  n49 -->|In| n66
  n49 -->|Serves| n27
  n50 -->|In| n72
  n50 -->|In| n66
  n50 -->|Serves| n27
  n51 -->|In| n72
  n51 -->|In| n66
  n51 -->|Serves| n27
  n53 -->|In| n66
  n53 -->|Serves| n27
  n54 -->|In| n72
  n54 -->|In| n66
  n54 -->|Serves| n27
  n55 -->|Verifies| n8
  n55 -->|Verifies| n13
  n55 -->|Verifies| n75
  n55 -->|Verifies| n73
  n55 -->|Verifies| n70
  n55 -->|In| n66
  n55 -->|Depends on| n8
  n55 -->|Depends on| n57
  n55 -->|Depends on| n3
  n55 -->|Depends on| n65
  n55 -->|Depends on| n52
  n56 -->|In| n72
  n56 -->|In| n66
  n56 -->|Serves| n27
  n58 -->|Verifies| n10
  n58 -->|Verifies| n14
  n58 -->|Verifies| n11
  n58 -->|Verifies| n73
  n58 -->|In| n72
  n58 -->|Depends on| n10
  n58 -->|Depends on| n11
  n58 -->|Depends on| n3
  n58 -->|Depends on| n65
  n59 -->|Verifies| n12
  n59 -->|Verifies| n1
  n59 -->|In| n72
  n59 -->|Depends on| n12
  n59 -->|Depends on| n3
  n59 -->|Depends on| n65
  n60 -->|Verifies| n12
  n60 -->|Verifies| n1
  n60 -->|Verifies| n73
  n60 -->|In| n72
  n60 -->|Depends on| n12
  n60 -->|Depends on| n3
  n60 -->|Depends on| n65
  n61 -->|Verifies| n12
  n61 -->|In| n72
  n61 -->|Depends on| n12
  n61 -->|Depends on| n3
  n61 -->|Depends on| n65
  n62 -->|Serves| n27
  n62 -->|Applied by| n46
  n62 -->|Applied by| n63
  n63 -->|Chooses| n73
  n63 -->|In| n72
  n63 -->|In| n66
  n63 -->|Serves| n27
  n65 -->|Written in| n18
  n67 -->|Chooses| n75
  n67 -->|In| n66
  n67 -->|Serves| n27
  n70 -->|Serves| n27
  n70 -->|Depends on| n57
  n71 -->|Verifies| n15
  n71 -->|Verifies| n73
  n71 -->|In| n72
  n71 -->|Depends on| n15
  n71 -->|Depends on| n3
  n71 -->|Depends on| n65
  n73 -->|Depends on| n69
  n74 -->|Chooses| n70
  n74 -->|In| n66
  n74 -->|Serves| n27
  n75 -->|Depends on| n57
  n76 -->|Verifies| n16
  n76 -->|Verifies| n17
  n76 -->|Verifies| n73
  n76 -->|In| n72
  n76 -->|Depends on| n16
  n76 -->|Depends on| n17
  n76 -->|Depends on| n64
  n76 -->|Depends on| n65
  n77 -->|In| n72
  n77 -->|In| n66
  n77 -->|Serves| n27
  n78 -->|Serves| n27
  n78 -->|Applied by| n49
  n78 -->|Applied by| n51
  n78 -->|Applied by| n50
  n78 -->|Applied by| n54
  n78 -->|Applied by| n56
  n78 -->|Applied by| n77
  n78 -->|Applied by| n67
  n78 -->|Applied by| n53
  n78 -->|Applied by| n74
  n79 -->|Serves| n27
  n80 -->|Serves| n27
  n81 -->|Serves| n27
  n82 -->|Serves| n27
  n82 -->|Applied by| n87
  n83 -->|Ships| n94
  n83 -->|Follows the policy| n95
  n85 -->|Runs elsewhere| n86
  n85 -->|Its writer's settings| n84
  n86 -->|Ships| n94
  n86 -->|Programs assembled for| n101
  n87 -->|In| n101
  n88 -->|Serves| n27
  n90 -->|Runs elsewhere| n83
  n90 -->|Its writer's settings| n89
  n91 -->|Serves| n27
  n92 -->|Ships| n90
  n92 -->|Ships| n85
  n93 -->|Serves| n27
  n95 -->|Its obligations| n80
  n95 -->|Its obligations| n91
  n95 -->|Its obligations| n81
  n95 -->|Its obligations| n88
  n95 -->|Its obligations| n79
  n95 -->|Its obligations| n93
  n97 -->|Chooses| n12
  n97 -->|Chooses| n0
  n97 -->|Chooses| n15
  n97 -->|Chooses| n16
  n97 -->|Chooses| n10
  n97 -->|Chooses| n8
  n97 -->|Chooses| n5
  n97 -->|Chooses| n4
  n97 -->|Takes| n19
  n97 -->|In| n101
  n98 -->|Serves| n27
  n99 -->|In| n101
  n100 -->|Serves| n27
  n100 -->|Applied by| n99
  n102 -->|Serves| n27
  n103 -->|In| n96
  n104 -->|In| n101
  n105 -->|Serves| n27
  n106 -->|Serves| n27
  n106 -->|Applied by| n97
  n106 -->|Applied by| n103
  n106 -->|Applied by| n104
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
