# Layers

*The graph in force on 26 December 2026, ordered by distance to the goals.*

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
    n113["The judgment<br/><small>Package</small>"]:::neutral
    n114["Trame<br/><small>Package</small>"]:::neutral
    n115["The questions of the machine<br/><small>Package</small>"]:::neutral
    n116["The people of the repository<br/><small>Package</small>"]:::neutral
    n117["The standard library<br/><small>Package</small>"]:::neutral
  end
  subgraph practice["Poselia · Practice"]
    n118["How a movement eases<br/><small>Decision</small>"]:::neutral
    n119["Breaths to say a cue<br/><small>Requirement</small>"]:::held
    n120["Criteria of breaths to say a cue<br/><small>Acceptance criteria</small>"]:::held
    n121["A movement goes as a breath goes<br/><small>Requirement</small>"]:::held
    n122["Criteria of a movement that goes as a breath goes<br/><small>Acceptance criteria</small>"]:::held
    n123["A hold of whole breaths<br/><small>Requirement</small>"]:::held
    n124["Criteria of a hold of whole breaths<br/><small>Acceptance criteria</small>"]:::held
    n125["How full the lungs are<br/><small>Requirement</small>"]:::held
    n126["Criteria of how full the lungs are<br/><small>Acceptance criteria</small>"]:::held
    n127["Where a practice is<br/><small>Requirement</small>"]:::held
    n128["Criteria of where a practice is<br/><small>Acceptance criteria</small>"]:::held
    n129["The moment of a practice<br/><small>Function</small>"]:::held
    n130["Names of the player<br/><small>Decision</small>"]:::neutral
    n131["Play a practice<br/><small>Function</small>"]:::held
    n132["A practice<br/><small>Function</small>"]:::held
  end
  subgraph principles["Poselia · Principles"]
    n133["The breath is the clock<br/><small>Architecture decision</small>"]:::held
    n134["The content is data, behind a port<br/><small>Architecture decision</small>"]:::unknown
    n135["What the app keeps stays on the device<br/><small>Architecture decision</small>"]:::held
    n136["The person's language, among those offered<br/><small>Architecture decision</small>"]:::held
    n137["A page first, the phones after<br/><small>Architecture decision</small>"]:::unknown
    n138["The app is played in memory first<br/><small>Architecture decision</small>"]:::held
    n139["Said aloud, the screen awake<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph product["Poselia · Product"]
    n140["The breath of a moment<br/><small>Requirement</small>"]:::held
    n141["Criteria of the breath of a moment<br/><small>Acceptance criteria</small>"]:::held
    n142["The breath sets the pace<br/><small>Goal</small>"]:::neutral
    n143["Content checked by people who practise<br/><small>Goal</small>"]:::neutral
    n144["The language of the app<br/><small>Requirement</small>"]:::held
    n145["Criteria of the language of the app<br/><small>Acceptance criteria</small>"]:::held
    n146["Criteria of the language of the app, when nothing is offered<br/><small>Acceptance criteria</small>"]:::held
    n147["The breath of someone who has set nothing<br/><small>Decision</small>"]:::neutral
    n148["In the person's language<br/><small>Goal</small>"]:::neutral
    n149["The phone stays on the mat<br/><small>Assumption</small>"]:::unknown
    n150["Practise yoga on one's own, guided<br/><small>Goal</small>"]:::neutral
  end
  subgraph scenarios["Poselia · Scenarios"]
    n151["At the edges<br/><small>Scenario</small>"]:::held
    n152["The body stays on the floor<br/><small>Scenario</small>"]:::held
    n153["What was composed stays<br/><small>Scenario</small>"]:::held
    n154["What the scenarios check of the landmarks, decided otherwise<br/><small>Message catalog</small>"]:::neutral
    n155["Sequences drawn by lot<br/><small>Scenario</small>"]:::held
    n156["Cases at the edges<br/><small>Decision</small>"]:::neutral
    n157["What the scenarios check at the edges<br/><small>Message catalog</small>"]:::neutral
    n158["The device's languages, given<br/><small>Function</small>"]:::held
    n159["Moments of the poses held<br/><small>Decision</small>"]:::neutral
    n160["Holding the poses<br/><small>Scenario</small>"]:::held
    n161["The language of the home page<br/><small>Scenario</small>"]:::held
    n162["The app in memory<br/><small>Technical choice</small>"]:::held
    n163["Landmarks where nobody wants them<br/><small>Scenario</small>"]:::held
    n164["Learning a sequence<br/><small>Scenario</small>"]:::held
    n165["The person's breath and voice<br/><small>Scenario</small>"]:::held
    n166["A practice follows the breath<br/><small>Scenario</small>"]:::held
    n167["A bowl that counts<br/><small>Function</small>"]:::held
    n168["A screen that records<br/><small>Function</small>"]:::held
    n169["What the scenarios check<br/><small>Message catalog</small>"]:::neutral
    n170["The device of the scenarios<br/><small>Decision</small>"]:::neutral
    n171["Moments a scenario looks at<br/><small>Decision</small>"]:::neutral
    n172["Moments of the settings a scenario looks at<br/><small>Decision</small>"]:::neutral
  end
  subgraph sdlc["Poselia · SDLC"]
    n173["Each decision of architecture serves the product<br/><small>Architecture rule</small>"]:::held
    n174["After the preview<br/><small>Obligation</small>"]:::neutral
    n175["After the public version<br/><small>Obligation</small>"]:::neutral
    n176["The page is checked, by hand too<br/><small>Obligation</small>"]:::neutral
    n177["Approved for the public<br/><small>Check</small>"]:::unknown
    n178["What a run on GitHub recorded, brought back<br/><small>Technical choice</small>"]:::unknown
    n179["Code serves the product<br/><small>Architecture rule</small>"]:::held
    n180["The code shown is verified<br/><small>Obligation</small>"]:::neutral
    n181["The code shown is verified, a gap said<br/><small>Obligation</small>"]:::neutral
    n182["The content, reviewed<br/><small>Review</small>"]:::unknown
    n183["The content is reviewed by a teacher<br/><small>Obligation</small>"]:::neutral
    n184["The decisions hold<br/><small>Obligation</small>"]:::neutral
    n185["What the environment's scenario checks<br/><small>Message catalog</small>"]:::neutral
    n186["The environment, as decided<br/><small>Function</small>"]:::held
    n187["What the scenarios of the public environment check at the edges<br/><small>Message catalog</small>"]:::neutral
    n188["What GitHub does at the edges, in the scenarios<br/><small>Decision</small>"]:::neutral
    n189["The public environment, set<br/><small>Shipment</small>"]:::unknown
    n190["What the environment's programs say<br/><small>Message catalog</small>"]:::neutral
    n191["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n192["What the device keeps, migrated<br/><small>Obligation</small>"]:::neutral
    n193["A machine<br/><small>Environment</small>"]:::neutral
    n194["The machine has what Poselia needs<br/><small>Check</small>"]:::unknown
    n195["The machine is asked first<br/><small>Architecture decision</small>"]:::unknown
    n196["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n197["How a change merges<br/><small>Policy</small>"]:::neutral
    n198["Merging no longer said in the settings<br/><small>Removal</small>"]:::neutral
    n199["On a phone<br/><small>Check</small>"]:::unknown
    n200["On the machine<br/><small>Technical choice</small>"]:::unknown
    n201["On the repository's site<br/><small>Shipment</small>"]:::unknown
    n202["The page is opened as a person would<br/><small>Scenario</small>"]:::held
    n203["Open the page<br/><small>Entry point</small>"]:::held
    n204["Where Poselia's runs are brought back from<br/><small>Function</small>"]:::unknown
    n205["The machines Poselia is shipped from<br/><small>Decision</small>"]:::neutral
    n206["What the machine runs, for Poselia<br/><small>Function</small>"]:::unknown
    n207["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n208["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n209["Poselia's page<br/><small>Artefact</small>"]:::unknown
    n210["How the page is opened<br/><small>Decision</small>"]:::neutral
    n211["The page opens<br/><small>Check</small>"]:::unknown
    n212["What the page is asked<br/><small>Function</small>"]:::held
    n213["People who try it on a phone<br/><small>Role</small>"]:::neutral
    n214["Place the page<br/><small>Entry point</small>"]:::held
    n215["The page is placed where it is served<br/><small>Scenario</small>"]:::held
    n216["Poselia's repository<br/><small>Decision</small>"]:::neutral
    n217["Poselia moved with Trame<br/><small>Amendment</small>"]:::neutral
    n218["Poselia's SDLC<br/><small>Component</small>"]:::neutral
    n219["A preview<br/><small>Shipment</small>"]:::unknown
    n220["The way of a preview<br/><small>Policy</small>"]:::neutral
    n221["When the preview runs on GitHub, and what it keeps there<br/><small>Decision</small>"]:::neutral
    n222["D2, decided on 4 December: the runner records what it ships as itself, for the person who started the workflow; GitHub attests what a job made; the public version is a stage after the preview, waiting behind its environment for one of the people who publish Poselia<br/><small>Amendment</small>"]:::neutral
    n223["The approval of the public version, named as a node<br/><small>Amendment</small>"]:::neutral
    n224["The preview's script<br/><small>Artefact</small>"]:::held
    n225["The preview's workflow<br/><small>Artefact</small>"]:::held
    n226["The product holds<br/><small>Obligation</small>"]:::neutral
    n227["The page is checked by programs<br/><small>Obligation</small>"]:::neutral
    n228["Where the public version is shipped from on GitHub<br/><small>Decision</small>"]:::neutral
    n229["The public environment, read<br/><small>Check</small>"]:::unknown
    n230["The way of a public version<br/><small>Policy</small>"]:::neutral
    n231["A public version<br/><small>Shipment</small>"]:::unknown
    n232["What people decided, published<br/><small>Obligation</small>"]:::neutral
    n233["Who publishes Poselia<br/><small>Role</small>"]:::neutral
    n234["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n235["D2, decided on 4 December: the runner records what it checks as itself, for the person who opened the pull request, never in their name<br/><small>Amendment</small>"]:::neutral
    n236["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n237["Read the public environment<br/><small>Entry point</small>"]:::held
    n238["The rules of the app hold<br/><small>Obligation</small>"]:::neutral
    n239["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n240["The evidence of a run on GitHub comes back<br/><small>Architecture decision</small>"]:::unknown
    n241["What the scenarios of the SDLC check<br/><small>Message catalog</small>"]:::neutral
    n242["What the scenarios of the SDLC check at the edges<br/><small>Message catalog</small>"]:::neutral
    n243["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n244["The SDLC is in the graph<br/><small>Architecture decision</small>"]:::unknown
    n245["What the scenarios of the SDLC write<br/><small>Decision</small>"]:::neutral
    n246["What the programs of the SDLC say<br/><small>Message catalog</small>"]:::neutral
    n247["Where the page is served<br/><small>Decision</small>"]:::neutral
    n248["Set the public environment<br/><small>Entry point</small>"]:::held
    n249["The way of a setting<br/><small>Policy</small>"]:::neutral
    n250["The public environment is set as decided<br/><small>Scenario</small>"]:::held
    n251["The way of the site<br/><small>Policy</small>"]:::neutral
    n252["A teacher who practises<br/><small>Role</small>"]:::neutral
    n253["Poselia<br/><small>Artefact</small>"]:::unknown
    n254["What the machine must have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph settings["Poselia · Settings"]
    n255["A phase set by the person<br/><small>Requirement</small>"]:::held
    n256["Criteria of a phase set by the person<br/><small>Acceptance criteria</small>"]:::held
    n257["The person's breath, kept<br/><small>Entity</small>"]:::held
    n258["Bounds of a breath<br/><small>Decision</small>"]:::neutral
    n259["A breath within its bounds<br/><small>Requirement</small>"]:::held
    n260["Criteria of a breath read back<br/><small>Acceptance criteria</small>"]:::held
    n261["Kept in the preferences of the device<br/><small>Technical choice</small>"]:::held
    n262["The landmarks the person chose<br/><small>Function</small>"]:::held
    n263["A breath measured by tapping<br/><small>Requirement</small>"]:::held
    n264["Criteria of a breath measured by tapping<br/><small>Acceptance criteria</small>"]:::held
    n265["Criteria of a breath measured by tapping, with one breath out less<br/><small>Acceptance criteria</small>"]:::held
    n266["The person's breath<br/><small>Function</small>"]:::held
    n267["Names of the settings<br/><small>Decision</small>"]:::neutral
    n268["The settings view<br/><small>Function</small>"]:::held
    n269["Show the settings<br/><small>Function</small>"]:::held
    n270["Tapping<br/><small>Decision</small>"]:::neutral
    n271["The voice the person chose<br/><small>Function</small>"]:::held
    n272["What the practice says and rings<br/><small>Decision</small>"]:::neutral
  end
  subgraph sound["Poselia · Sound"]
    n273["Sound of the bowl<br/><small>Decision</small>"]:::neutral
    n274["The browser's bowl<br/><small>Implementation</small>"]:::unknown
  end
  subgraph space["Poselia · Space"]
    n275["The axes of the mat<br/><small>Amendment</small>"]:::neutral
  end
  subgraph stage["Poselia · The stage"]
    n276["The browser's stage<br/><small>Implementation</small>"]:::unknown
    n277["Look of the mannequin<br/><small>Decision</small>"]:::neutral
    n278["Look of the landmarks<br/><small>Decision</small>"]:::neutral
    n279["Light of the stage<br/><small>Decision</small>"]:::neutral
    n280["Views of the stage<br/><small>Decision</small>"]:::neutral
    n281["three.js<br/><small>Package</small>"]:::held
    n282["three.js, its types<br/><small>Package</small>"]:::held
  end
  subgraph taken["Poselia · What it takes"]
    n283["commands<br/><small>Package</small>"]:::neutral
    n284["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::unknown
    n285["documents<br/><small>Package</small>"]:::neutral
    n286["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::unknown
    n287["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  n0 -->|Implements| n21
  n0 -->|Depends on| n9
  n0 -->|Depends on| n93
  n0 -->|Depends on| n130
  n0 -->|Depends on| n267
  n0 -->|Depends on| n75
  n0 -->|Depends on| n22
  n1 -->|Implements| n19
  n1 -->|Depends on| n87
  n1 -->|Depends on| n88
  n3 -->|Chooses| n1
  n3 -->|In| n18
  n3 -->|In| n23
  n4 -->|Serves| n150
  n4 -->|Serves| n148
  n4 -->|Depends on| n99
  n4 -->|Depends on| n96
  n4 -->|Depends on| n101
  n4 -->|Depends on| n81
  n4 -->|Depends on| n80
  n4 -->|Depends on| n94
  n4 -->|Depends on| n95
  n5 -->|Chooses| n0
  n5 -->|Chooses| n276
  n5 -->|Chooses| n274
  n5 -->|In| n18
  n7 -->|Uses the variables of| n2
  n7 -->|Uses the variables of| n6
  n7 -->|Styles| n4
  n7 -->|Styles| n94
  n7 -->|Styles| n129
  n7 -->|Styles| n268
  n7 -->|Styles| n76
  n8 -->|Delivers| n20
  n8 -->|For| n18
  n8 -->|Written in| n98
  n8 -->|Styled by| n7
  n8 -->|Serves| n150
  n10 -->|Serves| n150
  n10 -->|Part of| n20
  n10 -->|Depends on| n21
  n10 -->|Depends on| n19
  n10 -->|Depends on| n4
  n10 -->|Depends on| n96
  n10 -->|Depends on| n131
  n10 -->|Depends on| n269
  n10 -->|Depends on| n266
  n10 -->|Depends on| n79
  n10 -->|Depends on| n78
  n11 -->|Approves| n275
  n12 -->|Approves| n198
  n13 -->|Approves| n223
  n14 -->|Approves| n222
  n15 -->|Approves| n235
  n20 -->|Deployed in| n18
  n25 -->|Refines| n150
  n25 -->|Depends on| n46
  n26 -->|Accepts| n25
  n27 -->|Refines| n150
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
  n32 -->|Serves| n150
  n32 -->|Depends on| n30
  n32 -->|Depends on| n47
  n32 -->|Depends on| n46
  n33 -->|Refines| n150
  n33 -->|Depends on| n47
  n33 -->|Depends on| n46
  n33 -->|Depends on| n31
  n34 -->|Accepts| n33
  n35 -->|Accepts| n33
  n36 -->|Refines| n150
  n36 -->|Depends on| n47
  n36 -->|Depends on| n46
  n37 -->|Accepts| n36
  n38 -->|Refines| n150
  n38 -->|Depends on| n67
  n38 -->|Depends on| n46
  n38 -->|Depends on| n55
  n39 -->|Accepts| n38
  n41 -->|Refines| n150
  n42 -->|Accepts| n41
  n44 -->|Refines| n150
  n44 -->|Refines| n143
  n44 -->|Depends on| n38
  n44 -->|Depends on| n27
  n45 -->|Accepts| n44
  n46 -->|Serves| n150
  n48 -->|Refines| n150
  n48 -->|Depends on| n30
  n48 -->|Depends on| n47
  n48 -->|Depends on| n46
  n48 -->|Depends on| n32
  n48 -->|Depends on| n69
  n48 -->|Depends on| n40
  n49 -->|Accepts| n48
  n50 -->|Accepts| n48
  n52 -->|Refines| n150
  n52 -->|Refines| n143
  n52 -->|Depends on| n38
  n52 -->|Depends on| n27
  n52 -->|Depends on| n64
  n52 -->|Depends on| n51
  n52 -->|Depends on| n55
  n52 -->|Depends on| n66
  n53 -->|Accepts| n52
  n54 -->|Accepts| n52
  n56 -->|Refines| n150
  n56 -->|Depends on| n55
  n57 -->|Accepts| n56
  n58 -->|Refines| n150
  n58 -->|Depends on| n46
  n58 -->|Depends on| n60
  n58 -->|Depends on| n55
  n59 -->|Accepts| n58
  n61 -->|Refines| n150
  n61 -->|Depends on| n30
  n61 -->|Depends on| n46
  n61 -->|Depends on| n69
  n62 -->|Accepts| n61
  n63 -->|Accepts| n61
  n64 -->|Refines| n150
  n64 -->|Depends on| n30
  n64 -->|Depends on| n46
  n64 -->|Depends on| n55
  n65 -->|Accepts| n64
  n67 -->|Refines| n150
  n67 -->|Depends on| n30
  n67 -->|Depends on| n46
  n68 -->|Accepts| n67
  n69 -->|Refines| n150
  n69 -->|Depends on| n46
  n69 -->|Depends on| n43
  n70 -->|Accepts| n69
  n71 -->|Accepts| n69
  n72 -->|Refines| n150
  n72 -->|Depends on| n38
  n72 -->|Depends on| n27
  n72 -->|Depends on| n46
  n73 -->|Accepts| n72
  n74 -->|Serves| n150
  n74 -->|Depends on| n72
  n74 -->|Depends on| n82
  n74 -->|Depends on| n41
  n74 -->|Depends on| n103
  n74 -->|Depends on| n102
  n76 -->|Serves| n150
  n76 -->|Depends on| n99
  n76 -->|Depends on| n96
  n76 -->|Depends on| n101
  n76 -->|Depends on| n94
  n76 -->|Depends on| n95
  n76 -->|Depends on| n85
  n76 -->|Depends on| n82
  n77 -->|Serves| n150
  n77 -->|Depends on| n84
  n77 -->|Depends on| n85
  n79 -->|Serves| n150
  n79 -->|Depends on| n21
  n79 -->|Depends on| n76
  n79 -->|Depends on| n77
  n79 -->|Depends on| n74
  n79 -->|Depends on| n78
  n79 -->|Depends on| n131
  n82 -->|Refines| n150
  n83 -->|Accepts| n82
  n85 -->|Refines| n150
  n85 -->|Depends on| n84
  n86 -->|Accepts| n85
  n87 -->|Languages offered| n81
  n87 -->|Serves| n150
  n88 -->|Languages offered| n81
  n88 -->|Serves| n150
  n90 -->|Refines| n150
  n90 -->|Depends on| n89
  n91 -->|Accepts| n90
  n94 -->|Serves| n150
  n94 -->|Depends on| n30
  n94 -->|Depends on| n92
  n94 -->|Depends on| n93
  n95 -->|Serves| n150
  n95 -->|Depends on| n38
  n95 -->|Depends on| n27
  n96 -->|Serves| n148
  n96 -->|Depends on| n81
  n96 -->|Depends on| n144
  n96 -->|Depends on| n100
  n99 -->|Serves| n148
  n99 -->|Depends on| n103
  n99 -->|Depends on| n102
  n99 -->|Depends on| n96
  n101 -->|Serves| n148
  n101 -->|Depends on| n99
  n101 -->|Depends on| n96
  n102 -->|Written in| n97
  n102 -->|Translates| n103
  n103 -->|Written in| n98
  n105 -->|Refines| n150
  n105 -->|Depends on| n46
  n105 -->|Depends on| n58
  n105 -->|Depends on| n25
  n105 -->|Depends on| n104
  n105 -->|Depends on| n60
  n106 -->|Accepts| n105
  n107 -->|Accepts| n105
  n108 -->|Serves| n150
  n108 -->|Depends on| n105
  n108 -->|Depends on| n99
  n108 -->|Depends on| n101
  n110 -->|Serves| n150
  n111 -->|Serves| n150
  n112 -->|Serves| n150
  n113 -->|Serves| n150
  n114 -->|Serves| n150
  n115 -->|Serves| n150
  n116 -->|Serves| n150
  n117 -->|Serves| n150
  n119 -->|Refines| n142
  n119 -->|Depends on| n90
  n120 -->|Accepts| n119
  n121 -->|Refines| n142
  n121 -->|Depends on| n118
  n122 -->|Accepts| n121
  n123 -->|Refines| n142
  n124 -->|Accepts| n123
  n125 -->|Refines| n142
  n126 -->|Accepts| n125
  n127 -->|Refines| n142
  n128 -->|Accepts| n127
  n129 -->|Serves| n150
  n129 -->|Serves| n142
  n129 -->|Depends on| n127
  n129 -->|Depends on| n121
  n129 -->|Depends on| n125
  n129 -->|Depends on| n27
  n129 -->|Depends on| n108
  n129 -->|Depends on| n56
  n129 -->|Depends on| n109
  n129 -->|Depends on| n99
  n129 -->|Depends on| n96
  n129 -->|Depends on| n101
  n129 -->|Depends on| n80
  n131 -->|Serves| n150
  n131 -->|Depends on| n21
  n131 -->|Depends on| n16
  n131 -->|Depends on| n271
  n131 -->|Depends on| n262
  n131 -->|Depends on| n132
  n131 -->|Depends on| n129
  n131 -->|Depends on| n99
  n131 -->|Depends on| n96
  n131 -->|Depends on| n101
  n131 -->|Depends on| n280
  n132 -->|Serves| n150
  n132 -->|Serves| n142
  n132 -->|Depends on| n140
  n132 -->|Depends on| n38
  n132 -->|Depends on| n123
  n132 -->|Depends on| n119
  n133 -->|Serves| n142
  n133 -->|Applied by| n140
  n133 -->|Applied by| n123
  n134 -->|Serves| n143
  n134 -->|Applied by| n87
  n134 -->|Applied by| n19
  n134 -->|Applied by| n3
  n135 -->|Serves| n142
  n135 -->|Applied by| n261
  n136 -->|Serves| n148
  n136 -->|Applied by| n81
  n136 -->|Applied by| n144
  n137 -->|Serves| n150
  n137 -->|Applied by| n20
  n137 -->|Applied by| n8
  n137 -->|Applied by| n211
  n137 -->|Applied by| n5
  n138 -->|Serves| n150
  n138 -->|Applied by| n162
  n139 -->|Serves| n150
  n139 -->|Applied by| n149
  n139 -->|Applied by| n131
  n140 -->|Refines| n142
  n140 -->|Depends on| n147
  n141 -->|Accepts| n140
  n144 -->|Refines| n148
  n145 -->|Accepts| n144
  n146 -->|Accepts| n144
  n151 -->|Verifies| n4
  n151 -->|Verifies| n101
  n151 -->|Verifies| n99
  n151 -->|Verifies| n76
  n151 -->|Verifies| n132
  n151 -->|Verifies| n129
  n151 -->|Verifies| n74
  n151 -->|Verifies| n271
  n151 -->|Verifies| n268
  n151 -->|Verifies| n46
  n151 -->|In| n23
  n151 -->|Depends on| n4
  n151 -->|Depends on| n101
  n151 -->|Depends on| n99
  n151 -->|Depends on| n46
  n151 -->|Depends on| n76
  n151 -->|Depends on| n132
  n151 -->|Depends on| n129
  n151 -->|Depends on| n74
  n151 -->|Depends on| n271
  n151 -->|Depends on| n268
  n151 -->|Depends on| n85
  n151 -->|Depends on| n87
  n151 -->|Depends on| n88
  n151 -->|Depends on| n78
  n151 -->|Depends on| n156
  n151 -->|Depends on| n80
  n151 -->|Depends on| n98
  n151 -->|Depends on| n102
  n151 -->|Depends on| n103
  n151 -->|Depends on| n157
  n152 -->|Verifies| n132
  n152 -->|Verifies| n129
  n152 -->|Verifies| n131
  n152 -->|Verifies| n27
  n152 -->|Verifies| n64
  n152 -->|Verifies| n61
  n152 -->|Verifies| n48
  n152 -->|Verifies| n36
  n152 -->|Verifies| n33
  n152 -->|Verifies| n46
  n152 -->|Verifies| n38
  n152 -->|Verifies| n67
  n152 -->|Verifies| n69
  n152 -->|Verifies| n32
  n152 -->|In| n23
  n152 -->|Depends on| n10
  n152 -->|Depends on| n24
  n152 -->|Depends on| n171
  n152 -->|Depends on| n64
  n152 -->|Depends on| n66
  n152 -->|Depends on| n47
  n152 -->|Depends on| n102
  n152 -->|Depends on| n169
  n153 -->|Verifies| n79
  n153 -->|Verifies| n10
  n153 -->|In| n23
  n153 -->|Depends on| n10
  n153 -->|Depends on| n24
  n153 -->|Depends on| n159
  n153 -->|Depends on| n157
  n154 -->|Written in| n97
  n155 -->|Verifies| n77
  n155 -->|Verifies| n74
  n155 -->|Verifies| n85
  n155 -->|Verifies| n82
  n155 -->|Verifies| n72
  n155 -->|Verifies| n132
  n155 -->|Verifies| n129
  n155 -->|In| n23
  n155 -->|Depends on| n77
  n155 -->|Depends on| n74
  n155 -->|Depends on| n132
  n155 -->|Depends on| n129
  n155 -->|Depends on| n87
  n155 -->|Depends on| n85
  n155 -->|Depends on| n64
  n155 -->|Depends on| n66
  n155 -->|Depends on| n47
  n155 -->|Depends on| n159
  n155 -->|Depends on| n169
  n157 -->|Written in| n97
  n158 -->|Depends on| n170
  n160 -->|Verifies| n79
  n160 -->|Verifies| n76
  n160 -->|Verifies| n77
  n160 -->|Verifies| n74
  n160 -->|Verifies| n131
  n160 -->|Verifies| n132
  n160 -->|Verifies| n129
  n160 -->|Verifies| n123
  n160 -->|Verifies| n119
  n160 -->|Verifies| n271
  n160 -->|Verifies| n167
  n160 -->|In| n23
  n160 -->|Depends on| n10
  n160 -->|Depends on| n24
  n160 -->|Depends on| n17
  n160 -->|Depends on| n78
  n160 -->|Depends on| n159
  n160 -->|Depends on| n47
  n160 -->|Depends on| n102
  n160 -->|Depends on| n169
  n161 -->|Verifies| n10
  n161 -->|Verifies| n4
  n161 -->|Verifies| n96
  n161 -->|Verifies| n99
  n161 -->|Verifies| n94
  n161 -->|Verifies| n95
  n161 -->|Verifies| n1
  n161 -->|Verifies| n158
  n161 -->|Verifies| n168
  n161 -->|In| n23
  n161 -->|Depends on| n10
  n161 -->|Depends on| n24
  n161 -->|Depends on| n100
  n161 -->|Depends on| n97
  n161 -->|Depends on| n98
  n161 -->|Depends on| n102
  n161 -->|Depends on| n103
  n161 -->|Depends on| n169
  n161 -->|Depends on| n87
  n161 -->|Depends on| n88
  n162 -->|Chooses| n168
  n162 -->|Chooses| n167
  n162 -->|Chooses| n158
  n162 -->|In| n23
  n163 -->|Verifies| n129
  n163 -->|Verifies| n131
  n163 -->|In| n23
  n163 -->|Decides for itself| n109
  n163 -->|Depends on| n10
  n163 -->|Depends on| n24
  n163 -->|Depends on| n159
  n163 -->|Depends on| n102
  n163 -->|Depends on| n154
  n164 -->|Verifies| n10
  n164 -->|Verifies| n131
  n164 -->|Verifies| n132
  n164 -->|Verifies| n129
  n164 -->|Verifies| n108
  n164 -->|Verifies| n105
  n164 -->|Verifies| n262
  n164 -->|In| n23
  n164 -->|Depends on| n10
  n164 -->|Depends on| n24
  n164 -->|Depends on| n78
  n164 -->|Depends on| n159
  n164 -->|Depends on| n102
  n164 -->|Depends on| n169
  n164 -->|Depends on| n87
  n164 -->|Depends on| n100
  n165 -->|Verifies| n269
  n165 -->|Verifies| n268
  n165 -->|Verifies| n266
  n165 -->|Verifies| n271
  n165 -->|Verifies| n263
  n165 -->|Verifies| n255
  n165 -->|Verifies| n10
  n165 -->|In| n23
  n165 -->|Depends on| n10
  n165 -->|Depends on| n24
  n165 -->|Depends on| n266
  n165 -->|Depends on| n172
  n165 -->|Depends on| n102
  n165 -->|Depends on| n169
  n166 -->|Verifies| n131
  n166 -->|Verifies| n132
  n166 -->|Verifies| n129
  n166 -->|Verifies| n10
  n166 -->|In| n23
  n166 -->|Depends on| n10
  n166 -->|Depends on| n24
  n166 -->|Depends on| n171
  n166 -->|Depends on| n102
  n166 -->|Depends on| n97
  n166 -->|Depends on| n169
  n167 -->|Implements| n16
  n167 -->|Implements| n17
  n168 -->|Implements| n21
  n168 -->|Implements| n24
  n169 -->|Written in| n97
  n174 -->|Serves| n150
  n175 -->|Serves| n150
  n176 -->|Serves| n150
  n177 -->|Checks| n209
  n177 -->|Signed by| n233
  n178 -->|Chooses| n204
  n178 -->|In| n193
  n180 -->|Serves| n150
  n181 -->|Serves| n150
  n182 -->|Reviews| n87
  n182 -->|Reviews| n88
  n182 -->|By the role| n252
  n183 -->|Serves| n143
  n184 -->|Serves| n150
  n185 -->|Written in| n97
  n186 -->|Serves| n150
  n186 -->|Depends on| n228
  n186 -->|Depends on| n233
  n187 -->|Written in| n97
  n189 -->|Requires| n229
  n189 -->|Deployed by| n248
  n189 -->|Programs assembled for| n193
  n189 -->|Follows the policy| n249
  n190 -->|Written in| n97
  n191 -->|Ships| n253
  n191 -->|Follows the policy| n197
  n192 -->|Serves| n150
  n194 -->|Verifies| n206
  n195 -->|Serves| n150
  n195 -->|Applied by| n254
  n195 -->|Applied by| n194
  n196 -->|Serves| n150
  n196 -->|Applied by| n207
  n197 -->|Its obligations| n232
  n198 -->|Removes| n234
  n199 -->|Checks| n209
  n199 -->|Signed by| n213
  n199 -->|Verifies| n274
  n200 -->|In| n193
  n201 -->|Ships| n209
  n201 -->|Programs assembled for| n193
  n201 -->|Follows the policy| n251
  n202 -->|Verifies| n203
  n202 -->|Verifies| n212
  n202 -->|In| n23
  n202 -->|Depends on| n203
  n202 -->|Depends on| n209
  n202 -->|Depends on| n212
  n202 -->|Depends on| n246
  n202 -->|Depends on| n81
  n202 -->|Depends on| n245
  n202 -->|Depends on| n241
  n202 -->|Depends on| n242
  n203 -->|Serves| n150
  n203 -->|Part of| n218
  n203 -->|Depends on| n209
  n203 -->|Depends on| n81
  n203 -->|Depends on| n212
  n203 -->|Depends on| n210
  n203 -->|Depends on| n246
  n204 -->|Serves| n150
  n204 -->|Depends on| n216
  n206 -->|Depends on| n205
  n207 -->|In| n193
  n208 -->|Serves| n150
  n209 -->|Produced by| n8
  n211 -->|Checks| n209
  n211 -->|Run by| n203
  n211 -->|Verifies| n0
  n211 -->|Verifies| n276
  n212 -->|Serves| n150
  n212 -->|Depends on| n9
  n212 -->|Depends on| n75
  n212 -->|Depends on| n130
  n214 -->|Serves| n150
  n214 -->|Part of| n218
  n214 -->|Depends on| n209
  n214 -->|Depends on| n247
  n214 -->|Depends on| n246
  n215 -->|Verifies| n214
  n215 -->|In| n23
  n215 -->|Depends on| n214
  n215 -->|Depends on| n209
  n215 -->|Depends on| n247
  n215 -->|Depends on| n245
  n215 -->|Depends on| n241
  n217 -->|Amends| n216
  n218 -->|Deployed in| n193
  n219 -->|Ships| n209
  n219 -->|Requires| n194
  n219 -->|Deployed by| n214
  n219 -->|Programs assembled for| n193
  n219 -->|Follows the policy| n220
  n220 -->|Its obligations| n181
  n220 -->|Its obligations| n227
  n220 -->|Its obligations| n238
  n220 -->|Its obligations| n208
  n220 -->|Its obligations| n192
  n222 -->|Amends| n221
  n223 -->|Amends| n221
  n223 -->|Replaces| n222
  n224 -->|Runs elsewhere| n219
  n225 -->|Runs elsewhere| n219
  n225 -->|Then runs, each once the one before shipped| n231
  n225 -->|Its writer's settings| n221
  n225 -->|Makes available, once shipped| n209
  n226 -->|Serves| n150
  n227 -->|Serves| n150
  n229 -->|Run by| n237
  n230 -->|Its obligations| n174
  n230 -->|Its obligations| n180
  n230 -->|Its obligations| n226
  n230 -->|Its obligations| n184
  n230 -->|Its obligations| n183
  n230 -->|Its obligations| n176
  n230 -->|Its obligations| n238
  n230 -->|Its obligations| n208
  n230 -->|Its obligations| n192
  n231 -->|Ships| n209
  n231 -->|Requires| n194
  n231 -->|Deployed by| n214
  n231 -->|Programs assembled for| n193
  n231 -->|Follows the policy| n230
  n232 -->|Serves| n150
  n235 -->|Amends| n234
  n236 -->|Runs elsewhere| n191
  n236 -->|Its writer's settings| n234
  n237 -->|Serves| n150
  n237 -->|Part of| n218
  n237 -->|Depends on| n216
  n237 -->|Depends on| n186
  n237 -->|Depends on| n190
  n238 -->|Serves| n150
  n239 -->|Ships| n225
  n239 -->|Ships| n224
  n239 -->|Ships| n236
  n240 -->|Serves| n150
  n240 -->|Applied by| n204
  n240 -->|Applied by| n178
  n241 -->|Written in| n97
  n242 -->|Written in| n97
  n243 -->|In| n23
  n244 -->|Serves| n143
  n244 -->|Serves| n150
  n244 -->|Applied by| n219
  n244 -->|Applied by| n231
  n244 -->|Applied by| n211
  n244 -->|Applied by| n199
  n244 -->|Applied by| n182
  n244 -->|Applied by| n203
  n244 -->|Applied by| n214
  n244 -->|Applied by| n179
  n244 -->|Applied by| n173
  n244 -->|Applied by| n225
  n244 -->|Applied by| n224
  n244 -->|Applied by| n239
  n244 -->|Applied by| n200
  n244 -->|Applied by| n243
  n246 -->|Written in| n97
  n248 -->|Serves| n150
  n248 -->|Part of| n218
  n248 -->|Depends on| n216
  n248 -->|Depends on| n186
  n248 -->|Depends on| n190
  n249 -->|Its obligations| n227
  n250 -->|Verifies| n237
  n250 -->|Verifies| n248
  n250 -->|Verifies| n186
  n250 -->|In| n23
  n250 -->|Depends on| n237
  n250 -->|Depends on| n248
  n250 -->|Depends on| n186
  n250 -->|Depends on| n228
  n250 -->|Depends on| n190
  n250 -->|Depends on| n185
  n250 -->|Depends on| n242
  n250 -->|Depends on| n216
  n250 -->|Depends on| n188
  n250 -->|Depends on| n187
  n251 -->|Its obligations| n175
  n254 -->|Chooses| n206
  n254 -->|In| n193
  n255 -->|Refines| n142
  n255 -->|Depends on| n258
  n256 -->|Accepts| n255
  n257 -->|Serves| n142
  n259 -->|Refines| n142
  n259 -->|Depends on| n258
  n260 -->|Accepts| n259
  n261 -->|In| n18
  n261 -->|In| n23
  n262 -->|Serves| n150
  n262 -->|Depends on| n100
  n263 -->|Refines| n142
  n263 -->|Depends on| n258
  n263 -->|Depends on| n270
  n264 -->|Accepts| n263
  n265 -->|Accepts| n263
  n266 -->|Serves| n142
  n266 -->|Depends on| n257
  n266 -->|Depends on| n259
  n268 -->|Serves| n142
  n268 -->|Serves| n150
  n268 -->|Depends on| n99
  n268 -->|Depends on| n96
  n269 -->|Serves| n142
  n269 -->|Serves| n150
  n269 -->|Depends on| n21
  n269 -->|Depends on| n266
  n269 -->|Depends on| n271
  n269 -->|Depends on| n268
  n269 -->|Depends on| n255
  n269 -->|Depends on| n263
  n269 -->|Depends on| n147
  n271 -->|Serves| n150
  n271 -->|Depends on| n272
  n274 -->|Implements| n16
  n274 -->|Depends on| n273
  n276 -->|Implements| n22
  n276 -->|Uses| n281
  n276 -->|Uses| n282
  n276 -->|Depends on| n277
  n276 -->|Depends on| n279
  n276 -->|Depends on| n280
  n276 -->|Depends on| n278
  n283 -->|Serves| n150
  n284 -->|In| n193
  n285 -->|Serves| n150
  n286 -->|In| n18
  n287 -->|Serves| n150
  n287 -->|Applied by| n284
  n287 -->|Applied by| n286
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
  n87 -.->|Depends on| n147
  n88 -.->|Depends on| n80
  n88 -.->|Depends on| n140
  n88 -.->|Depends on| n90
  n88 -.->|Depends on| n41
  n88 -.->|Depends on| n85
  n106 -.->|Depends on| n38
  n106 -.->|Depends on| n27
  n106 -.->|Depends on| n25
  n107 -.->|Depends on| n38
  n107 -.->|Depends on| n27
  n174 -.->|Depends on| n219
  n175 -.->|Depends on| n231
  n223 -.->|Depends on| n177
  n222 -.-|Overlaps| n223
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n11,n12,n13,n14,n15,n198,n217,n222,n223,n235,n275 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
