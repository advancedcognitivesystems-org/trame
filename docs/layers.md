# Layers

*The graph in force on 27 December 2026, ordered by distance to the goals.*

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
    n81["The engine's API<br/><small>Scenario</small>"]:::held
    n82["Evidence brought back<br/><small>Scenario</small>"]:::held
    n83["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n84["An example's output written again<br/><small>Scenario</small>"]:::held
    n85["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n86["A library carries kinds<br/><small>Scenario</small>"]:::held
    n87["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n88["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n89["A library released<br/><small>Scenario</small>"]:::held
    n90["A team a library declares<br/><small>Decision</small>"]:::neutral
    n91["The manifest written<br/><small>Scenario</small>"]:::held
    n92["Measured on demand<br/><small>Scenario</small>"]:::held
    n93["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n94["The packages audited<br/><small>Scenario</small>"]:::held
    n95["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n96["The packages upgraded<br/><small>Scenario</small>"]:::held
    n97["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n98["The page delivered<br/><small>Scenario</small>"]:::held
    n99["A part of a value removed<br/><small>Scenario</small>"]:::held
    n100["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n101["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n102["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n103["A command of the project<br/><small>Scenario</small>"]:::held
    n104["A project repaired<br/><small>Scenario</small>"]:::held
    n105["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n106["A project started<br/><small>Scenario</small>"]:::held
    n107["A published value changed<br/><small>Scenario</small>"]:::held
    n108["The registry filled<br/><small>Scenario</small>"]:::held
    n109["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n110["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n111["The application of the scenarios is Trame's own<br/><small>Amendment</small>"]:::neutral
    n112["The page the scenarios deliver<br/><small>Amendment</small>"]:::neutral
    n113["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n114["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n115["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n116["A library's team answers through the compilation<br/><small>Scenario</small>"]:::held
    n117["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n118["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n119["A value amended<br/><small>Scenario</small>"]:::held
    n120["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n121["The actor a name speaks for<br/><small>Function</small>"]:::held
    n122["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n123["Advance<br/><small>Entry point</small>"]:::held
    n124["Amend<br/><small>Entry point</small>"]:::held
    n125["An amendment prepared<br/><small>Function</small>"]:::held
    n126["Assemble a component<br/><small>Entry point</small>"]:::held
    n127["Assembler<br/><small>Function</small>"]:::held
    n128["Audit the packages<br/><small>Entry point</small>"]:::held
    n129["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n130["Deliver<br/><small>Entry point</small>"]:::held
    n131["Ask the machine<br/><small>Entry point</small>"]:::held
    n132["Evidence brought back<br/><small>Function</small>"]:::held
    n133["Evidence given<br/><small>Function</small>"]:::held
    n134["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n135["Rewriting an example<br/><small>Function</small>"]:::held
    n136["Examples<br/><small>Entry point</small>"]:::held
    n137["Help<br/><small>Entry point</small>"]:::held
    n138["Start a project<br/><small>Entry point</small>"]:::held
    n139["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n140["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n141["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n142["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n143["Preparation<br/><small>Function</small>"]:::held
    n144["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n145["The project's commands<br/><small>Function</small>"]:::held
    n146["The project's page<br/><small>Function</small>"]:::held
    n147["Publish<br/><small>Entry point</small>"]:::held
    n148["Record evidence<br/><small>Entry point</small>"]:::held
    n149["A module of references<br/><small>Function</small>"]:::held
    n150["Fill the registry<br/><small>Entry point</small>"]:::held
    n151["Release a version<br/><small>Entry point</small>"]:::held
    n152["Render a view<br/><small>Function</small>"]:::held
    n153["Run a component<br/><small>Entry point</small>"]:::held
    n154["Ship<br/><small>Entry point</small>"]:::held
    n155["What a project takes, written<br/><small>Function</small>"]:::held
    n156["Test the laws<br/><small>Entry point</small>"]:::held
    n157["Upgrade<br/><small>Entry point</small>"]:::held
    n158["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n159["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n160["Default rank<br/><small>Decision</small>"]:::neutral
    n161["Documentation comment<br/><small>Decision</small>"]:::neutral
    n162["The frozen API<br/><small>Standard</small>"]:::neutral
    n163["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n164["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n165["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n166["The language's names<br/><small>Decision</small>"]:::neutral
    n167["Project layout<br/><small>Decision</small>"]:::neutral
    n168["The owners' acts on the command line<br/><small>Standard</small>"]:::neutral
    n169["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n170["How a project starts<br/><small>Decision</small>"]:::neutral
    n171["Names of steps<br/><small>Decision</small>"]:::neutral
    n172["Trame's commands<br/><small>Standard</small>"]:::neutral
    n173["Trame's environment<br/><small>Standard</small>"]:::neutral
    n174["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n175["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n176["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n177["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n178["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n179["Asking<br/><small>Function</small>"]:::held
    n180["The clock gives the day<br/><small>Implementation</small>"]:::held
    n181["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n182["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n183["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n184["A file written is read back<br/><small>Implementation</small>"]:::held
    n185["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n186["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n187["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n188["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n189["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n190["The time passes<br/><small>Implementation</small>"]:::held
    n191["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n192["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n193["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n194["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n195["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n196["Assembly<br/><small>Function</small>"]:::held
    n197["Compilation API<br/><small>Function</small>"]:::held
    n198["Compiler<br/><small>Function</small>"]:::held
    n199["Cycles<br/><small>Function</small>"]:::held
    n200["Date bundle<br/><small>Function</small>"]:::held
    n201["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n202["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n203["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n204["Fingerprints<br/><small>Function</small>"]:::held
    n205["A measure in a fresh process<br/><small>Function</small>"]:::held
    n206["Pseudo-random generator<br/><small>Function</small>"]:::held
    n207["Graph<br/><small>Function</small>"]:::held
    n208["Judged harder<br/><small>Function</small>"]:::held
    n209["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n210["Laws<br/><small>Function</small>"]:::held
    n211["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n212["Lock<br/><small>Function</small>"]:::held
    n213["Machine outputs<br/><small>Function</small>"]:::held
    n214["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n215["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n216["Payload<br/><small>Function</small>"]:::held
    n217["Positions<br/><small>Function</small>"]:::held
    n218["Project<br/><small>Function</small>"]:::held
    n219["The runs of a project<br/><small>Function</small>"]:::held
    n220["References<br/><small>Function</small>"]:::held
    n221["The engine started again<br/><small>Function</small>"]:::held
    n222["A shipment's pipeline<br/><small>Function</small>"]:::held
    n223["Static reading<br/><small>Function</small>"]:::held
    n224["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n225["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n226["Views<br/><small>Function</small>"]:::held
    n227["Watching a project<br/><small>Function</small>"]:::held
    n228["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n229["Accept a candidate<br/><small>Requirement</small>"]:::held
    n230["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n231["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n232["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n233["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n234["Records of the releases<br/><small>Function</small>"]:::held
    n235["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n236["Drivers<br/><small>Function</small>"]:::held
    n237["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n238["Answers without crashing<br/><small>Requirement</small>"]:::held
    n239["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n240["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n241["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n242["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n243["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n244["Complete declaration<br/><small>Requirement</small>"]:::held
    n245["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n246["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n247["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n248["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n249["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n250["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n251["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n252["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n253["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n254["Same input, same answer<br/><small>Requirement</small>"]:::held
    n255["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n256["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n257["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n258["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n259["What belongs to a library<br/><small>Requirement</small>"]:::held
    n260["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n261["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n262["A release is settled<br/><small>Requirement</small>"]:::held
    n263["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n264["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n265["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n266["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n267["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n268["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n269["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n270["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n271["Language<br/><small>Decision</small>"]:::neutral
    n272["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n273["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n274["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n275["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n276["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n277["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n278["Grammar of Bash<br/><small>Package</small>"]:::held
    n279["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n280["Grammar of CSS<br/><small>Package</small>"]:::held
    n281["The renderers of documents<br/><small>Package</small>"]:::neutral
    n282["esbuild<br/><small>Package</small>"]:::held
    n283["The commands every project runs<br/><small>Package</small>"]:::neutral
    n284["GitHub<br/><small>Package</small>"]:::neutral
    n285["Grammar of HCL<br/><small>Package</small>"]:::held
    n286["Grammar of HTML<br/><small>Package</small>"]:::held
    n287["The judgment<br/><small>Package</small>"]:::neutral
    n288["The questions of the machine<br/><small>Package</small>"]:::neutral
    n289["Types of Node.js<br/><small>Package</small>"]:::held
    n290["npm's clean install<br/><small>Standard</small>"]:::neutral
    n291["npm<br/><small>Package</small>"]:::neutral
    n292["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n293["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n294["The people of the repository<br/><small>Package</small>"]:::neutral
    n295["The signatures<br/><small>Package</small>"]:::neutral
    n296["The standard library<br/><small>Package</small>"]:::neutral
    n297["tsx<br/><small>Package</small>"]:::held
    n298["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n299["TypeScript<br/><small>Package</small>"]:::held
    n300["TypeScript 7<br/><small>Package</small>"]:::held
    n301["Order of versions<br/><small>Function</small>"]:::held
    n302["web-tree-sitter<br/><small>Package</small>"]:::held
    n303["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n304["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n305["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n306["The page's program<br/><small>Decision</small>"]:::neutral
    n307["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n308["One place for every engine<br/><small>Function</small>"]:::held
    n309["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n310["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n311["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n312["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n313["System files, for reading<br/><small>Implementation</small>"]:::held
    n314["Trees on disk<br/><small>Implementation</small>"]:::held
    n315["System files, for writing<br/><small>Implementation</small>"]:::held
    n316["Each origin its source<br/><small>Technical choice</small>"]:::held
    n317["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n318["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n319["esbuild<br/><small>Implementation</small>"]:::unknown
    n320["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n321["Example process<br/><small>Function</small>"]:::held
    n322["Example project<br/><small>Decision</small>"]:::neutral
    n323["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n324["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n325["Amendments in place<br/><small>Implementation</small>"]:::held
    n326["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n327["Packages by their local path<br/><small>Implementation</small>"]:::held
    n328["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n329["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n330["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n331["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n332["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n333["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n334["Terminal in memory<br/><small>Function</small>"]:::held
    n335["Command line<br/><small>Implementation</small>"]:::held
    n336["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n337["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n338["Node paths<br/><small>Implementation</small>"]:::held
    n339["NodePlatform<br/><small>Technical choice</small>"]:::held
    n340["Node process<br/><small>Implementation</small>"]:::held
    n341["Node programs<br/><small>Implementation</small>"]:::held
    n342["Node terminal<br/><small>Implementation</small>"]:::held
    n343["No installer in test<br/><small>Implementation</small>"]:::held
    n344["No registry in test<br/><small>Function</small>"]:::held
    n345["npm installs<br/><small>Implementation</small>"]:::held
    n346["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n347["npm's reports<br/><small>Implementation</small>"]:::held
    n348["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n349["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n350["Packages by their origin<br/><small>Implementation</small>"]:::held
    n351["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n352["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n353["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n354["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n355["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n356["Results kept in the process<br/><small>Implementation</small>"]:::held
    n357["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n358["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n359["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n360["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n361["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n362["Stopped clock<br/><small>Function</small>"]:::held
    n363["System clock<br/><small>Implementation</small>"]:::held
    n364["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n365["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n366["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n367["Trame's prelude<br/><small>Implementation</small>"]:::held
    n368["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n369["tsx loader<br/><small>Implementation</small>"]:::held
    n370["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n371["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n372["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n373["V8's coverage<br/><small>Implementation</small>"]:::held
    n374["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n375["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n376["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n377["An approval is its owner's signed act<br/><small>Architecture decision</small>"]:::held
    n378["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n379["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n380["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n381["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n382["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n383["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n384["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n385["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n386["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n387["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n388["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n389["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n390["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n391["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n392["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n393["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n394["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n395["A node named in a value is linked<br/><small>Architecture decision</small>"]:::held
    n396["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n397["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n398["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n399["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n400["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n401["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n402["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n403["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n404["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n405["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n406["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n407["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n408["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n409["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n410["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n411["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n412["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n413["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n414["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n415["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n416["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n417["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n418["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n419["Candidate dates<br/><small>Decision</small>"]:::neutral
    n420["Claim sets<br/><small>Decision</small>"]:::neutral
    n421["A specification that runs<br/><small>Goal</small>"]:::neutral
    n422["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n423["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n424["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n425["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n426["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n427["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n428["A single source of truth<br/><small>Goal</small>"]:::neutral
    n429["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n430["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n431["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n432["Generation 1<br/><small>Release</small>"]:::neutral
    n433["Generation 10<br/><small>Release</small>"]:::neutral
    n434["Generation 100<br/><small>Release</small>"]:::neutral
    n435["Generation 101<br/><small>Release</small>"]:::neutral
    n436["Generation 102<br/><small>Release</small>"]:::neutral
    n437["Generation 103<br/><small>Release</small>"]:::neutral
    n438["Generation 104<br/><small>Release</small>"]:::neutral
    n439["Generation 105<br/><small>Release</small>"]:::neutral
    n440["Generation 106<br/><small>Release</small>"]:::neutral
    n441["Generation 107<br/><small>Release</small>"]:::neutral
    n442["Generation 108<br/><small>Release</small>"]:::neutral
    n443["Generation 109<br/><small>Release</small>"]:::neutral
    n444["Generation 11<br/><small>Release</small>"]:::neutral
    n445["Generation 110<br/><small>Release</small>"]:::neutral
    n446["Generation 111<br/><small>Release</small>"]:::neutral
    n447["Generation 112<br/><small>Release</small>"]:::neutral
    n448["Generation 113<br/><small>Release</small>"]:::neutral
    n449["Generation 114<br/><small>Release</small>"]:::neutral
    n450["Generation 115<br/><small>Release</small>"]:::neutral
    n451["Generation 116<br/><small>Release</small>"]:::neutral
    n452["Generation 117<br/><small>Release</small>"]:::neutral
    n453["Generation 118<br/><small>Release</small>"]:::neutral
    n454["Generation 119<br/><small>Release</small>"]:::neutral
    n455["Generation 12<br/><small>Release</small>"]:::neutral
    n456["Generation 120<br/><small>Release</small>"]:::neutral
    n457["Generation 121<br/><small>Release</small>"]:::neutral
    n458["Generation 122<br/><small>Release</small>"]:::neutral
    n459["Generation 123<br/><small>Release</small>"]:::neutral
    n460["Generation 124<br/><small>Release</small>"]:::neutral
    n461["Generation 125<br/><small>Release</small>"]:::neutral
    n462["Generation 126<br/><small>Release</small>"]:::neutral
    n463["Generation 127<br/><small>Release</small>"]:::neutral
    n464["Generation 128<br/><small>Release</small>"]:::neutral
    n465["Generation 129<br/><small>Release</small>"]:::neutral
    n466["Generation 13<br/><small>Release</small>"]:::neutral
    n467["Generation 130<br/><small>Release</small>"]:::neutral
    n468["Generation 131<br/><small>Release</small>"]:::neutral
    n469["Generation 132<br/><small>Release</small>"]:::neutral
    n470["Generation 133<br/><small>Release</small>"]:::neutral
    n471["Generation 134<br/><small>Release</small>"]:::neutral
    n472["Generation 135<br/><small>Release</small>"]:::neutral
    n473["Generation 136<br/><small>Release</small>"]:::neutral
    n474["Generation 137<br/><small>Release</small>"]:::neutral
    n475["Generation 138<br/><small>Release</small>"]:::neutral
    n476["Generation 139<br/><small>Release</small>"]:::neutral
    n477["Generation 14<br/><small>Release</small>"]:::neutral
    n478["Generation 140<br/><small>Release</small>"]:::neutral
    n479["Generation 141<br/><small>Release</small>"]:::neutral
    n480["Generation 142<br/><small>Release</small>"]:::neutral
    n481["Generation 143<br/><small>Release</small>"]:::neutral
    n482["Generation 144<br/><small>Release</small>"]:::neutral
    n483["Generation 145<br/><small>Release</small>"]:::neutral
    n484["Generation 146<br/><small>Release</small>"]:::neutral
    n485["Generation 147<br/><small>Release</small>"]:::neutral
    n486["Generation 148<br/><small>Release</small>"]:::neutral
    n487["Generation 149<br/><small>Release</small>"]:::neutral
    n488["Generation 15<br/><small>Release</small>"]:::neutral
    n489["Generation 150<br/><small>Release</small>"]:::neutral
    n490["Generation 151<br/><small>Release</small>"]:::neutral
    n491["Generation 152<br/><small>Release</small>"]:::neutral
    n492["Generation 153<br/><small>Release</small>"]:::neutral
    n493["Generation 154<br/><small>Release</small>"]:::neutral
    n494["Generation 155<br/><small>Release</small>"]:::neutral
    n495["Generation 156<br/><small>Release</small>"]:::neutral
    n496["Generation 157<br/><small>Release</small>"]:::neutral
    n497["Generation 158<br/><small>Release</small>"]:::neutral
    n498["Generation 159<br/><small>Release</small>"]:::neutral
    n499["Generation 16<br/><small>Release</small>"]:::neutral
    n500["Generation 160<br/><small>Release</small>"]:::neutral
    n501["Generation 161<br/><small>Release</small>"]:::neutral
    n502["Generation 162<br/><small>Release</small>"]:::neutral
    n503["Generation 163<br/><small>Release</small>"]:::neutral
    n504["Generation 164<br/><small>Release</small>"]:::neutral
    n505["Generation 165<br/><small>Release</small>"]:::neutral
    n506["Generation 166<br/><small>Release</small>"]:::neutral
    n507["Generation 167<br/><small>Release</small>"]:::neutral
    n508["Generation 168<br/><small>Release</small>"]:::neutral
    n509["Generation 169<br/><small>Release</small>"]:::neutral
    n510["Generation 17<br/><small>Release</small>"]:::neutral
    n511["Generation 170<br/><small>Release</small>"]:::neutral
    n512["Generation 171<br/><small>Release</small>"]:::neutral
    n513["Generation 172<br/><small>Release</small>"]:::neutral
    n514["Generation 173<br/><small>Release</small>"]:::neutral
    n515["Generation 174<br/><small>Release</small>"]:::neutral
    n516["Generation 175<br/><small>Release</small>"]:::neutral
    n517["Generation 176<br/><small>Release</small>"]:::neutral
    n518["Generation 177<br/><small>Release</small>"]:::neutral
    n519["Generation 178<br/><small>Release</small>"]:::neutral
    n520["Generation 179<br/><small>Release</small>"]:::neutral
    n521["Generation 18<br/><small>Release</small>"]:::neutral
    n522["Generation 180<br/><small>Release</small>"]:::neutral
    n523["Generation 181<br/><small>Release</small>"]:::neutral
    n524["Generation 182<br/><small>Release</small>"]:::neutral
    n525["Generation 183<br/><small>Release</small>"]:::neutral
    n526["Generation 184<br/><small>Release</small>"]:::neutral
    n527["Generation 19<br/><small>Release</small>"]:::neutral
    n528["Generation 2<br/><small>Release</small>"]:::neutral
    n529["Generation 20<br/><small>Release</small>"]:::neutral
    n530["Generation 21<br/><small>Release</small>"]:::neutral
    n531["Generation 22<br/><small>Release</small>"]:::neutral
    n532["Generation 23<br/><small>Release</small>"]:::neutral
    n533["Generation 24<br/><small>Release</small>"]:::neutral
    n534["Generation 25<br/><small>Release</small>"]:::neutral
    n535["Generation 26<br/><small>Release</small>"]:::neutral
    n536["Generation 27<br/><small>Release</small>"]:::neutral
    n537["Generation 28<br/><small>Release</small>"]:::neutral
    n538["Generation 29<br/><small>Release</small>"]:::neutral
    n539["Generation 3<br/><small>Release</small>"]:::neutral
    n540["Generation 30<br/><small>Release</small>"]:::neutral
    n541["Generation 31<br/><small>Release</small>"]:::neutral
    n542["Generation 32<br/><small>Release</small>"]:::neutral
    n543["Generation 33<br/><small>Release</small>"]:::neutral
    n544["Generation 34<br/><small>Release</small>"]:::neutral
    n545["Generation 35<br/><small>Release</small>"]:::neutral
    n546["Generation 36<br/><small>Release</small>"]:::neutral
    n547["Generation 37<br/><small>Release</small>"]:::neutral
    n548["Generation 38<br/><small>Release</small>"]:::neutral
    n549["Generation 39<br/><small>Release</small>"]:::neutral
    n550["Generation 4<br/><small>Release</small>"]:::neutral
    n551["Generation 40<br/><small>Release</small>"]:::neutral
    n552["Generation 41<br/><small>Release</small>"]:::neutral
    n553["Generation 42<br/><small>Release</small>"]:::neutral
    n554["Generation 43<br/><small>Release</small>"]:::neutral
    n555["Generation 44<br/><small>Release</small>"]:::neutral
    n556["Generation 45<br/><small>Release</small>"]:::neutral
    n557["Generation 46<br/><small>Release</small>"]:::neutral
    n558["Generation 47<br/><small>Release</small>"]:::neutral
    n559["Generation 48<br/><small>Release</small>"]:::neutral
    n560["Generation 49<br/><small>Release</small>"]:::neutral
    n561["Generation 5<br/><small>Release</small>"]:::neutral
    n562["Generation 50<br/><small>Release</small>"]:::neutral
    n563["Generation 51<br/><small>Release</small>"]:::neutral
    n564["Generation 52<br/><small>Release</small>"]:::neutral
    n565["Generation 53<br/><small>Release</small>"]:::neutral
    n566["Generation 54<br/><small>Release</small>"]:::neutral
    n567["Generation 55<br/><small>Release</small>"]:::neutral
    n568["Generation 56<br/><small>Release</small>"]:::neutral
    n569["Generation 57<br/><small>Release</small>"]:::neutral
    n570["Generation 58<br/><small>Release</small>"]:::neutral
    n571["Generation 59<br/><small>Release</small>"]:::neutral
    n572["Generation 6<br/><small>Release</small>"]:::neutral
    n573["Generation 60<br/><small>Release</small>"]:::neutral
    n574["Generation 61<br/><small>Release</small>"]:::neutral
    n575["Generation 62<br/><small>Release</small>"]:::neutral
    n576["Generation 63<br/><small>Release</small>"]:::neutral
    n577["Generation 64<br/><small>Release</small>"]:::neutral
    n578["Generation 65<br/><small>Release</small>"]:::neutral
    n579["Generation 66<br/><small>Release</small>"]:::neutral
    n580["Generation 67<br/><small>Release</small>"]:::neutral
    n581["Generation 68<br/><small>Release</small>"]:::neutral
    n582["Generation 69<br/><small>Release</small>"]:::neutral
    n583["Generation 7<br/><small>Release</small>"]:::neutral
    n584["Generation 70<br/><small>Release</small>"]:::neutral
    n585["Generation 71<br/><small>Release</small>"]:::neutral
    n586["Generation 72<br/><small>Release</small>"]:::neutral
    n587["Generation 73<br/><small>Release</small>"]:::neutral
    n588["Generation 74<br/><small>Release</small>"]:::neutral
    n589["Generation 75<br/><small>Release</small>"]:::neutral
    n590["Generation 76<br/><small>Release</small>"]:::neutral
    n591["Generation 77<br/><small>Release</small>"]:::neutral
    n592["Generation 78<br/><small>Release</small>"]:::neutral
    n593["Generation 79<br/><small>Release</small>"]:::neutral
    n594["Generation 8<br/><small>Release</small>"]:::neutral
    n595["Generation 80<br/><small>Release</small>"]:::neutral
    n596["Generation 81<br/><small>Release</small>"]:::neutral
    n597["Generation 82<br/><small>Release</small>"]:::neutral
    n598["Generation 83<br/><small>Release</small>"]:::neutral
    n599["Generation 84<br/><small>Release</small>"]:::neutral
    n600["Generation 85<br/><small>Release</small>"]:::neutral
    n601["Generation 86<br/><small>Release</small>"]:::neutral
    n602["Generation 87<br/><small>Release</small>"]:::neutral
    n603["Generation 88<br/><small>Release</small>"]:::neutral
    n604["Generation 89<br/><small>Release</small>"]:::neutral
    n605["Generation 9<br/><small>Release</small>"]:::neutral
    n606["Generation 90<br/><small>Release</small>"]:::neutral
    n607["Generation 91<br/><small>Release</small>"]:::neutral
    n608["Generation 92<br/><small>Release</small>"]:::neutral
    n609["Generation 93<br/><small>Release</small>"]:::neutral
    n610["Generation 94<br/><small>Release</small>"]:::neutral
    n611["Generation 95<br/><small>Release</small>"]:::neutral
    n612["Generation 96<br/><small>Release</small>"]:::neutral
    n613["Generation 97<br/><small>Release</small>"]:::neutral
    n614["Generation 98<br/><small>Release</small>"]:::neutral
    n615["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n616["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n617["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n618["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n619["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n620["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n621["The page in HTML<br/><small>Technical choice</small>"]:::held
    n622["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n623["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n624["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n625["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n626["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n627["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n628["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n629["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n630["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n631["Branches to class<br/><small>Decision</small>"]:::neutral
    n632["A compilation given back<br/><small>Scenario</small>"]:::held
    n633["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n634["V8 counts each way<br/><small>Scenario</small>"]:::held
    n635["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n636["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n637["EngineReckons<br/><small>Scenario</small>"]:::held
    n638["Shape of the example<br/><small>Decision</small>"]:::neutral
    n639["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n640["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n641["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n642["The first sample add-on<br/><small>Function</small>"]:::held
    n643["The graph as before<br/><small>Scenario</small>"]:::held
    n644["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n645["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n646["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n647["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n648["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n649["Seals and days of the compilations kept apart<br/><small>Decision</small>"]:::neutral
    n650["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n651["What examples/staged names in a value<br/><small>Decision</small>"]:::neutral
    n652["A name read apart<br/><small>Decision</small>"]:::neutral
    n653["A node named in a value<br/><small>Scenario</small>"]:::held
    n654["Another project read apart<br/><small>Scenario</small>"]:::held
    n655["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n656["A sample extension point<br/><small>Port</small>"]:::neutral
    n657["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n658["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
    n659["The second sample add-on<br/><small>Function</small>"]:::held
    n660["A file with a type error<br/><small>Decision</small>"]:::neutral
    n661["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n662["Trame's administrators<br/><small>Role</small>"]:::neutral
    n663["Advance<br/><small>Entry point</small>"]:::held
    n664["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n665["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n666["A project that uses Trame keeps its own workflows<br/><small>Architecture decision</small>"]:::held
    n667["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n668["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n669["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n670["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n671["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n672["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n673["The candidate plays the laws<br/><small>Check</small>"]:::held
    n674["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n675["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n676["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n677["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n678["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n679["The candidate engine<br/><small>Artefact</small>"]:::held
    n680["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n681["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n682["How a generation is made<br/><small>Policy</small>"]:::neutral
    n683["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n684["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n685["Give the roles the graph gives<br/><small>Entry point</small>"]:::held
    n686["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
    n687["The graph page<br/><small>Artefact</small>"]:::held
    n688["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n689["The graph page opens<br/><small>Check</small>"]:::held
    n690["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n691["What the graph page is asked<br/><small>Function</small>"]:::held
    n692["How a generation advances<br/><small>Decision</small>"]:::neutral
    n693["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n694["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n695["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n696["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n697["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n698["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n699["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n700["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n701["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
    n702["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
    n703["libs/github's check, required<br/><small>Amendment</small>"]:::neutral
    n704["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n705["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n706["How a change merges<br/><small>Policy</small>"]:::neutral
    n707["The next generation<br/><small>Shipment</small>"]:::held
    n708["The repository on npm<br/><small>Shipment</small>"]:::held
    n709["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n710["The npm workflow<br/><small>Artefact</small>"]:::held
    n711["The onboarding Trame takes from std<br/><small>Technical choice</small>"]:::unknown
    n712["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n713["On npm<br/><small>Shipment</small>"]:::unknown
    n714["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n715["Open the graph page<br/><small>Entry point</small>"]:::held
    n716["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n717["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n718["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n719["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n720["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n721["Trame's onboarding<br/><small>Function</small>"]:::held
    n722["The onboarding's steps, the graph's<br/><small>Repeal</small>"]:::neutral
    n723["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n724["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n725["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n726["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n727["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n728["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n729["How Trame's site is made<br/><small>Function</small>"]:::held
    n730["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n731["Who may act, as the roles give it<br/><small>Architecture decision</small>"]:::held
    n732["The roles, as the graph gives them on GitHub<br/><small>Function</small>"]:::held
    n733["Members kept in memory, in Trame's scenarios<br/><small>Technical choice</small>"]:::held
    n734["GitHub's members, on the machine<br/><small>Technical choice</small>"]:::held
    n735["Who holds which role, read from GitHub<br/><small>Check</small>"]:::held
    n736["The people left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n737["Who holds which role, as the graph gives it<br/><small>Shipment</small>"]:::held
    n738["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n739["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n740["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n741["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n742["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n743["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n744["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n745["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n746["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n747["Read who holds which role<br/><small>Entry point</small>"]:::held
    n748["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n749["The repository's projects<br/><small>Decision</small>"]:::neutral
    n750["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n751["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n752["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n753["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n754["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n755["libs/github joins the repository's projects<br/><small>Amendment</small>"]:::neutral
    n756["The workflows' shipments, named as nodes<br/><small>Amendment</small>"]:::neutral
    n757["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n758["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n759["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n760["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n761["The rights Trame's roles give on GitHub<br/><small>Decision</small>"]:::neutral
    n762["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n763["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n764["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n765["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n766["How the repository is set<br/><small>Policy</small>"]:::neutral
    n767["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n768["The repository's site<br/><small>Artefact</small>"]:::unknown
    n769["The way of the site<br/><small>Policy</small>"]:::neutral
    n770["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n771["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n772["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n773["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n774["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
    n775["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n776["Poselia apart from the site<br/><small>Repeal</small>"]:::neutral
    n777["The site's workflow<br/><small>Artefact</small>"]:::held
    n778["What it states, published<br/><small>Obligation</small>"]:::neutral
    n779["The engine<br/><small>Artefact</small>"]:::unknown
    n780["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n781["Trame's repository<br/><small>Decision</small>"]:::neutral
    n782["Trame moved to an organization<br/><small>Amendment</small>"]:::neutral
    n783["Trame's onboarding, as its line says it<br/><small>Scenario</small>"]:::held
    n784["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n785["What Trame's site holds<br/><small>Decision</small>"]:::neutral
    n786["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n787["Every way, checked<br/><small>Technical choice</small>"]:::held
    n788["The key git signs with<br/><small>Technical choice</small>"]:::held
    n789["A measure recorded<br/><small>Function</small>"]:::held
    n790["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n791["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n792["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n793["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n794["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n795["Who a program is given<br/><small>Function</small>"]:::held
    n796["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n797["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n798["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n799["Ship only what holds<br/><small>Requirement</small>"]:::held
    n800["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n801["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n802["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n803["Source maps<br/><small>Standard</small>"]:::neutral
    n804["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n805["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n806["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n807["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n808["Checks of a body<br/><small>Function</small>"]:::held
    n809["Captures<br/><small>Standard</small>"]:::neutral
    n810["Categories of literals<br/><small>Decision</small>"]:::neutral
    n811["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n812["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n813["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n814["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n815["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n816["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n817["Attribute<br/><small>Syntax element</small>"]:::held
    n818["Comment<br/><small>Syntax element</small>"]:::held
    n819["Text<br/><small>Syntax element</small>"]:::held
    n820["HCL<br/><small>Standard</small>"]:::neutral
    n821["Value<br/><small>Syntax element</small>"]:::held
    n822["Module call<br/><small>Syntax element</small>"]:::held
    n823["Terraform<br/><small>Language</small>"]:::held
    n824["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n825["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n826["Terraform modules<br/><small>Standard</small>"]:::neutral
    n827["Terraform's types<br/><small>Standard</small>"]:::neutral
    n828["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n829["Names of a program<br/><small>Decision</small>"]:::neutral
    n830["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n639
  n1 -->|Approves| n645
  n2 -->|Approves| n699
  n3 -->|Approves| n700
  n4 -->|Approves| n698
  n5 -->|Approves| n739
  n6 -->|Approves| n740
  n7 -->|Approves| n751
  n8 -->|Approves| n752
  n9 -->|Approves| n753
  n10 -->|Approves| n754
  n11 -->|Approves| n750
  n12 -->|Approves| n111
  n13 -->|Approves| n112
  n14 -->|Approves| n773
  n15 -->|Approves| n772
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n429
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n429
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n429
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n421
  n58 -->|Depends on| n59
  n62 -->|Serves| n421
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n422
  n64 -->|Verifies| n148
  n64 -->|Verifies| n133
  n64 -->|In| n47
  n64 -->|Depends on| n148
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n167
  n64 -->|Depends on| n801
  n64 -->|Depends on| n65
  n64 -->|Depends on| n172
  n64 -->|Depends on| n275
  n66 -->|Verifies| n123
  n66 -->|Verifies| n202
  n66 -->|In| n47
  n66 -->|Depends on| n123
  n66 -->|Depends on| n37
  n66 -->|Depends on| n51
  n66 -->|Depends on| n46
  n66 -->|Depends on| n36
  n66 -->|Depends on| n34
  n66 -->|Depends on| n167
  n66 -->|Depends on| n22
  n66 -->|Depends on| n24
  n66 -->|Depends on| n172
  n66 -->|Depends on| n264
  n66 -->|Depends on| n67
  n66 -->|Depends on| n275
  n68 -->|Verifies| n123
  n68 -->|In| n47
  n68 -->|Depends on| n123
  n68 -->|Depends on| n37
  n68 -->|Depends on| n51
  n68 -->|Depends on| n46
  n68 -->|Depends on| n36
  n68 -->|Depends on| n34
  n68 -->|Depends on| n167
  n68 -->|Depends on| n22
  n68 -->|Depends on| n24
  n68 -->|Depends on| n172
  n68 -->|Depends on| n264
  n68 -->|Depends on| n67
  n68 -->|Depends on| n232
  n68 -->|Depends on| n265
  n68 -->|Depends on| n275
  n70 -->|Verifies| n148
  n70 -->|Verifies| n133
  n70 -->|In| n47
  n70 -->|Depends on| n148
  n70 -->|Depends on| n198
  n70 -->|Depends on| n19
  n70 -->|Depends on| n37
  n70 -->|Depends on| n51
  n70 -->|Depends on| n36
  n70 -->|Depends on| n34
  n70 -->|Depends on| n167
  n70 -->|Depends on| n801
  n70 -->|Depends on| n113
  n70 -->|Depends on| n71
  n70 -->|Depends on| n168
  n70 -->|Depends on| n172
  n70 -->|Depends on| n275
  n73 -->|Verifies| n816
  n73 -->|Verifies| n808
  n73 -->|Verifies| n374
  n73 -->|In| n47
  n73 -->|Depends on| n816
  n73 -->|Depends on| n808
  n73 -->|Depends on| n74
  n73 -->|Depends on| n268
  n73 -->|Depends on| n275
  n76 -->|Verifies| n335
  n76 -->|Verifies| n334
  n76 -->|In| n47
  n76 -->|Depends on| n21
  n76 -->|Depends on| n46
  n76 -->|Depends on| n172
  n76 -->|Depends on| n120
  n76 -->|Depends on| n274
  n76 -->|Depends on| n165
  n76 -->|Depends on| n275
  n77 -->|Verifies| n126
  n77 -->|Verifies| n127
  n77 -->|Verifies| n196
  n77 -->|Verifies| n830
  n77 -->|Verifies| n828
  n77 -->|Verifies| n236
  n77 -->|Verifies| n362
  n77 -->|In| n47
  n77 -->|Depends on| n126
  n77 -->|Depends on| n51
  n77 -->|Depends on| n46
  n77 -->|Depends on| n172
  n77 -->|Depends on| n167
  n77 -->|Depends on| n72
  n77 -->|Depends on| n162
  n77 -->|Depends on| n265
  n77 -->|Depends on| n275
  n78 -->|Verifies| n153
  n78 -->|In| n47
  n78 -->|Depends on| n153
  n78 -->|Depends on| n37
  n78 -->|Depends on| n51
  n78 -->|Depends on| n172
  n78 -->|Depends on| n72
  n78 -->|Depends on| n110
  n78 -->|Depends on| n275
  n79 -->|Verifies| n147
  n79 -->|In| n47
  n79 -->|Depends on| n147
  n79 -->|Depends on| n51
  n79 -->|Depends on| n46
  n79 -->|Depends on| n36
  n79 -->|Depends on| n34
  n79 -->|Depends on| n167
  n79 -->|Depends on| n172
  n79 -->|Depends on| n265
  n79 -->|Depends on| n275
  n80 -->|Verifies| n131
  n80 -->|Verifies| n219
  n80 -->|Verifies| n358
  n80 -->|Verifies| n179
  n80 -->|Verifies| n180
  n80 -->|Verifies| n184
  n80 -->|Verifies| n191
  n80 -->|Verifies| n186
  n80 -->|Verifies| n188
  n80 -->|Verifies| n189
  n80 -->|Verifies| n190
  n80 -->|Verifies| n187
  n80 -->|Verifies| n185
  n80 -->|In| n47
  n80 -->|Depends on| n131
  n80 -->|Depends on| n37
  n80 -->|Depends on| n46
  n80 -->|Depends on| n181
  n80 -->|Depends on| n172
  n80 -->|Depends on| n265
  n80 -->|Depends on| n275
  n81 -->|Verifies| n143
  n81 -->|Verifies| n216
  n81 -->|Verifies| n200
  n81 -->|Verifies| n227
  n81 -->|In| n47
  n81 -->|Depends on| n143
  n81 -->|Depends on| n172
  n81 -->|Depends on| n167
  n81 -->|Depends on| n275
  n82 -->|Verifies| n132
  n82 -->|Verifies| n796
  n82 -->|In| n47
  n82 -->|Depends on| n132
  n82 -->|Depends on| n796
  n82 -->|Depends on| n24
  n82 -->|Depends on| n36
  n82 -->|Depends on| n34
  n82 -->|Depends on| n167
  n82 -->|Depends on| n19
  n82 -->|Depends on| n65
  n82 -->|Depends on| n105
  n82 -->|Depends on| n275
  n83 -->|Verifies| n148
  n83 -->|Verifies| n133
  n83 -->|Verifies| n121
  n83 -->|In| n47
  n83 -->|Depends on| n148
  n83 -->|Depends on| n51
  n83 -->|Depends on| n36
  n83 -->|Depends on| n34
  n83 -->|Depends on| n167
  n83 -->|Depends on| n801
  n83 -->|Depends on| n105
  n83 -->|Depends on| n172
  n83 -->|Depends on| n275
  n84 -->|Verifies| n135
  n84 -->|In| n47
  n84 -->|Depends on| n135
  n84 -->|Depends on| n109
  n84 -->|Depends on| n275
  n85 -->|Verifies| n136
  n85 -->|In| n47
  n85 -->|Depends on| n136
  n85 -->|Depends on| n51
  n85 -->|Depends on| n172
  n85 -->|Depends on| n275
  n86 -->|Verifies| n198
  n86 -->|Verifies| n218
  n86 -->|In| n47
  n86 -->|Depends on| n198
  n86 -->|Depends on| n37
  n86 -->|Depends on| n36
  n86 -->|Depends on| n19
  n86 -->|Depends on| n113
  n86 -->|Depends on| n105
  n86 -->|Depends on| n796
  n86 -->|Depends on| n24
  n86 -->|Depends on| n275
  n87 -->|Verifies| n156
  n87 -->|In| n47
  n87 -->|Depends on| n156
  n87 -->|Depends on| n198
  n87 -->|Depends on| n226
  n87 -->|Depends on| n36
  n87 -->|Depends on| n46
  n87 -->|Depends on| n172
  n87 -->|Depends on| n265
  n87 -->|Depends on| n275
  n88 -->|Verifies| n129
  n88 -->|Verifies| n145
  n88 -->|Verifies| n137
  n88 -->|In| n47
  n88 -->|Depends on| n129
  n88 -->|Depends on| n137
  n88 -->|Depends on| n37
  n88 -->|Depends on| n46
  n88 -->|Depends on| n172
  n88 -->|Depends on| n105
  n88 -->|Depends on| n275
  n89 -->|Verifies| n151
  n89 -->|Verifies| n234
  n89 -->|Verifies| n328
  n89 -->|In| n47
  n89 -->|Depends on| n151
  n89 -->|Depends on| n37
  n89 -->|Depends on| n51
  n89 -->|Depends on| n46
  n89 -->|Depends on| n36
  n89 -->|Depends on| n34
  n89 -->|Depends on| n167
  n89 -->|Depends on| n113
  n89 -->|Depends on| n105
  n89 -->|Depends on| n172
  n89 -->|Depends on| n275
  n89 -->|Depends on| n801
  n91 -->|Verifies| n158
  n91 -->|Verifies| n350
  n91 -->|Verifies| n327
  n91 -->|Verifies| n343
  n91 -->|In| n47
  n91 -->|Depends on| n158
  n91 -->|Depends on| n37
  n91 -->|Depends on| n51
  n91 -->|Depends on| n22
  n91 -->|Depends on| n36
  n91 -->|Depends on| n34
  n91 -->|Depends on| n167
  n91 -->|Depends on| n113
  n91 -->|Depends on| n105
  n91 -->|Depends on| n172
  n91 -->|Depends on| n275
  n91 -->|Depends on| n166
  n91 -->|Depends on| n24
  n92 -->|Verifies| n141
  n92 -->|Verifies| n143
  n92 -->|Verifies| n205
  n92 -->|Verifies| n221
  n92 -->|Verifies| n789
  n92 -->|Verifies| n144
  n92 -->|Verifies| n198
  n92 -->|In| n47
  n92 -->|Depends on| n141
  n92 -->|Depends on| n143
  n92 -->|Depends on| n144
  n92 -->|Depends on| n16
  n92 -->|Depends on| n46
  n92 -->|Depends on| n37
  n92 -->|Depends on| n24
  n92 -->|Depends on| n22
  n92 -->|Depends on| n34
  n92 -->|Depends on| n167
  n92 -->|Depends on| n790
  n92 -->|Depends on| n172
  n92 -->|Depends on| n93
  n92 -->|Depends on| n275
  n94 -->|Verifies| n128
  n94 -->|Verifies| n344
  n94 -->|In| n47
  n94 -->|Depends on| n128
  n94 -->|Depends on| n37
  n94 -->|Depends on| n51
  n94 -->|Depends on| n46
  n94 -->|Depends on| n113
  n94 -->|Depends on| n172
  n94 -->|Depends on| n275
  n94 -->|Depends on| n293
  n95 -->|Verifies| n139
  n95 -->|Verifies| n214
  n95 -->|Verifies| n343
  n95 -->|Verifies| n744
  n95 -->|In| n47
  n95 -->|Depends on| n139
  n95 -->|Depends on| n214
  n95 -->|Depends on| n23
  n95 -->|Depends on| n22
  n95 -->|Depends on| n34
  n95 -->|Depends on| n36
  n95 -->|Depends on| n46
  n95 -->|Depends on| n163
  n95 -->|Depends on| n265
  n95 -->|Depends on| n275
  n96 -->|Verifies| n157
  n96 -->|Verifies| n350
  n96 -->|Verifies| n327
  n96 -->|In| n47
  n96 -->|Depends on| n157
  n96 -->|Depends on| n37
  n96 -->|Depends on| n51
  n96 -->|Depends on| n36
  n96 -->|Depends on| n34
  n96 -->|Depends on| n167
  n96 -->|Depends on| n113
  n96 -->|Depends on| n172
  n96 -->|Depends on| n275
  n97 -->|Verifies| n146
  n97 -->|In| n47
  n97 -->|Depends on| n146
  n97 -->|Depends on| n143
  n97 -->|Depends on| n172
  n97 -->|Depends on| n275
  n98 -->|Verifies| n130
  n98 -->|Verifies| n178
  n98 -->|In| n47
  n98 -->|Depends on| n130
  n98 -->|Depends on| n37
  n98 -->|Depends on| n51
  n98 -->|Depends on| n113
  n98 -->|Depends on| n105
  n98 -->|Depends on| n172
  n98 -->|Depends on| n275
  n99 -->|Verifies| n198
  n99 -->|In| n47
  n99 -->|Depends on| n198
  n99 -->|Depends on| n37
  n99 -->|Depends on| n36
  n99 -->|Depends on| n19
  n99 -->|Depends on| n113
  n99 -->|Depends on| n75
  n99 -->|Depends on| n275
  n100 -->|Verifies| n147
  n100 -->|Verifies| n212
  n100 -->|Verifies| n198
  n100 -->|In| n47
  n100 -->|Depends on| n147
  n100 -->|Depends on| n37
  n100 -->|Depends on| n51
  n100 -->|Depends on| n36
  n100 -->|Depends on| n34
  n100 -->|Depends on| n167
  n100 -->|Depends on| n172
  n100 -->|Depends on| n113
  n100 -->|Depends on| n75
  n100 -->|Depends on| n275
  n102 -->|Verifies| n795
  n102 -->|In| n47
  n102 -->|Depends on| n795
  n102 -->|Depends on| n101
  n102 -->|Depends on| n172
  n102 -->|Depends on| n275
  n103 -->|Verifies| n129
  n103 -->|Verifies| n145
  n103 -->|Verifies| n137
  n103 -->|Verifies| n152
  n103 -->|In| n47
  n103 -->|Depends on| n129
  n103 -->|Depends on| n137
  n103 -->|Depends on| n145
  n103 -->|Depends on| n143
  n103 -->|Depends on| n37
  n103 -->|Depends on| n46
  n103 -->|Depends on| n172
  n103 -->|Depends on| n105
  n103 -->|Depends on| n265
  n103 -->|Depends on| n275
  n104 -->|Verifies| n138
  n104 -->|Verifies| n122
  n104 -->|Verifies| n155
  n104 -->|In| n47
  n104 -->|Depends on| n138
  n104 -->|Depends on| n37
  n104 -->|Depends on| n51
  n104 -->|Depends on| n36
  n104 -->|Depends on| n34
  n104 -->|Depends on| n170
  n104 -->|Depends on| n105
  n104 -->|Depends on| n172
  n104 -->|Depends on| n275
  n104 -->|Depends on| n175
  n104 -->|Depends on| n167
  n106 -->|Verifies| n138
  n106 -->|Verifies| n149
  n106 -->|Verifies| n155
  n106 -->|In| n47
  n106 -->|Depends on| n138
  n106 -->|Depends on| n37
  n106 -->|Depends on| n51
  n106 -->|Depends on| n36
  n106 -->|Depends on| n34
  n106 -->|Depends on| n167
  n106 -->|Depends on| n113
  n106 -->|Depends on| n105
  n106 -->|Depends on| n170
  n106 -->|Depends on| n232
  n106 -->|Depends on| n172
  n106 -->|Depends on| n275
  n106 -->|Depends on| n166
  n106 -->|Depends on| n175
  n107 -->|Verifies| n147
  n107 -->|Verifies| n212
  n107 -->|In| n47
  n107 -->|Depends on| n147
  n107 -->|Depends on| n24
  n107 -->|Depends on| n22
  n107 -->|Depends on| n46
  n107 -->|Depends on| n36
  n107 -->|Depends on| n34
  n107 -->|Depends on| n167
  n107 -->|Depends on| n172
  n107 -->|Depends on| n220
  n107 -->|Depends on| n69
  n107 -->|Depends on| n273
  n107 -->|Depends on| n275
  n108 -->|Verifies| n150
  n108 -->|Verifies| n328
  n108 -->|In| n47
  n108 -->|Depends on| n150
  n108 -->|Depends on| n37
  n108 -->|Depends on| n51
  n108 -->|Depends on| n172
  n108 -->|Depends on| n275
  n108 -->|Depends on| n166
  n108 -->|Depends on| n105
  n111 -->|Amends| n113
  n112 -->|Amends| n105
  n114 -->|Verifies| n154
  n114 -->|Verifies| n148
  n114 -->|Verifies| n133
  n114 -->|Verifies| n796
  n114 -->|Verifies| n134
  n114 -->|Verifies| n222
  n114 -->|Verifies| n798
  n114 -->|Verifies| n336
  n114 -->|Verifies| n202
  n114 -->|In| n47
  n114 -->|Depends on| n154
  n114 -->|Depends on| n148
  n114 -->|Depends on| n37
  n114 -->|Depends on| n51
  n114 -->|Depends on| n46
  n114 -->|Depends on| n36
  n114 -->|Depends on| n34
  n114 -->|Depends on| n23
  n114 -->|Depends on| n24
  n114 -->|Depends on| n198
  n114 -->|Depends on| n19
  n114 -->|Depends on| n266
  n114 -->|Depends on| n167
  n114 -->|Depends on| n801
  n114 -->|Depends on| n113
  n114 -->|Depends on| n105
  n114 -->|Depends on| n172
  n114 -->|Depends on| n275
  n115 -->|Verifies| n154
  n115 -->|Verifies| n222
  n115 -->|In| n47
  n115 -->|Depends on| n154
  n115 -->|Depends on| n37
  n115 -->|Depends on| n46
  n115 -->|Depends on| n36
  n115 -->|Depends on| n34
  n115 -->|Depends on| n23
  n115 -->|Depends on| n24
  n115 -->|Depends on| n198
  n115 -->|Depends on| n19
  n115 -->|Depends on| n222
  n115 -->|Depends on| n265
  n115 -->|Depends on| n167
  n115 -->|Depends on| n801
  n115 -->|Depends on| n113
  n115 -->|Depends on| n105
  n115 -->|Depends on| n172
  n115 -->|Depends on| n275
  n116 -->|Verifies| n143
  n116 -->|Verifies| n197
  n116 -->|In| n47
  n116 -->|Depends on| n143
  n116 -->|Depends on| n37
  n116 -->|Depends on| n113
  n116 -->|Depends on| n90
  n116 -->|Depends on| n172
  n116 -->|Depends on| n275
  n117 -->|Verifies| n824
  n117 -->|In| n47
  n117 -->|Depends on| n816
  n117 -->|Depends on| n823
  n117 -->|Depends on| n824
  n117 -->|Depends on| n118
  n117 -->|Depends on| n275
  n119 -->|Verifies| n124
  n119 -->|Verifies| n125
  n119 -->|Verifies| n325
  n119 -->|In| n47
  n119 -->|Depends on| n124
  n119 -->|Depends on| n51
  n119 -->|Depends on| n36
  n119 -->|Depends on| n34
  n119 -->|Depends on| n172
  n119 -->|Depends on| n69
  n119 -->|Depends on| n275
  n121 -->|Serves| n799
  n122 -->|Serves| n421
  n122 -->|Depends on| n228
  n122 -->|Depends on| n265
  n123 -->|Serves| n421
  n123 -->|Part of| n48
  n123 -->|Depends on| n143
  n123 -->|Depends on| n202
  n123 -->|Depends on| n172
  n123 -->|Depends on| n167
  n123 -->|Depends on| n231
  n123 -->|Depends on| n229
  n123 -->|Depends on| n322
  n123 -->|Depends on| n364
  n123 -->|Depends on| n173
  n123 -->|Depends on| n38
  n123 -->|Depends on| n23
  n123 -->|Depends on| n22
  n123 -->|Depends on| n24
  n123 -->|Depends on| n34
  n123 -->|Depends on| n25
  n123 -->|Depends on| n203
  n123 -->|Depends on| n45
  n123 -->|Depends on| n265
  n123 -->|Depends on| n264
  n123 -->|Depends on| n232
  n123 -->|Depends on| n233
  n123 -->|Depends on| n235
  n123 -->|Depends on| n234
  n123 -->|Depends on| n19
  n123 -->|Depends on| n218
  n123 -->|Depends on| n166
  n123 -->|Depends on| n236
  n123 -->|Depends on| n170
  n124 -->|Serves| n428
  n124 -->|Part of| n48
  n124 -->|Depends on| n143
  n124 -->|Depends on| n125
  n124 -->|Depends on| n16
  n124 -->|Depends on| n45
  n124 -->|Depends on| n265
  n125 -->|Serves| n428
  n125 -->|Depends on| n143
  n125 -->|Depends on| n213
  n125 -->|Depends on| n35
  n125 -->|Depends on| n220
  n125 -->|Depends on| n218
  n125 -->|Depends on| n167
  n125 -->|Depends on| n34
  n125 -->|Depends on| n265
  n125 -->|Depends on| n159
  n126 -->|Serves| n421
  n126 -->|Part of| n48
  n126 -->|Depends on| n143
  n126 -->|Depends on| n127
  n126 -->|Depends on| n24
  n126 -->|Depends on| n34
  n126 -->|Depends on| n45
  n126 -->|Depends on| n265
  n127 -->|Serves| n421
  n127 -->|Depends on| n143
  n127 -->|Depends on| n196
  n127 -->|Depends on| n265
  n128 -->|Serves| n428
  n128 -->|Part of| n48
  n128 -->|Depends on| n143
  n128 -->|Depends on| n33
  n128 -->|Depends on| n293
  n128 -->|Depends on| n167
  n128 -->|Depends on| n22
  n128 -->|Depends on| n24
  n128 -->|Depends on| n34
  n128 -->|Depends on| n301
  n128 -->|Depends on| n45
  n128 -->|Depends on| n265
  n129 -->|Serves| n421
  n129 -->|Part of| n48
  n129 -->|Depends on| n172
  n129 -->|Depends on| n143
  n129 -->|Depends on| n152
  n129 -->|Depends on| n198
  n129 -->|Depends on| n226
  n129 -->|Depends on| n127
  n129 -->|Depends on| n145
  n129 -->|Depends on| n24
  n129 -->|Depends on| n34
  n129 -->|Depends on| n36
  n129 -->|Depends on| n45
  n129 -->|Depends on| n265
  n129 -->|Depends on| n16
  n129 -->|Depends on| n146
  n129 -->|Depends on| n144
  n130 -->|Serves| n421
  n130 -->|Part of| n48
  n130 -->|Depends on| n143
  n130 -->|Depends on| n196
  n130 -->|Depends on| n127
  n130 -->|Depends on| n18
  n130 -->|Depends on| n178
  n130 -->|Depends on| n304
  n130 -->|Depends on| n177
  n130 -->|Depends on| n22
  n130 -->|Depends on| n24
  n130 -->|Depends on| n34
  n130 -->|Depends on| n45
  n130 -->|Depends on| n265
  n131 -->|Serves| n421
  n131 -->|Part of| n48
  n131 -->|Depends on| n143
  n131 -->|Depends on| n182
  n131 -->|Depends on| n45
  n131 -->|Depends on| n265
  n131 -->|Depends on| n122
  n132 -->|Serves| n799
  n132 -->|Depends on| n796
  n132 -->|Depends on| n22
  n132 -->|Depends on| n34
  n132 -->|Depends on| n265
  n133 -->|Serves| n799
  n133 -->|Depends on| n172
  n133 -->|Depends on| n168
  n133 -->|Depends on| n796
  n133 -->|Depends on| n121
  n133 -->|Depends on| n265
  n134 -->|Serves| n421
  n134 -->|Depends on| n122
  n134 -->|Depends on| n265
  n135 -->|Serves| n421
  n135 -->|Depends on| n50
  n136 -->|Serves| n421
  n136 -->|Part of| n48
  n136 -->|Depends on| n143
  n136 -->|Depends on| n135
  n136 -->|Depends on| n22
  n136 -->|Depends on| n24
  n136 -->|Depends on| n34
  n136 -->|Depends on| n45
  n136 -->|Depends on| n172
  n136 -->|Depends on| n265
  n137 -->|Serves| n421
  n137 -->|Part of| n48
  n137 -->|Depends on| n143
  n137 -->|Depends on| n145
  n137 -->|Depends on| n226
  n137 -->|Depends on| n45
  n137 -->|Depends on| n265
  n138 -->|Serves| n428
  n138 -->|Part of| n48
  n138 -->|Depends on| n143
  n138 -->|Depends on| n167
  n138 -->|Depends on| n218
  n138 -->|Depends on| n35
  n138 -->|Depends on| n170
  n138 -->|Depends on| n232
  n138 -->|Depends on| n22
  n138 -->|Depends on| n24
  n138 -->|Depends on| n34
  n138 -->|Depends on| n45
  n138 -->|Depends on| n265
  n138 -->|Depends on| n36
  n138 -->|Depends on| n172
  n138 -->|Depends on| n149
  n138 -->|Depends on| n166
  n138 -->|Depends on| n122
  n138 -->|Depends on| n145
  n138 -->|Depends on| n155
  n138 -->|Depends on| n202
  n139 -->|Serves| n428
  n139 -->|Part of| n48
  n139 -->|Depends on| n143
  n139 -->|Depends on| n214
  n139 -->|Depends on| n32
  n139 -->|Depends on| n22
  n139 -->|Depends on| n34
  n139 -->|Depends on| n45
  n139 -->|Depends on| n265
  n140 -->|Serves| n428
  n140 -->|Applied by| n214
  n140 -->|Applied by| n139
  n141 -->|Serves| n421
  n141 -->|Part of| n48
  n141 -->|Depends on| n143
  n141 -->|Depends on| n20
  n141 -->|Depends on| n45
  n142 -->|Serves| n429
  n142 -->|Applied by| n141
  n142 -->|Applied by| n205
  n142 -->|Applied by| n789
  n142 -->|Applied by| n790
  n143 -->|Serves| n421
  n143 -->|Depends on| n172
  n143 -->|Depends on| n198
  n143 -->|Depends on| n197
  n143 -->|Depends on| n210
  n143 -->|Depends on| n226
  n143 -->|Depends on| n212
  n143 -->|Depends on| n45
  n143 -->|Depends on| n36
  n143 -->|Depends on| n19
  n143 -->|Depends on| n426
  n143 -->|Depends on| n265
  n143 -->|Depends on| n167
  n143 -->|Depends on| n220
  n143 -->|Depends on| n145
  n143 -->|Depends on| n165
  n143 -->|Depends on| n213
  n143 -->|Depends on| n34
  n143 -->|Depends on| n22
  n143 -->|Depends on| n816
  n143 -->|Depends on| n216
  n143 -->|Depends on| n200
  n143 -->|Depends on| n205
  n143 -->|Depends on| n227
  n143 -->|Depends on| n218
  n144 -->|Serves| n421
  n144 -->|Depends on| n125
  n144 -->|Depends on| n133
  n144 -->|Depends on| n132
  n144 -->|Depends on| n796
  n144 -->|Depends on| n789
  n144 -->|Depends on| n134
  n144 -->|Depends on| n34
  n145 -->|Serves| n421
  n145 -->|Depends on| n228
  n145 -->|Depends on| n265
  n146 -->|Serves| n421
  n146 -->|Depends on| n306
  n146 -->|Depends on| n127
  n146 -->|Depends on| n196
  n146 -->|Depends on| n18
  n146 -->|Depends on| n178
  n146 -->|Depends on| n304
  n146 -->|Depends on| n34
  n146 -->|Depends on| n265
  n147 -->|Serves| n428
  n147 -->|Part of| n48
  n147 -->|Depends on| n143
  n147 -->|Depends on| n212
  n147 -->|Depends on| n24
  n147 -->|Depends on| n45
  n147 -->|Depends on| n265
  n148 -->|Serves| n799
  n148 -->|Part of| n48
  n148 -->|Depends on| n143
  n148 -->|Depends on| n133
  n148 -->|Depends on| n796
  n148 -->|Depends on| n134
  n148 -->|Depends on| n24
  n148 -->|Depends on| n34
  n148 -->|Depends on| n45
  n148 -->|Depends on| n265
  n149 -->|Serves| n428
  n150 -->|Serves| n428
  n150 -->|Part of| n48
  n150 -->|Depends on| n143
  n150 -->|Depends on| n167
  n150 -->|Depends on| n218
  n150 -->|Depends on| n166
  n150 -->|Depends on| n22
  n150 -->|Depends on| n23
  n150 -->|Depends on| n34
  n150 -->|Depends on| n45
  n150 -->|Depends on| n265
  n151 -->|Serves| n428
  n151 -->|Part of| n48
  n151 -->|Depends on| n143
  n151 -->|Depends on| n167
  n151 -->|Depends on| n218
  n151 -->|Depends on| n213
  n151 -->|Depends on| n262
  n151 -->|Depends on| n261
  n151 -->|Depends on| n235
  n151 -->|Depends on| n234
  n151 -->|Depends on| n22
  n151 -->|Depends on| n24
  n151 -->|Depends on| n23
  n151 -->|Depends on| n34
  n151 -->|Depends on| n25
  n151 -->|Depends on| n203
  n151 -->|Depends on| n19
  n151 -->|Depends on| n45
  n151 -->|Depends on| n265
  n151 -->|Depends on| n264
  n151 -->|Depends on| n236
  n151 -->|Depends on| n154
  n151 -->|Depends on| n172
  n152 -->|Serves| n421
  n152 -->|Depends on| n143
  n152 -->|Depends on| n226
  n152 -->|Depends on| n45
  n153 -->|Serves| n421
  n153 -->|Part of| n48
  n153 -->|Depends on| n126
  n153 -->|Depends on| n36
  n154 -->|Serves| n799
  n154 -->|Part of| n48
  n154 -->|Depends on| n172
  n154 -->|Depends on| n143
  n154 -->|Depends on| n130
  n154 -->|Depends on| n196
  n154 -->|Depends on| n127
  n154 -->|Depends on| n796
  n154 -->|Depends on| n134
  n154 -->|Depends on| n798
  n154 -->|Depends on| n121
  n154 -->|Depends on| n799
  n154 -->|Depends on| n18
  n154 -->|Depends on| n178
  n154 -->|Depends on| n794
  n154 -->|Depends on| n36
  n154 -->|Depends on| n145
  n154 -->|Depends on| n22
  n154 -->|Depends on| n24
  n154 -->|Depends on| n34
  n154 -->|Depends on| n45
  n154 -->|Depends on| n202
  n154 -->|Depends on| n265
  n154 -->|Depends on| n146
  n154 -->|Depends on| n816
  n154 -->|Depends on| n795
  n154 -->|Depends on| n144
  n154 -->|Depends on| n16
  n155 -->|Serves| n428
  n155 -->|Depends on| n175
  n155 -->|Depends on| n170
  n155 -->|Depends on| n167
  n155 -->|Depends on| n218
  n155 -->|Depends on| n149
  n155 -->|Depends on| n22
  n155 -->|Depends on| n34
  n155 -->|Depends on| n265
  n156 -->|Serves| n421
  n156 -->|Part of| n48
  n156 -->|Depends on| n143
  n156 -->|Depends on| n198
  n156 -->|Depends on| n226
  n156 -->|Depends on| n210
  n156 -->|Depends on| n45
  n156 -->|Depends on| n265
  n157 -->|Serves| n428
  n157 -->|Part of| n48
  n157 -->|Depends on| n143
  n157 -->|Depends on| n22
  n157 -->|Depends on| n24
  n157 -->|Depends on| n34
  n157 -->|Depends on| n301
  n157 -->|Depends on| n36
  n157 -->|Depends on| n172
  n157 -->|Depends on| n45
  n157 -->|Depends on| n265
  n158 -->|Serves| n428
  n158 -->|Part of| n48
  n158 -->|Depends on| n143
  n158 -->|Depends on| n167
  n158 -->|Depends on| n218
  n158 -->|Depends on| n22
  n158 -->|Depends on| n24
  n158 -->|Depends on| n166
  n158 -->|Depends on| n35
  n158 -->|Depends on| n232
  n158 -->|Depends on| n34
  n158 -->|Depends on| n32
  n158 -->|Depends on| n292
  n158 -->|Depends on| n45
  n158 -->|Depends on| n265
  n158 -->|Depends on| n36
  n158 -->|Depends on| n172
  n158 -->|Depends on| n225
  n164 -->|Amends| n165
  n178 -->|Serves| n421
  n178 -->|Depends on| n30
  n178 -->|Depends on| n176
  n179 -->|Serves| n421
  n179 -->|Depends on| n265
  n180 -->|Implements| n182
  n180 -->|Depends on| n19
  n180 -->|Depends on| n179
  n180 -->|Depends on| n265
  n183 -->|Chooses| n180
  n183 -->|Chooses| n184
  n183 -->|Chooses| n191
  n183 -->|Chooses| n186
  n183 -->|Chooses| n188
  n183 -->|Chooses| n189
  n183 -->|Chooses| n190
  n183 -->|Chooses| n187
  n183 -->|Chooses| n185
  n183 -->|In| n29
  n183 -->|In| n47
  n184 -->|Implements| n182
  n184 -->|Depends on| n23
  n184 -->|Depends on| n22
  n184 -->|Depends on| n24
  n184 -->|Depends on| n34
  n184 -->|Depends on| n181
  n184 -->|Depends on| n179
  n184 -->|Depends on| n265
  n185 -->|Implements| n182
  n185 -->|Depends on| n23
  n185 -->|Depends on| n22
  n185 -->|Depends on| n24
  n185 -->|Depends on| n32
  n185 -->|Depends on| n167
  n185 -->|Depends on| n34
  n185 -->|Depends on| n179
  n185 -->|Depends on| n265
  n186 -->|Implements| n182
  n186 -->|Depends on| n23
  n186 -->|Depends on| n24
  n186 -->|Depends on| n38
  n186 -->|Depends on| n34
  n186 -->|Depends on| n181
  n186 -->|Depends on| n179
  n186 -->|Depends on| n265
  n187 -->|Implements| n182
  n187 -->|Depends on| n33
  n187 -->|Depends on| n36
  n187 -->|Depends on| n179
  n187 -->|Depends on| n265
  n188 -->|Implements| n182
  n188 -->|Depends on| n23
  n188 -->|Depends on| n24
  n188 -->|Depends on| n27
  n188 -->|Depends on| n34
  n188 -->|Depends on| n181
  n188 -->|Depends on| n179
  n188 -->|Depends on| n265
  n189 -->|Implements| n182
  n189 -->|Depends on| n179
  n189 -->|Depends on| n265
  n190 -->|Implements| n182
  n190 -->|Depends on| n19
  n190 -->|Depends on| n181
  n190 -->|Depends on| n179
  n190 -->|Depends on| n265
  n191 -->|Implements| n182
  n191 -->|Depends on| n23
  n191 -->|Depends on| n24
  n191 -->|Depends on| n36
  n191 -->|Depends on| n34
  n191 -->|Depends on| n181
  n191 -->|Depends on| n179
  n191 -->|Depends on| n265
  n192 -->|In| n29
  n192 -->|In| n43
  n192 -->|In| n47
  n192 -->|In| n17
  n192 -->|Serves| n428
  n194 -->|Serves| n428
  n194 -->|Applied by| n192
  n194 -->|Applied by| n271
  n195 -->|Serves| n428
  n196 -->|Serves| n421
  n196 -->|Depends on| n172
  n196 -->|Depends on| n167
  n196 -->|Depends on| n34
  n196 -->|Depends on| n228
  n196 -->|Depends on| n35
  n196 -->|Depends on| n236
  n196 -->|Depends on| n266
  n196 -->|Depends on| n166
  n197 -->|Serves| n421
  n197 -->|Depends on| n160
  n197 -->|Depends on| n217
  n197 -->|Depends on| n220
  n197 -->|Depends on| n35
  n197 -->|Depends on| n167
  n197 -->|Depends on| n276
  n197 -->|Depends on| n222
  n197 -->|Depends on| n172
  n197 -->|Depends on| n168
  n198 -->|Serves| n421
  n198 -->|Depends on| n167
  n198 -->|Depends on| n426
  n198 -->|Depends on| n199
  n198 -->|Depends on| n220
  n198 -->|Depends on| n217
  n198 -->|Depends on| n30
  n198 -->|Depends on| n22
  n198 -->|Depends on| n34
  n198 -->|Depends on| n223
  n198 -->|Depends on| n218
  n198 -->|Depends on| n207
  n198 -->|Depends on| n228
  n198 -->|Depends on| n236
  n198 -->|Depends on| n35
  n198 -->|Depends on| n266
  n198 -->|Depends on| n204
  n198 -->|Depends on| n202
  n198 -->|Depends on| n27
  n198 -->|Depends on| n208
  n198 -->|Depends on| n807
  n198 -->|Depends on| n806
  n198 -->|Depends on| n809
  n198 -->|Depends on| n52
  n198 -->|Depends on| n53
  n198 -->|Depends on| n20
  n199 -->|Serves| n421
  n200 -->|Serves| n421
  n200 -->|Depends on| n172
  n200 -->|Depends on| n221
  n200 -->|Depends on| n19
  n200 -->|Depends on| n273
  n202 -->|Serves| n421
  n202 -->|Depends on| n167
  n202 -->|Depends on| n231
  n202 -->|Depends on| n218
  n202 -->|Depends on| n22
  n202 -->|Depends on| n34
  n202 -->|Depends on| n25
  n202 -->|Depends on| n203
  n204 -->|Serves| n421
  n205 -->|Serves| n421
  n205 -->|Depends on| n172
  n205 -->|Depends on| n221
  n205 -->|Depends on| n273
  n206 -->|Serves| n421
  n207 -->|Serves| n421
  n207 -->|Depends on| n35
  n207 -->|Depends on| n266
  n207 -->|Depends on| n217
  n207 -->|Depends on| n220
  n207 -->|Depends on| n193
  n207 -->|Depends on| n206
  n207 -->|Depends on| n430
  n207 -->|Depends on| n167
  n207 -->|Depends on| n301
  n207 -->|Depends on| n195
  n207 -->|Depends on| n204
  n208 -->|Serves| n421
  n208 -->|Depends on| n426
  n208 -->|Depends on| n266
  n210 -->|Serves| n421
  n210 -->|Depends on| n26
  n210 -->|Depends on| n236
  n210 -->|Depends on| n169
  n210 -->|Depends on| n167
  n210 -->|Depends on| n423
  n210 -->|Depends on| n420
  n210 -->|Depends on| n206
  n210 -->|Depends on| n424
  n210 -->|Depends on| n425
  n210 -->|Depends on| n220
  n210 -->|Depends on| n22
  n210 -->|Depends on| n34
  n210 -->|Depends on| n218
  n210 -->|Depends on| n207
  n210 -->|Depends on| n35
  n210 -->|Depends on| n166
  n210 -->|Depends on| n272
  n210 -->|Depends on| n244
  n210 -->|Depends on| n238
  n210 -->|Depends on| n240
  n210 -->|Depends on| n248
  n210 -->|Depends on| n257
  n210 -->|Depends on| n254
  n210 -->|Depends on| n252
  n210 -->|Depends on| n242
  n211 -->|Serves| n256
  n211 -->|Applied by| n210
  n211 -->|Applied by| n226
  n212 -->|Serves| n428
  n212 -->|Depends on| n167
  n212 -->|Depends on| n220
  n212 -->|Depends on| n22
  n212 -->|Depends on| n34
  n212 -->|Depends on| n35
  n212 -->|Depends on| n273
  n213 -->|Serves| n428
  n213 -->|Depends on| n217
  n213 -->|Depends on| n35
  n213 -->|Depends on| n273
  n214 -->|Serves| n421
  n214 -->|Depends on| n218
  n214 -->|Depends on| n22
  n214 -->|Depends on| n34
  n214 -->|Depends on| n167
  n214 -->|Depends on| n39
  n216 -->|Serves| n421
  n216 -->|Depends on| n167
  n216 -->|Depends on| n419
  n216 -->|Depends on| n215
  n216 -->|Depends on| n19
  n216 -->|Depends on| n213
  n216 -->|Depends on| n226
  n216 -->|Depends on| n271
  n217 -->|Serves| n421
  n217 -->|Depends on| n805
  n218 -->|Serves| n421
  n218 -->|Depends on| n167
  n218 -->|Depends on| n22
  n218 -->|Depends on| n34
  n218 -->|Depends on| n232
  n218 -->|Depends on| n35
  n218 -->|Depends on| n166
  n219 -->|Serves| n421
  n219 -->|Implements| n27
  n219 -->|Depends on| n22
  n219 -->|Depends on| n34
  n219 -->|Depends on| n25
  n219 -->|Depends on| n209
  n219 -->|Depends on| n42
  n220 -->|Serves| n421
  n220 -->|Depends on| n259
  n221 -->|Serves| n421
  n221 -->|Depends on| n36
  n222 -->|Serves| n421
  n222 -->|Depends on| n265
  n223 -->|Serves| n421
  n223 -->|Depends on| n220
  n223 -->|Depends on| n225
  n223 -->|Depends on| n50
  n223 -->|Depends on| n49
  n223 -->|Depends on| n26
  n223 -->|Depends on| n40
  n223 -->|Depends on| n25
  n223 -->|Depends on| n34
  n223 -->|Depends on| n217
  n223 -->|Depends on| n161
  n223 -->|Depends on| n266
  n223 -->|Depends on| n169
  n223 -->|Depends on| n35
  n224 -->|Serves| n428
  n224 -->|Applied by| n207
  n224 -->|Applied by| n226
  n226 -->|Serves| n421
  n226 -->|Depends on| n236
  n226 -->|Depends on| n160
  n226 -->|Depends on| n174
  n226 -->|Depends on| n167
  n226 -->|Depends on| n30
  n226 -->|Depends on| n22
  n226 -->|Depends on| n34
  n226 -->|Depends on| n35
  n226 -->|Depends on| n218
  n226 -->|Depends on| n273
  n226 -->|Depends on| n276
  n226 -->|Depends on| n246
  n226 -->|Depends on| n238
  n226 -->|Depends on| n254
  n226 -->|Depends on| n250
  n227 -->|Serves| n421
  n227 -->|Depends on| n22
  n227 -->|Depends on| n34
  n227 -->|Depends on| n167
  n227 -->|Depends on| n218
  n227 -->|Depends on| n201
  n228 -->|Serves| n421
  n228 -->|Depends on| n171
  n228 -->|Depends on| n167
  n228 -->|Depends on| n34
  n228 -->|Depends on| n35
  n228 -->|Depends on| n236
  n228 -->|Depends on| n266
  n228 -->|Depends on| n204
  n229 -->|Refines| n421
  n230 -->|Accepts| n229
  n234 -->|Serves| n421
  n234 -->|Depends on| n235
  n236 -->|Serves| n421
  n236 -->|Depends on| n816
  n236 -->|Depends on| n808
  n236 -->|Depends on| n830
  n236 -->|Depends on| n823
  n236 -->|Depends on| n826
  n236 -->|Depends on| n828
  n236 -->|Depends on| n824
  n236 -->|Depends on| n30
  n236 -->|Depends on| n22
  n236 -->|Depends on| n34
  n236 -->|Depends on| n268
  n237 -->|Serves| n421
  n237 -->|Applied by| n236
  n238 -->|Refines| n256
  n239 -->|Accepts| n238
  n240 -->|Refines| n256
  n241 -->|Accepts| n240
  n242 -->|Refines| n256
  n243 -->|Accepts| n242
  n244 -->|Refines| n256
  n245 -->|Accepts| n244
  n246 -->|Refines| n256
  n247 -->|Accepts| n246
  n248 -->|Refines| n256
  n249 -->|Accepts| n248
  n250 -->|Refines| n256
  n251 -->|Accepts| n250
  n252 -->|Refines| n254
  n252 -->|Depends on| n254
  n253 -->|Accepts| n252
  n254 -->|Refines| n256
  n255 -->|Accepts| n254
  n257 -->|Refines| n256
  n258 -->|Accepts| n257
  n259 -->|Refines| n431
  n260 -->|Accepts| n259
  n262 -->|Refines| n431
  n263 -->|Accepts| n262
  n264 -->|Written in| n271
  n264 -->|Depends on| n271
  n265 -->|Written in| n271
  n265 -->|Depends on| n271
  n266 -->|Written in| n271
  n266 -->|Depends on| n271
  n267 -->|Serves| n428
  n267 -->|Applied by| n266
  n267 -->|Applied by| n276
  n267 -->|Applied by| n265
  n267 -->|Applied by| n275
  n267 -->|Applied by| n264
  n268 -->|Written in| n271
  n269 -->|Written in| n271
  n270 -->|Written in| n271
  n272 -->|Written in| n271
  n273 -->|Written in| n271
  n274 -->|Written in| n271
  n275 -->|Written in| n271
  n275 -->|Depends on| n271
  n276 -->|Written in| n271
  n276 -->|Depends on| n271
  n277 -->|Written in| n271
  n279 -->|Serves| n428
  n281 -->|Serves| n428
  n283 -->|Serves| n428
  n284 -->|Serves| n428
  n287 -->|Serves| n428
  n288 -->|Serves| n428
  n290 -->|Serves| n428
  n291 -->|Serves| n428
  n292 -->|Serves| n428
  n294 -->|Serves| n428
  n295 -->|Serves| n428
  n296 -->|Serves| n428
  n301 -->|Serves| n428
  n305 -->|In| n29
  n305 -->|In| n47
  n305 -->|Serves| n422
  n307 -->|Serves| n421
  n307 -->|Applied by| n305
  n308 -->|Depends on| n167
  n309 -->|Chooses| n325
  n309 -->|In| n29
  n309 -->|In| n47
  n309 -->|Serves| n422
  n310 -->|Implements| n49
  n310 -->|Uses| n300
  n310 -->|Uses| n289
  n310 -->|Depends on| n217
  n310 -->|Depends on| n34
  n311 -->|Implements| n49
  n311 -->|Depends on| n50
  n311 -->|Depends on| n217
  n312 -->|Chooses| n355
  n312 -->|In| n29
  n312 -->|In| n47
  n312 -->|Serves| n422
  n313 -->|Implements| n22
  n314 -->|Implements| n23
  n315 -->|Implements| n24
  n316 -->|Chooses| n327
  n316 -->|Chooses| n328
  n316 -->|In| n29
  n318 -->|Chooses| n367
  n318 -->|In| n29
  n318 -->|In| n47
  n318 -->|Serves| n422
  n319 -->|Implements| n18
  n319 -->|Uses| n282
  n320 -->|Chooses| n319
  n320 -->|In| n29
  n320 -->|In| n47
  n320 -->|Serves| n422
  n321 -->|Implements| n36
  n321 -->|Implements| n38
  n321 -->|Implements| n37
  n321 -->|Depends on| n322
  n321 -->|Depends on| n34
  n321 -->|Depends on| n172
  n321 -->|Depends on| n274
  n323 -->|Chooses| n332
  n323 -->|Chooses| n343
  n323 -->|In| n47
  n323 -->|Serves| n422
  n324 -->|Chooses| n334
  n324 -->|Chooses| n362
  n324 -->|Chooses| n344
  n324 -->|Chooses| n321
  n324 -->|In| n47
  n324 -->|Serves| n422
  n325 -->|Implements| n16
  n325 -->|Depends on| n22
  n325 -->|Depends on| n24
  n327 -->|Depends on| n23
  n327 -->|Depends on| n24
  n327 -->|Depends on| n22
  n327 -->|Depends on| n34
  n328 -->|Depends on| n23
  n328 -->|Depends on| n24
  n328 -->|Depends on| n22
  n328 -->|Depends on| n34
  n328 -->|Depends on| n329
  n328 -->|Depends on| n167
  n330 -->|Chooses| n373
  n330 -->|In| n29
  n330 -->|In| n47
  n331 -->|Serves| n422
  n331 -->|Applied by| n373
  n331 -->|Applied by| n330
  n332 -->|Implements| n22
  n332 -->|Implements| n24
  n332 -->|Implements| n23
  n332 -->|Implements| n51
  n332 -->|Depends on| n34
  n332 -->|Depends on| n333
  n332 -->|Depends on| n274
  n334 -->|Implements| n45
  n334 -->|Implements| n46
  n334 -->|Depends on| n326
  n334 -->|Depends on| n274
  n335 -->|Implements| n21
  n335 -->|Depends on| n45
  n335 -->|Depends on| n172
  n335 -->|Depends on| n165
  n335 -->|Depends on| n274
  n336 -->|Implements| n25
  n337 -->|Chooses| n313
  n337 -->|Chooses| n315
  n337 -->|Chooses| n314
  n337 -->|Chooses| n340
  n337 -->|Chooses| n341
  n337 -->|Chooses| n342
  n337 -->|Chooses| n363
  n337 -->|Chooses| n347
  n337 -->|Chooses| n345
  n337 -->|In| n29
  n337 -->|Serves| n422
  n338 -->|Implements| n34
  n339 -->|Chooses| n338
  n339 -->|Chooses| n336
  n339 -->|Chooses| n335
  n339 -->|Chooses| n356
  n339 -->|In| n29
  n339 -->|In| n47
  n339 -->|Serves| n422
  n340 -->|Implements| n36
  n340 -->|Depends on| n372
  n340 -->|Depends on| n173
  n341 -->|Implements| n38
  n341 -->|Depends on| n372
  n342 -->|Implements| n45
  n342 -->|Depends on| n274
  n343 -->|Implements| n32
  n343 -->|Depends on| n24
  n343 -->|Depends on| n34
  n343 -->|Depends on| n167
  n343 -->|Depends on| n292
  n344 -->|Implements| n33
  n345 -->|Implements| n32
  n345 -->|Depends on| n290
  n346 -->|In| n29
  n347 -->|Implements| n33
  n348 -->|Serves| n422
  n348 -->|Applied by| n316
  n348 -->|Applied by| n349
  n348 -->|Applied by| n350
  n349 -->|Chooses| n327
  n349 -->|Chooses| n328
  n349 -->|In| n47
  n351 -->|Chooses| n350
  n351 -->|In| n29
  n351 -->|In| n47
  n351 -->|Serves| n422
  n352 -->|Serves| n422
  n352 -->|Applied by| n316
  n352 -->|Applied by| n346
  n352 -->|Applied by| n366
  n353 -->|Chooses| n354
  n353 -->|In| n29
  n353 -->|In| n47
  n353 -->|Serves| n422
  n354 -->|Implements| n40
  n354 -->|Depends on| n167
  n354 -->|Depends on| n317
  n354 -->|Depends on| n308
  n354 -->|Depends on| n209
  n355 -->|Implements| n50
  n355 -->|Uses| n299
  n355 -->|Uses| n289
  n356 -->|Implements| n26
  n357 -->|Chooses| n219
  n357 -->|In| n29
  n357 -->|In| n47
  n357 -->|Serves| n422
  n358 -->|Implements| n42
  n359 -->|Chooses| n358
  n359 -->|In| n47
  n359 -->|Serves| n422
  n360 -->|Chooses| n361
  n360 -->|In| n29
  n360 -->|Serves| n422
  n361 -->|Implements| n42
  n361 -->|Depends on| n167
  n361 -->|Depends on| n317
  n361 -->|Depends on| n202
  n361 -->|Depends on| n209
  n362 -->|Implements| n19
  n362 -->|Depends on| n364
  n362 -->|Depends on| n365
  n363 -->|Implements| n19
  n363 -->|Depends on| n173
  n366 -->|In| n29
  n367 -->|Implements| n35
  n367 -->|Depends on| n317
  n368 -->|Chooses| n374
  n368 -->|In| n29
  n368 -->|In| n47
  n368 -->|Serves| n422
  n369 -->|Implements| n30
  n369 -->|Uses| n297
  n369 -->|Depends on| n35
  n369 -->|Depends on| n166
  n370 -->|Chooses| n369
  n370 -->|In| n29
  n370 -->|In| n47
  n370 -->|Serves| n422
  n371 -->|Chooses| n310
  n371 -->|In| n29
  n371 -->|In| n47
  n371 -->|Serves| n422
  n373 -->|Implements| n20
  n373 -->|Depends on| n802
  n373 -->|Depends on| n803
  n374 -->|Implements| n44
  n374 -->|Uses| n302
  n374 -->|Uses| n298
  n374 -->|Uses| n286
  n374 -->|Uses| n280
  n374 -->|Uses| n278
  n374 -->|Uses| n303
  n374 -->|Depends on| n274
  n375 -->|Serves| n421
  n375 -->|Applied by| n198
  n375 -->|Applied by| n138
  n376 -->|Serves| n428
  n376 -->|Applied by| n309
  n377 -->|Serves| n428
  n377 -->|Applied by| n133
  n377 -->|Applied by| n148
  n378 -->|Serves| n428
  n378 -->|Applied by| n198
  n378 -->|Applied by| n210
  n379 -->|Serves| n431
  n379 -->|Applied by| n675
  n379 -->|Applied by| n711
  n379 -->|Applied by| n676
  n380 -->|Serves| n428
  n380 -->|Applied by| n204
  n380 -->|Applied by| n207
  n381 -->|Serves| n421
  n381 -->|Applied by| n130
  n381 -->|Applied by| n177
  n382 -->|Serves| n421
  n382 -->|Applied by| n48
  n382 -->|Applied by| n41
  n382 -->|Applied by| n31
  n382 -->|Applied by| n28
  n383 -->|Serves| n431
  n383 -->|Applied by| n676
  n383 -->|Applied by| n815
  n384 -->|Serves| n429
  n385 -->|Serves| n428
  n385 -->|Applied by| n198
  n385 -->|Applied by| n816
  n386 -->|Serves| n421
  n386 -->|Applied by| n793
  n386 -->|Applied by| n797
  n386 -->|Applied by| n787
  n386 -->|Applied by| n788
  n386 -->|Applied by| n791
  n386 -->|Applied by| n792
  n387 -->|Serves| n421
  n387 -->|Applied by| n123
  n387 -->|Applied by| n229
  n387 -->|Applied by| n643
  n387 -->|Applied by| n640
  n388 -->|Serves| n421
  n388 -->|Applied by| n223
  n388 -->|Applied by| n50
  n388 -->|Applied by| n161
  n389 -->|Serves| n421
  n389 -->|Applied by| n198
  n389 -->|Applied by| n197
  n390 -->|Serves| n428
  n390 -->|Applied by| n212
  n390 -->|Applied by| n147
  n391 -->|Serves| n428
  n391 -->|Applied by| n198
  n391 -->|Applied by| n197
  n391 -->|Applied by| n216
  n391 -->|Applied by| n223
  n391 -->|Applied by| n210
  n392 -->|Serves| n431
  n392 -->|Applied by| n218
  n392 -->|Applied by| n198
  n392 -->|Applied by| n197
  n392 -->|Applied by| n220
  n392 -->|Applied by| n259
  n392 -->|Applied by| n123
  n393 -->|Serves| n431
  n393 -->|Applied by| n218
  n393 -->|Applied by| n210
  n393 -->|Applied by| n158
  n393 -->|Applied by| n151
  n393 -->|Applied by| n262
  n393 -->|Applied by| n261
  n394 -->|Serves| n421
  n394 -->|Applied by| n183
  n394 -->|Applied by| n786
  n395 -->|Serves| n428
  n395 -->|Applied by| n198
  n396 -->|Serves| n428
  n396 -->|Applied by| n808
  n396 -->|Applied by| n236
  n396 -->|Applied by| n198
  n396 -->|Applied by| n28
  n396 -->|Applied by| n31
  n397 -->|Serves| n421
  n397 -->|Applied by| n210
  n397 -->|Applied by| n198
  n397 -->|Applied by| n218
  n398 -->|Serves| n428
  n398 -->|Applied by| n198
  n398 -->|Applied by| n816
  n399 -->|Serves| n428
  n399 -->|Applied by| n213
  n399 -->|Applied by| n196
  n400 -->|Serves| n421
  n400 -->|Applied by| n197
  n400 -->|Applied by| n207
  n400 -->|Applied by| n226
  n400 -->|Applied by| n41
  n401 -->|Serves| n431
  n401 -->|Applied by| n218
  n401 -->|Applied by| n158
  n401 -->|Applied by| n350
  n401 -->|Applied by| n351
  n401 -->|Applied by| n123
  n401 -->|Applied by| n210
  n401 -->|Applied by| n138
  n402 -->|Serves| n421
  n402 -->|Applied by| n323
  n402 -->|Applied by| n763
  n402 -->|Applied by| n728
  n402 -->|Applied by| n657
  n403 -->|Serves| n421
  n403 -->|Applied by| n35
  n403 -->|Applied by| n169
  n403 -->|Applied by| n162
  n403 -->|Applied by| n210
  n404 -->|Serves| n428
  n404 -->|Applied by| n198
  n404 -->|Applied by| n212
  n404 -->|Applied by| n147
  n405 -->|Serves| n421
  n405 -->|Applied by| n353
  n406 -->|Serves| n428
  n406 -->|Applied by| n198
  n407 -->|Serves| n421
  n407 -->|Applied by| n207
  n407 -->|Applied by| n198
  n408 -->|Serves| n421
  n408 -->|Applied by| n357
  n408 -->|Applied by| n360
  n408 -->|Applied by| n359
  n409 -->|Serves| n421
  n409 -->|Applied by| n228
  n409 -->|Applied by| n207
  n409 -->|Applied by| n198
  n410 -->|Serves| n431
  n410 -->|Applied by| n764
  n410 -->|Applied by| n760
  n410 -->|Applied by| n671
  n410 -->|Applied by| n670
  n411 -->|Serves| n421
  n411 -->|Applied by| n154
  n411 -->|Applied by| n148
  n411 -->|Applied by| n796
  n411 -->|Applied by| n801
  n411 -->|Applied by| n799
  n411 -->|Applied by| n707
  n411 -->|Applied by| n673
  n412 -->|Serves| n422
  n412 -->|Applied by| n339
  n412 -->|Applied by| n337
  n412 -->|Applied by| n324
  n412 -->|Applied by| n320
  n412 -->|Applied by| n368
  n412 -->|Applied by| n370
  n412 -->|Applied by| n312
  n412 -->|Applied by| n318
  n412 -->|Applied by| n617
  n412 -->|Applied by| n618
  n412 -->|Applied by| n624
  n412 -->|Applied by| n623
  n412 -->|Applied by| n621
  n412 -->|Applied by| n620
  n413 -->|Serves| n421
  n413 -->|Applied by| n123
  n413 -->|Applied by| n229
  n413 -->|Applied by| n633
  n413 -->|Applied by| n643
  n413 -->|Applied by| n650
  n414 -->|Serves| n422
  n414 -->|Applied by| n49
  n414 -->|Applied by| n311
  n414 -->|Applied by| n310
  n414 -->|Applied by| n371
  n414 -->|Applied by| n300
  n415 -->|Serves| n421
  n415 -->|Applied by| n198
  n415 -->|Applied by| n228
  n416 -->|Serves| n421
  n416 -->|Applied by| n210
  n416 -->|Applied by| n650
  n417 -->|Serves| n421
  n417 -->|Applied by| n210
  n417 -->|Applied by| n226
  n417 -->|Applied by| n218
  n418 -->|Serves| n428
  n418 -->|Applied by| n816
  n418 -->|Applied by| n808
  n418 -->|Applied by| n266
  n418 -->|Applied by| n268
  n418 -->|Applied by| n272
  n418 -->|Applied by| n276
  n418 -->|Applied by| n273
  n418 -->|Applied by| n265
  n418 -->|Applied by| n264
  n418 -->|Applied by| n274
  n418 -->|Applied by| n275
  n426 -->|Refines| n421
  n427 -->|Accepts| n426
  n432 -->|Releases| n48
  n433 -->|Releases| n48
  n433 -->|Assembled by| n605
  n434 -->|Releases| n48
  n434 -->|Assembled by| n615
  n435 -->|Releases| n48
  n435 -->|Assembled by| n434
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
  n444 -->|Assembled by| n433
  n445 -->|Releases| n48
  n445 -->|Assembled by| n443
  n446 -->|Releases| n48
  n446 -->|Assembled by| n445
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
  n455 -->|Assembled by| n444
  n456 -->|Releases| n48
  n456 -->|Assembled by| n454
  n457 -->|Releases| n48
  n457 -->|Assembled by| n456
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
  n466 -->|Assembled by| n455
  n467 -->|Releases| n48
  n467 -->|Assembled by| n465
  n468 -->|Releases| n48
  n468 -->|Assembled by| n467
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
  n477 -->|Assembled by| n466
  n478 -->|Releases| n48
  n478 -->|Assembled by| n476
  n479 -->|Releases| n48
  n479 -->|Assembled by| n478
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
  n488 -->|Assembled by| n477
  n489 -->|Releases| n48
  n489 -->|Assembled by| n487
  n490 -->|Releases| n48
  n490 -->|Assembled by| n489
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
  n499 -->|Assembled by| n488
  n500 -->|Releases| n48
  n500 -->|Assembled by| n498
  n501 -->|Releases| n48
  n501 -->|Assembled by| n500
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
  n510 -->|Assembled by| n499
  n511 -->|Releases| n48
  n511 -->|Assembled by| n509
  n512 -->|Releases| n48
  n512 -->|Assembled by| n511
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
  n521 -->|Assembled by| n510
  n522 -->|Releases| n48
  n522 -->|Assembled by| n520
  n523 -->|Releases| n48
  n523 -->|Assembled by| n522
  n524 -->|Releases| n48
  n524 -->|Assembled by| n523
  n525 -->|Releases| n48
  n525 -->|Assembled by| n524
  n526 -->|Releases| n48
  n526 -->|Assembled by| n525
  n527 -->|Releases| n48
  n527 -->|Assembled by| n521
  n528 -->|Releases| n48
  n528 -->|Assembled by| n432
  n529 -->|Releases| n48
  n529 -->|Assembled by| n527
  n530 -->|Releases| n48
  n530 -->|Assembled by| n529
  n531 -->|Releases| n48
  n531 -->|Assembled by| n530
  n532 -->|Releases| n48
  n532 -->|Assembled by| n531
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
  n539 -->|Assembled by| n528
  n540 -->|Releases| n48
  n540 -->|Assembled by| n538
  n541 -->|Releases| n48
  n541 -->|Assembled by| n540
  n542 -->|Releases| n48
  n542 -->|Assembled by| n541
  n543 -->|Releases| n48
  n543 -->|Assembled by| n542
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
  n550 -->|Assembled by| n539
  n551 -->|Releases| n48
  n551 -->|Assembled by| n549
  n552 -->|Releases| n48
  n552 -->|Assembled by| n551
  n553 -->|Releases| n48
  n553 -->|Assembled by| n552
  n554 -->|Releases| n48
  n554 -->|Assembled by| n553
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
  n561 -->|Assembled by| n550
  n562 -->|Releases| n48
  n562 -->|Assembled by| n560
  n563 -->|Releases| n48
  n563 -->|Assembled by| n562
  n564 -->|Releases| n48
  n564 -->|Assembled by| n563
  n565 -->|Releases| n48
  n565 -->|Assembled by| n564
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
  n572 -->|Assembled by| n561
  n573 -->|Releases| n48
  n573 -->|Assembled by| n571
  n574 -->|Releases| n48
  n574 -->|Assembled by| n573
  n575 -->|Releases| n48
  n575 -->|Assembled by| n574
  n576 -->|Releases| n48
  n576 -->|Assembled by| n575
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
  n583 -->|Assembled by| n572
  n584 -->|Releases| n48
  n584 -->|Assembled by| n582
  n585 -->|Releases| n48
  n585 -->|Assembled by| n584
  n586 -->|Releases| n48
  n586 -->|Assembled by| n585
  n587 -->|Releases| n48
  n587 -->|Assembled by| n586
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
  n594 -->|Assembled by| n583
  n595 -->|Releases| n48
  n595 -->|Assembled by| n593
  n596 -->|Releases| n48
  n596 -->|Assembled by| n595
  n597 -->|Releases| n48
  n597 -->|Assembled by| n596
  n598 -->|Releases| n48
  n598 -->|Assembled by| n597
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
  n605 -->|Assembled by| n594
  n606 -->|Releases| n48
  n606 -->|Assembled by| n604
  n607 -->|Releases| n48
  n607 -->|Assembled by| n606
  n608 -->|Releases| n48
  n608 -->|Assembled by| n607
  n609 -->|Releases| n48
  n609 -->|Assembled by| n608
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
  n616 -->|In| n47
  n616 -->|Serves| n422
  n617 -->|In| n29
  n617 -->|In| n47
  n617 -->|Serves| n422
  n618 -->|In| n29
  n618 -->|In| n47
  n618 -->|Serves| n422
  n619 -->|Serves| n421
  n619 -->|Applied by| n41
  n620 -->|In| n29
  n620 -->|In| n47
  n620 -->|Serves| n422
  n621 -->|In| n29
  n621 -->|In| n47
  n621 -->|Serves| n422
  n622 -->|Serves| n422
  n622 -->|Applied by| n617
  n622 -->|Applied by| n618
  n622 -->|Applied by| n624
  n622 -->|Applied by| n623
  n622 -->|Applied by| n621
  n622 -->|Applied by| n620
  n622 -->|Applied by| n616
  n623 -->|In| n29
  n623 -->|In| n47
  n623 -->|Serves| n422
  n624 -->|In| n29
  n624 -->|In| n47
  n624 -->|Serves| n422
  n625 -->|Verifies| n642
  n625 -->|Verifies| n659
  n625 -->|In| n47
  n625 -->|Depends on| n656
  n625 -->|Depends on| n641
  n625 -->|Depends on| n275
  n626 -->|Verifies| n196
  n626 -->|Verifies| n830
  n626 -->|In| n47
  n626 -->|Depends on| n198
  n626 -->|Depends on| n36
  n626 -->|Depends on| n196
  n626 -->|Depends on| n19
  n626 -->|Depends on| n627
  n626 -->|Depends on| n275
  n628 -->|Verifies| n198
  n628 -->|Verifies| n228
  n628 -->|Verifies| n196
  n628 -->|Verifies| n830
  n628 -->|In| n47
  n628 -->|Depends on| n198
  n628 -->|Depends on| n36
  n628 -->|Depends on| n196
  n628 -->|Depends on| n162
  n628 -->|Depends on| n629
  n628 -->|Depends on| n275
  n630 -->|Verifies| n52
  n630 -->|Verifies| n198
  n630 -->|Verifies| n223
  n630 -->|In| n47
  n630 -->|Depends on| n52
  n630 -->|Depends on| n631
  n630 -->|Depends on| n198
  n630 -->|Depends on| n36
  n630 -->|Depends on| n19
  n630 -->|Depends on| n275
  n632 -->|Verifies| n198
  n632 -->|In| n47
  n632 -->|Depends on| n198
  n632 -->|Depends on| n36
  n632 -->|Depends on| n34
  n632 -->|Depends on| n649
  n632 -->|Depends on| n275
  n633 -->|Verifies| n198
  n633 -->|Verifies| n218
  n633 -->|Verifies| n223
  n633 -->|Verifies| n228
  n633 -->|Verifies| n207
  n633 -->|Verifies| n355
  n633 -->|Verifies| n369
  n633 -->|Verifies| n367
  n633 -->|Verifies| n332
  n633 -->|Verifies| n338
  n633 -->|Verifies| n321
  n633 -->|Verifies| n356
  n633 -->|Verifies| n354
  n633 -->|Verifies| n308
  n633 -->|In| n47
  n633 -->|Depends on| n198
  n633 -->|Depends on| n36
  n633 -->|Depends on| n19
  n633 -->|Depends on| n638
  n633 -->|Depends on| n275
  n634 -->|Verifies| n373
  n634 -->|Verifies| n58
  n634 -->|In| n47
  n634 -->|Depends on| n20
  n634 -->|Depends on| n58
  n634 -->|Depends on| n60
  n634 -->|Depends on| n275
  n635 -->|Verifies| n195
  n635 -->|Verifies| n301
  n635 -->|In| n47
  n635 -->|Depends on| n195
  n635 -->|Depends on| n301
  n635 -->|Depends on| n636
  n635 -->|Depends on| n275
  n637 -->|Verifies| n199
  n637 -->|Verifies| n206
  n637 -->|Verifies| n204
  n637 -->|Verifies| n220
  n637 -->|Verifies| n217
  n637 -->|In| n47
  n637 -->|Depends on| n199
  n637 -->|Depends on| n206
  n637 -->|Depends on| n204
  n637 -->|Depends on| n220
  n637 -->|Depends on| n217
  n637 -->|Depends on| n655
  n637 -->|Depends on| n275
  n639 -->|Amends| n638
  n642 -->|Implements| n656
  n642 -->|Depends on| n641
  n643 -->|Verifies| n143
  n643 -->|Verifies| n197
  n643 -->|Verifies| n226
  n643 -->|Verifies| n213
  n643 -->|Verifies| n212
  n643 -->|Verifies| n362
  n643 -->|In| n47
  n643 -->|Depends on| n143
  n643 -->|Depends on| n640
  n643 -->|Depends on| n167
  n643 -->|Depends on| n22
  n643 -->|Depends on| n34
  n643 -->|Depends on| n36
  n643 -->|Depends on| n172
  n643 -->|Depends on| n275
  n645 -->|Amends| n644
  n646 -->|Verifies| n196
  n646 -->|Verifies| n830
  n646 -->|In| n47
  n646 -->|Depends on| n198
  n646 -->|Depends on| n36
  n646 -->|Depends on| n196
  n646 -->|Depends on| n19
  n646 -->|Depends on| n644
  n646 -->|Depends on| n162
  n646 -->|Depends on| n275
  n648 -->|Verifies| n208
  n648 -->|In| n47
  n648 -->|Depends on| n208
  n648 -->|Depends on| n647
  n648 -->|Depends on| n275
  n650 -->|Verifies| n210
  n650 -->|In| n47
  n650 -->|Depends on| n210
  n650 -->|Depends on| n198
  n650 -->|Depends on| n36
  n650 -->|Depends on| n19
  n650 -->|Depends on| n275
  n653 -->|Verifies| n198
  n653 -->|In| n47
  n653 -->|Depends on| n198
  n653 -->|Depends on| n36
  n653 -->|Depends on| n34
  n653 -->|Depends on| n649
  n653 -->|Depends on| n651
  n653 -->|Depends on| n275
  n654 -->|Verifies| n198
  n654 -->|Verifies| n369
  n654 -->|In| n47
  n654 -->|Depends on| n198
  n654 -->|Depends on| n30
  n654 -->|Depends on| n36
  n654 -->|Depends on| n34
  n654 -->|Depends on| n652
  n654 -->|Depends on| n275
  n657 -->|Chooses| n659
  n657 -->|Chooses| n642
  n657 -->|In| n47
  n658 -->|Verifies| n198
  n658 -->|In| n47
  n658 -->|Depends on| n198
  n658 -->|Depends on| n36
  n658 -->|Depends on| n34
  n658 -->|Depends on| n24
  n658 -->|Depends on| n167
  n658 -->|Depends on| n801
  n658 -->|Depends on| n649
  n658 -->|Depends on| n266
  n658 -->|Depends on| n275
  n659 -->|Implements| n656
  n659 -->|Depends on| n641
  n661 -->|Verifies| n311
  n661 -->|Verifies| n310
  n661 -->|In| n47
  n661 -->|Depends on| n49
  n661 -->|Depends on| n311
  n661 -->|Depends on| n225
  n661 -->|Depends on| n660
  n661 -->|Depends on| n36
  n661 -->|Depends on| n34
  n661 -->|Depends on| n275
  n663 -->|Serves| n421
  n663 -->|Part of| n784
  n663 -->|Depends on| n36
  n663 -->|Depends on| n167
  n663 -->|Depends on| n172
  n663 -->|Depends on| n692
  n663 -->|Depends on| n679
  n663 -->|Depends on| n829
  n663 -->|Depends on| n765
  n664 -->|Verifies| n663
  n664 -->|In| n47
  n664 -->|Depends on| n663
  n664 -->|Depends on| n37
  n664 -->|Depends on| n172
  n664 -->|Depends on| n692
  n664 -->|Depends on| n665
  n664 -->|Depends on| n829
  n664 -->|Depends on| n275
  n666 -->|Serves| n421
  n666 -->|Applied by| n729
  n666 -->|Applied by| n785
  n667 -->|Serves| n421
  n667 -->|Part of| n784
  n667 -->|Depends on| n781
  n667 -->|Depends on| n697
  n667 -->|Depends on| n765
  n667 -->|Depends on| n172
  n668 -->|Serves| n421
  n669 -->|Serves| n421
  n670 -->|In| n43
  n671 -->|In| n29
  n672 -->|Serves| n421
  n673 -->|Checks| n679
  n673 -->|Run by| n156
  n673 -->|Signed by| n704
  n674 -->|Checks| n679
  n674 -->|Run by| n131
  n674 -->|Signed by| n704
  n674 -->|Verifies| n313
  n674 -->|Verifies| n315
  n674 -->|Verifies| n314
  n674 -->|Verifies| n340
  n674 -->|Verifies| n341
  n674 -->|Verifies| n342
  n674 -->|Verifies| n363
  n674 -->|Verifies| n347
  n674 -->|Verifies| n345
  n674 -->|Verifies| n361
  n675 -->|Chooses| n727
  n675 -->|Chooses| n726
  n675 -->|In| n29
  n675 -->|In| n43
  n675 -->|Serves| n421
  n676 -->|In| n29
  n676 -->|Serves| n421
  n677 -->|Signed by| n704
  n678 -->|Serves| n421
  n679 -->|Produced by| n48
  n680 -->|Serves| n421
  n681 -->|Serves| n421
  n682 -->|Its obligations| n681
  n682 -->|Its obligations| n695
  n682 -->|Its obligations| n668
  n682 -->|Its obligations| n672
  n682 -->|Its obligations| n669
  n682 -->|Its obligations| n680
  n682 -->|Its obligations| n678
  n683 -->|Depends on| n234
  n683 -->|Depends on| n22
  n683 -->|Depends on| n23
  n683 -->|Depends on| n34
  n683 -->|Depends on| n167
  n683 -->|Depends on| n166
  n683 -->|Depends on| n170
  n684 -->|Chooses| n683
  n684 -->|In| n29
  n684 -->|Serves| n421
  n685 -->|Serves| n421
  n685 -->|Part of| n784
  n685 -->|Depends on| n781
  n685 -->|Depends on| n732
  n685 -->|Depends on| n765
  n685 -->|Depends on| n172
  n686 -->|Verifies| n747
  n686 -->|Verifies| n685
  n686 -->|Verifies| n732
  n686 -->|In| n47
  n686 -->|Depends on| n747
  n686 -->|Depends on| n685
  n686 -->|Depends on| n732
  n686 -->|Depends on| n781
  n686 -->|Depends on| n736
  n686 -->|Depends on| n765
  n686 -->|Depends on| n172
  n686 -->|Depends on| n275
  n689 -->|Checks| n687
  n689 -->|Run by| n715
  n689 -->|Signed by| n704
  n691 -->|Serves| n421
  n693 -->|Ships| n779
  n693 -->|Requires| n696
  n693 -->|Requires| n738
  n693 -->|Requires| n694
  n693 -->|Programs assembled for| n29
  n693 -->|Follows the policy| n706
  n694 -->|Signed by| n704
  n695 -->|Serves| n421
  n696 -->|Signed by| n704
  n696 -->|Verifies| n720
  n698 -->|Amends| n697
  n699 -->|Amends| n697
  n700 -->|Amends| n697
  n700 -->|Replaces| n699
  n701 -->|Amends| n697
  n701 -->|Replaces| n700
  n702 -->|Amends| n697
  n702 -->|Replaces| n701
  n703 -->|Amends| n697
  n703 -->|Replaces| n702
  n705 -->|Serves| n421
  n705 -->|Applied by| n730
  n706 -->|Its obligations| n681
  n706 -->|Its obligations| n669
  n706 -->|Its obligations| n778
  n707 -->|Ships| n679
  n707 -->|Ships| n687
  n707 -->|Requires| n677
  n707 -->|Requires| n735
  n707 -->|Deployed by| n123
  n707 -->|Programs assembled for| n29
  n707 -->|Follows the policy| n682
  n708 -->|Programs assembled for| n29
  n708 -->|Follows the policy| n766
  n708 -->|Shipped by the role| n662
  n710 -->|Runs elsewhere| n713
  n710 -->|Its writer's settings| n709
  n711 -->|Chooses| n721
  n711 -->|In| n29
  n711 -->|Serves| n421
  n712 -->|Serves| n421
  n712 -->|Applied by| n729
  n712 -->|Applied by| n770
  n712 -->|Applied by| n775
  n712 -->|Applied by| n777
  n713 -->|Ships| n779
  n713 -->|Programs assembled for| n29
  n714 -->|Verifies| n715
  n714 -->|Verifies| n691
  n714 -->|In| n47
  n714 -->|Depends on| n715
  n714 -->|Depends on| n687
  n714 -->|Depends on| n691
  n714 -->|Depends on| n765
  n714 -->|Depends on| n690
  n714 -->|Depends on| n275
  n715 -->|Serves| n421
  n715 -->|Part of| n784
  n715 -->|Depends on| n687
  n715 -->|Depends on| n271
  n715 -->|Depends on| n691
  n715 -->|Depends on| n688
  n715 -->|Depends on| n765
  n716 -->|Verifies| n727
  n716 -->|Verifies| n726
  n716 -->|Verifies| n729
  n716 -->|In| n47
  n716 -->|Depends on| n768
  n716 -->|Depends on| n785
  n716 -->|Depends on| n781
  n716 -->|Depends on| n697
  n716 -->|Depends on| n749
  n716 -->|Depends on| n167
  n716 -->|Depends on| n172
  n716 -->|Depends on| n364
  n716 -->|Depends on| n275
  n717 -->|Verifies| n725
  n717 -->|In| n47
  n717 -->|Depends on| n781
  n717 -->|Depends on| n697
  n717 -->|Depends on| n167
  n717 -->|Depends on| n275
  n718 -->|In| n29
  n718 -->|In| n47
  n718 -->|Serves| n421
  n720 -->|Depends on| n719
  n721 -->|Serves| n421
  n721 -->|Depends on| n172
  n721 -->|Depends on| n168
  n723 -->|Serves| n421
  n723 -->|Applied by| n718
  n723 -->|Applied by| n724
  n724 -->|Chooses| n725
  n724 -->|In| n29
  n724 -->|Serves| n421
  n725 -->|Serves| n421
  n725 -->|Depends on| n781
  n725 -->|Depends on| n697
  n725 -->|Depends on| n167
  n726 -->|Serves| n421
  n726 -->|Depends on| n167
  n726 -->|Depends on| n170
  n726 -->|Depends on| n172
  n726 -->|Depends on| n173
  n726 -->|Depends on| n364
  n726 -->|Depends on| n749
  n727 -->|Serves| n421
  n727 -->|Depends on| n781
  n727 -->|Depends on| n697
  n727 -->|Depends on| n167
  n727 -->|Depends on| n749
  n728 -->|Chooses| n727
  n728 -->|Chooses| n726
  n728 -->|Chooses| n729
  n728 -->|Chooses| n725
  n728 -->|Chooses| n721
  n728 -->|In| n47
  n729 -->|Serves| n421
  n729 -->|Depends on| n768
  n729 -->|Depends on| n785
  n729 -->|Depends on| n749
  n729 -->|Depends on| n167
  n729 -->|Depends on| n172
  n730 -->|In| n29
  n730 -->|In| n43
  n731 -->|Serves| n421
  n731 -->|Applied by| n734
  n731 -->|Applied by| n733
  n731 -->|Applied by| n732
  n732 -->|Serves| n421
  n732 -->|Depends on| n704
  n732 -->|Depends on| n761
  n733 -->|In| n47
  n734 -->|In| n29
  n735 -->|Run by| n747
  n735 -->|Signed by| n704
  n737 -->|Requires| n735
  n737 -->|Deployed by| n685
  n737 -->|Programs assembled for| n29
  n737 -->|Follows the policy| n766
  n737 -->|Shipped by the role| n662
  n738 -->|Signed by| n704
  n739 -->|Removes| n709
  n740 -->|Removes| n742
  n741 -->|Serves| n421
  n741 -->|Applied by| n684
  n743 -->|Runs elsewhere| n693
  n743 -->|Its writer's settings| n742
  n744 -->|Serves| n428
  n744 -->|Implements| n39
  n744 -->|Depends on| n749
  n744 -->|Depends on| n34
  n745 -->|Chooses| n744
  n745 -->|In| n29
  n745 -->|In| n47
  n745 -->|Serves| n428
  n746 -->|Serves| n428
  n746 -->|Applied by| n745
  n747 -->|Serves| n421
  n747 -->|Part of| n784
  n747 -->|Depends on| n781
  n747 -->|Depends on| n732
  n747 -->|Depends on| n765
  n748 -->|Serves| n421
  n748 -->|Part of| n784
  n748 -->|Depends on| n781
  n748 -->|Depends on| n697
  n748 -->|Depends on| n765
  n750 -->|Amends| n749
  n751 -->|Amends| n749
  n751 -->|Replaces| n750
  n752 -->|Amends| n749
  n752 -->|Replaces| n751
  n753 -->|Amends| n749
  n753 -->|Replaces| n752
  n754 -->|Amends| n749
  n754 -->|Replaces| n753
  n755 -->|Amends| n749
  n755 -->|Replaces| n754
  n756 -->|Amends| n749
  n756 -->|Replaces| n755
  n757 -->|Run by| n748
  n757 -->|Signed by| n704
  n759 -->|Requires| n757
  n759 -->|Deployed by| n667
  n759 -->|Programs assembled for| n29
  n759 -->|Follows the policy| n766
  n759 -->|Shipped by the role| n662
  n760 -->|In| n29
  n760 -->|In| n43
  n762 -->|Ships| n743
  n762 -->|Ships| n777
  n762 -->|Ships| n710
  n763 -->|In| n47
  n764 -->|In| n29
  n764 -->|In| n43
  n765 -->|Written in| n271
  n766 -->|Its obligations| n681
  n766 -->|Its obligations| n669
  n766 -->|Its obligations| n678
  n767 -->|Verifies| n748
  n767 -->|Verifies| n667
  n767 -->|In| n47
  n767 -->|Depends on| n748
  n767 -->|Depends on| n667
  n767 -->|Depends on| n781
  n767 -->|Depends on| n697
  n767 -->|Depends on| n758
  n767 -->|Depends on| n765
  n767 -->|Depends on| n172
  n767 -->|Depends on| n275
  n769 -->|Its obligations| n669
  n770 -->|Chooses| n729
  n770 -->|In| n29
  n770 -->|Serves| n421
  n772 -->|Amends| n771
  n773 -->|Amends| n771
  n773 -->|Replaces| n772
  n774 -->|Amends| n771
  n774 -->|Replaces| n773
  n775 -->|Ships| n768
  n775 -->|Programs assembled for| n29
  n775 -->|Follows the policy| n769
  n777 -->|Runs elsewhere| n775
  n777 -->|Its writer's settings| n771
  n777 -->|Makes available, once shipped| n768
  n778 -->|Serves| n428
  n780 -->|Serves| n421
  n780 -->|Applied by| n683
  n780 -->|Applied by| n684
  n780 -->|Applied by| n709
  n782 -->|Amends| n781
  n783 -->|Verifies| n721
  n783 -->|In| n47
  n783 -->|Depends on| n172
  n783 -->|Depends on| n168
  n783 -->|Depends on| n275
  n784 -->|Deployed in| n29
  n786 -->|Chooses| n720
  n786 -->|In| n29
  n786 -->|In| n43
  n787 -->|In| n29
  n787 -->|In| n47
  n787 -->|Serves| n421
  n788 -->|In| n29
  n788 -->|Serves| n421
  n789 -->|Serves| n421
  n789 -->|Depends on| n167
  n789 -->|Depends on| n790
  n789 -->|Depends on| n22
  n789 -->|Depends on| n34
  n789 -->|Depends on| n265
  n791 -->|In| n47
  n791 -->|Serves| n421
  n792 -->|In| n29
  n792 -->|Serves| n421
  n793 -->|In| n29
  n793 -->|Serves| n421
  n795 -->|Serves| n421
  n795 -->|Depends on| n172
  n796 -->|Serves| n421
  n796 -->|Depends on| n167
  n796 -->|Depends on| n801
  n796 -->|Depends on| n22
  n796 -->|Depends on| n34
  n796 -->|Depends on| n25
  n796 -->|Depends on| n204
  n797 -->|In| n47
  n797 -->|Serves| n421
  n798 -->|Serves| n421
  n798 -->|Depends on| n172
  n798 -->|Depends on| n218
  n798 -->|Depends on| n214
  n798 -->|Depends on| n167
  n798 -->|Depends on| n22
  n798 -->|Depends on| n34
  n799 -->|Refines| n421
  n800 -->|Accepts| n799
  n808 -->|Serves| n421
  n808 -->|Depends on| n169
  n808 -->|Depends on| n268
  n812 -->|Written in| n271
  n813 -->|Serves| n421
  n813 -->|Applied by| n816
  n813 -->|Applied by| n44
  n814 -->|Serves| n421
  n814 -->|Applied by| n816
  n814 -->|Applied by| n808
  n814 -->|Applied by| n44
  n815 -->|In| n29
  n815 -->|In| n47
  n815 -->|Serves| n421
  n816 -->|Serves| n421
  n816 -->|Serves| n428
  n816 -->|Depends on| n44
  n816 -->|Depends on| n809
  n816 -->|Depends on| n812
  n816 -->|Depends on| n810
  n816 -->|Depends on| n811
  n816 -->|Depends on| n804
  n816 -->|Depends on| n22
  n816 -->|Depends on| n26
  n816 -->|Depends on| n40
  n816 -->|Depends on| n167
  n816 -->|Depends on| n34
  n816 -->|Depends on| n25
  n817 -->|Defined by| n820
  n817 -->|Read in| n823
  n817 -->|Depends on| n820
  n818 -->|Defined by| n820
  n818 -->|Read in| n823
  n818 -->|Depends on| n820
  n819 -->|Defined by| n820
  n819 -->|Read in| n823
  n819 -->|Depends on| n820
  n819 -->|Depends on| n823
  n821 -->|Defined by| n820
  n821 -->|Read in| n823
  n821 -->|Depends on| n820
  n821 -->|Depends on| n819
  n822 -->|Defined by| n820
  n822 -->|Read in| n823
  n822 -->|Depends on| n820
  n822 -->|Depends on| n826
  n822 -->|Depends on| n819
  n823 -->|Defined by| n820
  n823 -->|Read by| n816
  n823 -->|Uses| n285
  n824 -->|Serves| n421
  n824 -->|Depends on| n827
  n824 -->|Depends on| n820
  n824 -->|Depends on| n825
  n824 -->|Depends on| n268
  n828 -->|Serves| n421
  n828 -->|Depends on| n820
  n828 -->|Depends on| n826
  n828 -->|Depends on| n167
  n828 -->|Depends on| n818
  n828 -->|Depends on| n819
  n828 -->|Depends on| n821
  n828 -->|Depends on| n817
  n828 -->|Depends on| n822
  n828 -->|Depends on| n34
  n828 -->|Depends on| n35
  n828 -->|Depends on| n268
  n830 -->|Serves| n421
  n830 -->|Depends on| n162
  n830 -->|Depends on| n829
  n830 -->|Depends on| n171
  n830 -->|Depends on| n173
  n830 -->|Depends on| n34
  n830 -->|Depends on| n35
  n830 -->|Depends on| n268
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n231 -.->|Depends on| n48
  n231 -.->|Depends on| n29
  n692 -.->|Depends on| n48
  n692 -.->|Depends on| n784
  n692 -.->|Depends on| n29
  n692 -.->|Depends on| n707
  n756 -.->|Depends on| n762
  n807 -.->|Depends on| n809
  n699 -.-|Overlaps| n700
  n699 -.-|Overlaps| n701
  n699 -.-|Overlaps| n702
  n699 -.-|Overlaps| n703
  n700 -.-|Overlaps| n701
  n700 -.-|Overlaps| n702
  n700 -.-|Overlaps| n703
  n701 -.-|Overlaps| n702
  n701 -.-|Overlaps| n703
  n702 -.-|Overlaps| n703
  n750 -.-|Overlaps| n751
  n750 -.-|Overlaps| n752
  n750 -.-|Overlaps| n753
  n750 -.-|Overlaps| n754
  n750 -.-|Overlaps| n755
  n750 -.-|Overlaps| n756
  n751 -.-|Overlaps| n752
  n751 -.-|Overlaps| n753
  n751 -.-|Overlaps| n754
  n751 -.-|Overlaps| n755
  n751 -.-|Overlaps| n756
  n752 -.-|Overlaps| n753
  n752 -.-|Overlaps| n754
  n752 -.-|Overlaps| n755
  n752 -.-|Overlaps| n756
  n753 -.-|Overlaps| n754
  n753 -.-|Overlaps| n755
  n753 -.-|Overlaps| n756
  n754 -.-|Overlaps| n755
  n754 -.-|Overlaps| n756
  n755 -.-|Overlaps| n756
  n772 -.-|Overlaps| n773
  n772 -.-|Overlaps| n774
  n773 -.-|Overlaps| n774
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n111,n112,n164,n639,n645,n698,n699,n700,n701,n702,n703,n722,n739,n740,n750,n751,n752,n753,n754,n755,n756,n772,n773,n774,n776,n782 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
