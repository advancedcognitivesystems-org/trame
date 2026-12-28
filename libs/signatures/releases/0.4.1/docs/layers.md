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
  end
  subgraph scenarios["Signatures · Scenarios"]
    n34["Every way checked<br/><small>Technical choice</small>"]:::held
    n35["Git's key, as the machine has it<br/><small>Scenario</small>"]:::held
    n36["Git's key, read on the machine<br/><small>Technical choice</small>"]:::held
    n37["The key at hand, in memory<br/><small>Technical choice</small>"]:::held
    n38["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n39["On the machine<br/><small>Environment</small>"]:::neutral
    n40["Played on what a project runs<br/><small>Architecture decision</small>"]:::held
    n41["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n42["Sealed as a project would<br/><small>Technical choice</small>"]:::held
    n43["Records sealed in the project's order<br/><small>Scenario</small>"]:::held
    n44["Seals of the scenarios<br/><small>Decision</small>"]:::neutral
    n45["Signatures checked by Node.js<br/><small>Scenario</small>"]:::held
    n46["Test<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Signatures · SDLC"]
    n47["Its code verified<br/><small>Obligation</small>"]:::neutral
    n48["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n49["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n50["The next version<br/><small>Shipment</small>"]:::unknown
    n51["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n52["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n53["On npm<br/><small>Shipment</small>"]:::unknown
    n54["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n55["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n56["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n57["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n58["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n59["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n60["What it states, published<br/><small>Obligation</small>"]:::neutral
    n61["The library of signatures<br/><small>Artefact</small>"]:::unknown
    n62["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph seals["Signatures · Seals"]
    n63["Attribution<br/><small>Implementation</small>"]:::held
    n64["Attribution, checked<br/><small>Implementation</small>"]:::held
    n65["What a seal covers<br/><small>Function</small>"]:::held
    n66["What evidence is signed for<br/><small>Decision</small>"]:::neutral
    n67["Git's signing of commits<br/><small>Standard</small>"]:::neutral
    n68["Git's key for signing<br/><small>Implementation</small>"]:::held
    n69["The key at hand, in memory<br/><small>Function</small>"]:::held
    n70["The key a scenario gives<br/><small>Port</small>"]:::neutral
    n71["The checks of seals<br/><small>Port</small>"]:::neutral
    n72["Evidence sealed as its project chooses<br/><small>Architecture decision</small>"]:::held
    n73["The ways of sealing<br/><small>Vocabulary</small>"]:::neutral
    n74["Signatures<br/><small>Port</small>"]:::neutral
    n75["The key at hand<br/><small>Port</small>"]:::neutral
    n76["SSH signatures, checked<br/><small>Implementation</small>"]:::held
    n77["SSH signatures<br/><small>Standard</small>"]:::neutral
    n78["Signed by SSH key<br/><small>Implementation</small>"]:::held
  end
  subgraph taken["Signatures · What it takes"]
    n79["Browser<br/><small>Environment</small>"]:::neutral
    n80["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n81["The library's keys command<br/><small>Technical choice</small>"]:::held
    n82["Local<br/><small>Environment</small>"]:::neutral
    n83["npm<br/><small>Package</small>"]:::neutral
    n84["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n85["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n86["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph words["Signatures · Words"]
    n87["The language of the library's words<br/><small>Decision</small>"]:::neutral
  end
  subgraph workspace["Signatures · Workspace"]
    n88["Git in the scenarios<br/><small>Technical choice</small>"]:::held
    n89["What the scenarios ask of a person<br/><small>Technical choice</small>"]:::held
    n90["Each commit signed<br/><small>Standard</small>"]:::neutral
    n91["A person's workspace signs as them<br/><small>Architecture decision</small>"]:::held
    n92["The workspace signs as its person<br/><small>Function</small>"]:::held
    n93["What the scenario of the workspace checks<br/><small>Message catalog</small>"]:::neutral
    n94["A workspace as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n95["A workspace signs as its person, or says why not<br/><small>Scenario</small>"]:::held
    n96["What the library says of a person's workspace<br/><small>Message catalog</small>"]:::neutral
  end
  n1 -->|Verifies| n24
  n1 -->|Verifies| n7
  n1 -->|Verifies| n10
  n1 -->|In| n46
  n1 -->|Depends on| n24
  n1 -->|Depends on| n8
  n1 -->|Depends on| n25
  n1 -->|Depends on| n2
  n2 -->|Written in| n87
  n3 -->|In| n46
  n3 -->|Serves| n18
  n4 -->|Verifies| n24
  n4 -->|Verifies| n7
  n4 -->|Verifies| n10
  n4 -->|In| n46
  n4 -->|Depends on| n24
  n4 -->|Depends on| n8
  n4 -->|Depends on| n25
  n4 -->|Depends on| n2
  n5 -->|Chooses| n7
  n5 -->|In| n46
  n5 -->|Serves| n18
  n6 -->|Serves| n18
  n6 -->|Applied by| n3
  n6 -->|Applied by| n9
  n6 -->|Applied by| n5
  n7 -->|Serves| n18
  n7 -->|Implements| n26
  n7 -->|Implements| n8
  n9 -->|Chooses| n10
  n9 -->|In| n46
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
  n25 -->|Written in| n87
  n25 -->|Depends on| n87
  n28 -->|Implements| n26
  n28 -->|Depends on| n21
  n28 -->|Depends on| n77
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
  n34 -->|Chooses| n64
  n34 -->|Chooses| n76
  n34 -->|In| n46
  n34 -->|Serves| n19
  n35 -->|Verifies| n68
  n35 -->|In| n39
  n35 -->|Depends on| n75
  n35 -->|Depends on| n77
  n35 -->|Depends on| n41
  n36 -->|Chooses| n68
  n36 -->|In| n39
  n36 -->|Serves| n19
  n37 -->|Chooses| n69
  n37 -->|In| n46
  n37 -->|Serves| n19
  n38 -->|In| n46
  n38 -->|Serves| n19
  n40 -->|Serves| n19
  n40 -->|Applied by| n38
  n40 -->|Applied by| n42
  n40 -->|Applied by| n34
  n40 -->|Applied by| n37
  n40 -->|Applied by| n36
  n41 -->|Written in| n87
  n42 -->|Chooses| n78
  n42 -->|Chooses| n63
  n42 -->|In| n46
  n42 -->|Serves| n19
  n43 -->|Verifies| n78
  n43 -->|Verifies| n63
  n43 -->|Verifies| n64
  n43 -->|Verifies| n65
  n43 -->|Verifies| n69
  n43 -->|In| n46
  n43 -->|Depends on| n74
  n43 -->|Depends on| n71
  n43 -->|Depends on| n70
  n43 -->|Depends on| n73
  n43 -->|Depends on| n44
  n43 -->|Depends on| n41
  n45 -->|Verifies| n76
  n45 -->|Verifies| n65
  n45 -->|In| n46
  n45 -->|Depends on| n71
  n45 -->|Depends on| n73
  n45 -->|Depends on| n44
  n45 -->|Depends on| n41
  n47 -->|Serves| n20
  n48 -->|Serves| n20
  n49 -->|Serves| n20
  n49 -->|Applied by| n54
  n50 -->|Ships| n61
  n50 -->|Follows the policy| n62
  n52 -->|Runs elsewhere| n53
  n52 -->|Its writer's settings| n51
  n53 -->|Ships| n61
  n53 -->|Programs assembled for| n82
  n54 -->|In| n82
  n55 -->|Serves| n20
  n57 -->|Runs elsewhere| n50
  n57 -->|Its writer's settings| n56
  n58 -->|Serves| n20
  n59 -->|Ships| n57
  n59 -->|Ships| n52
  n60 -->|Serves| n20
  n62 -->|Its obligations| n47
  n62 -->|Its obligations| n58
  n62 -->|Its obligations| n48
  n62 -->|Its obligations| n55
  n62 -->|Its obligations| n60
  n63 -->|Implements| n74
  n63 -->|Depends on| n65
  n63 -->|Depends on| n73
  n64 -->|Implements| n71
  n64 -->|Depends on| n65
  n64 -->|Depends on| n73
  n65 -->|Serves| n19
  n67 -->|Serves| n19
  n68 -->|Implements| n75
  n68 -->|Depends on| n67
  n68 -->|Depends on| n77
  n69 -->|Serves| n19
  n69 -->|Implements| n75
  n69 -->|Implements| n70
  n72 -->|Serves| n19
  n72 -->|Applied by| n74
  n72 -->|Applied by| n71
  n72 -->|Applied by| n73
  n72 -->|Applied by| n63
  n72 -->|Applied by| n64
  n72 -->|Applied by| n75
  n72 -->|Applied by| n68
  n72 -->|Applied by| n78
  n72 -->|Applied by| n76
  n73 -->|Serves| n19
  n76 -->|Implements| n71
  n76 -->|Depends on| n65
  n76 -->|Depends on| n77
  n76 -->|Depends on| n66
  n76 -->|Depends on| n73
  n77 -->|Serves| n19
  n78 -->|Implements| n74
  n78 -->|Depends on| n65
  n78 -->|Depends on| n75
  n78 -->|Depends on| n77
  n78 -->|Depends on| n66
  n78 -->|Depends on| n73
  n80 -->|In| n82
  n81 -->|Chooses| n24
  n81 -->|Takes| n22
  n81 -->|In| n82
  n81 -->|Serves| n18
  n83 -->|Serves| n20
  n84 -->|In| n79
  n85 -->|In| n82
  n86 -->|Serves| n20
  n86 -->|Applied by| n80
  n86 -->|Applied by| n84
  n86 -->|Applied by| n81
  n86 -->|Applied by| n85
  n88 -->|In| n46
  n88 -->|Serves| n18
  n89 -->|Chooses| n92
  n89 -->|In| n46
  n89 -->|Serves| n18
  n90 -->|Serves| n18
  n91 -->|Serves| n18
  n91 -->|Applied by| n92
  n91 -->|Applied by| n88
  n91 -->|Applied by| n89
  n92 -->|Serves| n18
  n92 -->|Depends on| n75
  n92 -->|Depends on| n90
  n92 -->|Depends on| n26
  n92 -->|Depends on| n96
  n93 -->|Written in| n87
  n95 -->|Verifies| n92
  n95 -->|Verifies| n69
  n95 -->|Verifies| n7
  n95 -->|In| n46
  n95 -->|Depends on| n70
  n95 -->|Depends on| n8
  n95 -->|Depends on| n90
  n95 -->|Depends on| n94
  n95 -->|Depends on| n96
  n95 -->|Depends on| n93
  n96 -->|Written in| n87
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
