# Layers

*The graph in force on 30 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph app["Poselia · The app in a browser"]
    n0["The browser's screen<br/><small>Implementation</small>"]:::unknown
    n1["The content the app carries<br/><small>Function</small>"]:::held
    n2["Colours<br/><small>Decision</small>"]:::neutral
    n3["Content carried by the app<br/><small>Technical choice</small>"]:::held
    n4["The home view<br/><small>Function</small>"]:::held
    n5["The browser's realizations<br/><small>Technical choice</small>"]:::unknown
    n6["Measures<br/><small>Decision</small>"]:::neutral
    n7["Style of the page<br/><small>Style sheet</small>"]:::neutral
    n8["Poselia's page<br/><small>Delivery</small>"]:::neutral
    n9["Names of the screen<br/><small>Decision</small>"]:::neutral
    n10["Show the home page<br/><small>Entry point</small>"]:::held
  end
  subgraph approvals["Poselia · Approvals"]
    n11["Approval of the axes of the mat<br/><small>Approval</small>"]:::neutral
    n12["Approval of the merging word leaving the settings<br/><small>Approval</small>"]:::neutral
    n13["Approval of the public stage's approval, named as a node<br/><small>Approval</small>"]:::neutral
    n14["Approval of the preview's runner, attestation and public stage<br/><small>Approval</small>"]:::neutral
    n15["Approval of the pull requests' runner<br/><small>Approval</small>"]:::neutral
  end
  subgraph architecture["Poselia · Architecture"]
    n16["Bowl<br/><small>Port</small>"]:::neutral
    n17["Bowl rung<br/><small>Port</small>"]:::neutral
    n18["Browser<br/><small>Environment</small>"]:::neutral
    n19["Content<br/><small>Port</small>"]:::neutral
    n20["Poselia in a browser<br/><small>Component</small>"]:::neutral
    n21["Screen<br/><small>Port</small>"]:::neutral
    n22["Stage<br/><small>Port</small>"]:::neutral
    n23["Test<br/><small>Environment</small>"]:::neutral
    n24["Views shown<br/><small>Port</small>"]:::neutral
  end
  subgraph body["Poselia · The body"]
    n25["The angle at a joint<br/><small>Requirement</small>"]:::held
    n26["Criteria of the angle at a joint<br/><small>Acceptance criteria</small>"]:::held
    n27["The body between two poses<br/><small>Requirement</small>"]:::held
    n28["Criteria of the body between two poses, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n29["Criteria of the body between two poses<br/><small>Acceptance criteria</small>"]:::held
    n30["Measures of the body<br/><small>Decision</small>"]:::neutral
    n31["How a foot's way is read<br/><small>Decision</small>"]:::neutral
    n32["A foot from its angles<br/><small>Function</small>"]:::held
    n33["A foot on its way<br/><small>Requirement</small>"]:::held
    n34["Criteria of a foot on its way, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n35["Criteria of a foot on its way<br/><small>Acceptance criteria</small>"]:::held
    n36["A hand on its way<br/><small>Requirement</small>"]:::held
    n37["Criteria of a hand on its way<br/><small>Acceptance criteria</small>"]:::held
    n38["A pose ready to move<br/><small>Requirement</small>"]:::held
    n39["Criteria of a pose ready to move<br/><small>Acceptance criteria</small>"]:::held
    n40["A knee kept above the mat<br/><small>Decision</small>"]:::neutral
    n41["Legs apart<br/><small>Requirement</small>"]:::held
    n42["Criteria of legs apart<br/><small>Acceptance criteria</small>"]:::held
    n43["How far a limb keeps from flat<br/><small>Decision</small>"]:::neutral
    n44["Every limb reaches<br/><small>Requirement</small>"]:::held
    n45["Criteria of every limb that reaches<br/><small>Acceptance criteria</small>"]:::held
    n46["The space of the mat<br/><small>Function</small>"]:::held
    n47["How a body moves<br/><small>Decision</small>"]:::neutral
    n48["A leg on its foot<br/><small>Requirement</small>"]:::held
    n49["Criteria of a leg on its foot, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n50["Criteria of a leg on its foot<br/><small>Acceptance criteria</small>"]:::held
    n51["The points of a rest<br/><small>Decision</small>"]:::neutral
    n52["A pose rests on what it names<br/><small>Requirement</small>"]:::held
    n53["Criteria of a pose that rests on what it names<br/><small>Acceptance criteria</small>"]:::held
    n54["Criteria of a pose that rests on what it names, for what has no side<br/><small>Acceptance criteria</small>"]:::held
    n55["The names of the sides<br/><small>Decision</small>"]:::neutral
    n56["The legs in front and behind<br/><small>Requirement</small>"]:::held
    n57["Criteria of the legs in front and behind<br/><small>Acceptance criteria</small>"]:::held
    n58["Where a spot is<br/><small>Requirement</small>"]:::held
    n59["Criteria of where a spot is<br/><small>Acceptance criteria</small>"]:::held
    n60["Where a spot of the body is<br/><small>Decision</small>"]:::neutral
    n61["A leg that steps<br/><small>Requirement</small>"]:::held
    n62["Criteria of a leg that steps, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n63["Criteria of a leg that steps<br/><small>Acceptance criteria</small>"]:::held
    n64["The heights of the body's surface<br/><small>Requirement</small>"]:::held
    n65["Criteria of the heights of the body's surface<br/><small>Acceptance criteria</small>"]:::held
    n66["Touching the floor<br/><small>Decision</small>"]:::neutral
    n67["The trunk from its angles<br/><small>Requirement</small>"]:::held
    n68["Criteria of the trunk from its angles<br/><small>Acceptance criteria</small>"]:::held
    n69["A limb reaches its end<br/><small>Requirement</small>"]:::held
    n70["Criteria of a limb that reaches its end, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n71["Criteria of a limb that reaches its end<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph composing["Poselia · Composing"]
    n72["Rising on a breath in<br/><small>Requirement</small>"]:::held
    n73["Criteria of rising on a breath in<br/><small>Acceptance criteria</small>"]:::held
    n74["A sequence composed<br/><small>Function</small>"]:::held
    n75["Names of the composer<br/><small>Decision</small>"]:::neutral
    n76["The composer<br/><small>Function</small>"]:::held
    n77["A sequence drawn by lot<br/><small>Function</small>"]:::held
    n78["What a composed practice holds<br/><small>Decision</small>"]:::neutral
    n79["Show the composer<br/><small>Function</small>"]:::held
  end
  subgraph content["Poselia · Content"]
    n80["Placeholders of a cue<br/><small>Decision</small>"]:::neutral
    n81["Languages offered<br/><small>Decision</small>"]:::neutral
    n82["Where the leading leg goes<br/><small>Requirement</small>"]:::held
    n83["Criteria of where the leading leg goes<br/><small>Acceptance criteria</small>"]:::held
    n84["The ways between levels<br/><small>Decision</small>"]:::neutral
    n85["A sequence that makes sense<br/><small>Requirement</small>"]:::held
    n86["Criteria of a sequence that makes sense<br/><small>Acceptance criteria</small>"]:::held
    n87["Poses<br/><small>Dataset</small>"]:::unknown
    n88["Sequences<br/><small>Dataset</small>"]:::unknown
    n89["How fast a voice speaks<br/><small>Decision</small>"]:::neutral
    n90["How long words take to say<br/><small>Requirement</small>"]:::held
    n91["Criteria of how long words take to say<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph drawing["Poselia · Drawings"]
    n92["Frame of a drawing<br/><small>Decision</small>"]:::neutral
    n93["Parts of a drawing<br/><small>Decision</small>"]:::neutral
    n94["The drawing of a pose<br/><small>Function</small>"]:::held
    n95["The body of a pose<br/><small>Function</small>"]:::held
  end
  subgraph language["Poselia · Language"]
    n96["The app's language<br/><small>Function</small>"]:::held
    n97["English<br/><small>Decision</small>"]:::neutral
    n98["French<br/><small>Decision</small>"]:::neutral
    n99["Words of the interface<br/><small>Function</small>"]:::held
    n100["Names of the preferences<br/><small>Decision</small>"]:::neutral
    n101["A text in the app's language<br/><small>Function</small>"]:::held
    n102["Words in English<br/><small>Message catalog</small>"]:::neutral
    n103["Words in French<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph marks["Poselia · Landmarks"]
    n104["How landmarks are drawn<br/><small>Decision</small>"]:::neutral
    n105["A landmark on the body<br/><small>Requirement</small>"]:::held
    n106["Criteria of a landmark on the body<br/><small>Acceptance criteria</small>"]:::held
    n107["Criteria of a landmark on the body, for its lines<br/><small>Acceptance criteria</small>"]:::held
    n108["The landmarks of a pose<br/><small>Function</small>"]:::held
    n109["When the landmarks are drawn<br/><small>Decision</small>"]:::neutral
  end
  subgraph packages["Poselia · Packages"]
    n110["Continuous integration<br/><small>Package</small>"]:::neutral
    n111["Data<br/><small>Package</small>"]:::neutral
    n112["Geometry<br/><small>Package</small>"]:::neutral
    n113["GitHub<br/><small>Package</small>"]:::neutral
    n114["The judgment<br/><small>Package</small>"]:::neutral
    n115["Trame<br/><small>Package</small>"]:::neutral
    n116["The questions of the machine<br/><small>Package</small>"]:::neutral
    n117["The people of the repository<br/><small>Package</small>"]:::neutral
    n118["Signatures<br/><small>Package</small>"]:::neutral
    n119["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n120["How a movement eases<br/><small>Decision</small>"]:::neutral
    n121["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n122["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n123["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n124["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n125["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n126["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n127["How full the lungs are<br/><small>Requirement</small>"]:::held
    n128["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n129["Where a practice is<br/><small>Requirement</small>"]:::held
    n130["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n131["The moment of a practice<br/><small>Function</small>"]:::held
    n132["Names of the player<br/><small>Decision</small>"]:::neutral
    n133["Play a practice<br/><small>Function</small>"]:::held
    n134["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n135["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n136["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n137["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n138["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n139["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n140["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n141["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n142["The breath of a moment<br/><small>Requirement</small>"]:::held
    n143["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n144["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n145["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n146["The language of the app<br/><small>Requirement</small>"]:::held
    n147["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n148["Criteria of the language of the app, when nothing is offered<br/><small>Acceptance criteria</small>"]:::held
    n149["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n150["In the person's language<br/><small>Goal</small>"]:::neutral
    n151["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n152["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n153["At the edges<br/><small>Scenario</small>"]:::held
    n154["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n155["What was composed stays<br/><small>Scenario</small>"]:::held
    n156["What the scenarios check of the landmarks, decided otherwise<br/><small>Message catalog</small>"]:::neutral
    n157["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n158["Cases at the edges<br/><small>Decision</small>"]:::neutral
    n159["What the scenarios check at the edges<br/><small>Message catalog</small>"]:::neutral
    n160["The device's languages, given<br/><small>Function</small>"]:::held
    n161["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n162["Holding the poses<br/><small>Scenario</small>"]:::held
    n163["The language of the home page<br/><small>Scenario</small>"]:::held
    n164["The app in memory<br/><small>Technical choice</small>"]:::held
    n165["Landmarks where nobody wants them<br/><small>Scenario</small>"]:::held
    n166["Learning a sequence<br/><small>Scenario</small>"]:::held
    n167["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n168["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n169["A bowl that counts<br/><small>Function</small>"]:::held
    n170["A screen that records<br/><small>Function</small>"]:::held
    n171["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n172["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n173["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n174["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n175["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n176["After the preview<br/><small>Obligation</small>"]:::neutral
    n177["After the public version<br/><small>Obligation</small>"]:::neutral
    n178["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n179["Approved for the public<br/><small>Check</small>"]:::unknown
    n180["What a run on GitHub recorded, brought back<br/><small>Technical choice</small>"]:::unknown
    n181["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n182["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n183["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n184["The content, reviewed<br/><small>Review</small>"]:::unknown
    n185["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n186["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n187["What the environment's scenario checks<br/><small>Message catalog</small>"]:::neutral
    n188["The environment, as decided<br/><small>Function</small>"]:::held
    n189["What the scenarios of the public environment check at the edges<br/><small>Message catalog</small>"]:::neutral
    n190["What GitHub does at the edges, in the scenarios<br/><small>Decision</small>"]:::neutral
    n191["The public environment, set<br/><small>Shipment</small>"]:::unknown
    n192["What the environment's programs say<br/><small>Message catalog</small>"]:::neutral
    n193["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n194["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n195["A machine<br/><small>Environment</small>"]:::neutral
    n196["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
    n197["The machine is asked first<br/><small>Architecture decision</small>"]:::unknown
    n198["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n199["How a change merges<br/><small>Policy</small>"]:::neutral
    n200["Merging no longer said in the settings<br/><small>Removal</small>"]:::neutral
    n201["On a phone<br/><small>Check</small>"]:::unknown
    n202["On the machine<br/><small>Technical choice</small>"]:::unknown
    n203["On the repository's site<br/><small>Shipment</small>"]:::unknown
    n204["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n205["Open the page<br/><small>Entry point</small>"]:::held
    n206["Where Poselia's runs are brought back from<br/><small>Function</small>"]:::unknown
    n207["The machines Poselia is shipped from<br/><small>Decision</small>"]:::neutral
    n208["What the machine runs, for Poselia<br/><small>Function</small>"]:::unknown
    n209["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n210["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n211["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n212["How the page is opened<br/><small>Decision</small>"]:::neutral
    n213["The page opens<br/><small>Check</small>"]:::unknown
    n214["What the page is asked<br/><small>Function</small>"]:::held
    n215["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n216["Place the page<br/><small>Entry point</small>"]:::held
    n217["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n218["Poselia's repository<br/><small>Decision</small>"]:::neutral
    n219["Poselia moved with Trame<br/><small>Amendment</small>"]:::neutral
    n220["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n221["A preview<br/><small>Shipment</small>"]:::unknown
    n222["The way of a preview<br/><small>Policy</small>"]:::neutral
    n223["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n224["D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia<br/><small>Amendment</small>"]:::neutral
    n225["The approval of the public version, named as a node<br/><small>Amendment</small>"]:::neutral
    n226["The preview's script<br/><small>Artefact</small>"]:::held
    n227["The preview's workflow<br/><small>Artefact</small>"]:::held
    n228["The product holds<br/><small>Obligation</small>"]:::neutral
    n229["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n230["Where the public version is shipped from on GitHub<br/><small>Decision</small>"]:::neutral
    n231["The public environment, read<br/><small>Check</small>"]:::unknown
    n232["The way of a public version<br/><small>Policy</small>"]:::neutral
    n233["A public version<br/><small>Shipment</small>"]:::unknown
    n234["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n235["Who publishes Poselia<br/><small>Role</small>"]:::neutral
    n236["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n237["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n238["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n239["Read the public environment<br/><small>Entry point</small>"]:::held
    n240["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n241["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n242["The evidence of a run on GitHub comes back<br/><small>Architecture decision</small>"]:::unknown
    n243["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n244["What the scenarios of the SDLC check at the edges<br/><small>Message catalog</small>"]:::neutral
    n245["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n246["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n247["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n248["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n249["Where the page is served<br/><small>Decision</small>"]:::neutral
    n250["Set the public environment<br/><small>Entry point</small>"]:::held
    n251["The way of a setting<br/><small>Policy</small>"]:::neutral
    n252["The public environment is set as decided<br/><small>Scenario</small>"]:::held
    n253["The way of the site<br/><small>Policy</small>"]:::neutral
    n254["A teacher who practises<br/><small>Role</small>"]:::neutral
    n255["Poselia<br/><small>Artefact</small>"]:::unknown
    n256["What the machine must have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n257["A phase set by the person<br/><small>Requirement</small>"]:::held
    n258["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n259["The person's breath, kept<br/><small>Entity</small>"]:::held
    n260["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n261["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n262["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n263["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n264["The landmarks the person chose<br/><small>Function</small>"]:::held
    n265["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n266["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n267["Criteria of a breath measured by tapping, with one breath out less<br/><small>Acceptance criteria</small>"]:::held
    n268["The person's breath<br/><small>Function</small>"]:::held
    n269["Names of the settings<br/><small>Decision</small>"]:::neutral
    n270["The settings view<br/><small>Function</small>"]:::held
    n271["Show the settings<br/><small>Function</small>"]:::held
    n272["Tapping<br/><small>Decision</small>"]:::neutral
    n273["The voice the person chose<br/><small>Function</small>"]:::held
    n274["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n275["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n276["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n277["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n278["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n279["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n280["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n281["Light of the stage<br/><small>Decision</small>"]:::neutral
    n282["Views of the stage<br/><small>Decision</small>"]:::neutral
    n283["three.js<br/><small>Package</small>"]:::held
    n284["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n285["commands<br/><small>Package</small>"]:::neutral
    n286["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n287["documents<br/><small>Package</small>"]:::neutral
    n288["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n289["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n21
  n0 -->|Depends on| n9
  n0 -->|Depends on| n93
  n0 -->|Depends on| n132
  n0 -->|Depends on| n269
  n0 -->|Depends on| n75
  n0 -->|Depends on| n22
  n1 -->|Implements| n19
  n1 -->|Depends on| n87
  n1 -->|Depends on| n88
  n3 -->|Chooses| n1
  n3 -->|In| n18
  n3 -->|In| n23
  n4 -->|Serves| n152
  n4 -->|Serves| n150
  n4 -->|Depends on| n99
  n4 -->|Depends on| n96
  n4 -->|Depends on| n101
  n4 -->|Depends on| n81
  n4 -->|Depends on| n80
  n4 -->|Depends on| n94
  n4 -->|Depends on| n95
  n5 -->|Chooses| n0
  n5 -->|Chooses| n278
  n5 -->|Chooses| n276
  n5 -->|In| n18
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n94
  n7 -->|Styles| n131
  n7 -->|Styles| n270
  n7 -->|Styles| n76
  n8 -->|Delivers| n20
  n8 -->|For| n18
  n8 -->|Written in| n98
  n8 -->|Styled by| n7
  n8 -->|Serves| n152
  n10 -->|Serves| n152
  n10 -->|Part of| n20
  n10 -->|Depends on| n21
  n10 -->|Depends on| n19
  n10 -->|Depends on| n4
  n10 -->|Depends on| n96
  n10 -->|Depends on| n133
  n10 -->|Depends on| n271
  n10 -->|Depends on| n268
  n10 -->|Depends on| n79
  n10 -->|Depends on| n78
  n11 -->|Approves| n277
  n12 -->|Approves| n200
  n13 -->|Approves| n225
  n14 -->|Approves| n224
  n15 -->|Approves| n237
  n20 -->|Deployed in| n18
  n25 -->|Refines| n152
  n25 -->|Depends on| n46
  n26 -->|Accepts| n25
  n27 -->|Refines| n152
  n27 -->|Depends on| n30
  n27 -->|Depends on| n47
  n27 -->|Depends on| n46
  n27 -->|Depends on| n67
  n27 -->|Depends on| n32
  n27 -->|Depends on| n61
  n27 -->|Depends on| n33
  n27 -->|Depends on| n48
  n27 -->|Depends on| n36
  n27 -->|Depends on| n69
  n28 -->|Accepts| n27
  n29 -->|Accepts| n27
  n32 -->|Serves| n152
  n32 -->|Depends on| n30
  n32 -->|Depends on| n47
  n32 -->|Depends on| n46
  n33 -->|Refines| n152
  n33 -->|Depends on| n47
  n33 -->|Depends on| n46
  n33 -->|Depends on| n31
  n34 -->|Accepts| n33
  n35 -->|Accepts| n33
  n36 -->|Refines| n152
  n36 -->|Depends on| n47
  n36 -->|Depends on| n46
  n37 -->|Accepts| n36
  n38 -->|Refines| n152
  n38 -->|Depends on| n67
  n38 -->|Depends on| n46
  n38 -->|Depends on| n55
  n39 -->|Accepts| n38
  n41 -->|Refines| n152
  n42 -->|Accepts| n41
  n44 -->|Refines| n152
  n44 -->|Refines| n145
  n44 -->|Depends on| n38
  n44 -->|Depends on| n27
  n45 -->|Accepts| n44
  n46 -->|Serves| n152
  n48 -->|Refines| n152
  n48 -->|Depends on| n30
  n48 -->|Depends on| n47
  n48 -->|Depends on| n46
  n48 -->|Depends on| n32
  n48 -->|Depends on| n69
  n48 -->|Depends on| n40
  n49 -->|Accepts| n48
  n50 -->|Accepts| n48
  n52 -->|Refines| n152
  n52 -->|Refines| n145
  n52 -->|Depends on| n38
  n52 -->|Depends on| n27
  n52 -->|Depends on| n64
  n52 -->|Depends on| n51
  n52 -->|Depends on| n55
  n52 -->|Depends on| n66
  n53 -->|Accepts| n52
  n54 -->|Accepts| n52
  n56 -->|Refines| n152
  n56 -->|Depends on| n55
  n57 -->|Accepts| n56
  n58 -->|Refines| n152
  n58 -->|Depends on| n46
  n58 -->|Depends on| n60
  n58 -->|Depends on| n55
  n59 -->|Accepts| n58
  n61 -->|Refines| n152
  n61 -->|Depends on| n30
  n61 -->|Depends on| n46
  n61 -->|Depends on| n69
  n62 -->|Accepts| n61
  n63 -->|Accepts| n61
  n64 -->|Refines| n152
  n64 -->|Depends on| n30
  n64 -->|Depends on| n46
  n64 -->|Depends on| n55
  n65 -->|Accepts| n64
  n67 -->|Refines| n152
  n67 -->|Depends on| n30
  n67 -->|Depends on| n46
  n68 -->|Accepts| n67
  n69 -->|Refines| n152
  n69 -->|Depends on| n46
  n69 -->|Depends on| n43
  n70 -->|Accepts| n69
  n71 -->|Accepts| n69
  n72 -->|Refines| n152
  n72 -->|Depends on| n38
  n72 -->|Depends on| n27
  n72 -->|Depends on| n46
  n73 -->|Accepts| n72
  n74 -->|Serves| n152
  n74 -->|Depends on| n72
  n74 -->|Depends on| n82
  n74 -->|Depends on| n41
  n74 -->|Depends on| n103
  n74 -->|Depends on| n102
  n76 -->|Serves| n152
  n76 -->|Depends on| n99
  n76 -->|Depends on| n96
  n76 -->|Depends on| n101
  n76 -->|Depends on| n94
  n76 -->|Depends on| n95
  n76 -->|Depends on| n85
  n76 -->|Depends on| n82
  n77 -->|Serves| n152
  n77 -->|Depends on| n84
  n77 -->|Depends on| n85
  n79 -->|Serves| n152
  n79 -->|Depends on| n21
  n79 -->|Depends on| n76
  n79 -->|Depends on| n77
  n79 -->|Depends on| n74
  n79 -->|Depends on| n78
  n79 -->|Depends on| n133
  n82 -->|Refines| n152
  n83 -->|Accepts| n82
  n85 -->|Refines| n152
  n85 -->|Depends on| n84
  n86 -->|Accepts| n85
  n87 -->|Languages offered| n81
  n87 -->|Serves| n152
  n88 -->|Languages offered| n81
  n88 -->|Serves| n152
  n90 -->|Refines| n152
  n90 -->|Depends on| n89
  n91 -->|Accepts| n90
  n94 -->|Serves| n152
  n94 -->|Depends on| n30
  n94 -->|Depends on| n92
  n94 -->|Depends on| n93
  n95 -->|Serves| n152
  n95 -->|Depends on| n38
  n95 -->|Depends on| n27
  n96 -->|Serves| n150
  n96 -->|Depends on| n81
  n96 -->|Depends on| n146
  n96 -->|Depends on| n100
  n99 -->|Serves| n150
  n99 -->|Depends on| n103
  n99 -->|Depends on| n102
  n99 -->|Depends on| n96
  n101 -->|Serves| n150
  n101 -->|Depends on| n99
  n101 -->|Depends on| n96
  n102 -->|Written in| n97
  n102 -->|Translates| n103
  n103 -->|Written in| n98
  n105 -->|Refines| n152
  n105 -->|Depends on| n46
  n105 -->|Depends on| n58
  n105 -->|Depends on| n25
  n105 -->|Depends on| n104
  n105 -->|Depends on| n60
  n106 -->|Accepts| n105
  n107 -->|Accepts| n105
  n108 -->|Serves| n152
  n108 -->|Depends on| n105
  n108 -->|Depends on| n99
  n108 -->|Depends on| n101
  n110 -->|Serves| n152
  n111 -->|Serves| n152
  n112 -->|Serves| n152
  n113 -->|Serves| n152
  n114 -->|Serves| n152
  n115 -->|Serves| n152
  n116 -->|Serves| n152
  n117 -->|Serves| n152
  n118 -->|Serves| n152
  n119 -->|Serves| n152
  n121 -->|Refines| n144
  n121 -->|Depends on| n90
  n122 -->|Accepts| n121
  n123 -->|Refines| n144
  n123 -->|Depends on| n120
  n124 -->|Accepts| n123
  n125 -->|Refines| n144
  n126 -->|Accepts| n125
  n127 -->|Refines| n144
  n128 -->|Accepts| n127
  n129 -->|Refines| n144
  n130 -->|Accepts| n129
  n131 -->|Serves| n152
  n131 -->|Serves| n144
  n131 -->|Depends on| n129
  n131 -->|Depends on| n123
  n131 -->|Depends on| n127
  n131 -->|Depends on| n27
  n131 -->|Depends on| n108
  n131 -->|Depends on| n56
  n131 -->|Depends on| n109
  n131 -->|Depends on| n99
  n131 -->|Depends on| n96
  n131 -->|Depends on| n101
  n131 -->|Depends on| n80
  n133 -->|Serves| n152
  n133 -->|Depends on| n21
  n133 -->|Depends on| n16
  n133 -->|Depends on| n273
  n133 -->|Depends on| n264
  n133 -->|Depends on| n134
  n133 -->|Depends on| n131
  n133 -->|Depends on| n99
  n133 -->|Depends on| n96
  n133 -->|Depends on| n101
  n133 -->|Depends on| n282
  n134 -->|Serves| n152
  n134 -->|Serves| n144
  n134 -->|Depends on| n142
  n134 -->|Depends on| n38
  n134 -->|Depends on| n125
  n134 -->|Depends on| n121
  n135 -->|Serves| n144
  n135 -->|Applied by| n142
  n135 -->|Applied by| n125
  n136 -->|Serves| n145
  n136 -->|Applied by| n87
  n136 -->|Applied by| n19
  n136 -->|Applied by| n3
  n137 -->|Serves| n144
  n137 -->|Applied by| n263
  n138 -->|Serves| n150
  n138 -->|Applied by| n81
  n138 -->|Applied by| n146
  n139 -->|Serves| n152
  n139 -->|Applied by| n20
  n139 -->|Applied by| n8
  n139 -->|Applied by| n213
  n139 -->|Applied by| n5
  n140 -->|Serves| n152
  n140 -->|Applied by| n164
  n141 -->|Serves| n152
  n141 -->|Applied by| n151
  n141 -->|Applied by| n133
  n142 -->|Refines| n144
  n142 -->|Depends on| n149
  n143 -->|Accepts| n142
  n146 -->|Refines| n150
  n147 -->|Accepts| n146
  n148 -->|Accepts| n146
  n153 -->|Verifies| n4
  n153 -->|Verifies| n101
  n153 -->|Verifies| n99
  n153 -->|Verifies| n76
  n153 -->|Verifies| n134
  n153 -->|Verifies| n131
  n153 -->|Verifies| n74
  n153 -->|Verifies| n273
  n153 -->|Verifies| n270
  n153 -->|Verifies| n46
  n153 -->|In| n23
  n153 -->|Depends on| n4
  n153 -->|Depends on| n101
  n153 -->|Depends on| n99
  n153 -->|Depends on| n46
  n153 -->|Depends on| n76
  n153 -->|Depends on| n134
  n153 -->|Depends on| n131
  n153 -->|Depends on| n74
  n153 -->|Depends on| n273
  n153 -->|Depends on| n270
  n153 -->|Depends on| n85
  n153 -->|Depends on| n87
  n153 -->|Depends on| n88
  n153 -->|Depends on| n78
  n153 -->|Depends on| n158
  n153 -->|Depends on| n80
  n153 -->|Depends on| n98
  n153 -->|Depends on| n102
  n153 -->|Depends on| n103
  n153 -->|Depends on| n159
  n154 -->|Verifies| n134
  n154 -->|Verifies| n131
  n154 -->|Verifies| n133
  n154 -->|Verifies| n27
  n154 -->|Verifies| n64
  n154 -->|Verifies| n61
  n154 -->|Verifies| n48
  n154 -->|Verifies| n36
  n154 -->|Verifies| n33
  n154 -->|Verifies| n46
  n154 -->|Verifies| n38
  n154 -->|Verifies| n67
  n154 -->|Verifies| n69
  n154 -->|Verifies| n32
  n154 -->|In| n23
  n154 -->|Depends on| n10
  n154 -->|Depends on| n24
  n154 -->|Depends on| n173
  n154 -->|Depends on| n64
  n154 -->|Depends on| n66
  n154 -->|Depends on| n47
  n154 -->|Depends on| n102
  n154 -->|Depends on| n171
  n155 -->|Verifies| n79
  n155 -->|Verifies| n10
  n155 -->|In| n23
  n155 -->|Depends on| n10
  n155 -->|Depends on| n24
  n155 -->|Depends on| n161
  n155 -->|Depends on| n159
  n156 -->|Written in| n97
  n157 -->|Verifies| n77
  n157 -->|Verifies| n74
  n157 -->|Verifies| n85
  n157 -->|Verifies| n82
  n157 -->|Verifies| n72
  n157 -->|Verifies| n134
  n157 -->|Verifies| n131
  n157 -->|In| n23
  n157 -->|Depends on| n77
  n157 -->|Depends on| n74
  n157 -->|Depends on| n134
  n157 -->|Depends on| n131
  n157 -->|Depends on| n87
  n157 -->|Depends on| n85
  n157 -->|Depends on| n64
  n157 -->|Depends on| n66
  n157 -->|Depends on| n47
  n157 -->|Depends on| n161
  n157 -->|Depends on| n171
  n159 -->|Written in| n97
  n160 -->|Depends on| n172
  n162 -->|Verifies| n79
  n162 -->|Verifies| n76
  n162 -->|Verifies| n77
  n162 -->|Verifies| n74
  n162 -->|Verifies| n133
  n162 -->|Verifies| n134
  n162 -->|Verifies| n131
  n162 -->|Verifies| n125
  n162 -->|Verifies| n121
  n162 -->|Verifies| n273
  n162 -->|Verifies| n169
  n162 -->|In| n23
  n162 -->|Depends on| n10
  n162 -->|Depends on| n24
  n162 -->|Depends on| n17
  n162 -->|Depends on| n78
  n162 -->|Depends on| n161
  n162 -->|Depends on| n47
  n162 -->|Depends on| n102
  n162 -->|Depends on| n171
  n163 -->|Verifies| n10
  n163 -->|Verifies| n4
  n163 -->|Verifies| n96
  n163 -->|Verifies| n99
  n163 -->|Verifies| n94
  n163 -->|Verifies| n95
  n163 -->|Verifies| n1
  n163 -->|Verifies| n160
  n163 -->|Verifies| n170
  n163 -->|In| n23
  n163 -->|Depends on| n10
  n163 -->|Depends on| n24
  n163 -->|Depends on| n100
  n163 -->|Depends on| n97
  n163 -->|Depends on| n98
  n163 -->|Depends on| n102
  n163 -->|Depends on| n103
  n163 -->|Depends on| n171
  n163 -->|Depends on| n87
  n163 -->|Depends on| n88
  n164 -->|Chooses| n170
  n164 -->|Chooses| n169
  n164 -->|Chooses| n160
  n164 -->|In| n23
  n165 -->|Verifies| n131
  n165 -->|Verifies| n133
  n165 -->|In| n23
  n165 -->|Decides for itself| n109
  n165 -->|Depends on| n10
  n165 -->|Depends on| n24
  n165 -->|Depends on| n161
  n165 -->|Depends on| n102
  n165 -->|Depends on| n156
  n166 -->|Verifies| n10
  n166 -->|Verifies| n133
  n166 -->|Verifies| n134
  n166 -->|Verifies| n131
  n166 -->|Verifies| n108
  n166 -->|Verifies| n105
  n166 -->|Verifies| n264
  n166 -->|In| n23
  n166 -->|Depends on| n10
  n166 -->|Depends on| n24
  n166 -->|Depends on| n78
  n166 -->|Depends on| n161
  n166 -->|Depends on| n102
  n166 -->|Depends on| n171
  n166 -->|Depends on| n87
  n166 -->|Depends on| n100
  n167 -->|Verifies| n271
  n167 -->|Verifies| n270
  n167 -->|Verifies| n268
  n167 -->|Verifies| n273
  n167 -->|Verifies| n265
  n167 -->|Verifies| n257
  n167 -->|Verifies| n10
  n167 -->|In| n23
  n167 -->|Depends on| n10
  n167 -->|Depends on| n24
  n167 -->|Depends on| n268
  n167 -->|Depends on| n174
  n167 -->|Depends on| n102
  n167 -->|Depends on| n171
  n168 -->|Verifies| n133
  n168 -->|Verifies| n134
  n168 -->|Verifies| n131
  n168 -->|Verifies| n10
  n168 -->|In| n23
  n168 -->|Depends on| n10
  n168 -->|Depends on| n24
  n168 -->|Depends on| n173
  n168 -->|Depends on| n102
  n168 -->|Depends on| n97
  n168 -->|Depends on| n171
  n169 -->|Implements| n16
  n169 -->|Implements| n17
  n170 -->|Implements| n21
  n170 -->|Implements| n24
  n171 -->|Written in| n97
  n176 -->|Serves| n152
  n177 -->|Serves| n152
  n178 -->|Serves| n152
  n179 -->|Checks| n211
  n179 -->|Signed by| n235
  n180 -->|Chooses| n206
  n180 -->|In| n195
  n182 -->|Serves| n152
  n183 -->|Serves| n152
  n184 -->|Reviews| n87
  n184 -->|Reviews| n88
  n184 -->|By the role| n254
  n185 -->|Serves| n145
  n186 -->|Serves| n152
  n187 -->|Written in| n97
  n188 -->|Serves| n152
  n188 -->|Depends on| n230
  n188 -->|Depends on| n235
  n189 -->|Written in| n97
  n191 -->|Requires| n231
  n191 -->|Deployed by| n250
  n191 -->|Programs assembled for| n195
  n191 -->|Follows the policy| n251
  n192 -->|Written in| n97
  n193 -->|Ships| n255
  n193 -->|Follows the policy| n199
  n194 -->|Serves| n152
  n196 -->|Verifies| n208
  n197 -->|Serves| n152
  n197 -->|Applied by| n256
  n197 -->|Applied by| n196
  n198 -->|Serves| n152
  n198 -->|Applied by| n209
  n199 -->|Its obligations| n234
  n200 -->|Removes| n236
  n201 -->|Checks| n211
  n201 -->|Signed by| n215
  n201 -->|Verifies| n276
  n202 -->|In| n195
  n203 -->|Ships| n211
  n203 -->|Programs assembled for| n195
  n203 -->|Follows the policy| n253
  n204 -->|Verifies| n205
  n204 -->|Verifies| n214
  n204 -->|In| n23
  n204 -->|Depends on| n205
  n204 -->|Depends on| n211
  n204 -->|Depends on| n214
  n204 -->|Depends on| n248
  n204 -->|Depends on| n81
  n204 -->|Depends on| n247
  n204 -->|Depends on| n243
  n204 -->|Depends on| n244
  n205 -->|Serves| n152
  n205 -->|Part of| n220
  n205 -->|Depends on| n211
  n205 -->|Depends on| n81
  n205 -->|Depends on| n214
  n205 -->|Depends on| n212
  n205 -->|Depends on| n248
  n206 -->|Serves| n152
  n206 -->|Depends on| n218
  n208 -->|Depends on| n207
  n209 -->|In| n195
  n210 -->|Serves| n152
  n211 -->|Produced by| n8
  n213 -->|Checks| n211
  n213 -->|Run by| n205
  n213 -->|Verifies| n0
  n213 -->|Verifies| n278
  n214 -->|Serves| n152
  n214 -->|Depends on| n9
  n214 -->|Depends on| n75
  n214 -->|Depends on| n132
  n216 -->|Serves| n152
  n216 -->|Part of| n220
  n216 -->|Depends on| n211
  n216 -->|Depends on| n249
  n216 -->|Depends on| n248
  n217 -->|Verifies| n216
  n217 -->|In| n23
  n217 -->|Depends on| n216
  n217 -->|Depends on| n211
  n217 -->|Depends on| n249
  n217 -->|Depends on| n247
  n217 -->|Depends on| n243
  n219 -->|Amends| n218
  n220 -->|Deployed in| n195
  n221 -->|Ships| n211
  n221 -->|Requires| n196
  n221 -->|Deployed by| n216
  n221 -->|Programs assembled for| n195
  n221 -->|Follows the policy| n222
  n222 -->|Its obligations| n183
  n222 -->|Its obligations| n229
  n222 -->|Its obligations| n240
  n222 -->|Its obligations| n210
  n222 -->|Its obligations| n194
  n224 -->|Amends| n223
  n225 -->|Amends| n223
  n225 -->|Replaces| n224
  n226 -->|Runs elsewhere| n221
  n227 -->|Runs elsewhere| n221
  n227 -->|Then runs, each once the one before shipped| n233
  n227 -->|Its writer's settings| n223
  n227 -->|Makes available, once shipped| n211
  n228 -->|Serves| n152
  n229 -->|Serves| n152
  n231 -->|Run by| n239
  n232 -->|Its obligations| n176
  n232 -->|Its obligations| n182
  n232 -->|Its obligations| n228
  n232 -->|Its obligations| n186
  n232 -->|Its obligations| n185
  n232 -->|Its obligations| n178
  n232 -->|Its obligations| n240
  n232 -->|Its obligations| n210
  n232 -->|Its obligations| n194
  n233 -->|Ships| n211
  n233 -->|Requires| n196
  n233 -->|Deployed by| n216
  n233 -->|Programs assembled for| n195
  n233 -->|Follows the policy| n232
  n234 -->|Serves| n152
  n237 -->|Amends| n236
  n238 -->|Runs elsewhere| n193
  n238 -->|Its writer's settings| n236
  n239 -->|Serves| n152
  n239 -->|Part of| n220
  n239 -->|Depends on| n218
  n239 -->|Depends on| n188
  n239 -->|Depends on| n192
  n240 -->|Serves| n152
  n241 -->|Ships| n227
  n241 -->|Ships| n226
  n241 -->|Ships| n238
  n242 -->|Serves| n152
  n242 -->|Applied by| n206
  n242 -->|Applied by| n180
  n243 -->|Written in| n97
  n244 -->|Written in| n97
  n245 -->|In| n23
  n246 -->|Serves| n145
  n246 -->|Serves| n152
  n246 -->|Applied by| n221
  n246 -->|Applied by| n233
  n246 -->|Applied by| n213
  n246 -->|Applied by| n201
  n246 -->|Applied by| n184
  n246 -->|Applied by| n205
  n246 -->|Applied by| n216
  n246 -->|Applied by| n181
  n246 -->|Applied by| n175
  n246 -->|Applied by| n227
  n246 -->|Applied by| n226
  n246 -->|Applied by| n241
  n246 -->|Applied by| n202
  n246 -->|Applied by| n245
  n248 -->|Written in| n97
  n250 -->|Serves| n152
  n250 -->|Part of| n220
  n250 -->|Depends on| n218
  n250 -->|Depends on| n188
  n250 -->|Depends on| n192
  n251 -->|Its obligations| n229
  n252 -->|Verifies| n239
  n252 -->|Verifies| n250
  n252 -->|Verifies| n188
  n252 -->|In| n23
  n252 -->|Depends on| n239
  n252 -->|Depends on| n250
  n252 -->|Depends on| n188
  n252 -->|Depends on| n230
  n252 -->|Depends on| n192
  n252 -->|Depends on| n187
  n252 -->|Depends on| n244
  n252 -->|Depends on| n218
  n252 -->|Depends on| n190
  n252 -->|Depends on| n189
  n253 -->|Its obligations| n177
  n256 -->|Chooses| n208
  n256 -->|In| n195
  n257 -->|Refines| n144
  n257 -->|Depends on| n260
  n258 -->|Accepts| n257
  n259 -->|Serves| n144
  n261 -->|Refines| n144
  n261 -->|Depends on| n260
  n262 -->|Accepts| n261
  n263 -->|In| n18
  n263 -->|In| n23
  n264 -->|Serves| n152
  n264 -->|Depends on| n100
  n265 -->|Refines| n144
  n265 -->|Depends on| n260
  n265 -->|Depends on| n272
  n266 -->|Accepts| n265
  n267 -->|Accepts| n265
  n268 -->|Serves| n144
  n268 -->|Depends on| n259
  n268 -->|Depends on| n261
  n270 -->|Serves| n144
  n270 -->|Serves| n152
  n270 -->|Depends on| n99
  n270 -->|Depends on| n96
  n271 -->|Serves| n144
  n271 -->|Serves| n152
  n271 -->|Depends on| n21
  n271 -->|Depends on| n268
  n271 -->|Depends on| n273
  n271 -->|Depends on| n270
  n271 -->|Depends on| n257
  n271 -->|Depends on| n265
  n271 -->|Depends on| n149
  n273 -->|Serves| n152
  n273 -->|Depends on| n274
  n276 -->|Implements| n16
  n276 -->|Depends on| n275
  n278 -->|Implements| n22
  n278 -->|Uses| n283
  n278 -->|Uses| n284
  n278 -->|Depends on| n279
  n278 -->|Depends on| n281
  n278 -->|Depends on| n282
  n278 -->|Depends on| n280
  n285 -->|Serves| n152
  n286 -->|In| n195
  n287 -->|Serves| n152
  n288 -->|In| n18
  n289 -->|Serves| n152
  n289 -->|Applied by| n286
  n289 -->|Applied by| n288
  n28 -.->|Depends on| n38
  n29 -.->|Depends on| n30
  n29 -.->|Depends on| n38
  n29 -.->|Depends on| n47
  n37 -.->|Depends on| n47
  n50 -.->|Depends on| n30
  n59 -.->|Depends on| n38
  n59 -.->|Depends on| n27
  n65 -.->|Depends on| n38
  n65 -.->|Depends on| n27
  n68 -.->|Depends on| n30
  n86 -.->|Depends on| n84
  n86 -.->|Depends on| n41
  n86 -.->|Depends on| n38
  n86 -.->|Depends on| n82
  n86 -.->|Depends on| n47
  n86 -.->|Depends on| n64
  n86 -.->|Depends on| n27
  n86 -.->|Depends on| n66
  n87 -.->|Depends on| n52
  n87 -.->|Depends on| n44
  n87 -.->|Depends on| n90
  n87 -.->|Depends on| n149
  n88 -.->|Depends on| n80
  n88 -.->|Depends on| n142
  n88 -.->|Depends on| n90
  n88 -.->|Depends on| n41
  n88 -.->|Depends on| n85
  n106 -.->|Depends on| n38
  n106 -.->|Depends on| n27
  n106 -.->|Depends on| n25
  n107 -.->|Depends on| n38
  n107 -.->|Depends on| n27
  n176 -.->|Depends on| n221
  n177 -.->|Depends on| n233
  n225 -.->|Depends on| n179
  n224 -.-|Overlaps| n225
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n11,n12,n13,n14,n15,n200,n219,n224,n225,n237,n277 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
