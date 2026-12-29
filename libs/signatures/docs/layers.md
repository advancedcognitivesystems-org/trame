# Layers

*The graph in force on 29 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph keys["Signatures · Scenarios of the keys"]
    n0["The project whose people sign<br/><small>Decision</small>"]:::neutral
    n1["Keys as their people publish them<br/><small>Scenario</small>"]:::held
    n2["What the scenarios of the keys check<br/><small>Message catalog</small>"]:::neutral
    n3["Compiled by the engine that plays them<br/><small>Technical choice</small>"]:::held
    n4["Keys not as published<br/><small>Scenario</small>"]:::held
    n5["Keys published in the scenarios<br/><small>Technical choice</small>"]:::held
    n6["Played on a graph, published in memory<br/><small>Architecture decision</small>"]:::held
    n7["Keys published in memory<br/><small>Function</small>"]:::held
    n8["The keys a scenario publishes<br/><small>Port</small>"]:::neutral
    n9["Played on the project whose people sign<br/><small>Technical choice</small>"]:::held
    n10["Which project the scenarios compile<br/><small>Function</small>"]:::held
  end
  subgraph packages["Signatures · Packages"]
    n11["commands<br/><small>Package</small>"]:::neutral
    n12["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n13["documents<br/><small>Package</small>"]:::neutral
    n14["The judgment<br/><small>Package</small>"]:::neutral
    n15["Trame<br/><small>Package</small>"]:::neutral
    n16["The people of the repository<br/><small>Package</small>"]:::neutral
    n17["std<br/><small>Package</small>"]:::neutral
  end
  subgraph product["Signatures · Product"]
    n18["Keys as their people publish them<br/><small>Goal</small>"]:::neutral
    n19["Evidence sealed as its project chooses<br/><small>Goal</small>"]:::neutral
    n20["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph published["Signatures · Keys published"]
    n21["GitHub's signing keys<br/><small>Standard</small>"]:::neutral
    n22["Keys checked on a machine<br/><small>Technical choice</small>"]:::neutral
    n23["Keys checked where their people publish them<br/><small>Architecture decision</small>"]:::held
    n24["Keys<br/><small>Entry point</small>"]:::held
    n25["What the keys command says<br/><small>Message catalog</small>"]:::neutral
    n26["Where keys are published<br/><small>Port</small>"]:::neutral
    n27["The library's commands<br/><small>Component</small>"]:::neutral
    n28["Signing keys on GitHub<br/><small>Implementation</small>"]:::neutral
  end
  subgraph releases["Signatures · Releases"]
    n29["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n30["Version 0.1.1<br/><small>Release</small>"]:::neutral
    n31["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n32["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n33["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n34["Version 0.4.1<br/><small>Release</small>"]:::neutral
    n35["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n36["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n37["Version 0.7.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Signatures · Scenarios"]
    n38["Every way checked<br/><small>Technical choice</small>"]:::held
    n39["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n40["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n41["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n42["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n43["On the machine<br/><small>Environment</small>"]:::neutral
    n44["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n45["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n46["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n47["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n48["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n49["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n50["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n51["Its code verified<br/><small>Obligation</small>"]:::neutral
    n52["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n53["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n54["The next version<br/><small>Shipment</small>"]:::unknown
    n55["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n56["The npm workflow<br/><small>Artefact</small>"]:::held
    n57["On npm<br/><small>Shipment</small>"]:::unknown
    n58["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n59["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n60["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n61["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n62["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n63["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n64["What it states, published<br/><small>Obligation</small>"]:::neutral
    n65["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n66["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n67["Attribution<br/><small>Implementation</small>"]:::held
    n68["Attribution, checked<br/><small>Implementation</small>"]:::held
    n69["What a seal covers<br/><small>Function</small>"]:::held
    n70["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n71["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n72["Git's key for signing<br/><small>Implementation</small>"]:::held
    n73["The key at hand, in memory<br/><small>Function</small>"]:::held
    n74["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n75["The checks of seals<br/><small>Port</small>"]:::neutral
    n76["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n77["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n78["Signatures<br/><small>Port</small>"]:::neutral
    n79["The key at hand<br/><small>Port</small>"]:::neutral
    n80["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n81["SSH signatures<br/><small>Standard</small>"]:::neutral
    n82["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n83["Browser<br/><small>Environment</small>"]:::neutral
    n84["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n85["github<br/><small>Package</small>"]:::neutral
    n86["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n87["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n88["The library's keys command<br/><small>Technical choice</small>"]:::held
    n89["Local<br/><small>Environment</small>"]:::neutral
    n90["npm<br/><small>Package</small>"]:::neutral
    n91["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n92["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n93["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Signatures · Words"]
    n94["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph workspace["Signatures · Workspace"]
    n95["Git in the scenarios<br/><small>Technical choice</small>"]:::held
    n96["A person's key files<br/><small>Port</small>"]:::neutral
    n97["Key files in memory<br/><small>Function</small>"]:::held
    n98["The key files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n99["Key files in the scenarios<br/><small>Technical choice</small>"]:::held
    n100["Keys in the person's SSH directory<br/><small>Implementation</small>"]:::neutral
    n101["What the scenarios ask of a person<br/><small>Technical choice</small>"]:::held
    n102["Where a new signing key is made<br/><small>Decision</small>"]:::neutral
    n103["What the scenario of the preparation checks<br/><small>Message catalog</small>"]:::neutral
    n104["What prepares a person, in the scenarios<br/><small>Technical choice</small>"]:::held
    n105["What the library says of what a workspace lacks<br/><small>Message catalog</small>"]:::neutral
    n106["A workspace prepared to sign as its person<br/><small>Architecture decision</small>"]:::held
    n107["Each commit signed<br/><small>Standard</small>"]:::neutral
    n108["A person's workspace signs as them<br/><small>Architecture decision</small>"]:::held
    n109["What a workspace lacks to sign as its person<br/><small>Function</small>"]:::held
    n110["The workspace signs as its person<br/><small>Function</small>"]:::held
    n111["A key made by OpenSSH<br/><small>Standard</small>"]:::neutral
    n112["What the scenario of the workspace checks<br/><small>Message catalog</small>"]:::neutral
    n113["A workspace prepared to sign as its person<br/><small>Scenario</small>"]:::held
    n114["A workspace as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n115["A workspace signs as its person, or says why not<br/><small>Scenario</small>"]:::held
    n116["What the library says of a person's workspace<br/><small>Message catalog</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n50
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n94
  n3 -->|In| n50
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n50
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n50
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n50
  n9 -->|Serves| n18
  n10 -->|Serves| n18
  n10 -->|Depends on| n0
  n11 -->|Serves| n20
  n12 -->|Serves| n20
  n13 -->|Serves| n20
  n14 -->|Serves| n20
  n15 -->|Serves| n20
  n16 -->|Serves| n20
  n17 -->|Serves| n20
  n21 -->|Serves| n18
  n22 -->|Chooses| n24
  n22 -->|Serves| n18
  n23 -->|Serves| n18
  n23 -->|Applied by| n26
  n23 -->|Applied by| n28
  n23 -->|Applied by| n24
  n23 -->|Applied by| n22
  n24 -->|Serves| n18
  n24 -->|Part of| n27
  n24 -->|Depends on| n26
  n24 -->|Depends on| n25
  n25 -->|Written in| n94
  n25 -->|Depends on| n94
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n81
  n29 -->|Serves| n19
  n29 -->|Serves| n20
  n30 -->|Serves| n19
  n30 -->|Serves| n20
  n31 -->|Serves| n18
  n31 -->|Serves| n19
  n31 -->|Serves| n20
  n32 -->|Serves| n18
  n32 -->|Serves| n19
  n32 -->|Serves| n20
  n33 -->|Serves| n18
  n33 -->|Serves| n19
  n33 -->|Serves| n20
  n34 -->|Serves| n18
  n34 -->|Serves| n19
  n34 -->|Serves| n20
  n35 -->|Serves| n18
  n35 -->|Serves| n19
  n35 -->|Serves| n20
  n36 -->|Serves| n18
  n36 -->|Serves| n19
  n36 -->|Serves| n20
  n37 -->|Serves| n18
  n37 -->|Serves| n19
  n37 -->|Serves| n20
  n38 -->|Chooses| n68
  n38 -->|Chooses| n80
  n38 -->|In| n50
  n38 -->|Serves| n19
  n39 -->|Verifies| n72
  n39 -->|In| n43
  n39 -->|Depends on| n79
  n39 -->|Depends on| n81
  n39 -->|Depends on| n45
  n40 -->|Chooses| n72
  n40 -->|In| n43
  n40 -->|Serves| n19
  n41 -->|Chooses| n73
  n41 -->|In| n50
  n41 -->|Serves| n19
  n42 -->|In| n50
  n42 -->|Serves| n19
  n44 -->|Serves| n19
  n44 -->|Applied by| n42
  n44 -->|Applied by| n46
  n44 -->|Applied by| n38
  n44 -->|Applied by| n41
  n44 -->|Applied by| n40
  n45 -->|Written in| n94
  n46 -->|Chooses| n82
  n46 -->|Chooses| n67
  n46 -->|In| n50
  n46 -->|Serves| n19
  n47 -->|Verifies| n82
  n47 -->|Verifies| n67
  n47 -->|Verifies| n68
  n47 -->|Verifies| n69
  n47 -->|Verifies| n73
  n47 -->|In| n50
  n47 -->|Depends on| n78
  n47 -->|Depends on| n75
  n47 -->|Depends on| n74
  n47 -->|Depends on| n77
  n47 -->|Depends on| n48
  n47 -->|Depends on| n45
  n49 -->|Verifies| n80
  n49 -->|Verifies| n69
  n49 -->|In| n50
  n49 -->|Depends on| n75
  n49 -->|Depends on| n77
  n49 -->|Depends on| n48
  n49 -->|Depends on| n45
  n51 -->|Serves| n20
  n52 -->|Serves| n20
  n53 -->|Serves| n20
  n53 -->|Applied by| n58
  n54 -->|Ships| n65
  n54 -->|Follows the policy| n66
  n56 -->|Runs elsewhere| n57
  n56 -->|Its writer's settings| n55
  n57 -->|Ships| n65
  n57 -->|Programs assembled for| n89
  n58 -->|In| n89
  n59 -->|Serves| n20
  n61 -->|Runs elsewhere| n54
  n61 -->|Its writer's settings| n60
  n62 -->|Serves| n20
  n63 -->|Ships| n61
  n63 -->|Ships| n56
  n64 -->|Serves| n20
  n66 -->|Its obligations| n51
  n66 -->|Its obligations| n62
  n66 -->|Its obligations| n52
  n66 -->|Its obligations| n59
  n66 -->|Its obligations| n64
  n67 -->|Implements| n78
  n67 -->|Depends on| n69
  n67 -->|Depends on| n77
  n68 -->|Implements| n75
  n68 -->|Depends on| n69
  n68 -->|Depends on| n77
  n69 -->|Serves| n19
  n71 -->|Serves| n19
  n72 -->|Implements| n79
  n72 -->|Depends on| n71
  n72 -->|Depends on| n81
  n73 -->|Serves| n19
  n73 -->|Implements| n79
  n73 -->|Implements| n74
  n76 -->|Serves| n19
  n76 -->|Applied by| n78
  n76 -->|Applied by| n75
  n76 -->|Applied by| n77
  n76 -->|Applied by| n67
  n76 -->|Applied by| n68
  n76 -->|Applied by| n79
  n76 -->|Applied by| n72
  n76 -->|Applied by| n82
  n76 -->|Applied by| n80
  n77 -->|Serves| n19
  n80 -->|Implements| n75
  n80 -->|Depends on| n69
  n80 -->|Depends on| n81
  n80 -->|Depends on| n70
  n80 -->|Depends on| n77
  n81 -->|Serves| n19
  n82 -->|Implements| n78
  n82 -->|Depends on| n69
  n82 -->|Depends on| n79
  n82 -->|Depends on| n81
  n82 -->|Depends on| n70
  n82 -->|Depends on| n77
  n84 -->|In| n89
  n85 -->|Serves| n20
  n86 -->|In| n89
  n87 -->|Serves| n20
  n87 -->|Applied by| n86
  n88 -->|Chooses| n24
  n88 -->|Takes| n22
  n88 -->|In| n89
  n88 -->|Serves| n18
  n90 -->|Serves| n20
  n91 -->|In| n83
  n92 -->|In| n89
  n93 -->|Serves| n20
  n93 -->|Applied by| n84
  n93 -->|Applied by| n91
  n93 -->|Applied by| n88
  n93 -->|Applied by| n92
  n95 -->|In| n50
  n95 -->|Serves| n18
  n97 -->|Serves| n18
  n97 -->|Implements| n96
  n97 -->|Implements| n98
  n99 -->|Chooses| n97
  n99 -->|In| n50
  n99 -->|Serves| n18
  n100 -->|Implements| n96
  n100 -->|Depends on| n111
  n100 -->|Depends on| n81
  n100 -->|Depends on| n71
  n101 -->|Chooses| n110
  n101 -->|In| n50
  n101 -->|Serves| n18
  n103 -->|Written in| n94
  n104 -->|Chooses| n109
  n104 -->|In| n50
  n104 -->|Serves| n18
  n105 -->|Written in| n94
  n106 -->|Serves| n18
  n106 -->|Applied by| n109
  n106 -->|Applied by| n100
  n106 -->|Applied by| n99
  n106 -->|Applied by| n104
  n107 -->|Serves| n18
  n108 -->|Serves| n18
  n108 -->|Applied by| n110
  n108 -->|Applied by| n95
  n108 -->|Applied by| n101
  n109 -->|Serves| n18
  n109 -->|Depends on| n79
  n109 -->|Depends on| n96
  n109 -->|Depends on| n71
  n109 -->|Depends on| n107
  n109 -->|Depends on| n102
  n109 -->|Depends on| n105
  n110 -->|Serves| n18
  n110 -->|Depends on| n79
  n110 -->|Depends on| n107
  n110 -->|Depends on| n26
  n110 -->|Depends on| n116
  n111 -->|Serves| n18
  n112 -->|Written in| n94
  n113 -->|Verifies| n109
  n113 -->|Verifies| n97
  n113 -->|Verifies| n73
  n113 -->|In| n50
  n113 -->|Depends on| n74
  n113 -->|Depends on| n98
  n113 -->|Depends on| n71
  n113 -->|Depends on| n107
  n113 -->|Depends on| n114
  n113 -->|Depends on| n103
  n115 -->|Verifies| n110
  n115 -->|Verifies| n73
  n115 -->|Verifies| n7
  n115 -->|In| n50
  n115 -->|Depends on| n74
  n115 -->|Depends on| n8
  n115 -->|Depends on| n107
  n115 -->|Depends on| n114
  n115 -->|Depends on| n116
  n115 -->|Depends on| n112
  n116 -->|Written in| n94
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
