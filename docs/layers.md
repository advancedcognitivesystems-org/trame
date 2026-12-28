# Layers

*The graph in force on 28 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph approvals["Trame · Approvals"]
    n0["Approval of the example's shape, which plays signing in<br/><small>Approval</small>"]:::neutral
    n1["Approval of the example's entry point guarded by an agent's limit<br/><small>Approval</small>"]:::neutral
    n2["Approval of libs/access's check required on each pull request<br/><small>Approval</small>"]:::neutral
    n3["Approval of libs/signatures's check required on each pull request<br/><small>Approval</small>"]:::neutral
    n4["Approval of the repository's site on GitHub Pages<br/><small>Approval</small>"]:::neutral
    n5["Approval of the npm workflow installing nothing besides<br/><small>Approval</small>"]:::neutral
    n6["Approval of the pull requests' workflow installing nothing besides<br/><small>Approval</small>"]:::neutral
    n7["Approval of libs/signatures as a project of the repository<br/><small>Approval</small>"]:::neutral
    n8["Approval of libs/npm as a project of the repository<br/><small>Approval</small>"]:::neutral
    n9["Approval of Trame reading Poselia, since replaced<br/><small>Approval</small>"]:::neutral
    n10["Approval of Trame reading examples/staged<br/><small>Approval</small>"]:::neutral
    n11["Approval of libs/access as a project of the repository<br/><small>Approval</small>"]:::neutral
    n12["Approval of the scenarios' application, Trame's own<br/><small>Approval</small>"]:::neutral
    n13["Approval of the page the scenarios deliver<br/><small>Approval</small>"]:::neutral
    n14["Approval of libs/signatures's graph on the site<br/><small>Approval</small>"]:::neutral
    n15["Approval of libs/access's graph on the site<br/><small>Approval</small>"]:::neutral
  end
  subgraph architecture["Trame · Architecture"]
    n16["Where an amendment goes<br/><small>Port</small>"]:::neutral
    n17["Browser<br/><small>Environment</small>"]:::neutral
    n18["Bundling<br/><small>Port</small>"]:::neutral
    n19["Clock<br/><small>Port</small>"]:::neutral
    n20["What the code ran<br/><small>Port</small>"]:::neutral
    n21["Command line<br/><small>Port</small>"]:::neutral
    n22["File reading<br/><small>Port</small>"]:::neutral
    n23["File trees<br/><small>Port</small>"]:::neutral
    n24["File writing<br/><small>Port</small>"]:::neutral
    n25["Hashing<br/><small>Port</small>"]:::neutral
    n26["Results kept<br/><small>Port</small>"]:::neutral
    n27["Runs kept<br/><small>Port</small>"]:::neutral
    n28["Effects come from the vocabulary<br/><small>Architecture rule</small>"]:::held
    n29["Local<br/><small>Environment</small>"]:::neutral
    n30["Module loader<br/><small>Port</small>"]:::neutral
    n31["Only commands write<br/><small>Architecture rule</small>"]:::held
    n32["Packages installed<br/><small>Port</small>"]:::neutral
    n33["Reports on packages<br/><small>Port</small>"]:::neutral
    n34["Paths<br/><small>Port</small>"]:::neutral
    n35["Prelude<br/><small>Port</small>"]:::neutral
    n36["Process<br/><small>Port</small>"]:::neutral
    n37["Process log<br/><small>Port</small>"]:::neutral
    n38["Programs<br/><small>Port</small>"]:::neutral
    n39["What a project reads besides its libraries<br/><small>Port</small>"]:::neutral
    n40["Where readings are kept<br/><small>Port</small>"]:::neutral
    n41["Rendering does not read the graph<br/><small>Architecture rule</small>"]:::held
    n42["Where runs are kept<br/><small>Port</small>"]:::neutral
    n43["A session of Claude Code<br/><small>Environment</small>"]:::neutral
    n44["Syntax trees<br/><small>Port</small>"]:::neutral
    n45["Terminal<br/><small>Port</small>"]:::neutral
    n46["Terminal log<br/><small>Port</small>"]:::neutral
    n47["Test<br/><small>Environment</small>"]:::neutral
    n48["Trame on the command line<br/><small>Component</small>"]:::neutral
    n49["Type checking<br/><small>Port</small>"]:::neutral
    n50["TypeScript compiler<br/><small>Port</small>"]:::neutral
    n51["Write log<br/><small>Port</small>"]:::neutral
  end
  subgraph branches["Trame · Branches"]
    n52["How a branch is classed<br/><small>Function</small>"]:::held
    n53["The branches of code<br/><small>Decision</small>"]:::neutral
    n54["Which branches are refused<br/><small>Decision</small>"]:::neutral
    n55["The scenarios run each branch both ways<br/><small>Architecture decision</small>"]:::held
    n56["Which branches the scenarios run both ways<br/><small>Decision</small>"]:::neutral
    n57["Every branch is classed by what decides it<br/><small>Architecture decision</small>"]:::held
    n58["A sample of two ways<br/><small>Function</small>"]:::held
    n59["The limit of the sample of two ways<br/><small>Decision</small>"]:::neutral
    n60["Where the sample's branch is<br/><small>Decision</small>"]:::neutral
    n61["What a dependency brings a branch<br/><small>Decision</small>"]:::neutral
  end
  subgraph browser["Trame · The page in a browser"]
    n62["Trame's page, assembled<br/><small>Architecture decision</small>"]:::held
    n63["The browser runs the page<br/><small>Technical choice</small>"]:::held
  end
  subgraph command-scenarios["Trame · Scenarios of the commands"]
    n64["An adoption recorded<br/><small>Scenario</small>"]:::held
    n65["What an adoption is checked with<br/><small>Decision</small>"]:::neutral
    n66["An advance, in memory<br/><small>Scenario</small>"]:::held
    n67["What the engines an advance starts answer in a scenario<br/><small>Decision</small>"]:::neutral
    n68["An advance that stops, or refuses its candidate<br/><small>Scenario</small>"]:::held
    n69["What an amendment is checked with<br/><small>Decision</small>"]:::neutral
    n70["An approval recorded<br/><small>Scenario</small>"]:::held
    n71["Who approves an amendment, in the scenarios<br/><small>Decision</small>"]:::neutral
    n72["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n73["A body is read and checked<br/><small>Scenario</small>"]:::held
    n74["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n75["What a project publishes, in a scenario<br/><small>Decision</small>"]:::neutral
    n76["The command line<br/><small>Scenario</small>"]:::held
    n77["A component assembled<br/><small>Scenario</small>"]:::held
    n78["A component run<br/><small>Scenario</small>"]:::held
    n79["Declarations published<br/><small>Scenario</small>"]:::held
    n80["The doctor<br/><small>Scenario</small>"]:::held
    n81["Who the doctor is asked for<br/><small>Decision</small>"]:::neutral
    n82["The engine's API<br/><small>Scenario</small>"]:::held
    n83["Evidence brought back<br/><small>Scenario</small>"]:::held
    n84["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n85["An example's output written again<br/><small>Scenario</small>"]:::held
    n86["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n87["A library carries kinds<br/><small>Scenario</small>"]:::held
    n88["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n89["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n90["A library released<br/><small>Scenario</small>"]:::held
    n91["A team a library declares<br/><small>Decision</small>"]:::neutral
    n92["The manifest written<br/><small>Scenario</small>"]:::held
    n93["Measured on demand<br/><small>Scenario</small>"]:::held
    n94["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n95["The packages audited<br/><small>Scenario</small>"]:::held
    n96["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n97["The packages upgraded<br/><small>Scenario</small>"]:::held
    n98["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n99["The page delivered<br/><small>Scenario</small>"]:::held
    n100["A part of a value removed<br/><small>Scenario</small>"]:::held
    n101["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n102["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n103["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n104["A command of the project<br/><small>Scenario</small>"]:::held
    n105["A project repaired<br/><small>Scenario</small>"]:::held
    n106["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n107["A project started<br/><small>Scenario</small>"]:::held
    n108["A published value changed<br/><small>Scenario</small>"]:::held
    n109["The registry filled<br/><small>Scenario</small>"]:::held
    n110["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n111["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n112["The application of the scenarios is Trame's own<br/><small>Amendment</small>"]:::neutral
    n113["The page the scenarios deliver<br/><small>Amendment</small>"]:::neutral
    n114["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n115["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n116["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n117["A library's team answers through the compilation<br/><small>Scenario</small>"]:::held
    n118["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n119["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n120["A value amended<br/><small>Scenario</small>"]:::held
    n121["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n122["The actor a name speaks for<br/><small>Function</small>"]:::held
    n123["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n124["Advance<br/><small>Entry point</small>"]:::held
    n125["Amend<br/><small>Entry point</small>"]:::held
    n126["An amendment prepared<br/><small>Function</small>"]:::held
    n127["Assemble a component<br/><small>Entry point</small>"]:::held
    n128["Assembler<br/><small>Function</small>"]:::held
    n129["Audit the packages<br/><small>Entry point</small>"]:::held
    n130["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n131["Deliver<br/><small>Entry point</small>"]:::held
    n132["Ask the machine<br/><small>Entry point</small>"]:::held
    n133["Evidence brought back<br/><small>Function</small>"]:::held
    n134["Evidence given<br/><small>Function</small>"]:::held
    n135["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n136["Rewriting an example<br/><small>Function</small>"]:::held
    n137["Examples<br/><small>Entry point</small>"]:::held
    n138["Help<br/><small>Entry point</small>"]:::held
    n139["Start a project<br/><small>Entry point</small>"]:::held
    n140["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n141["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n142["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n143["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n144["Preparation<br/><small>Function</small>"]:::held
    n145["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n146["The project's commands<br/><small>Function</small>"]:::held
    n147["The project's page<br/><small>Function</small>"]:::held
    n148["Publish<br/><small>Entry point</small>"]:::held
    n149["Record evidence<br/><small>Entry point</small>"]:::held
    n150["A module of references<br/><small>Function</small>"]:::held
    n151["Fill the registry<br/><small>Entry point</small>"]:::held
    n152["Release a version<br/><small>Entry point</small>"]:::held
    n153["Render a view<br/><small>Function</small>"]:::held
    n154["Run a component<br/><small>Entry point</small>"]:::held
    n155["Ship<br/><small>Entry point</small>"]:::held
    n156["What a project takes, written<br/><small>Function</small>"]:::held
    n157["Test the laws<br/><small>Entry point</small>"]:::held
    n158["Upgrade<br/><small>Entry point</small>"]:::held
    n159["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n160["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n161["Default rank<br/><small>Decision</small>"]:::neutral
    n162["Documentation comment<br/><small>Decision</small>"]:::neutral
    n163["The frozen API<br/><small>Standard</small>"]:::neutral
    n164["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n165["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n166["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n167["The language's names<br/><small>Decision</small>"]:::neutral
    n168["Project layout<br/><small>Decision</small>"]:::neutral
    n169["The owners' acts on the command line<br/><small>Standard</small>"]:::neutral
    n170["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n171["How a project starts<br/><small>Decision</small>"]:::neutral
    n172["Names of steps<br/><small>Decision</small>"]:::neutral
    n173["Trame's commands<br/><small>Standard</small>"]:::neutral
    n174["Trame's environment<br/><small>Standard</small>"]:::neutral
    n175["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n176["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n177["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n178["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n179["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n180["Asking<br/><small>Function</small>"]:::held
    n181["The clock gives the day<br/><small>Implementation</small>"]:::held
    n182["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n183["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n184["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n185["A file written is read back<br/><small>Implementation</small>"]:::held
    n186["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n187["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n188["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n189["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n190["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n191["The time passes<br/><small>Implementation</small>"]:::held
    n192["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n193["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n194["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n195["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n196["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n197["Assembly<br/><small>Function</small>"]:::held
    n198["Compilation API<br/><small>Function</small>"]:::held
    n199["Compiler<br/><small>Function</small>"]:::held
    n200["Cycles<br/><small>Function</small>"]:::held
    n201["Date bundle<br/><small>Function</small>"]:::held
    n202["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n203["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n204["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n205["Fingerprints<br/><small>Function</small>"]:::held
    n206["A measure in a fresh process<br/><small>Function</small>"]:::held
    n207["Pseudo-random generator<br/><small>Function</small>"]:::held
    n208["Graph<br/><small>Function</small>"]:::held
    n209["Judged harder<br/><small>Function</small>"]:::held
    n210["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n211["Laws<br/><small>Function</small>"]:::held
    n212["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n213["Lock<br/><small>Function</small>"]:::held
    n214["Machine outputs<br/><small>Function</small>"]:::held
    n215["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n216["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n217["Payload<br/><small>Function</small>"]:::held
    n218["Positions<br/><small>Function</small>"]:::held
    n219["Project<br/><small>Function</small>"]:::held
    n220["The runs of a project<br/><small>Function</small>"]:::held
    n221["References<br/><small>Function</small>"]:::held
    n222["The engine started again<br/><small>Function</small>"]:::held
    n223["A shipment's pipeline<br/><small>Function</small>"]:::held
    n224["Static reading<br/><small>Function</small>"]:::held
    n225["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n226["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n227["Views<br/><small>Function</small>"]:::held
    n228["Watching a project<br/><small>Function</small>"]:::held
    n229["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n230["Accept a candidate<br/><small>Requirement</small>"]:::held
    n231["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n232["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n233["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n234["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n235["Records of the releases<br/><small>Function</small>"]:::held
    n236["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n237["Drivers<br/><small>Function</small>"]:::held
    n238["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n239["Answers without crashing<br/><small>Requirement</small>"]:::held
    n240["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n241["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n242["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n243["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n244["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n245["Complete declaration<br/><small>Requirement</small>"]:::held
    n246["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n247["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n248["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n249["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n250["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n251["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n252["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n253["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n254["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n255["Same input, same answer<br/><small>Requirement</small>"]:::held
    n256["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n257["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n258["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n259["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n260["What belongs to a library<br/><small>Requirement</small>"]:::held
    n261["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n262["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n263["A release is settled<br/><small>Requirement</small>"]:::held
    n264["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n265["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n266["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n267["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n268["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n269["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n270["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n271["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n272["Language<br/><small>Decision</small>"]:::neutral
    n273["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n274["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n275["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n276["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n277["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n278["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n279["Grammar of Bash<br/><small>Package</small>"]:::held
    n280["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n281["Grammar of CSS<br/><small>Package</small>"]:::held
    n282["The renderers of documents<br/><small>Package</small>"]:::neutral
    n283["esbuild<br/><small>Package</small>"]:::held
    n284["The commands every project runs<br/><small>Package</small>"]:::neutral
    n285["GitHub<br/><small>Package</small>"]:::neutral
    n286["Grammar of HCL<br/><small>Package</small>"]:::held
    n287["Grammar of HTML<br/><small>Package</small>"]:::held
    n288["The judgment<br/><small>Package</small>"]:::neutral
    n289["The questions of the machine<br/><small>Package</small>"]:::neutral
    n290["Types of Node.js<br/><small>Package</small>"]:::held
    n291["npm's clean install<br/><small>Standard</small>"]:::neutral
    n292["npm<br/><small>Package</small>"]:::neutral
    n293["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n294["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n295["The people of the repository<br/><small>Package</small>"]:::neutral
    n296["The signatures<br/><small>Package</small>"]:::neutral
    n297["The standard library<br/><small>Package</small>"]:::neutral
    n298["tsx<br/><small>Package</small>"]:::held
    n299["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n300["TypeScript<br/><small>Package</small>"]:::held
    n301["TypeScript 7<br/><small>Package</small>"]:::held
    n302["Order of versions<br/><small>Function</small>"]:::held
    n303["web-tree-sitter<br/><small>Package</small>"]:::held
    n304["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n305["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n306["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n307["The page's program<br/><small>Decision</small>"]:::neutral
    n308["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n309["One place for every engine<br/><small>Function</small>"]:::held
    n310["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n311["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n312["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n313["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n314["System files, for reading<br/><small>Implementation</small>"]:::held
    n315["Trees on disk<br/><small>Implementation</small>"]:::held
    n316["System files, for writing<br/><small>Implementation</small>"]:::held
    n317["Each origin its source<br/><small>Technical choice</small>"]:::held
    n318["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n319["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n320["esbuild<br/><small>Implementation</small>"]:::unknown
    n321["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n322["Example process<br/><small>Function</small>"]:::held
    n323["Example project<br/><small>Decision</small>"]:::neutral
    n324["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n325["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n326["Amendments in place<br/><small>Implementation</small>"]:::held
    n327["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n328["Packages by their local path<br/><small>Implementation</small>"]:::held
    n329["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n330["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n331["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n332["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n333["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n334["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n335["Terminal in memory<br/><small>Function</small>"]:::held
    n336["Command line<br/><small>Implementation</small>"]:::held
    n337["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n338["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n339["Node paths<br/><small>Implementation</small>"]:::held
    n340["NodePlatform<br/><small>Technical choice</small>"]:::held
    n341["Node process<br/><small>Implementation</small>"]:::held
    n342["Node programs<br/><small>Implementation</small>"]:::held
    n343["Node terminal<br/><small>Implementation</small>"]:::held
    n344["No installer in test<br/><small>Implementation</small>"]:::held
    n345["No registry in test<br/><small>Function</small>"]:::held
    n346["npm installs<br/><small>Implementation</small>"]:::held
    n347["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n348["npm's reports<br/><small>Implementation</small>"]:::held
    n349["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n350["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n351["Packages by their origin<br/><small>Implementation</small>"]:::held
    n352["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n353["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n354["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n355["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n356["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n357["Results kept in the process<br/><small>Implementation</small>"]:::held
    n358["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n359["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n360["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n361["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n362["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n363["Stopped clock<br/><small>Function</small>"]:::held
    n364["System clock<br/><small>Implementation</small>"]:::held
    n365["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n366["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n367["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n368["Trame's prelude<br/><small>Implementation</small>"]:::held
    n369["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n370["tsx loader<br/><small>Implementation</small>"]:::held
    n371["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n372["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n373["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n374["V8's coverage<br/><small>Implementation</small>"]:::held
    n375["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n376["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n377["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n378["An approval is its owner's signed act<br/><small>Architecture decision</small>"]:::held
    n379["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n380["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n381["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n382["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n383["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n384["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n385["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n386["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n387["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n388["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n389["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n390["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n391["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n392["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n393["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n394["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n395["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n396["A node named in a value is linked<br/><small>Architecture decision</small>"]:::held
    n397["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n398["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n399["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n400["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n401["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n402["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n403["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n404["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n405["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n406["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n407["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n408["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n409["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n410["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n411["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n412["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n413["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n414["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n415["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n416["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n417["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n418["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n419["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n420["Candidate dates<br/><small>Decision</small>"]:::neutral
    n421["Claim sets<br/><small>Decision</small>"]:::neutral
    n422["A specification that runs<br/><small>Goal</small>"]:::neutral
    n423["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n424["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n425["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n426["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n427["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n428["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n429["A single source of truth<br/><small>Goal</small>"]:::neutral
    n430["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n431["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n432["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n433["Generation 1<br/><small>Release</small>"]:::neutral
    n434["Generation 10<br/><small>Release</small>"]:::neutral
    n435["Generation 100<br/><small>Release</small>"]:::neutral
    n436["Generation 101<br/><small>Release</small>"]:::neutral
    n437["Generation 102<br/><small>Release</small>"]:::neutral
    n438["Generation 103<br/><small>Release</small>"]:::neutral
    n439["Generation 104<br/><small>Release</small>"]:::neutral
    n440["Generation 105<br/><small>Release</small>"]:::neutral
    n441["Generation 106<br/><small>Release</small>"]:::neutral
    n442["Generation 107<br/><small>Release</small>"]:::neutral
    n443["Generation 108<br/><small>Release</small>"]:::neutral
    n444["Generation 109<br/><small>Release</small>"]:::neutral
    n445["Generation 11<br/><small>Release</small>"]:::neutral
    n446["Generation 110<br/><small>Release</small>"]:::neutral
    n447["Generation 111<br/><small>Release</small>"]:::neutral
    n448["Generation 112<br/><small>Release</small>"]:::neutral
    n449["Generation 113<br/><small>Release</small>"]:::neutral
    n450["Generation 114<br/><small>Release</small>"]:::neutral
    n451["Generation 115<br/><small>Release</small>"]:::neutral
    n452["Generation 116<br/><small>Release</small>"]:::neutral
    n453["Generation 117<br/><small>Release</small>"]:::neutral
    n454["Generation 118<br/><small>Release</small>"]:::neutral
    n455["Generation 119<br/><small>Release</small>"]:::neutral
    n456["Generation 12<br/><small>Release</small>"]:::neutral
    n457["Generation 120<br/><small>Release</small>"]:::neutral
    n458["Generation 121<br/><small>Release</small>"]:::neutral
    n459["Generation 122<br/><small>Release</small>"]:::neutral
    n460["Generation 123<br/><small>Release</small>"]:::neutral
    n461["Generation 124<br/><small>Release</small>"]:::neutral
    n462["Generation 125<br/><small>Release</small>"]:::neutral
    n463["Generation 126<br/><small>Release</small>"]:::neutral
    n464["Generation 127<br/><small>Release</small>"]:::neutral
    n465["Generation 128<br/><small>Release</small>"]:::neutral
    n466["Generation 129<br/><small>Release</small>"]:::neutral
    n467["Generation 13<br/><small>Release</small>"]:::neutral
    n468["Generation 130<br/><small>Release</small>"]:::neutral
    n469["Generation 131<br/><small>Release</small>"]:::neutral
    n470["Generation 132<br/><small>Release</small>"]:::neutral
    n471["Generation 133<br/><small>Release</small>"]:::neutral
    n472["Generation 134<br/><small>Release</small>"]:::neutral
    n473["Generation 135<br/><small>Release</small>"]:::neutral
    n474["Generation 136<br/><small>Release</small>"]:::neutral
    n475["Generation 137<br/><small>Release</small>"]:::neutral
    n476["Generation 138<br/><small>Release</small>"]:::neutral
    n477["Generation 139<br/><small>Release</small>"]:::neutral
    n478["Generation 14<br/><small>Release</small>"]:::neutral
    n479["Generation 140<br/><small>Release</small>"]:::neutral
    n480["Generation 141<br/><small>Release</small>"]:::neutral
    n481["Generation 142<br/><small>Release</small>"]:::neutral
    n482["Generation 143<br/><small>Release</small>"]:::neutral
    n483["Generation 144<br/><small>Release</small>"]:::neutral
    n484["Generation 145<br/><small>Release</small>"]:::neutral
    n485["Generation 146<br/><small>Release</small>"]:::neutral
    n486["Generation 147<br/><small>Release</small>"]:::neutral
    n487["Generation 148<br/><small>Release</small>"]:::neutral
    n488["Generation 149<br/><small>Release</small>"]:::neutral
    n489["Generation 15<br/><small>Release</small>"]:::neutral
    n490["Generation 150<br/><small>Release</small>"]:::neutral
    n491["Generation 151<br/><small>Release</small>"]:::neutral
    n492["Generation 152<br/><small>Release</small>"]:::neutral
    n493["Generation 153<br/><small>Release</small>"]:::neutral
    n494["Generation 154<br/><small>Release</small>"]:::neutral
    n495["Generation 155<br/><small>Release</small>"]:::neutral
    n496["Generation 156<br/><small>Release</small>"]:::neutral
    n497["Generation 157<br/><small>Release</small>"]:::neutral
    n498["Generation 158<br/><small>Release</small>"]:::neutral
    n499["Generation 159<br/><small>Release</small>"]:::neutral
    n500["Generation 16<br/><small>Release</small>"]:::neutral
    n501["Generation 160<br/><small>Release</small>"]:::neutral
    n502["Generation 161<br/><small>Release</small>"]:::neutral
    n503["Generation 162<br/><small>Release</small>"]:::neutral
    n504["Generation 163<br/><small>Release</small>"]:::neutral
    n505["Generation 164<br/><small>Release</small>"]:::neutral
    n506["Generation 165<br/><small>Release</small>"]:::neutral
    n507["Generation 166<br/><small>Release</small>"]:::neutral
    n508["Generation 167<br/><small>Release</small>"]:::neutral
    n509["Generation 168<br/><small>Release</small>"]:::neutral
    n510["Generation 169<br/><small>Release</small>"]:::neutral
    n511["Generation 17<br/><small>Release</small>"]:::neutral
    n512["Generation 170<br/><small>Release</small>"]:::neutral
    n513["Generation 171<br/><small>Release</small>"]:::neutral
    n514["Generation 172<br/><small>Release</small>"]:::neutral
    n515["Generation 173<br/><small>Release</small>"]:::neutral
    n516["Generation 174<br/><small>Release</small>"]:::neutral
    n517["Generation 175<br/><small>Release</small>"]:::neutral
    n518["Generation 176<br/><small>Release</small>"]:::neutral
    n519["Generation 177<br/><small>Release</small>"]:::neutral
    n520["Generation 178<br/><small>Release</small>"]:::neutral
    n521["Generation 179<br/><small>Release</small>"]:::neutral
    n522["Generation 18<br/><small>Release</small>"]:::neutral
    n523["Generation 180<br/><small>Release</small>"]:::neutral
    n524["Generation 181<br/><small>Release</small>"]:::neutral
    n525["Generation 182<br/><small>Release</small>"]:::neutral
    n526["Generation 183<br/><small>Release</small>"]:::neutral
    n527["Generation 184<br/><small>Release</small>"]:::neutral
    n528["Generation 185<br/><small>Release</small>"]:::neutral
    n529["Generation 186<br/><small>Release</small>"]:::neutral
    n530["Generation 19<br/><small>Release</small>"]:::neutral
    n531["Generation 2<br/><small>Release</small>"]:::neutral
    n532["Generation 20<br/><small>Release</small>"]:::neutral
    n533["Generation 21<br/><small>Release</small>"]:::neutral
    n534["Generation 22<br/><small>Release</small>"]:::neutral
    n535["Generation 23<br/><small>Release</small>"]:::neutral
    n536["Generation 24<br/><small>Release</small>"]:::neutral
    n537["Generation 25<br/><small>Release</small>"]:::neutral
    n538["Generation 26<br/><small>Release</small>"]:::neutral
    n539["Generation 27<br/><small>Release</small>"]:::neutral
    n540["Generation 28<br/><small>Release</small>"]:::neutral
    n541["Generation 29<br/><small>Release</small>"]:::neutral
    n542["Generation 3<br/><small>Release</small>"]:::neutral
    n543["Generation 30<br/><small>Release</small>"]:::neutral
    n544["Generation 31<br/><small>Release</small>"]:::neutral
    n545["Generation 32<br/><small>Release</small>"]:::neutral
    n546["Generation 33<br/><small>Release</small>"]:::neutral
    n547["Generation 34<br/><small>Release</small>"]:::neutral
    n548["Generation 35<br/><small>Release</small>"]:::neutral
    n549["Generation 36<br/><small>Release</small>"]:::neutral
    n550["Generation 37<br/><small>Release</small>"]:::neutral
    n551["Generation 38<br/><small>Release</small>"]:::neutral
    n552["Generation 39<br/><small>Release</small>"]:::neutral
    n553["Generation 4<br/><small>Release</small>"]:::neutral
    n554["Generation 40<br/><small>Release</small>"]:::neutral
    n555["Generation 41<br/><small>Release</small>"]:::neutral
    n556["Generation 42<br/><small>Release</small>"]:::neutral
    n557["Generation 43<br/><small>Release</small>"]:::neutral
    n558["Generation 44<br/><small>Release</small>"]:::neutral
    n559["Generation 45<br/><small>Release</small>"]:::neutral
    n560["Generation 46<br/><small>Release</small>"]:::neutral
    n561["Generation 47<br/><small>Release</small>"]:::neutral
    n562["Generation 48<br/><small>Release</small>"]:::neutral
    n563["Generation 49<br/><small>Release</small>"]:::neutral
    n564["Generation 5<br/><small>Release</small>"]:::neutral
    n565["Generation 50<br/><small>Release</small>"]:::neutral
    n566["Generation 51<br/><small>Release</small>"]:::neutral
    n567["Generation 52<br/><small>Release</small>"]:::neutral
    n568["Generation 53<br/><small>Release</small>"]:::neutral
    n569["Generation 54<br/><small>Release</small>"]:::neutral
    n570["Generation 55<br/><small>Release</small>"]:::neutral
    n571["Generation 56<br/><small>Release</small>"]:::neutral
    n572["Generation 57<br/><small>Release</small>"]:::neutral
    n573["Generation 58<br/><small>Release</small>"]:::neutral
    n574["Generation 59<br/><small>Release</small>"]:::neutral
    n575["Generation 6<br/><small>Release</small>"]:::neutral
    n576["Generation 60<br/><small>Release</small>"]:::neutral
    n577["Generation 61<br/><small>Release</small>"]:::neutral
    n578["Generation 62<br/><small>Release</small>"]:::neutral
    n579["Generation 63<br/><small>Release</small>"]:::neutral
    n580["Generation 64<br/><small>Release</small>"]:::neutral
    n581["Generation 65<br/><small>Release</small>"]:::neutral
    n582["Generation 66<br/><small>Release</small>"]:::neutral
    n583["Generation 67<br/><small>Release</small>"]:::neutral
    n584["Generation 68<br/><small>Release</small>"]:::neutral
    n585["Generation 69<br/><small>Release</small>"]:::neutral
    n586["Generation 7<br/><small>Release</small>"]:::neutral
    n587["Generation 70<br/><small>Release</small>"]:::neutral
    n588["Generation 71<br/><small>Release</small>"]:::neutral
    n589["Generation 72<br/><small>Release</small>"]:::neutral
    n590["Generation 73<br/><small>Release</small>"]:::neutral
    n591["Generation 74<br/><small>Release</small>"]:::neutral
    n592["Generation 75<br/><small>Release</small>"]:::neutral
    n593["Generation 76<br/><small>Release</small>"]:::neutral
    n594["Generation 77<br/><small>Release</small>"]:::neutral
    n595["Generation 78<br/><small>Release</small>"]:::neutral
    n596["Generation 79<br/><small>Release</small>"]:::neutral
    n597["Generation 8<br/><small>Release</small>"]:::neutral
    n598["Generation 80<br/><small>Release</small>"]:::neutral
    n599["Generation 81<br/><small>Release</small>"]:::neutral
    n600["Generation 82<br/><small>Release</small>"]:::neutral
    n601["Generation 83<br/><small>Release</small>"]:::neutral
    n602["Generation 84<br/><small>Release</small>"]:::neutral
    n603["Generation 85<br/><small>Release</small>"]:::neutral
    n604["Generation 86<br/><small>Release</small>"]:::neutral
    n605["Generation 87<br/><small>Release</small>"]:::neutral
    n606["Generation 88<br/><small>Release</small>"]:::neutral
    n607["Generation 89<br/><small>Release</small>"]:::neutral
    n608["Generation 9<br/><small>Release</small>"]:::neutral
    n609["Generation 90<br/><small>Release</small>"]:::neutral
    n610["Generation 91<br/><small>Release</small>"]:::neutral
    n611["Generation 92<br/><small>Release</small>"]:::neutral
    n612["Generation 93<br/><small>Release</small>"]:::neutral
    n613["Generation 94<br/><small>Release</small>"]:::neutral
    n614["Generation 95<br/><small>Release</small>"]:::neutral
    n615["Generation 96<br/><small>Release</small>"]:::neutral
    n616["Generation 97<br/><small>Release</small>"]:::neutral
    n617["Generation 98<br/><small>Release</small>"]:::neutral
    n618["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n619["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n620["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n621["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n622["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n623["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n624["The page in HTML<br/><small>Technical choice</small>"]:::held
    n625["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n626["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n627["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n628["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n629["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n630["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n631["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n632["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n633["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n634["Branches to class<br/><small>Decision</small>"]:::neutral
    n635["A compilation given back<br/><small>Scenario</small>"]:::held
    n636["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n637["V8 counts each way<br/><small>Scenario</small>"]:::held
    n638["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n639["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n640["EngineReckons<br/><small>Scenario</small>"]:::held
    n641["Shape of the example<br/><small>Decision</small>"]:::neutral
    n642["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n643["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n644["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n645["The first sample add-on<br/><small>Function</small>"]:::held
    n646["The graph as before<br/><small>Scenario</small>"]:::held
    n647["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n648["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n649["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n650["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n651["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n652["Seals and days of the compilations kept apart<br/><small>Decision</small>"]:::neutral
    n653["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n654["What examples/staged names in a value<br/><small>Decision</small>"]:::neutral
    n655["A name read apart<br/><small>Decision</small>"]:::neutral
    n656["A node named in a value<br/><small>Scenario</small>"]:::held
    n657["Another project read apart<br/><small>Scenario</small>"]:::held
    n658["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n659["A sample extension point<br/><small>Port</small>"]:::neutral
    n660["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n661["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
    n662["The second sample add-on<br/><small>Function</small>"]:::held
    n663["A file with a type error<br/><small>Decision</small>"]:::neutral
    n664["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n665["The person's access is asked<br/><small>Check</small>"]:::unknown
    n666["Trame's administrators<br/><small>Role</small>"]:::neutral
    n667["Advance<br/><small>Entry point</small>"]:::held
    n668["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n669["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n670["A project that uses Trame keeps its own workflows<br/><small>Architecture decision</small>"]:::held
    n671["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n672["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n673["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n674["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n675["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n676["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n677["The candidate plays the laws<br/><small>Check</small>"]:::held
    n678["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n679["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n680["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n681["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n682["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n683["The candidate engine<br/><small>Artefact</small>"]:::held
    n684["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n685["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n686["How a generation is made<br/><small>Policy</small>"]:::neutral
    n687["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n688["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n689["Git, where the person works<br/><small>Technical choice</small>"]:::unknown
    n690["Give the roles the graph gives<br/><small>Entry point</small>"]:::held
    n691["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
    n692["The graph page<br/><small>Artefact</small>"]:::held
    n693["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n694["The graph page opens<br/><small>Check</small>"]:::held
    n695["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n696["What the graph page is asked<br/><small>Function</small>"]:::held
    n697["How a generation advances<br/><small>Decision</small>"]:::neutral
    n698["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n699["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n700["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n701["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n702["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n703["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n704["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n705["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n706["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
    n707["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
    n708["libs/github's check, required<br/><small>Amendment</small>"]:::neutral
    n709["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n710["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n711["How a change merges<br/><small>Policy</small>"]:::neutral
    n712["The next generation<br/><small>Shipment</small>"]:::unknown
    n713["The repository on npm<br/><small>Shipment</small>"]:::held
    n714["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n715["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n716["The onboarding Trame takes from std<br/><small>Technical choice</small>"]:::unknown
    n717["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n718["On npm<br/><small>Shipment</small>"]:::unknown
    n719["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n720["Open the graph page<br/><small>Entry point</small>"]:::held
    n721["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n722["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n723["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n724["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n725["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n726["Trame's onboarding<br/><small>Function</small>"]:::held
    n727["The onboarding's steps, the graph's<br/><small>Repeal</small>"]:::neutral
    n728["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n729["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n730["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n731["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n732["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n733["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n734["How Trame's site is made<br/><small>Function</small>"]:::held
    n735["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n736["Who may act, as the roles give it<br/><small>Architecture decision</small>"]:::unknown
    n737["The roles, as the graph gives them on GitHub<br/><small>Function</small>"]:::held
    n738["Members kept in memory, in Trame's scenarios<br/><small>Technical choice</small>"]:::held
    n739["GitHub's members, on the machine<br/><small>Technical choice</small>"]:::unknown
    n740["Who holds which role, read from GitHub<br/><small>Check</small>"]:::unknown
    n741["The people left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n742["Who holds which role, as the graph gives it<br/><small>Shipment</small>"]:::unknown
    n743["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n744["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n745["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n746["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n747["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n748["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n749["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n750["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n751["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n752["Read who holds which role<br/><small>Entry point</small>"]:::held
    n753["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n754["The repository's projects<br/><small>Decision</small>"]:::neutral
    n755["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n756["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n757["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n758["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n759["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n760["libs/github joins the repository's projects<br/><small>Amendment</small>"]:::neutral
    n761["The workflows' shipments, named as nodes<br/><small>Amendment</small>"]:::neutral
    n762["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n763["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n764["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n765["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n766["The rights Trame's roles give on GitHub<br/><small>Decision</small>"]:::neutral
    n767["The rights Trame's roles give on its repository<br/><small>Function</small>"]:::unknown
    n768["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n769["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n770["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n771["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n772["How the repository is set<br/><small>Policy</small>"]:::neutral
    n773["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n774["Each person's workspace signs as them<br/><small>Architecture decision</small>"]:::unknown
    n775["The repository's site<br/><small>Artefact</small>"]:::unknown
    n776["The way of the site<br/><small>Policy</small>"]:::neutral
    n777["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n778["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n779["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n780["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n781["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
    n782["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n783["Poselia apart from the site<br/><small>Repeal</small>"]:::neutral
    n784["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n785["What it states, published<br/><small>Obligation</small>"]:::neutral
    n786["The engine<br/><small>Artefact</small>"]:::unknown
    n787["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n788["Trame's repository<br/><small>Decision</small>"]:::neutral
    n789["Trame moved to an organization<br/><small>Amendment</small>"]:::neutral
    n790["Each person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::unknown
    n791["Each person's tokens and signing, where they work<br/><small>Technical choice</small>"]:::unknown
    n792["Trame's onboarding, as its line says it<br/><small>Scenario</small>"]:::held
    n793["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n794["What Trame's site holds<br/><small>Decision</small>"]:::neutral
    n795["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n796["Every way, checked<br/><small>Technical choice</small>"]:::held
    n797["The key git signs with<br/><small>Technical choice</small>"]:::held
    n798["A measure recorded<br/><small>Function</small>"]:::held
    n799["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n800["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n801["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n802["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n803["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n804["Who a program is given<br/><small>Function</small>"]:::held
    n805["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n806["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n807["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n808["Ship only what holds<br/><small>Requirement</small>"]:::held
    n809["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n810["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n811["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n812["Source maps<br/><small>Standard</small>"]:::neutral
    n813["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n814["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n815["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n816["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n817["Checks of a body<br/><small>Function</small>"]:::held
    n818["Captures<br/><small>Standard</small>"]:::neutral
    n819["Categories of literals<br/><small>Decision</small>"]:::neutral
    n820["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n821["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n822["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n823["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n824["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n825["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n826["Attribute<br/><small>Syntax element</small>"]:::held
    n827["Comment<br/><small>Syntax element</small>"]:::held
    n828["Text<br/><small>Syntax element</small>"]:::held
    n829["HCL<br/><small>Standard</small>"]:::neutral
    n830["Value<br/><small>Syntax element</small>"]:::held
    n831["Module call<br/><small>Syntax element</small>"]:::held
    n832["Terraform<br/><small>Language</small>"]:::held
    n833["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n834["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n835["Terraform modules<br/><small>Standard</small>"]:::neutral
    n836["Terraform's types<br/><small>Standard</small>"]:::neutral
    n837["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n838["Names of a program<br/><small>Decision</small>"]:::neutral
    n839["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n642
  n1 -->|Approves| n648
  n2 -->|Approves| n704
  n3 -->|Approves| n705
  n4 -->|Approves| n703
  n5 -->|Approves| n744
  n6 -->|Approves| n745
  n7 -->|Approves| n756
  n8 -->|Approves| n757
  n9 -->|Approves| n758
  n10 -->|Approves| n759
  n11 -->|Approves| n755
  n12 -->|Approves| n112
  n13 -->|Approves| n113
  n14 -->|Approves| n780
  n15 -->|Approves| n779
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n430
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n430
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n430
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n422
  n58 -->|Depends on| n59
  n62 -->|Serves| n422
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n423
  n64 -->|Verifies| n149
  n64 -->|Verifies| n134
  n64 -->|In| n47
  n64 -->|Depends on| n149
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n168
  n64 -->|Depends on| n810
  n64 -->|Depends on| n65
  n64 -->|Depends on| n173
  n64 -->|Depends on| n276
  n66 -->|Verifies| n124
  n66 -->|Verifies| n203
  n66 -->|In| n47
  n66 -->|Depends on| n124
  n66 -->|Depends on| n37
  n66 -->|Depends on| n51
  n66 -->|Depends on| n46
  n66 -->|Depends on| n36
  n66 -->|Depends on| n34
  n66 -->|Depends on| n168
  n66 -->|Depends on| n22
  n66 -->|Depends on| n24
  n66 -->|Depends on| n173
  n66 -->|Depends on| n265
  n66 -->|Depends on| n67
  n66 -->|Depends on| n276
  n68 -->|Verifies| n124
  n68 -->|In| n47
  n68 -->|Depends on| n124
  n68 -->|Depends on| n37
  n68 -->|Depends on| n51
  n68 -->|Depends on| n46
  n68 -->|Depends on| n36
  n68 -->|Depends on| n34
  n68 -->|Depends on| n168
  n68 -->|Depends on| n22
  n68 -->|Depends on| n24
  n68 -->|Depends on| n173
  n68 -->|Depends on| n265
  n68 -->|Depends on| n67
  n68 -->|Depends on| n233
  n68 -->|Depends on| n266
  n68 -->|Depends on| n276
  n70 -->|Verifies| n149
  n70 -->|Verifies| n134
  n70 -->|In| n47
  n70 -->|Depends on| n149
  n70 -->|Depends on| n199
  n70 -->|Depends on| n19
  n70 -->|Depends on| n37
  n70 -->|Depends on| n51
  n70 -->|Depends on| n36
  n70 -->|Depends on| n34
  n70 -->|Depends on| n168
  n70 -->|Depends on| n810
  n70 -->|Depends on| n114
  n70 -->|Depends on| n71
  n70 -->|Depends on| n169
  n70 -->|Depends on| n173
  n70 -->|Depends on| n276
  n73 -->|Verifies| n825
  n73 -->|Verifies| n817
  n73 -->|Verifies| n375
  n73 -->|In| n47
  n73 -->|Depends on| n825
  n73 -->|Depends on| n817
  n73 -->|Depends on| n74
  n73 -->|Depends on| n269
  n73 -->|Depends on| n276
  n76 -->|Verifies| n336
  n76 -->|Verifies| n335
  n76 -->|In| n47
  n76 -->|Depends on| n21
  n76 -->|Depends on| n46
  n76 -->|Depends on| n173
  n76 -->|Depends on| n121
  n76 -->|Depends on| n275
  n76 -->|Depends on| n166
  n76 -->|Depends on| n276
  n77 -->|Verifies| n127
  n77 -->|Verifies| n128
  n77 -->|Verifies| n197
  n77 -->|Verifies| n839
  n77 -->|Verifies| n837
  n77 -->|Verifies| n237
  n77 -->|Verifies| n363
  n77 -->|In| n47
  n77 -->|Depends on| n127
  n77 -->|Depends on| n51
  n77 -->|Depends on| n46
  n77 -->|Depends on| n173
  n77 -->|Depends on| n168
  n77 -->|Depends on| n72
  n77 -->|Depends on| n163
  n77 -->|Depends on| n266
  n77 -->|Depends on| n276
  n78 -->|Verifies| n154
  n78 -->|In| n47
  n78 -->|Depends on| n154
  n78 -->|Depends on| n37
  n78 -->|Depends on| n51
  n78 -->|Depends on| n173
  n78 -->|Depends on| n72
  n78 -->|Depends on| n111
  n78 -->|Depends on| n276
  n79 -->|Verifies| n148
  n79 -->|In| n47
  n79 -->|Depends on| n148
  n79 -->|Depends on| n51
  n79 -->|Depends on| n46
  n79 -->|Depends on| n36
  n79 -->|Depends on| n34
  n79 -->|Depends on| n168
  n79 -->|Depends on| n173
  n79 -->|Depends on| n266
  n79 -->|Depends on| n276
  n80 -->|Verifies| n132
  n80 -->|Verifies| n220
  n80 -->|Verifies| n359
  n80 -->|Verifies| n180
  n80 -->|Verifies| n181
  n80 -->|Verifies| n185
  n80 -->|Verifies| n192
  n80 -->|Verifies| n187
  n80 -->|Verifies| n189
  n80 -->|Verifies| n190
  n80 -->|Verifies| n191
  n80 -->|Verifies| n188
  n80 -->|Verifies| n186
  n80 -->|In| n47
  n80 -->|Depends on| n132
  n80 -->|Depends on| n37
  n80 -->|Depends on| n46
  n80 -->|Depends on| n182
  n80 -->|Depends on| n173
  n80 -->|Depends on| n266
  n80 -->|Depends on| n81
  n80 -->|Depends on| n276
  n82 -->|Verifies| n144
  n82 -->|Verifies| n217
  n82 -->|Verifies| n201
  n82 -->|Verifies| n228
  n82 -->|In| n47
  n82 -->|Depends on| n144
  n82 -->|Depends on| n173
  n82 -->|Depends on| n168
  n82 -->|Depends on| n276
  n83 -->|Verifies| n133
  n83 -->|Verifies| n805
  n83 -->|In| n47
  n83 -->|Depends on| n133
  n83 -->|Depends on| n805
  n83 -->|Depends on| n24
  n83 -->|Depends on| n36
  n83 -->|Depends on| n34
  n83 -->|Depends on| n168
  n83 -->|Depends on| n19
  n83 -->|Depends on| n65
  n83 -->|Depends on| n106
  n83 -->|Depends on| n276
  n84 -->|Verifies| n149
  n84 -->|Verifies| n134
  n84 -->|Verifies| n122
  n84 -->|In| n47
  n84 -->|Depends on| n149
  n84 -->|Depends on| n51
  n84 -->|Depends on| n36
  n84 -->|Depends on| n34
  n84 -->|Depends on| n168
  n84 -->|Depends on| n810
  n84 -->|Depends on| n106
  n84 -->|Depends on| n173
  n84 -->|Depends on| n276
  n85 -->|Verifies| n136
  n85 -->|In| n47
  n85 -->|Depends on| n136
  n85 -->|Depends on| n110
  n85 -->|Depends on| n276
  n86 -->|Verifies| n137
  n86 -->|In| n47
  n86 -->|Depends on| n137
  n86 -->|Depends on| n51
  n86 -->|Depends on| n173
  n86 -->|Depends on| n276
  n87 -->|Verifies| n199
  n87 -->|Verifies| n219
  n87 -->|In| n47
  n87 -->|Depends on| n199
  n87 -->|Depends on| n37
  n87 -->|Depends on| n36
  n87 -->|Depends on| n19
  n87 -->|Depends on| n114
  n87 -->|Depends on| n106
  n87 -->|Depends on| n805
  n87 -->|Depends on| n24
  n87 -->|Depends on| n276
  n88 -->|Verifies| n157
  n88 -->|In| n47
  n88 -->|Depends on| n157
  n88 -->|Depends on| n199
  n88 -->|Depends on| n227
  n88 -->|Depends on| n36
  n88 -->|Depends on| n46
  n88 -->|Depends on| n173
  n88 -->|Depends on| n266
  n88 -->|Depends on| n276
  n89 -->|Verifies| n130
  n89 -->|Verifies| n146
  n89 -->|Verifies| n138
  n89 -->|In| n47
  n89 -->|Depends on| n130
  n89 -->|Depends on| n138
  n89 -->|Depends on| n37
  n89 -->|Depends on| n46
  n89 -->|Depends on| n173
  n89 -->|Depends on| n106
  n89 -->|Depends on| n276
  n90 -->|Verifies| n152
  n90 -->|Verifies| n235
  n90 -->|Verifies| n329
  n90 -->|In| n47
  n90 -->|Depends on| n152
  n90 -->|Depends on| n37
  n90 -->|Depends on| n51
  n90 -->|Depends on| n46
  n90 -->|Depends on| n36
  n90 -->|Depends on| n34
  n90 -->|Depends on| n168
  n90 -->|Depends on| n114
  n90 -->|Depends on| n106
  n90 -->|Depends on| n173
  n90 -->|Depends on| n276
  n90 -->|Depends on| n810
  n92 -->|Verifies| n159
  n92 -->|Verifies| n351
  n92 -->|Verifies| n328
  n92 -->|Verifies| n344
  n92 -->|In| n47
  n92 -->|Depends on| n159
  n92 -->|Depends on| n37
  n92 -->|Depends on| n51
  n92 -->|Depends on| n22
  n92 -->|Depends on| n36
  n92 -->|Depends on| n34
  n92 -->|Depends on| n168
  n92 -->|Depends on| n114
  n92 -->|Depends on| n106
  n92 -->|Depends on| n173
  n92 -->|Depends on| n276
  n92 -->|Depends on| n167
  n92 -->|Depends on| n24
  n93 -->|Verifies| n142
  n93 -->|Verifies| n144
  n93 -->|Verifies| n206
  n93 -->|Verifies| n222
  n93 -->|Verifies| n798
  n93 -->|Verifies| n145
  n93 -->|Verifies| n199
  n93 -->|In| n47
  n93 -->|Depends on| n142
  n93 -->|Depends on| n144
  n93 -->|Depends on| n145
  n93 -->|Depends on| n16
  n93 -->|Depends on| n46
  n93 -->|Depends on| n37
  n93 -->|Depends on| n24
  n93 -->|Depends on| n22
  n93 -->|Depends on| n34
  n93 -->|Depends on| n168
  n93 -->|Depends on| n799
  n93 -->|Depends on| n173
  n93 -->|Depends on| n94
  n93 -->|Depends on| n276
  n95 -->|Verifies| n129
  n95 -->|Verifies| n345
  n95 -->|In| n47
  n95 -->|Depends on| n129
  n95 -->|Depends on| n37
  n95 -->|Depends on| n51
  n95 -->|Depends on| n46
  n95 -->|Depends on| n114
  n95 -->|Depends on| n173
  n95 -->|Depends on| n276
  n95 -->|Depends on| n294
  n96 -->|Verifies| n140
  n96 -->|Verifies| n215
  n96 -->|Verifies| n344
  n96 -->|Verifies| n749
  n96 -->|In| n47
  n96 -->|Depends on| n140
  n96 -->|Depends on| n215
  n96 -->|Depends on| n23
  n96 -->|Depends on| n22
  n96 -->|Depends on| n34
  n96 -->|Depends on| n36
  n96 -->|Depends on| n46
  n96 -->|Depends on| n164
  n96 -->|Depends on| n266
  n96 -->|Depends on| n276
  n97 -->|Verifies| n158
  n97 -->|Verifies| n351
  n97 -->|Verifies| n328
  n97 -->|In| n47
  n97 -->|Depends on| n158
  n97 -->|Depends on| n37
  n97 -->|Depends on| n51
  n97 -->|Depends on| n36
  n97 -->|Depends on| n34
  n97 -->|Depends on| n168
  n97 -->|Depends on| n114
  n97 -->|Depends on| n173
  n97 -->|Depends on| n276
  n98 -->|Verifies| n147
  n98 -->|In| n47
  n98 -->|Depends on| n147
  n98 -->|Depends on| n144
  n98 -->|Depends on| n173
  n98 -->|Depends on| n276
  n99 -->|Verifies| n131
  n99 -->|Verifies| n179
  n99 -->|In| n47
  n99 -->|Depends on| n131
  n99 -->|Depends on| n37
  n99 -->|Depends on| n51
  n99 -->|Depends on| n114
  n99 -->|Depends on| n106
  n99 -->|Depends on| n173
  n99 -->|Depends on| n276
  n100 -->|Verifies| n199
  n100 -->|In| n47
  n100 -->|Depends on| n199
  n100 -->|Depends on| n37
  n100 -->|Depends on| n36
  n100 -->|Depends on| n19
  n100 -->|Depends on| n114
  n100 -->|Depends on| n75
  n100 -->|Depends on| n276
  n101 -->|Verifies| n148
  n101 -->|Verifies| n213
  n101 -->|Verifies| n199
  n101 -->|In| n47
  n101 -->|Depends on| n148
  n101 -->|Depends on| n37
  n101 -->|Depends on| n51
  n101 -->|Depends on| n36
  n101 -->|Depends on| n34
  n101 -->|Depends on| n168
  n101 -->|Depends on| n173
  n101 -->|Depends on| n114
  n101 -->|Depends on| n75
  n101 -->|Depends on| n276
  n103 -->|Verifies| n804
  n103 -->|In| n47
  n103 -->|Depends on| n804
  n103 -->|Depends on| n102
  n103 -->|Depends on| n173
  n103 -->|Depends on| n276
  n104 -->|Verifies| n130
  n104 -->|Verifies| n146
  n104 -->|Verifies| n138
  n104 -->|Verifies| n153
  n104 -->|In| n47
  n104 -->|Depends on| n130
  n104 -->|Depends on| n138
  n104 -->|Depends on| n146
  n104 -->|Depends on| n144
  n104 -->|Depends on| n37
  n104 -->|Depends on| n46
  n104 -->|Depends on| n173
  n104 -->|Depends on| n106
  n104 -->|Depends on| n266
  n104 -->|Depends on| n276
  n105 -->|Verifies| n139
  n105 -->|Verifies| n123
  n105 -->|Verifies| n156
  n105 -->|In| n47
  n105 -->|Depends on| n139
  n105 -->|Depends on| n37
  n105 -->|Depends on| n51
  n105 -->|Depends on| n36
  n105 -->|Depends on| n34
  n105 -->|Depends on| n171
  n105 -->|Depends on| n106
  n105 -->|Depends on| n173
  n105 -->|Depends on| n276
  n105 -->|Depends on| n176
  n105 -->|Depends on| n168
  n107 -->|Verifies| n139
  n107 -->|Verifies| n150
  n107 -->|Verifies| n156
  n107 -->|In| n47
  n107 -->|Depends on| n139
  n107 -->|Depends on| n37
  n107 -->|Depends on| n51
  n107 -->|Depends on| n36
  n107 -->|Depends on| n34
  n107 -->|Depends on| n168
  n107 -->|Depends on| n114
  n107 -->|Depends on| n106
  n107 -->|Depends on| n171
  n107 -->|Depends on| n233
  n107 -->|Depends on| n173
  n107 -->|Depends on| n276
  n107 -->|Depends on| n167
  n107 -->|Depends on| n176
  n108 -->|Verifies| n148
  n108 -->|Verifies| n213
  n108 -->|In| n47
  n108 -->|Depends on| n148
  n108 -->|Depends on| n24
  n108 -->|Depends on| n22
  n108 -->|Depends on| n46
  n108 -->|Depends on| n36
  n108 -->|Depends on| n34
  n108 -->|Depends on| n168
  n108 -->|Depends on| n173
  n108 -->|Depends on| n221
  n108 -->|Depends on| n69
  n108 -->|Depends on| n274
  n108 -->|Depends on| n276
  n109 -->|Verifies| n151
  n109 -->|Verifies| n329
  n109 -->|In| n47
  n109 -->|Depends on| n151
  n109 -->|Depends on| n37
  n109 -->|Depends on| n51
  n109 -->|Depends on| n173
  n109 -->|Depends on| n276
  n109 -->|Depends on| n167
  n109 -->|Depends on| n106
  n112 -->|Amends| n114
  n113 -->|Amends| n106
  n115 -->|Verifies| n155
  n115 -->|Verifies| n149
  n115 -->|Verifies| n134
  n115 -->|Verifies| n805
  n115 -->|Verifies| n135
  n115 -->|Verifies| n223
  n115 -->|Verifies| n807
  n115 -->|Verifies| n337
  n115 -->|Verifies| n203
  n115 -->|In| n47
  n115 -->|Depends on| n155
  n115 -->|Depends on| n149
  n115 -->|Depends on| n37
  n115 -->|Depends on| n51
  n115 -->|Depends on| n46
  n115 -->|Depends on| n36
  n115 -->|Depends on| n34
  n115 -->|Depends on| n23
  n115 -->|Depends on| n24
  n115 -->|Depends on| n199
  n115 -->|Depends on| n19
  n115 -->|Depends on| n267
  n115 -->|Depends on| n168
  n115 -->|Depends on| n810
  n115 -->|Depends on| n114
  n115 -->|Depends on| n106
  n115 -->|Depends on| n173
  n115 -->|Depends on| n276
  n116 -->|Verifies| n155
  n116 -->|Verifies| n223
  n116 -->|In| n47
  n116 -->|Depends on| n155
  n116 -->|Depends on| n37
  n116 -->|Depends on| n46
  n116 -->|Depends on| n36
  n116 -->|Depends on| n34
  n116 -->|Depends on| n23
  n116 -->|Depends on| n24
  n116 -->|Depends on| n199
  n116 -->|Depends on| n19
  n116 -->|Depends on| n223
  n116 -->|Depends on| n266
  n116 -->|Depends on| n168
  n116 -->|Depends on| n810
  n116 -->|Depends on| n114
  n116 -->|Depends on| n106
  n116 -->|Depends on| n173
  n116 -->|Depends on| n276
  n117 -->|Verifies| n144
  n117 -->|Verifies| n198
  n117 -->|In| n47
  n117 -->|Depends on| n144
  n117 -->|Depends on| n37
  n117 -->|Depends on| n114
  n117 -->|Depends on| n91
  n117 -->|Depends on| n173
  n117 -->|Depends on| n276
  n118 -->|Verifies| n833
  n118 -->|In| n47
  n118 -->|Depends on| n825
  n118 -->|Depends on| n832
  n118 -->|Depends on| n833
  n118 -->|Depends on| n119
  n118 -->|Depends on| n276
  n120 -->|Verifies| n125
  n120 -->|Verifies| n126
  n120 -->|Verifies| n326
  n120 -->|In| n47
  n120 -->|Depends on| n125
  n120 -->|Depends on| n51
  n120 -->|Depends on| n36
  n120 -->|Depends on| n34
  n120 -->|Depends on| n173
  n120 -->|Depends on| n69
  n120 -->|Depends on| n276
  n122 -->|Serves| n808
  n123 -->|Serves| n422
  n123 -->|Depends on| n229
  n123 -->|Depends on| n266
  n124 -->|Serves| n422
  n124 -->|Part of| n48
  n124 -->|Depends on| n144
  n124 -->|Depends on| n203
  n124 -->|Depends on| n173
  n124 -->|Depends on| n168
  n124 -->|Depends on| n232
  n124 -->|Depends on| n230
  n124 -->|Depends on| n323
  n124 -->|Depends on| n365
  n124 -->|Depends on| n174
  n124 -->|Depends on| n38
  n124 -->|Depends on| n23
  n124 -->|Depends on| n22
  n124 -->|Depends on| n24
  n124 -->|Depends on| n34
  n124 -->|Depends on| n25
  n124 -->|Depends on| n204
  n124 -->|Depends on| n45
  n124 -->|Depends on| n266
  n124 -->|Depends on| n265
  n124 -->|Depends on| n233
  n124 -->|Depends on| n234
  n124 -->|Depends on| n236
  n124 -->|Depends on| n235
  n124 -->|Depends on| n19
  n124 -->|Depends on| n219
  n124 -->|Depends on| n167
  n124 -->|Depends on| n237
  n124 -->|Depends on| n171
  n125 -->|Serves| n429
  n125 -->|Part of| n48
  n125 -->|Depends on| n144
  n125 -->|Depends on| n126
  n125 -->|Depends on| n16
  n125 -->|Depends on| n45
  n125 -->|Depends on| n266
  n126 -->|Serves| n429
  n126 -->|Depends on| n144
  n126 -->|Depends on| n214
  n126 -->|Depends on| n35
  n126 -->|Depends on| n221
  n126 -->|Depends on| n219
  n126 -->|Depends on| n168
  n126 -->|Depends on| n34
  n126 -->|Depends on| n266
  n126 -->|Depends on| n160
  n127 -->|Serves| n422
  n127 -->|Part of| n48
  n127 -->|Depends on| n144
  n127 -->|Depends on| n128
  n127 -->|Depends on| n24
  n127 -->|Depends on| n34
  n127 -->|Depends on| n45
  n127 -->|Depends on| n266
  n128 -->|Serves| n422
  n128 -->|Depends on| n144
  n128 -->|Depends on| n197
  n128 -->|Depends on| n266
  n129 -->|Serves| n429
  n129 -->|Part of| n48
  n129 -->|Depends on| n144
  n129 -->|Depends on| n33
  n129 -->|Depends on| n294
  n129 -->|Depends on| n168
  n129 -->|Depends on| n22
  n129 -->|Depends on| n24
  n129 -->|Depends on| n34
  n129 -->|Depends on| n302
  n129 -->|Depends on| n45
  n129 -->|Depends on| n266
  n130 -->|Serves| n422
  n130 -->|Part of| n48
  n130 -->|Depends on| n173
  n130 -->|Depends on| n144
  n130 -->|Depends on| n153
  n130 -->|Depends on| n199
  n130 -->|Depends on| n227
  n130 -->|Depends on| n128
  n130 -->|Depends on| n146
  n130 -->|Depends on| n24
  n130 -->|Depends on| n34
  n130 -->|Depends on| n36
  n130 -->|Depends on| n45
  n130 -->|Depends on| n266
  n130 -->|Depends on| n16
  n130 -->|Depends on| n147
  n130 -->|Depends on| n145
  n131 -->|Serves| n422
  n131 -->|Part of| n48
  n131 -->|Depends on| n144
  n131 -->|Depends on| n197
  n131 -->|Depends on| n128
  n131 -->|Depends on| n18
  n131 -->|Depends on| n179
  n131 -->|Depends on| n305
  n131 -->|Depends on| n178
  n131 -->|Depends on| n22
  n131 -->|Depends on| n24
  n131 -->|Depends on| n34
  n131 -->|Depends on| n45
  n131 -->|Depends on| n266
  n132 -->|Serves| n422
  n132 -->|Part of| n48
  n132 -->|Depends on| n144
  n132 -->|Depends on| n183
  n132 -->|Depends on| n45
  n132 -->|Depends on| n266
  n132 -->|Depends on| n123
  n132 -->|Depends on| n122
  n133 -->|Serves| n808
  n133 -->|Depends on| n805
  n133 -->|Depends on| n22
  n133 -->|Depends on| n34
  n133 -->|Depends on| n266
  n134 -->|Serves| n808
  n134 -->|Depends on| n173
  n134 -->|Depends on| n169
  n134 -->|Depends on| n805
  n134 -->|Depends on| n122
  n134 -->|Depends on| n266
  n135 -->|Serves| n422
  n135 -->|Depends on| n123
  n135 -->|Depends on| n266
  n136 -->|Serves| n422
  n136 -->|Depends on| n50
  n137 -->|Serves| n422
  n137 -->|Part of| n48
  n137 -->|Depends on| n144
  n137 -->|Depends on| n136
  n137 -->|Depends on| n22
  n137 -->|Depends on| n24
  n137 -->|Depends on| n34
  n137 -->|Depends on| n45
  n137 -->|Depends on| n173
  n137 -->|Depends on| n266
  n138 -->|Serves| n422
  n138 -->|Part of| n48
  n138 -->|Depends on| n144
  n138 -->|Depends on| n146
  n138 -->|Depends on| n227
  n138 -->|Depends on| n45
  n138 -->|Depends on| n266
  n139 -->|Serves| n429
  n139 -->|Part of| n48
  n139 -->|Depends on| n144
  n139 -->|Depends on| n168
  n139 -->|Depends on| n219
  n139 -->|Depends on| n35
  n139 -->|Depends on| n171
  n139 -->|Depends on| n233
  n139 -->|Depends on| n22
  n139 -->|Depends on| n24
  n139 -->|Depends on| n34
  n139 -->|Depends on| n45
  n139 -->|Depends on| n266
  n139 -->|Depends on| n36
  n139 -->|Depends on| n173
  n139 -->|Depends on| n150
  n139 -->|Depends on| n167
  n139 -->|Depends on| n123
  n139 -->|Depends on| n146
  n139 -->|Depends on| n156
  n139 -->|Depends on| n203
  n140 -->|Serves| n429
  n140 -->|Part of| n48
  n140 -->|Depends on| n144
  n140 -->|Depends on| n215
  n140 -->|Depends on| n32
  n140 -->|Depends on| n22
  n140 -->|Depends on| n34
  n140 -->|Depends on| n45
  n140 -->|Depends on| n266
  n141 -->|Serves| n429
  n141 -->|Applied by| n215
  n141 -->|Applied by| n140
  n142 -->|Serves| n422
  n142 -->|Part of| n48
  n142 -->|Depends on| n144
  n142 -->|Depends on| n20
  n142 -->|Depends on| n45
  n143 -->|Serves| n430
  n143 -->|Applied by| n142
  n143 -->|Applied by| n206
  n143 -->|Applied by| n798
  n143 -->|Applied by| n799
  n144 -->|Serves| n422
  n144 -->|Depends on| n173
  n144 -->|Depends on| n199
  n144 -->|Depends on| n198
  n144 -->|Depends on| n211
  n144 -->|Depends on| n227
  n144 -->|Depends on| n213
  n144 -->|Depends on| n45
  n144 -->|Depends on| n36
  n144 -->|Depends on| n19
  n144 -->|Depends on| n427
  n144 -->|Depends on| n266
  n144 -->|Depends on| n168
  n144 -->|Depends on| n221
  n144 -->|Depends on| n146
  n144 -->|Depends on| n166
  n144 -->|Depends on| n214
  n144 -->|Depends on| n34
  n144 -->|Depends on| n22
  n144 -->|Depends on| n825
  n144 -->|Depends on| n217
  n144 -->|Depends on| n201
  n144 -->|Depends on| n206
  n144 -->|Depends on| n228
  n144 -->|Depends on| n219
  n145 -->|Serves| n422
  n145 -->|Depends on| n126
  n145 -->|Depends on| n134
  n145 -->|Depends on| n133
  n145 -->|Depends on| n805
  n145 -->|Depends on| n798
  n145 -->|Depends on| n135
  n145 -->|Depends on| n34
  n146 -->|Serves| n422
  n146 -->|Depends on| n229
  n146 -->|Depends on| n266
  n147 -->|Serves| n422
  n147 -->|Depends on| n307
  n147 -->|Depends on| n128
  n147 -->|Depends on| n197
  n147 -->|Depends on| n18
  n147 -->|Depends on| n179
  n147 -->|Depends on| n305
  n147 -->|Depends on| n34
  n147 -->|Depends on| n266
  n148 -->|Serves| n429
  n148 -->|Part of| n48
  n148 -->|Depends on| n144
  n148 -->|Depends on| n213
  n148 -->|Depends on| n24
  n148 -->|Depends on| n45
  n148 -->|Depends on| n266
  n149 -->|Serves| n808
  n149 -->|Part of| n48
  n149 -->|Depends on| n144
  n149 -->|Depends on| n134
  n149 -->|Depends on| n805
  n149 -->|Depends on| n135
  n149 -->|Depends on| n24
  n149 -->|Depends on| n34
  n149 -->|Depends on| n45
  n149 -->|Depends on| n266
  n150 -->|Serves| n429
  n151 -->|Serves| n429
  n151 -->|Part of| n48
  n151 -->|Depends on| n144
  n151 -->|Depends on| n168
  n151 -->|Depends on| n219
  n151 -->|Depends on| n167
  n151 -->|Depends on| n22
  n151 -->|Depends on| n23
  n151 -->|Depends on| n34
  n151 -->|Depends on| n45
  n151 -->|Depends on| n266
  n152 -->|Serves| n429
  n152 -->|Part of| n48
  n152 -->|Depends on| n144
  n152 -->|Depends on| n168
  n152 -->|Depends on| n219
  n152 -->|Depends on| n214
  n152 -->|Depends on| n263
  n152 -->|Depends on| n262
  n152 -->|Depends on| n236
  n152 -->|Depends on| n235
  n152 -->|Depends on| n22
  n152 -->|Depends on| n24
  n152 -->|Depends on| n23
  n152 -->|Depends on| n34
  n152 -->|Depends on| n25
  n152 -->|Depends on| n204
  n152 -->|Depends on| n19
  n152 -->|Depends on| n45
  n152 -->|Depends on| n266
  n152 -->|Depends on| n265
  n152 -->|Depends on| n237
  n152 -->|Depends on| n155
  n152 -->|Depends on| n173
  n153 -->|Serves| n422
  n153 -->|Depends on| n144
  n153 -->|Depends on| n227
  n153 -->|Depends on| n45
  n154 -->|Serves| n422
  n154 -->|Part of| n48
  n154 -->|Depends on| n127
  n154 -->|Depends on| n36
  n155 -->|Serves| n808
  n155 -->|Part of| n48
  n155 -->|Depends on| n173
  n155 -->|Depends on| n144
  n155 -->|Depends on| n131
  n155 -->|Depends on| n197
  n155 -->|Depends on| n128
  n155 -->|Depends on| n805
  n155 -->|Depends on| n135
  n155 -->|Depends on| n807
  n155 -->|Depends on| n122
  n155 -->|Depends on| n808
  n155 -->|Depends on| n18
  n155 -->|Depends on| n179
  n155 -->|Depends on| n803
  n155 -->|Depends on| n36
  n155 -->|Depends on| n146
  n155 -->|Depends on| n22
  n155 -->|Depends on| n24
  n155 -->|Depends on| n34
  n155 -->|Depends on| n45
  n155 -->|Depends on| n203
  n155 -->|Depends on| n266
  n155 -->|Depends on| n147
  n155 -->|Depends on| n825
  n155 -->|Depends on| n804
  n155 -->|Depends on| n145
  n155 -->|Depends on| n16
  n156 -->|Serves| n429
  n156 -->|Depends on| n176
  n156 -->|Depends on| n171
  n156 -->|Depends on| n168
  n156 -->|Depends on| n219
  n156 -->|Depends on| n150
  n156 -->|Depends on| n22
  n156 -->|Depends on| n34
  n156 -->|Depends on| n266
  n157 -->|Serves| n422
  n157 -->|Part of| n48
  n157 -->|Depends on| n144
  n157 -->|Depends on| n199
  n157 -->|Depends on| n227
  n157 -->|Depends on| n211
  n157 -->|Depends on| n45
  n157 -->|Depends on| n266
  n158 -->|Serves| n429
  n158 -->|Part of| n48
  n158 -->|Depends on| n144
  n158 -->|Depends on| n22
  n158 -->|Depends on| n24
  n158 -->|Depends on| n34
  n158 -->|Depends on| n302
  n158 -->|Depends on| n36
  n158 -->|Depends on| n173
  n158 -->|Depends on| n45
  n158 -->|Depends on| n266
  n159 -->|Serves| n429
  n159 -->|Part of| n48
  n159 -->|Depends on| n144
  n159 -->|Depends on| n168
  n159 -->|Depends on| n219
  n159 -->|Depends on| n22
  n159 -->|Depends on| n24
  n159 -->|Depends on| n167
  n159 -->|Depends on| n35
  n159 -->|Depends on| n233
  n159 -->|Depends on| n34
  n159 -->|Depends on| n32
  n159 -->|Depends on| n293
  n159 -->|Depends on| n45
  n159 -->|Depends on| n266
  n159 -->|Depends on| n36
  n159 -->|Depends on| n173
  n159 -->|Depends on| n226
  n165 -->|Amends| n166
  n179 -->|Serves| n422
  n179 -->|Depends on| n30
  n179 -->|Depends on| n177
  n180 -->|Serves| n422
  n180 -->|Depends on| n266
  n181 -->|Implements| n183
  n181 -->|Depends on| n19
  n181 -->|Depends on| n180
  n181 -->|Depends on| n266
  n184 -->|Chooses| n181
  n184 -->|Chooses| n185
  n184 -->|Chooses| n192
  n184 -->|Chooses| n187
  n184 -->|Chooses| n189
  n184 -->|Chooses| n190
  n184 -->|Chooses| n191
  n184 -->|Chooses| n188
  n184 -->|Chooses| n186
  n184 -->|In| n29
  n184 -->|In| n47
  n185 -->|Implements| n183
  n185 -->|Depends on| n23
  n185 -->|Depends on| n22
  n185 -->|Depends on| n24
  n185 -->|Depends on| n34
  n185 -->|Depends on| n182
  n185 -->|Depends on| n180
  n185 -->|Depends on| n266
  n186 -->|Implements| n183
  n186 -->|Depends on| n23
  n186 -->|Depends on| n22
  n186 -->|Depends on| n24
  n186 -->|Depends on| n32
  n186 -->|Depends on| n168
  n186 -->|Depends on| n34
  n186 -->|Depends on| n180
  n186 -->|Depends on| n266
  n187 -->|Implements| n183
  n187 -->|Depends on| n23
  n187 -->|Depends on| n24
  n187 -->|Depends on| n38
  n187 -->|Depends on| n34
  n187 -->|Depends on| n182
  n187 -->|Depends on| n180
  n187 -->|Depends on| n266
  n188 -->|Implements| n183
  n188 -->|Depends on| n33
  n188 -->|Depends on| n36
  n188 -->|Depends on| n180
  n188 -->|Depends on| n266
  n189 -->|Implements| n183
  n189 -->|Depends on| n23
  n189 -->|Depends on| n24
  n189 -->|Depends on| n27
  n189 -->|Depends on| n34
  n189 -->|Depends on| n182
  n189 -->|Depends on| n180
  n189 -->|Depends on| n266
  n190 -->|Implements| n183
  n190 -->|Depends on| n180
  n190 -->|Depends on| n266
  n191 -->|Implements| n183
  n191 -->|Depends on| n19
  n191 -->|Depends on| n182
  n191 -->|Depends on| n180
  n191 -->|Depends on| n266
  n192 -->|Implements| n183
  n192 -->|Depends on| n23
  n192 -->|Depends on| n24
  n192 -->|Depends on| n36
  n192 -->|Depends on| n34
  n192 -->|Depends on| n182
  n192 -->|Depends on| n180
  n192 -->|Depends on| n266
  n193 -->|In| n29
  n193 -->|In| n43
  n193 -->|In| n47
  n193 -->|In| n17
  n193 -->|Serves| n429
  n195 -->|Serves| n429
  n195 -->|Applied by| n193
  n195 -->|Applied by| n272
  n196 -->|Serves| n429
  n197 -->|Serves| n422
  n197 -->|Depends on| n173
  n197 -->|Depends on| n168
  n197 -->|Depends on| n34
  n197 -->|Depends on| n229
  n197 -->|Depends on| n35
  n197 -->|Depends on| n237
  n197 -->|Depends on| n267
  n197 -->|Depends on| n167
  n198 -->|Serves| n422
  n198 -->|Depends on| n161
  n198 -->|Depends on| n218
  n198 -->|Depends on| n221
  n198 -->|Depends on| n35
  n198 -->|Depends on| n168
  n198 -->|Depends on| n277
  n198 -->|Depends on| n223
  n198 -->|Depends on| n173
  n198 -->|Depends on| n169
  n199 -->|Serves| n422
  n199 -->|Depends on| n168
  n199 -->|Depends on| n427
  n199 -->|Depends on| n200
  n199 -->|Depends on| n221
  n199 -->|Depends on| n218
  n199 -->|Depends on| n30
  n199 -->|Depends on| n22
  n199 -->|Depends on| n34
  n199 -->|Depends on| n224
  n199 -->|Depends on| n219
  n199 -->|Depends on| n208
  n199 -->|Depends on| n229
  n199 -->|Depends on| n237
  n199 -->|Depends on| n35
  n199 -->|Depends on| n267
  n199 -->|Depends on| n205
  n199 -->|Depends on| n203
  n199 -->|Depends on| n27
  n199 -->|Depends on| n209
  n199 -->|Depends on| n816
  n199 -->|Depends on| n815
  n199 -->|Depends on| n818
  n199 -->|Depends on| n52
  n199 -->|Depends on| n53
  n199 -->|Depends on| n20
  n200 -->|Serves| n422
  n201 -->|Serves| n422
  n201 -->|Depends on| n173
  n201 -->|Depends on| n222
  n201 -->|Depends on| n19
  n201 -->|Depends on| n274
  n203 -->|Serves| n422
  n203 -->|Depends on| n168
  n203 -->|Depends on| n232
  n203 -->|Depends on| n219
  n203 -->|Depends on| n22
  n203 -->|Depends on| n34
  n203 -->|Depends on| n25
  n203 -->|Depends on| n204
  n205 -->|Serves| n422
  n206 -->|Serves| n422
  n206 -->|Depends on| n173
  n206 -->|Depends on| n222
  n206 -->|Depends on| n274
  n207 -->|Serves| n422
  n208 -->|Serves| n422
  n208 -->|Depends on| n35
  n208 -->|Depends on| n267
  n208 -->|Depends on| n218
  n208 -->|Depends on| n221
  n208 -->|Depends on| n194
  n208 -->|Depends on| n207
  n208 -->|Depends on| n431
  n208 -->|Depends on| n168
  n208 -->|Depends on| n302
  n208 -->|Depends on| n196
  n208 -->|Depends on| n205
  n209 -->|Serves| n422
  n209 -->|Depends on| n427
  n209 -->|Depends on| n267
  n211 -->|Serves| n422
  n211 -->|Depends on| n26
  n211 -->|Depends on| n237
  n211 -->|Depends on| n170
  n211 -->|Depends on| n168
  n211 -->|Depends on| n424
  n211 -->|Depends on| n421
  n211 -->|Depends on| n207
  n211 -->|Depends on| n425
  n211 -->|Depends on| n426
  n211 -->|Depends on| n221
  n211 -->|Depends on| n22
  n211 -->|Depends on| n34
  n211 -->|Depends on| n219
  n211 -->|Depends on| n208
  n211 -->|Depends on| n35
  n211 -->|Depends on| n167
  n211 -->|Depends on| n273
  n211 -->|Depends on| n245
  n211 -->|Depends on| n239
  n211 -->|Depends on| n241
  n211 -->|Depends on| n249
  n211 -->|Depends on| n258
  n211 -->|Depends on| n255
  n211 -->|Depends on| n253
  n211 -->|Depends on| n243
  n212 -->|Serves| n257
  n212 -->|Applied by| n211
  n212 -->|Applied by| n227
  n213 -->|Serves| n429
  n213 -->|Depends on| n168
  n213 -->|Depends on| n221
  n213 -->|Depends on| n22
  n213 -->|Depends on| n34
  n213 -->|Depends on| n35
  n213 -->|Depends on| n274
  n214 -->|Serves| n429
  n214 -->|Depends on| n218
  n214 -->|Depends on| n35
  n214 -->|Depends on| n274
  n215 -->|Serves| n422
  n215 -->|Depends on| n219
  n215 -->|Depends on| n22
  n215 -->|Depends on| n34
  n215 -->|Depends on| n168
  n215 -->|Depends on| n39
  n217 -->|Serves| n422
  n217 -->|Depends on| n168
  n217 -->|Depends on| n420
  n217 -->|Depends on| n216
  n217 -->|Depends on| n19
  n217 -->|Depends on| n214
  n217 -->|Depends on| n227
  n217 -->|Depends on| n272
  n218 -->|Serves| n422
  n218 -->|Depends on| n814
  n219 -->|Serves| n422
  n219 -->|Depends on| n168
  n219 -->|Depends on| n22
  n219 -->|Depends on| n34
  n219 -->|Depends on| n233
  n219 -->|Depends on| n35
  n219 -->|Depends on| n167
  n220 -->|Serves| n422
  n220 -->|Implements| n27
  n220 -->|Depends on| n22
  n220 -->|Depends on| n34
  n220 -->|Depends on| n25
  n220 -->|Depends on| n210
  n220 -->|Depends on| n42
  n221 -->|Serves| n422
  n221 -->|Depends on| n260
  n222 -->|Serves| n422
  n222 -->|Depends on| n36
  n223 -->|Serves| n422
  n223 -->|Depends on| n266
  n224 -->|Serves| n422
  n224 -->|Depends on| n221
  n224 -->|Depends on| n226
  n224 -->|Depends on| n50
  n224 -->|Depends on| n49
  n224 -->|Depends on| n26
  n224 -->|Depends on| n40
  n224 -->|Depends on| n25
  n224 -->|Depends on| n34
  n224 -->|Depends on| n218
  n224 -->|Depends on| n162
  n224 -->|Depends on| n267
  n224 -->|Depends on| n170
  n224 -->|Depends on| n35
  n225 -->|Serves| n429
  n225 -->|Applied by| n208
  n225 -->|Applied by| n227
  n227 -->|Serves| n422
  n227 -->|Depends on| n237
  n227 -->|Depends on| n161
  n227 -->|Depends on| n175
  n227 -->|Depends on| n168
  n227 -->|Depends on| n30
  n227 -->|Depends on| n22
  n227 -->|Depends on| n34
  n227 -->|Depends on| n35
  n227 -->|Depends on| n219
  n227 -->|Depends on| n274
  n227 -->|Depends on| n277
  n227 -->|Depends on| n247
  n227 -->|Depends on| n239
  n227 -->|Depends on| n255
  n227 -->|Depends on| n251
  n228 -->|Serves| n422
  n228 -->|Depends on| n22
  n228 -->|Depends on| n34
  n228 -->|Depends on| n168
  n228 -->|Depends on| n219
  n228 -->|Depends on| n202
  n229 -->|Serves| n422
  n229 -->|Depends on| n172
  n229 -->|Depends on| n168
  n229 -->|Depends on| n34
  n229 -->|Depends on| n35
  n229 -->|Depends on| n237
  n229 -->|Depends on| n267
  n229 -->|Depends on| n205
  n230 -->|Refines| n422
  n231 -->|Accepts| n230
  n235 -->|Serves| n422
  n235 -->|Depends on| n236
  n237 -->|Serves| n422
  n237 -->|Depends on| n825
  n237 -->|Depends on| n817
  n237 -->|Depends on| n839
  n237 -->|Depends on| n832
  n237 -->|Depends on| n835
  n237 -->|Depends on| n837
  n237 -->|Depends on| n833
  n237 -->|Depends on| n30
  n237 -->|Depends on| n22
  n237 -->|Depends on| n34
  n237 -->|Depends on| n269
  n238 -->|Serves| n422
  n238 -->|Applied by| n237
  n239 -->|Refines| n257
  n240 -->|Accepts| n239
  n241 -->|Refines| n257
  n242 -->|Accepts| n241
  n243 -->|Refines| n257
  n244 -->|Accepts| n243
  n245 -->|Refines| n257
  n246 -->|Accepts| n245
  n247 -->|Refines| n257
  n248 -->|Accepts| n247
  n249 -->|Refines| n257
  n250 -->|Accepts| n249
  n251 -->|Refines| n257
  n252 -->|Accepts| n251
  n253 -->|Refines| n255
  n253 -->|Depends on| n255
  n254 -->|Accepts| n253
  n255 -->|Refines| n257
  n256 -->|Accepts| n255
  n258 -->|Refines| n257
  n259 -->|Accepts| n258
  n260 -->|Refines| n432
  n261 -->|Accepts| n260
  n263 -->|Refines| n432
  n264 -->|Accepts| n263
  n265 -->|Written in| n272
  n265 -->|Depends on| n272
  n266 -->|Written in| n272
  n266 -->|Depends on| n272
  n267 -->|Written in| n272
  n267 -->|Depends on| n272
  n268 -->|Serves| n429
  n268 -->|Applied by| n267
  n268 -->|Applied by| n277
  n268 -->|Applied by| n266
  n268 -->|Applied by| n276
  n268 -->|Applied by| n265
  n269 -->|Written in| n272
  n270 -->|Written in| n272
  n271 -->|Written in| n272
  n273 -->|Written in| n272
  n274 -->|Written in| n272
  n275 -->|Written in| n272
  n276 -->|Written in| n272
  n276 -->|Depends on| n272
  n277 -->|Written in| n272
  n277 -->|Depends on| n272
  n278 -->|Written in| n272
  n280 -->|Serves| n429
  n282 -->|Serves| n429
  n284 -->|Serves| n429
  n285 -->|Serves| n429
  n288 -->|Serves| n429
  n289 -->|Serves| n429
  n291 -->|Serves| n429
  n292 -->|Serves| n429
  n293 -->|Serves| n429
  n295 -->|Serves| n429
  n296 -->|Serves| n429
  n297 -->|Serves| n429
  n302 -->|Serves| n429
  n306 -->|In| n29
  n306 -->|In| n47
  n306 -->|Serves| n423
  n308 -->|Serves| n422
  n308 -->|Applied by| n306
  n309 -->|Depends on| n168
  n310 -->|Chooses| n326
  n310 -->|In| n29
  n310 -->|In| n47
  n310 -->|Serves| n423
  n311 -->|Implements| n49
  n311 -->|Uses| n301
  n311 -->|Uses| n290
  n311 -->|Depends on| n218
  n311 -->|Depends on| n34
  n312 -->|Implements| n49
  n312 -->|Depends on| n50
  n312 -->|Depends on| n218
  n313 -->|Chooses| n356
  n313 -->|In| n29
  n313 -->|In| n47
  n313 -->|Serves| n423
  n314 -->|Implements| n22
  n315 -->|Implements| n23
  n316 -->|Implements| n24
  n317 -->|Chooses| n328
  n317 -->|Chooses| n329
  n317 -->|In| n29
  n319 -->|Chooses| n368
  n319 -->|In| n29
  n319 -->|In| n47
  n319 -->|Serves| n423
  n320 -->|Implements| n18
  n320 -->|Uses| n283
  n321 -->|Chooses| n320
  n321 -->|In| n29
  n321 -->|In| n47
  n321 -->|Serves| n423
  n322 -->|Implements| n36
  n322 -->|Implements| n38
  n322 -->|Implements| n37
  n322 -->|Depends on| n323
  n322 -->|Depends on| n34
  n322 -->|Depends on| n173
  n322 -->|Depends on| n275
  n324 -->|Chooses| n333
  n324 -->|Chooses| n344
  n324 -->|In| n47
  n324 -->|Serves| n423
  n325 -->|Chooses| n335
  n325 -->|Chooses| n363
  n325 -->|Chooses| n345
  n325 -->|Chooses| n322
  n325 -->|In| n47
  n325 -->|Serves| n423
  n326 -->|Implements| n16
  n326 -->|Depends on| n22
  n326 -->|Depends on| n24
  n328 -->|Depends on| n23
  n328 -->|Depends on| n24
  n328 -->|Depends on| n22
  n328 -->|Depends on| n34
  n329 -->|Depends on| n23
  n329 -->|Depends on| n24
  n329 -->|Depends on| n22
  n329 -->|Depends on| n34
  n329 -->|Depends on| n330
  n329 -->|Depends on| n168
  n331 -->|Chooses| n374
  n331 -->|In| n29
  n331 -->|In| n47
  n332 -->|Serves| n423
  n332 -->|Applied by| n374
  n332 -->|Applied by| n331
  n333 -->|Implements| n22
  n333 -->|Implements| n24
  n333 -->|Implements| n23
  n333 -->|Implements| n51
  n333 -->|Depends on| n34
  n333 -->|Depends on| n334
  n333 -->|Depends on| n275
  n335 -->|Implements| n45
  n335 -->|Implements| n46
  n335 -->|Depends on| n327
  n335 -->|Depends on| n275
  n336 -->|Implements| n21
  n336 -->|Depends on| n45
  n336 -->|Depends on| n173
  n336 -->|Depends on| n166
  n336 -->|Depends on| n275
  n337 -->|Implements| n25
  n338 -->|Chooses| n314
  n338 -->|Chooses| n316
  n338 -->|Chooses| n315
  n338 -->|Chooses| n341
  n338 -->|Chooses| n342
  n338 -->|Chooses| n343
  n338 -->|Chooses| n364
  n338 -->|Chooses| n348
  n338 -->|Chooses| n346
  n338 -->|In| n29
  n338 -->|Serves| n423
  n339 -->|Implements| n34
  n340 -->|Chooses| n339
  n340 -->|Chooses| n337
  n340 -->|Chooses| n336
  n340 -->|Chooses| n357
  n340 -->|In| n29
  n340 -->|In| n47
  n340 -->|Serves| n423
  n341 -->|Implements| n36
  n341 -->|Depends on| n373
  n341 -->|Depends on| n174
  n342 -->|Implements| n38
  n342 -->|Depends on| n373
  n343 -->|Implements| n45
  n343 -->|Depends on| n275
  n344 -->|Implements| n32
  n344 -->|Depends on| n24
  n344 -->|Depends on| n34
  n344 -->|Depends on| n168
  n344 -->|Depends on| n293
  n345 -->|Implements| n33
  n346 -->|Implements| n32
  n346 -->|Depends on| n291
  n347 -->|In| n29
  n348 -->|Implements| n33
  n349 -->|Serves| n423
  n349 -->|Applied by| n317
  n349 -->|Applied by| n350
  n349 -->|Applied by| n351
  n350 -->|Chooses| n328
  n350 -->|Chooses| n329
  n350 -->|In| n47
  n352 -->|Chooses| n351
  n352 -->|In| n29
  n352 -->|In| n47
  n352 -->|Serves| n423
  n353 -->|Serves| n423
  n353 -->|Applied by| n317
  n353 -->|Applied by| n347
  n353 -->|Applied by| n367
  n354 -->|Chooses| n355
  n354 -->|In| n29
  n354 -->|In| n47
  n354 -->|Serves| n423
  n355 -->|Implements| n40
  n355 -->|Depends on| n168
  n355 -->|Depends on| n318
  n355 -->|Depends on| n309
  n355 -->|Depends on| n210
  n356 -->|Implements| n50
  n356 -->|Uses| n300
  n356 -->|Uses| n290
  n357 -->|Implements| n26
  n358 -->|Chooses| n220
  n358 -->|In| n29
  n358 -->|In| n47
  n358 -->|Serves| n423
  n359 -->|Implements| n42
  n360 -->|Chooses| n359
  n360 -->|In| n47
  n360 -->|Serves| n423
  n361 -->|Chooses| n362
  n361 -->|In| n29
  n361 -->|Serves| n423
  n362 -->|Implements| n42
  n362 -->|Depends on| n168
  n362 -->|Depends on| n318
  n362 -->|Depends on| n203
  n362 -->|Depends on| n210
  n363 -->|Implements| n19
  n363 -->|Depends on| n365
  n363 -->|Depends on| n366
  n364 -->|Implements| n19
  n364 -->|Depends on| n174
  n367 -->|In| n29
  n368 -->|Implements| n35
  n368 -->|Depends on| n318
  n369 -->|Chooses| n375
  n369 -->|In| n29
  n369 -->|In| n47
  n369 -->|Serves| n423
  n370 -->|Implements| n30
  n370 -->|Uses| n298
  n370 -->|Depends on| n35
  n370 -->|Depends on| n167
  n371 -->|Chooses| n370
  n371 -->|In| n29
  n371 -->|In| n47
  n371 -->|Serves| n423
  n372 -->|Chooses| n311
  n372 -->|In| n29
  n372 -->|In| n47
  n372 -->|Serves| n423
  n374 -->|Implements| n20
  n374 -->|Depends on| n811
  n374 -->|Depends on| n812
  n375 -->|Implements| n44
  n375 -->|Uses| n303
  n375 -->|Uses| n299
  n375 -->|Uses| n287
  n375 -->|Uses| n281
  n375 -->|Uses| n279
  n375 -->|Uses| n304
  n375 -->|Depends on| n275
  n376 -->|Serves| n422
  n376 -->|Applied by| n199
  n376 -->|Applied by| n139
  n377 -->|Serves| n429
  n377 -->|Applied by| n310
  n378 -->|Serves| n429
  n378 -->|Applied by| n134
  n378 -->|Applied by| n149
  n379 -->|Serves| n429
  n379 -->|Applied by| n199
  n379 -->|Applied by| n211
  n380 -->|Serves| n432
  n380 -->|Applied by| n679
  n380 -->|Applied by| n716
  n380 -->|Applied by| n680
  n381 -->|Serves| n429
  n381 -->|Applied by| n205
  n381 -->|Applied by| n208
  n382 -->|Serves| n422
  n382 -->|Applied by| n131
  n382 -->|Applied by| n178
  n383 -->|Serves| n422
  n383 -->|Applied by| n48
  n383 -->|Applied by| n41
  n383 -->|Applied by| n31
  n383 -->|Applied by| n28
  n384 -->|Serves| n432
  n384 -->|Applied by| n680
  n384 -->|Applied by| n824
  n385 -->|Serves| n430
  n386 -->|Serves| n429
  n386 -->|Applied by| n199
  n386 -->|Applied by| n825
  n387 -->|Serves| n422
  n387 -->|Applied by| n802
  n387 -->|Applied by| n806
  n387 -->|Applied by| n796
  n387 -->|Applied by| n797
  n387 -->|Applied by| n800
  n387 -->|Applied by| n801
  n388 -->|Serves| n422
  n388 -->|Applied by| n124
  n388 -->|Applied by| n230
  n388 -->|Applied by| n646
  n388 -->|Applied by| n643
  n389 -->|Serves| n422
  n389 -->|Applied by| n224
  n389 -->|Applied by| n50
  n389 -->|Applied by| n162
  n390 -->|Serves| n422
  n390 -->|Applied by| n199
  n390 -->|Applied by| n198
  n391 -->|Serves| n429
  n391 -->|Applied by| n213
  n391 -->|Applied by| n148
  n392 -->|Serves| n429
  n392 -->|Applied by| n199
  n392 -->|Applied by| n198
  n392 -->|Applied by| n217
  n392 -->|Applied by| n224
  n392 -->|Applied by| n211
  n393 -->|Serves| n432
  n393 -->|Applied by| n219
  n393 -->|Applied by| n199
  n393 -->|Applied by| n198
  n393 -->|Applied by| n221
  n393 -->|Applied by| n260
  n393 -->|Applied by| n124
  n394 -->|Serves| n432
  n394 -->|Applied by| n219
  n394 -->|Applied by| n211
  n394 -->|Applied by| n159
  n394 -->|Applied by| n152
  n394 -->|Applied by| n263
  n394 -->|Applied by| n262
  n395 -->|Serves| n422
  n395 -->|Applied by| n184
  n395 -->|Applied by| n795
  n396 -->|Serves| n429
  n396 -->|Applied by| n199
  n397 -->|Serves| n429
  n397 -->|Applied by| n817
  n397 -->|Applied by| n237
  n397 -->|Applied by| n199
  n397 -->|Applied by| n28
  n397 -->|Applied by| n31
  n398 -->|Serves| n422
  n398 -->|Applied by| n211
  n398 -->|Applied by| n199
  n398 -->|Applied by| n219
  n399 -->|Serves| n429
  n399 -->|Applied by| n199
  n399 -->|Applied by| n825
  n400 -->|Serves| n429
  n400 -->|Applied by| n214
  n400 -->|Applied by| n197
  n401 -->|Serves| n422
  n401 -->|Applied by| n198
  n401 -->|Applied by| n208
  n401 -->|Applied by| n227
  n401 -->|Applied by| n41
  n402 -->|Serves| n432
  n402 -->|Applied by| n219
  n402 -->|Applied by| n159
  n402 -->|Applied by| n351
  n402 -->|Applied by| n352
  n402 -->|Applied by| n124
  n402 -->|Applied by| n211
  n402 -->|Applied by| n139
  n403 -->|Serves| n422
  n403 -->|Applied by| n324
  n403 -->|Applied by| n769
  n403 -->|Applied by| n733
  n403 -->|Applied by| n660
  n404 -->|Serves| n422
  n404 -->|Applied by| n35
  n404 -->|Applied by| n170
  n404 -->|Applied by| n163
  n404 -->|Applied by| n211
  n405 -->|Serves| n429
  n405 -->|Applied by| n199
  n405 -->|Applied by| n213
  n405 -->|Applied by| n148
  n406 -->|Serves| n422
  n406 -->|Applied by| n354
  n407 -->|Serves| n429
  n407 -->|Applied by| n199
  n408 -->|Serves| n422
  n408 -->|Applied by| n208
  n408 -->|Applied by| n199
  n409 -->|Serves| n422
  n409 -->|Applied by| n358
  n409 -->|Applied by| n361
  n409 -->|Applied by| n360
  n410 -->|Serves| n422
  n410 -->|Applied by| n229
  n410 -->|Applied by| n208
  n410 -->|Applied by| n199
  n411 -->|Serves| n432
  n411 -->|Applied by| n770
  n411 -->|Applied by| n765
  n411 -->|Applied by| n675
  n411 -->|Applied by| n674
  n412 -->|Serves| n422
  n412 -->|Applied by| n155
  n412 -->|Applied by| n149
  n412 -->|Applied by| n805
  n412 -->|Applied by| n810
  n412 -->|Applied by| n808
  n412 -->|Applied by| n712
  n412 -->|Applied by| n677
  n413 -->|Serves| n423
  n413 -->|Applied by| n340
  n413 -->|Applied by| n338
  n413 -->|Applied by| n325
  n413 -->|Applied by| n321
  n413 -->|Applied by| n369
  n413 -->|Applied by| n371
  n413 -->|Applied by| n313
  n413 -->|Applied by| n319
  n413 -->|Applied by| n620
  n413 -->|Applied by| n621
  n413 -->|Applied by| n627
  n413 -->|Applied by| n626
  n413 -->|Applied by| n624
  n413 -->|Applied by| n623
  n414 -->|Serves| n422
  n414 -->|Applied by| n124
  n414 -->|Applied by| n230
  n414 -->|Applied by| n636
  n414 -->|Applied by| n646
  n414 -->|Applied by| n653
  n415 -->|Serves| n423
  n415 -->|Applied by| n49
  n415 -->|Applied by| n312
  n415 -->|Applied by| n311
  n415 -->|Applied by| n372
  n415 -->|Applied by| n301
  n416 -->|Serves| n422
  n416 -->|Applied by| n199
  n416 -->|Applied by| n229
  n417 -->|Serves| n422
  n417 -->|Applied by| n211
  n417 -->|Applied by| n653
  n418 -->|Serves| n422
  n418 -->|Applied by| n211
  n418 -->|Applied by| n227
  n418 -->|Applied by| n219
  n419 -->|Serves| n429
  n419 -->|Applied by| n825
  n419 -->|Applied by| n817
  n419 -->|Applied by| n267
  n419 -->|Applied by| n269
  n419 -->|Applied by| n273
  n419 -->|Applied by| n277
  n419 -->|Applied by| n274
  n419 -->|Applied by| n266
  n419 -->|Applied by| n265
  n419 -->|Applied by| n275
  n419 -->|Applied by| n276
  n427 -->|Refines| n422
  n428 -->|Accepts| n427
  n433 -->|Releases| n48
  n434 -->|Releases| n48
  n434 -->|Assembled by| n608
  n435 -->|Releases| n48
  n435 -->|Assembled by| n618
  n436 -->|Releases| n48
  n436 -->|Assembled by| n435
  n437 -->|Releases| n48
  n437 -->|Assembled by| n436
  n438 -->|Releases| n48
  n438 -->|Assembled by| n437
  n439 -->|Releases| n48
  n439 -->|Assembled by| n438
  n440 -->|Releases| n48
  n440 -->|Assembled by| n439
  n441 -->|Releases| n48
  n441 -->|Assembled by| n440
  n442 -->|Releases| n48
  n442 -->|Assembled by| n441
  n443 -->|Releases| n48
  n443 -->|Assembled by| n442
  n444 -->|Releases| n48
  n444 -->|Assembled by| n443
  n445 -->|Releases| n48
  n445 -->|Assembled by| n434
  n446 -->|Releases| n48
  n446 -->|Assembled by| n444
  n447 -->|Releases| n48
  n447 -->|Assembled by| n446
  n448 -->|Releases| n48
  n448 -->|Assembled by| n447
  n449 -->|Releases| n48
  n449 -->|Assembled by| n448
  n450 -->|Releases| n48
  n450 -->|Assembled by| n449
  n451 -->|Releases| n48
  n451 -->|Assembled by| n450
  n452 -->|Releases| n48
  n452 -->|Assembled by| n451
  n453 -->|Releases| n48
  n453 -->|Assembled by| n452
  n454 -->|Releases| n48
  n454 -->|Assembled by| n453
  n455 -->|Releases| n48
  n455 -->|Assembled by| n454
  n456 -->|Releases| n48
  n456 -->|Assembled by| n445
  n457 -->|Releases| n48
  n457 -->|Assembled by| n455
  n458 -->|Releases| n48
  n458 -->|Assembled by| n457
  n459 -->|Releases| n48
  n459 -->|Assembled by| n458
  n460 -->|Releases| n48
  n460 -->|Assembled by| n459
  n461 -->|Releases| n48
  n461 -->|Assembled by| n460
  n462 -->|Releases| n48
  n462 -->|Assembled by| n461
  n463 -->|Releases| n48
  n463 -->|Assembled by| n462
  n464 -->|Releases| n48
  n464 -->|Assembled by| n463
  n465 -->|Releases| n48
  n465 -->|Assembled by| n464
  n466 -->|Releases| n48
  n466 -->|Assembled by| n465
  n467 -->|Releases| n48
  n467 -->|Assembled by| n456
  n468 -->|Releases| n48
  n468 -->|Assembled by| n466
  n469 -->|Releases| n48
  n469 -->|Assembled by| n468
  n470 -->|Releases| n48
  n470 -->|Assembled by| n469
  n471 -->|Releases| n48
  n471 -->|Assembled by| n470
  n472 -->|Releases| n48
  n472 -->|Assembled by| n471
  n473 -->|Releases| n48
  n473 -->|Assembled by| n472
  n474 -->|Releases| n48
  n474 -->|Assembled by| n473
  n475 -->|Releases| n48
  n475 -->|Assembled by| n474
  n476 -->|Releases| n48
  n476 -->|Assembled by| n475
  n477 -->|Releases| n48
  n477 -->|Assembled by| n476
  n478 -->|Releases| n48
  n478 -->|Assembled by| n467
  n479 -->|Releases| n48
  n479 -->|Assembled by| n477
  n480 -->|Releases| n48
  n480 -->|Assembled by| n479
  n481 -->|Releases| n48
  n481 -->|Assembled by| n480
  n482 -->|Releases| n48
  n482 -->|Assembled by| n481
  n483 -->|Releases| n48
  n483 -->|Assembled by| n482
  n484 -->|Releases| n48
  n484 -->|Assembled by| n483
  n485 -->|Releases| n48
  n485 -->|Assembled by| n484
  n486 -->|Releases| n48
  n486 -->|Assembled by| n485
  n487 -->|Releases| n48
  n487 -->|Assembled by| n486
  n488 -->|Releases| n48
  n488 -->|Assembled by| n487
  n489 -->|Releases| n48
  n489 -->|Assembled by| n478
  n490 -->|Releases| n48
  n490 -->|Assembled by| n488
  n491 -->|Releases| n48
  n491 -->|Assembled by| n490
  n492 -->|Releases| n48
  n492 -->|Assembled by| n491
  n493 -->|Releases| n48
  n493 -->|Assembled by| n492
  n494 -->|Releases| n48
  n494 -->|Assembled by| n493
  n495 -->|Releases| n48
  n495 -->|Assembled by| n494
  n496 -->|Releases| n48
  n496 -->|Assembled by| n495
  n497 -->|Releases| n48
  n497 -->|Assembled by| n496
  n498 -->|Releases| n48
  n498 -->|Assembled by| n497
  n499 -->|Releases| n48
  n499 -->|Assembled by| n498
  n500 -->|Releases| n48
  n500 -->|Assembled by| n489
  n501 -->|Releases| n48
  n501 -->|Assembled by| n499
  n502 -->|Releases| n48
  n502 -->|Assembled by| n501
  n503 -->|Releases| n48
  n503 -->|Assembled by| n502
  n504 -->|Releases| n48
  n504 -->|Assembled by| n503
  n505 -->|Releases| n48
  n505 -->|Assembled by| n504
  n506 -->|Releases| n48
  n506 -->|Assembled by| n505
  n507 -->|Releases| n48
  n507 -->|Assembled by| n506
  n508 -->|Releases| n48
  n508 -->|Assembled by| n507
  n509 -->|Releases| n48
  n509 -->|Assembled by| n508
  n510 -->|Releases| n48
  n510 -->|Assembled by| n509
  n511 -->|Releases| n48
  n511 -->|Assembled by| n500
  n512 -->|Releases| n48
  n512 -->|Assembled by| n510
  n513 -->|Releases| n48
  n513 -->|Assembled by| n512
  n514 -->|Releases| n48
  n514 -->|Assembled by| n513
  n515 -->|Releases| n48
  n515 -->|Assembled by| n514
  n516 -->|Releases| n48
  n516 -->|Assembled by| n515
  n517 -->|Releases| n48
  n517 -->|Assembled by| n516
  n518 -->|Releases| n48
  n518 -->|Assembled by| n517
  n519 -->|Releases| n48
  n519 -->|Assembled by| n518
  n520 -->|Releases| n48
  n520 -->|Assembled by| n519
  n521 -->|Releases| n48
  n521 -->|Assembled by| n520
  n522 -->|Releases| n48
  n522 -->|Assembled by| n511
  n523 -->|Releases| n48
  n523 -->|Assembled by| n521
  n524 -->|Releases| n48
  n524 -->|Assembled by| n523
  n525 -->|Releases| n48
  n525 -->|Assembled by| n524
  n526 -->|Releases| n48
  n526 -->|Assembled by| n525
  n527 -->|Releases| n48
  n527 -->|Assembled by| n526
  n528 -->|Releases| n48
  n528 -->|Assembled by| n527
  n529 -->|Releases| n48
  n529 -->|Assembled by| n528
  n530 -->|Releases| n48
  n530 -->|Assembled by| n522
  n531 -->|Releases| n48
  n531 -->|Assembled by| n433
  n532 -->|Releases| n48
  n532 -->|Assembled by| n530
  n533 -->|Releases| n48
  n533 -->|Assembled by| n532
  n534 -->|Releases| n48
  n534 -->|Assembled by| n533
  n535 -->|Releases| n48
  n535 -->|Assembled by| n534
  n536 -->|Releases| n48
  n536 -->|Assembled by| n535
  n537 -->|Releases| n48
  n537 -->|Assembled by| n536
  n538 -->|Releases| n48
  n538 -->|Assembled by| n537
  n539 -->|Releases| n48
  n539 -->|Assembled by| n538
  n540 -->|Releases| n48
  n540 -->|Assembled by| n539
  n541 -->|Releases| n48
  n541 -->|Assembled by| n540
  n542 -->|Releases| n48
  n542 -->|Assembled by| n531
  n543 -->|Releases| n48
  n543 -->|Assembled by| n541
  n544 -->|Releases| n48
  n544 -->|Assembled by| n543
  n545 -->|Releases| n48
  n545 -->|Assembled by| n544
  n546 -->|Releases| n48
  n546 -->|Assembled by| n545
  n547 -->|Releases| n48
  n547 -->|Assembled by| n546
  n548 -->|Releases| n48
  n548 -->|Assembled by| n547
  n549 -->|Releases| n48
  n549 -->|Assembled by| n548
  n550 -->|Releases| n48
  n550 -->|Assembled by| n549
  n551 -->|Releases| n48
  n551 -->|Assembled by| n550
  n552 -->|Releases| n48
  n552 -->|Assembled by| n551
  n553 -->|Releases| n48
  n553 -->|Assembled by| n542
  n554 -->|Releases| n48
  n554 -->|Assembled by| n552
  n555 -->|Releases| n48
  n555 -->|Assembled by| n554
  n556 -->|Releases| n48
  n556 -->|Assembled by| n555
  n557 -->|Releases| n48
  n557 -->|Assembled by| n556
  n558 -->|Releases| n48
  n558 -->|Assembled by| n557
  n559 -->|Releases| n48
  n559 -->|Assembled by| n558
  n560 -->|Releases| n48
  n560 -->|Assembled by| n559
  n561 -->|Releases| n48
  n561 -->|Assembled by| n560
  n562 -->|Releases| n48
  n562 -->|Assembled by| n561
  n563 -->|Releases| n48
  n563 -->|Assembled by| n562
  n564 -->|Releases| n48
  n564 -->|Assembled by| n553
  n565 -->|Releases| n48
  n565 -->|Assembled by| n563
  n566 -->|Releases| n48
  n566 -->|Assembled by| n565
  n567 -->|Releases| n48
  n567 -->|Assembled by| n566
  n568 -->|Releases| n48
  n568 -->|Assembled by| n567
  n569 -->|Releases| n48
  n569 -->|Assembled by| n568
  n570 -->|Releases| n48
  n570 -->|Assembled by| n569
  n571 -->|Releases| n48
  n571 -->|Assembled by| n570
  n572 -->|Releases| n48
  n572 -->|Assembled by| n571
  n573 -->|Releases| n48
  n573 -->|Assembled by| n572
  n574 -->|Releases| n48
  n574 -->|Assembled by| n573
  n575 -->|Releases| n48
  n575 -->|Assembled by| n564
  n576 -->|Releases| n48
  n576 -->|Assembled by| n574
  n577 -->|Releases| n48
  n577 -->|Assembled by| n576
  n578 -->|Releases| n48
  n578 -->|Assembled by| n577
  n579 -->|Releases| n48
  n579 -->|Assembled by| n578
  n580 -->|Releases| n48
  n580 -->|Assembled by| n579
  n581 -->|Releases| n48
  n581 -->|Assembled by| n580
  n582 -->|Releases| n48
  n582 -->|Assembled by| n581
  n583 -->|Releases| n48
  n583 -->|Assembled by| n582
  n584 -->|Releases| n48
  n584 -->|Assembled by| n583
  n585 -->|Releases| n48
  n585 -->|Assembled by| n584
  n586 -->|Releases| n48
  n586 -->|Assembled by| n575
  n587 -->|Releases| n48
  n587 -->|Assembled by| n585
  n588 -->|Releases| n48
  n588 -->|Assembled by| n587
  n589 -->|Releases| n48
  n589 -->|Assembled by| n588
  n590 -->|Releases| n48
  n590 -->|Assembled by| n589
  n591 -->|Releases| n48
  n591 -->|Assembled by| n590
  n592 -->|Releases| n48
  n592 -->|Assembled by| n591
  n593 -->|Releases| n48
  n593 -->|Assembled by| n592
  n594 -->|Releases| n48
  n594 -->|Assembled by| n593
  n595 -->|Releases| n48
  n595 -->|Assembled by| n594
  n596 -->|Releases| n48
  n596 -->|Assembled by| n595
  n597 -->|Releases| n48
  n597 -->|Assembled by| n586
  n598 -->|Releases| n48
  n598 -->|Assembled by| n596
  n599 -->|Releases| n48
  n599 -->|Assembled by| n598
  n600 -->|Releases| n48
  n600 -->|Assembled by| n599
  n601 -->|Releases| n48
  n601 -->|Assembled by| n600
  n602 -->|Releases| n48
  n602 -->|Assembled by| n601
  n603 -->|Releases| n48
  n603 -->|Assembled by| n602
  n604 -->|Releases| n48
  n604 -->|Assembled by| n603
  n605 -->|Releases| n48
  n605 -->|Assembled by| n604
  n606 -->|Releases| n48
  n606 -->|Assembled by| n605
  n607 -->|Releases| n48
  n607 -->|Assembled by| n606
  n608 -->|Releases| n48
  n608 -->|Assembled by| n597
  n609 -->|Releases| n48
  n609 -->|Assembled by| n607
  n610 -->|Releases| n48
  n610 -->|Assembled by| n609
  n611 -->|Releases| n48
  n611 -->|Assembled by| n610
  n612 -->|Releases| n48
  n612 -->|Assembled by| n611
  n613 -->|Releases| n48
  n613 -->|Assembled by| n612
  n614 -->|Releases| n48
  n614 -->|Assembled by| n613
  n615 -->|Releases| n48
  n615 -->|Assembled by| n614
  n616 -->|Releases| n48
  n616 -->|Assembled by| n615
  n617 -->|Releases| n48
  n617 -->|Assembled by| n616
  n618 -->|Releases| n48
  n618 -->|Assembled by| n617
  n619 -->|In| n47
  n619 -->|Serves| n423
  n620 -->|In| n29
  n620 -->|In| n47
  n620 -->|Serves| n423
  n621 -->|In| n29
  n621 -->|In| n47
  n621 -->|Serves| n423
  n622 -->|Serves| n422
  n622 -->|Applied by| n41
  n623 -->|In| n29
  n623 -->|In| n47
  n623 -->|Serves| n423
  n624 -->|In| n29
  n624 -->|In| n47
  n624 -->|Serves| n423
  n625 -->|Serves| n423
  n625 -->|Applied by| n620
  n625 -->|Applied by| n621
  n625 -->|Applied by| n627
  n625 -->|Applied by| n626
  n625 -->|Applied by| n624
  n625 -->|Applied by| n623
  n625 -->|Applied by| n619
  n626 -->|In| n29
  n626 -->|In| n47
  n626 -->|Serves| n423
  n627 -->|In| n29
  n627 -->|In| n47
  n627 -->|Serves| n423
  n628 -->|Verifies| n645
  n628 -->|Verifies| n662
  n628 -->|In| n47
  n628 -->|Depends on| n659
  n628 -->|Depends on| n644
  n628 -->|Depends on| n276
  n629 -->|Verifies| n197
  n629 -->|Verifies| n839
  n629 -->|In| n47
  n629 -->|Depends on| n199
  n629 -->|Depends on| n36
  n629 -->|Depends on| n197
  n629 -->|Depends on| n19
  n629 -->|Depends on| n630
  n629 -->|Depends on| n276
  n631 -->|Verifies| n199
  n631 -->|Verifies| n229
  n631 -->|Verifies| n197
  n631 -->|Verifies| n839
  n631 -->|In| n47
  n631 -->|Depends on| n199
  n631 -->|Depends on| n36
  n631 -->|Depends on| n197
  n631 -->|Depends on| n163
  n631 -->|Depends on| n632
  n631 -->|Depends on| n276
  n633 -->|Verifies| n52
  n633 -->|Verifies| n199
  n633 -->|Verifies| n224
  n633 -->|In| n47
  n633 -->|Depends on| n52
  n633 -->|Depends on| n634
  n633 -->|Depends on| n199
  n633 -->|Depends on| n36
  n633 -->|Depends on| n19
  n633 -->|Depends on| n276
  n635 -->|Verifies| n199
  n635 -->|In| n47
  n635 -->|Depends on| n199
  n635 -->|Depends on| n36
  n635 -->|Depends on| n34
  n635 -->|Depends on| n652
  n635 -->|Depends on| n276
  n636 -->|Verifies| n199
  n636 -->|Verifies| n219
  n636 -->|Verifies| n224
  n636 -->|Verifies| n229
  n636 -->|Verifies| n208
  n636 -->|Verifies| n356
  n636 -->|Verifies| n370
  n636 -->|Verifies| n368
  n636 -->|Verifies| n333
  n636 -->|Verifies| n339
  n636 -->|Verifies| n322
  n636 -->|Verifies| n357
  n636 -->|Verifies| n355
  n636 -->|Verifies| n309
  n636 -->|In| n47
  n636 -->|Depends on| n199
  n636 -->|Depends on| n36
  n636 -->|Depends on| n19
  n636 -->|Depends on| n641
  n636 -->|Depends on| n276
  n637 -->|Verifies| n374
  n637 -->|Verifies| n58
  n637 -->|In| n47
  n637 -->|Depends on| n20
  n637 -->|Depends on| n58
  n637 -->|Depends on| n60
  n637 -->|Depends on| n276
  n638 -->|Verifies| n196
  n638 -->|Verifies| n302
  n638 -->|In| n47
  n638 -->|Depends on| n196
  n638 -->|Depends on| n302
  n638 -->|Depends on| n639
  n638 -->|Depends on| n276
  n640 -->|Verifies| n200
  n640 -->|Verifies| n207
  n640 -->|Verifies| n205
  n640 -->|Verifies| n221
  n640 -->|Verifies| n218
  n640 -->|In| n47
  n640 -->|Depends on| n200
  n640 -->|Depends on| n207
  n640 -->|Depends on| n205
  n640 -->|Depends on| n221
  n640 -->|Depends on| n218
  n640 -->|Depends on| n658
  n640 -->|Depends on| n276
  n642 -->|Amends| n641
  n645 -->|Implements| n659
  n645 -->|Depends on| n644
  n646 -->|Verifies| n144
  n646 -->|Verifies| n198
  n646 -->|Verifies| n227
  n646 -->|Verifies| n214
  n646 -->|Verifies| n213
  n646 -->|Verifies| n363
  n646 -->|In| n47
  n646 -->|Depends on| n144
  n646 -->|Depends on| n643
  n646 -->|Depends on| n168
  n646 -->|Depends on| n22
  n646 -->|Depends on| n34
  n646 -->|Depends on| n36
  n646 -->|Depends on| n173
  n646 -->|Depends on| n276
  n648 -->|Amends| n647
  n649 -->|Verifies| n197
  n649 -->|Verifies| n839
  n649 -->|In| n47
  n649 -->|Depends on| n199
  n649 -->|Depends on| n36
  n649 -->|Depends on| n197
  n649 -->|Depends on| n19
  n649 -->|Depends on| n647
  n649 -->|Depends on| n163
  n649 -->|Depends on| n276
  n651 -->|Verifies| n209
  n651 -->|In| n47
  n651 -->|Depends on| n209
  n651 -->|Depends on| n650
  n651 -->|Depends on| n276
  n653 -->|Verifies| n211
  n653 -->|In| n47
  n653 -->|Depends on| n211
  n653 -->|Depends on| n199
  n653 -->|Depends on| n36
  n653 -->|Depends on| n19
  n653 -->|Depends on| n276
  n656 -->|Verifies| n199
  n656 -->|In| n47
  n656 -->|Depends on| n199
  n656 -->|Depends on| n36
  n656 -->|Depends on| n34
  n656 -->|Depends on| n652
  n656 -->|Depends on| n654
  n656 -->|Depends on| n276
  n657 -->|Verifies| n199
  n657 -->|Verifies| n370
  n657 -->|In| n47
  n657 -->|Depends on| n199
  n657 -->|Depends on| n30
  n657 -->|Depends on| n36
  n657 -->|Depends on| n34
  n657 -->|Depends on| n655
  n657 -->|Depends on| n276
  n660 -->|Chooses| n662
  n660 -->|Chooses| n645
  n660 -->|In| n47
  n661 -->|Verifies| n199
  n661 -->|In| n47
  n661 -->|Depends on| n199
  n661 -->|Depends on| n36
  n661 -->|Depends on| n34
  n661 -->|Depends on| n24
  n661 -->|Depends on| n168
  n661 -->|Depends on| n810
  n661 -->|Depends on| n652
  n661 -->|Depends on| n267
  n661 -->|Depends on| n276
  n662 -->|Implements| n659
  n662 -->|Depends on| n644
  n664 -->|Verifies| n312
  n664 -->|Verifies| n311
  n664 -->|In| n47
  n664 -->|Depends on| n49
  n664 -->|Depends on| n312
  n664 -->|Depends on| n226
  n664 -->|Depends on| n663
  n664 -->|Depends on| n36
  n664 -->|Depends on| n34
  n664 -->|Depends on| n276
  n665 -->|Signed by| n709
  n665 -->|Verifies| n767
  n667 -->|Serves| n422
  n667 -->|Part of| n793
  n667 -->|Depends on| n36
  n667 -->|Depends on| n168
  n667 -->|Depends on| n173
  n667 -->|Depends on| n697
  n667 -->|Depends on| n683
  n667 -->|Depends on| n838
  n667 -->|Depends on| n771
  n668 -->|Verifies| n667
  n668 -->|In| n47
  n668 -->|Depends on| n667
  n668 -->|Depends on| n37
  n668 -->|Depends on| n173
  n668 -->|Depends on| n697
  n668 -->|Depends on| n669
  n668 -->|Depends on| n838
  n668 -->|Depends on| n276
  n670 -->|Serves| n422
  n670 -->|Applied by| n734
  n670 -->|Applied by| n794
  n671 -->|Serves| n422
  n671 -->|Part of| n793
  n671 -->|Depends on| n788
  n671 -->|Depends on| n702
  n671 -->|Depends on| n771
  n671 -->|Depends on| n173
  n672 -->|Serves| n422
  n673 -->|Serves| n422
  n674 -->|In| n43
  n675 -->|In| n29
  n676 -->|Serves| n422
  n677 -->|Checks| n683
  n677 -->|Run by| n157
  n677 -->|Signed by| n709
  n678 -->|Checks| n683
  n678 -->|Run by| n132
  n678 -->|Signed by| n709
  n678 -->|Verifies| n314
  n678 -->|Verifies| n316
  n678 -->|Verifies| n315
  n678 -->|Verifies| n341
  n678 -->|Verifies| n342
  n678 -->|Verifies| n343
  n678 -->|Verifies| n364
  n678 -->|Verifies| n348
  n678 -->|Verifies| n346
  n678 -->|Verifies| n362
  n679 -->|Chooses| n732
  n679 -->|Chooses| n731
  n679 -->|In| n29
  n679 -->|In| n43
  n679 -->|Serves| n422
  n680 -->|In| n29
  n680 -->|Serves| n422
  n681 -->|Signed by| n709
  n682 -->|Serves| n422
  n683 -->|Produced by| n48
  n684 -->|Serves| n422
  n685 -->|Serves| n422
  n686 -->|Its obligations| n685
  n686 -->|Its obligations| n700
  n686 -->|Its obligations| n672
  n686 -->|Its obligations| n676
  n686 -->|Its obligations| n673
  n686 -->|Its obligations| n684
  n686 -->|Its obligations| n682
  n687 -->|Depends on| n235
  n687 -->|Depends on| n22
  n687 -->|Depends on| n23
  n687 -->|Depends on| n34
  n687 -->|Depends on| n168
  n687 -->|Depends on| n167
  n687 -->|Depends on| n171
  n688 -->|Chooses| n687
  n688 -->|In| n29
  n688 -->|Serves| n422
  n689 -->|In| n29
  n690 -->|Serves| n422
  n690 -->|Part of| n793
  n690 -->|Depends on| n788
  n690 -->|Depends on| n737
  n690 -->|Depends on| n771
  n690 -->|Depends on| n173
  n691 -->|Verifies| n752
  n691 -->|Verifies| n690
  n691 -->|Verifies| n737
  n691 -->|In| n47
  n691 -->|Depends on| n752
  n691 -->|Depends on| n690
  n691 -->|Depends on| n737
  n691 -->|Depends on| n788
  n691 -->|Depends on| n741
  n691 -->|Depends on| n771
  n691 -->|Depends on| n173
  n691 -->|Depends on| n276
  n694 -->|Checks| n692
  n694 -->|Run by| n720
  n694 -->|Signed by| n709
  n696 -->|Serves| n422
  n698 -->|Ships| n786
  n698 -->|Requires| n701
  n698 -->|Requires| n743
  n698 -->|Requires| n699
  n698 -->|Programs assembled for| n29
  n698 -->|Follows the policy| n711
  n699 -->|Signed by| n709
  n700 -->|Serves| n422
  n701 -->|Signed by| n709
  n701 -->|Verifies| n725
  n703 -->|Amends| n702
  n704 -->|Amends| n702
  n705 -->|Amends| n702
  n705 -->|Replaces| n704
  n706 -->|Amends| n702
  n706 -->|Replaces| n705
  n707 -->|Amends| n702
  n707 -->|Replaces| n706
  n708 -->|Amends| n702
  n708 -->|Replaces| n707
  n710 -->|Serves| n422
  n710 -->|Applied by| n735
  n711 -->|Its obligations| n685
  n711 -->|Its obligations| n673
  n711 -->|Its obligations| n785
  n712 -->|Ships| n683
  n712 -->|Ships| n692
  n712 -->|Requires| n681
  n712 -->|Requires| n740
  n712 -->|Requires| n665
  n712 -->|Deployed by| n124
  n712 -->|Programs assembled for| n29
  n712 -->|Follows the policy| n686
  n713 -->|Programs assembled for| n29
  n713 -->|Follows the policy| n772
  n713 -->|Shipped by the role| n666
  n715 -->|Runs elsewhere| n718
  n715 -->|Its writer's settings| n714
  n716 -->|Chooses| n726
  n716 -->|In| n29
  n716 -->|Serves| n422
  n717 -->|Serves| n422
  n717 -->|Applied by| n734
  n717 -->|Applied by| n777
  n717 -->|Applied by| n782
  n717 -->|Applied by| n784
  n718 -->|Ships| n786
  n718 -->|Programs assembled for| n29
  n719 -->|Verifies| n720
  n719 -->|Verifies| n696
  n719 -->|In| n47
  n719 -->|Depends on| n720
  n719 -->|Depends on| n692
  n719 -->|Depends on| n696
  n719 -->|Depends on| n771
  n719 -->|Depends on| n695
  n719 -->|Depends on| n276
  n720 -->|Serves| n422
  n720 -->|Part of| n793
  n720 -->|Depends on| n692
  n720 -->|Depends on| n272
  n720 -->|Depends on| n696
  n720 -->|Depends on| n693
  n720 -->|Depends on| n771
  n721 -->|Verifies| n732
  n721 -->|Verifies| n731
  n721 -->|Verifies| n734
  n721 -->|In| n47
  n721 -->|Depends on| n775
  n721 -->|Depends on| n794
  n721 -->|Depends on| n788
  n721 -->|Depends on| n702
  n721 -->|Depends on| n754
  n721 -->|Depends on| n168
  n721 -->|Depends on| n173
  n721 -->|Depends on| n365
  n721 -->|Depends on| n276
  n722 -->|Verifies| n730
  n722 -->|In| n47
  n722 -->|Depends on| n788
  n722 -->|Depends on| n702
  n722 -->|Depends on| n168
  n722 -->|Depends on| n276
  n723 -->|In| n29
  n723 -->|In| n47
  n723 -->|Serves| n422
  n725 -->|Depends on| n724
  n726 -->|Serves| n422
  n726 -->|Depends on| n173
  n726 -->|Depends on| n169
  n728 -->|Serves| n422
  n728 -->|Applied by| n723
  n728 -->|Applied by| n729
  n729 -->|Chooses| n730
  n729 -->|In| n29
  n729 -->|Serves| n422
  n730 -->|Serves| n422
  n730 -->|Depends on| n788
  n730 -->|Depends on| n702
  n730 -->|Depends on| n168
  n731 -->|Serves| n422
  n731 -->|Depends on| n168
  n731 -->|Depends on| n171
  n731 -->|Depends on| n173
  n731 -->|Depends on| n174
  n731 -->|Depends on| n365
  n731 -->|Depends on| n754
  n732 -->|Serves| n422
  n732 -->|Depends on| n788
  n732 -->|Depends on| n702
  n732 -->|Depends on| n168
  n732 -->|Depends on| n754
  n733 -->|Chooses| n732
  n733 -->|Chooses| n731
  n733 -->|Chooses| n734
  n733 -->|Chooses| n730
  n733 -->|Chooses| n726
  n733 -->|In| n47
  n734 -->|Serves| n422
  n734 -->|Depends on| n775
  n734 -->|Depends on| n794
  n734 -->|Depends on| n754
  n734 -->|Depends on| n168
  n734 -->|Depends on| n173
  n735 -->|In| n29
  n735 -->|In| n43
  n736 -->|Serves| n422
  n736 -->|Applied by| n739
  n736 -->|Applied by| n738
  n736 -->|Applied by| n737
  n737 -->|Serves| n422
  n737 -->|Depends on| n709
  n737 -->|Depends on| n766
  n738 -->|In| n47
  n739 -->|In| n29
  n740 -->|Run by| n752
  n740 -->|Signed by| n709
  n742 -->|Requires| n740
  n742 -->|Deployed by| n690
  n742 -->|Programs assembled for| n29
  n742 -->|Follows the policy| n772
  n742 -->|Shipped by the role| n666
  n743 -->|Signed by| n709
  n744 -->|Removes| n714
  n745 -->|Removes| n747
  n746 -->|Serves| n422
  n746 -->|Applied by| n688
  n748 -->|Runs elsewhere| n698
  n748 -->|Its writer's settings| n747
  n749 -->|Serves| n429
  n749 -->|Implements| n39
  n749 -->|Depends on| n754
  n749 -->|Depends on| n34
  n750 -->|Chooses| n749
  n750 -->|In| n29
  n750 -->|In| n47
  n750 -->|Serves| n429
  n751 -->|Serves| n429
  n751 -->|Applied by| n750
  n752 -->|Serves| n422
  n752 -->|Part of| n793
  n752 -->|Depends on| n788
  n752 -->|Depends on| n737
  n752 -->|Depends on| n771
  n753 -->|Serves| n422
  n753 -->|Part of| n793
  n753 -->|Depends on| n788
  n753 -->|Depends on| n702
  n753 -->|Depends on| n771
  n755 -->|Amends| n754
  n756 -->|Amends| n754
  n756 -->|Replaces| n755
  n757 -->|Amends| n754
  n757 -->|Replaces| n756
  n758 -->|Amends| n754
  n758 -->|Replaces| n757
  n759 -->|Amends| n754
  n759 -->|Replaces| n758
  n760 -->|Amends| n754
  n760 -->|Replaces| n759
  n761 -->|Amends| n754
  n761 -->|Replaces| n760
  n762 -->|Run by| n753
  n762 -->|Signed by| n709
  n764 -->|Requires| n762
  n764 -->|Deployed by| n671
  n764 -->|Programs assembled for| n29
  n764 -->|Follows the policy| n772
  n764 -->|Shipped by the role| n666
  n765 -->|In| n29
  n765 -->|In| n43
  n767 -->|Serves| n422
  n767 -->|Depends on| n737
  n767 -->|Depends on| n788
  n768 -->|Ships| n748
  n768 -->|Ships| n784
  n768 -->|Ships| n715
  n769 -->|In| n47
  n770 -->|In| n29
  n770 -->|In| n43
  n771 -->|Written in| n272
  n772 -->|Its obligations| n685
  n772 -->|Its obligations| n673
  n772 -->|Its obligations| n682
  n773 -->|Verifies| n753
  n773 -->|Verifies| n671
  n773 -->|In| n47
  n773 -->|Depends on| n753
  n773 -->|Depends on| n671
  n773 -->|Depends on| n788
  n773 -->|Depends on| n702
  n773 -->|Depends on| n763
  n773 -->|Depends on| n771
  n773 -->|Depends on| n173
  n773 -->|Depends on| n276
  n774 -->|Serves| n422
  n774 -->|Applied by| n689
  n774 -->|Applied by| n791
  n776 -->|Its obligations| n673
  n777 -->|Chooses| n734
  n777 -->|In| n29
  n777 -->|Serves| n422
  n779 -->|Amends| n778
  n780 -->|Amends| n778
  n780 -->|Replaces| n779
  n781 -->|Amends| n778
  n781 -->|Replaces| n780
  n782 -->|Ships| n775
  n782 -->|Programs assembled for| n29
  n782 -->|Follows the policy| n776
  n784 -->|Runs elsewhere| n782
  n784 -->|Its writer's settings| n778
  n784 -->|Makes available, once shipped| n775
  n785 -->|Serves| n429
  n787 -->|Serves| n422
  n787 -->|Applied by| n687
  n787 -->|Applied by| n688
  n787 -->|Applied by| n714
  n789 -->|Amends| n788
  n790 -->|Serves| n422
  n790 -->|Applied by| n791
  n790 -->|Applied by| n767
  n791 -->|Chooses| n767
  n791 -->|In| n29
  n792 -->|Verifies| n726
  n792 -->|In| n47
  n792 -->|Depends on| n173
  n792 -->|Depends on| n169
  n792 -->|Depends on| n276
  n793 -->|Deployed in| n29
  n795 -->|Chooses| n725
  n795 -->|In| n29
  n795 -->|In| n43
  n796 -->|In| n29
  n796 -->|In| n47
  n796 -->|Serves| n422
  n797 -->|In| n29
  n797 -->|Serves| n422
  n798 -->|Serves| n422
  n798 -->|Depends on| n168
  n798 -->|Depends on| n799
  n798 -->|Depends on| n22
  n798 -->|Depends on| n34
  n798 -->|Depends on| n266
  n800 -->|In| n47
  n800 -->|Serves| n422
  n801 -->|In| n29
  n801 -->|Serves| n422
  n802 -->|In| n29
  n802 -->|Serves| n422
  n804 -->|Serves| n422
  n804 -->|Depends on| n173
  n805 -->|Serves| n422
  n805 -->|Depends on| n168
  n805 -->|Depends on| n810
  n805 -->|Depends on| n22
  n805 -->|Depends on| n34
  n805 -->|Depends on| n25
  n805 -->|Depends on| n205
  n806 -->|In| n47
  n806 -->|Serves| n422
  n807 -->|Serves| n422
  n807 -->|Depends on| n173
  n807 -->|Depends on| n219
  n807 -->|Depends on| n215
  n807 -->|Depends on| n168
  n807 -->|Depends on| n22
  n807 -->|Depends on| n34
  n808 -->|Refines| n422
  n809 -->|Accepts| n808
  n817 -->|Serves| n422
  n817 -->|Depends on| n170
  n817 -->|Depends on| n269
  n821 -->|Written in| n272
  n822 -->|Serves| n422
  n822 -->|Applied by| n825
  n822 -->|Applied by| n44
  n823 -->|Serves| n422
  n823 -->|Applied by| n825
  n823 -->|Applied by| n817
  n823 -->|Applied by| n44
  n824 -->|In| n29
  n824 -->|In| n47
  n824 -->|Serves| n422
  n825 -->|Serves| n422
  n825 -->|Serves| n429
  n825 -->|Depends on| n44
  n825 -->|Depends on| n818
  n825 -->|Depends on| n821
  n825 -->|Depends on| n819
  n825 -->|Depends on| n820
  n825 -->|Depends on| n813
  n825 -->|Depends on| n22
  n825 -->|Depends on| n26
  n825 -->|Depends on| n40
  n825 -->|Depends on| n168
  n825 -->|Depends on| n34
  n825 -->|Depends on| n25
  n826 -->|Defined by| n829
  n826 -->|Read in| n832
  n826 -->|Depends on| n829
  n827 -->|Defined by| n829
  n827 -->|Read in| n832
  n827 -->|Depends on| n829
  n828 -->|Defined by| n829
  n828 -->|Read in| n832
  n828 -->|Depends on| n829
  n828 -->|Depends on| n832
  n830 -->|Defined by| n829
  n830 -->|Read in| n832
  n830 -->|Depends on| n829
  n830 -->|Depends on| n828
  n831 -->|Defined by| n829
  n831 -->|Read in| n832
  n831 -->|Depends on| n829
  n831 -->|Depends on| n835
  n831 -->|Depends on| n828
  n832 -->|Defined by| n829
  n832 -->|Read by| n825
  n832 -->|Uses| n286
  n833 -->|Serves| n422
  n833 -->|Depends on| n836
  n833 -->|Depends on| n829
  n833 -->|Depends on| n834
  n833 -->|Depends on| n269
  n837 -->|Serves| n422
  n837 -->|Depends on| n829
  n837 -->|Depends on| n835
  n837 -->|Depends on| n168
  n837 -->|Depends on| n827
  n837 -->|Depends on| n828
  n837 -->|Depends on| n830
  n837 -->|Depends on| n826
  n837 -->|Depends on| n831
  n837 -->|Depends on| n34
  n837 -->|Depends on| n35
  n837 -->|Depends on| n269
  n839 -->|Serves| n422
  n839 -->|Depends on| n163
  n839 -->|Depends on| n838
  n839 -->|Depends on| n172
  n839 -->|Depends on| n174
  n839 -->|Depends on| n34
  n839 -->|Depends on| n35
  n839 -->|Depends on| n269
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n232 -.->|Depends on| n48
  n232 -.->|Depends on| n29
  n697 -.->|Depends on| n48
  n697 -.->|Depends on| n793
  n697 -.->|Depends on| n29
  n697 -.->|Depends on| n712
  n761 -.->|Depends on| n768
  n816 -.->|Depends on| n818
  n704 -.-|Overlaps| n705
  n704 -.-|Overlaps| n706
  n704 -.-|Overlaps| n707
  n704 -.-|Overlaps| n708
  n705 -.-|Overlaps| n706
  n705 -.-|Overlaps| n707
  n705 -.-|Overlaps| n708
  n706 -.-|Overlaps| n707
  n706 -.-|Overlaps| n708
  n707 -.-|Overlaps| n708
  n755 -.-|Overlaps| n756
  n755 -.-|Overlaps| n757
  n755 -.-|Overlaps| n758
  n755 -.-|Overlaps| n759
  n755 -.-|Overlaps| n760
  n755 -.-|Overlaps| n761
  n756 -.-|Overlaps| n757
  n756 -.-|Overlaps| n758
  n756 -.-|Overlaps| n759
  n756 -.-|Overlaps| n760
  n756 -.-|Overlaps| n761
  n757 -.-|Overlaps| n758
  n757 -.-|Overlaps| n759
  n757 -.-|Overlaps| n760
  n757 -.-|Overlaps| n761
  n758 -.-|Overlaps| n759
  n758 -.-|Overlaps| n760
  n758 -.-|Overlaps| n761
  n759 -.-|Overlaps| n760
  n759 -.-|Overlaps| n761
  n760 -.-|Overlaps| n761
  n779 -.-|Overlaps| n780
  n779 -.-|Overlaps| n781
  n780 -.-|Overlaps| n781
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n112,n113,n165,n642,n648,n703,n704,n705,n706,n707,n708,n727,n744,n745,n755,n756,n757,n758,n759,n760,n761,n779,n780,n781,n783,n789 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
