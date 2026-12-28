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
    n36["Version 0.6.0<br/><small>Release</small>"]:::neutral
  end
  subgraph scenarios["Signatures · Scenarios"]
    n37["Every way checked<br/><small>Technical choice</small>"]:::held
    n38["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n39["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n40["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n41["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n42["On the machine<br/><small>Environment</small>"]:::neutral
    n43["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n44["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n45["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n46["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n47["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n48["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n49["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n50["Its code verified<br/><small>Obligation</small>"]:::neutral
    n51["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n52["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n53["The next version<br/><small>Shipment</small>"]:::held
    n54["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n55["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n56["On npm<br/><small>Shipment</small>"]:::held
    n57["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n58["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n59["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n60["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n61["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n62["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n63["What it states, published<br/><small>Obligation</small>"]:::neutral
    n64["The library of signatures<br/><small>Artefact</small>"]:::held
    n65["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n66["Attribution<br/><small>Implementation</small>"]:::held
    n67["Attribution, checked<br/><small>Implementation</small>"]:::held
    n68["What a seal covers<br/><small>Function</small>"]:::held
    n69["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n70["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n71["Git's key for signing<br/><small>Implementation</small>"]:::held
    n72["The key at hand, in memory<br/><small>Function</small>"]:::held
    n73["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n74["The checks of seals<br/><small>Port</small>"]:::neutral
    n75["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n76["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n77["Signatures<br/><small>Port</small>"]:::neutral
    n78["The key at hand<br/><small>Port</small>"]:::neutral
    n79["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n80["SSH signatures<br/><small>Standard</small>"]:::neutral
    n81["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n82["Browser<br/><small>Environment</small>"]:::neutral
    n83["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n84["The library's keys command<br/><small>Technical choice</small>"]:::held
    n85["Local<br/><small>Environment</small>"]:::neutral
    n86["npm<br/><small>Package</small>"]:::neutral
    n87["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n88["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n89["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Signatures · Words"]
    n90["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph workspace["Signatures · Workspace"]
    n91["Git in the scenarios<br/><small>Technical choice</small>"]:::held
    n92["A person's key files<br/><small>Port</small>"]:::neutral
    n93["Key files in memory<br/><small>Function</small>"]:::held
    n94["The key files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n95["Key files in the scenarios<br/><small>Technical choice</small>"]:::held
    n96["Keys in the person's SSH directory<br/><small>Implementation</small>"]:::neutral
    n97["What the scenarios ask of a person<br/><small>Technical choice</small>"]:::held
    n98["Where a new signing key is made<br/><small>Decision</small>"]:::neutral
    n99["What the scenario of the preparation checks<br/><small>Message catalog</small>"]:::neutral
    n100["What prepares a person, in the scenarios<br/><small>Technical choice</small>"]:::held
    n101["What the library says of what a workspace lacks<br/><small>Message catalog</small>"]:::neutral
    n102["A workspace prepared to sign as its person<br/><small>Architecture decision</small>"]:::held
    n103["Each commit signed<br/><small>Standard</small>"]:::neutral
    n104["A person's workspace signs as them<br/><small>Architecture decision</small>"]:::held
    n105["What a workspace lacks to sign as its person<br/><small>Function</small>"]:::held
    n106["The workspace signs as its person<br/><small>Function</small>"]:::held
    n107["A key made by OpenSSH<br/><small>Standard</small>"]:::neutral
    n108["What the scenario of the workspace checks<br/><small>Message catalog</small>"]:::neutral
    n109["A workspace prepared to sign as its person<br/><small>Scenario</small>"]:::held
    n110["A workspace as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n111["A workspace signs as its person, or says why not<br/><small>Scenario</small>"]:::held
    n112["What the library says of a person's workspace<br/><small>Message catalog</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n49
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n90
  n3 -->|In| n49
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n49
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n49
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n49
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
  n25 -->|Written in| n90
  n25 -->|Depends on| n90
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n80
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
  n37 -->|Chooses| n67
  n37 -->|Chooses| n79
  n37 -->|In| n49
  n37 -->|Serves| n19
  n38 -->|Verifies| n71
  n38 -->|In| n42
  n38 -->|Depends on| n78
  n38 -->|Depends on| n80
  n38 -->|Depends on| n44
  n39 -->|Chooses| n71
  n39 -->|In| n42
  n39 -->|Serves| n19
  n40 -->|Chooses| n72
  n40 -->|In| n49
  n40 -->|Serves| n19
  n41 -->|In| n49
  n41 -->|Serves| n19
  n43 -->|Serves| n19
  n43 -->|Applied by| n41
  n43 -->|Applied by| n45
  n43 -->|Applied by| n37
  n43 -->|Applied by| n40
  n43 -->|Applied by| n39
  n44 -->|Written in| n90
  n45 -->|Chooses| n81
  n45 -->|Chooses| n66
  n45 -->|In| n49
  n45 -->|Serves| n19
  n46 -->|Verifies| n81
  n46 -->|Verifies| n66
  n46 -->|Verifies| n67
  n46 -->|Verifies| n68
  n46 -->|Verifies| n72
  n46 -->|In| n49
  n46 -->|Depends on| n77
  n46 -->|Depends on| n74
  n46 -->|Depends on| n73
  n46 -->|Depends on| n76
  n46 -->|Depends on| n47
  n46 -->|Depends on| n44
  n48 -->|Verifies| n79
  n48 -->|Verifies| n68
  n48 -->|In| n49
  n48 -->|Depends on| n74
  n48 -->|Depends on| n76
  n48 -->|Depends on| n47
  n48 -->|Depends on| n44
  n50 -->|Serves| n20
  n51 -->|Serves| n20
  n52 -->|Serves| n20
  n52 -->|Applied by| n57
  n53 -->|Ships| n64
  n53 -->|Follows the policy| n65
  n55 -->|Runs elsewhere| n56
  n55 -->|Its writer's settings| n54
  n56 -->|Ships| n64
  n56 -->|Programs assembled for| n85
  n57 -->|In| n85
  n58 -->|Serves| n20
  n60 -->|Runs elsewhere| n53
  n60 -->|Its writer's settings| n59
  n61 -->|Serves| n20
  n62 -->|Ships| n60
  n62 -->|Ships| n55
  n63 -->|Serves| n20
  n65 -->|Its obligations| n50
  n65 -->|Its obligations| n61
  n65 -->|Its obligations| n51
  n65 -->|Its obligations| n58
  n65 -->|Its obligations| n63
  n66 -->|Implements| n77
  n66 -->|Depends on| n68
  n66 -->|Depends on| n76
  n67 -->|Implements| n74
  n67 -->|Depends on| n68
  n67 -->|Depends on| n76
  n68 -->|Serves| n19
  n70 -->|Serves| n19
  n71 -->|Implements| n78
  n71 -->|Depends on| n70
  n71 -->|Depends on| n80
  n72 -->|Serves| n19
  n72 -->|Implements| n78
  n72 -->|Implements| n73
  n75 -->|Serves| n19
  n75 -->|Applied by| n77
  n75 -->|Applied by| n74
  n75 -->|Applied by| n76
  n75 -->|Applied by| n66
  n75 -->|Applied by| n67
  n75 -->|Applied by| n78
  n75 -->|Applied by| n71
  n75 -->|Applied by| n81
  n75 -->|Applied by| n79
  n76 -->|Serves| n19
  n79 -->|Implements| n74
  n79 -->|Depends on| n68
  n79 -->|Depends on| n80
  n79 -->|Depends on| n69
  n79 -->|Depends on| n76
  n80 -->|Serves| n19
  n81 -->|Implements| n77
  n81 -->|Depends on| n68
  n81 -->|Depends on| n78
  n81 -->|Depends on| n80
  n81 -->|Depends on| n69
  n81 -->|Depends on| n76
  n83 -->|In| n85
  n84 -->|Chooses| n24
  n84 -->|Takes| n22
  n84 -->|In| n85
  n84 -->|Serves| n18
  n86 -->|Serves| n20
  n87 -->|In| n82
  n88 -->|In| n85
  n89 -->|Serves| n20
  n89 -->|Applied by| n83
  n89 -->|Applied by| n87
  n89 -->|Applied by| n84
  n89 -->|Applied by| n88
  n91 -->|In| n49
  n91 -->|Serves| n18
  n93 -->|Serves| n18
  n93 -->|Implements| n92
  n93 -->|Implements| n94
  n95 -->|Chooses| n93
  n95 -->|In| n49
  n95 -->|Serves| n18
  n96 -->|Implements| n92
  n96 -->|Depends on| n107
  n96 -->|Depends on| n80
  n96 -->|Depends on| n70
  n97 -->|Chooses| n106
  n97 -->|In| n49
  n97 -->|Serves| n18
  n99 -->|Written in| n90
  n100 -->|Chooses| n105
  n100 -->|In| n49
  n100 -->|Serves| n18
  n101 -->|Written in| n90
  n102 -->|Serves| n18
  n102 -->|Applied by| n105
  n102 -->|Applied by| n96
  n102 -->|Applied by| n95
  n102 -->|Applied by| n100
  n103 -->|Serves| n18
  n104 -->|Serves| n18
  n104 -->|Applied by| n106
  n104 -->|Applied by| n91
  n104 -->|Applied by| n97
  n105 -->|Serves| n18
  n105 -->|Depends on| n78
  n105 -->|Depends on| n92
  n105 -->|Depends on| n70
  n105 -->|Depends on| n103
  n105 -->|Depends on| n98
  n105 -->|Depends on| n101
  n106 -->|Serves| n18
  n106 -->|Depends on| n78
  n106 -->|Depends on| n103
  n106 -->|Depends on| n26
  n106 -->|Depends on| n112
  n107 -->|Serves| n18
  n108 -->|Written in| n90
  n109 -->|Verifies| n105
  n109 -->|Verifies| n93
  n109 -->|Verifies| n72
  n109 -->|In| n49
  n109 -->|Depends on| n73
  n109 -->|Depends on| n94
  n109 -->|Depends on| n70
  n109 -->|Depends on| n103
  n109 -->|Depends on| n110
  n109 -->|Depends on| n99
  n111 -->|Verifies| n106
  n111 -->|Verifies| n72
  n111 -->|Verifies| n7
  n111 -->|In| n49
  n111 -->|Depends on| n73
  n111 -->|Depends on| n8
  n111 -->|Depends on| n103
  n111 -->|Depends on| n110
  n111 -->|Depends on| n112
  n111 -->|Depends on| n108
  n112 -->|Written in| n90
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
