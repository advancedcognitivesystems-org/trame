# Layers

*The graph in force on 30 October 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Reservations · Access"]
    n0["The role that administers the service<br/><small>Vocabulary</small>"]:::neutral
    n1["Administrators<br/><small>Audience</small>"]:::neutral
    n2["Drivers<br/><small>Audience</small>"]:::neutral
    n3["People signed in<br/><small>Audience</small>"]:::neutral
    n4["Roles<br/><small>Vocabulary</small>"]:::neutral
    n5["Station managers<br/><small>Audience</small>"]:::neutral
    n6["Support agents<br/><small>Audience</small>"]:::neutral
  end
  subgraph api["Reservations · API"]
    n7["Cancel for a driver<br/><small>Entry point</small>"]:::held
    n8["Cancel a reservation<br/><small>Entry point</small>"]:::held
    n9["Change one's password<br/><small>Entry point</small>"]:::held
    n10["End of free cancellation<br/><small>Function</small>"]:::held
    n11["Grant a role<br/><small>Entry point</small>"]:::held
    n12["Lead time of a cancellation<br/><small>Function</small>"]:::held
    n13["Read any reservation<br/><small>Entry point</small>"]:::held
    n14["Read a reservation<br/><small>Entry point</small>"]:::held
    n15["Read a reservation at one's station<br/><small>Entry point</small>"]:::held
    n16["Sign in<br/><small>Entry point</small>"]:::held
    n17["Sign up<br/><small>Entry point</small>"]:::held
  end
  subgraph architecture["Reservations · Architecture"]
    n18["Key of a cancellation's refund<br/><small>Decision</small>"]:::neutral
    n19["Cancellation records<br/><small>Port</small>"]:::neutral
    n20["Clock<br/><small>Port</small>"]:::neutral
    n21["Effects follow the request<br/><small>Architecture decision</small>"]:::held
    n22["HTTP exposure<br/><small>Port</small>"]:::neutral
    n23["HTTP port of the API<br/><small>Decision</small>"]:::neutral
    n24["Payment provider<br/><small>Port</small>"]:::neutral
    n25["Payment log<br/><small>Port</small>"]:::neutral
    n26["A read writes nothing<br/><small>Architecture rule</small>"]:::held
    n27["Reservation reading<br/><small>Port</small>"]:::neutral
    n28["Reservations API<br/><small>Component</small>"]:::neutral
    n29["Every call to a third party is verified<br/><small>Architecture rule</small>"]:::held
    n30["Utilities do not touch the world<br/><small>Architecture rule</small>"]:::held
  end
  subgraph cancellation["Reservations · Cancellation"]
    n31["How an amount is written<br/><small>Message catalog</small>"]:::neutral
    n32["Cancel without stress<br/><small>Goal</small>"]:::neutral
    n33["Free cancellation period<br/><small>Decision</small>"]:::neutral
    n34["Idempotent payment provider<br/><small>Assumption</small>"]:::unknown
    n35["Immediate refund<br/><small>Service level objective</small>"]:::unknown
    n36["Late cancellation fee<br/><small>Decision</small>"]:::neutral
    n37["Refund on cancellation<br/><small>Requirement</small>"]:::held
    n38["Refund criteria<br/><small>Acceptance criteria</small>"]:::held
    n39["Swiss francs<br/><small>Quantity</small>"]:::neutral
  end
  subgraph committee["Product committee · 15 October 2026"]
    n40["Launch of the ultra chargers<br/><small>Amendment</small>"]:::neutral
    n41["Period for ultra chargers<br/><small>Amendment</small>"]:::neutral
    n42["Approval of the ultra period<br/><small>Approval</small>"]:::neutral
  end
  subgraph consumer["Reservations · Consumer law"]
    n43["A day ahead, a full refund<br/><small>Requirement</small>"]:::held
    n44["Criteria of a full refund a day ahead<br/><small>Acceptance criteria</small>"]:::held
    n45["Notice for a full refund<br/><small>Decision</small>"]:::neutral
  end
  subgraph data["Reservations · Data"]
    n46["A support agent's limit<br/><small>Entity</small>"]:::held
    n47["Chargers<br/><small>Vocabulary</small>"]:::neutral
    n48["The refund of a cancelled reservation<br/><small>Entity</small>"]:::held
    n49["A reservation<br/><small>Entity</small>"]:::held
    n50["Statuses of a reservation<br/><small>Vocabulary</small>"]:::neutral
  end
  subgraph infra["Reservations · Infrastructure"]
    n51["Who calls carries their limit<br/><small>Technical choice</small>"]:::held
    n52["Backup retention<br/><small>Decision</small>"]:::neutral
    n53["The caller of each request, kept by Node<br/><small>Technical choice</small>"]:::unknown
    n54["Cancellations as records<br/><small>Function</small>"]:::held
    n55["Status of a cancelled reservation<br/><small>Decision</small>"]:::neutral
    n56["Production database address<br/><small>Decision</small>"]:::neutral
    n57["Production database name<br/><small>Decision</small>"]:::neutral
    n58["Production database size<br/><small>Decision</small>"]:::neutral
    n59["Nothing to start with in production<br/><small>Technical choice</small>"]:::unknown
    n60["Local SQLite database<br/><small>Implementation</small>"]:::unknown
    n61["The first reservations outside production<br/><small>Technical choice</small>"]:::held
    n62["Passwords hashed and tokens drawn by Node<br/><small>Technical choice</small>"]:::held
    n63["Real payment provider<br/><small>Implementation</small>"]:::unknown
    n64["Node's HTTP server<br/><small>Technical choice</small>"]:::unknown
    n65["What the service keeps, as tables<br/><small>Technical choice</small>"]:::held
    n66["Local<br/><small>Environment</small>"]:::neutral
    n67["A SQLite file on the developer's machine<br/><small>Technical choice</small>"]:::unknown
    n68["Local database file<br/><small>Decision</small>"]:::neutral
    n69["Node HTTP server<br/><small>Implementation</small>"]:::unknown
    n70["The service's sessions<br/><small>Function</small>"]:::held
    n71["Production Postgres database<br/><small>Implementation</small>"]:::unknown
    n72["Production<br/><small>Environment</small>"]:::neutral
    n73["Postgres in production<br/><small>Technical choice</small>"]:::unknown
    n74["The provider's API in production<br/><small>Technical choice</small>"]:::unknown
    n75["Payment provider address<br/><small>Decision</small>"]:::neutral
    n76["The system clock elsewhere<br/><small>Technical choice</small>"]:::unknown
    n77["Reservations and cancellations as repositories over the records<br/><small>Technical choice</small>"]:::held
    n78["Reservations as records<br/><small>Function</small>"]:::held
    n79["End of a response<br/><small>Decision</small>"]:::neutral
    n80["The rules combine as deny-overrides, on relations kept here<br/><small>Technical choice</small>"]:::held
    n81["The caller kept in memory in the scenarios<br/><small>Technical choice</small>"]:::held
    n82["A stopped clock in the scenarios<br/><small>Technical choice</small>"]:::held
    n83["A SQLite database in memory for the scenarios<br/><small>Technical choice</small>"]:::held
    n84["How long a session lasts<br/><small>Decision</small>"]:::neutral
    n85["Sessions end by the machine's clock in production<br/><small>Technical choice</small>"]:::unknown
    n86["Drivers sign in with an account the service keeps<br/><small>Technical choice</small>"]:::held
    n87["Simulated payment provider<br/><small>Function</small>"]:::held
    n88["A simulated payment provider outside production<br/><small>Technical choice</small>"]:::held
    n89["References of the simulated provider<br/><small>Decision</small>"]:::neutral
    n90["Stopped clock<br/><small>Function</small>"]:::held
    n91["System clock<br/><small>Implementation</small>"]:::unknown
    n92["Test<br/><small>Environment</small>"]:::neutral
    n93["Test instant<br/><small>Decision</small>"]:::neutral
  end
  subgraph judgment["Reservations · Judgment"]
    n94["The problems the service will not leave<br/><small>Decision</small>"]:::neutral
    n95["How the service is judged<br/><small>Technical choice</small>"]:::held
    n96["What the scenario of the judgment checks<br/><small>Message catalog</small>"]:::neutral
    n97["Judged our way<br/><small>Function</small>"]:::held
    n98["The service's problems judged<br/><small>Scenario</small>"]:::held
  end
  subgraph legal["Legal"]
    n99["Legal cap on cancellation fees<br/><small>Decision</small>"]:::neutral
    n100["The cap, decided<br/><small>Amendment</small>"]:::neutral
  end
  subgraph messages["Reservations · Messages"]
    n101["Checks of who calls<br/><small>Message catalog</small>"]:::neutral
    n102["Messages of access<br/><small>Message catalog</small>"]:::neutral
    n103["Checks of the administration<br/><small>Message catalog</small>"]:::neutral
    n104["Messages of the administration<br/><small>Message catalog</small>"]:::neutral
    n105["Messages of the API<br/><small>Message catalog</small>"]:::neutral
    n106["Language<br/><small>Decision</small>"]:::neutral
    n107["Checks of what is refused<br/><small>Message catalog</small>"]:::neutral
    n108["Checks of the rules<br/><small>Message catalog</small>"]:::neutral
    n109["Messages of the rules<br/><small>Message catalog</small>"]:::neutral
    n110["Checks of the scenarios<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph people["Reservations · People"]
    n111["Karim<br/><small>Actor</small>"]:::neutral
    n112["Karim on GitHub<br/><small>Amendment</small>"]:::neutral
    n113["Léa<br/><small>Actor</small>"]:::neutral
    n114["The service's team<br/><small>Actor</small>"]:::neutral
  end
  subgraph principles["Reservations · Principles"]
    n115["The service is administered through its API<br/><small>Architecture decision</small>"]:::unknown
    n116["The service judges itself harder than the language<br/><small>Architecture decision</small>"]:::held
    n117["What the service keeps is kept in SQL<br/><small>Architecture decision</small>"]:::unknown
    n118["Who calls is known before the body<br/><small>Architecture decision</small>"]:::unknown
    n119["A cancellation refunds once<br/><small>Architecture decision</small>"]:::held
    n120["Refunds go through the provider, simulated outside production<br/><small>Architecture decision</small>"]:::unknown
    n121["What a caller may do to a reservation is ruled before the body<br/><small>Architecture decision</small>"]:::held
    n122["The service's SDLC runs with std's tooling and commands<br/><small>Architecture decision</small>"]:::unknown
    n123["Secrets stay out of the graph<br/><small>Architecture decision</small>"]:::unknown
    n124["A table starts with reservations only outside production<br/><small>Architecture decision</small>"]:::unknown
    n125["The API is served by Node<br/><small>Architecture decision</small>"]:::unknown
    n126["The time is a port<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph rules["Reservations · Rules"]
    n127["Above their limit<br/><small>Function</small>"]:::held
    n128["The words of who calls<br/><small>Decision</small>"]:::neutral
    n129["An agent's limit, carried<br/><small>Function</small>"]:::held
    n130["A manager of its station<br/><small>Function</small>"]:::held
    n131["The words of the relations<br/><small>Decision</small>"]:::neutral
    n132["Not started yet<br/><small>Function</small>"]:::held
    n133["On an ultra charger<br/><small>Function</small>"]:::held
    n134["The service's relations follow its model<br/><small>Function</small>"]:::held
    n135["The service's model of relations<br/><small>Decision</small>"]:::neutral
  end
  subgraph scenarios["Reservations · Scenarios"]
    n136["Administered through the API<br/><small>Scenario</small>"]:::held
    n137["Every reservation is refunded according to the rule<br/><small>Scenario</small>"]:::held
    n138["What guards a reservation<br/><small>Scenario</small>"]:::held
    n139["Read a reservation<br/><small>Scenario</small>"]:::held
    n140["A read never writes<br/><small>Scenario</small>"]:::held
    n141["Cancelling twice refunds only once<br/><small>Scenario</small>"]:::held
    n142["The scenarios' accounts<br/><small>Decision</small>"]:::neutral
    n143["An agent's limit, in the scenarios<br/><small>Decision</small>"]:::neutral
    n144["The scenarios' relations<br/><small>Decision</small>"]:::neutral
    n145["The root account of the scenarios<br/><small>Decision</small>"]:::neutral
    n146["Who signs in, and what they may read<br/><small>Scenario</small>"]:::held
    n147["The storage is prepared<br/><small>Scenario</small>"]:::held
    n148["Unknown reservation<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Reservations · SDLC"]
    n149["Who calls, identified<br/><small>Obligation</small>"]:::neutral
    n150["The code is verified<br/><small>Obligation</small>"]:::neutral
    n151["Commands on this machine<br/><small>Technical choice</small>"]:::unknown
    n152["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n153["Every check is signed<br/><small>Obligation</small>"]:::neutral
    n154["The service's first administrator<br/><small>Decision</small>"]:::neutral
    n155["The requirements of the goal hold<br/><small>Obligation</small>"]:::neutral
    n156["Grant a role<br/><small>Entry point</small>"]:::held
    n157["How we merge<br/><small>Decision</small>"]:::neutral
    n158["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n159["What the service keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n160["The program for a laptop<br/><small>Artefact</small>"]:::unknown
    n161["The way of this machine<br/><small>Policy</small>"]:::neutral
    n162["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n163["How a change merges<br/><small>Policy</small>"]:::neutral
    n164["Merging no longer said in the settings<br/><small>Removal</small>"]:::neutral
    n165["On a laptop<br/><small>Check</small>"]:::unknown
    n166["On staging<br/><small>Check</small>"]:::unknown
    n167["On this machine<br/><small>Shipment</small>"]:::unknown
    n168["The operators<br/><small>Role</small>"]:::neutral
    n169["Our pull requests<br/><small>Function</small>"]:::unknown
    n170["The service's root account<br/><small>Function</small>"]:::held
    n171["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n172["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n173["Prepare the root account<br/><small>Entry point</small>"]:::held
    n174["Prepare the storage<br/><small>Entry point</small>"]:::held
    n175["The program for production<br/><small>Artefact</small>"]:::unknown
    n176["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n177["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n178["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n179["Pull requests opened by the library<br/><small>Technical choice</small>"]:::unknown
    n180["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n181["Relate<br/><small>Entry point</small>"]:::held
    n182["A release<br/><small>Shipment</small>"]:::unknown
    n183["The way of a release<br/><small>Policy</small>"]:::neutral
    n184["The service's SDLC<br/><small>Component</small>"]:::neutral
    n185["The root account, in the scenarios<br/><small>Technical choice</small>"]:::held
    n186["The root account, where the service is deployed<br/><small>Technical choice</small>"]:::held
    n187["The rules hold<br/><small>Obligation</small>"]:::neutral
    n188["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n189["Secrets where the service is deployed<br/><small>Technical choice</small>"]:::unknown
    n190["Set an agent's limit<br/><small>Entry point</small>"]:::held
    n191["The service<br/><small>Artefact</small>"]:::unknown
  end
  subgraph standards["Reservations · Standards"]
    n192["API of the payment provider<br/><small>Standard</small>"]:::neutral
    n193["Paths of entry points<br/><small>Standard</small>"]:::neutral
  end
  subgraph support["Support requests"]
    n194["Ultra period requested by support<br/><small>Amendment</small>"]:::neutral
  end
  subgraph taken["Reservations · What it takes"]
    n195["Browser<br/><small>Environment</small>"]:::neutral
    n196["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n197["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n198["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Serves| n32
  n1 -->|Serves| n32
  n2 -->|Serves| n32
  n3 -->|Serves| n32
  n4 -->|Serves| n32
  n5 -->|Serves| n32
  n6 -->|Serves| n32
  n7 -->|Serves| n37
  n7 -->|Part of| n28
  n7 -->|For| n6
  n7 -->|Depends on| n27
  n7 -->|Depends on| n19
  n7 -->|Depends on| n24
  n7 -->|Depends on| n12
  n7 -->|Depends on| n37
  n7 -->|Depends on| n18
  n7 -->|Depends on| n20
  n7 -->|Depends on| n105
  n8 -->|Serves| n37
  n8 -->|Part of| n28
  n8 -->|For| n2
  n8 -->|Depends on| n27
  n8 -->|Depends on| n19
  n8 -->|Depends on| n24
  n8 -->|Depends on| n12
  n8 -->|Depends on| n37
  n8 -->|Depends on| n18
  n8 -->|Depends on| n20
  n8 -->|Depends on| n105
  n9 -->|Serves| n32
  n9 -->|Part of| n28
  n9 -->|For| n3
  n9 -->|Depends on| n104
  n10 -->|Serves| n37
  n10 -->|Depends on| n33
  n11 -->|Serves| n32
  n11 -->|Part of| n28
  n11 -->|For| n1
  n11 -->|Depends on| n4
  n11 -->|Depends on| n102
  n12 -->|Depends on| n20
  n13 -->|Serves| n32
  n13 -->|Part of| n28
  n13 -->|For| n6
  n13 -->|Depends on| n27
  n13 -->|Depends on| n10
  n13 -->|Depends on| n105
  n14 -->|Serves| n32
  n14 -->|Part of| n28
  n14 -->|For| n2
  n14 -->|Depends on| n27
  n14 -->|Depends on| n10
  n14 -->|Depends on| n105
  n15 -->|Serves| n32
  n15 -->|Part of| n28
  n15 -->|For| n5
  n15 -->|Depends on| n27
  n15 -->|Depends on| n10
  n15 -->|Depends on| n105
  n16 -->|Serves| n32
  n16 -->|Part of| n28
  n16 -->|Depends on| n102
  n17 -->|Serves| n32
  n17 -->|Part of| n28
  n17 -->|Depends on| n102
  n21 -->|Serves| n32
  n21 -->|Applied by| n26
  n21 -->|Applied by| n30
  n21 -->|Applied by| n29
  n28 -->|Depends on| n22
  n31 -->|Written in| n106
  n35 -->|Constrains| n37
  n36 -->|Capped by| n99
  n37 -->|Refines| n32
  n37 -->|Assumes| n34
  n37 -->|Depends on| n33
  n37 -->|Depends on| n36
  n38 -->|Accepts| n37
  n39 -->|Written with| n31
  n40 -->|Amends (not in force)| n37
  n41 -->|Amends| n33
  n42 -->|Approves| n41
  n43 -->|Refines| n32
  n43 -->|Constrains| n37
  n43 -->|Depends on| n45
  n44 -->|Accepts| n43
  n46 -->|Serves| n32
  n47 -->|Serves| n32
  n48 -->|Serves| n32
  n49 -->|Serves| n32
  n50 -->|Serves| n32
  n51 -->|Chooses| n129
  n51 -->|In| n92
  n51 -->|In| n66
  n51 -->|In| n72
  n53 -->|In| n66
  n53 -->|In| n72
  n54 -->|Implements| n19
  n54 -->|Depends on| n49
  n54 -->|Depends on| n48
  n54 -->|Depends on| n55
  n59 -->|In| n72
  n60 -->|Depends on| n68
  n61 -->|In| n92
  n61 -->|In| n66
  n62 -->|In| n92
  n62 -->|In| n66
  n62 -->|In| n72
  n63 -->|Implements| n24
  n63 -->|Depends on| n75
  n63 -->|Depends on| n192
  n63 -->|Depends on| n105
  n64 -->|Chooses| n69
  n64 -->|In| n92
  n64 -->|In| n66
  n64 -->|In| n72
  n65 -->|In| n92
  n65 -->|In| n66
  n65 -->|In| n72
  n67 -->|Chooses| n60
  n67 -->|In| n66
  n69 -->|Implements| n22
  n69 -->|Depends on| n23
  n69 -->|Depends on| n193
  n69 -->|Depends on| n79
  n69 -->|Depends on| n105
  n70 -->|Depends on| n84
  n71 -->|Depends on| n105
  n71 -->|Depends on| n57
  n71 -->|Depends on| n58
  n71 -->|Depends on| n52
  n71 -->|Depends on| n56
  n73 -->|Chooses| n71
  n73 -->|In| n72
  n74 -->|Chooses| n63
  n74 -->|In| n72
  n76 -->|Chooses| n91
  n76 -->|In| n66
  n76 -->|In| n72
  n77 -->|Chooses| n78
  n77 -->|Chooses| n54
  n77 -->|In| n92
  n77 -->|In| n66
  n77 -->|In| n72
  n78 -->|Implements| n27
  n78 -->|Depends on| n49
  n80 -->|Chooses| n134
  n80 -->|In| n92
  n80 -->|In| n66
  n80 -->|In| n72
  n81 -->|In| n92
  n82 -->|Chooses| n90
  n82 -->|In| n92
  n83 -->|In| n92
  n85 -->|In| n72
  n86 -->|Chooses| n70
  n86 -->|In| n92
  n86 -->|In| n66
  n86 -->|In| n72
  n87 -->|Implements| n24
  n87 -->|Implements| n25
  n87 -->|Depends on| n89
  n88 -->|Chooses| n87
  n88 -->|In| n92
  n88 -->|In| n66
  n90 -->|Implements| n20
  n90 -->|Depends on| n93
  n91 -->|Implements| n20
  n95 -->|Chooses| n97
  n95 -->|In| n92
  n96 -->|Written in| n106
  n97 -->|Serves| n32
  n97 -->|Depends on| n94
  n98 -->|Verifies| n97
  n98 -->|In| n92
  n98 -->|Depends on| n96
  n100 -->|Amends (not in force)| n99
  n101 -->|Written in| n106
  n102 -->|Written in| n106
  n103 -->|Written in| n106
  n104 -->|Written in| n106
  n105 -->|Written in| n106
  n107 -->|Written in| n106
  n108 -->|Written in| n106
  n109 -->|Written in| n106
  n110 -->|Written in| n106
  n111 -->|Serves| n32
  n112 -->|Amends| n111
  n113 -->|Serves| n32
  n114 -->|Members| n111
  n114 -->|Members| n113
  n114 -->|Serves| n32
  n115 -->|Serves| n32
  n115 -->|Applied by| n186
  n115 -->|Applied by| n189
  n115 -->|Applied by| n185
  n115 -->|Applied by| n51
  n116 -->|Serves| n32
  n116 -->|Applied by| n95
  n117 -->|Serves| n32
  n117 -->|Applied by| n65
  n117 -->|Applied by| n77
  n117 -->|Applied by| n83
  n117 -->|Applied by| n67
  n117 -->|Applied by| n73
  n118 -->|Serves| n32
  n118 -->|Applied by| n86
  n118 -->|Applied by| n62
  n118 -->|Applied by| n53
  n118 -->|Applied by| n81
  n118 -->|Applied by| n85
  n119 -->|Serves| n32
  n119 -->|Applied by| n8
  n119 -->|Applied by| n18
  n119 -->|Applied by| n141
  n120 -->|Serves| n32
  n120 -->|Applied by| n74
  n120 -->|Applied by| n88
  n121 -->|Serves| n32
  n121 -->|Applied by| n80
  n122 -->|Serves| n32
  n122 -->|Applied by| n151
  n122 -->|Applied by| n179
  n123 -->|Serves| n32
  n123 -->|Applied by| n63
  n124 -->|Serves| n32
  n124 -->|Applied by| n61
  n124 -->|Applied by| n59
  n125 -->|Serves| n32
  n125 -->|Applied by| n64
  n126 -->|Serves| n32
  n126 -->|Applied by| n82
  n126 -->|Applied by| n76
  n127 -->|Serves| n32
  n127 -->|Depends on| n27
  n127 -->|Depends on| n128
  n129 -->|Serves| n32
  n129 -->|Depends on| n46
  n129 -->|Depends on| n128
  n130 -->|Serves| n32
  n130 -->|Depends on| n131
  n132 -->|Serves| n32
  n132 -->|Depends on| n27
  n132 -->|Depends on| n20
  n133 -->|Serves| n32
  n133 -->|Depends on| n27
  n134 -->|Depends on| n135
  n136 -->|Verifies| n173
  n136 -->|Verifies| n170
  n136 -->|Verifies| n11
  n136 -->|Verifies| n9
  n136 -->|In| n92
  n136 -->|Depends on| n173
  n136 -->|Depends on| n154
  n136 -->|Depends on| n145
  n136 -->|Depends on| n142
  n136 -->|Depends on| n17
  n136 -->|Depends on| n16
  n136 -->|Depends on| n11
  n136 -->|Depends on| n9
  n136 -->|Depends on| n1
  n136 -->|Depends on| n3
  n136 -->|Depends on| n103
  n136 -->|Depends on| n107
  n137 -->|Verifies| n8
  n137 -->|Verifies| n37
  n137 -->|In| n92
  n137 -->|Depends on| n8
  n137 -->|Depends on| n37
  n137 -->|Depends on| n49
  n137 -->|Depends on| n93
  n137 -->|Depends on| n110
  n138 -->|Verifies| n15
  n138 -->|Verifies| n7
  n138 -->|Verifies| n130
  n138 -->|Verifies| n132
  n138 -->|Verifies| n133
  n138 -->|Verifies| n127
  n138 -->|Verifies| n129
  n138 -->|Verifies| n181
  n138 -->|Verifies| n190
  n138 -->|Verifies| n134
  n138 -->|In| n92
  n138 -->|Depends on| n17
  n138 -->|Depends on| n16
  n138 -->|Depends on| n156
  n138 -->|Depends on| n181
  n138 -->|Depends on| n5
  n138 -->|Depends on| n6
  n138 -->|Depends on| n15
  n138 -->|Depends on| n7
  n138 -->|Depends on| n130
  n138 -->|Depends on| n132
  n138 -->|Depends on| n133
  n138 -->|Depends on| n127
  n138 -->|Depends on| n190
  n138 -->|Depends on| n143
  n138 -->|Depends on| n103
  n138 -->|Depends on| n49
  n138 -->|Depends on| n142
  n138 -->|Depends on| n144
  n138 -->|Depends on| n148
  n138 -->|Depends on| n108
  n138 -->|Depends on| n107
  n139 -->|Verifies| n14
  n139 -->|Verifies| n10
  n139 -->|Verifies| n78
  n139 -->|In| n92
  n139 -->|Depends on| n14
  n139 -->|Depends on| n49
  n139 -->|Depends on| n33
  n139 -->|Depends on| n148
  n139 -->|Depends on| n110
  n140 -->|In| n92
  n140 -->|Depends on| n49
  n140 -->|Depends on| n55
  n140 -->|Depends on| n110
  n141 -->|Verifies| n8
  n141 -->|Verifies| n12
  n141 -->|Verifies| n54
  n141 -->|Verifies| n87
  n141 -->|Verifies| n90
  n141 -->|In| n92
  n141 -->|Depends on| n8
  n141 -->|Depends on| n25
  n141 -->|Depends on| n24
  n141 -->|Depends on| n37
  n141 -->|Depends on| n49
  n141 -->|Depends on| n93
  n141 -->|Depends on| n148
  n141 -->|Depends on| n110
  n141 -->|Depends on| n107
  n146 -->|Verifies| n17
  n146 -->|Verifies| n16
  n146 -->|Verifies| n13
  n146 -->|Verifies| n156
  n146 -->|Verifies| n70
  n146 -->|In| n92
  n146 -->|Depends on| n17
  n146 -->|Depends on| n16
  n146 -->|Depends on| n14
  n146 -->|Depends on| n13
  n146 -->|Depends on| n156
  n146 -->|Depends on| n2
  n146 -->|Depends on| n6
  n146 -->|Depends on| n49
  n146 -->|Depends on| n142
  n146 -->|Depends on| n101
  n146 -->|Depends on| n107
  n147 -->|Verifies| n174
  n147 -->|In| n92
  n147 -->|Depends on| n174
  n147 -->|Depends on| n49
  n147 -->|Depends on| n48
  n147 -->|Depends on| n110
  n149 -->|Serves| n32
  n150 -->|Serves| n32
  n151 -->|In| n66
  n152 -->|Serves| n32
  n153 -->|Serves| n32
  n155 -->|Serves| n32
  n156 -->|Serves| n32
  n156 -->|Part of| n184
  n156 -->|Depends on| n4
  n156 -->|Depends on| n102
  n158 -->|Ships| n191
  n158 -->|Follows the policy| n163
  n159 -->|Serves| n32
  n160 -->|Produced by| n28
  n160 -->|Assembled for| n66
  n161 -->|Its obligations| n150
  n161 -->|Its obligations| n187
  n161 -->|Its obligations| n159
  n162 -->|Serves| n32
  n162 -->|Applied by| n171
  n163 -->|Its obligations| n176
  n164 -->|Removes (not in force)| n177
  n165 -->|Checks| n160
  n165 -->|Signed by| n168
  n165 -->|Verifies| n60
  n166 -->|Checks| n175
  n166 -->|Signed by| n168
  n166 -->|Verifies| n69
  n166 -->|Verifies| n71
  n166 -->|Verifies| n63
  n166 -->|Verifies| n91
  n167 -->|Ships| n160
  n167 -->|Deployed by| n174
  n167 -->|Deployed by| n173
  n167 -->|Programs assembled for| n66
  n167 -->|Follows the policy| n161
  n169 -->|Serves| n32
  n169 -->|Depends on| n157
  n170 -->|Serves| n32
  n170 -->|Depends on| n154
  n171 -->|In| n66
  n172 -->|Serves| n32
  n173 -->|Serves| n32
  n173 -->|Part of| n184
  n173 -->|Depends on| n154
  n173 -->|Depends on| n104
  n174 -->|Serves| n32
  n174 -->|Part of| n184
  n174 -->|Depends on| n49
  n174 -->|Depends on| n48
  n174 -->|Depends on| n46
  n174 -->|Depends on| n105
  n175 -->|Produced by| n28
  n176 -->|Serves| n32
  n178 -->|Amends (not in force)| n177
  n179 -->|Chooses| n169
  n179 -->|In| n66
  n180 -->|Runs elsewhere| n158
  n180 -->|Its writer's settings| n177
  n181 -->|Serves| n32
  n181 -->|Part of| n184
  n181 -->|Depends on| n109
  n182 -->|Ships| n175
  n182 -->|Ships| n160
  n182 -->|Programs assembled for| n72
  n182 -->|Follows the policy| n183
  n183 -->|Its obligations| n150
  n183 -->|Its obligations| n155
  n183 -->|Its obligations| n152
  n183 -->|Its obligations| n153
  n183 -->|Its obligations| n187
  n183 -->|Its obligations| n172
  n183 -->|Its obligations| n159
  n183 -->|Its obligations| n149
  n184 -->|Deployed in| n66
  n185 -->|Chooses| n170
  n185 -->|In| n92
  n186 -->|Chooses| n170
  n186 -->|In| n66
  n186 -->|In| n72
  n187 -->|Serves| n32
  n188 -->|Ships| n180
  n189 -->|In| n66
  n189 -->|In| n72
  n190 -->|Serves| n32
  n190 -->|Part of| n184
  n190 -->|Depends on| n46
  n190 -->|Depends on| n104
  n194 -->|Amends| n33
  n196 -->|In| n66
  n197 -->|In| n195
  n198 -->|Serves| n32
  n198 -->|Applied by| n196
  n198 -->|Applied by| n197
  n7 -.->|Depends on| n132
  n7 -.->|Depends on| n133
  n7 -.->|Depends on| n127
  n15 -.->|Depends on| n130
  n38 -.->|Depends on| n33
  n46 -.->|Depends on| n39
  n48 -.->|Depends on| n49
  n48 -.->|Depends on| n39
  n49 -.->|Depends on| n47
  n49 -.->|Depends on| n39
  n49 -.->|Depends on| n50
  n41 -.-|Overlaps| n194
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n40,n41,n42,n100,n112,n164,n178,n194 stroke-dasharray:4 3
  style n40 opacity:0.5
  style n100 opacity:0.5
  style n164 opacity:0.5
  style n178 opacity:0.5
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
