# Layers

*The graph in force on 28 December 2026, ordered by distance to the goals.*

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
  end
  subgraph scenarios["Signatures · Scenarios"]
    n35["Every way checked<br/><small>Technical choice</small>"]:::held
    n36["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n37["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n38["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n39["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n40["On the machine<br/><small>Environment</small>"]:::neutral
    n41["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n42["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n43["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n44["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n45["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n46["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n47["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n48["Its code verified<br/><small>Obligation</small>"]:::neutral
    n49["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n50["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n51["The next version<br/><small>Shipment</small>"]:::unknown
    n52["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n53["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n54["On npm<br/><small>Shipment</small>"]:::unknown
    n55["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n56["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n57["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n58["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n59["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n60["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n61["What it states, published<br/><small>Obligation</small>"]:::neutral
    n62["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n63["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n64["Attribution<br/><small>Implementation</small>"]:::held
    n65["Attribution, checked<br/><small>Implementation</small>"]:::held
    n66["What a seal covers<br/><small>Function</small>"]:::held
    n67["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n68["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n69["Git's key for signing<br/><small>Implementation</small>"]:::held
    n70["The key at hand, in memory<br/><small>Function</small>"]:::held
    n71["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n72["The checks of seals<br/><small>Port</small>"]:::neutral
    n73["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n74["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n75["Signatures<br/><small>Port</small>"]:::neutral
    n76["The key at hand<br/><small>Port</small>"]:::neutral
    n77["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n78["SSH signatures<br/><small>Standard</small>"]:::neutral
    n79["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n80["Browser<br/><small>Environment</small>"]:::neutral
    n81["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n82["The library's keys command<br/><small>Technical choice</small>"]:::held
    n83["Local<br/><small>Environment</small>"]:::neutral
    n84["npm<br/><small>Package</small>"]:::neutral
    n85["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n86["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n87["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Signatures · Words"]
    n88["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph workspace["Signatures · Workspace"]
    n89["Git in the scenarios<br/><small>Technical choice</small>"]:::held
    n90["A person's key files<br/><small>Port</small>"]:::neutral
    n91["Key files in memory<br/><small>Function</small>"]:::held
    n92["The key files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n93["Key files in the scenarios<br/><small>Technical choice</small>"]:::held
    n94["Keys in the person's SSH directory<br/><small>Implementation</small>"]:::neutral
    n95["What the scenarios ask of a person<br/><small>Technical choice</small>"]:::held
    n96["Where a new signing key is made<br/><small>Decision</small>"]:::neutral
    n97["What the scenario of the preparation checks<br/><small>Message catalog</small>"]:::neutral
    n98["What prepares a person, in the scenarios<br/><small>Technical choice</small>"]:::held
    n99["What the library says of what a workspace lacks<br/><small>Message catalog</small>"]:::neutral
    n100["A workspace prepared to sign as its person<br/><small>Architecture decision</small>"]:::held
    n101["Each commit signed<br/><small>Standard</small>"]:::neutral
    n102["A person's workspace signs as them<br/><small>Architecture decision</small>"]:::held
    n103["What a workspace lacks to sign as its person<br/><small>Function</small>"]:::held
    n104["The workspace signs as its person<br/><small>Function</small>"]:::held
    n105["A key made by OpenSSH<br/><small>Standard</small>"]:::neutral
    n106["What the scenario of the workspace checks<br/><small>Message catalog</small>"]:::neutral
    n107["A workspace prepared to sign as its person<br/><small>Scenario</small>"]:::held
    n108["A workspace as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n109["A workspace signs as its person, or says why not<br/><small>Scenario</small>"]:::held
    n110["What the library says of a person's workspace<br/><small>Message catalog</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n47
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n88
  n3 -->|In| n47
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n47
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n47
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n47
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
  n25 -->|Written in| n88
  n25 -->|Depends on| n88
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n78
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
  n35 -->|Chooses| n65
  n35 -->|Chooses| n77
  n35 -->|In| n47
  n35 -->|Serves| n19
  n36 -->|Verifies| n69
  n36 -->|In| n40
  n36 -->|Depends on| n76
  n36 -->|Depends on| n78
  n36 -->|Depends on| n42
  n37 -->|Chooses| n69
  n37 -->|In| n40
  n37 -->|Serves| n19
  n38 -->|Chooses| n70
  n38 -->|In| n47
  n38 -->|Serves| n19
  n39 -->|In| n47
  n39 -->|Serves| n19
  n41 -->|Serves| n19
  n41 -->|Applied by| n39
  n41 -->|Applied by| n43
  n41 -->|Applied by| n35
  n41 -->|Applied by| n38
  n41 -->|Applied by| n37
  n42 -->|Written in| n88
  n43 -->|Chooses| n79
  n43 -->|Chooses| n64
  n43 -->|In| n47
  n43 -->|Serves| n19
  n44 -->|Verifies| n79
  n44 -->|Verifies| n64
  n44 -->|Verifies| n65
  n44 -->|Verifies| n66
  n44 -->|Verifies| n70
  n44 -->|In| n47
  n44 -->|Depends on| n75
  n44 -->|Depends on| n72
  n44 -->|Depends on| n71
  n44 -->|Depends on| n74
  n44 -->|Depends on| n45
  n44 -->|Depends on| n42
  n46 -->|Verifies| n77
  n46 -->|Verifies| n66
  n46 -->|In| n47
  n46 -->|Depends on| n72
  n46 -->|Depends on| n74
  n46 -->|Depends on| n45
  n46 -->|Depends on| n42
  n48 -->|Serves| n20
  n49 -->|Serves| n20
  n50 -->|Serves| n20
  n50 -->|Applied by| n55
  n51 -->|Ships| n62
  n51 -->|Follows the policy| n63
  n53 -->|Runs elsewhere| n54
  n53 -->|Its writer's settings| n52
  n54 -->|Ships| n62
  n54 -->|Programs assembled for| n83
  n55 -->|In| n83
  n56 -->|Serves| n20
  n58 -->|Runs elsewhere| n51
  n58 -->|Its writer's settings| n57
  n59 -->|Serves| n20
  n60 -->|Ships| n58
  n60 -->|Ships| n53
  n61 -->|Serves| n20
  n63 -->|Its obligations| n48
  n63 -->|Its obligations| n59
  n63 -->|Its obligations| n49
  n63 -->|Its obligations| n56
  n63 -->|Its obligations| n61
  n64 -->|Implements| n75
  n64 -->|Depends on| n66
  n64 -->|Depends on| n74
  n65 -->|Implements| n72
  n65 -->|Depends on| n66
  n65 -->|Depends on| n74
  n66 -->|Serves| n19
  n68 -->|Serves| n19
  n69 -->|Implements| n76
  n69 -->|Depends on| n68
  n69 -->|Depends on| n78
  n70 -->|Serves| n19
  n70 -->|Implements| n76
  n70 -->|Implements| n71
  n73 -->|Serves| n19
  n73 -->|Applied by| n75
  n73 -->|Applied by| n72
  n73 -->|Applied by| n74
  n73 -->|Applied by| n64
  n73 -->|Applied by| n65
  n73 -->|Applied by| n76
  n73 -->|Applied by| n69
  n73 -->|Applied by| n79
  n73 -->|Applied by| n77
  n74 -->|Serves| n19
  n77 -->|Implements| n72
  n77 -->|Depends on| n66
  n77 -->|Depends on| n78
  n77 -->|Depends on| n67
  n77 -->|Depends on| n74
  n78 -->|Serves| n19
  n79 -->|Implements| n75
  n79 -->|Depends on| n66
  n79 -->|Depends on| n76
  n79 -->|Depends on| n78
  n79 -->|Depends on| n67
  n79 -->|Depends on| n74
  n81 -->|In| n83
  n82 -->|Chooses| n24
  n82 -->|Takes| n22
  n82 -->|In| n83
  n82 -->|Serves| n18
  n84 -->|Serves| n20
  n85 -->|In| n80
  n86 -->|In| n83
  n87 -->|Serves| n20
  n87 -->|Applied by| n81
  n87 -->|Applied by| n85
  n87 -->|Applied by| n82
  n87 -->|Applied by| n86
  n89 -->|In| n47
  n89 -->|Serves| n18
  n91 -->|Serves| n18
  n91 -->|Implements| n90
  n91 -->|Implements| n92
  n93 -->|Chooses| n91
  n93 -->|In| n47
  n93 -->|Serves| n18
  n94 -->|Implements| n90
  n94 -->|Depends on| n105
  n94 -->|Depends on| n78
  n94 -->|Depends on| n68
  n95 -->|Chooses| n104
  n95 -->|In| n47
  n95 -->|Serves| n18
  n97 -->|Written in| n88
  n98 -->|Chooses| n103
  n98 -->|In| n47
  n98 -->|Serves| n18
  n99 -->|Written in| n88
  n100 -->|Serves| n18
  n100 -->|Applied by| n103
  n100 -->|Applied by| n94
  n100 -->|Applied by| n93
  n100 -->|Applied by| n98
  n101 -->|Serves| n18
  n102 -->|Serves| n18
  n102 -->|Applied by| n104
  n102 -->|Applied by| n89
  n102 -->|Applied by| n95
  n103 -->|Serves| n18
  n103 -->|Depends on| n76
  n103 -->|Depends on| n90
  n103 -->|Depends on| n68
  n103 -->|Depends on| n101
  n103 -->|Depends on| n96
  n103 -->|Depends on| n99
  n104 -->|Serves| n18
  n104 -->|Depends on| n76
  n104 -->|Depends on| n101
  n104 -->|Depends on| n26
  n104 -->|Depends on| n110
  n105 -->|Serves| n18
  n106 -->|Written in| n88
  n107 -->|Verifies| n103
  n107 -->|Verifies| n91
  n107 -->|Verifies| n70
  n107 -->|In| n47
  n107 -->|Depends on| n71
  n107 -->|Depends on| n92
  n107 -->|Depends on| n68
  n107 -->|Depends on| n101
  n107 -->|Depends on| n108
  n107 -->|Depends on| n97
  n109 -->|Verifies| n104
  n109 -->|Verifies| n70
  n109 -->|Verifies| n7
  n109 -->|In| n47
  n109 -->|Depends on| n71
  n109 -->|Depends on| n8
  n109 -->|Depends on| n101
  n109 -->|Depends on| n108
  n109 -->|Depends on| n110
  n109 -->|Depends on| n106
  n110 -->|Written in| n88
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
