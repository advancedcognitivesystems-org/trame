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
    n35["Version 0.5.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Signatures · Scenarios"]
    n36["Every way checked<br/><small>Technical choice</small>"]:::held
    n37["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n38["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n39["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n40["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n41["On the machine<br/><small>Environment</small>"]:::neutral
    n42["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n43["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n44["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n45["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n46["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n47["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n48["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n49["Its code verified<br/><small>Obligation</small>"]:::neutral
    n50["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n51["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n52["The next version<br/><small>Shipment</small>"]:::unknown
    n53["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n54["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n55["On npm<br/><small>Shipment</small>"]:::unknown
    n56["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n57["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n58["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n59["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n60["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n61["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n62["What it states, published<br/><small>Obligation</small>"]:::neutral
    n63["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n64["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n65["Attribution<br/><small>Implementation</small>"]:::held
    n66["Attribution, checked<br/><small>Implementation</small>"]:::held
    n67["What a seal covers<br/><small>Function</small>"]:::held
    n68["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n69["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n70["Git's key for signing<br/><small>Implementation</small>"]:::held
    n71["The key at hand, in memory<br/><small>Function</small>"]:::held
    n72["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n73["The checks of seals<br/><small>Port</small>"]:::neutral
    n74["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n75["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n76["Signatures<br/><small>Port</small>"]:::neutral
    n77["The key at hand<br/><small>Port</small>"]:::neutral
    n78["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n79["SSH signatures<br/><small>Standard</small>"]:::neutral
    n80["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n81["Browser<br/><small>Environment</small>"]:::neutral
    n82["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n83["The library's keys command<br/><small>Technical choice</small>"]:::held
    n84["Local<br/><small>Environment</small>"]:::neutral
    n85["npm<br/><small>Package</small>"]:::neutral
    n86["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n87["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n88["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Signatures · Words"]
    n89["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph workspace["Signatures · Workspace"]
    n90["Git in the scenarios<br/><small>Technical choice</small>"]:::held
    n91["A person's key files<br/><small>Port</small>"]:::neutral
    n92["Key files in memory<br/><small>Function</small>"]:::held
    n93["The key files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n94["Key files in the scenarios<br/><small>Technical choice</small>"]:::held
    n95["Keys in the person's SSH directory<br/><small>Implementation</small>"]:::neutral
    n96["What the scenarios ask of a person<br/><small>Technical choice</small>"]:::held
    n97["Where a new signing key is made<br/><small>Decision</small>"]:::neutral
    n98["What the scenario of the preparation checks<br/><small>Message catalog</small>"]:::neutral
    n99["What prepares a person, in the scenarios<br/><small>Technical choice</small>"]:::held
    n100["What the library says of what a workspace lacks<br/><small>Message catalog</small>"]:::neutral
    n101["A workspace prepared to sign as its person<br/><small>Architecture decision</small>"]:::held
    n102["Each commit signed<br/><small>Standard</small>"]:::neutral
    n103["A person's workspace signs as them<br/><small>Architecture decision</small>"]:::held
    n104["What a workspace lacks to sign as its person<br/><small>Function</small>"]:::held
    n105["The workspace signs as its person<br/><small>Function</small>"]:::held
    n106["A key made by OpenSSH<br/><small>Standard</small>"]:::neutral
    n107["What the scenario of the workspace checks<br/><small>Message catalog</small>"]:::neutral
    n108["A workspace prepared to sign as its person<br/><small>Scenario</small>"]:::held
    n109["A workspace as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n110["A workspace signs as its person, or says why not<br/><small>Scenario</small>"]:::held
    n111["What the library says of a person's workspace<br/><small>Message catalog</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n48
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n89
  n3 -->|In| n48
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n48
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n48
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n48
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
  n25 -->|Written in| n89
  n25 -->|Depends on| n89
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n79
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
  n36 -->|Chooses| n66
  n36 -->|Chooses| n78
  n36 -->|In| n48
  n36 -->|Serves| n19
  n37 -->|Verifies| n70
  n37 -->|In| n41
  n37 -->|Depends on| n77
  n37 -->|Depends on| n79
  n37 -->|Depends on| n43
  n38 -->|Chooses| n70
  n38 -->|In| n41
  n38 -->|Serves| n19
  n39 -->|Chooses| n71
  n39 -->|In| n48
  n39 -->|Serves| n19
  n40 -->|In| n48
  n40 -->|Serves| n19
  n42 -->|Serves| n19
  n42 -->|Applied by| n40
  n42 -->|Applied by| n44
  n42 -->|Applied by| n36
  n42 -->|Applied by| n39
  n42 -->|Applied by| n38
  n43 -->|Written in| n89
  n44 -->|Chooses| n80
  n44 -->|Chooses| n65
  n44 -->|In| n48
  n44 -->|Serves| n19
  n45 -->|Verifies| n80
  n45 -->|Verifies| n65
  n45 -->|Verifies| n66
  n45 -->|Verifies| n67
  n45 -->|Verifies| n71
  n45 -->|In| n48
  n45 -->|Depends on| n76
  n45 -->|Depends on| n73
  n45 -->|Depends on| n72
  n45 -->|Depends on| n75
  n45 -->|Depends on| n46
  n45 -->|Depends on| n43
  n47 -->|Verifies| n78
  n47 -->|Verifies| n67
  n47 -->|In| n48
  n47 -->|Depends on| n73
  n47 -->|Depends on| n75
  n47 -->|Depends on| n46
  n47 -->|Depends on| n43
  n49 -->|Serves| n20
  n50 -->|Serves| n20
  n51 -->|Serves| n20
  n51 -->|Applied by| n56
  n52 -->|Ships| n63
  n52 -->|Follows the policy| n64
  n54 -->|Runs elsewhere| n55
  n54 -->|Its writer's settings| n53
  n55 -->|Ships| n63
  n55 -->|Programs assembled for| n84
  n56 -->|In| n84
  n57 -->|Serves| n20
  n59 -->|Runs elsewhere| n52
  n59 -->|Its writer's settings| n58
  n60 -->|Serves| n20
  n61 -->|Ships| n59
  n61 -->|Ships| n54
  n62 -->|Serves| n20
  n64 -->|Its obligations| n49
  n64 -->|Its obligations| n60
  n64 -->|Its obligations| n50
  n64 -->|Its obligations| n57
  n64 -->|Its obligations| n62
  n65 -->|Implements| n76
  n65 -->|Depends on| n67
  n65 -->|Depends on| n75
  n66 -->|Implements| n73
  n66 -->|Depends on| n67
  n66 -->|Depends on| n75
  n67 -->|Serves| n19
  n69 -->|Serves| n19
  n70 -->|Implements| n77
  n70 -->|Depends on| n69
  n70 -->|Depends on| n79
  n71 -->|Serves| n19
  n71 -->|Implements| n77
  n71 -->|Implements| n72
  n74 -->|Serves| n19
  n74 -->|Applied by| n76
  n74 -->|Applied by| n73
  n74 -->|Applied by| n75
  n74 -->|Applied by| n65
  n74 -->|Applied by| n66
  n74 -->|Applied by| n77
  n74 -->|Applied by| n70
  n74 -->|Applied by| n80
  n74 -->|Applied by| n78
  n75 -->|Serves| n19
  n78 -->|Implements| n73
  n78 -->|Depends on| n67
  n78 -->|Depends on| n79
  n78 -->|Depends on| n68
  n78 -->|Depends on| n75
  n79 -->|Serves| n19
  n80 -->|Implements| n76
  n80 -->|Depends on| n67
  n80 -->|Depends on| n77
  n80 -->|Depends on| n79
  n80 -->|Depends on| n68
  n80 -->|Depends on| n75
  n82 -->|In| n84
  n83 -->|Chooses| n24
  n83 -->|Takes| n22
  n83 -->|In| n84
  n83 -->|Serves| n18
  n85 -->|Serves| n20
  n86 -->|In| n81
  n87 -->|In| n84
  n88 -->|Serves| n20
  n88 -->|Applied by| n82
  n88 -->|Applied by| n86
  n88 -->|Applied by| n83
  n88 -->|Applied by| n87
  n90 -->|In| n48
  n90 -->|Serves| n18
  n92 -->|Serves| n18
  n92 -->|Implements| n91
  n92 -->|Implements| n93
  n94 -->|Chooses| n92
  n94 -->|In| n48
  n94 -->|Serves| n18
  n95 -->|Implements| n91
  n95 -->|Depends on| n106
  n95 -->|Depends on| n79
  n95 -->|Depends on| n69
  n96 -->|Chooses| n105
  n96 -->|In| n48
  n96 -->|Serves| n18
  n98 -->|Written in| n89
  n99 -->|Chooses| n104
  n99 -->|In| n48
  n99 -->|Serves| n18
  n100 -->|Written in| n89
  n101 -->|Serves| n18
  n101 -->|Applied by| n104
  n101 -->|Applied by| n95
  n101 -->|Applied by| n94
  n101 -->|Applied by| n99
  n102 -->|Serves| n18
  n103 -->|Serves| n18
  n103 -->|Applied by| n105
  n103 -->|Applied by| n90
  n103 -->|Applied by| n96
  n104 -->|Serves| n18
  n104 -->|Depends on| n77
  n104 -->|Depends on| n91
  n104 -->|Depends on| n69
  n104 -->|Depends on| n102
  n104 -->|Depends on| n97
  n104 -->|Depends on| n100
  n105 -->|Serves| n18
  n105 -->|Depends on| n77
  n105 -->|Depends on| n102
  n105 -->|Depends on| n26
  n105 -->|Depends on| n111
  n106 -->|Serves| n18
  n107 -->|Written in| n89
  n108 -->|Verifies| n104
  n108 -->|Verifies| n92
  n108 -->|Verifies| n71
  n108 -->|In| n48
  n108 -->|Depends on| n72
  n108 -->|Depends on| n93
  n108 -->|Depends on| n69
  n108 -->|Depends on| n102
  n108 -->|Depends on| n109
  n108 -->|Depends on| n98
  n110 -->|Verifies| n105
  n110 -->|Verifies| n71
  n110 -->|Verifies| n7
  n110 -->|In| n48
  n110 -->|Depends on| n72
  n110 -->|Depends on| n8
  n110 -->|Depends on| n102
  n110 -->|Depends on| n109
  n110 -->|Depends on| n111
  n110 -->|Depends on| n107
  n111 -->|Written in| n89
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
