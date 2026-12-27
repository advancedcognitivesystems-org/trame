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
    n62["Trame's page, assembled<br/><small>Architecture decision</small>"]:::unknown
    n63["The browser runs the page<br/><small>Technical choice</small>"]:::unknown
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
    n90["The manifest written<br/><small>Scenario</small>"]:::held
    n91["Measured on demand<br/><small>Scenario</small>"]:::held
    n92["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n93["The packages audited<br/><small>Scenario</small>"]:::held
    n94["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n95["The packages upgraded<br/><small>Scenario</small>"]:::held
    n96["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n97["The page delivered<br/><small>Scenario</small>"]:::held
    n98["A part of a value removed<br/><small>Scenario</small>"]:::held
    n99["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n100["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n101["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n102["A command of the project<br/><small>Scenario</small>"]:::held
    n103["A project repaired<br/><small>Scenario</small>"]:::held
    n104["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n105["A project started<br/><small>Scenario</small>"]:::held
    n106["A published value changed<br/><small>Scenario</small>"]:::held
    n107["The registry filled<br/><small>Scenario</small>"]:::held
    n108["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n109["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n110["The application of the scenarios is Trame's own<br/><small>Amendment</small>"]:::neutral
    n111["The page the scenarios deliver<br/><small>Amendment</small>"]:::neutral
    n112["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n113["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n114["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n115["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n116["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n117["A value amended<br/><small>Scenario</small>"]:::held
    n118["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n119["The actor a name speaks for<br/><small>Function</small>"]:::held
    n120["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n121["Advance<br/><small>Entry point</small>"]:::held
    n122["Amend<br/><small>Entry point</small>"]:::held
    n123["An amendment prepared<br/><small>Function</small>"]:::held
    n124["Assemble a component<br/><small>Entry point</small>"]:::held
    n125["Assembler<br/><small>Function</small>"]:::held
    n126["Audit the packages<br/><small>Entry point</small>"]:::held
    n127["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n128["Deliver<br/><small>Entry point</small>"]:::held
    n129["Ask the machine<br/><small>Entry point</small>"]:::held
    n130["Evidence brought back<br/><small>Function</small>"]:::held
    n131["Evidence given<br/><small>Function</small>"]:::held
    n132["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n133["Rewriting an example<br/><small>Function</small>"]:::held
    n134["Examples<br/><small>Entry point</small>"]:::held
    n135["Help<br/><small>Entry point</small>"]:::held
    n136["Start a project<br/><small>Entry point</small>"]:::held
    n137["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n138["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n139["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n140["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n141["Preparation<br/><small>Function</small>"]:::held
    n142["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n143["The project's commands<br/><small>Function</small>"]:::held
    n144["The project's page<br/><small>Function</small>"]:::held
    n145["Publish<br/><small>Entry point</small>"]:::held
    n146["Record evidence<br/><small>Entry point</small>"]:::held
    n147["A module of references<br/><small>Function</small>"]:::held
    n148["Fill the registry<br/><small>Entry point</small>"]:::held
    n149["Release a version<br/><small>Entry point</small>"]:::held
    n150["Render a view<br/><small>Function</small>"]:::held
    n151["Run a component<br/><small>Entry point</small>"]:::held
    n152["Ship<br/><small>Entry point</small>"]:::held
    n153["What a project takes, written<br/><small>Function</small>"]:::held
    n154["Test the laws<br/><small>Entry point</small>"]:::held
    n155["Upgrade<br/><small>Entry point</small>"]:::held
    n156["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n157["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n158["Default rank<br/><small>Decision</small>"]:::neutral
    n159["Documentation comment<br/><small>Decision</small>"]:::neutral
    n160["The frozen API<br/><small>Standard</small>"]:::neutral
    n161["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n162["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n163["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n164["The language's names<br/><small>Decision</small>"]:::neutral
    n165["Project layout<br/><small>Decision</small>"]:::neutral
    n166["The owners' acts on the command line<br/><small>Standard</small>"]:::neutral
    n167["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n168["How a project starts<br/><small>Decision</small>"]:::neutral
    n169["Names of steps<br/><small>Decision</small>"]:::neutral
    n170["Trame's commands<br/><small>Standard</small>"]:::neutral
    n171["Trame's environment<br/><small>Standard</small>"]:::neutral
    n172["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n173["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n174["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n175["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n176["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n177["Asking<br/><small>Function</small>"]:::held
    n178["The clock gives the day<br/><small>Implementation</small>"]:::held
    n179["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n180["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n181["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n182["A file written is read back<br/><small>Implementation</small>"]:::held
    n183["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n184["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n185["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n186["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n187["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n188["The time passes<br/><small>Implementation</small>"]:::held
    n189["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n190["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n191["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n192["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n193["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n194["Assembly<br/><small>Function</small>"]:::held
    n195["Compilation API<br/><small>Function</small>"]:::held
    n196["Compiler<br/><small>Function</small>"]:::held
    n197["Cycles<br/><small>Function</small>"]:::held
    n198["Date bundle<br/><small>Function</small>"]:::held
    n199["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n200["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n201["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n202["Fingerprints<br/><small>Function</small>"]:::held
    n203["A measure in a fresh process<br/><small>Function</small>"]:::held
    n204["Pseudo-random generator<br/><small>Function</small>"]:::held
    n205["Graph<br/><small>Function</small>"]:::held
    n206["Judged harder<br/><small>Function</small>"]:::held
    n207["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n208["Laws<br/><small>Function</small>"]:::held
    n209["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n210["Lock<br/><small>Function</small>"]:::held
    n211["Machine outputs<br/><small>Function</small>"]:::held
    n212["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n213["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n214["Payload<br/><small>Function</small>"]:::held
    n215["Positions<br/><small>Function</small>"]:::held
    n216["Project<br/><small>Function</small>"]:::held
    n217["The runs of a project<br/><small>Function</small>"]:::held
    n218["References<br/><small>Function</small>"]:::held
    n219["The engine started again<br/><small>Function</small>"]:::held
    n220["A shipment's pipeline<br/><small>Function</small>"]:::held
    n221["Static reading<br/><small>Function</small>"]:::held
    n222["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n223["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n224["Views<br/><small>Function</small>"]:::held
    n225["Watching a project<br/><small>Function</small>"]:::held
    n226["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n227["Accept a candidate<br/><small>Requirement</small>"]:::held
    n228["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n229["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n230["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n231["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n232["Records of the releases<br/><small>Function</small>"]:::held
    n233["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n234["Drivers<br/><small>Function</small>"]:::held
    n235["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n236["Answers without crashing<br/><small>Requirement</small>"]:::held
    n237["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n238["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n239["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n240["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n241["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n242["Complete declaration<br/><small>Requirement</small>"]:::held
    n243["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n244["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n245["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n246["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n247["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n248["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n249["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n250["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n251["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n252["Same input, same answer<br/><small>Requirement</small>"]:::held
    n253["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n254["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n255["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n256["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n257["What belongs to a library<br/><small>Requirement</small>"]:::held
    n258["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n259["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n260["A release is settled<br/><small>Requirement</small>"]:::held
    n261["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n262["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n263["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n264["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n265["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n266["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n267["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n268["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n269["Language<br/><small>Decision</small>"]:::neutral
    n270["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n271["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n272["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n273["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n274["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n275["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n276["Grammar of Bash<br/><small>Package</small>"]:::held
    n277["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n278["Grammar of CSS<br/><small>Package</small>"]:::held
    n279["The renderers of documents<br/><small>Package</small>"]:::neutral
    n280["esbuild<br/><small>Package</small>"]:::held
    n281["The commands every project runs<br/><small>Package</small>"]:::neutral
    n282["GitHub<br/><small>Package</small>"]:::neutral
    n283["Grammar of HCL<br/><small>Package</small>"]:::held
    n284["Grammar of HTML<br/><small>Package</small>"]:::held
    n285["The judgment<br/><small>Package</small>"]:::neutral
    n286["The questions of the machine<br/><small>Package</small>"]:::neutral
    n287["Types of Node.js<br/><small>Package</small>"]:::held
    n288["npm's clean install<br/><small>Standard</small>"]:::neutral
    n289["npm<br/><small>Package</small>"]:::neutral
    n290["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n291["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n292["The people of the repository<br/><small>Package</small>"]:::neutral
    n293["The signatures<br/><small>Package</small>"]:::neutral
    n294["The standard library<br/><small>Package</small>"]:::neutral
    n295["tsx<br/><small>Package</small>"]:::held
    n296["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n297["TypeScript<br/><small>Package</small>"]:::held
    n298["TypeScript 7<br/><small>Package</small>"]:::held
    n299["Order of versions<br/><small>Function</small>"]:::held
    n300["web-tree-sitter<br/><small>Package</small>"]:::held
    n301["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n302["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n303["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n304["The page's program<br/><small>Decision</small>"]:::neutral
    n305["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n306["One place for every engine<br/><small>Function</small>"]:::held
    n307["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n308["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n309["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n310["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n311["System files, for reading<br/><small>Implementation</small>"]:::held
    n312["Trees on disk<br/><small>Implementation</small>"]:::held
    n313["System files, for writing<br/><small>Implementation</small>"]:::held
    n314["Each origin its source<br/><small>Technical choice</small>"]:::held
    n315["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n316["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n317["esbuild<br/><small>Implementation</small>"]:::unknown
    n318["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n319["Example process<br/><small>Function</small>"]:::held
    n320["Example project<br/><small>Decision</small>"]:::neutral
    n321["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n322["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n323["Amendments in place<br/><small>Implementation</small>"]:::held
    n324["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n325["Packages by their local path<br/><small>Implementation</small>"]:::held
    n326["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n327["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n328["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n329["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n330["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n331["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n332["Terminal in memory<br/><small>Function</small>"]:::held
    n333["Command line<br/><small>Implementation</small>"]:::held
    n334["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n335["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n336["Node paths<br/><small>Implementation</small>"]:::held
    n337["NodePlatform<br/><small>Technical choice</small>"]:::held
    n338["Node process<br/><small>Implementation</small>"]:::held
    n339["Node programs<br/><small>Implementation</small>"]:::held
    n340["Node terminal<br/><small>Implementation</small>"]:::held
    n341["No installer in test<br/><small>Implementation</small>"]:::held
    n342["No registry in test<br/><small>Function</small>"]:::held
    n343["npm installs<br/><small>Implementation</small>"]:::held
    n344["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n345["npm's reports<br/><small>Implementation</small>"]:::held
    n346["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n347["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n348["Packages by their origin<br/><small>Implementation</small>"]:::held
    n349["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n350["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n351["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n352["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n353["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n354["Results kept in the process<br/><small>Implementation</small>"]:::held
    n355["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n356["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n357["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n358["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n359["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n360["Stopped clock<br/><small>Function</small>"]:::held
    n361["System clock<br/><small>Implementation</small>"]:::held
    n362["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n363["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n364["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n365["Trame's prelude<br/><small>Implementation</small>"]:::held
    n366["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n367["tsx loader<br/><small>Implementation</small>"]:::held
    n368["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n369["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n370["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n371["V8's coverage<br/><small>Implementation</small>"]:::held
    n372["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n373["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n374["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n375["An approval is its owner's signed act<br/><small>Architecture decision</small>"]:::held
    n376["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n377["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n378["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n379["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n380["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n381["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n382["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n383["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n384["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n385["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n386["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n387["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n388["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n389["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n390["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n391["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n392["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n393["A node named in a value is linked<br/><small>Architecture decision</small>"]:::held
    n394["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n395["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n396["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n397["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n398["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n399["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n400["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n401["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n402["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n403["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n404["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n405["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n406["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n407["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n408["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n409["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n410["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n411["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n412["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n413["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n414["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n415["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n416["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n417["Candidate dates<br/><small>Decision</small>"]:::neutral
    n418["Claim sets<br/><small>Decision</small>"]:::neutral
    n419["A specification that runs<br/><small>Goal</small>"]:::neutral
    n420["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n421["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n422["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n423["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n424["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n425["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n426["A single source of truth<br/><small>Goal</small>"]:::neutral
    n427["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n428["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n429["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n430["Generation 1<br/><small>Release</small>"]:::neutral
    n431["Generation 10<br/><small>Release</small>"]:::neutral
    n432["Generation 100<br/><small>Release</small>"]:::neutral
    n433["Generation 101<br/><small>Release</small>"]:::neutral
    n434["Generation 102<br/><small>Release</small>"]:::neutral
    n435["Generation 103<br/><small>Release</small>"]:::neutral
    n436["Generation 104<br/><small>Release</small>"]:::neutral
    n437["Generation 105<br/><small>Release</small>"]:::neutral
    n438["Generation 106<br/><small>Release</small>"]:::neutral
    n439["Generation 107<br/><small>Release</small>"]:::neutral
    n440["Generation 108<br/><small>Release</small>"]:::neutral
    n441["Generation 109<br/><small>Release</small>"]:::neutral
    n442["Generation 11<br/><small>Release</small>"]:::neutral
    n443["Generation 110<br/><small>Release</small>"]:::neutral
    n444["Generation 111<br/><small>Release</small>"]:::neutral
    n445["Generation 112<br/><small>Release</small>"]:::neutral
    n446["Generation 113<br/><small>Release</small>"]:::neutral
    n447["Generation 114<br/><small>Release</small>"]:::neutral
    n448["Generation 115<br/><small>Release</small>"]:::neutral
    n449["Generation 116<br/><small>Release</small>"]:::neutral
    n450["Generation 117<br/><small>Release</small>"]:::neutral
    n451["Generation 118<br/><small>Release</small>"]:::neutral
    n452["Generation 119<br/><small>Release</small>"]:::neutral
    n453["Generation 12<br/><small>Release</small>"]:::neutral
    n454["Generation 120<br/><small>Release</small>"]:::neutral
    n455["Generation 121<br/><small>Release</small>"]:::neutral
    n456["Generation 122<br/><small>Release</small>"]:::neutral
    n457["Generation 123<br/><small>Release</small>"]:::neutral
    n458["Generation 124<br/><small>Release</small>"]:::neutral
    n459["Generation 125<br/><small>Release</small>"]:::neutral
    n460["Generation 126<br/><small>Release</small>"]:::neutral
    n461["Generation 127<br/><small>Release</small>"]:::neutral
    n462["Generation 128<br/><small>Release</small>"]:::neutral
    n463["Generation 129<br/><small>Release</small>"]:::neutral
    n464["Generation 13<br/><small>Release</small>"]:::neutral
    n465["Generation 130<br/><small>Release</small>"]:::neutral
    n466["Generation 131<br/><small>Release</small>"]:::neutral
    n467["Generation 132<br/><small>Release</small>"]:::neutral
    n468["Generation 133<br/><small>Release</small>"]:::neutral
    n469["Generation 134<br/><small>Release</small>"]:::neutral
    n470["Generation 135<br/><small>Release</small>"]:::neutral
    n471["Generation 136<br/><small>Release</small>"]:::neutral
    n472["Generation 137<br/><small>Release</small>"]:::neutral
    n473["Generation 138<br/><small>Release</small>"]:::neutral
    n474["Generation 139<br/><small>Release</small>"]:::neutral
    n475["Generation 14<br/><small>Release</small>"]:::neutral
    n476["Generation 140<br/><small>Release</small>"]:::neutral
    n477["Generation 141<br/><small>Release</small>"]:::neutral
    n478["Generation 142<br/><small>Release</small>"]:::neutral
    n479["Generation 143<br/><small>Release</small>"]:::neutral
    n480["Generation 144<br/><small>Release</small>"]:::neutral
    n481["Generation 145<br/><small>Release</small>"]:::neutral
    n482["Generation 146<br/><small>Release</small>"]:::neutral
    n483["Generation 147<br/><small>Release</small>"]:::neutral
    n484["Generation 148<br/><small>Release</small>"]:::neutral
    n485["Generation 149<br/><small>Release</small>"]:::neutral
    n486["Generation 15<br/><small>Release</small>"]:::neutral
    n487["Generation 150<br/><small>Release</small>"]:::neutral
    n488["Generation 151<br/><small>Release</small>"]:::neutral
    n489["Generation 152<br/><small>Release</small>"]:::neutral
    n490["Generation 153<br/><small>Release</small>"]:::neutral
    n491["Generation 154<br/><small>Release</small>"]:::neutral
    n492["Generation 155<br/><small>Release</small>"]:::neutral
    n493["Generation 156<br/><small>Release</small>"]:::neutral
    n494["Generation 157<br/><small>Release</small>"]:::neutral
    n495["Generation 158<br/><small>Release</small>"]:::neutral
    n496["Generation 159<br/><small>Release</small>"]:::neutral
    n497["Generation 16<br/><small>Release</small>"]:::neutral
    n498["Generation 160<br/><small>Release</small>"]:::neutral
    n499["Generation 161<br/><small>Release</small>"]:::neutral
    n500["Generation 162<br/><small>Release</small>"]:::neutral
    n501["Generation 163<br/><small>Release</small>"]:::neutral
    n502["Generation 164<br/><small>Release</small>"]:::neutral
    n503["Generation 165<br/><small>Release</small>"]:::neutral
    n504["Generation 166<br/><small>Release</small>"]:::neutral
    n505["Generation 167<br/><small>Release</small>"]:::neutral
    n506["Generation 168<br/><small>Release</small>"]:::neutral
    n507["Generation 169<br/><small>Release</small>"]:::neutral
    n508["Generation 17<br/><small>Release</small>"]:::neutral
    n509["Generation 170<br/><small>Release</small>"]:::neutral
    n510["Generation 171<br/><small>Release</small>"]:::neutral
    n511["Generation 172<br/><small>Release</small>"]:::neutral
    n512["Generation 173<br/><small>Release</small>"]:::neutral
    n513["Generation 174<br/><small>Release</small>"]:::neutral
    n514["Generation 175<br/><small>Release</small>"]:::neutral
    n515["Generation 176<br/><small>Release</small>"]:::neutral
    n516["Generation 177<br/><small>Release</small>"]:::neutral
    n517["Generation 178<br/><small>Release</small>"]:::neutral
    n518["Generation 179<br/><small>Release</small>"]:::neutral
    n519["Generation 18<br/><small>Release</small>"]:::neutral
    n520["Generation 180<br/><small>Release</small>"]:::neutral
    n521["Generation 181<br/><small>Release</small>"]:::neutral
    n522["Generation 182<br/><small>Release</small>"]:::neutral
    n523["Generation 183<br/><small>Release</small>"]:::neutral
    n524["Generation 19<br/><small>Release</small>"]:::neutral
    n525["Generation 2<br/><small>Release</small>"]:::neutral
    n526["Generation 20<br/><small>Release</small>"]:::neutral
    n527["Generation 21<br/><small>Release</small>"]:::neutral
    n528["Generation 22<br/><small>Release</small>"]:::neutral
    n529["Generation 23<br/><small>Release</small>"]:::neutral
    n530["Generation 24<br/><small>Release</small>"]:::neutral
    n531["Generation 25<br/><small>Release</small>"]:::neutral
    n532["Generation 26<br/><small>Release</small>"]:::neutral
    n533["Generation 27<br/><small>Release</small>"]:::neutral
    n534["Generation 28<br/><small>Release</small>"]:::neutral
    n535["Generation 29<br/><small>Release</small>"]:::neutral
    n536["Generation 3<br/><small>Release</small>"]:::neutral
    n537["Generation 30<br/><small>Release</small>"]:::neutral
    n538["Generation 31<br/><small>Release</small>"]:::neutral
    n539["Generation 32<br/><small>Release</small>"]:::neutral
    n540["Generation 33<br/><small>Release</small>"]:::neutral
    n541["Generation 34<br/><small>Release</small>"]:::neutral
    n542["Generation 35<br/><small>Release</small>"]:::neutral
    n543["Generation 36<br/><small>Release</small>"]:::neutral
    n544["Generation 37<br/><small>Release</small>"]:::neutral
    n545["Generation 38<br/><small>Release</small>"]:::neutral
    n546["Generation 39<br/><small>Release</small>"]:::neutral
    n547["Generation 4<br/><small>Release</small>"]:::neutral
    n548["Generation 40<br/><small>Release</small>"]:::neutral
    n549["Generation 41<br/><small>Release</small>"]:::neutral
    n550["Generation 42<br/><small>Release</small>"]:::neutral
    n551["Generation 43<br/><small>Release</small>"]:::neutral
    n552["Generation 44<br/><small>Release</small>"]:::neutral
    n553["Generation 45<br/><small>Release</small>"]:::neutral
    n554["Generation 46<br/><small>Release</small>"]:::neutral
    n555["Generation 47<br/><small>Release</small>"]:::neutral
    n556["Generation 48<br/><small>Release</small>"]:::neutral
    n557["Generation 49<br/><small>Release</small>"]:::neutral
    n558["Generation 5<br/><small>Release</small>"]:::neutral
    n559["Generation 50<br/><small>Release</small>"]:::neutral
    n560["Generation 51<br/><small>Release</small>"]:::neutral
    n561["Generation 52<br/><small>Release</small>"]:::neutral
    n562["Generation 53<br/><small>Release</small>"]:::neutral
    n563["Generation 54<br/><small>Release</small>"]:::neutral
    n564["Generation 55<br/><small>Release</small>"]:::neutral
    n565["Generation 56<br/><small>Release</small>"]:::neutral
    n566["Generation 57<br/><small>Release</small>"]:::neutral
    n567["Generation 58<br/><small>Release</small>"]:::neutral
    n568["Generation 59<br/><small>Release</small>"]:::neutral
    n569["Generation 6<br/><small>Release</small>"]:::neutral
    n570["Generation 60<br/><small>Release</small>"]:::neutral
    n571["Generation 61<br/><small>Release</small>"]:::neutral
    n572["Generation 62<br/><small>Release</small>"]:::neutral
    n573["Generation 63<br/><small>Release</small>"]:::neutral
    n574["Generation 64<br/><small>Release</small>"]:::neutral
    n575["Generation 65<br/><small>Release</small>"]:::neutral
    n576["Generation 66<br/><small>Release</small>"]:::neutral
    n577["Generation 67<br/><small>Release</small>"]:::neutral
    n578["Generation 68<br/><small>Release</small>"]:::neutral
    n579["Generation 69<br/><small>Release</small>"]:::neutral
    n580["Generation 7<br/><small>Release</small>"]:::neutral
    n581["Generation 70<br/><small>Release</small>"]:::neutral
    n582["Generation 71<br/><small>Release</small>"]:::neutral
    n583["Generation 72<br/><small>Release</small>"]:::neutral
    n584["Generation 73<br/><small>Release</small>"]:::neutral
    n585["Generation 74<br/><small>Release</small>"]:::neutral
    n586["Generation 75<br/><small>Release</small>"]:::neutral
    n587["Generation 76<br/><small>Release</small>"]:::neutral
    n588["Generation 77<br/><small>Release</small>"]:::neutral
    n589["Generation 78<br/><small>Release</small>"]:::neutral
    n590["Generation 79<br/><small>Release</small>"]:::neutral
    n591["Generation 8<br/><small>Release</small>"]:::neutral
    n592["Generation 80<br/><small>Release</small>"]:::neutral
    n593["Generation 81<br/><small>Release</small>"]:::neutral
    n594["Generation 82<br/><small>Release</small>"]:::neutral
    n595["Generation 83<br/><small>Release</small>"]:::neutral
    n596["Generation 84<br/><small>Release</small>"]:::neutral
    n597["Generation 85<br/><small>Release</small>"]:::neutral
    n598["Generation 86<br/><small>Release</small>"]:::neutral
    n599["Generation 87<br/><small>Release</small>"]:::neutral
    n600["Generation 88<br/><small>Release</small>"]:::neutral
    n601["Generation 89<br/><small>Release</small>"]:::neutral
    n602["Generation 9<br/><small>Release</small>"]:::neutral
    n603["Generation 90<br/><small>Release</small>"]:::neutral
    n604["Generation 91<br/><small>Release</small>"]:::neutral
    n605["Generation 92<br/><small>Release</small>"]:::neutral
    n606["Generation 93<br/><small>Release</small>"]:::neutral
    n607["Generation 94<br/><small>Release</small>"]:::neutral
    n608["Generation 95<br/><small>Release</small>"]:::neutral
    n609["Generation 96<br/><small>Release</small>"]:::neutral
    n610["Generation 97<br/><small>Release</small>"]:::neutral
    n611["Generation 98<br/><small>Release</small>"]:::neutral
    n612["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n613["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n614["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n615["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n616["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n617["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n618["The page in HTML<br/><small>Technical choice</small>"]:::held
    n619["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n620["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n621["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n622["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n623["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n624["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n625["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n626["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n627["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n628["Branches to class<br/><small>Decision</small>"]:::neutral
    n629["A compilation given back<br/><small>Scenario</small>"]:::held
    n630["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n631["V8 counts each way<br/><small>Scenario</small>"]:::held
    n632["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n633["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n634["EngineReckons<br/><small>Scenario</small>"]:::held
    n635["Shape of the example<br/><small>Decision</small>"]:::neutral
    n636["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n637["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n638["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n639["The first sample add-on<br/><small>Function</small>"]:::held
    n640["The graph as before<br/><small>Scenario</small>"]:::held
    n641["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n642["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n643["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n644["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n645["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n646["Seals and days of the compilations kept apart<br/><small>Decision</small>"]:::neutral
    n647["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n648["What examples/staged names in a value<br/><small>Decision</small>"]:::neutral
    n649["A name read apart<br/><small>Decision</small>"]:::neutral
    n650["A node named in a value<br/><small>Scenario</small>"]:::held
    n651["Another project read apart<br/><small>Scenario</small>"]:::held
    n652["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n653["A sample extension point<br/><small>Port</small>"]:::neutral
    n654["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n655["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
    n656["The second sample add-on<br/><small>Function</small>"]:::held
    n657["A file with a type error<br/><small>Decision</small>"]:::neutral
    n658["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n659["Trame's administrators<br/><small>Role</small>"]:::neutral
    n660["Advance<br/><small>Entry point</small>"]:::held
    n661["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n662["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n663["A project that uses Trame keeps its own workflows<br/><small>Architecture decision</small>"]:::held
    n664["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n665["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n666["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n667["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n668["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n669["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n670["The candidate plays the laws<br/><small>Check</small>"]:::held
    n671["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n672["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n673["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n674["What the scenarios run is measured<br/><small>Check</small>"]:::unknown
    n675["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n676["The candidate engine<br/><small>Artefact</small>"]:::held
    n677["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n678["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n679["How a generation is made<br/><small>Policy</small>"]:::neutral
    n680["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n681["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n682["Give the roles the graph gives<br/><small>Entry point</small>"]:::held
    n683["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
    n684["The graph page<br/><small>Artefact</small>"]:::unknown
    n685["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n686["The graph page opens<br/><small>Check</small>"]:::unknown
    n687["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n688["What the graph page is asked<br/><small>Function</small>"]:::held
    n689["How a generation advances<br/><small>Decision</small>"]:::neutral
    n690["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n691["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n692["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n693["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n694["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n695["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n696["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n697["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n698["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
    n699["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
    n700["libs/github's check, required<br/><small>Amendment</small>"]:::neutral
    n701["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n702["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n703["How a change merges<br/><small>Policy</small>"]:::neutral
    n704["The next generation<br/><small>Shipment</small>"]:::unknown
    n705["The repository on npm<br/><small>Shipment</small>"]:::held
    n706["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n707["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n708["The onboarding Trame takes from std<br/><small>Technical choice</small>"]:::unknown
    n709["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n710["On npm<br/><small>Shipment</small>"]:::unknown
    n711["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n712["Open the graph page<br/><small>Entry point</small>"]:::held
    n713["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n714["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n715["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n716["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n717["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n718["Trame's onboarding<br/><small>Function</small>"]:::held
    n719["The onboarding's steps, the graph's<br/><small>Repeal</small>"]:::neutral
    n720["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n721["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n722["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n723["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n724["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n725["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n726["How Trame's site is made<br/><small>Function</small>"]:::held
    n727["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n728["Who may act, as the roles give it<br/><small>Architecture decision</small>"]:::held
    n729["The roles, as the graph gives them on GitHub<br/><small>Function</small>"]:::held
    n730["Members kept in memory, in Trame's scenarios<br/><small>Technical choice</small>"]:::held
    n731["GitHub's members, on the machine<br/><small>Technical choice</small>"]:::held
    n732["Who holds which role, read from GitHub<br/><small>Check</small>"]:::held
    n733["The people left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n734["Who holds which role, as the graph gives it<br/><small>Shipment</small>"]:::held
    n735["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n736["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n737["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n738["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n739["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n740["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n741["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n742["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n743["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n744["Read who holds which role<br/><small>Entry point</small>"]:::held
    n745["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n746["The repository's projects<br/><small>Decision</small>"]:::neutral
    n747["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n748["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n749["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n750["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n751["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n752["libs/github joins the repository's projects<br/><small>Amendment</small>"]:::neutral
    n753["The workflows' shipments, named as nodes<br/><small>Amendment</small>"]:::neutral
    n754["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n755["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n756["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n757["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n758["The rights Trame's roles give on GitHub<br/><small>Decision</small>"]:::neutral
    n759["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n760["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n761["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n762["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n763["How the repository is set<br/><small>Policy</small>"]:::neutral
    n764["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n765["The repository's site<br/><small>Artefact</small>"]:::unknown
    n766["The way of the site<br/><small>Policy</small>"]:::neutral
    n767["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n768["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n769["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n770["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n771["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
    n772["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n773["Poselia apart from the site<br/><small>Repeal</small>"]:::neutral
    n774["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n775["What it states, published<br/><small>Obligation</small>"]:::neutral
    n776["The engine<br/><small>Artefact</small>"]:::unknown
    n777["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n778["Trame's repository<br/><small>Decision</small>"]:::neutral
    n779["Trame moved to an organization<br/><small>Amendment</small>"]:::neutral
    n780["Trame's onboarding, as its line says it<br/><small>Scenario</small>"]:::held
    n781["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n782["What Trame's site holds<br/><small>Decision</small>"]:::neutral
    n783["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n784["Every way, checked<br/><small>Technical choice</small>"]:::held
    n785["The key git signs with<br/><small>Technical choice</small>"]:::held
    n786["A measure recorded<br/><small>Function</small>"]:::held
    n787["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n788["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n789["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n790["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n791["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n792["Who a program is given<br/><small>Function</small>"]:::held
    n793["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n794["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n795["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n796["Ship only what holds<br/><small>Requirement</small>"]:::held
    n797["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n798["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n799["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n800["Source maps<br/><small>Standard</small>"]:::neutral
    n801["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n802["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n803["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n804["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n805["Checks of a body<br/><small>Function</small>"]:::held
    n806["Captures<br/><small>Standard</small>"]:::neutral
    n807["Categories of literals<br/><small>Decision</small>"]:::neutral
    n808["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n809["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n810["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n811["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n812["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n813["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n814["Attribute<br/><small>Syntax element</small>"]:::held
    n815["Comment<br/><small>Syntax element</small>"]:::held
    n816["Text<br/><small>Syntax element</small>"]:::held
    n817["HCL<br/><small>Standard</small>"]:::neutral
    n818["Value<br/><small>Syntax element</small>"]:::held
    n819["Module call<br/><small>Syntax element</small>"]:::held
    n820["Terraform<br/><small>Language</small>"]:::held
    n821["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n822["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n823["Terraform modules<br/><small>Standard</small>"]:::neutral
    n824["Terraform's types<br/><small>Standard</small>"]:::neutral
    n825["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n826["Names of a program<br/><small>Decision</small>"]:::neutral
    n827["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n636
  n1 -->|Approves| n642
  n2 -->|Approves| n696
  n3 -->|Approves| n697
  n4 -->|Approves| n695
  n5 -->|Approves| n736
  n6 -->|Approves| n737
  n7 -->|Approves| n748
  n8 -->|Approves| n749
  n9 -->|Approves| n750
  n10 -->|Approves| n751
  n11 -->|Approves| n747
  n12 -->|Approves| n110
  n13 -->|Approves| n111
  n14 -->|Approves| n770
  n15 -->|Approves| n769
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n427
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n427
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n427
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n419
  n58 -->|Depends on| n59
  n62 -->|Serves| n419
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n420
  n64 -->|Verifies| n146
  n64 -->|Verifies| n131
  n64 -->|In| n47
  n64 -->|Depends on| n146
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n165
  n64 -->|Depends on| n798
  n64 -->|Depends on| n65
  n64 -->|Depends on| n170
  n64 -->|Depends on| n273
  n66 -->|Verifies| n121
  n66 -->|Verifies| n200
  n66 -->|In| n47
  n66 -->|Depends on| n121
  n66 -->|Depends on| n37
  n66 -->|Depends on| n51
  n66 -->|Depends on| n46
  n66 -->|Depends on| n36
  n66 -->|Depends on| n34
  n66 -->|Depends on| n165
  n66 -->|Depends on| n22
  n66 -->|Depends on| n24
  n66 -->|Depends on| n170
  n66 -->|Depends on| n262
  n66 -->|Depends on| n67
  n66 -->|Depends on| n273
  n68 -->|Verifies| n121
  n68 -->|In| n47
  n68 -->|Depends on| n121
  n68 -->|Depends on| n37
  n68 -->|Depends on| n51
  n68 -->|Depends on| n46
  n68 -->|Depends on| n36
  n68 -->|Depends on| n34
  n68 -->|Depends on| n165
  n68 -->|Depends on| n22
  n68 -->|Depends on| n24
  n68 -->|Depends on| n170
  n68 -->|Depends on| n262
  n68 -->|Depends on| n67
  n68 -->|Depends on| n230
  n68 -->|Depends on| n263
  n68 -->|Depends on| n273
  n70 -->|Verifies| n146
  n70 -->|Verifies| n131
  n70 -->|In| n47
  n70 -->|Depends on| n146
  n70 -->|Depends on| n196
  n70 -->|Depends on| n19
  n70 -->|Depends on| n37
  n70 -->|Depends on| n51
  n70 -->|Depends on| n36
  n70 -->|Depends on| n34
  n70 -->|Depends on| n165
  n70 -->|Depends on| n798
  n70 -->|Depends on| n112
  n70 -->|Depends on| n71
  n70 -->|Depends on| n166
  n70 -->|Depends on| n170
  n70 -->|Depends on| n273
  n73 -->|Verifies| n813
  n73 -->|Verifies| n805
  n73 -->|Verifies| n372
  n73 -->|In| n47
  n73 -->|Depends on| n813
  n73 -->|Depends on| n805
  n73 -->|Depends on| n74
  n73 -->|Depends on| n266
  n73 -->|Depends on| n273
  n76 -->|Verifies| n333
  n76 -->|Verifies| n332
  n76 -->|In| n47
  n76 -->|Depends on| n21
  n76 -->|Depends on| n46
  n76 -->|Depends on| n170
  n76 -->|Depends on| n118
  n76 -->|Depends on| n272
  n76 -->|Depends on| n163
  n76 -->|Depends on| n273
  n77 -->|Verifies| n124
  n77 -->|Verifies| n125
  n77 -->|Verifies| n194
  n77 -->|Verifies| n827
  n77 -->|Verifies| n825
  n77 -->|Verifies| n234
  n77 -->|Verifies| n360
  n77 -->|In| n47
  n77 -->|Depends on| n124
  n77 -->|Depends on| n51
  n77 -->|Depends on| n46
  n77 -->|Depends on| n170
  n77 -->|Depends on| n165
  n77 -->|Depends on| n72
  n77 -->|Depends on| n160
  n77 -->|Depends on| n263
  n77 -->|Depends on| n273
  n78 -->|Verifies| n151
  n78 -->|In| n47
  n78 -->|Depends on| n151
  n78 -->|Depends on| n37
  n78 -->|Depends on| n51
  n78 -->|Depends on| n170
  n78 -->|Depends on| n72
  n78 -->|Depends on| n109
  n78 -->|Depends on| n273
  n79 -->|Verifies| n145
  n79 -->|In| n47
  n79 -->|Depends on| n145
  n79 -->|Depends on| n51
  n79 -->|Depends on| n46
  n79 -->|Depends on| n36
  n79 -->|Depends on| n34
  n79 -->|Depends on| n165
  n79 -->|Depends on| n170
  n79 -->|Depends on| n263
  n79 -->|Depends on| n273
  n80 -->|Verifies| n129
  n80 -->|Verifies| n217
  n80 -->|Verifies| n356
  n80 -->|Verifies| n177
  n80 -->|Verifies| n178
  n80 -->|Verifies| n182
  n80 -->|Verifies| n189
  n80 -->|Verifies| n184
  n80 -->|Verifies| n186
  n80 -->|Verifies| n187
  n80 -->|Verifies| n188
  n80 -->|Verifies| n185
  n80 -->|Verifies| n183
  n80 -->|In| n47
  n80 -->|Depends on| n129
  n80 -->|Depends on| n37
  n80 -->|Depends on| n46
  n80 -->|Depends on| n179
  n80 -->|Depends on| n170
  n80 -->|Depends on| n263
  n80 -->|Depends on| n273
  n81 -->|Verifies| n141
  n81 -->|Verifies| n214
  n81 -->|Verifies| n198
  n81 -->|Verifies| n225
  n81 -->|In| n47
  n81 -->|Depends on| n141
  n81 -->|Depends on| n170
  n81 -->|Depends on| n165
  n81 -->|Depends on| n273
  n82 -->|Verifies| n130
  n82 -->|Verifies| n793
  n82 -->|In| n47
  n82 -->|Depends on| n130
  n82 -->|Depends on| n793
  n82 -->|Depends on| n24
  n82 -->|Depends on| n36
  n82 -->|Depends on| n34
  n82 -->|Depends on| n165
  n82 -->|Depends on| n19
  n82 -->|Depends on| n65
  n82 -->|Depends on| n104
  n82 -->|Depends on| n273
  n83 -->|Verifies| n146
  n83 -->|Verifies| n131
  n83 -->|Verifies| n119
  n83 -->|In| n47
  n83 -->|Depends on| n146
  n83 -->|Depends on| n51
  n83 -->|Depends on| n36
  n83 -->|Depends on| n34
  n83 -->|Depends on| n165
  n83 -->|Depends on| n798
  n83 -->|Depends on| n104
  n83 -->|Depends on| n170
  n83 -->|Depends on| n273
  n84 -->|Verifies| n133
  n84 -->|In| n47
  n84 -->|Depends on| n133
  n84 -->|Depends on| n108
  n84 -->|Depends on| n273
  n85 -->|Verifies| n134
  n85 -->|In| n47
  n85 -->|Depends on| n134
  n85 -->|Depends on| n51
  n85 -->|Depends on| n170
  n85 -->|Depends on| n273
  n86 -->|Verifies| n196
  n86 -->|Verifies| n216
  n86 -->|In| n47
  n86 -->|Depends on| n196
  n86 -->|Depends on| n37
  n86 -->|Depends on| n36
  n86 -->|Depends on| n19
  n86 -->|Depends on| n112
  n86 -->|Depends on| n104
  n86 -->|Depends on| n793
  n86 -->|Depends on| n24
  n86 -->|Depends on| n273
  n87 -->|Verifies| n154
  n87 -->|In| n47
  n87 -->|Depends on| n154
  n87 -->|Depends on| n196
  n87 -->|Depends on| n224
  n87 -->|Depends on| n36
  n87 -->|Depends on| n46
  n87 -->|Depends on| n170
  n87 -->|Depends on| n263
  n87 -->|Depends on| n273
  n88 -->|Verifies| n127
  n88 -->|Verifies| n143
  n88 -->|Verifies| n135
  n88 -->|In| n47
  n88 -->|Depends on| n127
  n88 -->|Depends on| n135
  n88 -->|Depends on| n37
  n88 -->|Depends on| n46
  n88 -->|Depends on| n170
  n88 -->|Depends on| n104
  n88 -->|Depends on| n273
  n89 -->|Verifies| n149
  n89 -->|Verifies| n232
  n89 -->|Verifies| n326
  n89 -->|In| n47
  n89 -->|Depends on| n149
  n89 -->|Depends on| n37
  n89 -->|Depends on| n51
  n89 -->|Depends on| n46
  n89 -->|Depends on| n36
  n89 -->|Depends on| n34
  n89 -->|Depends on| n165
  n89 -->|Depends on| n112
  n89 -->|Depends on| n104
  n89 -->|Depends on| n170
  n89 -->|Depends on| n273
  n89 -->|Depends on| n798
  n90 -->|Verifies| n156
  n90 -->|Verifies| n348
  n90 -->|Verifies| n325
  n90 -->|Verifies| n341
  n90 -->|In| n47
  n90 -->|Depends on| n156
  n90 -->|Depends on| n37
  n90 -->|Depends on| n51
  n90 -->|Depends on| n22
  n90 -->|Depends on| n36
  n90 -->|Depends on| n34
  n90 -->|Depends on| n165
  n90 -->|Depends on| n112
  n90 -->|Depends on| n104
  n90 -->|Depends on| n170
  n90 -->|Depends on| n273
  n90 -->|Depends on| n164
  n90 -->|Depends on| n24
  n91 -->|Verifies| n139
  n91 -->|Verifies| n141
  n91 -->|Verifies| n203
  n91 -->|Verifies| n219
  n91 -->|Verifies| n786
  n91 -->|Verifies| n142
  n91 -->|Verifies| n196
  n91 -->|In| n47
  n91 -->|Depends on| n139
  n91 -->|Depends on| n141
  n91 -->|Depends on| n142
  n91 -->|Depends on| n16
  n91 -->|Depends on| n46
  n91 -->|Depends on| n37
  n91 -->|Depends on| n24
  n91 -->|Depends on| n22
  n91 -->|Depends on| n34
  n91 -->|Depends on| n165
  n91 -->|Depends on| n787
  n91 -->|Depends on| n170
  n91 -->|Depends on| n92
  n91 -->|Depends on| n273
  n93 -->|Verifies| n126
  n93 -->|Verifies| n342
  n93 -->|In| n47
  n93 -->|Depends on| n126
  n93 -->|Depends on| n37
  n93 -->|Depends on| n51
  n93 -->|Depends on| n46
  n93 -->|Depends on| n112
  n93 -->|Depends on| n170
  n93 -->|Depends on| n273
  n93 -->|Depends on| n291
  n94 -->|Verifies| n137
  n94 -->|Verifies| n212
  n94 -->|Verifies| n341
  n94 -->|Verifies| n741
  n94 -->|In| n47
  n94 -->|Depends on| n137
  n94 -->|Depends on| n212
  n94 -->|Depends on| n23
  n94 -->|Depends on| n22
  n94 -->|Depends on| n34
  n94 -->|Depends on| n36
  n94 -->|Depends on| n46
  n94 -->|Depends on| n161
  n94 -->|Depends on| n263
  n94 -->|Depends on| n273
  n95 -->|Verifies| n155
  n95 -->|Verifies| n348
  n95 -->|Verifies| n325
  n95 -->|In| n47
  n95 -->|Depends on| n155
  n95 -->|Depends on| n37
  n95 -->|Depends on| n51
  n95 -->|Depends on| n36
  n95 -->|Depends on| n34
  n95 -->|Depends on| n165
  n95 -->|Depends on| n112
  n95 -->|Depends on| n170
  n95 -->|Depends on| n273
  n96 -->|Verifies| n144
  n96 -->|In| n47
  n96 -->|Depends on| n144
  n96 -->|Depends on| n141
  n96 -->|Depends on| n170
  n96 -->|Depends on| n273
  n97 -->|Verifies| n128
  n97 -->|Verifies| n176
  n97 -->|In| n47
  n97 -->|Depends on| n128
  n97 -->|Depends on| n37
  n97 -->|Depends on| n51
  n97 -->|Depends on| n112
  n97 -->|Depends on| n104
  n97 -->|Depends on| n170
  n97 -->|Depends on| n273
  n98 -->|Verifies| n196
  n98 -->|In| n47
  n98 -->|Depends on| n196
  n98 -->|Depends on| n37
  n98 -->|Depends on| n36
  n98 -->|Depends on| n19
  n98 -->|Depends on| n112
  n98 -->|Depends on| n75
  n98 -->|Depends on| n273
  n99 -->|Verifies| n145
  n99 -->|Verifies| n210
  n99 -->|Verifies| n196
  n99 -->|In| n47
  n99 -->|Depends on| n145
  n99 -->|Depends on| n37
  n99 -->|Depends on| n51
  n99 -->|Depends on| n36
  n99 -->|Depends on| n34
  n99 -->|Depends on| n165
  n99 -->|Depends on| n170
  n99 -->|Depends on| n112
  n99 -->|Depends on| n75
  n99 -->|Depends on| n273
  n101 -->|Verifies| n792
  n101 -->|In| n47
  n101 -->|Depends on| n792
  n101 -->|Depends on| n100
  n101 -->|Depends on| n170
  n101 -->|Depends on| n273
  n102 -->|Verifies| n127
  n102 -->|Verifies| n143
  n102 -->|Verifies| n135
  n102 -->|Verifies| n150
  n102 -->|In| n47
  n102 -->|Depends on| n127
  n102 -->|Depends on| n135
  n102 -->|Depends on| n143
  n102 -->|Depends on| n141
  n102 -->|Depends on| n37
  n102 -->|Depends on| n46
  n102 -->|Depends on| n170
  n102 -->|Depends on| n104
  n102 -->|Depends on| n263
  n102 -->|Depends on| n273
  n103 -->|Verifies| n136
  n103 -->|Verifies| n120
  n103 -->|Verifies| n153
  n103 -->|In| n47
  n103 -->|Depends on| n136
  n103 -->|Depends on| n37
  n103 -->|Depends on| n51
  n103 -->|Depends on| n36
  n103 -->|Depends on| n34
  n103 -->|Depends on| n168
  n103 -->|Depends on| n104
  n103 -->|Depends on| n170
  n103 -->|Depends on| n273
  n103 -->|Depends on| n173
  n103 -->|Depends on| n165
  n105 -->|Verifies| n136
  n105 -->|Verifies| n147
  n105 -->|Verifies| n153
  n105 -->|In| n47
  n105 -->|Depends on| n136
  n105 -->|Depends on| n37
  n105 -->|Depends on| n51
  n105 -->|Depends on| n36
  n105 -->|Depends on| n34
  n105 -->|Depends on| n165
  n105 -->|Depends on| n112
  n105 -->|Depends on| n104
  n105 -->|Depends on| n168
  n105 -->|Depends on| n230
  n105 -->|Depends on| n170
  n105 -->|Depends on| n273
  n105 -->|Depends on| n164
  n105 -->|Depends on| n173
  n106 -->|Verifies| n145
  n106 -->|Verifies| n210
  n106 -->|In| n47
  n106 -->|Depends on| n145
  n106 -->|Depends on| n24
  n106 -->|Depends on| n22
  n106 -->|Depends on| n46
  n106 -->|Depends on| n36
  n106 -->|Depends on| n34
  n106 -->|Depends on| n165
  n106 -->|Depends on| n170
  n106 -->|Depends on| n218
  n106 -->|Depends on| n69
  n106 -->|Depends on| n271
  n106 -->|Depends on| n273
  n107 -->|Verifies| n148
  n107 -->|Verifies| n326
  n107 -->|In| n47
  n107 -->|Depends on| n148
  n107 -->|Depends on| n37
  n107 -->|Depends on| n51
  n107 -->|Depends on| n170
  n107 -->|Depends on| n273
  n107 -->|Depends on| n164
  n107 -->|Depends on| n104
  n110 -->|Amends| n112
  n111 -->|Amends| n104
  n113 -->|Verifies| n152
  n113 -->|Verifies| n146
  n113 -->|Verifies| n131
  n113 -->|Verifies| n793
  n113 -->|Verifies| n132
  n113 -->|Verifies| n220
  n113 -->|Verifies| n795
  n113 -->|Verifies| n334
  n113 -->|Verifies| n200
  n113 -->|In| n47
  n113 -->|Depends on| n152
  n113 -->|Depends on| n146
  n113 -->|Depends on| n37
  n113 -->|Depends on| n51
  n113 -->|Depends on| n46
  n113 -->|Depends on| n36
  n113 -->|Depends on| n34
  n113 -->|Depends on| n23
  n113 -->|Depends on| n24
  n113 -->|Depends on| n196
  n113 -->|Depends on| n19
  n113 -->|Depends on| n264
  n113 -->|Depends on| n165
  n113 -->|Depends on| n798
  n113 -->|Depends on| n112
  n113 -->|Depends on| n104
  n113 -->|Depends on| n170
  n113 -->|Depends on| n273
  n114 -->|Verifies| n152
  n114 -->|Verifies| n220
  n114 -->|In| n47
  n114 -->|Depends on| n152
  n114 -->|Depends on| n37
  n114 -->|Depends on| n46
  n114 -->|Depends on| n36
  n114 -->|Depends on| n34
  n114 -->|Depends on| n23
  n114 -->|Depends on| n24
  n114 -->|Depends on| n196
  n114 -->|Depends on| n19
  n114 -->|Depends on| n220
  n114 -->|Depends on| n263
  n114 -->|Depends on| n165
  n114 -->|Depends on| n798
  n114 -->|Depends on| n112
  n114 -->|Depends on| n104
  n114 -->|Depends on| n170
  n114 -->|Depends on| n273
  n115 -->|Verifies| n821
  n115 -->|In| n47
  n115 -->|Depends on| n813
  n115 -->|Depends on| n820
  n115 -->|Depends on| n821
  n115 -->|Depends on| n116
  n115 -->|Depends on| n273
  n117 -->|Verifies| n122
  n117 -->|Verifies| n123
  n117 -->|Verifies| n323
  n117 -->|In| n47
  n117 -->|Depends on| n122
  n117 -->|Depends on| n51
  n117 -->|Depends on| n36
  n117 -->|Depends on| n34
  n117 -->|Depends on| n170
  n117 -->|Depends on| n69
  n117 -->|Depends on| n273
  n119 -->|Serves| n796
  n120 -->|Serves| n419
  n120 -->|Depends on| n226
  n120 -->|Depends on| n263
  n121 -->|Serves| n419
  n121 -->|Part of| n48
  n121 -->|Depends on| n141
  n121 -->|Depends on| n200
  n121 -->|Depends on| n170
  n121 -->|Depends on| n165
  n121 -->|Depends on| n229
  n121 -->|Depends on| n227
  n121 -->|Depends on| n320
  n121 -->|Depends on| n362
  n121 -->|Depends on| n171
  n121 -->|Depends on| n38
  n121 -->|Depends on| n23
  n121 -->|Depends on| n22
  n121 -->|Depends on| n24
  n121 -->|Depends on| n34
  n121 -->|Depends on| n25
  n121 -->|Depends on| n201
  n121 -->|Depends on| n45
  n121 -->|Depends on| n263
  n121 -->|Depends on| n262
  n121 -->|Depends on| n230
  n121 -->|Depends on| n231
  n121 -->|Depends on| n233
  n121 -->|Depends on| n232
  n121 -->|Depends on| n19
  n121 -->|Depends on| n216
  n121 -->|Depends on| n164
  n121 -->|Depends on| n234
  n121 -->|Depends on| n168
  n122 -->|Serves| n426
  n122 -->|Part of| n48
  n122 -->|Depends on| n141
  n122 -->|Depends on| n123
  n122 -->|Depends on| n16
  n122 -->|Depends on| n45
  n122 -->|Depends on| n263
  n123 -->|Serves| n426
  n123 -->|Depends on| n141
  n123 -->|Depends on| n211
  n123 -->|Depends on| n35
  n123 -->|Depends on| n218
  n123 -->|Depends on| n216
  n123 -->|Depends on| n165
  n123 -->|Depends on| n34
  n123 -->|Depends on| n263
  n123 -->|Depends on| n157
  n124 -->|Serves| n419
  n124 -->|Part of| n48
  n124 -->|Depends on| n141
  n124 -->|Depends on| n125
  n124 -->|Depends on| n24
  n124 -->|Depends on| n34
  n124 -->|Depends on| n45
  n124 -->|Depends on| n263
  n125 -->|Serves| n419
  n125 -->|Depends on| n141
  n125 -->|Depends on| n194
  n125 -->|Depends on| n263
  n126 -->|Serves| n426
  n126 -->|Part of| n48
  n126 -->|Depends on| n141
  n126 -->|Depends on| n33
  n126 -->|Depends on| n291
  n126 -->|Depends on| n165
  n126 -->|Depends on| n22
  n126 -->|Depends on| n24
  n126 -->|Depends on| n34
  n126 -->|Depends on| n299
  n126 -->|Depends on| n45
  n126 -->|Depends on| n263
  n127 -->|Serves| n419
  n127 -->|Part of| n48
  n127 -->|Depends on| n170
  n127 -->|Depends on| n141
  n127 -->|Depends on| n150
  n127 -->|Depends on| n196
  n127 -->|Depends on| n224
  n127 -->|Depends on| n125
  n127 -->|Depends on| n143
  n127 -->|Depends on| n24
  n127 -->|Depends on| n34
  n127 -->|Depends on| n36
  n127 -->|Depends on| n45
  n127 -->|Depends on| n263
  n127 -->|Depends on| n16
  n127 -->|Depends on| n144
  n127 -->|Depends on| n142
  n128 -->|Serves| n419
  n128 -->|Part of| n48
  n128 -->|Depends on| n141
  n128 -->|Depends on| n194
  n128 -->|Depends on| n125
  n128 -->|Depends on| n18
  n128 -->|Depends on| n176
  n128 -->|Depends on| n302
  n128 -->|Depends on| n175
  n128 -->|Depends on| n22
  n128 -->|Depends on| n24
  n128 -->|Depends on| n34
  n128 -->|Depends on| n45
  n128 -->|Depends on| n263
  n129 -->|Serves| n419
  n129 -->|Part of| n48
  n129 -->|Depends on| n141
  n129 -->|Depends on| n180
  n129 -->|Depends on| n45
  n129 -->|Depends on| n263
  n129 -->|Depends on| n120
  n130 -->|Serves| n796
  n130 -->|Depends on| n793
  n130 -->|Depends on| n22
  n130 -->|Depends on| n34
  n130 -->|Depends on| n263
  n131 -->|Serves| n796
  n131 -->|Depends on| n170
  n131 -->|Depends on| n166
  n131 -->|Depends on| n793
  n131 -->|Depends on| n119
  n131 -->|Depends on| n263
  n132 -->|Serves| n419
  n132 -->|Depends on| n120
  n132 -->|Depends on| n263
  n133 -->|Serves| n419
  n133 -->|Depends on| n50
  n134 -->|Serves| n419
  n134 -->|Part of| n48
  n134 -->|Depends on| n141
  n134 -->|Depends on| n133
  n134 -->|Depends on| n22
  n134 -->|Depends on| n24
  n134 -->|Depends on| n34
  n134 -->|Depends on| n45
  n134 -->|Depends on| n170
  n134 -->|Depends on| n263
  n135 -->|Serves| n419
  n135 -->|Part of| n48
  n135 -->|Depends on| n141
  n135 -->|Depends on| n143
  n135 -->|Depends on| n224
  n135 -->|Depends on| n45
  n135 -->|Depends on| n263
  n136 -->|Serves| n426
  n136 -->|Part of| n48
  n136 -->|Depends on| n141
  n136 -->|Depends on| n165
  n136 -->|Depends on| n216
  n136 -->|Depends on| n35
  n136 -->|Depends on| n168
  n136 -->|Depends on| n230
  n136 -->|Depends on| n22
  n136 -->|Depends on| n24
  n136 -->|Depends on| n34
  n136 -->|Depends on| n45
  n136 -->|Depends on| n263
  n136 -->|Depends on| n36
  n136 -->|Depends on| n170
  n136 -->|Depends on| n147
  n136 -->|Depends on| n164
  n136 -->|Depends on| n120
  n136 -->|Depends on| n143
  n136 -->|Depends on| n153
  n136 -->|Depends on| n200
  n137 -->|Serves| n426
  n137 -->|Part of| n48
  n137 -->|Depends on| n141
  n137 -->|Depends on| n212
  n137 -->|Depends on| n32
  n137 -->|Depends on| n22
  n137 -->|Depends on| n34
  n137 -->|Depends on| n45
  n137 -->|Depends on| n263
  n138 -->|Serves| n426
  n138 -->|Applied by| n212
  n138 -->|Applied by| n137
  n139 -->|Serves| n419
  n139 -->|Part of| n48
  n139 -->|Depends on| n141
  n139 -->|Depends on| n20
  n139 -->|Depends on| n45
  n140 -->|Serves| n427
  n140 -->|Applied by| n139
  n140 -->|Applied by| n203
  n140 -->|Applied by| n786
  n140 -->|Applied by| n787
  n141 -->|Serves| n419
  n141 -->|Depends on| n170
  n141 -->|Depends on| n196
  n141 -->|Depends on| n195
  n141 -->|Depends on| n208
  n141 -->|Depends on| n224
  n141 -->|Depends on| n210
  n141 -->|Depends on| n45
  n141 -->|Depends on| n36
  n141 -->|Depends on| n19
  n141 -->|Depends on| n424
  n141 -->|Depends on| n263
  n141 -->|Depends on| n165
  n141 -->|Depends on| n218
  n141 -->|Depends on| n143
  n141 -->|Depends on| n163
  n141 -->|Depends on| n211
  n141 -->|Depends on| n34
  n141 -->|Depends on| n22
  n141 -->|Depends on| n813
  n141 -->|Depends on| n214
  n141 -->|Depends on| n198
  n141 -->|Depends on| n203
  n141 -->|Depends on| n225
  n141 -->|Depends on| n216
  n142 -->|Serves| n419
  n142 -->|Depends on| n123
  n142 -->|Depends on| n131
  n142 -->|Depends on| n130
  n142 -->|Depends on| n793
  n142 -->|Depends on| n786
  n142 -->|Depends on| n132
  n142 -->|Depends on| n34
  n143 -->|Serves| n419
  n143 -->|Depends on| n226
  n143 -->|Depends on| n263
  n144 -->|Serves| n419
  n144 -->|Depends on| n304
  n144 -->|Depends on| n125
  n144 -->|Depends on| n194
  n144 -->|Depends on| n18
  n144 -->|Depends on| n176
  n144 -->|Depends on| n302
  n144 -->|Depends on| n34
  n144 -->|Depends on| n263
  n145 -->|Serves| n426
  n145 -->|Part of| n48
  n145 -->|Depends on| n141
  n145 -->|Depends on| n210
  n145 -->|Depends on| n24
  n145 -->|Depends on| n45
  n145 -->|Depends on| n263
  n146 -->|Serves| n796
  n146 -->|Part of| n48
  n146 -->|Depends on| n141
  n146 -->|Depends on| n131
  n146 -->|Depends on| n793
  n146 -->|Depends on| n132
  n146 -->|Depends on| n24
  n146 -->|Depends on| n34
  n146 -->|Depends on| n45
  n146 -->|Depends on| n263
  n147 -->|Serves| n426
  n148 -->|Serves| n426
  n148 -->|Part of| n48
  n148 -->|Depends on| n141
  n148 -->|Depends on| n165
  n148 -->|Depends on| n216
  n148 -->|Depends on| n164
  n148 -->|Depends on| n22
  n148 -->|Depends on| n23
  n148 -->|Depends on| n34
  n148 -->|Depends on| n45
  n148 -->|Depends on| n263
  n149 -->|Serves| n426
  n149 -->|Part of| n48
  n149 -->|Depends on| n141
  n149 -->|Depends on| n165
  n149 -->|Depends on| n216
  n149 -->|Depends on| n211
  n149 -->|Depends on| n260
  n149 -->|Depends on| n259
  n149 -->|Depends on| n233
  n149 -->|Depends on| n232
  n149 -->|Depends on| n22
  n149 -->|Depends on| n24
  n149 -->|Depends on| n23
  n149 -->|Depends on| n34
  n149 -->|Depends on| n25
  n149 -->|Depends on| n201
  n149 -->|Depends on| n19
  n149 -->|Depends on| n45
  n149 -->|Depends on| n263
  n149 -->|Depends on| n262
  n149 -->|Depends on| n234
  n149 -->|Depends on| n152
  n149 -->|Depends on| n170
  n150 -->|Serves| n419
  n150 -->|Depends on| n141
  n150 -->|Depends on| n224
  n150 -->|Depends on| n45
  n151 -->|Serves| n419
  n151 -->|Part of| n48
  n151 -->|Depends on| n124
  n151 -->|Depends on| n36
  n152 -->|Serves| n796
  n152 -->|Part of| n48
  n152 -->|Depends on| n170
  n152 -->|Depends on| n141
  n152 -->|Depends on| n128
  n152 -->|Depends on| n194
  n152 -->|Depends on| n125
  n152 -->|Depends on| n793
  n152 -->|Depends on| n132
  n152 -->|Depends on| n795
  n152 -->|Depends on| n119
  n152 -->|Depends on| n796
  n152 -->|Depends on| n18
  n152 -->|Depends on| n176
  n152 -->|Depends on| n791
  n152 -->|Depends on| n36
  n152 -->|Depends on| n143
  n152 -->|Depends on| n22
  n152 -->|Depends on| n24
  n152 -->|Depends on| n34
  n152 -->|Depends on| n45
  n152 -->|Depends on| n200
  n152 -->|Depends on| n263
  n152 -->|Depends on| n144
  n152 -->|Depends on| n813
  n152 -->|Depends on| n792
  n152 -->|Depends on| n142
  n152 -->|Depends on| n16
  n153 -->|Serves| n426
  n153 -->|Depends on| n173
  n153 -->|Depends on| n168
  n153 -->|Depends on| n165
  n153 -->|Depends on| n216
  n153 -->|Depends on| n147
  n153 -->|Depends on| n22
  n153 -->|Depends on| n34
  n153 -->|Depends on| n263
  n154 -->|Serves| n419
  n154 -->|Part of| n48
  n154 -->|Depends on| n141
  n154 -->|Depends on| n196
  n154 -->|Depends on| n224
  n154 -->|Depends on| n208
  n154 -->|Depends on| n45
  n154 -->|Depends on| n263
  n155 -->|Serves| n426
  n155 -->|Part of| n48
  n155 -->|Depends on| n141
  n155 -->|Depends on| n22
  n155 -->|Depends on| n24
  n155 -->|Depends on| n34
  n155 -->|Depends on| n299
  n155 -->|Depends on| n36
  n155 -->|Depends on| n170
  n155 -->|Depends on| n45
  n155 -->|Depends on| n263
  n156 -->|Serves| n426
  n156 -->|Part of| n48
  n156 -->|Depends on| n141
  n156 -->|Depends on| n165
  n156 -->|Depends on| n216
  n156 -->|Depends on| n22
  n156 -->|Depends on| n24
  n156 -->|Depends on| n164
  n156 -->|Depends on| n35
  n156 -->|Depends on| n230
  n156 -->|Depends on| n34
  n156 -->|Depends on| n32
  n156 -->|Depends on| n290
  n156 -->|Depends on| n45
  n156 -->|Depends on| n263
  n156 -->|Depends on| n36
  n156 -->|Depends on| n170
  n156 -->|Depends on| n223
  n162 -->|Amends| n163
  n176 -->|Serves| n419
  n176 -->|Depends on| n30
  n176 -->|Depends on| n174
  n177 -->|Serves| n419
  n177 -->|Depends on| n263
  n178 -->|Implements| n180
  n178 -->|Depends on| n19
  n178 -->|Depends on| n177
  n178 -->|Depends on| n263
  n181 -->|Chooses| n178
  n181 -->|Chooses| n182
  n181 -->|Chooses| n189
  n181 -->|Chooses| n184
  n181 -->|Chooses| n186
  n181 -->|Chooses| n187
  n181 -->|Chooses| n188
  n181 -->|Chooses| n185
  n181 -->|Chooses| n183
  n181 -->|In| n29
  n181 -->|In| n47
  n182 -->|Implements| n180
  n182 -->|Depends on| n23
  n182 -->|Depends on| n22
  n182 -->|Depends on| n24
  n182 -->|Depends on| n34
  n182 -->|Depends on| n179
  n182 -->|Depends on| n177
  n182 -->|Depends on| n263
  n183 -->|Implements| n180
  n183 -->|Depends on| n23
  n183 -->|Depends on| n22
  n183 -->|Depends on| n24
  n183 -->|Depends on| n32
  n183 -->|Depends on| n165
  n183 -->|Depends on| n34
  n183 -->|Depends on| n177
  n183 -->|Depends on| n263
  n184 -->|Implements| n180
  n184 -->|Depends on| n23
  n184 -->|Depends on| n24
  n184 -->|Depends on| n38
  n184 -->|Depends on| n34
  n184 -->|Depends on| n179
  n184 -->|Depends on| n177
  n184 -->|Depends on| n263
  n185 -->|Implements| n180
  n185 -->|Depends on| n33
  n185 -->|Depends on| n36
  n185 -->|Depends on| n177
  n185 -->|Depends on| n263
  n186 -->|Implements| n180
  n186 -->|Depends on| n23
  n186 -->|Depends on| n24
  n186 -->|Depends on| n27
  n186 -->|Depends on| n34
  n186 -->|Depends on| n179
  n186 -->|Depends on| n177
  n186 -->|Depends on| n263
  n187 -->|Implements| n180
  n187 -->|Depends on| n177
  n187 -->|Depends on| n263
  n188 -->|Implements| n180
  n188 -->|Depends on| n19
  n188 -->|Depends on| n179
  n188 -->|Depends on| n177
  n188 -->|Depends on| n263
  n189 -->|Implements| n180
  n189 -->|Depends on| n23
  n189 -->|Depends on| n24
  n189 -->|Depends on| n36
  n189 -->|Depends on| n34
  n189 -->|Depends on| n179
  n189 -->|Depends on| n177
  n189 -->|Depends on| n263
  n190 -->|In| n29
  n190 -->|In| n43
  n190 -->|In| n47
  n190 -->|In| n17
  n190 -->|Serves| n426
  n192 -->|Serves| n426
  n192 -->|Applied by| n190
  n192 -->|Applied by| n269
  n193 -->|Serves| n426
  n194 -->|Serves| n419
  n194 -->|Depends on| n170
  n194 -->|Depends on| n165
  n194 -->|Depends on| n34
  n194 -->|Depends on| n226
  n194 -->|Depends on| n35
  n194 -->|Depends on| n234
  n194 -->|Depends on| n264
  n194 -->|Depends on| n164
  n195 -->|Serves| n419
  n195 -->|Depends on| n158
  n195 -->|Depends on| n215
  n195 -->|Depends on| n218
  n195 -->|Depends on| n35
  n195 -->|Depends on| n165
  n195 -->|Depends on| n274
  n195 -->|Depends on| n220
  n195 -->|Depends on| n170
  n195 -->|Depends on| n166
  n196 -->|Serves| n419
  n196 -->|Depends on| n165
  n196 -->|Depends on| n424
  n196 -->|Depends on| n197
  n196 -->|Depends on| n218
  n196 -->|Depends on| n215
  n196 -->|Depends on| n30
  n196 -->|Depends on| n22
  n196 -->|Depends on| n34
  n196 -->|Depends on| n221
  n196 -->|Depends on| n216
  n196 -->|Depends on| n205
  n196 -->|Depends on| n226
  n196 -->|Depends on| n234
  n196 -->|Depends on| n35
  n196 -->|Depends on| n264
  n196 -->|Depends on| n202
  n196 -->|Depends on| n200
  n196 -->|Depends on| n27
  n196 -->|Depends on| n206
  n196 -->|Depends on| n804
  n196 -->|Depends on| n803
  n196 -->|Depends on| n806
  n196 -->|Depends on| n52
  n196 -->|Depends on| n53
  n196 -->|Depends on| n20
  n197 -->|Serves| n419
  n198 -->|Serves| n419
  n198 -->|Depends on| n170
  n198 -->|Depends on| n219
  n198 -->|Depends on| n19
  n198 -->|Depends on| n271
  n200 -->|Serves| n419
  n200 -->|Depends on| n165
  n200 -->|Depends on| n229
  n200 -->|Depends on| n216
  n200 -->|Depends on| n22
  n200 -->|Depends on| n34
  n200 -->|Depends on| n25
  n200 -->|Depends on| n201
  n202 -->|Serves| n419
  n203 -->|Serves| n419
  n203 -->|Depends on| n170
  n203 -->|Depends on| n219
  n203 -->|Depends on| n271
  n204 -->|Serves| n419
  n205 -->|Serves| n419
  n205 -->|Depends on| n35
  n205 -->|Depends on| n264
  n205 -->|Depends on| n215
  n205 -->|Depends on| n218
  n205 -->|Depends on| n191
  n205 -->|Depends on| n204
  n205 -->|Depends on| n428
  n205 -->|Depends on| n165
  n205 -->|Depends on| n299
  n205 -->|Depends on| n193
  n205 -->|Depends on| n202
  n206 -->|Serves| n419
  n206 -->|Depends on| n424
  n206 -->|Depends on| n264
  n208 -->|Serves| n419
  n208 -->|Depends on| n26
  n208 -->|Depends on| n234
  n208 -->|Depends on| n167
  n208 -->|Depends on| n165
  n208 -->|Depends on| n421
  n208 -->|Depends on| n418
  n208 -->|Depends on| n204
  n208 -->|Depends on| n422
  n208 -->|Depends on| n423
  n208 -->|Depends on| n218
  n208 -->|Depends on| n22
  n208 -->|Depends on| n34
  n208 -->|Depends on| n216
  n208 -->|Depends on| n205
  n208 -->|Depends on| n35
  n208 -->|Depends on| n164
  n208 -->|Depends on| n270
  n208 -->|Depends on| n242
  n208 -->|Depends on| n236
  n208 -->|Depends on| n238
  n208 -->|Depends on| n246
  n208 -->|Depends on| n255
  n208 -->|Depends on| n252
  n208 -->|Depends on| n250
  n208 -->|Depends on| n240
  n209 -->|Serves| n254
  n209 -->|Applied by| n208
  n209 -->|Applied by| n224
  n210 -->|Serves| n426
  n210 -->|Depends on| n165
  n210 -->|Depends on| n218
  n210 -->|Depends on| n22
  n210 -->|Depends on| n34
  n210 -->|Depends on| n35
  n210 -->|Depends on| n271
  n211 -->|Serves| n426
  n211 -->|Depends on| n215
  n211 -->|Depends on| n35
  n211 -->|Depends on| n271
  n212 -->|Serves| n419
  n212 -->|Depends on| n216
  n212 -->|Depends on| n22
  n212 -->|Depends on| n34
  n212 -->|Depends on| n165
  n212 -->|Depends on| n39
  n214 -->|Serves| n419
  n214 -->|Depends on| n165
  n214 -->|Depends on| n417
  n214 -->|Depends on| n213
  n214 -->|Depends on| n19
  n214 -->|Depends on| n211
  n214 -->|Depends on| n224
  n214 -->|Depends on| n269
  n215 -->|Serves| n419
  n215 -->|Depends on| n802
  n216 -->|Serves| n419
  n216 -->|Depends on| n165
  n216 -->|Depends on| n22
  n216 -->|Depends on| n34
  n216 -->|Depends on| n230
  n216 -->|Depends on| n35
  n216 -->|Depends on| n164
  n217 -->|Serves| n419
  n217 -->|Implements| n27
  n217 -->|Depends on| n22
  n217 -->|Depends on| n34
  n217 -->|Depends on| n25
  n217 -->|Depends on| n207
  n217 -->|Depends on| n42
  n218 -->|Serves| n419
  n218 -->|Depends on| n257
  n219 -->|Serves| n419
  n219 -->|Depends on| n36
  n220 -->|Serves| n419
  n220 -->|Depends on| n263
  n221 -->|Serves| n419
  n221 -->|Depends on| n218
  n221 -->|Depends on| n223
  n221 -->|Depends on| n50
  n221 -->|Depends on| n49
  n221 -->|Depends on| n26
  n221 -->|Depends on| n40
  n221 -->|Depends on| n25
  n221 -->|Depends on| n34
  n221 -->|Depends on| n215
  n221 -->|Depends on| n159
  n221 -->|Depends on| n264
  n221 -->|Depends on| n167
  n221 -->|Depends on| n35
  n222 -->|Serves| n426
  n222 -->|Applied by| n205
  n222 -->|Applied by| n224
  n224 -->|Serves| n419
  n224 -->|Depends on| n234
  n224 -->|Depends on| n158
  n224 -->|Depends on| n172
  n224 -->|Depends on| n165
  n224 -->|Depends on| n30
  n224 -->|Depends on| n22
  n224 -->|Depends on| n34
  n224 -->|Depends on| n35
  n224 -->|Depends on| n216
  n224 -->|Depends on| n271
  n224 -->|Depends on| n274
  n224 -->|Depends on| n244
  n224 -->|Depends on| n236
  n224 -->|Depends on| n252
  n224 -->|Depends on| n248
  n225 -->|Serves| n419
  n225 -->|Depends on| n22
  n225 -->|Depends on| n34
  n225 -->|Depends on| n165
  n225 -->|Depends on| n216
  n225 -->|Depends on| n199
  n226 -->|Serves| n419
  n226 -->|Depends on| n169
  n226 -->|Depends on| n165
  n226 -->|Depends on| n34
  n226 -->|Depends on| n35
  n226 -->|Depends on| n234
  n226 -->|Depends on| n264
  n226 -->|Depends on| n202
  n227 -->|Refines| n419
  n228 -->|Accepts| n227
  n232 -->|Serves| n419
  n232 -->|Depends on| n233
  n234 -->|Serves| n419
  n234 -->|Depends on| n813
  n234 -->|Depends on| n805
  n234 -->|Depends on| n827
  n234 -->|Depends on| n820
  n234 -->|Depends on| n823
  n234 -->|Depends on| n825
  n234 -->|Depends on| n821
  n234 -->|Depends on| n30
  n234 -->|Depends on| n22
  n234 -->|Depends on| n34
  n234 -->|Depends on| n266
  n235 -->|Serves| n419
  n235 -->|Applied by| n234
  n236 -->|Refines| n254
  n237 -->|Accepts| n236
  n238 -->|Refines| n254
  n239 -->|Accepts| n238
  n240 -->|Refines| n254
  n241 -->|Accepts| n240
  n242 -->|Refines| n254
  n243 -->|Accepts| n242
  n244 -->|Refines| n254
  n245 -->|Accepts| n244
  n246 -->|Refines| n254
  n247 -->|Accepts| n246
  n248 -->|Refines| n254
  n249 -->|Accepts| n248
  n250 -->|Refines| n252
  n250 -->|Depends on| n252
  n251 -->|Accepts| n250
  n252 -->|Refines| n254
  n253 -->|Accepts| n252
  n255 -->|Refines| n254
  n256 -->|Accepts| n255
  n257 -->|Refines| n429
  n258 -->|Accepts| n257
  n260 -->|Refines| n429
  n261 -->|Accepts| n260
  n262 -->|Written in| n269
  n262 -->|Depends on| n269
  n263 -->|Written in| n269
  n263 -->|Depends on| n269
  n264 -->|Written in| n269
  n264 -->|Depends on| n269
  n265 -->|Serves| n426
  n265 -->|Applied by| n264
  n265 -->|Applied by| n274
  n265 -->|Applied by| n263
  n265 -->|Applied by| n273
  n265 -->|Applied by| n262
  n266 -->|Written in| n269
  n267 -->|Written in| n269
  n268 -->|Written in| n269
  n270 -->|Written in| n269
  n271 -->|Written in| n269
  n272 -->|Written in| n269
  n273 -->|Written in| n269
  n273 -->|Depends on| n269
  n274 -->|Written in| n269
  n274 -->|Depends on| n269
  n275 -->|Written in| n269
  n277 -->|Serves| n426
  n279 -->|Serves| n426
  n281 -->|Serves| n426
  n282 -->|Serves| n426
  n285 -->|Serves| n426
  n286 -->|Serves| n426
  n288 -->|Serves| n426
  n289 -->|Serves| n426
  n290 -->|Serves| n426
  n292 -->|Serves| n426
  n293 -->|Serves| n426
  n294 -->|Serves| n426
  n299 -->|Serves| n426
  n303 -->|In| n29
  n303 -->|In| n47
  n303 -->|Serves| n420
  n305 -->|Serves| n419
  n305 -->|Applied by| n303
  n306 -->|Depends on| n165
  n307 -->|Chooses| n323
  n307 -->|In| n29
  n307 -->|In| n47
  n307 -->|Serves| n420
  n308 -->|Implements| n49
  n308 -->|Uses| n298
  n308 -->|Uses| n287
  n308 -->|Depends on| n215
  n308 -->|Depends on| n34
  n309 -->|Implements| n49
  n309 -->|Depends on| n50
  n309 -->|Depends on| n215
  n310 -->|Chooses| n353
  n310 -->|In| n29
  n310 -->|In| n47
  n310 -->|Serves| n420
  n311 -->|Implements| n22
  n312 -->|Implements| n23
  n313 -->|Implements| n24
  n314 -->|Chooses| n325
  n314 -->|Chooses| n326
  n314 -->|In| n29
  n316 -->|Chooses| n365
  n316 -->|In| n29
  n316 -->|In| n47
  n316 -->|Serves| n420
  n317 -->|Implements| n18
  n317 -->|Uses| n280
  n318 -->|Chooses| n317
  n318 -->|In| n29
  n318 -->|In| n47
  n318 -->|Serves| n420
  n319 -->|Implements| n36
  n319 -->|Implements| n38
  n319 -->|Implements| n37
  n319 -->|Depends on| n320
  n319 -->|Depends on| n34
  n319 -->|Depends on| n170
  n319 -->|Depends on| n272
  n321 -->|Chooses| n330
  n321 -->|Chooses| n341
  n321 -->|In| n47
  n321 -->|Serves| n420
  n322 -->|Chooses| n332
  n322 -->|Chooses| n360
  n322 -->|Chooses| n342
  n322 -->|Chooses| n319
  n322 -->|In| n47
  n322 -->|Serves| n420
  n323 -->|Implements| n16
  n323 -->|Depends on| n22
  n323 -->|Depends on| n24
  n325 -->|Depends on| n23
  n325 -->|Depends on| n24
  n325 -->|Depends on| n22
  n325 -->|Depends on| n34
  n326 -->|Depends on| n23
  n326 -->|Depends on| n24
  n326 -->|Depends on| n22
  n326 -->|Depends on| n34
  n326 -->|Depends on| n327
  n326 -->|Depends on| n165
  n328 -->|Chooses| n371
  n328 -->|In| n29
  n328 -->|In| n47
  n329 -->|Serves| n420
  n329 -->|Applied by| n371
  n329 -->|Applied by| n328
  n330 -->|Implements| n22
  n330 -->|Implements| n24
  n330 -->|Implements| n23
  n330 -->|Implements| n51
  n330 -->|Depends on| n34
  n330 -->|Depends on| n331
  n330 -->|Depends on| n272
  n332 -->|Implements| n45
  n332 -->|Implements| n46
  n332 -->|Depends on| n324
  n332 -->|Depends on| n272
  n333 -->|Implements| n21
  n333 -->|Depends on| n45
  n333 -->|Depends on| n170
  n333 -->|Depends on| n163
  n333 -->|Depends on| n272
  n334 -->|Implements| n25
  n335 -->|Chooses| n311
  n335 -->|Chooses| n313
  n335 -->|Chooses| n312
  n335 -->|Chooses| n338
  n335 -->|Chooses| n339
  n335 -->|Chooses| n340
  n335 -->|Chooses| n361
  n335 -->|Chooses| n345
  n335 -->|Chooses| n343
  n335 -->|In| n29
  n335 -->|Serves| n420
  n336 -->|Implements| n34
  n337 -->|Chooses| n336
  n337 -->|Chooses| n334
  n337 -->|Chooses| n333
  n337 -->|Chooses| n354
  n337 -->|In| n29
  n337 -->|In| n47
  n337 -->|Serves| n420
  n338 -->|Implements| n36
  n338 -->|Depends on| n370
  n338 -->|Depends on| n171
  n339 -->|Implements| n38
  n339 -->|Depends on| n370
  n340 -->|Implements| n45
  n340 -->|Depends on| n272
  n341 -->|Implements| n32
  n341 -->|Depends on| n24
  n341 -->|Depends on| n34
  n341 -->|Depends on| n165
  n341 -->|Depends on| n290
  n342 -->|Implements| n33
  n343 -->|Implements| n32
  n343 -->|Depends on| n288
  n344 -->|In| n29
  n345 -->|Implements| n33
  n346 -->|Serves| n420
  n346 -->|Applied by| n314
  n346 -->|Applied by| n347
  n346 -->|Applied by| n348
  n347 -->|Chooses| n325
  n347 -->|Chooses| n326
  n347 -->|In| n47
  n349 -->|Chooses| n348
  n349 -->|In| n29
  n349 -->|In| n47
  n349 -->|Serves| n420
  n350 -->|Serves| n420
  n350 -->|Applied by| n314
  n350 -->|Applied by| n344
  n350 -->|Applied by| n364
  n351 -->|Chooses| n352
  n351 -->|In| n29
  n351 -->|In| n47
  n351 -->|Serves| n420
  n352 -->|Implements| n40
  n352 -->|Depends on| n165
  n352 -->|Depends on| n315
  n352 -->|Depends on| n306
  n352 -->|Depends on| n207
  n353 -->|Implements| n50
  n353 -->|Uses| n297
  n353 -->|Uses| n287
  n354 -->|Implements| n26
  n355 -->|Chooses| n217
  n355 -->|In| n29
  n355 -->|In| n47
  n355 -->|Serves| n420
  n356 -->|Implements| n42
  n357 -->|Chooses| n356
  n357 -->|In| n47
  n357 -->|Serves| n420
  n358 -->|Chooses| n359
  n358 -->|In| n29
  n358 -->|Serves| n420
  n359 -->|Implements| n42
  n359 -->|Depends on| n165
  n359 -->|Depends on| n315
  n359 -->|Depends on| n200
  n359 -->|Depends on| n207
  n360 -->|Implements| n19
  n360 -->|Depends on| n362
  n360 -->|Depends on| n363
  n361 -->|Implements| n19
  n361 -->|Depends on| n171
  n364 -->|In| n29
  n365 -->|Implements| n35
  n365 -->|Depends on| n315
  n366 -->|Chooses| n372
  n366 -->|In| n29
  n366 -->|In| n47
  n366 -->|Serves| n420
  n367 -->|Implements| n30
  n367 -->|Uses| n295
  n367 -->|Depends on| n35
  n367 -->|Depends on| n164
  n368 -->|Chooses| n367
  n368 -->|In| n29
  n368 -->|In| n47
  n368 -->|Serves| n420
  n369 -->|Chooses| n308
  n369 -->|In| n29
  n369 -->|In| n47
  n369 -->|Serves| n420
  n371 -->|Implements| n20
  n371 -->|Depends on| n799
  n371 -->|Depends on| n800
  n372 -->|Implements| n44
  n372 -->|Uses| n300
  n372 -->|Uses| n296
  n372 -->|Uses| n284
  n372 -->|Uses| n278
  n372 -->|Uses| n276
  n372 -->|Uses| n301
  n372 -->|Depends on| n272
  n373 -->|Serves| n419
  n373 -->|Applied by| n196
  n373 -->|Applied by| n136
  n374 -->|Serves| n426
  n374 -->|Applied by| n307
  n375 -->|Serves| n426
  n375 -->|Applied by| n131
  n375 -->|Applied by| n146
  n376 -->|Serves| n426
  n376 -->|Applied by| n196
  n376 -->|Applied by| n208
  n377 -->|Serves| n429
  n377 -->|Applied by| n672
  n377 -->|Applied by| n708
  n377 -->|Applied by| n673
  n378 -->|Serves| n426
  n378 -->|Applied by| n202
  n378 -->|Applied by| n205
  n379 -->|Serves| n419
  n379 -->|Applied by| n128
  n379 -->|Applied by| n175
  n380 -->|Serves| n419
  n380 -->|Applied by| n48
  n380 -->|Applied by| n41
  n380 -->|Applied by| n31
  n380 -->|Applied by| n28
  n381 -->|Serves| n429
  n381 -->|Applied by| n673
  n381 -->|Applied by| n812
  n382 -->|Serves| n427
  n383 -->|Serves| n426
  n383 -->|Applied by| n196
  n383 -->|Applied by| n813
  n384 -->|Serves| n419
  n384 -->|Applied by| n790
  n384 -->|Applied by| n794
  n384 -->|Applied by| n784
  n384 -->|Applied by| n785
  n384 -->|Applied by| n788
  n384 -->|Applied by| n789
  n385 -->|Serves| n419
  n385 -->|Applied by| n121
  n385 -->|Applied by| n227
  n385 -->|Applied by| n640
  n385 -->|Applied by| n637
  n386 -->|Serves| n419
  n386 -->|Applied by| n221
  n386 -->|Applied by| n50
  n386 -->|Applied by| n159
  n387 -->|Serves| n419
  n387 -->|Applied by| n196
  n387 -->|Applied by| n195
  n388 -->|Serves| n426
  n388 -->|Applied by| n210
  n388 -->|Applied by| n145
  n389 -->|Serves| n426
  n389 -->|Applied by| n196
  n389 -->|Applied by| n195
  n389 -->|Applied by| n214
  n389 -->|Applied by| n221
  n389 -->|Applied by| n208
  n390 -->|Serves| n429
  n390 -->|Applied by| n216
  n390 -->|Applied by| n196
  n390 -->|Applied by| n195
  n390 -->|Applied by| n218
  n390 -->|Applied by| n257
  n390 -->|Applied by| n121
  n391 -->|Serves| n429
  n391 -->|Applied by| n216
  n391 -->|Applied by| n208
  n391 -->|Applied by| n156
  n391 -->|Applied by| n149
  n391 -->|Applied by| n260
  n391 -->|Applied by| n259
  n392 -->|Serves| n419
  n392 -->|Applied by| n181
  n392 -->|Applied by| n783
  n393 -->|Serves| n426
  n393 -->|Applied by| n196
  n394 -->|Serves| n426
  n394 -->|Applied by| n805
  n394 -->|Applied by| n234
  n394 -->|Applied by| n196
  n394 -->|Applied by| n28
  n394 -->|Applied by| n31
  n395 -->|Serves| n419
  n395 -->|Applied by| n208
  n395 -->|Applied by| n196
  n395 -->|Applied by| n216
  n396 -->|Serves| n426
  n396 -->|Applied by| n196
  n396 -->|Applied by| n813
  n397 -->|Serves| n426
  n397 -->|Applied by| n211
  n397 -->|Applied by| n194
  n398 -->|Serves| n419
  n398 -->|Applied by| n195
  n398 -->|Applied by| n205
  n398 -->|Applied by| n224
  n398 -->|Applied by| n41
  n399 -->|Serves| n429
  n399 -->|Applied by| n216
  n399 -->|Applied by| n156
  n399 -->|Applied by| n348
  n399 -->|Applied by| n349
  n399 -->|Applied by| n121
  n399 -->|Applied by| n208
  n399 -->|Applied by| n136
  n400 -->|Serves| n419
  n400 -->|Applied by| n321
  n400 -->|Applied by| n760
  n400 -->|Applied by| n725
  n400 -->|Applied by| n654
  n401 -->|Serves| n419
  n401 -->|Applied by| n35
  n401 -->|Applied by| n167
  n401 -->|Applied by| n160
  n401 -->|Applied by| n208
  n402 -->|Serves| n426
  n402 -->|Applied by| n196
  n402 -->|Applied by| n210
  n402 -->|Applied by| n145
  n403 -->|Serves| n419
  n403 -->|Applied by| n351
  n404 -->|Serves| n426
  n404 -->|Applied by| n196
  n405 -->|Serves| n419
  n405 -->|Applied by| n205
  n405 -->|Applied by| n196
  n406 -->|Serves| n419
  n406 -->|Applied by| n355
  n406 -->|Applied by| n358
  n406 -->|Applied by| n357
  n407 -->|Serves| n419
  n407 -->|Applied by| n226
  n407 -->|Applied by| n205
  n407 -->|Applied by| n196
  n408 -->|Serves| n429
  n408 -->|Applied by| n761
  n408 -->|Applied by| n757
  n408 -->|Applied by| n668
  n408 -->|Applied by| n667
  n409 -->|Serves| n419
  n409 -->|Applied by| n152
  n409 -->|Applied by| n146
  n409 -->|Applied by| n793
  n409 -->|Applied by| n798
  n409 -->|Applied by| n796
  n409 -->|Applied by| n704
  n409 -->|Applied by| n670
  n410 -->|Serves| n420
  n410 -->|Applied by| n337
  n410 -->|Applied by| n335
  n410 -->|Applied by| n322
  n410 -->|Applied by| n318
  n410 -->|Applied by| n366
  n410 -->|Applied by| n368
  n410 -->|Applied by| n310
  n410 -->|Applied by| n316
  n410 -->|Applied by| n614
  n410 -->|Applied by| n615
  n410 -->|Applied by| n621
  n410 -->|Applied by| n620
  n410 -->|Applied by| n618
  n410 -->|Applied by| n617
  n411 -->|Serves| n419
  n411 -->|Applied by| n121
  n411 -->|Applied by| n227
  n411 -->|Applied by| n630
  n411 -->|Applied by| n640
  n411 -->|Applied by| n647
  n412 -->|Serves| n420
  n412 -->|Applied by| n49
  n412 -->|Applied by| n309
  n412 -->|Applied by| n308
  n412 -->|Applied by| n369
  n412 -->|Applied by| n298
  n413 -->|Serves| n419
  n413 -->|Applied by| n196
  n413 -->|Applied by| n226
  n414 -->|Serves| n419
  n414 -->|Applied by| n208
  n414 -->|Applied by| n647
  n415 -->|Serves| n419
  n415 -->|Applied by| n208
  n415 -->|Applied by| n224
  n415 -->|Applied by| n216
  n416 -->|Serves| n426
  n416 -->|Applied by| n813
  n416 -->|Applied by| n805
  n416 -->|Applied by| n264
  n416 -->|Applied by| n266
  n416 -->|Applied by| n270
  n416 -->|Applied by| n274
  n416 -->|Applied by| n271
  n416 -->|Applied by| n263
  n416 -->|Applied by| n262
  n416 -->|Applied by| n272
  n416 -->|Applied by| n273
  n424 -->|Refines| n419
  n425 -->|Accepts| n424
  n430 -->|Releases| n48
  n431 -->|Releases| n48
  n431 -->|Assembled by| n602
  n432 -->|Releases| n48
  n432 -->|Assembled by| n612
  n433 -->|Releases| n48
  n433 -->|Assembled by| n432
  n434 -->|Releases| n48
  n434 -->|Assembled by| n433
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
  n442 -->|Assembled by| n431
  n443 -->|Releases| n48
  n443 -->|Assembled by| n441
  n444 -->|Releases| n48
  n444 -->|Assembled by| n443
  n445 -->|Releases| n48
  n445 -->|Assembled by| n444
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
  n453 -->|Assembled by| n442
  n454 -->|Releases| n48
  n454 -->|Assembled by| n452
  n455 -->|Releases| n48
  n455 -->|Assembled by| n454
  n456 -->|Releases| n48
  n456 -->|Assembled by| n455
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
  n464 -->|Assembled by| n453
  n465 -->|Releases| n48
  n465 -->|Assembled by| n463
  n466 -->|Releases| n48
  n466 -->|Assembled by| n465
  n467 -->|Releases| n48
  n467 -->|Assembled by| n466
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
  n475 -->|Assembled by| n464
  n476 -->|Releases| n48
  n476 -->|Assembled by| n474
  n477 -->|Releases| n48
  n477 -->|Assembled by| n476
  n478 -->|Releases| n48
  n478 -->|Assembled by| n477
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
  n486 -->|Assembled by| n475
  n487 -->|Releases| n48
  n487 -->|Assembled by| n485
  n488 -->|Releases| n48
  n488 -->|Assembled by| n487
  n489 -->|Releases| n48
  n489 -->|Assembled by| n488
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
  n497 -->|Assembled by| n486
  n498 -->|Releases| n48
  n498 -->|Assembled by| n496
  n499 -->|Releases| n48
  n499 -->|Assembled by| n498
  n500 -->|Releases| n48
  n500 -->|Assembled by| n499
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
  n508 -->|Assembled by| n497
  n509 -->|Releases| n48
  n509 -->|Assembled by| n507
  n510 -->|Releases| n48
  n510 -->|Assembled by| n509
  n511 -->|Releases| n48
  n511 -->|Assembled by| n510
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
  n519 -->|Assembled by| n508
  n520 -->|Releases| n48
  n520 -->|Assembled by| n518
  n521 -->|Releases| n48
  n521 -->|Assembled by| n520
  n522 -->|Releases| n48
  n522 -->|Assembled by| n521
  n523 -->|Releases| n48
  n523 -->|Assembled by| n522
  n524 -->|Releases| n48
  n524 -->|Assembled by| n519
  n525 -->|Releases| n48
  n525 -->|Assembled by| n430
  n526 -->|Releases| n48
  n526 -->|Assembled by| n524
  n527 -->|Releases| n48
  n527 -->|Assembled by| n526
  n528 -->|Releases| n48
  n528 -->|Assembled by| n527
  n529 -->|Releases| n48
  n529 -->|Assembled by| n528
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
  n536 -->|Assembled by| n525
  n537 -->|Releases| n48
  n537 -->|Assembled by| n535
  n538 -->|Releases| n48
  n538 -->|Assembled by| n537
  n539 -->|Releases| n48
  n539 -->|Assembled by| n538
  n540 -->|Releases| n48
  n540 -->|Assembled by| n539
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
  n547 -->|Assembled by| n536
  n548 -->|Releases| n48
  n548 -->|Assembled by| n546
  n549 -->|Releases| n48
  n549 -->|Assembled by| n548
  n550 -->|Releases| n48
  n550 -->|Assembled by| n549
  n551 -->|Releases| n48
  n551 -->|Assembled by| n550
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
  n558 -->|Assembled by| n547
  n559 -->|Releases| n48
  n559 -->|Assembled by| n557
  n560 -->|Releases| n48
  n560 -->|Assembled by| n559
  n561 -->|Releases| n48
  n561 -->|Assembled by| n560
  n562 -->|Releases| n48
  n562 -->|Assembled by| n561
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
  n569 -->|Assembled by| n558
  n570 -->|Releases| n48
  n570 -->|Assembled by| n568
  n571 -->|Releases| n48
  n571 -->|Assembled by| n570
  n572 -->|Releases| n48
  n572 -->|Assembled by| n571
  n573 -->|Releases| n48
  n573 -->|Assembled by| n572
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
  n580 -->|Assembled by| n569
  n581 -->|Releases| n48
  n581 -->|Assembled by| n579
  n582 -->|Releases| n48
  n582 -->|Assembled by| n581
  n583 -->|Releases| n48
  n583 -->|Assembled by| n582
  n584 -->|Releases| n48
  n584 -->|Assembled by| n583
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
  n591 -->|Assembled by| n580
  n592 -->|Releases| n48
  n592 -->|Assembled by| n590
  n593 -->|Releases| n48
  n593 -->|Assembled by| n592
  n594 -->|Releases| n48
  n594 -->|Assembled by| n593
  n595 -->|Releases| n48
  n595 -->|Assembled by| n594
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
  n602 -->|Assembled by| n591
  n603 -->|Releases| n48
  n603 -->|Assembled by| n601
  n604 -->|Releases| n48
  n604 -->|Assembled by| n603
  n605 -->|Releases| n48
  n605 -->|Assembled by| n604
  n606 -->|Releases| n48
  n606 -->|Assembled by| n605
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
  n613 -->|In| n47
  n613 -->|Serves| n420
  n614 -->|In| n29
  n614 -->|In| n47
  n614 -->|Serves| n420
  n615 -->|In| n29
  n615 -->|In| n47
  n615 -->|Serves| n420
  n616 -->|Serves| n419
  n616 -->|Applied by| n41
  n617 -->|In| n29
  n617 -->|In| n47
  n617 -->|Serves| n420
  n618 -->|In| n29
  n618 -->|In| n47
  n618 -->|Serves| n420
  n619 -->|Serves| n420
  n619 -->|Applied by| n614
  n619 -->|Applied by| n615
  n619 -->|Applied by| n621
  n619 -->|Applied by| n620
  n619 -->|Applied by| n618
  n619 -->|Applied by| n617
  n619 -->|Applied by| n613
  n620 -->|In| n29
  n620 -->|In| n47
  n620 -->|Serves| n420
  n621 -->|In| n29
  n621 -->|In| n47
  n621 -->|Serves| n420
  n622 -->|Verifies| n639
  n622 -->|Verifies| n656
  n622 -->|In| n47
  n622 -->|Depends on| n653
  n622 -->|Depends on| n638
  n622 -->|Depends on| n273
  n623 -->|Verifies| n194
  n623 -->|Verifies| n827
  n623 -->|In| n47
  n623 -->|Depends on| n196
  n623 -->|Depends on| n36
  n623 -->|Depends on| n194
  n623 -->|Depends on| n19
  n623 -->|Depends on| n624
  n623 -->|Depends on| n273
  n625 -->|Verifies| n196
  n625 -->|Verifies| n226
  n625 -->|Verifies| n194
  n625 -->|Verifies| n827
  n625 -->|In| n47
  n625 -->|Depends on| n196
  n625 -->|Depends on| n36
  n625 -->|Depends on| n194
  n625 -->|Depends on| n160
  n625 -->|Depends on| n626
  n625 -->|Depends on| n273
  n627 -->|Verifies| n52
  n627 -->|Verifies| n196
  n627 -->|Verifies| n221
  n627 -->|In| n47
  n627 -->|Depends on| n52
  n627 -->|Depends on| n628
  n627 -->|Depends on| n196
  n627 -->|Depends on| n36
  n627 -->|Depends on| n19
  n627 -->|Depends on| n273
  n629 -->|Verifies| n196
  n629 -->|In| n47
  n629 -->|Depends on| n196
  n629 -->|Depends on| n36
  n629 -->|Depends on| n34
  n629 -->|Depends on| n646
  n629 -->|Depends on| n273
  n630 -->|Verifies| n196
  n630 -->|Verifies| n216
  n630 -->|Verifies| n221
  n630 -->|Verifies| n226
  n630 -->|Verifies| n205
  n630 -->|Verifies| n353
  n630 -->|Verifies| n367
  n630 -->|Verifies| n365
  n630 -->|Verifies| n330
  n630 -->|Verifies| n336
  n630 -->|Verifies| n319
  n630 -->|Verifies| n354
  n630 -->|Verifies| n352
  n630 -->|Verifies| n306
  n630 -->|In| n47
  n630 -->|Depends on| n196
  n630 -->|Depends on| n36
  n630 -->|Depends on| n19
  n630 -->|Depends on| n635
  n630 -->|Depends on| n273
  n631 -->|Verifies| n371
  n631 -->|Verifies| n58
  n631 -->|In| n47
  n631 -->|Depends on| n20
  n631 -->|Depends on| n58
  n631 -->|Depends on| n60
  n631 -->|Depends on| n273
  n632 -->|Verifies| n193
  n632 -->|Verifies| n299
  n632 -->|In| n47
  n632 -->|Depends on| n193
  n632 -->|Depends on| n299
  n632 -->|Depends on| n633
  n632 -->|Depends on| n273
  n634 -->|Verifies| n197
  n634 -->|Verifies| n204
  n634 -->|Verifies| n202
  n634 -->|Verifies| n218
  n634 -->|Verifies| n215
  n634 -->|In| n47
  n634 -->|Depends on| n197
  n634 -->|Depends on| n204
  n634 -->|Depends on| n202
  n634 -->|Depends on| n218
  n634 -->|Depends on| n215
  n634 -->|Depends on| n652
  n634 -->|Depends on| n273
  n636 -->|Amends| n635
  n639 -->|Implements| n653
  n639 -->|Depends on| n638
  n640 -->|Verifies| n141
  n640 -->|Verifies| n195
  n640 -->|Verifies| n224
  n640 -->|Verifies| n211
  n640 -->|Verifies| n210
  n640 -->|Verifies| n360
  n640 -->|In| n47
  n640 -->|Depends on| n141
  n640 -->|Depends on| n637
  n640 -->|Depends on| n165
  n640 -->|Depends on| n22
  n640 -->|Depends on| n34
  n640 -->|Depends on| n36
  n640 -->|Depends on| n170
  n640 -->|Depends on| n273
  n642 -->|Amends| n641
  n643 -->|Verifies| n194
  n643 -->|Verifies| n827
  n643 -->|In| n47
  n643 -->|Depends on| n196
  n643 -->|Depends on| n36
  n643 -->|Depends on| n194
  n643 -->|Depends on| n19
  n643 -->|Depends on| n641
  n643 -->|Depends on| n160
  n643 -->|Depends on| n273
  n645 -->|Verifies| n206
  n645 -->|In| n47
  n645 -->|Depends on| n206
  n645 -->|Depends on| n644
  n645 -->|Depends on| n273
  n647 -->|Verifies| n208
  n647 -->|In| n47
  n647 -->|Depends on| n208
  n647 -->|Depends on| n196
  n647 -->|Depends on| n36
  n647 -->|Depends on| n19
  n647 -->|Depends on| n273
  n650 -->|Verifies| n196
  n650 -->|In| n47
  n650 -->|Depends on| n196
  n650 -->|Depends on| n36
  n650 -->|Depends on| n34
  n650 -->|Depends on| n646
  n650 -->|Depends on| n648
  n650 -->|Depends on| n273
  n651 -->|Verifies| n196
  n651 -->|Verifies| n367
  n651 -->|In| n47
  n651 -->|Depends on| n196
  n651 -->|Depends on| n30
  n651 -->|Depends on| n36
  n651 -->|Depends on| n34
  n651 -->|Depends on| n649
  n651 -->|Depends on| n273
  n654 -->|Chooses| n656
  n654 -->|Chooses| n639
  n654 -->|In| n47
  n655 -->|Verifies| n196
  n655 -->|In| n47
  n655 -->|Depends on| n196
  n655 -->|Depends on| n36
  n655 -->|Depends on| n34
  n655 -->|Depends on| n24
  n655 -->|Depends on| n165
  n655 -->|Depends on| n798
  n655 -->|Depends on| n646
  n655 -->|Depends on| n264
  n655 -->|Depends on| n273
  n656 -->|Implements| n653
  n656 -->|Depends on| n638
  n658 -->|Verifies| n309
  n658 -->|Verifies| n308
  n658 -->|In| n47
  n658 -->|Depends on| n49
  n658 -->|Depends on| n309
  n658 -->|Depends on| n223
  n658 -->|Depends on| n657
  n658 -->|Depends on| n36
  n658 -->|Depends on| n34
  n658 -->|Depends on| n273
  n660 -->|Serves| n419
  n660 -->|Part of| n781
  n660 -->|Depends on| n36
  n660 -->|Depends on| n165
  n660 -->|Depends on| n170
  n660 -->|Depends on| n689
  n660 -->|Depends on| n676
  n660 -->|Depends on| n826
  n660 -->|Depends on| n762
  n661 -->|Verifies| n660
  n661 -->|In| n47
  n661 -->|Depends on| n660
  n661 -->|Depends on| n37
  n661 -->|Depends on| n170
  n661 -->|Depends on| n689
  n661 -->|Depends on| n662
  n661 -->|Depends on| n826
  n661 -->|Depends on| n273
  n663 -->|Serves| n419
  n663 -->|Applied by| n726
  n663 -->|Applied by| n782
  n664 -->|Serves| n419
  n664 -->|Part of| n781
  n664 -->|Depends on| n778
  n664 -->|Depends on| n694
  n664 -->|Depends on| n762
  n664 -->|Depends on| n170
  n665 -->|Serves| n419
  n666 -->|Serves| n419
  n667 -->|In| n43
  n668 -->|In| n29
  n669 -->|Serves| n419
  n670 -->|Checks| n676
  n670 -->|Run by| n154
  n670 -->|Signed by| n701
  n671 -->|Checks| n676
  n671 -->|Run by| n129
  n671 -->|Signed by| n701
  n671 -->|Verifies| n311
  n671 -->|Verifies| n313
  n671 -->|Verifies| n312
  n671 -->|Verifies| n338
  n671 -->|Verifies| n339
  n671 -->|Verifies| n340
  n671 -->|Verifies| n361
  n671 -->|Verifies| n345
  n671 -->|Verifies| n343
  n671 -->|Verifies| n359
  n672 -->|Chooses| n724
  n672 -->|Chooses| n723
  n672 -->|In| n29
  n672 -->|In| n43
  n672 -->|Serves| n419
  n673 -->|In| n29
  n673 -->|Serves| n419
  n674 -->|Signed by| n701
  n675 -->|Serves| n419
  n676 -->|Produced by| n48
  n677 -->|Serves| n419
  n678 -->|Serves| n419
  n679 -->|Its obligations| n678
  n679 -->|Its obligations| n692
  n679 -->|Its obligations| n665
  n679 -->|Its obligations| n669
  n679 -->|Its obligations| n666
  n679 -->|Its obligations| n677
  n679 -->|Its obligations| n675
  n680 -->|Depends on| n232
  n680 -->|Depends on| n22
  n680 -->|Depends on| n23
  n680 -->|Depends on| n34
  n680 -->|Depends on| n165
  n680 -->|Depends on| n164
  n680 -->|Depends on| n168
  n681 -->|Chooses| n680
  n681 -->|In| n29
  n681 -->|Serves| n419
  n682 -->|Serves| n419
  n682 -->|Part of| n781
  n682 -->|Depends on| n778
  n682 -->|Depends on| n729
  n682 -->|Depends on| n762
  n682 -->|Depends on| n170
  n683 -->|Verifies| n744
  n683 -->|Verifies| n682
  n683 -->|Verifies| n729
  n683 -->|In| n47
  n683 -->|Depends on| n744
  n683 -->|Depends on| n682
  n683 -->|Depends on| n729
  n683 -->|Depends on| n778
  n683 -->|Depends on| n733
  n683 -->|Depends on| n762
  n683 -->|Depends on| n170
  n683 -->|Depends on| n273
  n686 -->|Checks| n684
  n686 -->|Run by| n712
  n686 -->|Signed by| n701
  n688 -->|Serves| n419
  n690 -->|Ships| n776
  n690 -->|Requires| n693
  n690 -->|Requires| n735
  n690 -->|Requires| n691
  n690 -->|Programs assembled for| n29
  n690 -->|Follows the policy| n703
  n691 -->|Signed by| n701
  n692 -->|Serves| n419
  n693 -->|Signed by| n701
  n693 -->|Verifies| n717
  n695 -->|Amends| n694
  n696 -->|Amends| n694
  n697 -->|Amends| n694
  n697 -->|Replaces| n696
  n698 -->|Amends| n694
  n698 -->|Replaces| n697
  n699 -->|Amends| n694
  n699 -->|Replaces| n698
  n700 -->|Amends| n694
  n700 -->|Replaces| n699
  n702 -->|Serves| n419
  n702 -->|Applied by| n727
  n703 -->|Its obligations| n678
  n703 -->|Its obligations| n666
  n703 -->|Its obligations| n775
  n704 -->|Ships| n676
  n704 -->|Ships| n684
  n704 -->|Requires| n674
  n704 -->|Requires| n732
  n704 -->|Deployed by| n121
  n704 -->|Programs assembled for| n29
  n704 -->|Follows the policy| n679
  n705 -->|Programs assembled for| n29
  n705 -->|Follows the policy| n763
  n705 -->|Shipped by the role| n659
  n707 -->|Runs elsewhere| n710
  n707 -->|Its writer's settings| n706
  n708 -->|Chooses| n718
  n708 -->|In| n29
  n708 -->|Serves| n419
  n709 -->|Serves| n419
  n709 -->|Applied by| n726
  n709 -->|Applied by| n767
  n709 -->|Applied by| n772
  n709 -->|Applied by| n774
  n710 -->|Ships| n776
  n710 -->|Programs assembled for| n29
  n711 -->|Verifies| n712
  n711 -->|Verifies| n688
  n711 -->|In| n47
  n711 -->|Depends on| n712
  n711 -->|Depends on| n684
  n711 -->|Depends on| n688
  n711 -->|Depends on| n762
  n711 -->|Depends on| n687
  n711 -->|Depends on| n273
  n712 -->|Serves| n419
  n712 -->|Part of| n781
  n712 -->|Depends on| n684
  n712 -->|Depends on| n269
  n712 -->|Depends on| n688
  n712 -->|Depends on| n685
  n712 -->|Depends on| n762
  n713 -->|Verifies| n724
  n713 -->|Verifies| n723
  n713 -->|Verifies| n726
  n713 -->|In| n47
  n713 -->|Depends on| n765
  n713 -->|Depends on| n782
  n713 -->|Depends on| n778
  n713 -->|Depends on| n694
  n713 -->|Depends on| n746
  n713 -->|Depends on| n165
  n713 -->|Depends on| n170
  n713 -->|Depends on| n362
  n713 -->|Depends on| n273
  n714 -->|Verifies| n722
  n714 -->|In| n47
  n714 -->|Depends on| n778
  n714 -->|Depends on| n694
  n714 -->|Depends on| n165
  n714 -->|Depends on| n273
  n715 -->|In| n29
  n715 -->|In| n47
  n715 -->|Serves| n419
  n717 -->|Depends on| n716
  n718 -->|Serves| n419
  n718 -->|Depends on| n170
  n718 -->|Depends on| n166
  n720 -->|Serves| n419
  n720 -->|Applied by| n715
  n720 -->|Applied by| n721
  n721 -->|Chooses| n722
  n721 -->|In| n29
  n721 -->|Serves| n419
  n722 -->|Serves| n419
  n722 -->|Depends on| n778
  n722 -->|Depends on| n694
  n722 -->|Depends on| n165
  n723 -->|Serves| n419
  n723 -->|Depends on| n165
  n723 -->|Depends on| n168
  n723 -->|Depends on| n170
  n723 -->|Depends on| n171
  n723 -->|Depends on| n362
  n723 -->|Depends on| n746
  n724 -->|Serves| n419
  n724 -->|Depends on| n778
  n724 -->|Depends on| n694
  n724 -->|Depends on| n165
  n724 -->|Depends on| n746
  n725 -->|Chooses| n724
  n725 -->|Chooses| n723
  n725 -->|Chooses| n726
  n725 -->|Chooses| n722
  n725 -->|Chooses| n718
  n725 -->|In| n47
  n726 -->|Serves| n419
  n726 -->|Depends on| n765
  n726 -->|Depends on| n782
  n726 -->|Depends on| n746
  n726 -->|Depends on| n165
  n726 -->|Depends on| n170
  n727 -->|In| n29
  n727 -->|In| n43
  n728 -->|Serves| n419
  n728 -->|Applied by| n731
  n728 -->|Applied by| n730
  n728 -->|Applied by| n729
  n729 -->|Serves| n419
  n729 -->|Depends on| n701
  n729 -->|Depends on| n758
  n730 -->|In| n47
  n731 -->|In| n29
  n732 -->|Run by| n744
  n732 -->|Signed by| n701
  n734 -->|Requires| n732
  n734 -->|Deployed by| n682
  n734 -->|Programs assembled for| n29
  n734 -->|Follows the policy| n763
  n734 -->|Shipped by the role| n659
  n735 -->|Signed by| n701
  n736 -->|Removes| n706
  n737 -->|Removes| n739
  n738 -->|Serves| n419
  n738 -->|Applied by| n681
  n740 -->|Runs elsewhere| n690
  n740 -->|Its writer's settings| n739
  n741 -->|Serves| n426
  n741 -->|Implements| n39
  n741 -->|Depends on| n746
  n741 -->|Depends on| n34
  n742 -->|Chooses| n741
  n742 -->|In| n29
  n742 -->|In| n47
  n742 -->|Serves| n426
  n743 -->|Serves| n426
  n743 -->|Applied by| n742
  n744 -->|Serves| n419
  n744 -->|Part of| n781
  n744 -->|Depends on| n778
  n744 -->|Depends on| n729
  n744 -->|Depends on| n762
  n745 -->|Serves| n419
  n745 -->|Part of| n781
  n745 -->|Depends on| n778
  n745 -->|Depends on| n694
  n745 -->|Depends on| n762
  n747 -->|Amends| n746
  n748 -->|Amends| n746
  n748 -->|Replaces| n747
  n749 -->|Amends| n746
  n749 -->|Replaces| n748
  n750 -->|Amends| n746
  n750 -->|Replaces| n749
  n751 -->|Amends| n746
  n751 -->|Replaces| n750
  n752 -->|Amends| n746
  n752 -->|Replaces| n751
  n753 -->|Amends| n746
  n753 -->|Replaces| n752
  n754 -->|Run by| n745
  n754 -->|Signed by| n701
  n756 -->|Requires| n754
  n756 -->|Deployed by| n664
  n756 -->|Programs assembled for| n29
  n756 -->|Follows the policy| n763
  n756 -->|Shipped by the role| n659
  n757 -->|In| n29
  n757 -->|In| n43
  n759 -->|Ships| n740
  n759 -->|Ships| n774
  n759 -->|Ships| n707
  n760 -->|In| n47
  n761 -->|In| n29
  n761 -->|In| n43
  n762 -->|Written in| n269
  n763 -->|Its obligations| n678
  n763 -->|Its obligations| n666
  n763 -->|Its obligations| n675
  n764 -->|Verifies| n745
  n764 -->|Verifies| n664
  n764 -->|In| n47
  n764 -->|Depends on| n745
  n764 -->|Depends on| n664
  n764 -->|Depends on| n778
  n764 -->|Depends on| n694
  n764 -->|Depends on| n755
  n764 -->|Depends on| n762
  n764 -->|Depends on| n170
  n764 -->|Depends on| n273
  n766 -->|Its obligations| n666
  n767 -->|Chooses| n726
  n767 -->|In| n29
  n767 -->|Serves| n419
  n769 -->|Amends| n768
  n770 -->|Amends| n768
  n770 -->|Replaces| n769
  n771 -->|Amends| n768
  n771 -->|Replaces| n770
  n772 -->|Ships| n765
  n772 -->|Programs assembled for| n29
  n772 -->|Follows the policy| n766
  n774 -->|Runs elsewhere| n772
  n774 -->|Its writer's settings| n768
  n774 -->|Makes available, once shipped| n765
  n775 -->|Serves| n426
  n777 -->|Serves| n419
  n777 -->|Applied by| n680
  n777 -->|Applied by| n681
  n777 -->|Applied by| n706
  n779 -->|Amends| n778
  n780 -->|Verifies| n718
  n780 -->|In| n47
  n780 -->|Depends on| n170
  n780 -->|Depends on| n166
  n780 -->|Depends on| n273
  n781 -->|Deployed in| n29
  n783 -->|Chooses| n717
  n783 -->|In| n29
  n783 -->|In| n43
  n784 -->|In| n29
  n784 -->|In| n47
  n784 -->|Serves| n419
  n785 -->|In| n29
  n785 -->|Serves| n419
  n786 -->|Serves| n419
  n786 -->|Depends on| n165
  n786 -->|Depends on| n787
  n786 -->|Depends on| n22
  n786 -->|Depends on| n34
  n786 -->|Depends on| n263
  n788 -->|In| n47
  n788 -->|Serves| n419
  n789 -->|In| n29
  n789 -->|Serves| n419
  n790 -->|In| n29
  n790 -->|Serves| n419
  n792 -->|Serves| n419
  n792 -->|Depends on| n170
  n793 -->|Serves| n419
  n793 -->|Depends on| n165
  n793 -->|Depends on| n798
  n793 -->|Depends on| n22
  n793 -->|Depends on| n34
  n793 -->|Depends on| n25
  n793 -->|Depends on| n202
  n794 -->|In| n47
  n794 -->|Serves| n419
  n795 -->|Serves| n419
  n795 -->|Depends on| n170
  n795 -->|Depends on| n216
  n795 -->|Depends on| n212
  n795 -->|Depends on| n165
  n795 -->|Depends on| n22
  n795 -->|Depends on| n34
  n796 -->|Refines| n419
  n797 -->|Accepts| n796
  n805 -->|Serves| n419
  n805 -->|Depends on| n167
  n805 -->|Depends on| n266
  n809 -->|Written in| n269
  n810 -->|Serves| n419
  n810 -->|Applied by| n813
  n810 -->|Applied by| n44
  n811 -->|Serves| n419
  n811 -->|Applied by| n813
  n811 -->|Applied by| n805
  n811 -->|Applied by| n44
  n812 -->|In| n29
  n812 -->|In| n47
  n812 -->|Serves| n419
  n813 -->|Serves| n419
  n813 -->|Serves| n426
  n813 -->|Depends on| n44
  n813 -->|Depends on| n806
  n813 -->|Depends on| n809
  n813 -->|Depends on| n807
  n813 -->|Depends on| n808
  n813 -->|Depends on| n801
  n813 -->|Depends on| n22
  n813 -->|Depends on| n26
  n813 -->|Depends on| n40
  n813 -->|Depends on| n165
  n813 -->|Depends on| n34
  n813 -->|Depends on| n25
  n814 -->|Defined by| n817
  n814 -->|Read in| n820
  n814 -->|Depends on| n817
  n815 -->|Defined by| n817
  n815 -->|Read in| n820
  n815 -->|Depends on| n817
  n816 -->|Defined by| n817
  n816 -->|Read in| n820
  n816 -->|Depends on| n817
  n816 -->|Depends on| n820
  n818 -->|Defined by| n817
  n818 -->|Read in| n820
  n818 -->|Depends on| n817
  n818 -->|Depends on| n816
  n819 -->|Defined by| n817
  n819 -->|Read in| n820
  n819 -->|Depends on| n817
  n819 -->|Depends on| n823
  n819 -->|Depends on| n816
  n820 -->|Defined by| n817
  n820 -->|Read by| n813
  n820 -->|Uses| n283
  n821 -->|Serves| n419
  n821 -->|Depends on| n824
  n821 -->|Depends on| n817
  n821 -->|Depends on| n822
  n821 -->|Depends on| n266
  n825 -->|Serves| n419
  n825 -->|Depends on| n817
  n825 -->|Depends on| n823
  n825 -->|Depends on| n165
  n825 -->|Depends on| n815
  n825 -->|Depends on| n816
  n825 -->|Depends on| n818
  n825 -->|Depends on| n814
  n825 -->|Depends on| n819
  n825 -->|Depends on| n34
  n825 -->|Depends on| n35
  n825 -->|Depends on| n266
  n827 -->|Serves| n419
  n827 -->|Depends on| n160
  n827 -->|Depends on| n826
  n827 -->|Depends on| n169
  n827 -->|Depends on| n171
  n827 -->|Depends on| n34
  n827 -->|Depends on| n35
  n827 -->|Depends on| n266
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n229 -.->|Depends on| n48
  n229 -.->|Depends on| n29
  n689 -.->|Depends on| n48
  n689 -.->|Depends on| n781
  n689 -.->|Depends on| n29
  n689 -.->|Depends on| n704
  n753 -.->|Depends on| n759
  n804 -.->|Depends on| n806
  n696 -.-|Overlaps| n697
  n696 -.-|Overlaps| n698
  n696 -.-|Overlaps| n699
  n696 -.-|Overlaps| n700
  n697 -.-|Overlaps| n698
  n697 -.-|Overlaps| n699
  n697 -.-|Overlaps| n700
  n698 -.-|Overlaps| n699
  n698 -.-|Overlaps| n700
  n699 -.-|Overlaps| n700
  n747 -.-|Overlaps| n748
  n747 -.-|Overlaps| n749
  n747 -.-|Overlaps| n750
  n747 -.-|Overlaps| n751
  n747 -.-|Overlaps| n752
  n747 -.-|Overlaps| n753
  n748 -.-|Overlaps| n749
  n748 -.-|Overlaps| n750
  n748 -.-|Overlaps| n751
  n748 -.-|Overlaps| n752
  n748 -.-|Overlaps| n753
  n749 -.-|Overlaps| n750
  n749 -.-|Overlaps| n751
  n749 -.-|Overlaps| n752
  n749 -.-|Overlaps| n753
  n750 -.-|Overlaps| n751
  n750 -.-|Overlaps| n752
  n750 -.-|Overlaps| n753
  n751 -.-|Overlaps| n752
  n751 -.-|Overlaps| n753
  n752 -.-|Overlaps| n753
  n769 -.-|Overlaps| n770
  n769 -.-|Overlaps| n771
  n770 -.-|Overlaps| n771
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n110,n111,n162,n636,n642,n695,n696,n697,n698,n699,n700,n719,n736,n737,n747,n748,n749,n750,n751,n752,n753,n769,n770,n771,n773,n779 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
