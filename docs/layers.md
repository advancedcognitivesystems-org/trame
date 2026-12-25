# Layers

*The graph in force on 25 December 2026, ordered by distance to the goals.*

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
    n18["Bundler<br/><small>Port</small>"]:::neutral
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
    n70["What the example is assembled for<br/><small>Decision</small>"]:::neutral
    n71["A body is read and checked<br/><small>Scenario</small>"]:::held
    n72["Bodies the reader is given<br/><small>Decision</small>"]:::neutral
    n73["What a project publishes, in a scenario<br/><small>Decision</small>"]:::neutral
    n74["The command line<br/><small>Scenario</small>"]:::held
    n75["A component assembled<br/><small>Scenario</small>"]:::held
    n76["A component run<br/><small>Scenario</small>"]:::held
    n77["Declarations published<br/><small>Scenario</small>"]:::held
    n78["The doctor<br/><small>Scenario</small>"]:::held
    n79["The engine's API<br/><small>Scenario</small>"]:::held
    n80["Evidence brought back<br/><small>Scenario</small>"]:::held
    n81["Evidence given for someone<br/><small>Scenario</small>"]:::held
    n82["An example's output written again<br/><small>Scenario</small>"]:::held
    n83["The examples of a project, met<br/><small>Scenario</small>"]:::held
    n84["A library carries kinds<br/><small>Scenario</small>"]:::held
    n85["The laws, tested by their command<br/><small>Scenario</small>"]:::held
    n86["A command of a library the project chooses<br/><small>Scenario</small>"]:::held
    n87["A library released<br/><small>Scenario</small>"]:::held
    n88["The manifest written<br/><small>Scenario</small>"]:::held
    n89["Measured on demand<br/><small>Scenario</small>"]:::held
    n90["Who a measure is recorded for<br/><small>Decision</small>"]:::neutral
    n91["The packages audited<br/><small>Scenario</small>"]:::held
    n92["A project's packages installed where they lie<br/><small>Scenario</small>"]:::held
    n93["The packages upgraded<br/><small>Scenario</small>"]:::held
    n94["The example's page, as it assembles it<br/><small>Scenario</small>"]:::held
    n95["The page delivered<br/><small>Scenario</small>"]:::held
    n96["A part of a value removed<br/><small>Scenario</small>"]:::held
    n97["Only the parts a project chooses are published<br/><small>Scenario</small>"]:::held
    n98["Who a program is given, in the scenarios<br/><small>Decision</small>"]:::neutral
    n99["A program given the person who ships<br/><small>Scenario</small>"]:::held
    n100["A command of the project<br/><small>Scenario</small>"]:::held
    n101["A project repaired<br/><small>Scenario</small>"]:::held
    n102["What the scenarios ask of those projects<br/><small>Decision</small>"]:::neutral
    n103["A project started<br/><small>Scenario</small>"]:::held
    n104["A published value changed<br/><small>Scenario</small>"]:::held
    n105["The registry filled<br/><small>Scenario</small>"]:::held
    n106["Declarations rewritten<br/><small>Decision</small>"]:::neutral
    n107["What a program run in a scenario answers<br/><small>Decision</small>"]:::neutral
    n108["The application of the scenarios is Trame's own<br/><small>Amendment</small>"]:::neutral
    n109["The page the scenarios deliver<br/><small>Amendment</small>"]:::neutral
    n110["The projects of the repository the scenarios enter<br/><small>Decision</small>"]:::neutral
    n111["Shipments run, evidence given<br/><small>Scenario</small>"]:::held
    n112["Stages shipped in order<br/><small>Scenario</small>"]:::held
    n113["A Terraform module is checked<br/><small>Scenario</small>"]:::held
    n114["Terraform modules to check<br/><small>Decision</small>"]:::neutral
    n115["A value amended<br/><small>Scenario</small>"]:::held
    n116["Views asked of the example<br/><small>Decision</small>"]:::neutral
  end
  subgraph commands["Trame · Commands"]
    n117["The actor a name speaks for<br/><small>Function</small>"]:::held
    n118["The add-ons of a command the engine keeps<br/><small>Function</small>"]:::held
    n119["Advance<br/><small>Entry point</small>"]:::held
    n120["Amend<br/><small>Entry point</small>"]:::held
    n121["An amendment prepared<br/><small>Function</small>"]:::held
    n122["Assemble a component<br/><small>Entry point</small>"]:::held
    n123["Assembler<br/><small>Function</small>"]:::held
    n124["Audit the packages<br/><small>Entry point</small>"]:::held
    n125["A command of the project, or a view<br/><small>Entry point</small>"]:::held
    n126["Deliver<br/><small>Entry point</small>"]:::held
    n127["Ask the machine<br/><small>Entry point</small>"]:::held
    n128["Evidence brought back<br/><small>Function</small>"]:::held
    n129["Evidence given<br/><small>Function</small>"]:::held
    n130["How the evidence a command writes is sealed<br/><small>Function</small>"]:::held
    n131["Rewriting an example<br/><small>Function</small>"]:::held
    n132["Examples<br/><small>Entry point</small>"]:::held
    n133["Help<br/><small>Entry point</small>"]:::held
    n134["Start a project<br/><small>Entry point</small>"]:::held
    n135["Install the packages the project reads<br/><small>Entry point</small>"]:::held
    n136["A project's packages installed by the engine, from the graph<br/><small>Architecture decision</small>"]:::held
    n137["Measure what the scenarios run<br/><small>Entry point</small>"]:::held
    n138["What the scenarios run is measured on demand, and kept as evidence<br/><small>Architecture decision</small>"]:::held
    n139["Preparation<br/><small>Function</small>"]:::held
    n140["What a person may do to a project, through the API<br/><small>Function</small>"]:::held
    n141["The project's commands<br/><small>Function</small>"]:::held
    n142["The project's page<br/><small>Function</small>"]:::held
    n143["Publish<br/><small>Entry point</small>"]:::held
    n144["Record evidence<br/><small>Entry point</small>"]:::held
    n145["A module of references<br/><small>Function</small>"]:::held
    n146["Fill the registry<br/><small>Entry point</small>"]:::held
    n147["Release a version<br/><small>Entry point</small>"]:::held
    n148["Render a view<br/><small>Function</small>"]:::held
    n149["Run a component<br/><small>Entry point</small>"]:::held
    n150["Ship<br/><small>Entry point</small>"]:::held
    n151["What a project takes, written<br/><small>Function</small>"]:::held
    n152["Test the laws<br/><small>Entry point</small>"]:::held
    n153["Upgrade<br/><small>Entry point</small>"]:::held
    n154["Write the manifest<br/><small>Entry point</small>"]:::held
  end
  subgraph conventions["Trame · Conventions"]
    n155["How an amendment is named<br/><small>Decision</small>"]:::neutral
    n156["Default rank<br/><small>Decision</small>"]:::neutral
    n157["Documentation comment<br/><small>Decision</small>"]:::neutral
    n158["The frozen API<br/><small>Standard</small>"]:::neutral
    n159["trame install, on the command line<br/><small>Standard</small>"]:::neutral
    n160["Installing a project's packages, kept<br/><small>Amendment</small>"]:::neutral
    n161["The commands the engine keeps<br/><small>Decision</small>"]:::neutral
    n162["The language's names<br/><small>Decision</small>"]:::neutral
    n163["Project layout<br/><small>Decision</small>"]:::neutral
    n164["The prelude's public API<br/><small>Decision</small>"]:::neutral
    n165["How a project starts<br/><small>Decision</small>"]:::neutral
    n166["Names of steps<br/><small>Decision</small>"]:::neutral
    n167["Trame's commands<br/><small>Standard</small>"]:::neutral
    n168["Trame's environment<br/><small>Standard</small>"]:::neutral
    n169["Order of the view groups<br/><small>Decision</small>"]:::neutral
    n170["What a project takes<br/><small>Decision</small>"]:::neutral
  end
  subgraph delivery["Trame · Delivery"]
    n171["How a bundle is led<br/><small>Decision</small>"]:::neutral
    n172["Style of a delivered page<br/><small>Syntax element</small>"]:::held
    n173["The names a bundle is led by<br/><small>Function</small>"]:::held
  end
  subgraph doctor["Trame · Doctor"]
    n174["Asking<br/><small>Function</small>"]:::held
    n175["The clock gives the day<br/><small>Implementation</small>"]:::held
    n176["What the doctor writes, runs and waits for<br/><small>Decision</small>"]:::neutral
    n177["What the engine needs of the machine<br/><small>Port</small>"]:::neutral
    n178["What the engine asks the machine<br/><small>Technical choice</small>"]:::held
    n179["A file written is read back<br/><small>Implementation</small>"]:::held
    n180["The installer installs what a manifest names and writes its lockfile<br/><small>Implementation</small>"]:::held
    n181["A program runs with the engine's loader, and prints what it says<br/><small>Implementation</small>"]:::held
    n182["The registry answers about the packages<br/><small>Implementation</small>"]:::held
    n183["A run is kept, and given back until a file it read changes<br/><small>Implementation</small>"]:::held
    n184["A server listens on a port the system gives<br/><small>Implementation</small>"]:::held
    n185["The time passes<br/><small>Implementation</small>"]:::held
    n186["A directory copied is the same as the original<br/><small>Implementation</small>"]:::held
  end
  subgraph documents["Trame · Documents"]
    n187["Documents written in the library's language<br/><small>Technical choice</small>"]:::held
    n188["Settings of the documents<br/><small>Decision</small>"]:::neutral
    n189["The punctuation is the language's<br/><small>Architecture decision</small>"]:::held
    n190["Visible text<br/><small>Function</small>"]:::held
  end
  subgraph engine["Trame · Engine"]
    n191["Assembly<br/><small>Function</small>"]:::held
    n192["Compilation API<br/><small>Function</small>"]:::held
    n193["Compiler<br/><small>Function</small>"]:::held
    n194["Cycles<br/><small>Function</small>"]:::held
    n195["Date bundle<br/><small>Function</small>"]:::held
    n196["Files an editor leaves<br/><small>Decision</small>"]:::neutral
    n197["The fingerprint of an engine<br/><small>Function</small>"]:::held
    n198["Length of a fingerprint<br/><small>Decision</small>"]:::neutral
    n199["Fingerprints<br/><small>Function</small>"]:::held
    n200["A measure in a fresh process<br/><small>Function</small>"]:::held
    n201["Pseudo-random generator<br/><small>Function</small>"]:::held
    n202["Graph<br/><small>Function</small>"]:::held
    n203["Judged harder<br/><small>Function</small>"]:::held
    n204["What tells a project's runs apart<br/><small>Decision</small>"]:::neutral
    n205["Laws<br/><small>Function</small>"]:::held
    n206["The laws are requirements<br/><small>Architecture decision</small>"]:::held
    n207["Lock<br/><small>Function</small>"]:::held
    n208["Machine outputs<br/><small>Function</small>"]:::held
    n209["Where the packages a project reads lie<br/><small>Function</small>"]:::held
    n210["The days of history a page offers<br/><small>Decision</small>"]:::neutral
    n211["Payload<br/><small>Function</small>"]:::held
    n212["Positions<br/><small>Function</small>"]:::held
    n213["Project<br/><small>Function</small>"]:::held
    n214["The runs of a project<br/><small>Function</small>"]:::held
    n215["References<br/><small>Function</small>"]:::held
    n216["The engine started again<br/><small>Function</small>"]:::held
    n217["A shipment's pipeline<br/><small>Function</small>"]:::held
    n218["Static reading<br/><small>Function</small>"]:::held
    n219["The language receives the graph's values<br/><small>Architecture decision</small>"]:::held
    n220["Options of the static reading<br/><small>Decision</small>"]:::neutral
    n221["Views<br/><small>Function</small>"]:::held
    n222["Watching a project<br/><small>Function</small>"]:::held
    n223["Wiring<br/><small>Function</small>"]:::held
  end
  subgraph generations["Trame · Generations"]
    n224["Accept a candidate<br/><small>Requirement</small>"]:::held
    n225["What a candidate needs to be accepted<br/><small>Acceptance criteria</small>"]:::held
    n226["What an advance assembles<br/><small>Decision</small>"]:::neutral
    n227["The engine a project runs<br/><small>Decision</small>"]:::neutral
    n228["Generations that share the language<br/><small>Decision</small>"]:::neutral
    n229["Records of the releases<br/><small>Function</small>"]:::held
    n230["Releases of the engine<br/><small>Decision</small>"]:::neutral
  end
  subgraph languages["Trame · Languages"]
    n231["Drivers<br/><small>Function</small>"]:::held
    n232["What a writer writes is read back before it is written<br/><small>Architecture decision</small>"]:::held
  end
  subgraph laws["Trame · Laws"]
    n233["Answers without crashing<br/><small>Requirement</small>"]:::held
    n234["Criteria of the answers without crashing<br/><small>Acceptance criteria</small>"]:::held
    n235["A blocking hole has an owner<br/><small>Requirement</small>"]:::held
    n236["Criteria of the owner of a blocking hole<br/><small>Acceptance criteria</small>"]:::held
    n237["The resolution returns only what it is given<br/><small>Requirement</small>"]:::held
    n238["Criteria of the closed resolution<br/><small>Acceptance criteria</small>"]:::held
    n239["Complete declaration<br/><small>Requirement</small>"]:::held
    n240["Criteria of the complete declaration<br/><small>Acceptance criteria</small>"]:::held
    n241["Complete declaration of a view<br/><small>Requirement</small>"]:::held
    n242["Criteria of the declaration of a view<br/><small>Acceptance criteria</small>"]:::held
    n243["A hole says what is wrong by its code<br/><small>Requirement</small>"]:::held
    n244["Criteria of the code of a hole<br/><small>Acceptance criteria</small>"]:::held
    n245["Produces only the intermediate format<br/><small>Requirement</small>"]:::held
    n246["Criteria of the intermediate format<br/><small>Acceptance criteria</small>"]:::held
    n247["The resolution does not depend on the order<br/><small>Requirement</small>"]:::held
    n248["Criteria of the resolution in any order<br/><small>Acceptance criteria</small>"]:::held
    n249["Same input, same answer<br/><small>Requirement</small>"]:::held
    n250["Criteria of the same answer<br/><small>Acceptance criteria</small>"]:::held
    n251["Kinds and views that can be trusted<br/><small>Goal</small>"]:::neutral
    n252["Without evidence, the status is unknown<br/><small>Requirement</small>"]:::held
    n253["Criteria of the status without evidence<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph libraries["Trame · Libraries"]
    n254["What belongs to a library<br/><small>Requirement</small>"]:::held
    n255["Criteria of what belongs to a library<br/><small>Acceptance criteria</small>"]:::held
    n256["Names of a library's releases<br/><small>Decision</small>"]:::neutral
    n257["A release is settled<br/><small>Requirement</small>"]:::held
    n258["Criteria of a settled release<br/><small>Acceptance criteria</small>"]:::held
  end
  subgraph messages["Trame · Messages"]
    n259["Messages of an advance<br/><small>Message catalog</small>"]:::neutral
    n260["Messages of the commands<br/><small>Message catalog</small>"]:::neutral
    n261["Messages of the compiler<br/><small>Message catalog</small>"]:::neutral
    n262["A catalog counts in its language<br/><small>Architecture decision</small>"]:::held
    n263["Messages of the drivers<br/><small>Message catalog</small>"]:::neutral
    n264["Words of Trame's views<br/><small>Message catalog</small>"]:::neutral
    n265["Words of the kinds<br/><small>Message catalog</small>"]:::neutral
    n266["Language<br/><small>Decision</small>"]:::neutral
    n267["Messages of the laws<br/><small>Message catalog</small>"]:::neutral
    n268["Messages of the outputs<br/><small>Message catalog</small>"]:::neutral
    n269["Messages of the platform<br/><small>Message catalog</small>"]:::neutral
    n270["Messages of the scenarios<br/><small>Message catalog</small>"]:::neutral
    n271["Messages of the views<br/><small>Message catalog</small>"]:::neutral
    n272["Words of the views<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Trame · Packages"]
    n273["Grammar of Bash<br/><small>Package</small>"]:::held
    n274["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n275["Grammar of CSS<br/><small>Package</small>"]:::held
    n276["The renderers of documents<br/><small>Package</small>"]:::neutral
    n277["esbuild<br/><small>Package</small>"]:::held
    n278["The commands every project runs<br/><small>Package</small>"]:::neutral
    n279["Grammar of HCL<br/><small>Package</small>"]:::held
    n280["Grammar of HTML<br/><small>Package</small>"]:::held
    n281["The judgment<br/><small>Package</small>"]:::neutral
    n282["The questions of the machine<br/><small>Package</small>"]:::neutral
    n283["Types of Node.js<br/><small>Package</small>"]:::held
    n284["npm's clean install<br/><small>Standard</small>"]:::neutral
    n285["npm<br/><small>Package</small>"]:::neutral
    n286["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n287["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n288["The people of the repository<br/><small>Package</small>"]:::neutral
    n289["The signatures<br/><small>Package</small>"]:::neutral
    n290["The standard library<br/><small>Package</small>"]:::neutral
    n291["tsx<br/><small>Package</small>"]:::held
    n292["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n293["TypeScript<br/><small>Package</small>"]:::held
    n294["TypeScript 7<br/><small>Package</small>"]:::held
    n295["Order of versions<br/><small>Function</small>"]:::held
    n296["web-tree-sitter<br/><small>Package</small>"]:::held
    n297["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n298["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n299["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n300["The page's program<br/><small>Decision</small>"]:::neutral
    n301["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n302["One place for every engine<br/><small>Function</small>"]:::held
    n303["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n304["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n305["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n306["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n307["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n308["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n309["System files, for writing<br/><small>Implementation</small>"]:::unknown
    n310["Each origin its source<br/><small>Technical choice</small>"]:::held
    n311["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n312["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n313["esbuild<br/><small>Implementation</small>"]:::unknown
    n314["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n315["Example process<br/><small>Function</small>"]:::held
    n316["Example project<br/><small>Decision</small>"]:::neutral
    n317["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n318["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n319["Amendments in place<br/><small>Implementation</small>"]:::held
    n320["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n321["Packages by their local path<br/><small>Implementation</small>"]:::held
    n322["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n323["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n324["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n325["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n326["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n327["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n328["Terminal in memory<br/><small>Function</small>"]:::held
    n329["Command line<br/><small>Implementation</small>"]:::held
    n330["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n331["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n332["Node paths<br/><small>Implementation</small>"]:::held
    n333["NodePlatform<br/><small>Technical choice</small>"]:::held
    n334["Node process<br/><small>Implementation</small>"]:::unknown
    n335["Node programs<br/><small>Implementation</small>"]:::unknown
    n336["Node terminal<br/><small>Implementation</small>"]:::unknown
    n337["No installer in test<br/><small>Implementation</small>"]:::held
    n338["No registry in test<br/><small>Function</small>"]:::held
    n339["npm installs<br/><small>Implementation</small>"]:::unknown
    n340["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n341["npm's reports<br/><small>Implementation</small>"]:::unknown
    n342["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n343["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n344["Packages by their origin<br/><small>Implementation</small>"]:::held
    n345["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n346["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n347["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n348["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n349["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n350["Results kept in the process<br/><small>Implementation</small>"]:::held
    n351["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n352["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n353["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n354["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n355["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n356["Stopped clock<br/><small>Function</small>"]:::held
    n357["System clock<br/><small>Implementation</small>"]:::unknown
    n358["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n359["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n360["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n361["Trame's prelude<br/><small>Implementation</small>"]:::held
    n362["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n363["tsx loader<br/><small>Implementation</small>"]:::held
    n364["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n365["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n366["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n367["V8's coverage<br/><small>Implementation</small>"]:::held
    n368["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n369["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n370["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n371["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n372["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n373["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n374["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n375["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n376["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n377["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n378["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n379["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n380["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n381["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n382["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n383["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n384["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n385["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n386["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n387["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n388["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n389["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n390["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n391["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n392["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n393["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n394["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n395["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n396["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n397["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n398["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n399["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n400["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n401["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n402["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n403["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n404["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n405["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n406["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n407["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n408["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n409["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n410["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n411["Candidate dates<br/><small>Decision</small>"]:::neutral
    n412["Claim sets<br/><small>Decision</small>"]:::neutral
    n413["A specification that runs<br/><small>Goal</small>"]:::neutral
    n414["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n415["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n416["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n417["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n418["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n419["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n420["A single source of truth<br/><small>Goal</small>"]:::neutral
    n421["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n422["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n423["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n424["Generation 1<br/><small>Release</small>"]:::neutral
    n425["Generation 10<br/><small>Release</small>"]:::neutral
    n426["Generation 100<br/><small>Release</small>"]:::neutral
    n427["Generation 101<br/><small>Release</small>"]:::neutral
    n428["Generation 102<br/><small>Release</small>"]:::neutral
    n429["Generation 103<br/><small>Release</small>"]:::neutral
    n430["Generation 104<br/><small>Release</small>"]:::neutral
    n431["Generation 105<br/><small>Release</small>"]:::neutral
    n432["Generation 106<br/><small>Release</small>"]:::neutral
    n433["Generation 107<br/><small>Release</small>"]:::neutral
    n434["Generation 108<br/><small>Release</small>"]:::neutral
    n435["Generation 109<br/><small>Release</small>"]:::neutral
    n436["Generation 11<br/><small>Release</small>"]:::neutral
    n437["Generation 110<br/><small>Release</small>"]:::neutral
    n438["Generation 111<br/><small>Release</small>"]:::neutral
    n439["Generation 112<br/><small>Release</small>"]:::neutral
    n440["Generation 113<br/><small>Release</small>"]:::neutral
    n441["Generation 114<br/><small>Release</small>"]:::neutral
    n442["Generation 115<br/><small>Release</small>"]:::neutral
    n443["Generation 116<br/><small>Release</small>"]:::neutral
    n444["Generation 117<br/><small>Release</small>"]:::neutral
    n445["Generation 118<br/><small>Release</small>"]:::neutral
    n446["Generation 119<br/><small>Release</small>"]:::neutral
    n447["Generation 12<br/><small>Release</small>"]:::neutral
    n448["Generation 120<br/><small>Release</small>"]:::neutral
    n449["Generation 121<br/><small>Release</small>"]:::neutral
    n450["Generation 122<br/><small>Release</small>"]:::neutral
    n451["Generation 123<br/><small>Release</small>"]:::neutral
    n452["Generation 124<br/><small>Release</small>"]:::neutral
    n453["Generation 125<br/><small>Release</small>"]:::neutral
    n454["Generation 126<br/><small>Release</small>"]:::neutral
    n455["Generation 127<br/><small>Release</small>"]:::neutral
    n456["Generation 128<br/><small>Release</small>"]:::neutral
    n457["Generation 129<br/><small>Release</small>"]:::neutral
    n458["Generation 13<br/><small>Release</small>"]:::neutral
    n459["Generation 130<br/><small>Release</small>"]:::neutral
    n460["Generation 131<br/><small>Release</small>"]:::neutral
    n461["Generation 132<br/><small>Release</small>"]:::neutral
    n462["Generation 133<br/><small>Release</small>"]:::neutral
    n463["Generation 134<br/><small>Release</small>"]:::neutral
    n464["Generation 135<br/><small>Release</small>"]:::neutral
    n465["Generation 136<br/><small>Release</small>"]:::neutral
    n466["Generation 137<br/><small>Release</small>"]:::neutral
    n467["Generation 138<br/><small>Release</small>"]:::neutral
    n468["Generation 139<br/><small>Release</small>"]:::neutral
    n469["Generation 14<br/><small>Release</small>"]:::neutral
    n470["Generation 140<br/><small>Release</small>"]:::neutral
    n471["Generation 141<br/><small>Release</small>"]:::neutral
    n472["Generation 142<br/><small>Release</small>"]:::neutral
    n473["Generation 143<br/><small>Release</small>"]:::neutral
    n474["Generation 144<br/><small>Release</small>"]:::neutral
    n475["Generation 145<br/><small>Release</small>"]:::neutral
    n476["Generation 146<br/><small>Release</small>"]:::neutral
    n477["Generation 147<br/><small>Release</small>"]:::neutral
    n478["Generation 148<br/><small>Release</small>"]:::neutral
    n479["Generation 149<br/><small>Release</small>"]:::neutral
    n480["Generation 15<br/><small>Release</small>"]:::neutral
    n481["Generation 150<br/><small>Release</small>"]:::neutral
    n482["Generation 151<br/><small>Release</small>"]:::neutral
    n483["Generation 152<br/><small>Release</small>"]:::neutral
    n484["Generation 153<br/><small>Release</small>"]:::neutral
    n485["Generation 154<br/><small>Release</small>"]:::neutral
    n486["Generation 155<br/><small>Release</small>"]:::neutral
    n487["Generation 156<br/><small>Release</small>"]:::neutral
    n488["Generation 157<br/><small>Release</small>"]:::neutral
    n489["Generation 158<br/><small>Release</small>"]:::neutral
    n490["Generation 159<br/><small>Release</small>"]:::neutral
    n491["Generation 16<br/><small>Release</small>"]:::neutral
    n492["Generation 160<br/><small>Release</small>"]:::neutral
    n493["Generation 161<br/><small>Release</small>"]:::neutral
    n494["Generation 162<br/><small>Release</small>"]:::neutral
    n495["Generation 163<br/><small>Release</small>"]:::neutral
    n496["Generation 164<br/><small>Release</small>"]:::neutral
    n497["Generation 165<br/><small>Release</small>"]:::neutral
    n498["Generation 166<br/><small>Release</small>"]:::neutral
    n499["Generation 167<br/><small>Release</small>"]:::neutral
    n500["Generation 168<br/><small>Release</small>"]:::neutral
    n501["Generation 169<br/><small>Release</small>"]:::neutral
    n502["Generation 17<br/><small>Release</small>"]:::neutral
    n503["Generation 170<br/><small>Release</small>"]:::neutral
    n504["Generation 171<br/><small>Release</small>"]:::neutral
    n505["Generation 172<br/><small>Release</small>"]:::neutral
    n506["Generation 173<br/><small>Release</small>"]:::neutral
    n507["Generation 174<br/><small>Release</small>"]:::neutral
    n508["Generation 175<br/><small>Release</small>"]:::neutral
    n509["Generation 176<br/><small>Release</small>"]:::neutral
    n510["Generation 177<br/><small>Release</small>"]:::neutral
    n511["Generation 178<br/><small>Release</small>"]:::neutral
    n512["Generation 179<br/><small>Release</small>"]:::neutral
    n513["Generation 18<br/><small>Release</small>"]:::neutral
    n514["Generation 19<br/><small>Release</small>"]:::neutral
    n515["Generation 2<br/><small>Release</small>"]:::neutral
    n516["Generation 20<br/><small>Release</small>"]:::neutral
    n517["Generation 21<br/><small>Release</small>"]:::neutral
    n518["Generation 22<br/><small>Release</small>"]:::neutral
    n519["Generation 23<br/><small>Release</small>"]:::neutral
    n520["Generation 24<br/><small>Release</small>"]:::neutral
    n521["Generation 25<br/><small>Release</small>"]:::neutral
    n522["Generation 26<br/><small>Release</small>"]:::neutral
    n523["Generation 27<br/><small>Release</small>"]:::neutral
    n524["Generation 28<br/><small>Release</small>"]:::neutral
    n525["Generation 29<br/><small>Release</small>"]:::neutral
    n526["Generation 3<br/><small>Release</small>"]:::neutral
    n527["Generation 30<br/><small>Release</small>"]:::neutral
    n528["Generation 31<br/><small>Release</small>"]:::neutral
    n529["Generation 32<br/><small>Release</small>"]:::neutral
    n530["Generation 33<br/><small>Release</small>"]:::neutral
    n531["Generation 34<br/><small>Release</small>"]:::neutral
    n532["Generation 35<br/><small>Release</small>"]:::neutral
    n533["Generation 36<br/><small>Release</small>"]:::neutral
    n534["Generation 37<br/><small>Release</small>"]:::neutral
    n535["Generation 38<br/><small>Release</small>"]:::neutral
    n536["Generation 39<br/><small>Release</small>"]:::neutral
    n537["Generation 4<br/><small>Release</small>"]:::neutral
    n538["Generation 40<br/><small>Release</small>"]:::neutral
    n539["Generation 41<br/><small>Release</small>"]:::neutral
    n540["Generation 42<br/><small>Release</small>"]:::neutral
    n541["Generation 43<br/><small>Release</small>"]:::neutral
    n542["Generation 44<br/><small>Release</small>"]:::neutral
    n543["Generation 45<br/><small>Release</small>"]:::neutral
    n544["Generation 46<br/><small>Release</small>"]:::neutral
    n545["Generation 47<br/><small>Release</small>"]:::neutral
    n546["Generation 48<br/><small>Release</small>"]:::neutral
    n547["Generation 49<br/><small>Release</small>"]:::neutral
    n548["Generation 5<br/><small>Release</small>"]:::neutral
    n549["Generation 50<br/><small>Release</small>"]:::neutral
    n550["Generation 51<br/><small>Release</small>"]:::neutral
    n551["Generation 52<br/><small>Release</small>"]:::neutral
    n552["Generation 53<br/><small>Release</small>"]:::neutral
    n553["Generation 54<br/><small>Release</small>"]:::neutral
    n554["Generation 55<br/><small>Release</small>"]:::neutral
    n555["Generation 56<br/><small>Release</small>"]:::neutral
    n556["Generation 57<br/><small>Release</small>"]:::neutral
    n557["Generation 58<br/><small>Release</small>"]:::neutral
    n558["Generation 59<br/><small>Release</small>"]:::neutral
    n559["Generation 6<br/><small>Release</small>"]:::neutral
    n560["Generation 60<br/><small>Release</small>"]:::neutral
    n561["Generation 61<br/><small>Release</small>"]:::neutral
    n562["Generation 62<br/><small>Release</small>"]:::neutral
    n563["Generation 63<br/><small>Release</small>"]:::neutral
    n564["Generation 64<br/><small>Release</small>"]:::neutral
    n565["Generation 65<br/><small>Release</small>"]:::neutral
    n566["Generation 66<br/><small>Release</small>"]:::neutral
    n567["Generation 67<br/><small>Release</small>"]:::neutral
    n568["Generation 68<br/><small>Release</small>"]:::neutral
    n569["Generation 69<br/><small>Release</small>"]:::neutral
    n570["Generation 7<br/><small>Release</small>"]:::neutral
    n571["Generation 70<br/><small>Release</small>"]:::neutral
    n572["Generation 71<br/><small>Release</small>"]:::neutral
    n573["Generation 72<br/><small>Release</small>"]:::neutral
    n574["Generation 73<br/><small>Release</small>"]:::neutral
    n575["Generation 74<br/><small>Release</small>"]:::neutral
    n576["Generation 75<br/><small>Release</small>"]:::neutral
    n577["Generation 76<br/><small>Release</small>"]:::neutral
    n578["Generation 77<br/><small>Release</small>"]:::neutral
    n579["Generation 78<br/><small>Release</small>"]:::neutral
    n580["Generation 79<br/><small>Release</small>"]:::neutral
    n581["Generation 8<br/><small>Release</small>"]:::neutral
    n582["Generation 80<br/><small>Release</small>"]:::neutral
    n583["Generation 81<br/><small>Release</small>"]:::neutral
    n584["Generation 82<br/><small>Release</small>"]:::neutral
    n585["Generation 83<br/><small>Release</small>"]:::neutral
    n586["Generation 84<br/><small>Release</small>"]:::neutral
    n587["Generation 85<br/><small>Release</small>"]:::neutral
    n588["Generation 86<br/><small>Release</small>"]:::neutral
    n589["Generation 87<br/><small>Release</small>"]:::neutral
    n590["Generation 88<br/><small>Release</small>"]:::neutral
    n591["Generation 89<br/><small>Release</small>"]:::neutral
    n592["Generation 9<br/><small>Release</small>"]:::neutral
    n593["Generation 90<br/><small>Release</small>"]:::neutral
    n594["Generation 91<br/><small>Release</small>"]:::neutral
    n595["Generation 92<br/><small>Release</small>"]:::neutral
    n596["Generation 93<br/><small>Release</small>"]:::neutral
    n597["Generation 94<br/><small>Release</small>"]:::neutral
    n598["Generation 95<br/><small>Release</small>"]:::neutral
    n599["Generation 96<br/><small>Release</small>"]:::neutral
    n600["Generation 97<br/><small>Release</small>"]:::neutral
    n601["Generation 98<br/><small>Release</small>"]:::neutral
    n602["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n603["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n604["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n605["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n606["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n607["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n608["The page in HTML<br/><small>Technical choice</small>"]:::held
    n609["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n610["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n611["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n612["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n613["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n614["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n615["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n616["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n617["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n618["Branches to class<br/><small>Decision</small>"]:::neutral
    n619["A compilation given back<br/><small>Scenario</small>"]:::held
    n620["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n621["V8 counts each way<br/><small>Scenario</small>"]:::held
    n622["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n623["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n624["EngineReckons<br/><small>Scenario</small>"]:::held
    n625["Shape of the example<br/><small>Decision</small>"]:::neutral
    n626["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n627["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n628["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n629["The first sample add-on<br/><small>Function</small>"]:::held
    n630["The graph as before<br/><small>Scenario</small>"]:::held
    n631["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n632["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n633["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n634["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n635["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n636["Seals and days of the compilations kept apart<br/><small>Decision</small>"]:::neutral
    n637["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n638["A name read apart<br/><small>Decision</small>"]:::neutral
    n639["Another project read apart<br/><small>Scenario</small>"]:::held
    n640["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n641["A sample extension point<br/><small>Port</small>"]:::neutral
    n642["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n643["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
    n644["The second sample add-on<br/><small>Function</small>"]:::held
    n645["A file with a type error<br/><small>Decision</small>"]:::neutral
    n646["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n647["Advance<br/><small>Entry point</small>"]:::held
    n648["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n649["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n650["A project that uses Trame keeps its own workflows<br/><small>Architecture decision</small>"]:::held
    n651["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n652["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n653["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n654["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n655["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n656["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n657["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n658["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n659["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n660["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n661["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n662["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n663["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n664["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n665["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n666["How a generation is made<br/><small>Policy</small>"]:::neutral
    n667["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n668["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n669["The graph page<br/><small>Artefact</small>"]:::held
    n670["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n671["The graph page opens<br/><small>Check</small>"]:::held
    n672["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n673["What the graph page is asked<br/><small>Function</small>"]:::held
    n674["How a generation advances<br/><small>Decision</small>"]:::neutral
    n675["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n676["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n677["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n678["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n679["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n680["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n681["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n682["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n683["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
    n684["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
    n685["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n686["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n687["How a change merges<br/><small>Policy</small>"]:::neutral
    n688["The next generation<br/><small>Shipment</small>"]:::unknown
    n689["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n690["The npm workflow<br/><small>Artefact</small>"]:::held
    n691["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n692["On npm<br/><small>Shipment</small>"]:::unknown
    n693["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n694["Open the graph page<br/><small>Entry point</small>"]:::held
    n695["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n696["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n697["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n698["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n699["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n700["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n701["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n702["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n703["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n704["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n705["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n706["How Trame's site is made<br/><small>Function</small>"]:::held
    n707["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n708["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n709["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n710["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n711["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n712["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n713["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n714["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n715["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n716["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n717["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n718["The repository's projects<br/><small>Decision</small>"]:::neutral
    n719["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n720["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n721["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n722["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n723["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n724["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n725["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n726["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n727["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n728["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n729["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n730["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n731["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n732["How the repository is set<br/><small>Policy</small>"]:::neutral
    n733["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n734["The repository's site<br/><small>Artefact</small>"]:::unknown
    n735["The way of the site<br/><small>Policy</small>"]:::neutral
    n736["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n737["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n738["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n739["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n740["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
    n741["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n742["Poselia apart from the site<br/><small>Repeal</small>"]:::neutral
    n743["The site's workflow<br/><small>Artefact</small>"]:::held
    n744["What it states, published<br/><small>Obligation</small>"]:::neutral
    n745["The engine<br/><small>Artefact</small>"]:::unknown
    n746["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n747["Trame's repository<br/><small>Decision</small>"]:::neutral
    n748["Trame moved to an organization<br/><small>Amendment</small>"]:::neutral
    n749["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n750["What Trame's site holds<br/><small>Decision</small>"]:::neutral
    n751["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n752["Every way, checked<br/><small>Technical choice</small>"]:::held
    n753["The key git signs with<br/><small>Technical choice</small>"]:::held
    n754["A measure recorded<br/><small>Function</small>"]:::held
    n755["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n756["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n757["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n758["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n759["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n760["Who a program is given<br/><small>Function</small>"]:::held
    n761["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n762["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n763["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n764["Ship only what holds<br/><small>Requirement</small>"]:::held
    n765["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n766["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n767["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n768["Source maps<br/><small>Standard</small>"]:::neutral
    n769["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n770["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n771["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n772["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n773["Checks of a body<br/><small>Function</small>"]:::held
    n774["Captures<br/><small>Standard</small>"]:::neutral
    n775["Categories of literals<br/><small>Decision</small>"]:::neutral
    n776["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n777["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n778["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n779["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n780["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n781["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n782["Attribute<br/><small>Syntax element</small>"]:::held
    n783["Comment<br/><small>Syntax element</small>"]:::held
    n784["Text<br/><small>Syntax element</small>"]:::held
    n785["HCL<br/><small>Standard</small>"]:::neutral
    n786["Value<br/><small>Syntax element</small>"]:::held
    n787["Module call<br/><small>Syntax element</small>"]:::held
    n788["Terraform<br/><small>Language</small>"]:::held
    n789["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n790["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n791["Terraform modules<br/><small>Standard</small>"]:::neutral
    n792["Terraform's types<br/><small>Standard</small>"]:::neutral
    n793["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n794["Names of a program<br/><small>Decision</small>"]:::neutral
    n795["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n626
  n1 -->|Approves| n632
  n2 -->|Approves| n681
  n3 -->|Approves| n682
  n4 -->|Approves| n680
  n5 -->|Approves| n709
  n6 -->|Approves| n710
  n7 -->|Approves| n720
  n8 -->|Approves| n721
  n9 -->|Approves| n722
  n10 -->|Approves| n723
  n11 -->|Approves| n719
  n12 -->|Approves| n108
  n13 -->|Approves| n109
  n14 -->|Approves| n739
  n15 -->|Approves| n738
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n421
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n421
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n421
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n413
  n58 -->|Depends on| n59
  n62 -->|Serves| n413
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n414
  n64 -->|Verifies| n144
  n64 -->|Verifies| n129
  n64 -->|In| n47
  n64 -->|Depends on| n144
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n163
  n64 -->|Depends on| n766
  n64 -->|Depends on| n65
  n64 -->|Depends on| n167
  n64 -->|Depends on| n270
  n66 -->|Verifies| n119
  n66 -->|Verifies| n197
  n66 -->|In| n47
  n66 -->|Depends on| n119
  n66 -->|Depends on| n37
  n66 -->|Depends on| n51
  n66 -->|Depends on| n46
  n66 -->|Depends on| n36
  n66 -->|Depends on| n34
  n66 -->|Depends on| n163
  n66 -->|Depends on| n22
  n66 -->|Depends on| n24
  n66 -->|Depends on| n167
  n66 -->|Depends on| n259
  n66 -->|Depends on| n67
  n66 -->|Depends on| n270
  n68 -->|Verifies| n119
  n68 -->|In| n47
  n68 -->|Depends on| n119
  n68 -->|Depends on| n37
  n68 -->|Depends on| n51
  n68 -->|Depends on| n46
  n68 -->|Depends on| n36
  n68 -->|Depends on| n34
  n68 -->|Depends on| n163
  n68 -->|Depends on| n22
  n68 -->|Depends on| n24
  n68 -->|Depends on| n167
  n68 -->|Depends on| n259
  n68 -->|Depends on| n67
  n68 -->|Depends on| n227
  n68 -->|Depends on| n260
  n68 -->|Depends on| n270
  n71 -->|Verifies| n781
  n71 -->|Verifies| n773
  n71 -->|Verifies| n368
  n71 -->|In| n47
  n71 -->|Depends on| n781
  n71 -->|Depends on| n773
  n71 -->|Depends on| n72
  n71 -->|Depends on| n263
  n71 -->|Depends on| n270
  n74 -->|Verifies| n329
  n74 -->|Verifies| n328
  n74 -->|In| n47
  n74 -->|Depends on| n21
  n74 -->|Depends on| n46
  n74 -->|Depends on| n167
  n74 -->|Depends on| n116
  n74 -->|Depends on| n269
  n74 -->|Depends on| n161
  n74 -->|Depends on| n270
  n75 -->|Verifies| n122
  n75 -->|Verifies| n123
  n75 -->|Verifies| n191
  n75 -->|Verifies| n795
  n75 -->|Verifies| n793
  n75 -->|Verifies| n231
  n75 -->|Verifies| n356
  n75 -->|In| n47
  n75 -->|Depends on| n122
  n75 -->|Depends on| n51
  n75 -->|Depends on| n46
  n75 -->|Depends on| n167
  n75 -->|Depends on| n163
  n75 -->|Depends on| n70
  n75 -->|Depends on| n158
  n75 -->|Depends on| n260
  n75 -->|Depends on| n270
  n76 -->|Verifies| n149
  n76 -->|In| n47
  n76 -->|Depends on| n149
  n76 -->|Depends on| n37
  n76 -->|Depends on| n51
  n76 -->|Depends on| n167
  n76 -->|Depends on| n70
  n76 -->|Depends on| n107
  n76 -->|Depends on| n270
  n77 -->|Verifies| n143
  n77 -->|In| n47
  n77 -->|Depends on| n143
  n77 -->|Depends on| n51
  n77 -->|Depends on| n46
  n77 -->|Depends on| n36
  n77 -->|Depends on| n34
  n77 -->|Depends on| n163
  n77 -->|Depends on| n167
  n77 -->|Depends on| n260
  n77 -->|Depends on| n270
  n78 -->|Verifies| n127
  n78 -->|Verifies| n214
  n78 -->|Verifies| n352
  n78 -->|Verifies| n174
  n78 -->|Verifies| n175
  n78 -->|Verifies| n179
  n78 -->|Verifies| n186
  n78 -->|Verifies| n181
  n78 -->|Verifies| n183
  n78 -->|Verifies| n184
  n78 -->|Verifies| n185
  n78 -->|Verifies| n182
  n78 -->|Verifies| n180
  n78 -->|In| n47
  n78 -->|Depends on| n127
  n78 -->|Depends on| n37
  n78 -->|Depends on| n46
  n78 -->|Depends on| n176
  n78 -->|Depends on| n167
  n78 -->|Depends on| n260
  n78 -->|Depends on| n270
  n79 -->|Verifies| n139
  n79 -->|Verifies| n211
  n79 -->|Verifies| n195
  n79 -->|Verifies| n222
  n79 -->|In| n47
  n79 -->|Depends on| n139
  n79 -->|Depends on| n167
  n79 -->|Depends on| n163
  n79 -->|Depends on| n270
  n80 -->|Verifies| n128
  n80 -->|Verifies| n761
  n80 -->|In| n47
  n80 -->|Depends on| n128
  n80 -->|Depends on| n761
  n80 -->|Depends on| n24
  n80 -->|Depends on| n36
  n80 -->|Depends on| n34
  n80 -->|Depends on| n163
  n80 -->|Depends on| n19
  n80 -->|Depends on| n65
  n80 -->|Depends on| n102
  n80 -->|Depends on| n270
  n81 -->|Verifies| n144
  n81 -->|Verifies| n129
  n81 -->|Verifies| n117
  n81 -->|In| n47
  n81 -->|Depends on| n144
  n81 -->|Depends on| n51
  n81 -->|Depends on| n36
  n81 -->|Depends on| n34
  n81 -->|Depends on| n163
  n81 -->|Depends on| n766
  n81 -->|Depends on| n102
  n81 -->|Depends on| n167
  n81 -->|Depends on| n270
  n82 -->|Verifies| n131
  n82 -->|In| n47
  n82 -->|Depends on| n131
  n82 -->|Depends on| n106
  n82 -->|Depends on| n270
  n83 -->|Verifies| n132
  n83 -->|In| n47
  n83 -->|Depends on| n132
  n83 -->|Depends on| n51
  n83 -->|Depends on| n167
  n83 -->|Depends on| n270
  n84 -->|Verifies| n193
  n84 -->|Verifies| n213
  n84 -->|In| n47
  n84 -->|Depends on| n193
  n84 -->|Depends on| n37
  n84 -->|Depends on| n36
  n84 -->|Depends on| n19
  n84 -->|Depends on| n110
  n84 -->|Depends on| n102
  n84 -->|Depends on| n761
  n84 -->|Depends on| n24
  n84 -->|Depends on| n270
  n85 -->|Verifies| n152
  n85 -->|In| n47
  n85 -->|Depends on| n152
  n85 -->|Depends on| n193
  n85 -->|Depends on| n221
  n85 -->|Depends on| n36
  n85 -->|Depends on| n46
  n85 -->|Depends on| n167
  n85 -->|Depends on| n260
  n85 -->|Depends on| n270
  n86 -->|Verifies| n125
  n86 -->|Verifies| n141
  n86 -->|Verifies| n133
  n86 -->|In| n47
  n86 -->|Depends on| n125
  n86 -->|Depends on| n133
  n86 -->|Depends on| n37
  n86 -->|Depends on| n46
  n86 -->|Depends on| n167
  n86 -->|Depends on| n102
  n86 -->|Depends on| n270
  n87 -->|Verifies| n147
  n87 -->|Verifies| n229
  n87 -->|Verifies| n322
  n87 -->|In| n47
  n87 -->|Depends on| n147
  n87 -->|Depends on| n37
  n87 -->|Depends on| n51
  n87 -->|Depends on| n46
  n87 -->|Depends on| n36
  n87 -->|Depends on| n34
  n87 -->|Depends on| n163
  n87 -->|Depends on| n110
  n87 -->|Depends on| n102
  n87 -->|Depends on| n167
  n87 -->|Depends on| n270
  n87 -->|Depends on| n766
  n88 -->|Verifies| n154
  n88 -->|Verifies| n344
  n88 -->|Verifies| n321
  n88 -->|Verifies| n337
  n88 -->|In| n47
  n88 -->|Depends on| n154
  n88 -->|Depends on| n37
  n88 -->|Depends on| n51
  n88 -->|Depends on| n22
  n88 -->|Depends on| n36
  n88 -->|Depends on| n34
  n88 -->|Depends on| n163
  n88 -->|Depends on| n110
  n88 -->|Depends on| n102
  n88 -->|Depends on| n167
  n88 -->|Depends on| n270
  n88 -->|Depends on| n162
  n88 -->|Depends on| n24
  n89 -->|Verifies| n137
  n89 -->|Verifies| n139
  n89 -->|Verifies| n200
  n89 -->|Verifies| n216
  n89 -->|Verifies| n754
  n89 -->|Verifies| n140
  n89 -->|Verifies| n193
  n89 -->|In| n47
  n89 -->|Depends on| n137
  n89 -->|Depends on| n139
  n89 -->|Depends on| n140
  n89 -->|Depends on| n16
  n89 -->|Depends on| n46
  n89 -->|Depends on| n37
  n89 -->|Depends on| n24
  n89 -->|Depends on| n22
  n89 -->|Depends on| n34
  n89 -->|Depends on| n163
  n89 -->|Depends on| n755
  n89 -->|Depends on| n167
  n89 -->|Depends on| n90
  n89 -->|Depends on| n270
  n91 -->|Verifies| n124
  n91 -->|Verifies| n338
  n91 -->|In| n47
  n91 -->|Depends on| n124
  n91 -->|Depends on| n37
  n91 -->|Depends on| n51
  n91 -->|Depends on| n46
  n91 -->|Depends on| n110
  n91 -->|Depends on| n167
  n91 -->|Depends on| n270
  n91 -->|Depends on| n287
  n92 -->|Verifies| n135
  n92 -->|Verifies| n209
  n92 -->|Verifies| n337
  n92 -->|Verifies| n714
  n92 -->|In| n47
  n92 -->|Depends on| n135
  n92 -->|Depends on| n209
  n92 -->|Depends on| n23
  n92 -->|Depends on| n22
  n92 -->|Depends on| n34
  n92 -->|Depends on| n36
  n92 -->|Depends on| n46
  n92 -->|Depends on| n159
  n92 -->|Depends on| n260
  n92 -->|Depends on| n270
  n93 -->|Verifies| n153
  n93 -->|Verifies| n344
  n93 -->|Verifies| n321
  n93 -->|In| n47
  n93 -->|Depends on| n153
  n93 -->|Depends on| n37
  n93 -->|Depends on| n51
  n93 -->|Depends on| n36
  n93 -->|Depends on| n34
  n93 -->|Depends on| n163
  n93 -->|Depends on| n110
  n93 -->|Depends on| n167
  n93 -->|Depends on| n270
  n94 -->|Verifies| n142
  n94 -->|In| n47
  n94 -->|Depends on| n142
  n94 -->|Depends on| n139
  n94 -->|Depends on| n167
  n94 -->|Depends on| n270
  n95 -->|Verifies| n126
  n95 -->|Verifies| n173
  n95 -->|In| n47
  n95 -->|Depends on| n126
  n95 -->|Depends on| n37
  n95 -->|Depends on| n51
  n95 -->|Depends on| n110
  n95 -->|Depends on| n102
  n95 -->|Depends on| n167
  n95 -->|Depends on| n270
  n96 -->|Verifies| n193
  n96 -->|In| n47
  n96 -->|Depends on| n193
  n96 -->|Depends on| n37
  n96 -->|Depends on| n36
  n96 -->|Depends on| n19
  n96 -->|Depends on| n110
  n96 -->|Depends on| n73
  n96 -->|Depends on| n270
  n97 -->|Verifies| n143
  n97 -->|Verifies| n207
  n97 -->|Verifies| n193
  n97 -->|In| n47
  n97 -->|Depends on| n143
  n97 -->|Depends on| n37
  n97 -->|Depends on| n51
  n97 -->|Depends on| n36
  n97 -->|Depends on| n34
  n97 -->|Depends on| n163
  n97 -->|Depends on| n167
  n97 -->|Depends on| n110
  n97 -->|Depends on| n73
  n97 -->|Depends on| n270
  n99 -->|Verifies| n760
  n99 -->|In| n47
  n99 -->|Depends on| n760
  n99 -->|Depends on| n98
  n99 -->|Depends on| n167
  n99 -->|Depends on| n270
  n100 -->|Verifies| n125
  n100 -->|Verifies| n141
  n100 -->|Verifies| n133
  n100 -->|Verifies| n148
  n100 -->|In| n47
  n100 -->|Depends on| n125
  n100 -->|Depends on| n133
  n100 -->|Depends on| n141
  n100 -->|Depends on| n139
  n100 -->|Depends on| n37
  n100 -->|Depends on| n46
  n100 -->|Depends on| n167
  n100 -->|Depends on| n102
  n100 -->|Depends on| n260
  n100 -->|Depends on| n270
  n101 -->|Verifies| n134
  n101 -->|Verifies| n118
  n101 -->|Verifies| n151
  n101 -->|In| n47
  n101 -->|Depends on| n134
  n101 -->|Depends on| n37
  n101 -->|Depends on| n51
  n101 -->|Depends on| n36
  n101 -->|Depends on| n34
  n101 -->|Depends on| n165
  n101 -->|Depends on| n102
  n101 -->|Depends on| n167
  n101 -->|Depends on| n270
  n101 -->|Depends on| n170
  n101 -->|Depends on| n163
  n103 -->|Verifies| n134
  n103 -->|Verifies| n145
  n103 -->|Verifies| n151
  n103 -->|In| n47
  n103 -->|Depends on| n134
  n103 -->|Depends on| n37
  n103 -->|Depends on| n51
  n103 -->|Depends on| n36
  n103 -->|Depends on| n34
  n103 -->|Depends on| n163
  n103 -->|Depends on| n110
  n103 -->|Depends on| n102
  n103 -->|Depends on| n165
  n103 -->|Depends on| n227
  n103 -->|Depends on| n167
  n103 -->|Depends on| n270
  n103 -->|Depends on| n162
  n103 -->|Depends on| n170
  n104 -->|Verifies| n143
  n104 -->|Verifies| n207
  n104 -->|In| n47
  n104 -->|Depends on| n143
  n104 -->|Depends on| n24
  n104 -->|Depends on| n22
  n104 -->|Depends on| n46
  n104 -->|Depends on| n36
  n104 -->|Depends on| n34
  n104 -->|Depends on| n163
  n104 -->|Depends on| n167
  n104 -->|Depends on| n215
  n104 -->|Depends on| n69
  n104 -->|Depends on| n268
  n104 -->|Depends on| n270
  n105 -->|Verifies| n146
  n105 -->|Verifies| n322
  n105 -->|In| n47
  n105 -->|Depends on| n146
  n105 -->|Depends on| n37
  n105 -->|Depends on| n51
  n105 -->|Depends on| n167
  n105 -->|Depends on| n270
  n105 -->|Depends on| n162
  n105 -->|Depends on| n102
  n108 -->|Amends| n110
  n109 -->|Amends| n102
  n111 -->|Verifies| n150
  n111 -->|Verifies| n144
  n111 -->|Verifies| n129
  n111 -->|Verifies| n761
  n111 -->|Verifies| n130
  n111 -->|Verifies| n217
  n111 -->|Verifies| n763
  n111 -->|Verifies| n330
  n111 -->|Verifies| n197
  n111 -->|In| n47
  n111 -->|Depends on| n150
  n111 -->|Depends on| n144
  n111 -->|Depends on| n37
  n111 -->|Depends on| n51
  n111 -->|Depends on| n46
  n111 -->|Depends on| n36
  n111 -->|Depends on| n34
  n111 -->|Depends on| n23
  n111 -->|Depends on| n24
  n111 -->|Depends on| n193
  n111 -->|Depends on| n19
  n111 -->|Depends on| n261
  n111 -->|Depends on| n163
  n111 -->|Depends on| n766
  n111 -->|Depends on| n110
  n111 -->|Depends on| n102
  n111 -->|Depends on| n167
  n111 -->|Depends on| n270
  n112 -->|Verifies| n150
  n112 -->|Verifies| n217
  n112 -->|In| n47
  n112 -->|Depends on| n150
  n112 -->|Depends on| n37
  n112 -->|Depends on| n46
  n112 -->|Depends on| n36
  n112 -->|Depends on| n34
  n112 -->|Depends on| n23
  n112 -->|Depends on| n24
  n112 -->|Depends on| n193
  n112 -->|Depends on| n19
  n112 -->|Depends on| n217
  n112 -->|Depends on| n260
  n112 -->|Depends on| n163
  n112 -->|Depends on| n766
  n112 -->|Depends on| n110
  n112 -->|Depends on| n102
  n112 -->|Depends on| n167
  n112 -->|Depends on| n270
  n113 -->|Verifies| n789
  n113 -->|In| n47
  n113 -->|Depends on| n781
  n113 -->|Depends on| n788
  n113 -->|Depends on| n789
  n113 -->|Depends on| n114
  n113 -->|Depends on| n270
  n115 -->|Verifies| n120
  n115 -->|Verifies| n121
  n115 -->|Verifies| n319
  n115 -->|In| n47
  n115 -->|Depends on| n120
  n115 -->|Depends on| n51
  n115 -->|Depends on| n36
  n115 -->|Depends on| n34
  n115 -->|Depends on| n167
  n115 -->|Depends on| n69
  n115 -->|Depends on| n270
  n117 -->|Serves| n764
  n118 -->|Serves| n413
  n118 -->|Depends on| n223
  n118 -->|Depends on| n260
  n119 -->|Serves| n413
  n119 -->|Part of| n48
  n119 -->|Depends on| n139
  n119 -->|Depends on| n197
  n119 -->|Depends on| n167
  n119 -->|Depends on| n163
  n119 -->|Depends on| n226
  n119 -->|Depends on| n224
  n119 -->|Depends on| n316
  n119 -->|Depends on| n358
  n119 -->|Depends on| n168
  n119 -->|Depends on| n38
  n119 -->|Depends on| n23
  n119 -->|Depends on| n22
  n119 -->|Depends on| n24
  n119 -->|Depends on| n34
  n119 -->|Depends on| n25
  n119 -->|Depends on| n198
  n119 -->|Depends on| n45
  n119 -->|Depends on| n260
  n119 -->|Depends on| n259
  n119 -->|Depends on| n227
  n119 -->|Depends on| n228
  n119 -->|Depends on| n230
  n119 -->|Depends on| n229
  n119 -->|Depends on| n19
  n119 -->|Depends on| n213
  n119 -->|Depends on| n162
  n119 -->|Depends on| n231
  n119 -->|Depends on| n165
  n120 -->|Serves| n420
  n120 -->|Part of| n48
  n120 -->|Depends on| n139
  n120 -->|Depends on| n121
  n120 -->|Depends on| n16
  n120 -->|Depends on| n45
  n120 -->|Depends on| n260
  n121 -->|Serves| n420
  n121 -->|Depends on| n139
  n121 -->|Depends on| n208
  n121 -->|Depends on| n35
  n121 -->|Depends on| n215
  n121 -->|Depends on| n213
  n121 -->|Depends on| n163
  n121 -->|Depends on| n34
  n121 -->|Depends on| n260
  n121 -->|Depends on| n155
  n122 -->|Serves| n413
  n122 -->|Part of| n48
  n122 -->|Depends on| n139
  n122 -->|Depends on| n123
  n122 -->|Depends on| n24
  n122 -->|Depends on| n34
  n122 -->|Depends on| n45
  n122 -->|Depends on| n260
  n123 -->|Serves| n413
  n123 -->|Depends on| n139
  n123 -->|Depends on| n191
  n123 -->|Depends on| n260
  n124 -->|Serves| n420
  n124 -->|Part of| n48
  n124 -->|Depends on| n139
  n124 -->|Depends on| n33
  n124 -->|Depends on| n287
  n124 -->|Depends on| n163
  n124 -->|Depends on| n22
  n124 -->|Depends on| n24
  n124 -->|Depends on| n34
  n124 -->|Depends on| n295
  n124 -->|Depends on| n45
  n124 -->|Depends on| n260
  n125 -->|Serves| n413
  n125 -->|Part of| n48
  n125 -->|Depends on| n167
  n125 -->|Depends on| n139
  n125 -->|Depends on| n148
  n125 -->|Depends on| n193
  n125 -->|Depends on| n221
  n125 -->|Depends on| n123
  n125 -->|Depends on| n141
  n125 -->|Depends on| n24
  n125 -->|Depends on| n34
  n125 -->|Depends on| n36
  n125 -->|Depends on| n45
  n125 -->|Depends on| n260
  n125 -->|Depends on| n16
  n125 -->|Depends on| n142
  n125 -->|Depends on| n140
  n126 -->|Serves| n413
  n126 -->|Part of| n48
  n126 -->|Depends on| n139
  n126 -->|Depends on| n191
  n126 -->|Depends on| n123
  n126 -->|Depends on| n18
  n126 -->|Depends on| n173
  n126 -->|Depends on| n298
  n126 -->|Depends on| n172
  n126 -->|Depends on| n22
  n126 -->|Depends on| n24
  n126 -->|Depends on| n34
  n126 -->|Depends on| n45
  n126 -->|Depends on| n260
  n127 -->|Serves| n413
  n127 -->|Part of| n48
  n127 -->|Depends on| n139
  n127 -->|Depends on| n177
  n127 -->|Depends on| n45
  n127 -->|Depends on| n260
  n127 -->|Depends on| n118
  n128 -->|Serves| n764
  n128 -->|Depends on| n761
  n128 -->|Depends on| n22
  n128 -->|Depends on| n34
  n128 -->|Depends on| n260
  n129 -->|Serves| n764
  n129 -->|Depends on| n167
  n129 -->|Depends on| n761
  n129 -->|Depends on| n117
  n129 -->|Depends on| n260
  n130 -->|Serves| n413
  n130 -->|Depends on| n118
  n130 -->|Depends on| n260
  n131 -->|Serves| n413
  n131 -->|Depends on| n50
  n132 -->|Serves| n413
  n132 -->|Part of| n48
  n132 -->|Depends on| n139
  n132 -->|Depends on| n131
  n132 -->|Depends on| n22
  n132 -->|Depends on| n24
  n132 -->|Depends on| n34
  n132 -->|Depends on| n45
  n132 -->|Depends on| n167
  n132 -->|Depends on| n260
  n133 -->|Serves| n413
  n133 -->|Part of| n48
  n133 -->|Depends on| n139
  n133 -->|Depends on| n141
  n133 -->|Depends on| n221
  n133 -->|Depends on| n45
  n133 -->|Depends on| n260
  n134 -->|Serves| n420
  n134 -->|Part of| n48
  n134 -->|Depends on| n139
  n134 -->|Depends on| n163
  n134 -->|Depends on| n213
  n134 -->|Depends on| n35
  n134 -->|Depends on| n165
  n134 -->|Depends on| n227
  n134 -->|Depends on| n22
  n134 -->|Depends on| n24
  n134 -->|Depends on| n34
  n134 -->|Depends on| n45
  n134 -->|Depends on| n260
  n134 -->|Depends on| n36
  n134 -->|Depends on| n167
  n134 -->|Depends on| n145
  n134 -->|Depends on| n162
  n134 -->|Depends on| n118
  n134 -->|Depends on| n141
  n134 -->|Depends on| n151
  n134 -->|Depends on| n197
  n135 -->|Serves| n420
  n135 -->|Part of| n48
  n135 -->|Depends on| n139
  n135 -->|Depends on| n209
  n135 -->|Depends on| n32
  n135 -->|Depends on| n22
  n135 -->|Depends on| n34
  n135 -->|Depends on| n45
  n135 -->|Depends on| n260
  n136 -->|Serves| n420
  n136 -->|Applied by| n209
  n136 -->|Applied by| n135
  n137 -->|Serves| n413
  n137 -->|Part of| n48
  n137 -->|Depends on| n139
  n137 -->|Depends on| n20
  n137 -->|Depends on| n45
  n138 -->|Serves| n421
  n138 -->|Applied by| n137
  n138 -->|Applied by| n200
  n138 -->|Applied by| n754
  n138 -->|Applied by| n755
  n139 -->|Serves| n413
  n139 -->|Depends on| n167
  n139 -->|Depends on| n193
  n139 -->|Depends on| n192
  n139 -->|Depends on| n205
  n139 -->|Depends on| n221
  n139 -->|Depends on| n207
  n139 -->|Depends on| n45
  n139 -->|Depends on| n36
  n139 -->|Depends on| n19
  n139 -->|Depends on| n418
  n139 -->|Depends on| n260
  n139 -->|Depends on| n163
  n139 -->|Depends on| n215
  n139 -->|Depends on| n141
  n139 -->|Depends on| n161
  n139 -->|Depends on| n208
  n139 -->|Depends on| n34
  n139 -->|Depends on| n22
  n139 -->|Depends on| n781
  n139 -->|Depends on| n211
  n139 -->|Depends on| n195
  n139 -->|Depends on| n200
  n139 -->|Depends on| n222
  n139 -->|Depends on| n213
  n140 -->|Serves| n413
  n140 -->|Depends on| n121
  n140 -->|Depends on| n129
  n140 -->|Depends on| n128
  n140 -->|Depends on| n761
  n140 -->|Depends on| n754
  n140 -->|Depends on| n130
  n140 -->|Depends on| n34
  n141 -->|Serves| n413
  n141 -->|Depends on| n223
  n141 -->|Depends on| n260
  n142 -->|Serves| n413
  n142 -->|Depends on| n300
  n142 -->|Depends on| n123
  n142 -->|Depends on| n191
  n142 -->|Depends on| n18
  n142 -->|Depends on| n173
  n142 -->|Depends on| n298
  n142 -->|Depends on| n34
  n142 -->|Depends on| n260
  n143 -->|Serves| n420
  n143 -->|Part of| n48
  n143 -->|Depends on| n139
  n143 -->|Depends on| n207
  n143 -->|Depends on| n24
  n143 -->|Depends on| n45
  n143 -->|Depends on| n260
  n144 -->|Serves| n764
  n144 -->|Part of| n48
  n144 -->|Depends on| n167
  n144 -->|Depends on| n139
  n144 -->|Depends on| n129
  n144 -->|Depends on| n761
  n144 -->|Depends on| n130
  n144 -->|Depends on| n24
  n144 -->|Depends on| n34
  n144 -->|Depends on| n45
  n144 -->|Depends on| n260
  n145 -->|Serves| n420
  n146 -->|Serves| n420
  n146 -->|Part of| n48
  n146 -->|Depends on| n139
  n146 -->|Depends on| n163
  n146 -->|Depends on| n213
  n146 -->|Depends on| n162
  n146 -->|Depends on| n22
  n146 -->|Depends on| n23
  n146 -->|Depends on| n34
  n146 -->|Depends on| n45
  n146 -->|Depends on| n260
  n147 -->|Serves| n420
  n147 -->|Part of| n48
  n147 -->|Depends on| n139
  n147 -->|Depends on| n163
  n147 -->|Depends on| n213
  n147 -->|Depends on| n208
  n147 -->|Depends on| n257
  n147 -->|Depends on| n256
  n147 -->|Depends on| n230
  n147 -->|Depends on| n229
  n147 -->|Depends on| n22
  n147 -->|Depends on| n24
  n147 -->|Depends on| n23
  n147 -->|Depends on| n34
  n147 -->|Depends on| n25
  n147 -->|Depends on| n198
  n147 -->|Depends on| n19
  n147 -->|Depends on| n45
  n147 -->|Depends on| n260
  n147 -->|Depends on| n259
  n147 -->|Depends on| n231
  n147 -->|Depends on| n150
  n147 -->|Depends on| n167
  n148 -->|Serves| n413
  n148 -->|Depends on| n139
  n148 -->|Depends on| n221
  n148 -->|Depends on| n45
  n149 -->|Serves| n413
  n149 -->|Part of| n48
  n149 -->|Depends on| n122
  n149 -->|Depends on| n36
  n150 -->|Serves| n764
  n150 -->|Part of| n48
  n150 -->|Depends on| n167
  n150 -->|Depends on| n139
  n150 -->|Depends on| n126
  n150 -->|Depends on| n191
  n150 -->|Depends on| n123
  n150 -->|Depends on| n761
  n150 -->|Depends on| n130
  n150 -->|Depends on| n763
  n150 -->|Depends on| n117
  n150 -->|Depends on| n764
  n150 -->|Depends on| n18
  n150 -->|Depends on| n173
  n150 -->|Depends on| n759
  n150 -->|Depends on| n36
  n150 -->|Depends on| n141
  n150 -->|Depends on| n22
  n150 -->|Depends on| n24
  n150 -->|Depends on| n34
  n150 -->|Depends on| n45
  n150 -->|Depends on| n197
  n150 -->|Depends on| n260
  n150 -->|Depends on| n142
  n150 -->|Depends on| n781
  n150 -->|Depends on| n760
  n150 -->|Depends on| n140
  n150 -->|Depends on| n16
  n151 -->|Serves| n420
  n151 -->|Depends on| n170
  n151 -->|Depends on| n165
  n151 -->|Depends on| n163
  n151 -->|Depends on| n213
  n151 -->|Depends on| n145
  n151 -->|Depends on| n22
  n151 -->|Depends on| n34
  n151 -->|Depends on| n260
  n152 -->|Serves| n413
  n152 -->|Part of| n48
  n152 -->|Depends on| n139
  n152 -->|Depends on| n193
  n152 -->|Depends on| n221
  n152 -->|Depends on| n205
  n152 -->|Depends on| n45
  n152 -->|Depends on| n260
  n153 -->|Serves| n420
  n153 -->|Part of| n48
  n153 -->|Depends on| n139
  n153 -->|Depends on| n22
  n153 -->|Depends on| n24
  n153 -->|Depends on| n34
  n153 -->|Depends on| n295
  n153 -->|Depends on| n36
  n153 -->|Depends on| n167
  n153 -->|Depends on| n45
  n153 -->|Depends on| n260
  n154 -->|Serves| n420
  n154 -->|Part of| n48
  n154 -->|Depends on| n139
  n154 -->|Depends on| n163
  n154 -->|Depends on| n213
  n154 -->|Depends on| n22
  n154 -->|Depends on| n24
  n154 -->|Depends on| n162
  n154 -->|Depends on| n35
  n154 -->|Depends on| n227
  n154 -->|Depends on| n34
  n154 -->|Depends on| n32
  n154 -->|Depends on| n286
  n154 -->|Depends on| n45
  n154 -->|Depends on| n260
  n154 -->|Depends on| n36
  n154 -->|Depends on| n167
  n154 -->|Depends on| n220
  n160 -->|Amends| n161
  n173 -->|Serves| n413
  n173 -->|Depends on| n30
  n173 -->|Depends on| n171
  n174 -->|Serves| n413
  n174 -->|Depends on| n260
  n175 -->|Implements| n177
  n175 -->|Depends on| n19
  n175 -->|Depends on| n174
  n175 -->|Depends on| n260
  n178 -->|Chooses| n175
  n178 -->|Chooses| n179
  n178 -->|Chooses| n186
  n178 -->|Chooses| n181
  n178 -->|Chooses| n183
  n178 -->|Chooses| n184
  n178 -->|Chooses| n185
  n178 -->|Chooses| n182
  n178 -->|Chooses| n180
  n178 -->|In| n29
  n178 -->|In| n47
  n179 -->|Implements| n177
  n179 -->|Depends on| n23
  n179 -->|Depends on| n22
  n179 -->|Depends on| n24
  n179 -->|Depends on| n34
  n179 -->|Depends on| n176
  n179 -->|Depends on| n174
  n179 -->|Depends on| n260
  n180 -->|Implements| n177
  n180 -->|Depends on| n23
  n180 -->|Depends on| n22
  n180 -->|Depends on| n24
  n180 -->|Depends on| n32
  n180 -->|Depends on| n163
  n180 -->|Depends on| n34
  n180 -->|Depends on| n174
  n180 -->|Depends on| n260
  n181 -->|Implements| n177
  n181 -->|Depends on| n23
  n181 -->|Depends on| n24
  n181 -->|Depends on| n38
  n181 -->|Depends on| n34
  n181 -->|Depends on| n176
  n181 -->|Depends on| n174
  n181 -->|Depends on| n260
  n182 -->|Implements| n177
  n182 -->|Depends on| n33
  n182 -->|Depends on| n36
  n182 -->|Depends on| n174
  n182 -->|Depends on| n260
  n183 -->|Implements| n177
  n183 -->|Depends on| n23
  n183 -->|Depends on| n24
  n183 -->|Depends on| n27
  n183 -->|Depends on| n34
  n183 -->|Depends on| n176
  n183 -->|Depends on| n174
  n183 -->|Depends on| n260
  n184 -->|Implements| n177
  n184 -->|Depends on| n174
  n184 -->|Depends on| n260
  n185 -->|Implements| n177
  n185 -->|Depends on| n19
  n185 -->|Depends on| n176
  n185 -->|Depends on| n174
  n185 -->|Depends on| n260
  n186 -->|Implements| n177
  n186 -->|Depends on| n23
  n186 -->|Depends on| n24
  n186 -->|Depends on| n36
  n186 -->|Depends on| n34
  n186 -->|Depends on| n176
  n186 -->|Depends on| n174
  n186 -->|Depends on| n260
  n187 -->|In| n29
  n187 -->|In| n43
  n187 -->|In| n47
  n187 -->|In| n17
  n187 -->|Serves| n420
  n189 -->|Serves| n420
  n189 -->|Applied by| n187
  n189 -->|Applied by| n266
  n190 -->|Serves| n420
  n191 -->|Serves| n413
  n191 -->|Depends on| n167
  n191 -->|Depends on| n163
  n191 -->|Depends on| n34
  n191 -->|Depends on| n223
  n191 -->|Depends on| n35
  n191 -->|Depends on| n231
  n191 -->|Depends on| n261
  n191 -->|Depends on| n162
  n192 -->|Serves| n413
  n192 -->|Depends on| n156
  n192 -->|Depends on| n212
  n192 -->|Depends on| n215
  n192 -->|Depends on| n35
  n192 -->|Depends on| n163
  n192 -->|Depends on| n271
  n192 -->|Depends on| n217
  n192 -->|Depends on| n167
  n193 -->|Serves| n413
  n193 -->|Depends on| n163
  n193 -->|Depends on| n418
  n193 -->|Depends on| n194
  n193 -->|Depends on| n215
  n193 -->|Depends on| n212
  n193 -->|Depends on| n30
  n193 -->|Depends on| n22
  n193 -->|Depends on| n34
  n193 -->|Depends on| n218
  n193 -->|Depends on| n213
  n193 -->|Depends on| n202
  n193 -->|Depends on| n223
  n193 -->|Depends on| n231
  n193 -->|Depends on| n35
  n193 -->|Depends on| n261
  n193 -->|Depends on| n199
  n193 -->|Depends on| n197
  n193 -->|Depends on| n27
  n193 -->|Depends on| n203
  n193 -->|Depends on| n772
  n193 -->|Depends on| n771
  n193 -->|Depends on| n774
  n193 -->|Depends on| n52
  n193 -->|Depends on| n53
  n193 -->|Depends on| n20
  n194 -->|Serves| n413
  n195 -->|Serves| n413
  n195 -->|Depends on| n167
  n195 -->|Depends on| n216
  n195 -->|Depends on| n19
  n195 -->|Depends on| n268
  n197 -->|Serves| n413
  n197 -->|Depends on| n163
  n197 -->|Depends on| n226
  n197 -->|Depends on| n213
  n197 -->|Depends on| n22
  n197 -->|Depends on| n34
  n197 -->|Depends on| n25
  n197 -->|Depends on| n198
  n199 -->|Serves| n413
  n200 -->|Serves| n413
  n200 -->|Depends on| n167
  n200 -->|Depends on| n216
  n200 -->|Depends on| n268
  n201 -->|Serves| n413
  n202 -->|Serves| n413
  n202 -->|Depends on| n35
  n202 -->|Depends on| n261
  n202 -->|Depends on| n212
  n202 -->|Depends on| n215
  n202 -->|Depends on| n188
  n202 -->|Depends on| n201
  n202 -->|Depends on| n422
  n202 -->|Depends on| n163
  n202 -->|Depends on| n295
  n202 -->|Depends on| n190
  n202 -->|Depends on| n199
  n203 -->|Serves| n413
  n203 -->|Depends on| n418
  n203 -->|Depends on| n261
  n205 -->|Serves| n413
  n205 -->|Depends on| n26
  n205 -->|Depends on| n231
  n205 -->|Depends on| n164
  n205 -->|Depends on| n163
  n205 -->|Depends on| n415
  n205 -->|Depends on| n412
  n205 -->|Depends on| n201
  n205 -->|Depends on| n416
  n205 -->|Depends on| n417
  n205 -->|Depends on| n215
  n205 -->|Depends on| n22
  n205 -->|Depends on| n34
  n205 -->|Depends on| n213
  n205 -->|Depends on| n202
  n205 -->|Depends on| n35
  n205 -->|Depends on| n162
  n205 -->|Depends on| n267
  n205 -->|Depends on| n239
  n205 -->|Depends on| n233
  n205 -->|Depends on| n235
  n205 -->|Depends on| n243
  n205 -->|Depends on| n252
  n205 -->|Depends on| n249
  n205 -->|Depends on| n247
  n205 -->|Depends on| n237
  n206 -->|Serves| n251
  n206 -->|Applied by| n205
  n206 -->|Applied by| n221
  n207 -->|Serves| n420
  n207 -->|Depends on| n163
  n207 -->|Depends on| n215
  n207 -->|Depends on| n22
  n207 -->|Depends on| n34
  n207 -->|Depends on| n35
  n207 -->|Depends on| n268
  n208 -->|Serves| n420
  n208 -->|Depends on| n212
  n208 -->|Depends on| n35
  n208 -->|Depends on| n268
  n209 -->|Serves| n413
  n209 -->|Depends on| n213
  n209 -->|Depends on| n22
  n209 -->|Depends on| n34
  n209 -->|Depends on| n163
  n209 -->|Depends on| n39
  n211 -->|Serves| n413
  n211 -->|Depends on| n163
  n211 -->|Depends on| n411
  n211 -->|Depends on| n210
  n211 -->|Depends on| n19
  n211 -->|Depends on| n208
  n211 -->|Depends on| n221
  n211 -->|Depends on| n266
  n212 -->|Serves| n413
  n212 -->|Depends on| n770
  n213 -->|Serves| n413
  n213 -->|Depends on| n163
  n213 -->|Depends on| n22
  n213 -->|Depends on| n34
  n213 -->|Depends on| n227
  n213 -->|Depends on| n35
  n213 -->|Depends on| n162
  n214 -->|Serves| n413
  n214 -->|Implements| n27
  n214 -->|Depends on| n22
  n214 -->|Depends on| n34
  n214 -->|Depends on| n25
  n214 -->|Depends on| n204
  n214 -->|Depends on| n42
  n215 -->|Serves| n413
  n215 -->|Depends on| n254
  n216 -->|Serves| n413
  n216 -->|Depends on| n36
  n217 -->|Serves| n413
  n217 -->|Depends on| n260
  n218 -->|Serves| n413
  n218 -->|Depends on| n215
  n218 -->|Depends on| n220
  n218 -->|Depends on| n50
  n218 -->|Depends on| n49
  n218 -->|Depends on| n26
  n218 -->|Depends on| n40
  n218 -->|Depends on| n25
  n218 -->|Depends on| n34
  n218 -->|Depends on| n212
  n218 -->|Depends on| n157
  n218 -->|Depends on| n261
  n218 -->|Depends on| n164
  n218 -->|Depends on| n35
  n219 -->|Serves| n420
  n219 -->|Applied by| n202
  n219 -->|Applied by| n221
  n221 -->|Serves| n413
  n221 -->|Depends on| n231
  n221 -->|Depends on| n156
  n221 -->|Depends on| n169
  n221 -->|Depends on| n163
  n221 -->|Depends on| n30
  n221 -->|Depends on| n22
  n221 -->|Depends on| n34
  n221 -->|Depends on| n35
  n221 -->|Depends on| n213
  n221 -->|Depends on| n268
  n221 -->|Depends on| n271
  n221 -->|Depends on| n241
  n221 -->|Depends on| n233
  n221 -->|Depends on| n249
  n221 -->|Depends on| n245
  n222 -->|Serves| n413
  n222 -->|Depends on| n22
  n222 -->|Depends on| n34
  n222 -->|Depends on| n163
  n222 -->|Depends on| n213
  n222 -->|Depends on| n196
  n223 -->|Serves| n413
  n223 -->|Depends on| n166
  n223 -->|Depends on| n163
  n223 -->|Depends on| n34
  n223 -->|Depends on| n35
  n223 -->|Depends on| n231
  n223 -->|Depends on| n261
  n223 -->|Depends on| n199
  n224 -->|Refines| n413
  n225 -->|Accepts| n224
  n229 -->|Serves| n413
  n229 -->|Depends on| n230
  n231 -->|Serves| n413
  n231 -->|Depends on| n781
  n231 -->|Depends on| n773
  n231 -->|Depends on| n795
  n231 -->|Depends on| n788
  n231 -->|Depends on| n791
  n231 -->|Depends on| n793
  n231 -->|Depends on| n789
  n231 -->|Depends on| n30
  n231 -->|Depends on| n22
  n231 -->|Depends on| n34
  n231 -->|Depends on| n263
  n232 -->|Serves| n413
  n232 -->|Applied by| n231
  n233 -->|Refines| n251
  n234 -->|Accepts| n233
  n235 -->|Refines| n251
  n236 -->|Accepts| n235
  n237 -->|Refines| n251
  n238 -->|Accepts| n237
  n239 -->|Refines| n251
  n240 -->|Accepts| n239
  n241 -->|Refines| n251
  n242 -->|Accepts| n241
  n243 -->|Refines| n251
  n244 -->|Accepts| n243
  n245 -->|Refines| n251
  n246 -->|Accepts| n245
  n247 -->|Refines| n249
  n247 -->|Depends on| n249
  n248 -->|Accepts| n247
  n249 -->|Refines| n251
  n250 -->|Accepts| n249
  n252 -->|Refines| n251
  n253 -->|Accepts| n252
  n254 -->|Refines| n423
  n255 -->|Accepts| n254
  n257 -->|Refines| n423
  n258 -->|Accepts| n257
  n259 -->|Written in| n266
  n259 -->|Depends on| n266
  n260 -->|Written in| n266
  n260 -->|Depends on| n266
  n261 -->|Written in| n266
  n261 -->|Depends on| n266
  n262 -->|Serves| n420
  n262 -->|Applied by| n261
  n262 -->|Applied by| n271
  n262 -->|Applied by| n260
  n262 -->|Applied by| n270
  n262 -->|Applied by| n259
  n263 -->|Written in| n266
  n264 -->|Written in| n266
  n265 -->|Written in| n266
  n267 -->|Written in| n266
  n268 -->|Written in| n266
  n269 -->|Written in| n266
  n270 -->|Written in| n266
  n270 -->|Depends on| n266
  n271 -->|Written in| n266
  n271 -->|Depends on| n266
  n272 -->|Written in| n266
  n274 -->|Serves| n420
  n276 -->|Serves| n420
  n278 -->|Serves| n420
  n281 -->|Serves| n420
  n282 -->|Serves| n420
  n284 -->|Serves| n420
  n285 -->|Serves| n420
  n286 -->|Serves| n420
  n288 -->|Serves| n420
  n289 -->|Serves| n420
  n290 -->|Serves| n420
  n295 -->|Serves| n420
  n299 -->|In| n29
  n299 -->|In| n47
  n299 -->|Serves| n414
  n301 -->|Serves| n413
  n301 -->|Applied by| n299
  n302 -->|Depends on| n163
  n303 -->|Chooses| n319
  n303 -->|In| n29
  n303 -->|In| n47
  n303 -->|Serves| n414
  n304 -->|Implements| n49
  n304 -->|Uses| n294
  n304 -->|Uses| n283
  n304 -->|Depends on| n212
  n304 -->|Depends on| n34
  n305 -->|Implements| n49
  n305 -->|Depends on| n50
  n305 -->|Depends on| n212
  n306 -->|Chooses| n349
  n306 -->|In| n29
  n306 -->|In| n47
  n306 -->|Serves| n414
  n307 -->|Implements| n22
  n308 -->|Implements| n23
  n309 -->|Implements| n24
  n310 -->|Chooses| n321
  n310 -->|Chooses| n322
  n310 -->|In| n29
  n312 -->|Chooses| n361
  n312 -->|In| n29
  n312 -->|In| n47
  n312 -->|Serves| n414
  n313 -->|Implements| n18
  n313 -->|Uses| n277
  n314 -->|Chooses| n313
  n314 -->|In| n29
  n314 -->|In| n47
  n314 -->|Serves| n414
  n315 -->|Implements| n36
  n315 -->|Implements| n38
  n315 -->|Implements| n37
  n315 -->|Depends on| n316
  n315 -->|Depends on| n34
  n315 -->|Depends on| n167
  n315 -->|Depends on| n269
  n317 -->|Chooses| n326
  n317 -->|Chooses| n337
  n317 -->|In| n47
  n317 -->|Serves| n414
  n318 -->|Chooses| n328
  n318 -->|Chooses| n356
  n318 -->|Chooses| n338
  n318 -->|Chooses| n315
  n318 -->|In| n47
  n318 -->|Serves| n414
  n319 -->|Implements| n16
  n319 -->|Depends on| n22
  n319 -->|Depends on| n24
  n321 -->|Depends on| n23
  n321 -->|Depends on| n24
  n321 -->|Depends on| n22
  n321 -->|Depends on| n34
  n322 -->|Depends on| n23
  n322 -->|Depends on| n24
  n322 -->|Depends on| n22
  n322 -->|Depends on| n34
  n322 -->|Depends on| n323
  n322 -->|Depends on| n163
  n324 -->|Chooses| n367
  n324 -->|In| n29
  n324 -->|In| n47
  n325 -->|Serves| n414
  n325 -->|Applied by| n367
  n325 -->|Applied by| n324
  n326 -->|Implements| n22
  n326 -->|Implements| n24
  n326 -->|Implements| n23
  n326 -->|Implements| n51
  n326 -->|Depends on| n34
  n326 -->|Depends on| n327
  n326 -->|Depends on| n269
  n328 -->|Implements| n45
  n328 -->|Implements| n46
  n328 -->|Depends on| n320
  n328 -->|Depends on| n269
  n329 -->|Implements| n21
  n329 -->|Depends on| n45
  n329 -->|Depends on| n167
  n329 -->|Depends on| n161
  n329 -->|Depends on| n269
  n330 -->|Implements| n25
  n331 -->|Chooses| n307
  n331 -->|Chooses| n309
  n331 -->|Chooses| n308
  n331 -->|Chooses| n334
  n331 -->|Chooses| n335
  n331 -->|Chooses| n336
  n331 -->|Chooses| n357
  n331 -->|Chooses| n341
  n331 -->|Chooses| n339
  n331 -->|In| n29
  n331 -->|Serves| n414
  n332 -->|Implements| n34
  n333 -->|Chooses| n332
  n333 -->|Chooses| n330
  n333 -->|Chooses| n329
  n333 -->|Chooses| n350
  n333 -->|In| n29
  n333 -->|In| n47
  n333 -->|Serves| n414
  n334 -->|Implements| n36
  n334 -->|Depends on| n366
  n334 -->|Depends on| n168
  n335 -->|Implements| n38
  n335 -->|Depends on| n366
  n336 -->|Implements| n45
  n336 -->|Depends on| n269
  n337 -->|Implements| n32
  n337 -->|Depends on| n24
  n337 -->|Depends on| n34
  n337 -->|Depends on| n163
  n337 -->|Depends on| n286
  n338 -->|Implements| n33
  n339 -->|Implements| n32
  n339 -->|Depends on| n284
  n340 -->|In| n29
  n341 -->|Implements| n33
  n342 -->|Serves| n414
  n342 -->|Applied by| n310
  n342 -->|Applied by| n343
  n342 -->|Applied by| n344
  n343 -->|Chooses| n321
  n343 -->|Chooses| n322
  n343 -->|In| n47
  n345 -->|Chooses| n344
  n345 -->|In| n29
  n345 -->|In| n47
  n345 -->|Serves| n414
  n346 -->|Serves| n414
  n346 -->|Applied by| n310
  n346 -->|Applied by| n340
  n346 -->|Applied by| n360
  n347 -->|Chooses| n348
  n347 -->|In| n29
  n347 -->|In| n47
  n347 -->|Serves| n414
  n348 -->|Implements| n40
  n348 -->|Depends on| n163
  n348 -->|Depends on| n311
  n348 -->|Depends on| n302
  n348 -->|Depends on| n204
  n349 -->|Implements| n50
  n349 -->|Uses| n293
  n349 -->|Uses| n283
  n350 -->|Implements| n26
  n351 -->|Chooses| n214
  n351 -->|In| n29
  n351 -->|In| n47
  n351 -->|Serves| n414
  n352 -->|Implements| n42
  n353 -->|Chooses| n352
  n353 -->|In| n47
  n353 -->|Serves| n414
  n354 -->|Chooses| n355
  n354 -->|In| n29
  n354 -->|Serves| n414
  n355 -->|Implements| n42
  n355 -->|Depends on| n163
  n355 -->|Depends on| n311
  n355 -->|Depends on| n197
  n355 -->|Depends on| n204
  n356 -->|Implements| n19
  n356 -->|Depends on| n358
  n356 -->|Depends on| n359
  n357 -->|Implements| n19
  n357 -->|Depends on| n168
  n360 -->|In| n29
  n361 -->|Implements| n35
  n361 -->|Depends on| n311
  n362 -->|Chooses| n368
  n362 -->|In| n29
  n362 -->|In| n47
  n362 -->|Serves| n414
  n363 -->|Implements| n30
  n363 -->|Uses| n291
  n363 -->|Depends on| n35
  n363 -->|Depends on| n162
  n364 -->|Chooses| n363
  n364 -->|In| n29
  n364 -->|In| n47
  n364 -->|Serves| n414
  n365 -->|Chooses| n304
  n365 -->|In| n29
  n365 -->|In| n47
  n365 -->|Serves| n414
  n367 -->|Implements| n20
  n367 -->|Depends on| n767
  n367 -->|Depends on| n768
  n368 -->|Implements| n44
  n368 -->|Uses| n296
  n368 -->|Uses| n292
  n368 -->|Uses| n280
  n368 -->|Uses| n275
  n368 -->|Uses| n273
  n368 -->|Uses| n297
  n368 -->|Depends on| n269
  n369 -->|Serves| n413
  n369 -->|Applied by| n193
  n369 -->|Applied by| n134
  n370 -->|Serves| n420
  n370 -->|Applied by| n303
  n371 -->|Serves| n420
  n371 -->|Applied by| n193
  n371 -->|Applied by| n205
  n372 -->|Serves| n423
  n372 -->|Applied by| n659
  n372 -->|Applied by| n660
  n373 -->|Serves| n420
  n373 -->|Applied by| n199
  n373 -->|Applied by| n202
  n374 -->|Serves| n413
  n374 -->|Applied by| n126
  n374 -->|Applied by| n172
  n375 -->|Serves| n413
  n375 -->|Applied by| n48
  n375 -->|Applied by| n41
  n375 -->|Applied by| n31
  n375 -->|Applied by| n28
  n376 -->|Serves| n423
  n376 -->|Applied by| n660
  n376 -->|Applied by| n780
  n377 -->|Serves| n421
  n378 -->|Serves| n420
  n378 -->|Applied by| n193
  n378 -->|Applied by| n781
  n379 -->|Serves| n413
  n379 -->|Applied by| n758
  n379 -->|Applied by| n762
  n379 -->|Applied by| n752
  n379 -->|Applied by| n753
  n379 -->|Applied by| n756
  n379 -->|Applied by| n757
  n380 -->|Serves| n413
  n380 -->|Applied by| n119
  n380 -->|Applied by| n224
  n380 -->|Applied by| n630
  n380 -->|Applied by| n627
  n381 -->|Serves| n413
  n381 -->|Applied by| n218
  n381 -->|Applied by| n50
  n381 -->|Applied by| n157
  n382 -->|Serves| n413
  n382 -->|Applied by| n193
  n382 -->|Applied by| n192
  n383 -->|Serves| n420
  n383 -->|Applied by| n207
  n383 -->|Applied by| n143
  n384 -->|Serves| n420
  n384 -->|Applied by| n193
  n384 -->|Applied by| n192
  n384 -->|Applied by| n211
  n384 -->|Applied by| n218
  n384 -->|Applied by| n205
  n385 -->|Serves| n423
  n385 -->|Applied by| n213
  n385 -->|Applied by| n193
  n385 -->|Applied by| n192
  n385 -->|Applied by| n215
  n385 -->|Applied by| n254
  n385 -->|Applied by| n119
  n386 -->|Serves| n423
  n386 -->|Applied by| n213
  n386 -->|Applied by| n205
  n386 -->|Applied by| n154
  n386 -->|Applied by| n147
  n386 -->|Applied by| n257
  n386 -->|Applied by| n256
  n387 -->|Serves| n413
  n387 -->|Applied by| n178
  n387 -->|Applied by| n751
  n388 -->|Serves| n420
  n388 -->|Applied by| n773
  n388 -->|Applied by| n231
  n388 -->|Applied by| n193
  n388 -->|Applied by| n28
  n388 -->|Applied by| n31
  n389 -->|Serves| n413
  n389 -->|Applied by| n205
  n389 -->|Applied by| n193
  n389 -->|Applied by| n213
  n390 -->|Serves| n420
  n390 -->|Applied by| n193
  n390 -->|Applied by| n781
  n391 -->|Serves| n420
  n391 -->|Applied by| n208
  n391 -->|Applied by| n191
  n392 -->|Serves| n413
  n392 -->|Applied by| n192
  n392 -->|Applied by| n202
  n392 -->|Applied by| n221
  n392 -->|Applied by| n41
  n393 -->|Serves| n423
  n393 -->|Applied by| n213
  n393 -->|Applied by| n154
  n393 -->|Applied by| n344
  n393 -->|Applied by| n345
  n393 -->|Applied by| n119
  n393 -->|Applied by| n205
  n393 -->|Applied by| n134
  n394 -->|Serves| n413
  n394 -->|Applied by| n317
  n394 -->|Applied by| n729
  n394 -->|Applied by| n705
  n394 -->|Applied by| n642
  n395 -->|Serves| n413
  n395 -->|Applied by| n35
  n395 -->|Applied by| n164
  n395 -->|Applied by| n158
  n395 -->|Applied by| n205
  n396 -->|Serves| n420
  n396 -->|Applied by| n193
  n396 -->|Applied by| n207
  n396 -->|Applied by| n143
  n397 -->|Serves| n413
  n397 -->|Applied by| n347
  n398 -->|Serves| n420
  n398 -->|Applied by| n193
  n399 -->|Serves| n413
  n399 -->|Applied by| n202
  n399 -->|Applied by| n193
  n400 -->|Serves| n413
  n400 -->|Applied by| n351
  n400 -->|Applied by| n354
  n400 -->|Applied by| n353
  n401 -->|Serves| n413
  n401 -->|Applied by| n223
  n401 -->|Applied by| n202
  n401 -->|Applied by| n193
  n402 -->|Serves| n423
  n402 -->|Applied by| n730
  n402 -->|Applied by| n727
  n402 -->|Applied by| n655
  n402 -->|Applied by| n654
  n403 -->|Serves| n413
  n403 -->|Applied by| n150
  n403 -->|Applied by| n144
  n403 -->|Applied by| n761
  n403 -->|Applied by| n766
  n403 -->|Applied by| n764
  n403 -->|Applied by| n688
  n403 -->|Applied by| n657
  n404 -->|Serves| n414
  n404 -->|Applied by| n333
  n404 -->|Applied by| n331
  n404 -->|Applied by| n318
  n404 -->|Applied by| n314
  n404 -->|Applied by| n362
  n404 -->|Applied by| n364
  n404 -->|Applied by| n306
  n404 -->|Applied by| n312
  n404 -->|Applied by| n604
  n404 -->|Applied by| n605
  n404 -->|Applied by| n611
  n404 -->|Applied by| n610
  n404 -->|Applied by| n608
  n404 -->|Applied by| n607
  n405 -->|Serves| n413
  n405 -->|Applied by| n119
  n405 -->|Applied by| n224
  n405 -->|Applied by| n620
  n405 -->|Applied by| n630
  n405 -->|Applied by| n637
  n406 -->|Serves| n414
  n406 -->|Applied by| n49
  n406 -->|Applied by| n305
  n406 -->|Applied by| n304
  n406 -->|Applied by| n365
  n406 -->|Applied by| n294
  n407 -->|Serves| n413
  n407 -->|Applied by| n193
  n407 -->|Applied by| n223
  n408 -->|Serves| n413
  n408 -->|Applied by| n205
  n408 -->|Applied by| n637
  n409 -->|Serves| n413
  n409 -->|Applied by| n205
  n409 -->|Applied by| n221
  n409 -->|Applied by| n213
  n410 -->|Serves| n420
  n410 -->|Applied by| n781
  n410 -->|Applied by| n773
  n410 -->|Applied by| n261
  n410 -->|Applied by| n263
  n410 -->|Applied by| n267
  n410 -->|Applied by| n271
  n410 -->|Applied by| n268
  n410 -->|Applied by| n260
  n410 -->|Applied by| n259
  n410 -->|Applied by| n269
  n410 -->|Applied by| n270
  n418 -->|Refines| n413
  n419 -->|Accepts| n418
  n424 -->|Releases| n48
  n425 -->|Releases| n48
  n425 -->|Assembled by| n592
  n426 -->|Releases| n48
  n426 -->|Assembled by| n602
  n427 -->|Releases| n48
  n427 -->|Assembled by| n426
  n428 -->|Releases| n48
  n428 -->|Assembled by| n427
  n429 -->|Releases| n48
  n429 -->|Assembled by| n428
  n430 -->|Releases| n48
  n430 -->|Assembled by| n429
  n431 -->|Releases| n48
  n431 -->|Assembled by| n430
  n432 -->|Releases| n48
  n432 -->|Assembled by| n431
  n433 -->|Releases| n48
  n433 -->|Assembled by| n432
  n434 -->|Releases| n48
  n434 -->|Assembled by| n433
  n435 -->|Releases| n48
  n435 -->|Assembled by| n434
  n436 -->|Releases| n48
  n436 -->|Assembled by| n425
  n437 -->|Releases| n48
  n437 -->|Assembled by| n435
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
  n445 -->|Assembled by| n444
  n446 -->|Releases| n48
  n446 -->|Assembled by| n445
  n447 -->|Releases| n48
  n447 -->|Assembled by| n436
  n448 -->|Releases| n48
  n448 -->|Assembled by| n446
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
  n456 -->|Assembled by| n455
  n457 -->|Releases| n48
  n457 -->|Assembled by| n456
  n458 -->|Releases| n48
  n458 -->|Assembled by| n447
  n459 -->|Releases| n48
  n459 -->|Assembled by| n457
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
  n467 -->|Assembled by| n466
  n468 -->|Releases| n48
  n468 -->|Assembled by| n467
  n469 -->|Releases| n48
  n469 -->|Assembled by| n458
  n470 -->|Releases| n48
  n470 -->|Assembled by| n468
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
  n478 -->|Assembled by| n477
  n479 -->|Releases| n48
  n479 -->|Assembled by| n478
  n480 -->|Releases| n48
  n480 -->|Assembled by| n469
  n481 -->|Releases| n48
  n481 -->|Assembled by| n479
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
  n489 -->|Assembled by| n488
  n490 -->|Releases| n48
  n490 -->|Assembled by| n489
  n491 -->|Releases| n48
  n491 -->|Assembled by| n480
  n492 -->|Releases| n48
  n492 -->|Assembled by| n490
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
  n500 -->|Assembled by| n499
  n501 -->|Releases| n48
  n501 -->|Assembled by| n500
  n502 -->|Releases| n48
  n502 -->|Assembled by| n491
  n503 -->|Releases| n48
  n503 -->|Assembled by| n501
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
  n511 -->|Assembled by| n510
  n512 -->|Releases| n48
  n512 -->|Assembled by| n511
  n513 -->|Releases| n48
  n513 -->|Assembled by| n502
  n514 -->|Releases| n48
  n514 -->|Assembled by| n513
  n515 -->|Releases| n48
  n515 -->|Assembled by| n424
  n516 -->|Releases| n48
  n516 -->|Assembled by| n514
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
  n522 -->|Assembled by| n521
  n523 -->|Releases| n48
  n523 -->|Assembled by| n522
  n524 -->|Releases| n48
  n524 -->|Assembled by| n523
  n525 -->|Releases| n48
  n525 -->|Assembled by| n524
  n526 -->|Releases| n48
  n526 -->|Assembled by| n515
  n527 -->|Releases| n48
  n527 -->|Assembled by| n525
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
  n536 -->|Assembled by| n535
  n537 -->|Releases| n48
  n537 -->|Assembled by| n526
  n538 -->|Releases| n48
  n538 -->|Assembled by| n536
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
  n547 -->|Assembled by| n546
  n548 -->|Releases| n48
  n548 -->|Assembled by| n537
  n549 -->|Releases| n48
  n549 -->|Assembled by| n547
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
  n558 -->|Assembled by| n557
  n559 -->|Releases| n48
  n559 -->|Assembled by| n548
  n560 -->|Releases| n48
  n560 -->|Assembled by| n558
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
  n569 -->|Assembled by| n568
  n570 -->|Releases| n48
  n570 -->|Assembled by| n559
  n571 -->|Releases| n48
  n571 -->|Assembled by| n569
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
  n580 -->|Assembled by| n579
  n581 -->|Releases| n48
  n581 -->|Assembled by| n570
  n582 -->|Releases| n48
  n582 -->|Assembled by| n580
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
  n591 -->|Assembled by| n590
  n592 -->|Releases| n48
  n592 -->|Assembled by| n581
  n593 -->|Releases| n48
  n593 -->|Assembled by| n591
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
  n602 -->|Assembled by| n601
  n603 -->|In| n47
  n603 -->|Serves| n414
  n604 -->|In| n29
  n604 -->|In| n47
  n604 -->|Serves| n414
  n605 -->|In| n29
  n605 -->|In| n47
  n605 -->|Serves| n414
  n606 -->|Serves| n413
  n606 -->|Applied by| n41
  n607 -->|In| n29
  n607 -->|In| n47
  n607 -->|Serves| n414
  n608 -->|In| n29
  n608 -->|In| n47
  n608 -->|Serves| n414
  n609 -->|Serves| n414
  n609 -->|Applied by| n604
  n609 -->|Applied by| n605
  n609 -->|Applied by| n611
  n609 -->|Applied by| n610
  n609 -->|Applied by| n608
  n609 -->|Applied by| n607
  n609 -->|Applied by| n603
  n610 -->|In| n29
  n610 -->|In| n47
  n610 -->|Serves| n414
  n611 -->|In| n29
  n611 -->|In| n47
  n611 -->|Serves| n414
  n612 -->|Verifies| n629
  n612 -->|Verifies| n644
  n612 -->|In| n47
  n612 -->|Depends on| n641
  n612 -->|Depends on| n628
  n612 -->|Depends on| n270
  n613 -->|Verifies| n191
  n613 -->|Verifies| n795
  n613 -->|In| n47
  n613 -->|Depends on| n193
  n613 -->|Depends on| n36
  n613 -->|Depends on| n191
  n613 -->|Depends on| n19
  n613 -->|Depends on| n614
  n613 -->|Depends on| n270
  n615 -->|Verifies| n193
  n615 -->|Verifies| n223
  n615 -->|Verifies| n191
  n615 -->|Verifies| n795
  n615 -->|In| n47
  n615 -->|Depends on| n193
  n615 -->|Depends on| n36
  n615 -->|Depends on| n191
  n615 -->|Depends on| n158
  n615 -->|Depends on| n616
  n615 -->|Depends on| n270
  n617 -->|Verifies| n52
  n617 -->|Verifies| n193
  n617 -->|Verifies| n218
  n617 -->|In| n47
  n617 -->|Depends on| n52
  n617 -->|Depends on| n618
  n617 -->|Depends on| n193
  n617 -->|Depends on| n36
  n617 -->|Depends on| n19
  n617 -->|Depends on| n270
  n619 -->|Verifies| n193
  n619 -->|In| n47
  n619 -->|Depends on| n193
  n619 -->|Depends on| n36
  n619 -->|Depends on| n34
  n619 -->|Depends on| n636
  n619 -->|Depends on| n270
  n620 -->|Verifies| n193
  n620 -->|Verifies| n213
  n620 -->|Verifies| n218
  n620 -->|Verifies| n223
  n620 -->|Verifies| n202
  n620 -->|Verifies| n349
  n620 -->|Verifies| n363
  n620 -->|Verifies| n361
  n620 -->|Verifies| n326
  n620 -->|Verifies| n332
  n620 -->|Verifies| n315
  n620 -->|Verifies| n350
  n620 -->|Verifies| n348
  n620 -->|Verifies| n302
  n620 -->|In| n47
  n620 -->|Depends on| n193
  n620 -->|Depends on| n36
  n620 -->|Depends on| n19
  n620 -->|Depends on| n625
  n620 -->|Depends on| n270
  n621 -->|Verifies| n367
  n621 -->|Verifies| n58
  n621 -->|In| n47
  n621 -->|Depends on| n20
  n621 -->|Depends on| n58
  n621 -->|Depends on| n60
  n621 -->|Depends on| n270
  n622 -->|Verifies| n190
  n622 -->|Verifies| n295
  n622 -->|In| n47
  n622 -->|Depends on| n190
  n622 -->|Depends on| n295
  n622 -->|Depends on| n623
  n622 -->|Depends on| n270
  n624 -->|Verifies| n194
  n624 -->|Verifies| n201
  n624 -->|Verifies| n199
  n624 -->|Verifies| n215
  n624 -->|Verifies| n212
  n624 -->|In| n47
  n624 -->|Depends on| n194
  n624 -->|Depends on| n201
  n624 -->|Depends on| n199
  n624 -->|Depends on| n215
  n624 -->|Depends on| n212
  n624 -->|Depends on| n640
  n624 -->|Depends on| n270
  n626 -->|Amends| n625
  n629 -->|Implements| n641
  n629 -->|Depends on| n628
  n630 -->|Verifies| n139
  n630 -->|Verifies| n192
  n630 -->|Verifies| n221
  n630 -->|Verifies| n208
  n630 -->|Verifies| n207
  n630 -->|Verifies| n356
  n630 -->|In| n47
  n630 -->|Depends on| n139
  n630 -->|Depends on| n627
  n630 -->|Depends on| n163
  n630 -->|Depends on| n22
  n630 -->|Depends on| n34
  n630 -->|Depends on| n36
  n630 -->|Depends on| n167
  n630 -->|Depends on| n270
  n632 -->|Amends| n631
  n633 -->|Verifies| n191
  n633 -->|Verifies| n795
  n633 -->|In| n47
  n633 -->|Depends on| n193
  n633 -->|Depends on| n36
  n633 -->|Depends on| n191
  n633 -->|Depends on| n19
  n633 -->|Depends on| n631
  n633 -->|Depends on| n158
  n633 -->|Depends on| n270
  n635 -->|Verifies| n203
  n635 -->|In| n47
  n635 -->|Depends on| n203
  n635 -->|Depends on| n634
  n635 -->|Depends on| n270
  n637 -->|Verifies| n205
  n637 -->|In| n47
  n637 -->|Depends on| n205
  n637 -->|Depends on| n193
  n637 -->|Depends on| n36
  n637 -->|Depends on| n19
  n637 -->|Depends on| n270
  n639 -->|Verifies| n193
  n639 -->|Verifies| n363
  n639 -->|In| n47
  n639 -->|Depends on| n193
  n639 -->|Depends on| n30
  n639 -->|Depends on| n36
  n639 -->|Depends on| n34
  n639 -->|Depends on| n638
  n639 -->|Depends on| n270
  n642 -->|Chooses| n644
  n642 -->|Chooses| n629
  n642 -->|In| n47
  n643 -->|Verifies| n193
  n643 -->|In| n47
  n643 -->|Depends on| n193
  n643 -->|Depends on| n36
  n643 -->|Depends on| n34
  n643 -->|Depends on| n24
  n643 -->|Depends on| n163
  n643 -->|Depends on| n766
  n643 -->|Depends on| n636
  n643 -->|Depends on| n261
  n643 -->|Depends on| n270
  n644 -->|Implements| n641
  n644 -->|Depends on| n628
  n646 -->|Verifies| n305
  n646 -->|Verifies| n304
  n646 -->|In| n47
  n646 -->|Depends on| n49
  n646 -->|Depends on| n305
  n646 -->|Depends on| n220
  n646 -->|Depends on| n645
  n646 -->|Depends on| n36
  n646 -->|Depends on| n34
  n646 -->|Depends on| n270
  n647 -->|Serves| n413
  n647 -->|Part of| n749
  n647 -->|Depends on| n36
  n647 -->|Depends on| n163
  n647 -->|Depends on| n167
  n647 -->|Depends on| n674
  n647 -->|Depends on| n663
  n647 -->|Depends on| n794
  n647 -->|Depends on| n731
  n648 -->|Verifies| n647
  n648 -->|In| n47
  n648 -->|Depends on| n647
  n648 -->|Depends on| n37
  n648 -->|Depends on| n167
  n648 -->|Depends on| n674
  n648 -->|Depends on| n649
  n648 -->|Depends on| n794
  n648 -->|Depends on| n270
  n650 -->|Serves| n413
  n650 -->|Applied by| n706
  n650 -->|Applied by| n750
  n651 -->|Serves| n413
  n651 -->|Part of| n749
  n651 -->|Depends on| n747
  n651 -->|Depends on| n679
  n651 -->|Depends on| n731
  n652 -->|Serves| n413
  n653 -->|Serves| n413
  n654 -->|In| n43
  n655 -->|In| n29
  n656 -->|Serves| n413
  n657 -->|Checks| n663
  n657 -->|Run by| n152
  n657 -->|Signed by| n685
  n658 -->|Checks| n663
  n658 -->|Run by| n127
  n658 -->|Signed by| n685
  n658 -->|Verifies| n307
  n658 -->|Verifies| n309
  n658 -->|Verifies| n308
  n658 -->|Verifies| n334
  n658 -->|Verifies| n335
  n658 -->|Verifies| n336
  n658 -->|Verifies| n357
  n658 -->|Verifies| n341
  n658 -->|Verifies| n339
  n658 -->|Verifies| n355
  n659 -->|Chooses| n704
  n659 -->|Chooses| n703
  n659 -->|In| n29
  n659 -->|In| n43
  n659 -->|Serves| n413
  n660 -->|In| n29
  n660 -->|Serves| n413
  n661 -->|Signed by| n685
  n662 -->|Serves| n413
  n663 -->|Produced by| n48
  n664 -->|Serves| n413
  n665 -->|Serves| n413
  n666 -->|Its obligations| n665
  n666 -->|Its obligations| n677
  n666 -->|Its obligations| n652
  n666 -->|Its obligations| n656
  n666 -->|Its obligations| n653
  n666 -->|Its obligations| n664
  n666 -->|Its obligations| n662
  n667 -->|Depends on| n229
  n667 -->|Depends on| n22
  n667 -->|Depends on| n23
  n667 -->|Depends on| n34
  n667 -->|Depends on| n163
  n667 -->|Depends on| n162
  n667 -->|Depends on| n165
  n668 -->|Chooses| n667
  n668 -->|In| n29
  n668 -->|Serves| n413
  n671 -->|Checks| n669
  n671 -->|Run by| n694
  n671 -->|Signed by| n685
  n673 -->|Serves| n413
  n675 -->|Ships| n745
  n675 -->|Requires| n678
  n675 -->|Requires| n708
  n675 -->|Requires| n676
  n675 -->|Programs assembled for| n29
  n675 -->|Follows the policy| n687
  n676 -->|Signed by| n685
  n677 -->|Serves| n413
  n678 -->|Signed by| n685
  n678 -->|Verifies| n699
  n680 -->|Amends| n679
  n681 -->|Amends| n679
  n682 -->|Amends| n679
  n682 -->|Replaces| n681
  n683 -->|Amends| n679
  n683 -->|Replaces| n682
  n684 -->|Amends| n679
  n684 -->|Replaces| n683
  n686 -->|Serves| n413
  n686 -->|Applied by| n707
  n687 -->|Its obligations| n665
  n687 -->|Its obligations| n653
  n687 -->|Its obligations| n744
  n688 -->|Ships| n663
  n688 -->|Ships| n669
  n688 -->|Requires| n661
  n688 -->|Deployed by| n119
  n688 -->|Programs assembled for| n29
  n688 -->|Follows the policy| n666
  n690 -->|Runs elsewhere| n692
  n690 -->|Its writer's settings| n689
  n691 -->|Serves| n413
  n691 -->|Applied by| n706
  n691 -->|Applied by| n736
  n691 -->|Applied by| n741
  n691 -->|Applied by| n743
  n692 -->|Ships| n745
  n692 -->|Programs assembled for| n29
  n693 -->|Verifies| n694
  n693 -->|Verifies| n673
  n693 -->|In| n47
  n693 -->|Depends on| n694
  n693 -->|Depends on| n669
  n693 -->|Depends on| n673
  n693 -->|Depends on| n731
  n693 -->|Depends on| n672
  n693 -->|Depends on| n270
  n694 -->|Serves| n413
  n694 -->|Part of| n749
  n694 -->|Depends on| n669
  n694 -->|Depends on| n266
  n694 -->|Depends on| n673
  n694 -->|Depends on| n670
  n694 -->|Depends on| n731
  n695 -->|Verifies| n704
  n695 -->|Verifies| n703
  n695 -->|Verifies| n706
  n695 -->|In| n47
  n695 -->|Depends on| n734
  n695 -->|Depends on| n750
  n695 -->|Depends on| n747
  n695 -->|Depends on| n679
  n695 -->|Depends on| n718
  n695 -->|Depends on| n163
  n695 -->|Depends on| n167
  n695 -->|Depends on| n358
  n695 -->|Depends on| n270
  n696 -->|Verifies| n702
  n696 -->|In| n47
  n696 -->|Depends on| n747
  n696 -->|Depends on| n679
  n696 -->|Depends on| n163
  n696 -->|Depends on| n270
  n697 -->|In| n29
  n697 -->|In| n47
  n697 -->|Serves| n413
  n699 -->|Depends on| n698
  n700 -->|Serves| n413
  n700 -->|Applied by| n697
  n700 -->|Applied by| n701
  n701 -->|Chooses| n702
  n701 -->|In| n29
  n701 -->|Serves| n413
  n702 -->|Serves| n413
  n702 -->|Depends on| n747
  n702 -->|Depends on| n679
  n702 -->|Depends on| n163
  n703 -->|Serves| n413
  n703 -->|Depends on| n163
  n703 -->|Depends on| n165
  n703 -->|Depends on| n167
  n703 -->|Depends on| n168
  n703 -->|Depends on| n358
  n703 -->|Depends on| n718
  n704 -->|Serves| n413
  n704 -->|Depends on| n747
  n704 -->|Depends on| n679
  n704 -->|Depends on| n163
  n704 -->|Depends on| n718
  n705 -->|Chooses| n704
  n705 -->|Chooses| n703
  n705 -->|Chooses| n706
  n705 -->|Chooses| n702
  n705 -->|In| n47
  n706 -->|Serves| n413
  n706 -->|Depends on| n734
  n706 -->|Depends on| n750
  n706 -->|Depends on| n718
  n706 -->|Depends on| n163
  n706 -->|Depends on| n167
  n707 -->|In| n29
  n707 -->|In| n43
  n708 -->|Signed by| n685
  n709 -->|Removes| n689
  n710 -->|Removes| n712
  n711 -->|Serves| n413
  n711 -->|Applied by| n668
  n713 -->|Runs elsewhere| n675
  n713 -->|Its writer's settings| n712
  n714 -->|Serves| n420
  n714 -->|Implements| n39
  n714 -->|Depends on| n718
  n714 -->|Depends on| n34
  n715 -->|Chooses| n714
  n715 -->|In| n29
  n715 -->|In| n47
  n715 -->|Serves| n420
  n716 -->|Serves| n420
  n716 -->|Applied by| n715
  n717 -->|Serves| n413
  n717 -->|Part of| n749
  n717 -->|Depends on| n747
  n717 -->|Depends on| n679
  n717 -->|Depends on| n731
  n719 -->|Amends| n718
  n720 -->|Amends| n718
  n720 -->|Replaces| n719
  n721 -->|Amends| n718
  n721 -->|Replaces| n720
  n722 -->|Amends| n718
  n722 -->|Replaces| n721
  n723 -->|Amends| n718
  n723 -->|Replaces| n722
  n724 -->|Run by| n717
  n724 -->|Signed by| n685
  n726 -->|Requires| n724
  n726 -->|Deployed by| n651
  n726 -->|Programs assembled for| n29
  n726 -->|Follows the policy| n732
  n727 -->|In| n29
  n727 -->|In| n43
  n728 -->|Ships| n713
  n728 -->|Ships| n743
  n728 -->|Ships| n690
  n729 -->|In| n47
  n730 -->|In| n29
  n730 -->|In| n43
  n731 -->|Written in| n266
  n732 -->|Its obligations| n665
  n732 -->|Its obligations| n653
  n732 -->|Its obligations| n662
  n733 -->|Verifies| n717
  n733 -->|Verifies| n651
  n733 -->|In| n47
  n733 -->|Depends on| n717
  n733 -->|Depends on| n651
  n733 -->|Depends on| n747
  n733 -->|Depends on| n679
  n733 -->|Depends on| n725
  n733 -->|Depends on| n731
  n733 -->|Depends on| n270
  n735 -->|Its obligations| n653
  n736 -->|Chooses| n706
  n736 -->|In| n29
  n736 -->|Serves| n413
  n738 -->|Amends| n737
  n739 -->|Amends| n737
  n739 -->|Replaces| n738
  n740 -->|Amends| n737
  n740 -->|Replaces| n739
  n741 -->|Ships| n734
  n741 -->|Programs assembled for| n29
  n741 -->|Follows the policy| n735
  n743 -->|Runs elsewhere| n741
  n743 -->|Its writer's settings| n737
  n743 -->|Makes available, once shipped| n734
  n744 -->|Serves| n420
  n746 -->|Serves| n413
  n746 -->|Applied by| n667
  n746 -->|Applied by| n668
  n746 -->|Applied by| n689
  n748 -->|Amends| n747
  n749 -->|Deployed in| n29
  n751 -->|Chooses| n699
  n751 -->|In| n29
  n751 -->|In| n43
  n752 -->|In| n29
  n752 -->|In| n47
  n752 -->|Serves| n413
  n753 -->|In| n29
  n753 -->|Serves| n413
  n754 -->|Serves| n413
  n754 -->|Depends on| n163
  n754 -->|Depends on| n755
  n754 -->|Depends on| n22
  n754 -->|Depends on| n34
  n754 -->|Depends on| n260
  n756 -->|In| n47
  n756 -->|Serves| n413
  n757 -->|In| n29
  n757 -->|Serves| n413
  n758 -->|In| n29
  n758 -->|Serves| n413
  n760 -->|Serves| n413
  n760 -->|Depends on| n167
  n761 -->|Serves| n413
  n761 -->|Depends on| n163
  n761 -->|Depends on| n766
  n761 -->|Depends on| n22
  n761 -->|Depends on| n34
  n761 -->|Depends on| n25
  n761 -->|Depends on| n199
  n762 -->|In| n47
  n762 -->|Serves| n413
  n763 -->|Serves| n413
  n763 -->|Depends on| n167
  n763 -->|Depends on| n213
  n763 -->|Depends on| n209
  n763 -->|Depends on| n163
  n763 -->|Depends on| n22
  n763 -->|Depends on| n34
  n764 -->|Refines| n413
  n765 -->|Accepts| n764
  n773 -->|Serves| n413
  n773 -->|Depends on| n164
  n773 -->|Depends on| n263
  n777 -->|Written in| n266
  n778 -->|Serves| n413
  n778 -->|Applied by| n781
  n778 -->|Applied by| n44
  n779 -->|Serves| n413
  n779 -->|Applied by| n781
  n779 -->|Applied by| n773
  n779 -->|Applied by| n44
  n780 -->|In| n29
  n780 -->|In| n47
  n780 -->|Serves| n413
  n781 -->|Serves| n413
  n781 -->|Serves| n420
  n781 -->|Depends on| n44
  n781 -->|Depends on| n774
  n781 -->|Depends on| n777
  n781 -->|Depends on| n775
  n781 -->|Depends on| n776
  n781 -->|Depends on| n769
  n781 -->|Depends on| n22
  n781 -->|Depends on| n26
  n781 -->|Depends on| n40
  n781 -->|Depends on| n163
  n781 -->|Depends on| n34
  n781 -->|Depends on| n25
  n782 -->|Defined by| n785
  n782 -->|Read in| n788
  n782 -->|Depends on| n785
  n783 -->|Defined by| n785
  n783 -->|Read in| n788
  n783 -->|Depends on| n785
  n784 -->|Defined by| n785
  n784 -->|Read in| n788
  n784 -->|Depends on| n785
  n784 -->|Depends on| n788
  n786 -->|Defined by| n785
  n786 -->|Read in| n788
  n786 -->|Depends on| n785
  n786 -->|Depends on| n784
  n787 -->|Defined by| n785
  n787 -->|Read in| n788
  n787 -->|Depends on| n785
  n787 -->|Depends on| n791
  n787 -->|Depends on| n784
  n788 -->|Defined by| n785
  n788 -->|Read by| n781
  n788 -->|Uses| n279
  n789 -->|Serves| n413
  n789 -->|Depends on| n792
  n789 -->|Depends on| n785
  n789 -->|Depends on| n790
  n789 -->|Depends on| n263
  n793 -->|Serves| n413
  n793 -->|Depends on| n785
  n793 -->|Depends on| n791
  n793 -->|Depends on| n163
  n793 -->|Depends on| n783
  n793 -->|Depends on| n784
  n793 -->|Depends on| n786
  n793 -->|Depends on| n782
  n793 -->|Depends on| n787
  n793 -->|Depends on| n34
  n793 -->|Depends on| n35
  n793 -->|Depends on| n263
  n795 -->|Serves| n413
  n795 -->|Depends on| n158
  n795 -->|Depends on| n794
  n795 -->|Depends on| n166
  n795 -->|Depends on| n168
  n795 -->|Depends on| n34
  n795 -->|Depends on| n35
  n795 -->|Depends on| n263
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n772 -.->|Depends on| n774
  n681 -.-|Overlaps| n682
  n681 -.-|Overlaps| n683
  n681 -.-|Overlaps| n684
  n682 -.-|Overlaps| n683
  n682 -.-|Overlaps| n684
  n683 -.-|Overlaps| n684
  n719 -.-|Overlaps| n720
  n719 -.-|Overlaps| n721
  n719 -.-|Overlaps| n722
  n719 -.-|Overlaps| n723
  n720 -.-|Overlaps| n721
  n720 -.-|Overlaps| n722
  n720 -.-|Overlaps| n723
  n721 -.-|Overlaps| n722
  n721 -.-|Overlaps| n723
  n722 -.-|Overlaps| n723
  n738 -.-|Overlaps| n739
  n738 -.-|Overlaps| n740
  n739 -.-|Overlaps| n740
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n108,n109,n160,n626,n632,n680,n681,n682,n683,n684,n709,n710,n719,n720,n721,n722,n723,n738,n739,n740,n742,n748 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
