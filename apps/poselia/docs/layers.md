# Layers

*The graph in force on 23 December 2026, ordered by distance to the goals.*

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
    n13["Approval of the preview's runner, attestation and public stage<br/><small>Approval</small>"]:::neutral
    n14["Approval of the pull requests' runner<br/><small>Approval</small>"]:::neutral
  end
  subgraph architecture["Poselia · Architecture"]
    n15["Bowl<br/><small>Port</small>"]:::neutral
    n16["Bowl rung<br/><small>Port</small>"]:::neutral
    n17["Browser<br/><small>Environment</small>"]:::neutral
    n18["Content<br/><small>Port</small>"]:::neutral
    n19["Poselia in a browser<br/><small>Component</small>"]:::neutral
    n20["Screen<br/><small>Port</small>"]:::neutral
    n21["Stage<br/><small>Port</small>"]:::neutral
    n22["Test<br/><small>Environment</small>"]:::neutral
    n23["Views shown<br/><small>Port</small>"]:::neutral
  end
  subgraph body["Poselia · The body"]
    n24["The angle at a joint<br/><small>Requirement</small>"]:::held
    n25["Criteria of the angle at a joint<br/><small>Acceptance criteria</small>"]:::held
    n26["The body between two poses<br/><small>Requirement</small>"]:::held
    n27["Criteria of the body between two poses, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n28["Criteria of the body between two poses<br/><small>Acceptance criteria</small>"]:::held
    n29["Measures of the body<br/><small>Decision</small>"]:::neutral
    n30["How a foot's way is read<br/><small>Decision</small>"]:::neutral
    n31["A foot from its angles<br/><small>Function</small>"]:::held
    n32["A foot on its way<br/><small>Requirement</small>"]:::held
    n33["Criteria of a foot on its way, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n34["Criteria of a foot on its way<br/><small>Acceptance criteria</small>"]:::held
    n35["A hand on its way<br/><small>Requirement</small>"]:::held
    n36["Criteria of a hand on its way<br/><small>Acceptance criteria</small>"]:::held
    n37["A pose ready to move<br/><small>Requirement</small>"]:::held
    n38["Criteria of a pose ready to move<br/><small>Acceptance criteria</small>"]:::held
    n39["A knee kept above the mat<br/><small>Decision</small>"]:::neutral
    n40["Legs apart<br/><small>Requirement</small>"]:::held
    n41["Criteria of legs apart<br/><small>Acceptance criteria</small>"]:::held
    n42["How far a limb keeps from flat<br/><small>Decision</small>"]:::neutral
    n43["Every limb reaches<br/><small>Requirement</small>"]:::held
    n44["Criteria of every limb that reaches<br/><small>Acceptance criteria</small>"]:::held
    n45["The space of the mat<br/><small>Function</small>"]:::held
    n46["How a body moves<br/><small>Decision</small>"]:::neutral
    n47["A leg on its foot<br/><small>Requirement</small>"]:::held
    n48["Criteria of a leg on its foot, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n49["Criteria of a leg on its foot<br/><small>Acceptance criteria</small>"]:::held
    n50["The points of a rest<br/><small>Decision</small>"]:::neutral
    n51["A pose rests on what it names<br/><small>Requirement</small>"]:::held
    n52["Criteria of a pose that rests on what it names<br/><small>Acceptance criteria</small>"]:::held
    n53["Criteria of a pose that rests on what it names, for what has no side<br/><small>Acceptance criteria</small>"]:::held
    n54["The names of the sides<br/><small>Decision</small>"]:::neutral
    n55["The legs in front and behind<br/><small>Requirement</small>"]:::held
    n56["Criteria of the legs in front and behind<br/><small>Acceptance criteria</small>"]:::held
    n57["Where a spot is<br/><small>Requirement</small>"]:::held
    n58["Criteria of where a spot is<br/><small>Acceptance criteria</small>"]:::held
    n59["Where a spot of the body is<br/><small>Decision</small>"]:::neutral
    n60["A leg that steps<br/><small>Requirement</small>"]:::held
    n61["Criteria of a leg that steps, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n62["Criteria of a leg that steps<br/><small>Acceptance criteria</small>"]:::held
    n63["The heights of the body's surface<br/><small>Requirement</small>"]:::held
    n64["Criteria of the heights of the body's surface<br/><small>Acceptance criteria</small>"]:::held
    n65["Touching the floor<br/><small>Decision</small>"]:::neutral
    n66["The trunk from its angles<br/><small>Requirement</small>"]:::held
    n67["Criteria of the trunk from its angles<br/><small>Acceptance criteria</small>"]:::held
    n68["A limb reaches its end<br/><small>Requirement</small>"]:::held
    n69["Criteria of a limb that reaches its end, at its limits<br/><small>Acceptance criteria</small>"]:::held
    n70["Criteria of a limb that reaches its end<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph composing["Poselia · Composing"]
    n71["Rising on a breath in<br/><small>Requirement</small>"]:::held
    n72["Criteria of rising on a breath in<br/><small>Acceptance criteria</small>"]:::held
    n73["A sequence composed<br/><small>Function</small>"]:::held
    n74["Names of the composer<br/><small>Decision</small>"]:::neutral
    n75["The composer<br/><small>Function</small>"]:::held
    n76["A sequence drawn by lot<br/><small>Function</small>"]:::held
    n77["What a composed practice holds<br/><small>Decision</small>"]:::neutral
    n78["Show the composer<br/><small>Function</small>"]:::held
  end
  subgraph content["Poselia · Content"]
    n79["Placeholders of a cue<br/><small>Decision</small>"]:::neutral
    n80["Languages offered<br/><small>Decision</small>"]:::neutral
    n81["Where the leading leg goes<br/><small>Requirement</small>"]:::held
    n82["Criteria of where the leading leg goes<br/><small>Acceptance criteria</small>"]:::held
    n83["The ways between levels<br/><small>Decision</small>"]:::neutral
    n84["A sequence that makes sense<br/><small>Requirement</small>"]:::held
    n85["Criteria of a sequence that makes sense<br/><small>Acceptance criteria</small>"]:::held
    n86["Poses<br/><small>Dataset</small>"]:::unknown
    n87["Sequences<br/><small>Dataset</small>"]:::unknown
    n88["How fast a voice speaks<br/><small>Decision</small>"]:::neutral
    n89["How long words take to say<br/><small>Requirement</small>"]:::held
    n90["Criteria of how long words take to say<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph drawing["Poselia · Drawings"]
    n91["Frame of a drawing<br/><small>Decision</small>"]:::neutral
    n92["Parts of a drawing<br/><small>Decision</small>"]:::neutral
    n93["The drawing of a pose<br/><small>Function</small>"]:::held
    n94["The body of a pose<br/><small>Function</small>"]:::held
  end
  subgraph language["Poselia · Language"]
    n95["The app's language<br/><small>Function</small>"]:::held
    n96["English<br/><small>Decision</small>"]:::neutral
    n97["French<br/><small>Decision</small>"]:::neutral
    n98["Words of the interface<br/><small>Function</small>"]:::held
    n99["Names of the preferences<br/><small>Decision</small>"]:::neutral
    n100["A text in the app's language<br/><small>Function</small>"]:::held
    n101["Words in English<br/><small>Message catalog</small>"]:::neutral
    n102["Words in French<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph marks["Poselia · Landmarks"]
    n103["How landmarks are drawn<br/><small>Decision</small>"]:::neutral
    n104["A landmark on the body<br/><small>Requirement</small>"]:::held
    n105["Criteria of a landmark on the body<br/><small>Acceptance criteria</small>"]:::held
    n106["Criteria of a landmark on the body, for its lines<br/><small>Acceptance criteria</small>"]:::held
    n107["The landmarks of a pose<br/><small>Function</small>"]:::held
    n108["When the landmarks are drawn<br/><small>Decision</small>"]:::neutral
  end
  subgraph packages["Poselia · Packages"]
    n109["Continuous integration<br/><small>Package</small>"]:::neutral
    n110["Data<br/><small>Package</small>"]:::neutral
    n111["Geometry<br/><small>Package</small>"]:::neutral
    n112["The judgment<br/><small>Package</small>"]:::neutral
    n113["Trame<br/><small>Package</small>"]:::neutral
    n114["The questions of the machine<br/><small>Package</small>"]:::neutral
    n115["The people of the repository<br/><small>Package</small>"]:::neutral
    n116["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n117["How a movement eases<br/><small>Decision</small>"]:::neutral
    n118["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n119["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n120["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n121["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n122["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n123["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n124["How full the lungs are<br/><small>Requirement</small>"]:::held
    n125["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n126["Where a practice is<br/><small>Requirement</small>"]:::held
    n127["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n128["The moment of a practice<br/><small>Function</small>"]:::held
    n129["Names of the player<br/><small>Decision</small>"]:::neutral
    n130["Play a practice<br/><small>Function</small>"]:::held
    n131["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n132["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n133["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n134["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n135["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n136["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n137["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n138["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n139["The breath of a moment<br/><small>Requirement</small>"]:::held
    n140["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n141["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n142["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n143["The language of the app<br/><small>Requirement</small>"]:::held
    n144["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n145["Criteria of the language of the app, when nothing is offered<br/><small>Acceptance criteria</small>"]:::held
    n146["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n147["In the person's language<br/><small>Goal</small>"]:::neutral
    n148["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n149["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n150["At the edges<br/><small>Scenario</small>"]:::held
    n151["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n152["What was composed stays<br/><small>Scenario</small>"]:::held
    n153["What the scenarios check of the landmarks, decided otherwise<br/><small>Message catalog</small>"]:::neutral
    n154["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n155["Cases at the edges<br/><small>Decision</small>"]:::neutral
    n156["What the scenarios check at the edges<br/><small>Message catalog</small>"]:::neutral
    n157["The device's languages, given<br/><small>Function</small>"]:::held
    n158["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n159["Holding the poses<br/><small>Scenario</small>"]:::held
    n160["The language of the home page<br/><small>Scenario</small>"]:::held
    n161["The app in memory<br/><small>Technical choice</small>"]:::held
    n162["Landmarks where nobody wants them<br/><small>Scenario</small>"]:::held
    n163["Learning a sequence<br/><small>Scenario</small>"]:::held
    n164["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n165["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n166["A bowl that counts<br/><small>Function</small>"]:::held
    n167["A screen that records<br/><small>Function</small>"]:::held
    n168["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n169["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n170["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n171["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n172["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n173["After the preview<br/><small>Obligation</small>"]:::neutral
    n174["After the public version<br/><small>Obligation</small>"]:::neutral
    n175["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n176["Approved for the public<br/><small>Check</small>"]:::unknown
    n177["What a run on GitHub recorded, brought back<br/><small>Technical choice</small>"]:::unknown
    n178["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n179["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n180["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n181["The content, reviewed<br/><small>Review</small>"]:::unknown
    n182["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n183["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n184["What the environment's scenario checks<br/><small>Message catalog</small>"]:::neutral
    n185["The environment, as decided<br/><small>Function</small>"]:::held
    n186["What the scenarios of the public environment check at the edges<br/><small>Message catalog</small>"]:::neutral
    n187["What GitHub does at the edges, in the scenarios<br/><small>Decision</small>"]:::neutral
    n188["The public environment, set<br/><small>Shipment</small>"]:::unknown
    n189["What the environment's programs say<br/><small>Message catalog</small>"]:::neutral
    n190["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n191["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n192["A machine<br/><small>Environment</small>"]:::neutral
    n193["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
    n194["The machine is asked first<br/><small>Architecture decision</small>"]:::unknown
    n195["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n196["How a change merges<br/><small>Policy</small>"]:::neutral
    n197["Merging no longer said in the settings<br/><small>Removal</small>"]:::neutral
    n198["On a phone<br/><small>Check</small>"]:::unknown
    n199["On the machine<br/><small>Technical choice</small>"]:::unknown
    n200["On the repository's site<br/><small>Shipment</small>"]:::unknown
    n201["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n202["Open the page<br/><small>Entry point</small>"]:::held
    n203["Where Poselia's runs are brought back from<br/><small>Function</small>"]:::unknown
    n204["The machines Poselia is shipped from<br/><small>Decision</small>"]:::neutral
    n205["What the machine runs, for Poselia<br/><small>Function</small>"]:::unknown
    n206["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n207["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n208["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n209["How the page is opened<br/><small>Decision</small>"]:::neutral
    n210["The page opens<br/><small>Check</small>"]:::unknown
    n211["What the page is asked<br/><small>Function</small>"]:::held
    n212["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n213["Place the page<br/><small>Entry point</small>"]:::held
    n214["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n215["Poselia's repository<br/><small>Decision</small>"]:::neutral
    n216["Poselia moved with Trame<br/><small>Amendment</small>"]:::neutral
    n217["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n218["A preview<br/><small>Shipment</small>"]:::unknown
    n219["The way of a preview<br/><small>Policy</small>"]:::neutral
    n220["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n221["D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia<br/><small>Amendment</small>"]:::neutral
    n222["The preview's script<br/><small>Artefact</small>"]:::held
    n223["The preview's workflow<br/><small>Artefact</small>"]:::held
    n224["The product holds<br/><small>Obligation</small>"]:::neutral
    n225["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n226["Where the public version is shipped from on GitHub<br/><small>Decision</small>"]:::neutral
    n227["The public environment, read<br/><small>Check</small>"]:::unknown
    n228["The way of a public version<br/><small>Policy</small>"]:::neutral
    n229["A public version<br/><small>Shipment</small>"]:::unknown
    n230["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n231["Who publishes Poselia<br/><small>Role</small>"]:::neutral
    n232["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n233["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n234["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n235["Read the public environment<br/><small>Entry point</small>"]:::held
    n236["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n237["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n238["The evidence of a run on GitHub comes back<br/><small>Architecture decision</small>"]:::unknown
    n239["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n240["What the scenarios of the SDLC check at the edges<br/><small>Message catalog</small>"]:::neutral
    n241["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n242["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n243["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n244["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n245["Where the page is served<br/><small>Decision</small>"]:::neutral
    n246["Set the public environment<br/><small>Entry point</small>"]:::held
    n247["The way of a setting<br/><small>Policy</small>"]:::neutral
    n248["The public environment is set as decided<br/><small>Scenario</small>"]:::held
    n249["The way of the site<br/><small>Policy</small>"]:::neutral
    n250["A teacher who practises<br/><small>Role</small>"]:::neutral
    n251["Poselia<br/><small>Artefact</small>"]:::unknown
    n252["What the machine must have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n253["A phase set by the person<br/><small>Requirement</small>"]:::held
    n254["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n255["The person's breath, kept<br/><small>Entity</small>"]:::held
    n256["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n257["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n258["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n259["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n260["The landmarks the person chose<br/><small>Function</small>"]:::held
    n261["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n262["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n263["Criteria of a breath measured by tapping, with one breath out less<br/><small>Acceptance criteria</small>"]:::held
    n264["The person's breath<br/><small>Function</small>"]:::held
    n265["Names of the settings<br/><small>Decision</small>"]:::neutral
    n266["The settings view<br/><small>Function</small>"]:::held
    n267["Show the settings<br/><small>Function</small>"]:::held
    n268["Tapping<br/><small>Decision</small>"]:::neutral
    n269["The voice the person chose<br/><small>Function</small>"]:::held
    n270["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n271["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n272["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n273["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n274["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n275["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n276["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n277["Light of the stage<br/><small>Decision</small>"]:::neutral
    n278["Views of the stage<br/><small>Decision</small>"]:::neutral
    n279["three.js<br/><small>Package</small>"]:::held
    n280["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n281["commands<br/><small>Package</small>"]:::neutral
    n282["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n283["documents<br/><small>Package</small>"]:::neutral
    n284["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n285["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n20
  n0 -->|Depends on| n9
  n0 -->|Depends on| n92
  n0 -->|Depends on| n129
  n0 -->|Depends on| n265
  n0 -->|Depends on| n74
  n0 -->|Depends on| n21
  n1 -->|Implements| n18
  n1 -->|Depends on| n86
  n1 -->|Depends on| n87
  n3 -->|Chooses| n1
  n3 -->|In| n17
  n3 -->|In| n22
  n4 -->|Serves| n149
  n4 -->|Serves| n147
  n4 -->|Depends on| n98
  n4 -->|Depends on| n95
  n4 -->|Depends on| n100
  n4 -->|Depends on| n80
  n4 -->|Depends on| n79
  n4 -->|Depends on| n93
  n4 -->|Depends on| n94
  n5 -->|Chooses| n0
  n5 -->|Chooses| n274
  n5 -->|Chooses| n272
  n5 -->|In| n17
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n93
  n7 -->|Styles| n128
  n7 -->|Styles| n266
  n7 -->|Styles| n75
  n8 -->|Delivers| n19
  n8 -->|For| n17
  n8 -->|Written in| n97
  n8 -->|Styled by| n7
  n8 -->|Serves| n149
  n10 -->|Serves| n149
  n10 -->|Part of| n19
  n10 -->|Depends on| n20
  n10 -->|Depends on| n18
  n10 -->|Depends on| n4
  n10 -->|Depends on| n95
  n10 -->|Depends on| n130
  n10 -->|Depends on| n267
  n10 -->|Depends on| n264
  n10 -->|Depends on| n78
  n10 -->|Depends on| n77
  n11 -->|Approves| n273
  n12 -->|Approves| n197
  n13 -->|Approves| n221
  n14 -->|Approves| n233
  n19 -->|Deployed in| n17
  n24 -->|Refines| n149
  n24 -->|Depends on| n45
  n25 -->|Accepts| n24
  n26 -->|Refines| n149
  n26 -->|Depends on| n29
  n26 -->|Depends on| n46
  n26 -->|Depends on| n45
  n26 -->|Depends on| n66
  n26 -->|Depends on| n31
  n26 -->|Depends on| n60
  n26 -->|Depends on| n32
  n26 -->|Depends on| n47
  n26 -->|Depends on| n35
  n26 -->|Depends on| n68
  n27 -->|Accepts| n26
  n28 -->|Accepts| n26
  n31 -->|Serves| n149
  n31 -->|Depends on| n29
  n31 -->|Depends on| n46
  n31 -->|Depends on| n45
  n32 -->|Refines| n149
  n32 -->|Depends on| n46
  n32 -->|Depends on| n45
  n32 -->|Depends on| n30
  n33 -->|Accepts| n32
  n34 -->|Accepts| n32
  n35 -->|Refines| n149
  n35 -->|Depends on| n46
  n35 -->|Depends on| n45
  n36 -->|Accepts| n35
  n37 -->|Refines| n149
  n37 -->|Depends on| n66
  n37 -->|Depends on| n45
  n37 -->|Depends on| n54
  n38 -->|Accepts| n37
  n40 -->|Refines| n149
  n41 -->|Accepts| n40
  n43 -->|Refines| n149
  n43 -->|Refines| n142
  n43 -->|Depends on| n37
  n43 -->|Depends on| n26
  n44 -->|Accepts| n43
  n45 -->|Serves| n149
  n47 -->|Refines| n149
  n47 -->|Depends on| n29
  n47 -->|Depends on| n46
  n47 -->|Depends on| n45
  n47 -->|Depends on| n31
  n47 -->|Depends on| n68
  n47 -->|Depends on| n39
  n48 -->|Accepts| n47
  n49 -->|Accepts| n47
  n51 -->|Refines| n149
  n51 -->|Refines| n142
  n51 -->|Depends on| n37
  n51 -->|Depends on| n26
  n51 -->|Depends on| n63
  n51 -->|Depends on| n50
  n51 -->|Depends on| n54
  n51 -->|Depends on| n65
  n52 -->|Accepts| n51
  n53 -->|Accepts| n51
  n55 -->|Refines| n149
  n55 -->|Depends on| n54
  n56 -->|Accepts| n55
  n57 -->|Refines| n149
  n57 -->|Depends on| n45
  n57 -->|Depends on| n59
  n57 -->|Depends on| n54
  n58 -->|Accepts| n57
  n60 -->|Refines| n149
  n60 -->|Depends on| n29
  n60 -->|Depends on| n45
  n60 -->|Depends on| n68
  n61 -->|Accepts| n60
  n62 -->|Accepts| n60
  n63 -->|Refines| n149
  n63 -->|Depends on| n29
  n63 -->|Depends on| n45
  n63 -->|Depends on| n54
  n64 -->|Accepts| n63
  n66 -->|Refines| n149
  n66 -->|Depends on| n29
  n66 -->|Depends on| n45
  n67 -->|Accepts| n66
  n68 -->|Refines| n149
  n68 -->|Depends on| n45
  n68 -->|Depends on| n42
  n69 -->|Accepts| n68
  n70 -->|Accepts| n68
  n71 -->|Refines| n149
  n71 -->|Depends on| n37
  n71 -->|Depends on| n26
  n71 -->|Depends on| n45
  n72 -->|Accepts| n71
  n73 -->|Serves| n149
  n73 -->|Depends on| n71
  n73 -->|Depends on| n81
  n73 -->|Depends on| n40
  n73 -->|Depends on| n102
  n73 -->|Depends on| n101
  n75 -->|Serves| n149
  n75 -->|Depends on| n98
  n75 -->|Depends on| n95
  n75 -->|Depends on| n100
  n75 -->|Depends on| n93
  n75 -->|Depends on| n94
  n75 -->|Depends on| n84
  n75 -->|Depends on| n81
  n76 -->|Serves| n149
  n76 -->|Depends on| n83
  n76 -->|Depends on| n84
  n78 -->|Serves| n149
  n78 -->|Depends on| n20
  n78 -->|Depends on| n75
  n78 -->|Depends on| n76
  n78 -->|Depends on| n73
  n78 -->|Depends on| n77
  n78 -->|Depends on| n130
  n81 -->|Refines| n149
  n82 -->|Accepts| n81
  n84 -->|Refines| n149
  n84 -->|Depends on| n83
  n85 -->|Accepts| n84
  n86 -->|Languages offered| n80
  n86 -->|Serves| n149
  n87 -->|Languages offered| n80
  n87 -->|Serves| n149
  n89 -->|Refines| n149
  n89 -->|Depends on| n88
  n90 -->|Accepts| n89
  n93 -->|Serves| n149
  n93 -->|Depends on| n29
  n93 -->|Depends on| n91
  n93 -->|Depends on| n92
  n94 -->|Serves| n149
  n94 -->|Depends on| n37
  n94 -->|Depends on| n26
  n95 -->|Serves| n147
  n95 -->|Depends on| n80
  n95 -->|Depends on| n143
  n95 -->|Depends on| n99
  n98 -->|Serves| n147
  n98 -->|Depends on| n102
  n98 -->|Depends on| n101
  n98 -->|Depends on| n95
  n100 -->|Serves| n147
  n100 -->|Depends on| n98
  n100 -->|Depends on| n95
  n101 -->|Written in| n96
  n101 -->|Translates| n102
  n102 -->|Written in| n97
  n104 -->|Refines| n149
  n104 -->|Depends on| n45
  n104 -->|Depends on| n57
  n104 -->|Depends on| n24
  n104 -->|Depends on| n103
  n104 -->|Depends on| n59
  n105 -->|Accepts| n104
  n106 -->|Accepts| n104
  n107 -->|Serves| n149
  n107 -->|Depends on| n104
  n107 -->|Depends on| n98
  n107 -->|Depends on| n100
  n109 -->|Serves| n149
  n110 -->|Serves| n149
  n111 -->|Serves| n149
  n112 -->|Serves| n149
  n113 -->|Serves| n149
  n114 -->|Serves| n149
  n115 -->|Serves| n149
  n116 -->|Serves| n149
  n118 -->|Refines| n141
  n118 -->|Depends on| n89
  n119 -->|Accepts| n118
  n120 -->|Refines| n141
  n120 -->|Depends on| n117
  n121 -->|Accepts| n120
  n122 -->|Refines| n141
  n123 -->|Accepts| n122
  n124 -->|Refines| n141
  n125 -->|Accepts| n124
  n126 -->|Refines| n141
  n127 -->|Accepts| n126
  n128 -->|Serves| n149
  n128 -->|Serves| n141
  n128 -->|Depends on| n126
  n128 -->|Depends on| n120
  n128 -->|Depends on| n124
  n128 -->|Depends on| n26
  n128 -->|Depends on| n107
  n128 -->|Depends on| n55
  n128 -->|Depends on| n108
  n128 -->|Depends on| n98
  n128 -->|Depends on| n95
  n128 -->|Depends on| n100
  n128 -->|Depends on| n79
  n130 -->|Serves| n149
  n130 -->|Depends on| n20
  n130 -->|Depends on| n15
  n130 -->|Depends on| n269
  n130 -->|Depends on| n260
  n130 -->|Depends on| n131
  n130 -->|Depends on| n128
  n130 -->|Depends on| n98
  n130 -->|Depends on| n95
  n130 -->|Depends on| n100
  n130 -->|Depends on| n278
  n131 -->|Serves| n149
  n131 -->|Serves| n141
  n131 -->|Depends on| n139
  n131 -->|Depends on| n37
  n131 -->|Depends on| n122
  n131 -->|Depends on| n118
  n132 -->|Serves| n141
  n132 -->|Applied by| n139
  n132 -->|Applied by| n122
  n133 -->|Serves| n142
  n133 -->|Applied by| n86
  n133 -->|Applied by| n18
  n133 -->|Applied by| n3
  n134 -->|Serves| n141
  n134 -->|Applied by| n259
  n135 -->|Serves| n147
  n135 -->|Applied by| n80
  n135 -->|Applied by| n143
  n136 -->|Serves| n149
  n136 -->|Applied by| n19
  n136 -->|Applied by| n8
  n136 -->|Applied by| n210
  n136 -->|Applied by| n5
  n137 -->|Serves| n149
  n137 -->|Applied by| n161
  n138 -->|Serves| n149
  n138 -->|Applied by| n148
  n138 -->|Applied by| n130
  n139 -->|Refines| n141
  n139 -->|Depends on| n146
  n140 -->|Accepts| n139
  n143 -->|Refines| n147
  n144 -->|Accepts| n143
  n145 -->|Accepts| n143
  n150 -->|Verifies| n4
  n150 -->|Verifies| n100
  n150 -->|Verifies| n98
  n150 -->|Verifies| n75
  n150 -->|Verifies| n131
  n150 -->|Verifies| n128
  n150 -->|Verifies| n73
  n150 -->|Verifies| n269
  n150 -->|Verifies| n266
  n150 -->|Verifies| n45
  n150 -->|In| n22
  n150 -->|Depends on| n4
  n150 -->|Depends on| n100
  n150 -->|Depends on| n98
  n150 -->|Depends on| n45
  n150 -->|Depends on| n75
  n150 -->|Depends on| n131
  n150 -->|Depends on| n128
  n150 -->|Depends on| n73
  n150 -->|Depends on| n269
  n150 -->|Depends on| n266
  n150 -->|Depends on| n84
  n150 -->|Depends on| n86
  n150 -->|Depends on| n87
  n150 -->|Depends on| n77
  n150 -->|Depends on| n155
  n150 -->|Depends on| n79
  n150 -->|Depends on| n97
  n150 -->|Depends on| n101
  n150 -->|Depends on| n102
  n150 -->|Depends on| n156
  n151 -->|Verifies| n131
  n151 -->|Verifies| n128
  n151 -->|Verifies| n130
  n151 -->|Verifies| n26
  n151 -->|Verifies| n63
  n151 -->|Verifies| n60
  n151 -->|Verifies| n47
  n151 -->|Verifies| n35
  n151 -->|Verifies| n32
  n151 -->|Verifies| n45
  n151 -->|Verifies| n37
  n151 -->|Verifies| n66
  n151 -->|Verifies| n68
  n151 -->|Verifies| n31
  n151 -->|In| n22
  n151 -->|Depends on| n10
  n151 -->|Depends on| n23
  n151 -->|Depends on| n170
  n151 -->|Depends on| n63
  n151 -->|Depends on| n65
  n151 -->|Depends on| n46
  n151 -->|Depends on| n101
  n151 -->|Depends on| n168
  n152 -->|Verifies| n78
  n152 -->|Verifies| n10
  n152 -->|In| n22
  n152 -->|Depends on| n10
  n152 -->|Depends on| n23
  n152 -->|Depends on| n158
  n152 -->|Depends on| n156
  n153 -->|Written in| n96
  n154 -->|Verifies| n76
  n154 -->|Verifies| n73
  n154 -->|Verifies| n84
  n154 -->|Verifies| n81
  n154 -->|Verifies| n71
  n154 -->|Verifies| n131
  n154 -->|Verifies| n128
  n154 -->|In| n22
  n154 -->|Depends on| n76
  n154 -->|Depends on| n73
  n154 -->|Depends on| n131
  n154 -->|Depends on| n128
  n154 -->|Depends on| n86
  n154 -->|Depends on| n84
  n154 -->|Depends on| n63
  n154 -->|Depends on| n65
  n154 -->|Depends on| n46
  n154 -->|Depends on| n158
  n154 -->|Depends on| n168
  n156 -->|Written in| n96
  n157 -->|Depends on| n169
  n159 -->|Verifies| n78
  n159 -->|Verifies| n75
  n159 -->|Verifies| n76
  n159 -->|Verifies| n73
  n159 -->|Verifies| n130
  n159 -->|Verifies| n131
  n159 -->|Verifies| n128
  n159 -->|Verifies| n122
  n159 -->|Verifies| n118
  n159 -->|Verifies| n269
  n159 -->|Verifies| n166
  n159 -->|In| n22
  n159 -->|Depends on| n10
  n159 -->|Depends on| n23
  n159 -->|Depends on| n16
  n159 -->|Depends on| n77
  n159 -->|Depends on| n158
  n159 -->|Depends on| n46
  n159 -->|Depends on| n101
  n159 -->|Depends on| n168
  n160 -->|Verifies| n10
  n160 -->|Verifies| n4
  n160 -->|Verifies| n95
  n160 -->|Verifies| n98
  n160 -->|Verifies| n93
  n160 -->|Verifies| n94
  n160 -->|Verifies| n1
  n160 -->|Verifies| n157
  n160 -->|Verifies| n167
  n160 -->|In| n22
  n160 -->|Depends on| n10
  n160 -->|Depends on| n23
  n160 -->|Depends on| n99
  n160 -->|Depends on| n96
  n160 -->|Depends on| n97
  n160 -->|Depends on| n101
  n160 -->|Depends on| n102
  n160 -->|Depends on| n168
  n160 -->|Depends on| n86
  n160 -->|Depends on| n87
  n161 -->|Chooses| n167
  n161 -->|Chooses| n166
  n161 -->|Chooses| n157
  n161 -->|In| n22
  n162 -->|Verifies| n128
  n162 -->|Verifies| n130
  n162 -->|In| n22
  n162 -->|Decides for itself| n108
  n162 -->|Depends on| n10
  n162 -->|Depends on| n23
  n162 -->|Depends on| n158
  n162 -->|Depends on| n101
  n162 -->|Depends on| n153
  n163 -->|Verifies| n10
  n163 -->|Verifies| n130
  n163 -->|Verifies| n131
  n163 -->|Verifies| n128
  n163 -->|Verifies| n107
  n163 -->|Verifies| n104
  n163 -->|Verifies| n260
  n163 -->|In| n22
  n163 -->|Depends on| n10
  n163 -->|Depends on| n23
  n163 -->|Depends on| n77
  n163 -->|Depends on| n158
  n163 -->|Depends on| n101
  n163 -->|Depends on| n168
  n163 -->|Depends on| n86
  n163 -->|Depends on| n99
  n164 -->|Verifies| n267
  n164 -->|Verifies| n266
  n164 -->|Verifies| n264
  n164 -->|Verifies| n269
  n164 -->|Verifies| n261
  n164 -->|Verifies| n253
  n164 -->|Verifies| n10
  n164 -->|In| n22
  n164 -->|Depends on| n10
  n164 -->|Depends on| n23
  n164 -->|Depends on| n264
  n164 -->|Depends on| n171
  n164 -->|Depends on| n101
  n164 -->|Depends on| n168
  n165 -->|Verifies| n130
  n165 -->|Verifies| n131
  n165 -->|Verifies| n128
  n165 -->|Verifies| n10
  n165 -->|In| n22
  n165 -->|Depends on| n10
  n165 -->|Depends on| n23
  n165 -->|Depends on| n170
  n165 -->|Depends on| n101
  n165 -->|Depends on| n96
  n165 -->|Depends on| n168
  n166 -->|Implements| n15
  n166 -->|Implements| n16
  n167 -->|Implements| n20
  n167 -->|Implements| n23
  n168 -->|Written in| n96
  n173 -->|Serves| n149
  n174 -->|Serves| n149
  n175 -->|Serves| n149
  n176 -->|Checks| n208
  n176 -->|Signed by| n231
  n177 -->|Chooses| n203
  n177 -->|In| n192
  n179 -->|Serves| n149
  n180 -->|Serves| n149
  n181 -->|Reviews| n86
  n181 -->|Reviews| n87
  n181 -->|By the role| n250
  n182 -->|Serves| n142
  n183 -->|Serves| n149
  n184 -->|Written in| n96
  n185 -->|Serves| n149
  n185 -->|Depends on| n226
  n185 -->|Depends on| n231
  n186 -->|Written in| n96
  n188 -->|Requires| n227
  n188 -->|Deployed by| n246
  n188 -->|Programs assembled for| n192
  n188 -->|Follows the policy| n247
  n189 -->|Written in| n96
  n190 -->|Ships| n251
  n190 -->|Follows the policy| n196
  n191 -->|Serves| n149
  n193 -->|Verifies| n205
  n194 -->|Serves| n149
  n194 -->|Applied by| n252
  n194 -->|Applied by| n193
  n195 -->|Serves| n149
  n195 -->|Applied by| n206
  n196 -->|Its obligations| n230
  n197 -->|Removes| n232
  n198 -->|Checks| n208
  n198 -->|Signed by| n212
  n198 -->|Verifies| n272
  n199 -->|In| n192
  n200 -->|Ships| n208
  n200 -->|Programs assembled for| n192
  n200 -->|Follows the policy| n249
  n201 -->|Verifies| n202
  n201 -->|Verifies| n211
  n201 -->|In| n22
  n201 -->|Depends on| n202
  n201 -->|Depends on| n208
  n201 -->|Depends on| n211
  n201 -->|Depends on| n244
  n201 -->|Depends on| n80
  n201 -->|Depends on| n243
  n201 -->|Depends on| n239
  n201 -->|Depends on| n240
  n202 -->|Serves| n149
  n202 -->|Part of| n217
  n202 -->|Depends on| n208
  n202 -->|Depends on| n80
  n202 -->|Depends on| n211
  n202 -->|Depends on| n209
  n202 -->|Depends on| n244
  n203 -->|Serves| n149
  n203 -->|Depends on| n215
  n205 -->|Depends on| n204
  n206 -->|In| n192
  n207 -->|Serves| n149
  n208 -->|Produced by| n8
  n210 -->|Checks| n208
  n210 -->|Run by| n202
  n210 -->|Verifies| n0
  n210 -->|Verifies| n274
  n211 -->|Serves| n149
  n211 -->|Depends on| n9
  n211 -->|Depends on| n74
  n211 -->|Depends on| n129
  n213 -->|Serves| n149
  n213 -->|Part of| n217
  n213 -->|Depends on| n208
  n213 -->|Depends on| n245
  n213 -->|Depends on| n244
  n214 -->|Verifies| n213
  n214 -->|In| n22
  n214 -->|Depends on| n213
  n214 -->|Depends on| n208
  n214 -->|Depends on| n245
  n214 -->|Depends on| n243
  n214 -->|Depends on| n239
  n216 -->|Amends| n215
  n217 -->|Deployed in| n192
  n218 -->|Ships| n208
  n218 -->|Requires| n193
  n218 -->|Deployed by| n213
  n218 -->|Programs assembled for| n192
  n218 -->|Follows the policy| n219
  n219 -->|Its obligations| n180
  n219 -->|Its obligations| n225
  n219 -->|Its obligations| n236
  n219 -->|Its obligations| n207
  n219 -->|Its obligations| n191
  n221 -->|Amends| n220
  n222 -->|Runs elsewhere| n218
  n223 -->|Runs elsewhere| n218
  n223 -->|Then runs, each once the one before shipped| n229
  n223 -->|Its writer's settings| n220
  n223 -->|Makes available, once shipped| n208
  n224 -->|Serves| n149
  n225 -->|Serves| n149
  n227 -->|Run by| n235
  n228 -->|Its obligations| n173
  n228 -->|Its obligations| n179
  n228 -->|Its obligations| n224
  n228 -->|Its obligations| n183
  n228 -->|Its obligations| n182
  n228 -->|Its obligations| n175
  n228 -->|Its obligations| n236
  n228 -->|Its obligations| n207
  n228 -->|Its obligations| n191
  n229 -->|Ships| n208
  n229 -->|Requires| n193
  n229 -->|Deployed by| n213
  n229 -->|Programs assembled for| n192
  n229 -->|Follows the policy| n228
  n230 -->|Serves| n149
  n233 -->|Amends| n232
  n234 -->|Runs elsewhere| n190
  n234 -->|Its writer's settings| n232
  n235 -->|Serves| n149
  n235 -->|Part of| n217
  n235 -->|Depends on| n215
  n235 -->|Depends on| n185
  n235 -->|Depends on| n189
  n236 -->|Serves| n149
  n237 -->|Ships| n223
  n237 -->|Ships| n222
  n237 -->|Ships| n234
  n238 -->|Serves| n149
  n238 -->|Applied by| n203
  n238 -->|Applied by| n177
  n239 -->|Written in| n96
  n240 -->|Written in| n96
  n241 -->|In| n22
  n242 -->|Serves| n142
  n242 -->|Serves| n149
  n242 -->|Applied by| n218
  n242 -->|Applied by| n229
  n242 -->|Applied by| n210
  n242 -->|Applied by| n198
  n242 -->|Applied by| n181
  n242 -->|Applied by| n202
  n242 -->|Applied by| n213
  n242 -->|Applied by| n178
  n242 -->|Applied by| n172
  n242 -->|Applied by| n223
  n242 -->|Applied by| n222
  n242 -->|Applied by| n237
  n242 -->|Applied by| n199
  n242 -->|Applied by| n241
  n244 -->|Written in| n96
  n246 -->|Serves| n149
  n246 -->|Part of| n217
  n246 -->|Depends on| n215
  n246 -->|Depends on| n185
  n246 -->|Depends on| n189
  n247 -->|Its obligations| n225
  n248 -->|Verifies| n235
  n248 -->|Verifies| n246
  n248 -->|Verifies| n185
  n248 -->|In| n22
  n248 -->|Depends on| n235
  n248 -->|Depends on| n246
  n248 -->|Depends on| n185
  n248 -->|Depends on| n226
  n248 -->|Depends on| n189
  n248 -->|Depends on| n184
  n248 -->|Depends on| n240
  n248 -->|Depends on| n215
  n248 -->|Depends on| n187
  n248 -->|Depends on| n186
  n249 -->|Its obligations| n174
  n252 -->|Chooses| n205
  n252 -->|In| n192
  n253 -->|Refines| n141
  n253 -->|Depends on| n256
  n254 -->|Accepts| n253
  n255 -->|Serves| n141
  n257 -->|Refines| n141
  n257 -->|Depends on| n256
  n258 -->|Accepts| n257
  n259 -->|In| n17
  n259 -->|In| n22
  n260 -->|Serves| n149
  n260 -->|Depends on| n99
  n261 -->|Refines| n141
  n261 -->|Depends on| n256
  n261 -->|Depends on| n268
  n262 -->|Accepts| n261
  n263 -->|Accepts| n261
  n264 -->|Serves| n141
  n264 -->|Depends on| n255
  n264 -->|Depends on| n257
  n266 -->|Serves| n141
  n266 -->|Serves| n149
  n266 -->|Depends on| n98
  n266 -->|Depends on| n95
  n267 -->|Serves| n141
  n267 -->|Serves| n149
  n267 -->|Depends on| n20
  n267 -->|Depends on| n264
  n267 -->|Depends on| n269
  n267 -->|Depends on| n266
  n267 -->|Depends on| n253
  n267 -->|Depends on| n261
  n267 -->|Depends on| n146
  n269 -->|Serves| n149
  n269 -->|Depends on| n270
  n272 -->|Implements| n15
  n272 -->|Depends on| n271
  n274 -->|Implements| n21
  n274 -->|Uses| n279
  n274 -->|Uses| n280
  n274 -->|Depends on| n275
  n274 -->|Depends on| n277
  n274 -->|Depends on| n278
  n274 -->|Depends on| n276
  n281 -->|Serves| n149
  n282 -->|In| n192
  n283 -->|Serves| n149
  n284 -->|In| n17
  n285 -->|Serves| n149
  n285 -->|Applied by| n282
  n285 -->|Applied by| n284
  n27 -.->|Depends on| n37
  n28 -.->|Depends on| n29
  n28 -.->|Depends on| n37
  n28 -.->|Depends on| n46
  n36 -.->|Depends on| n46
  n49 -.->|Depends on| n29
  n58 -.->|Depends on| n37
  n58 -.->|Depends on| n26
  n64 -.->|Depends on| n37
  n64 -.->|Depends on| n26
  n67 -.->|Depends on| n29
  n85 -.->|Depends on| n83
  n85 -.->|Depends on| n40
  n85 -.->|Depends on| n37
  n85 -.->|Depends on| n81
  n85 -.->|Depends on| n46
  n85 -.->|Depends on| n63
  n85 -.->|Depends on| n26
  n85 -.->|Depends on| n65
  n86 -.->|Depends on| n51
  n86 -.->|Depends on| n43
  n86 -.->|Depends on| n89
  n86 -.->|Depends on| n146
  n87 -.->|Depends on| n79
  n87 -.->|Depends on| n139
  n87 -.->|Depends on| n89
  n87 -.->|Depends on| n40
  n87 -.->|Depends on| n84
  n105 -.->|Depends on| n37
  n105 -.->|Depends on| n26
  n105 -.->|Depends on| n24
  n106 -.->|Depends on| n37
  n106 -.->|Depends on| n26
  n173 -.->|Depends on| n218
  n174 -.->|Depends on| n229
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n11,n12,n13,n14,n197,n216,n221,n233,n273 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
