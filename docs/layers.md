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
    n279["GitHub<br/><small>Package</small>"]:::neutral
    n280["Grammar of HCL<br/><small>Package</small>"]:::held
    n281["Grammar of HTML<br/><small>Package</small>"]:::held
    n282["The judgment<br/><small>Package</small>"]:::neutral
    n283["The questions of the machine<br/><small>Package</small>"]:::neutral
    n284["Types of Node.js<br/><small>Package</small>"]:::held
    n285["npm's clean install<br/><small>Standard</small>"]:::neutral
    n286["npm<br/><small>Package</small>"]:::neutral
    n287["npm's lockfile<br/><small>Standard</small>"]:::neutral
    n288["Audit of the packages<br/><small>Decision</small>"]:::neutral
    n289["The people of the repository<br/><small>Package</small>"]:::neutral
    n290["The signatures<br/><small>Package</small>"]:::neutral
    n291["The standard library<br/><small>Package</small>"]:::neutral
    n292["tsx<br/><small>Package</small>"]:::held
    n293["Grammar of TypeScript<br/><small>Package</small>"]:::held
    n294["TypeScript<br/><small>Package</small>"]:::held
    n295["TypeScript 7<br/><small>Package</small>"]:::held
    n296["Order of versions<br/><small>Function</small>"]:::held
    n297["web-tree-sitter<br/><small>Package</small>"]:::held
    n298["Grammar of YAML<br/><small>Package</small>"]:::held
  end
  subgraph page["Trame · The page"]
    n299["Bundle of the page<br/><small>Decision</small>"]:::neutral
    n300["How the engine makes a page<br/><small>Technical choice</small>"]:::held
    n301["The page's program<br/><small>Decision</small>"]:::neutral
    n302["The page is the library's<br/><small>Architecture decision</small>"]:::held
  end
  subgraph platform["Trame · Platform"]
    n303["One place for every engine<br/><small>Function</small>"]:::held
    n304["Amendments go in the sources<br/><small>Technical choice</small>"]:::held
    n305["Checked by TypeScript 7<br/><small>Implementation</small>"]:::held
    n306["Checked by TypeScript 6<br/><small>Implementation</small>"]:::neutral
    n307["The TypeScript compiler reads the declarations<br/><small>Technical choice</small>"]:::held
    n308["System files, for reading<br/><small>Implementation</small>"]:::held
    n309["Trees on disk<br/><small>Implementation</small>"]:::held
    n310["System files, for writing<br/><small>Implementation</small>"]:::held
    n311["Each origin its source<br/><small>Technical choice</small>"]:::held
    n312["Where the engine's own files are<br/><small>Decision</small>"]:::neutral
    n313["The engine's own files sit beside its code<br/><small>Technical choice</small>"]:::held
    n314["esbuild<br/><small>Implementation</small>"]:::unknown
    n315["esbuild bundles the page's program<br/><small>Technical choice</small>"]:::unknown
    n316["Example process<br/><small>Function</small>"]:::held
    n317["Example project<br/><small>Decision</small>"]:::neutral
    n318["Scenarios write in memory, over the disk<br/><small>Technical choice</small>"]:::held
    n319["Scenarios run in memory<br/><small>Technical choice</small>"]:::held
    n320["Amendments in place<br/><small>Implementation</small>"]:::held
    n321["Lines shown on an exit in test<br/><small>Decision</small>"]:::neutral
    n322["Packages by their local path<br/><small>Implementation</small>"]:::held
    n323["Packages from the local registry<br/><small>Implementation</small>"]:::held
    n324["Where the local registry is<br/><small>Decision</small>"]:::neutral
    n325["What the scenarios run is measured by V8<br/><small>Technical choice</small>"]:::held
    n326["What the scenarios run is measured by V8<br/><small>Architecture decision</small>"]:::held
    n327["Files in memory, over the disk<br/><small>Implementation</small>"]:::held
    n328["Temporary directories in memory<br/><small>Decision</small>"]:::neutral
    n329["Terminal in memory<br/><small>Function</small>"]:::held
    n330["Command line<br/><small>Implementation</small>"]:::held
    n331["SHA-256 hashes<br/><small>Implementation</small>"]:::held
    n332["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::held
    n333["Node paths<br/><small>Implementation</small>"]:::held
    n334["NodePlatform<br/><small>Technical choice</small>"]:::held
    n335["Node process<br/><small>Implementation</small>"]:::held
    n336["Node programs<br/><small>Implementation</small>"]:::held
    n337["Node terminal<br/><small>Implementation</small>"]:::held
    n338["No installer in test<br/><small>Implementation</small>"]:::held
    n339["No registry in test<br/><small>Function</small>"]:::held
    n340["npm installs<br/><small>Implementation</small>"]:::held
    n341["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n342["npm's reports<br/><small>Implementation</small>"]:::held
    n343["The sources of the origins are chosen<br/><small>Architecture decision</small>"]:::held
    n344["The origins of the scenarios<br/><small>Technical choice</small>"]:::held
    n345["Packages by their origin<br/><small>Implementation</small>"]:::held
    n346["Each package comes from where its reference says<br/><small>Technical choice</small>"]:::held
    n347["A project reaches Trame from npm<br/><small>Architecture decision</small>"]:::unknown
    n348["Readings are kept on disk, by the code that reads<br/><small>Technical choice</small>"]:::held
    n349["Readings kept on disk<br/><small>Implementation</small>"]:::held
    n350["TypeScript compiler<br/><small>Implementation</small>"]:::held
    n351["Results kept in the process<br/><small>Implementation</small>"]:::held
    n352["A run is kept while what it reads is as it was<br/><small>Technical choice</small>"]:::held
    n353["Runs kept in the process<br/><small>Implementation</small>"]:::held
    n354["In the scenarios, runs are kept in the process<br/><small>Technical choice</small>"]:::held
    n355["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::held
    n356["Runs kept on disk<br/><small>Implementation</small>"]:::held
    n357["Stopped clock<br/><small>Function</small>"]:::held
    n358["System clock<br/><small>Implementation</small>"]:::held
    n359["Day of the scenarios<br/><small>Decision</small>"]:::neutral
    n360["Time of the scenarios<br/><small>Decision</small>"]:::neutral
    n361["Trame's names on npm<br/><small>Technical choice</small>"]:::unknown
    n362["Trame's prelude<br/><small>Implementation</small>"]:::held
    n363["tree-sitter reads the bodies<br/><small>Technical choice</small>"]:::held
    n364["tsx loader<br/><small>Implementation</small>"]:::held
    n365["tsx runs TypeScript<br/><small>Technical choice</small>"]:::held
    n366["Types checked by TypeScript 7<br/><small>Technical choice</small>"]:::held
    n367["Runner of TypeScript<br/><small>Decision</small>"]:::neutral
    n368["V8's coverage<br/><small>Implementation</small>"]:::held
    n369["tree-sitter in WebAssembly<br/><small>Implementation</small>"]:::held
  end
  subgraph principles["Trame · Principles"]
    n370["Who acts is declared<br/><small>Architecture decision</small>"]:::held
    n371["An amendment sits beside the value it changes<br/><small>Architecture decision</small>"]:::held
    n372["A change to a node is a claim<br/><small>Architecture decision</small>"]:::held
    n373["Trame runs the commands libraries offer<br/><small>Architecture decision</small>"]:::unknown
    n374["The data a product carries is a dataset<br/><small>Architecture decision</small>"]:::held
    n375["A product is delivered by a node of the graph<br/><small>Architecture decision</small>"]:::held
    n376["The engine: a graph like any product's<br/><small>Architecture decision</small>"]:::held
    n377["The engine is a provider, for Trame too<br/><small>Architecture decision</small>"]:::unknown
    n378["Every choice is a strategy of its domain<br/><small>Architecture decision</small>"]:::held
    n379["A literal in a body is an error<br/><small>Architecture decision</small>"]:::held
    n380["Evidence is sealed as its project chooses<br/><small>Architecture decision</small>"]:::unknown
    n381["Generations: frozen engines<br/><small>Architecture decision</small>"]:::held
    n382["The graph is written in TypeScript<br/><small>Architecture decision</small>"]:::held
    n383["The graph: the description of a product<br/><small>Architecture decision</small>"]:::held
    n384["The source carries the history<br/><small>Architecture decision</small>"]:::held
    n385["A key is made of its parts<br/><small>Architecture decision</small>"]:::held
    n386["A library is a Trame project, imported by path<br/><small>Architecture decision</small>"]:::held
    n387["A library is imported by its name<br/><small>Architecture decision</small>"]:::held
    n388["Every question of the machine is an add-on<br/><small>Architecture decision</small>"]:::unknown
    n389["A node named in a value is linked<br/><small>Architecture decision</small>"]:::held
    n390["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n391["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n392["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n393["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n394["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n395["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n396["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n397["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n398["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n399["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n400["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n401["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n402["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::held
    n403["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n404["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n405["A version ships through the graph<br/><small>Architecture decision</small>"]:::held
    n406["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n407["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n408["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n409["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n410["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n411["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n412["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n413["Candidate dates<br/><small>Decision</small>"]:::neutral
    n414["Claim sets<br/><small>Decision</small>"]:::neutral
    n415["A specification that runs<br/><small>Goal</small>"]:::neutral
    n416["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n417["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n418["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n419["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n420["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n421["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n422["A single source of truth<br/><small>Goal</small>"]:::neutral
    n423["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n424["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n425["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n426["Generation 1<br/><small>Release</small>"]:::neutral
    n427["Generation 10<br/><small>Release</small>"]:::neutral
    n428["Generation 100<br/><small>Release</small>"]:::neutral
    n429["Generation 101<br/><small>Release</small>"]:::neutral
    n430["Generation 102<br/><small>Release</small>"]:::neutral
    n431["Generation 103<br/><small>Release</small>"]:::neutral
    n432["Generation 104<br/><small>Release</small>"]:::neutral
    n433["Generation 105<br/><small>Release</small>"]:::neutral
    n434["Generation 106<br/><small>Release</small>"]:::neutral
    n435["Generation 107<br/><small>Release</small>"]:::neutral
    n436["Generation 108<br/><small>Release</small>"]:::neutral
    n437["Generation 109<br/><small>Release</small>"]:::neutral
    n438["Generation 11<br/><small>Release</small>"]:::neutral
    n439["Generation 110<br/><small>Release</small>"]:::neutral
    n440["Generation 111<br/><small>Release</small>"]:::neutral
    n441["Generation 112<br/><small>Release</small>"]:::neutral
    n442["Generation 113<br/><small>Release</small>"]:::neutral
    n443["Generation 114<br/><small>Release</small>"]:::neutral
    n444["Generation 115<br/><small>Release</small>"]:::neutral
    n445["Generation 116<br/><small>Release</small>"]:::neutral
    n446["Generation 117<br/><small>Release</small>"]:::neutral
    n447["Generation 118<br/><small>Release</small>"]:::neutral
    n448["Generation 119<br/><small>Release</small>"]:::neutral
    n449["Generation 12<br/><small>Release</small>"]:::neutral
    n450["Generation 120<br/><small>Release</small>"]:::neutral
    n451["Generation 121<br/><small>Release</small>"]:::neutral
    n452["Generation 122<br/><small>Release</small>"]:::neutral
    n453["Generation 123<br/><small>Release</small>"]:::neutral
    n454["Generation 124<br/><small>Release</small>"]:::neutral
    n455["Generation 125<br/><small>Release</small>"]:::neutral
    n456["Generation 126<br/><small>Release</small>"]:::neutral
    n457["Generation 127<br/><small>Release</small>"]:::neutral
    n458["Generation 128<br/><small>Release</small>"]:::neutral
    n459["Generation 129<br/><small>Release</small>"]:::neutral
    n460["Generation 13<br/><small>Release</small>"]:::neutral
    n461["Generation 130<br/><small>Release</small>"]:::neutral
    n462["Generation 131<br/><small>Release</small>"]:::neutral
    n463["Generation 132<br/><small>Release</small>"]:::neutral
    n464["Generation 133<br/><small>Release</small>"]:::neutral
    n465["Generation 134<br/><small>Release</small>"]:::neutral
    n466["Generation 135<br/><small>Release</small>"]:::neutral
    n467["Generation 136<br/><small>Release</small>"]:::neutral
    n468["Generation 137<br/><small>Release</small>"]:::neutral
    n469["Generation 138<br/><small>Release</small>"]:::neutral
    n470["Generation 139<br/><small>Release</small>"]:::neutral
    n471["Generation 14<br/><small>Release</small>"]:::neutral
    n472["Generation 140<br/><small>Release</small>"]:::neutral
    n473["Generation 141<br/><small>Release</small>"]:::neutral
    n474["Generation 142<br/><small>Release</small>"]:::neutral
    n475["Generation 143<br/><small>Release</small>"]:::neutral
    n476["Generation 144<br/><small>Release</small>"]:::neutral
    n477["Generation 145<br/><small>Release</small>"]:::neutral
    n478["Generation 146<br/><small>Release</small>"]:::neutral
    n479["Generation 147<br/><small>Release</small>"]:::neutral
    n480["Generation 148<br/><small>Release</small>"]:::neutral
    n481["Generation 149<br/><small>Release</small>"]:::neutral
    n482["Generation 15<br/><small>Release</small>"]:::neutral
    n483["Generation 150<br/><small>Release</small>"]:::neutral
    n484["Generation 151<br/><small>Release</small>"]:::neutral
    n485["Generation 152<br/><small>Release</small>"]:::neutral
    n486["Generation 153<br/><small>Release</small>"]:::neutral
    n487["Generation 154<br/><small>Release</small>"]:::neutral
    n488["Generation 155<br/><small>Release</small>"]:::neutral
    n489["Generation 156<br/><small>Release</small>"]:::neutral
    n490["Generation 157<br/><small>Release</small>"]:::neutral
    n491["Generation 158<br/><small>Release</small>"]:::neutral
    n492["Generation 159<br/><small>Release</small>"]:::neutral
    n493["Generation 16<br/><small>Release</small>"]:::neutral
    n494["Generation 160<br/><small>Release</small>"]:::neutral
    n495["Generation 161<br/><small>Release</small>"]:::neutral
    n496["Generation 162<br/><small>Release</small>"]:::neutral
    n497["Generation 163<br/><small>Release</small>"]:::neutral
    n498["Generation 164<br/><small>Release</small>"]:::neutral
    n499["Generation 165<br/><small>Release</small>"]:::neutral
    n500["Generation 166<br/><small>Release</small>"]:::neutral
    n501["Generation 167<br/><small>Release</small>"]:::neutral
    n502["Generation 168<br/><small>Release</small>"]:::neutral
    n503["Generation 169<br/><small>Release</small>"]:::neutral
    n504["Generation 17<br/><small>Release</small>"]:::neutral
    n505["Generation 170<br/><small>Release</small>"]:::neutral
    n506["Generation 171<br/><small>Release</small>"]:::neutral
    n507["Generation 172<br/><small>Release</small>"]:::neutral
    n508["Generation 173<br/><small>Release</small>"]:::neutral
    n509["Generation 174<br/><small>Release</small>"]:::neutral
    n510["Generation 175<br/><small>Release</small>"]:::neutral
    n511["Generation 176<br/><small>Release</small>"]:::neutral
    n512["Generation 177<br/><small>Release</small>"]:::neutral
    n513["Generation 178<br/><small>Release</small>"]:::neutral
    n514["Generation 179<br/><small>Release</small>"]:::neutral
    n515["Generation 18<br/><small>Release</small>"]:::neutral
    n516["Generation 180<br/><small>Release</small>"]:::neutral
    n517["Generation 181<br/><small>Release</small>"]:::neutral
    n518["Generation 182<br/><small>Release</small>"]:::neutral
    n519["Generation 19<br/><small>Release</small>"]:::neutral
    n520["Generation 2<br/><small>Release</small>"]:::neutral
    n521["Generation 20<br/><small>Release</small>"]:::neutral
    n522["Generation 21<br/><small>Release</small>"]:::neutral
    n523["Generation 22<br/><small>Release</small>"]:::neutral
    n524["Generation 23<br/><small>Release</small>"]:::neutral
    n525["Generation 24<br/><small>Release</small>"]:::neutral
    n526["Generation 25<br/><small>Release</small>"]:::neutral
    n527["Generation 26<br/><small>Release</small>"]:::neutral
    n528["Generation 27<br/><small>Release</small>"]:::neutral
    n529["Generation 28<br/><small>Release</small>"]:::neutral
    n530["Generation 29<br/><small>Release</small>"]:::neutral
    n531["Generation 3<br/><small>Release</small>"]:::neutral
    n532["Generation 30<br/><small>Release</small>"]:::neutral
    n533["Generation 31<br/><small>Release</small>"]:::neutral
    n534["Generation 32<br/><small>Release</small>"]:::neutral
    n535["Generation 33<br/><small>Release</small>"]:::neutral
    n536["Generation 34<br/><small>Release</small>"]:::neutral
    n537["Generation 35<br/><small>Release</small>"]:::neutral
    n538["Generation 36<br/><small>Release</small>"]:::neutral
    n539["Generation 37<br/><small>Release</small>"]:::neutral
    n540["Generation 38<br/><small>Release</small>"]:::neutral
    n541["Generation 39<br/><small>Release</small>"]:::neutral
    n542["Generation 4<br/><small>Release</small>"]:::neutral
    n543["Generation 40<br/><small>Release</small>"]:::neutral
    n544["Generation 41<br/><small>Release</small>"]:::neutral
    n545["Generation 42<br/><small>Release</small>"]:::neutral
    n546["Generation 43<br/><small>Release</small>"]:::neutral
    n547["Generation 44<br/><small>Release</small>"]:::neutral
    n548["Generation 45<br/><small>Release</small>"]:::neutral
    n549["Generation 46<br/><small>Release</small>"]:::neutral
    n550["Generation 47<br/><small>Release</small>"]:::neutral
    n551["Generation 48<br/><small>Release</small>"]:::neutral
    n552["Generation 49<br/><small>Release</small>"]:::neutral
    n553["Generation 5<br/><small>Release</small>"]:::neutral
    n554["Generation 50<br/><small>Release</small>"]:::neutral
    n555["Generation 51<br/><small>Release</small>"]:::neutral
    n556["Generation 52<br/><small>Release</small>"]:::neutral
    n557["Generation 53<br/><small>Release</small>"]:::neutral
    n558["Generation 54<br/><small>Release</small>"]:::neutral
    n559["Generation 55<br/><small>Release</small>"]:::neutral
    n560["Generation 56<br/><small>Release</small>"]:::neutral
    n561["Generation 57<br/><small>Release</small>"]:::neutral
    n562["Generation 58<br/><small>Release</small>"]:::neutral
    n563["Generation 59<br/><small>Release</small>"]:::neutral
    n564["Generation 6<br/><small>Release</small>"]:::neutral
    n565["Generation 60<br/><small>Release</small>"]:::neutral
    n566["Generation 61<br/><small>Release</small>"]:::neutral
    n567["Generation 62<br/><small>Release</small>"]:::neutral
    n568["Generation 63<br/><small>Release</small>"]:::neutral
    n569["Generation 64<br/><small>Release</small>"]:::neutral
    n570["Generation 65<br/><small>Release</small>"]:::neutral
    n571["Generation 66<br/><small>Release</small>"]:::neutral
    n572["Generation 67<br/><small>Release</small>"]:::neutral
    n573["Generation 68<br/><small>Release</small>"]:::neutral
    n574["Generation 69<br/><small>Release</small>"]:::neutral
    n575["Generation 7<br/><small>Release</small>"]:::neutral
    n576["Generation 70<br/><small>Release</small>"]:::neutral
    n577["Generation 71<br/><small>Release</small>"]:::neutral
    n578["Generation 72<br/><small>Release</small>"]:::neutral
    n579["Generation 73<br/><small>Release</small>"]:::neutral
    n580["Generation 74<br/><small>Release</small>"]:::neutral
    n581["Generation 75<br/><small>Release</small>"]:::neutral
    n582["Generation 76<br/><small>Release</small>"]:::neutral
    n583["Generation 77<br/><small>Release</small>"]:::neutral
    n584["Generation 78<br/><small>Release</small>"]:::neutral
    n585["Generation 79<br/><small>Release</small>"]:::neutral
    n586["Generation 8<br/><small>Release</small>"]:::neutral
    n587["Generation 80<br/><small>Release</small>"]:::neutral
    n588["Generation 81<br/><small>Release</small>"]:::neutral
    n589["Generation 82<br/><small>Release</small>"]:::neutral
    n590["Generation 83<br/><small>Release</small>"]:::neutral
    n591["Generation 84<br/><small>Release</small>"]:::neutral
    n592["Generation 85<br/><small>Release</small>"]:::neutral
    n593["Generation 86<br/><small>Release</small>"]:::neutral
    n594["Generation 87<br/><small>Release</small>"]:::neutral
    n595["Generation 88<br/><small>Release</small>"]:::neutral
    n596["Generation 89<br/><small>Release</small>"]:::neutral
    n597["Generation 9<br/><small>Release</small>"]:::neutral
    n598["Generation 90<br/><small>Release</small>"]:::neutral
    n599["Generation 91<br/><small>Release</small>"]:::neutral
    n600["Generation 92<br/><small>Release</small>"]:::neutral
    n601["Generation 93<br/><small>Release</small>"]:::neutral
    n602["Generation 94<br/><small>Release</small>"]:::neutral
    n603["Generation 95<br/><small>Release</small>"]:::neutral
    n604["Generation 96<br/><small>Release</small>"]:::neutral
    n605["Generation 97<br/><small>Release</small>"]:::neutral
    n606["Generation 98<br/><small>Release</small>"]:::neutral
    n607["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n608["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n609["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n610["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n611["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n612["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n613["The page in HTML<br/><small>Technical choice</small>"]:::held
    n614["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n615["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n616["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n617["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n618["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n619["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n620["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n621["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n622["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n623["Branches to class<br/><small>Decision</small>"]:::neutral
    n624["A compilation given back<br/><small>Scenario</small>"]:::held
    n625["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n626["V8 counts each way<br/><small>Scenario</small>"]:::held
    n627["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n628["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n629["EngineReckons<br/><small>Scenario</small>"]:::held
    n630["Shape of the example<br/><small>Decision</small>"]:::neutral
    n631["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n632["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n633["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n634["The first sample add-on<br/><small>Function</small>"]:::held
    n635["The graph as before<br/><small>Scenario</small>"]:::held
    n636["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n637["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n638["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n639["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n640["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n641["Seals and days of the compilations kept apart<br/><small>Decision</small>"]:::neutral
    n642["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n643["What examples/staged names in a value<br/><small>Decision</small>"]:::neutral
    n644["A name read apart<br/><small>Decision</small>"]:::neutral
    n645["A node named in a value<br/><small>Scenario</small>"]:::held
    n646["Another project read apart<br/><small>Scenario</small>"]:::held
    n647["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n648["A sample extension point<br/><small>Port</small>"]:::neutral
    n649["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n650["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
    n651["The second sample add-on<br/><small>Function</small>"]:::held
    n652["A file with a type error<br/><small>Decision</small>"]:::neutral
    n653["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n654["Trame's administrators<br/><small>Role</small>"]:::neutral
    n655["Advance<br/><small>Entry point</small>"]:::held
    n656["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n657["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n658["A project that uses Trame keeps its own workflows<br/><small>Architecture decision</small>"]:::held
    n659["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n660["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n661["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n662["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n663["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n664["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n665["The candidate plays the laws<br/><small>Check</small>"]:::held
    n666["The candidate runs on the machine<br/><small>Check</small>"]:::held
    n667["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n668["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n669["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n670["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n671["The candidate engine<br/><small>Artefact</small>"]:::held
    n672["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n673["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n674["How a generation is made<br/><small>Policy</small>"]:::neutral
    n675["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n676["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n677["Give the roles the graph gives<br/><small>Entry point</small>"]:::held
    n678["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
    n679["The graph page<br/><small>Artefact</small>"]:::held
    n680["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n681["The graph page opens<br/><small>Check</small>"]:::held
    n682["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n683["What the graph page is asked<br/><small>Function</small>"]:::held
    n684["How a generation advances<br/><small>Decision</small>"]:::neutral
    n685["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n686["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n687["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n688["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n689["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n690["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n691["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n692["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n693["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
    n694["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
    n695["libs/github's check, required<br/><small>Amendment</small>"]:::neutral
    n696["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n697["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n698["How a change merges<br/><small>Policy</small>"]:::neutral
    n699["The next generation<br/><small>Shipment</small>"]:::held
    n700["The repository on npm<br/><small>Shipment</small>"]:::held
    n701["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n702["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n703["The onboarding Trame takes from std<br/><small>Technical choice</small>"]:::held
    n704["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n705["On npm<br/><small>Shipment</small>"]:::unknown
    n706["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n707["Open the graph page<br/><small>Entry point</small>"]:::held
    n708["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n709["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n710["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n711["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n712["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n713["Trame's onboarding<br/><small>Function</small>"]:::held
    n714["The onboarding's steps, the graph's<br/><small>Repeal</small>"]:::neutral
    n715["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n716["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n717["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n718["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n719["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n720["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n721["How Trame's site is made<br/><small>Function</small>"]:::held
    n722["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n723["Who may act, as the roles give it<br/><small>Architecture decision</small>"]:::held
    n724["The roles, as the graph gives them on GitHub<br/><small>Function</small>"]:::held
    n725["Members kept in memory, in Trame's scenarios<br/><small>Technical choice</small>"]:::held
    n726["GitHub's members, on the machine<br/><small>Technical choice</small>"]:::held
    n727["Who holds which role, read from GitHub<br/><small>Check</small>"]:::held
    n728["The people left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n729["Who holds which role, as the graph gives it<br/><small>Shipment</small>"]:::held
    n730["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n731["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n732["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n733["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n734["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n735["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n736["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n737["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n738["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n739["Read who holds which role<br/><small>Entry point</small>"]:::held
    n740["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n741["The repository's projects<br/><small>Decision</small>"]:::neutral
    n742["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n743["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n744["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n745["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n746["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n747["libs/github joins the repository's projects<br/><small>Amendment</small>"]:::neutral
    n748["The workflows' shipments, named as nodes<br/><small>Amendment</small>"]:::neutral
    n749["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n750["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n751["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n752["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n753["The rights Trame's roles give on GitHub<br/><small>Decision</small>"]:::neutral
    n754["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n755["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n756["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n757["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n758["How the repository is set<br/><small>Policy</small>"]:::neutral
    n759["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n760["The repository's site<br/><small>Artefact</small>"]:::unknown
    n761["The way of the site<br/><small>Policy</small>"]:::neutral
    n762["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n763["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n764["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n765["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n766["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
    n767["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n768["Poselia apart from the site<br/><small>Repeal</small>"]:::neutral
    n769["The site's workflow<br/><small>Artefact</small>"]:::unknown
    n770["What it states, published<br/><small>Obligation</small>"]:::neutral
    n771["The engine<br/><small>Artefact</small>"]:::unknown
    n772["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n773["Trame's repository<br/><small>Decision</small>"]:::neutral
    n774["Trame moved to an organization<br/><small>Amendment</small>"]:::neutral
    n775["Trame's onboarding, as its line says it<br/><small>Scenario</small>"]:::held
    n776["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n777["What Trame's site holds<br/><small>Decision</small>"]:::neutral
    n778["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n779["Every way, checked<br/><small>Technical choice</small>"]:::held
    n780["The key git signs with<br/><small>Technical choice</small>"]:::held
    n781["A measure recorded<br/><small>Function</small>"]:::held
    n782["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n783["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n784["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n785["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n786["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n787["Who a program is given<br/><small>Function</small>"]:::held
    n788["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n789["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n790["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n791["Ship only what holds<br/><small>Requirement</small>"]:::held
    n792["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n793["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n794["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n795["Source maps<br/><small>Standard</small>"]:::neutral
    n796["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n797["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n798["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n799["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n800["Checks of a body<br/><small>Function</small>"]:::held
    n801["Captures<br/><small>Standard</small>"]:::neutral
    n802["Categories of literals<br/><small>Decision</small>"]:::neutral
    n803["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n804["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n805["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n806["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n807["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n808["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n809["Attribute<br/><small>Syntax element</small>"]:::held
    n810["Comment<br/><small>Syntax element</small>"]:::held
    n811["Text<br/><small>Syntax element</small>"]:::held
    n812["HCL<br/><small>Standard</small>"]:::neutral
    n813["Value<br/><small>Syntax element</small>"]:::held
    n814["Module call<br/><small>Syntax element</small>"]:::held
    n815["Terraform<br/><small>Language</small>"]:::held
    n816["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n817["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n818["Terraform modules<br/><small>Standard</small>"]:::neutral
    n819["Terraform's types<br/><small>Standard</small>"]:::neutral
    n820["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n821["Names of a program<br/><small>Decision</small>"]:::neutral
    n822["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n631
  n1 -->|Approves| n637
  n2 -->|Approves| n691
  n3 -->|Approves| n692
  n4 -->|Approves| n690
  n5 -->|Approves| n731
  n6 -->|Approves| n732
  n7 -->|Approves| n743
  n8 -->|Approves| n744
  n9 -->|Approves| n745
  n10 -->|Approves| n746
  n11 -->|Approves| n742
  n12 -->|Approves| n108
  n13 -->|Approves| n109
  n14 -->|Approves| n765
  n15 -->|Approves| n764
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n423
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n423
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n423
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n415
  n58 -->|Depends on| n59
  n62 -->|Serves| n415
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n416
  n64 -->|Verifies| n144
  n64 -->|Verifies| n129
  n64 -->|In| n47
  n64 -->|Depends on| n144
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n163
  n64 -->|Depends on| n793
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
  n71 -->|Verifies| n808
  n71 -->|Verifies| n800
  n71 -->|Verifies| n369
  n71 -->|In| n47
  n71 -->|Depends on| n808
  n71 -->|Depends on| n800
  n71 -->|Depends on| n72
  n71 -->|Depends on| n263
  n71 -->|Depends on| n270
  n74 -->|Verifies| n330
  n74 -->|Verifies| n329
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
  n75 -->|Verifies| n822
  n75 -->|Verifies| n820
  n75 -->|Verifies| n231
  n75 -->|Verifies| n357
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
  n78 -->|Verifies| n353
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
  n80 -->|Verifies| n788
  n80 -->|In| n47
  n80 -->|Depends on| n128
  n80 -->|Depends on| n788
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
  n81 -->|Depends on| n793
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
  n84 -->|Depends on| n788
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
  n87 -->|Verifies| n323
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
  n87 -->|Depends on| n793
  n88 -->|Verifies| n154
  n88 -->|Verifies| n345
  n88 -->|Verifies| n322
  n88 -->|Verifies| n338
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
  n89 -->|Verifies| n781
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
  n89 -->|Depends on| n782
  n89 -->|Depends on| n167
  n89 -->|Depends on| n90
  n89 -->|Depends on| n270
  n91 -->|Verifies| n124
  n91 -->|Verifies| n339
  n91 -->|In| n47
  n91 -->|Depends on| n124
  n91 -->|Depends on| n37
  n91 -->|Depends on| n51
  n91 -->|Depends on| n46
  n91 -->|Depends on| n110
  n91 -->|Depends on| n167
  n91 -->|Depends on| n270
  n91 -->|Depends on| n288
  n92 -->|Verifies| n135
  n92 -->|Verifies| n209
  n92 -->|Verifies| n338
  n92 -->|Verifies| n736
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
  n93 -->|Verifies| n345
  n93 -->|Verifies| n322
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
  n99 -->|Verifies| n787
  n99 -->|In| n47
  n99 -->|Depends on| n787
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
  n105 -->|Verifies| n323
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
  n111 -->|Verifies| n788
  n111 -->|Verifies| n130
  n111 -->|Verifies| n217
  n111 -->|Verifies| n790
  n111 -->|Verifies| n331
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
  n111 -->|Depends on| n793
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
  n112 -->|Depends on| n793
  n112 -->|Depends on| n110
  n112 -->|Depends on| n102
  n112 -->|Depends on| n167
  n112 -->|Depends on| n270
  n113 -->|Verifies| n816
  n113 -->|In| n47
  n113 -->|Depends on| n808
  n113 -->|Depends on| n815
  n113 -->|Depends on| n816
  n113 -->|Depends on| n114
  n113 -->|Depends on| n270
  n115 -->|Verifies| n120
  n115 -->|Verifies| n121
  n115 -->|Verifies| n320
  n115 -->|In| n47
  n115 -->|Depends on| n120
  n115 -->|Depends on| n51
  n115 -->|Depends on| n36
  n115 -->|Depends on| n34
  n115 -->|Depends on| n167
  n115 -->|Depends on| n69
  n115 -->|Depends on| n270
  n117 -->|Serves| n791
  n118 -->|Serves| n415
  n118 -->|Depends on| n223
  n118 -->|Depends on| n260
  n119 -->|Serves| n415
  n119 -->|Part of| n48
  n119 -->|Depends on| n139
  n119 -->|Depends on| n197
  n119 -->|Depends on| n167
  n119 -->|Depends on| n163
  n119 -->|Depends on| n226
  n119 -->|Depends on| n224
  n119 -->|Depends on| n317
  n119 -->|Depends on| n359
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
  n120 -->|Serves| n422
  n120 -->|Part of| n48
  n120 -->|Depends on| n139
  n120 -->|Depends on| n121
  n120 -->|Depends on| n16
  n120 -->|Depends on| n45
  n120 -->|Depends on| n260
  n121 -->|Serves| n422
  n121 -->|Depends on| n139
  n121 -->|Depends on| n208
  n121 -->|Depends on| n35
  n121 -->|Depends on| n215
  n121 -->|Depends on| n213
  n121 -->|Depends on| n163
  n121 -->|Depends on| n34
  n121 -->|Depends on| n260
  n121 -->|Depends on| n155
  n122 -->|Serves| n415
  n122 -->|Part of| n48
  n122 -->|Depends on| n139
  n122 -->|Depends on| n123
  n122 -->|Depends on| n24
  n122 -->|Depends on| n34
  n122 -->|Depends on| n45
  n122 -->|Depends on| n260
  n123 -->|Serves| n415
  n123 -->|Depends on| n139
  n123 -->|Depends on| n191
  n123 -->|Depends on| n260
  n124 -->|Serves| n422
  n124 -->|Part of| n48
  n124 -->|Depends on| n139
  n124 -->|Depends on| n33
  n124 -->|Depends on| n288
  n124 -->|Depends on| n163
  n124 -->|Depends on| n22
  n124 -->|Depends on| n24
  n124 -->|Depends on| n34
  n124 -->|Depends on| n296
  n124 -->|Depends on| n45
  n124 -->|Depends on| n260
  n125 -->|Serves| n415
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
  n126 -->|Serves| n415
  n126 -->|Part of| n48
  n126 -->|Depends on| n139
  n126 -->|Depends on| n191
  n126 -->|Depends on| n123
  n126 -->|Depends on| n18
  n126 -->|Depends on| n173
  n126 -->|Depends on| n299
  n126 -->|Depends on| n172
  n126 -->|Depends on| n22
  n126 -->|Depends on| n24
  n126 -->|Depends on| n34
  n126 -->|Depends on| n45
  n126 -->|Depends on| n260
  n127 -->|Serves| n415
  n127 -->|Part of| n48
  n127 -->|Depends on| n139
  n127 -->|Depends on| n177
  n127 -->|Depends on| n45
  n127 -->|Depends on| n260
  n127 -->|Depends on| n118
  n128 -->|Serves| n791
  n128 -->|Depends on| n788
  n128 -->|Depends on| n22
  n128 -->|Depends on| n34
  n128 -->|Depends on| n260
  n129 -->|Serves| n791
  n129 -->|Depends on| n167
  n129 -->|Depends on| n788
  n129 -->|Depends on| n117
  n129 -->|Depends on| n260
  n130 -->|Serves| n415
  n130 -->|Depends on| n118
  n130 -->|Depends on| n260
  n131 -->|Serves| n415
  n131 -->|Depends on| n50
  n132 -->|Serves| n415
  n132 -->|Part of| n48
  n132 -->|Depends on| n139
  n132 -->|Depends on| n131
  n132 -->|Depends on| n22
  n132 -->|Depends on| n24
  n132 -->|Depends on| n34
  n132 -->|Depends on| n45
  n132 -->|Depends on| n167
  n132 -->|Depends on| n260
  n133 -->|Serves| n415
  n133 -->|Part of| n48
  n133 -->|Depends on| n139
  n133 -->|Depends on| n141
  n133 -->|Depends on| n221
  n133 -->|Depends on| n45
  n133 -->|Depends on| n260
  n134 -->|Serves| n422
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
  n135 -->|Serves| n422
  n135 -->|Part of| n48
  n135 -->|Depends on| n139
  n135 -->|Depends on| n209
  n135 -->|Depends on| n32
  n135 -->|Depends on| n22
  n135 -->|Depends on| n34
  n135 -->|Depends on| n45
  n135 -->|Depends on| n260
  n136 -->|Serves| n422
  n136 -->|Applied by| n209
  n136 -->|Applied by| n135
  n137 -->|Serves| n415
  n137 -->|Part of| n48
  n137 -->|Depends on| n139
  n137 -->|Depends on| n20
  n137 -->|Depends on| n45
  n138 -->|Serves| n423
  n138 -->|Applied by| n137
  n138 -->|Applied by| n200
  n138 -->|Applied by| n781
  n138 -->|Applied by| n782
  n139 -->|Serves| n415
  n139 -->|Depends on| n167
  n139 -->|Depends on| n193
  n139 -->|Depends on| n192
  n139 -->|Depends on| n205
  n139 -->|Depends on| n221
  n139 -->|Depends on| n207
  n139 -->|Depends on| n45
  n139 -->|Depends on| n36
  n139 -->|Depends on| n19
  n139 -->|Depends on| n420
  n139 -->|Depends on| n260
  n139 -->|Depends on| n163
  n139 -->|Depends on| n215
  n139 -->|Depends on| n141
  n139 -->|Depends on| n161
  n139 -->|Depends on| n208
  n139 -->|Depends on| n34
  n139 -->|Depends on| n22
  n139 -->|Depends on| n808
  n139 -->|Depends on| n211
  n139 -->|Depends on| n195
  n139 -->|Depends on| n200
  n139 -->|Depends on| n222
  n139 -->|Depends on| n213
  n140 -->|Serves| n415
  n140 -->|Depends on| n121
  n140 -->|Depends on| n129
  n140 -->|Depends on| n128
  n140 -->|Depends on| n788
  n140 -->|Depends on| n781
  n140 -->|Depends on| n130
  n140 -->|Depends on| n34
  n141 -->|Serves| n415
  n141 -->|Depends on| n223
  n141 -->|Depends on| n260
  n142 -->|Serves| n415
  n142 -->|Depends on| n301
  n142 -->|Depends on| n123
  n142 -->|Depends on| n191
  n142 -->|Depends on| n18
  n142 -->|Depends on| n173
  n142 -->|Depends on| n299
  n142 -->|Depends on| n34
  n142 -->|Depends on| n260
  n143 -->|Serves| n422
  n143 -->|Part of| n48
  n143 -->|Depends on| n139
  n143 -->|Depends on| n207
  n143 -->|Depends on| n24
  n143 -->|Depends on| n45
  n143 -->|Depends on| n260
  n144 -->|Serves| n791
  n144 -->|Part of| n48
  n144 -->|Depends on| n167
  n144 -->|Depends on| n139
  n144 -->|Depends on| n129
  n144 -->|Depends on| n788
  n144 -->|Depends on| n130
  n144 -->|Depends on| n24
  n144 -->|Depends on| n34
  n144 -->|Depends on| n45
  n144 -->|Depends on| n260
  n145 -->|Serves| n422
  n146 -->|Serves| n422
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
  n147 -->|Serves| n422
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
  n148 -->|Serves| n415
  n148 -->|Depends on| n139
  n148 -->|Depends on| n221
  n148 -->|Depends on| n45
  n149 -->|Serves| n415
  n149 -->|Part of| n48
  n149 -->|Depends on| n122
  n149 -->|Depends on| n36
  n150 -->|Serves| n791
  n150 -->|Part of| n48
  n150 -->|Depends on| n167
  n150 -->|Depends on| n139
  n150 -->|Depends on| n126
  n150 -->|Depends on| n191
  n150 -->|Depends on| n123
  n150 -->|Depends on| n788
  n150 -->|Depends on| n130
  n150 -->|Depends on| n790
  n150 -->|Depends on| n117
  n150 -->|Depends on| n791
  n150 -->|Depends on| n18
  n150 -->|Depends on| n173
  n150 -->|Depends on| n786
  n150 -->|Depends on| n36
  n150 -->|Depends on| n141
  n150 -->|Depends on| n22
  n150 -->|Depends on| n24
  n150 -->|Depends on| n34
  n150 -->|Depends on| n45
  n150 -->|Depends on| n197
  n150 -->|Depends on| n260
  n150 -->|Depends on| n142
  n150 -->|Depends on| n808
  n150 -->|Depends on| n787
  n150 -->|Depends on| n140
  n150 -->|Depends on| n16
  n151 -->|Serves| n422
  n151 -->|Depends on| n170
  n151 -->|Depends on| n165
  n151 -->|Depends on| n163
  n151 -->|Depends on| n213
  n151 -->|Depends on| n145
  n151 -->|Depends on| n22
  n151 -->|Depends on| n34
  n151 -->|Depends on| n260
  n152 -->|Serves| n415
  n152 -->|Part of| n48
  n152 -->|Depends on| n139
  n152 -->|Depends on| n193
  n152 -->|Depends on| n221
  n152 -->|Depends on| n205
  n152 -->|Depends on| n45
  n152 -->|Depends on| n260
  n153 -->|Serves| n422
  n153 -->|Part of| n48
  n153 -->|Depends on| n139
  n153 -->|Depends on| n22
  n153 -->|Depends on| n24
  n153 -->|Depends on| n34
  n153 -->|Depends on| n296
  n153 -->|Depends on| n36
  n153 -->|Depends on| n167
  n153 -->|Depends on| n45
  n153 -->|Depends on| n260
  n154 -->|Serves| n422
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
  n154 -->|Depends on| n287
  n154 -->|Depends on| n45
  n154 -->|Depends on| n260
  n154 -->|Depends on| n36
  n154 -->|Depends on| n167
  n154 -->|Depends on| n220
  n160 -->|Amends| n161
  n173 -->|Serves| n415
  n173 -->|Depends on| n30
  n173 -->|Depends on| n171
  n174 -->|Serves| n415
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
  n187 -->|Serves| n422
  n189 -->|Serves| n422
  n189 -->|Applied by| n187
  n189 -->|Applied by| n266
  n190 -->|Serves| n422
  n191 -->|Serves| n415
  n191 -->|Depends on| n167
  n191 -->|Depends on| n163
  n191 -->|Depends on| n34
  n191 -->|Depends on| n223
  n191 -->|Depends on| n35
  n191 -->|Depends on| n231
  n191 -->|Depends on| n261
  n191 -->|Depends on| n162
  n192 -->|Serves| n415
  n192 -->|Depends on| n156
  n192 -->|Depends on| n212
  n192 -->|Depends on| n215
  n192 -->|Depends on| n35
  n192 -->|Depends on| n163
  n192 -->|Depends on| n271
  n192 -->|Depends on| n217
  n192 -->|Depends on| n167
  n193 -->|Serves| n415
  n193 -->|Depends on| n163
  n193 -->|Depends on| n420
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
  n193 -->|Depends on| n799
  n193 -->|Depends on| n798
  n193 -->|Depends on| n801
  n193 -->|Depends on| n52
  n193 -->|Depends on| n53
  n193 -->|Depends on| n20
  n194 -->|Serves| n415
  n195 -->|Serves| n415
  n195 -->|Depends on| n167
  n195 -->|Depends on| n216
  n195 -->|Depends on| n19
  n195 -->|Depends on| n268
  n197 -->|Serves| n415
  n197 -->|Depends on| n163
  n197 -->|Depends on| n226
  n197 -->|Depends on| n213
  n197 -->|Depends on| n22
  n197 -->|Depends on| n34
  n197 -->|Depends on| n25
  n197 -->|Depends on| n198
  n199 -->|Serves| n415
  n200 -->|Serves| n415
  n200 -->|Depends on| n167
  n200 -->|Depends on| n216
  n200 -->|Depends on| n268
  n201 -->|Serves| n415
  n202 -->|Serves| n415
  n202 -->|Depends on| n35
  n202 -->|Depends on| n261
  n202 -->|Depends on| n212
  n202 -->|Depends on| n215
  n202 -->|Depends on| n188
  n202 -->|Depends on| n201
  n202 -->|Depends on| n424
  n202 -->|Depends on| n163
  n202 -->|Depends on| n296
  n202 -->|Depends on| n190
  n202 -->|Depends on| n199
  n203 -->|Serves| n415
  n203 -->|Depends on| n420
  n203 -->|Depends on| n261
  n205 -->|Serves| n415
  n205 -->|Depends on| n26
  n205 -->|Depends on| n231
  n205 -->|Depends on| n164
  n205 -->|Depends on| n163
  n205 -->|Depends on| n417
  n205 -->|Depends on| n414
  n205 -->|Depends on| n201
  n205 -->|Depends on| n418
  n205 -->|Depends on| n419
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
  n207 -->|Serves| n422
  n207 -->|Depends on| n163
  n207 -->|Depends on| n215
  n207 -->|Depends on| n22
  n207 -->|Depends on| n34
  n207 -->|Depends on| n35
  n207 -->|Depends on| n268
  n208 -->|Serves| n422
  n208 -->|Depends on| n212
  n208 -->|Depends on| n35
  n208 -->|Depends on| n268
  n209 -->|Serves| n415
  n209 -->|Depends on| n213
  n209 -->|Depends on| n22
  n209 -->|Depends on| n34
  n209 -->|Depends on| n163
  n209 -->|Depends on| n39
  n211 -->|Serves| n415
  n211 -->|Depends on| n163
  n211 -->|Depends on| n413
  n211 -->|Depends on| n210
  n211 -->|Depends on| n19
  n211 -->|Depends on| n208
  n211 -->|Depends on| n221
  n211 -->|Depends on| n266
  n212 -->|Serves| n415
  n212 -->|Depends on| n797
  n213 -->|Serves| n415
  n213 -->|Depends on| n163
  n213 -->|Depends on| n22
  n213 -->|Depends on| n34
  n213 -->|Depends on| n227
  n213 -->|Depends on| n35
  n213 -->|Depends on| n162
  n214 -->|Serves| n415
  n214 -->|Implements| n27
  n214 -->|Depends on| n22
  n214 -->|Depends on| n34
  n214 -->|Depends on| n25
  n214 -->|Depends on| n204
  n214 -->|Depends on| n42
  n215 -->|Serves| n415
  n215 -->|Depends on| n254
  n216 -->|Serves| n415
  n216 -->|Depends on| n36
  n217 -->|Serves| n415
  n217 -->|Depends on| n260
  n218 -->|Serves| n415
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
  n219 -->|Serves| n422
  n219 -->|Applied by| n202
  n219 -->|Applied by| n221
  n221 -->|Serves| n415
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
  n222 -->|Serves| n415
  n222 -->|Depends on| n22
  n222 -->|Depends on| n34
  n222 -->|Depends on| n163
  n222 -->|Depends on| n213
  n222 -->|Depends on| n196
  n223 -->|Serves| n415
  n223 -->|Depends on| n166
  n223 -->|Depends on| n163
  n223 -->|Depends on| n34
  n223 -->|Depends on| n35
  n223 -->|Depends on| n231
  n223 -->|Depends on| n261
  n223 -->|Depends on| n199
  n224 -->|Refines| n415
  n225 -->|Accepts| n224
  n229 -->|Serves| n415
  n229 -->|Depends on| n230
  n231 -->|Serves| n415
  n231 -->|Depends on| n808
  n231 -->|Depends on| n800
  n231 -->|Depends on| n822
  n231 -->|Depends on| n815
  n231 -->|Depends on| n818
  n231 -->|Depends on| n820
  n231 -->|Depends on| n816
  n231 -->|Depends on| n30
  n231 -->|Depends on| n22
  n231 -->|Depends on| n34
  n231 -->|Depends on| n263
  n232 -->|Serves| n415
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
  n254 -->|Refines| n425
  n255 -->|Accepts| n254
  n257 -->|Refines| n425
  n258 -->|Accepts| n257
  n259 -->|Written in| n266
  n259 -->|Depends on| n266
  n260 -->|Written in| n266
  n260 -->|Depends on| n266
  n261 -->|Written in| n266
  n261 -->|Depends on| n266
  n262 -->|Serves| n422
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
  n274 -->|Serves| n422
  n276 -->|Serves| n422
  n278 -->|Serves| n422
  n279 -->|Serves| n422
  n282 -->|Serves| n422
  n283 -->|Serves| n422
  n285 -->|Serves| n422
  n286 -->|Serves| n422
  n287 -->|Serves| n422
  n289 -->|Serves| n422
  n290 -->|Serves| n422
  n291 -->|Serves| n422
  n296 -->|Serves| n422
  n300 -->|In| n29
  n300 -->|In| n47
  n300 -->|Serves| n416
  n302 -->|Serves| n415
  n302 -->|Applied by| n300
  n303 -->|Depends on| n163
  n304 -->|Chooses| n320
  n304 -->|In| n29
  n304 -->|In| n47
  n304 -->|Serves| n416
  n305 -->|Implements| n49
  n305 -->|Uses| n295
  n305 -->|Uses| n284
  n305 -->|Depends on| n212
  n305 -->|Depends on| n34
  n306 -->|Implements| n49
  n306 -->|Depends on| n50
  n306 -->|Depends on| n212
  n307 -->|Chooses| n350
  n307 -->|In| n29
  n307 -->|In| n47
  n307 -->|Serves| n416
  n308 -->|Implements| n22
  n309 -->|Implements| n23
  n310 -->|Implements| n24
  n311 -->|Chooses| n322
  n311 -->|Chooses| n323
  n311 -->|In| n29
  n313 -->|Chooses| n362
  n313 -->|In| n29
  n313 -->|In| n47
  n313 -->|Serves| n416
  n314 -->|Implements| n18
  n314 -->|Uses| n277
  n315 -->|Chooses| n314
  n315 -->|In| n29
  n315 -->|In| n47
  n315 -->|Serves| n416
  n316 -->|Implements| n36
  n316 -->|Implements| n38
  n316 -->|Implements| n37
  n316 -->|Depends on| n317
  n316 -->|Depends on| n34
  n316 -->|Depends on| n167
  n316 -->|Depends on| n269
  n318 -->|Chooses| n327
  n318 -->|Chooses| n338
  n318 -->|In| n47
  n318 -->|Serves| n416
  n319 -->|Chooses| n329
  n319 -->|Chooses| n357
  n319 -->|Chooses| n339
  n319 -->|Chooses| n316
  n319 -->|In| n47
  n319 -->|Serves| n416
  n320 -->|Implements| n16
  n320 -->|Depends on| n22
  n320 -->|Depends on| n24
  n322 -->|Depends on| n23
  n322 -->|Depends on| n24
  n322 -->|Depends on| n22
  n322 -->|Depends on| n34
  n323 -->|Depends on| n23
  n323 -->|Depends on| n24
  n323 -->|Depends on| n22
  n323 -->|Depends on| n34
  n323 -->|Depends on| n324
  n323 -->|Depends on| n163
  n325 -->|Chooses| n368
  n325 -->|In| n29
  n325 -->|In| n47
  n326 -->|Serves| n416
  n326 -->|Applied by| n368
  n326 -->|Applied by| n325
  n327 -->|Implements| n22
  n327 -->|Implements| n24
  n327 -->|Implements| n23
  n327 -->|Implements| n51
  n327 -->|Depends on| n34
  n327 -->|Depends on| n328
  n327 -->|Depends on| n269
  n329 -->|Implements| n45
  n329 -->|Implements| n46
  n329 -->|Depends on| n321
  n329 -->|Depends on| n269
  n330 -->|Implements| n21
  n330 -->|Depends on| n45
  n330 -->|Depends on| n167
  n330 -->|Depends on| n161
  n330 -->|Depends on| n269
  n331 -->|Implements| n25
  n332 -->|Chooses| n308
  n332 -->|Chooses| n310
  n332 -->|Chooses| n309
  n332 -->|Chooses| n335
  n332 -->|Chooses| n336
  n332 -->|Chooses| n337
  n332 -->|Chooses| n358
  n332 -->|Chooses| n342
  n332 -->|Chooses| n340
  n332 -->|In| n29
  n332 -->|Serves| n416
  n333 -->|Implements| n34
  n334 -->|Chooses| n333
  n334 -->|Chooses| n331
  n334 -->|Chooses| n330
  n334 -->|Chooses| n351
  n334 -->|In| n29
  n334 -->|In| n47
  n334 -->|Serves| n416
  n335 -->|Implements| n36
  n335 -->|Depends on| n367
  n335 -->|Depends on| n168
  n336 -->|Implements| n38
  n336 -->|Depends on| n367
  n337 -->|Implements| n45
  n337 -->|Depends on| n269
  n338 -->|Implements| n32
  n338 -->|Depends on| n24
  n338 -->|Depends on| n34
  n338 -->|Depends on| n163
  n338 -->|Depends on| n287
  n339 -->|Implements| n33
  n340 -->|Implements| n32
  n340 -->|Depends on| n285
  n341 -->|In| n29
  n342 -->|Implements| n33
  n343 -->|Serves| n416
  n343 -->|Applied by| n311
  n343 -->|Applied by| n344
  n343 -->|Applied by| n345
  n344 -->|Chooses| n322
  n344 -->|Chooses| n323
  n344 -->|In| n47
  n346 -->|Chooses| n345
  n346 -->|In| n29
  n346 -->|In| n47
  n346 -->|Serves| n416
  n347 -->|Serves| n416
  n347 -->|Applied by| n311
  n347 -->|Applied by| n341
  n347 -->|Applied by| n361
  n348 -->|Chooses| n349
  n348 -->|In| n29
  n348 -->|In| n47
  n348 -->|Serves| n416
  n349 -->|Implements| n40
  n349 -->|Depends on| n163
  n349 -->|Depends on| n312
  n349 -->|Depends on| n303
  n349 -->|Depends on| n204
  n350 -->|Implements| n50
  n350 -->|Uses| n294
  n350 -->|Uses| n284
  n351 -->|Implements| n26
  n352 -->|Chooses| n214
  n352 -->|In| n29
  n352 -->|In| n47
  n352 -->|Serves| n416
  n353 -->|Implements| n42
  n354 -->|Chooses| n353
  n354 -->|In| n47
  n354 -->|Serves| n416
  n355 -->|Chooses| n356
  n355 -->|In| n29
  n355 -->|Serves| n416
  n356 -->|Implements| n42
  n356 -->|Depends on| n163
  n356 -->|Depends on| n312
  n356 -->|Depends on| n197
  n356 -->|Depends on| n204
  n357 -->|Implements| n19
  n357 -->|Depends on| n359
  n357 -->|Depends on| n360
  n358 -->|Implements| n19
  n358 -->|Depends on| n168
  n361 -->|In| n29
  n362 -->|Implements| n35
  n362 -->|Depends on| n312
  n363 -->|Chooses| n369
  n363 -->|In| n29
  n363 -->|In| n47
  n363 -->|Serves| n416
  n364 -->|Implements| n30
  n364 -->|Uses| n292
  n364 -->|Depends on| n35
  n364 -->|Depends on| n162
  n365 -->|Chooses| n364
  n365 -->|In| n29
  n365 -->|In| n47
  n365 -->|Serves| n416
  n366 -->|Chooses| n305
  n366 -->|In| n29
  n366 -->|In| n47
  n366 -->|Serves| n416
  n368 -->|Implements| n20
  n368 -->|Depends on| n794
  n368 -->|Depends on| n795
  n369 -->|Implements| n44
  n369 -->|Uses| n297
  n369 -->|Uses| n293
  n369 -->|Uses| n281
  n369 -->|Uses| n275
  n369 -->|Uses| n273
  n369 -->|Uses| n298
  n369 -->|Depends on| n269
  n370 -->|Serves| n415
  n370 -->|Applied by| n193
  n370 -->|Applied by| n134
  n371 -->|Serves| n422
  n371 -->|Applied by| n304
  n372 -->|Serves| n422
  n372 -->|Applied by| n193
  n372 -->|Applied by| n205
  n373 -->|Serves| n425
  n373 -->|Applied by| n667
  n373 -->|Applied by| n703
  n373 -->|Applied by| n668
  n374 -->|Serves| n422
  n374 -->|Applied by| n199
  n374 -->|Applied by| n202
  n375 -->|Serves| n415
  n375 -->|Applied by| n126
  n375 -->|Applied by| n172
  n376 -->|Serves| n415
  n376 -->|Applied by| n48
  n376 -->|Applied by| n41
  n376 -->|Applied by| n31
  n376 -->|Applied by| n28
  n377 -->|Serves| n425
  n377 -->|Applied by| n668
  n377 -->|Applied by| n807
  n378 -->|Serves| n423
  n379 -->|Serves| n422
  n379 -->|Applied by| n193
  n379 -->|Applied by| n808
  n380 -->|Serves| n415
  n380 -->|Applied by| n785
  n380 -->|Applied by| n789
  n380 -->|Applied by| n779
  n380 -->|Applied by| n780
  n380 -->|Applied by| n783
  n380 -->|Applied by| n784
  n381 -->|Serves| n415
  n381 -->|Applied by| n119
  n381 -->|Applied by| n224
  n381 -->|Applied by| n635
  n381 -->|Applied by| n632
  n382 -->|Serves| n415
  n382 -->|Applied by| n218
  n382 -->|Applied by| n50
  n382 -->|Applied by| n157
  n383 -->|Serves| n415
  n383 -->|Applied by| n193
  n383 -->|Applied by| n192
  n384 -->|Serves| n422
  n384 -->|Applied by| n207
  n384 -->|Applied by| n143
  n385 -->|Serves| n422
  n385 -->|Applied by| n193
  n385 -->|Applied by| n192
  n385 -->|Applied by| n211
  n385 -->|Applied by| n218
  n385 -->|Applied by| n205
  n386 -->|Serves| n425
  n386 -->|Applied by| n213
  n386 -->|Applied by| n193
  n386 -->|Applied by| n192
  n386 -->|Applied by| n215
  n386 -->|Applied by| n254
  n386 -->|Applied by| n119
  n387 -->|Serves| n425
  n387 -->|Applied by| n213
  n387 -->|Applied by| n205
  n387 -->|Applied by| n154
  n387 -->|Applied by| n147
  n387 -->|Applied by| n257
  n387 -->|Applied by| n256
  n388 -->|Serves| n415
  n388 -->|Applied by| n178
  n388 -->|Applied by| n778
  n389 -->|Serves| n422
  n389 -->|Applied by| n193
  n390 -->|Serves| n422
  n390 -->|Applied by| n800
  n390 -->|Applied by| n231
  n390 -->|Applied by| n193
  n390 -->|Applied by| n28
  n390 -->|Applied by| n31
  n391 -->|Serves| n415
  n391 -->|Applied by| n205
  n391 -->|Applied by| n193
  n391 -->|Applied by| n213
  n392 -->|Serves| n422
  n392 -->|Applied by| n193
  n392 -->|Applied by| n808
  n393 -->|Serves| n422
  n393 -->|Applied by| n208
  n393 -->|Applied by| n191
  n394 -->|Serves| n415
  n394 -->|Applied by| n192
  n394 -->|Applied by| n202
  n394 -->|Applied by| n221
  n394 -->|Applied by| n41
  n395 -->|Serves| n425
  n395 -->|Applied by| n213
  n395 -->|Applied by| n154
  n395 -->|Applied by| n345
  n395 -->|Applied by| n346
  n395 -->|Applied by| n119
  n395 -->|Applied by| n205
  n395 -->|Applied by| n134
  n396 -->|Serves| n415
  n396 -->|Applied by| n318
  n396 -->|Applied by| n755
  n396 -->|Applied by| n720
  n396 -->|Applied by| n649
  n397 -->|Serves| n415
  n397 -->|Applied by| n35
  n397 -->|Applied by| n164
  n397 -->|Applied by| n158
  n397 -->|Applied by| n205
  n398 -->|Serves| n422
  n398 -->|Applied by| n193
  n398 -->|Applied by| n207
  n398 -->|Applied by| n143
  n399 -->|Serves| n415
  n399 -->|Applied by| n348
  n400 -->|Serves| n422
  n400 -->|Applied by| n193
  n401 -->|Serves| n415
  n401 -->|Applied by| n202
  n401 -->|Applied by| n193
  n402 -->|Serves| n415
  n402 -->|Applied by| n352
  n402 -->|Applied by| n355
  n402 -->|Applied by| n354
  n403 -->|Serves| n415
  n403 -->|Applied by| n223
  n403 -->|Applied by| n202
  n403 -->|Applied by| n193
  n404 -->|Serves| n425
  n404 -->|Applied by| n756
  n404 -->|Applied by| n752
  n404 -->|Applied by| n663
  n404 -->|Applied by| n662
  n405 -->|Serves| n415
  n405 -->|Applied by| n150
  n405 -->|Applied by| n144
  n405 -->|Applied by| n788
  n405 -->|Applied by| n793
  n405 -->|Applied by| n791
  n405 -->|Applied by| n699
  n405 -->|Applied by| n665
  n406 -->|Serves| n416
  n406 -->|Applied by| n334
  n406 -->|Applied by| n332
  n406 -->|Applied by| n319
  n406 -->|Applied by| n315
  n406 -->|Applied by| n363
  n406 -->|Applied by| n365
  n406 -->|Applied by| n307
  n406 -->|Applied by| n313
  n406 -->|Applied by| n609
  n406 -->|Applied by| n610
  n406 -->|Applied by| n616
  n406 -->|Applied by| n615
  n406 -->|Applied by| n613
  n406 -->|Applied by| n612
  n407 -->|Serves| n415
  n407 -->|Applied by| n119
  n407 -->|Applied by| n224
  n407 -->|Applied by| n625
  n407 -->|Applied by| n635
  n407 -->|Applied by| n642
  n408 -->|Serves| n416
  n408 -->|Applied by| n49
  n408 -->|Applied by| n306
  n408 -->|Applied by| n305
  n408 -->|Applied by| n366
  n408 -->|Applied by| n295
  n409 -->|Serves| n415
  n409 -->|Applied by| n193
  n409 -->|Applied by| n223
  n410 -->|Serves| n415
  n410 -->|Applied by| n205
  n410 -->|Applied by| n642
  n411 -->|Serves| n415
  n411 -->|Applied by| n205
  n411 -->|Applied by| n221
  n411 -->|Applied by| n213
  n412 -->|Serves| n422
  n412 -->|Applied by| n808
  n412 -->|Applied by| n800
  n412 -->|Applied by| n261
  n412 -->|Applied by| n263
  n412 -->|Applied by| n267
  n412 -->|Applied by| n271
  n412 -->|Applied by| n268
  n412 -->|Applied by| n260
  n412 -->|Applied by| n259
  n412 -->|Applied by| n269
  n412 -->|Applied by| n270
  n420 -->|Refines| n415
  n421 -->|Accepts| n420
  n426 -->|Releases| n48
  n427 -->|Releases| n48
  n427 -->|Assembled by| n597
  n428 -->|Releases| n48
  n428 -->|Assembled by| n607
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
  n436 -->|Assembled by| n435
  n437 -->|Releases| n48
  n437 -->|Assembled by| n436
  n438 -->|Releases| n48
  n438 -->|Assembled by| n427
  n439 -->|Releases| n48
  n439 -->|Assembled by| n437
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
  n447 -->|Assembled by| n446
  n448 -->|Releases| n48
  n448 -->|Assembled by| n447
  n449 -->|Releases| n48
  n449 -->|Assembled by| n438
  n450 -->|Releases| n48
  n450 -->|Assembled by| n448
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
  n458 -->|Assembled by| n457
  n459 -->|Releases| n48
  n459 -->|Assembled by| n458
  n460 -->|Releases| n48
  n460 -->|Assembled by| n449
  n461 -->|Releases| n48
  n461 -->|Assembled by| n459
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
  n469 -->|Assembled by| n468
  n470 -->|Releases| n48
  n470 -->|Assembled by| n469
  n471 -->|Releases| n48
  n471 -->|Assembled by| n460
  n472 -->|Releases| n48
  n472 -->|Assembled by| n470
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
  n480 -->|Assembled by| n479
  n481 -->|Releases| n48
  n481 -->|Assembled by| n480
  n482 -->|Releases| n48
  n482 -->|Assembled by| n471
  n483 -->|Releases| n48
  n483 -->|Assembled by| n481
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
  n491 -->|Assembled by| n490
  n492 -->|Releases| n48
  n492 -->|Assembled by| n491
  n493 -->|Releases| n48
  n493 -->|Assembled by| n482
  n494 -->|Releases| n48
  n494 -->|Assembled by| n492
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
  n502 -->|Assembled by| n501
  n503 -->|Releases| n48
  n503 -->|Assembled by| n502
  n504 -->|Releases| n48
  n504 -->|Assembled by| n493
  n505 -->|Releases| n48
  n505 -->|Assembled by| n503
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
  n513 -->|Assembled by| n512
  n514 -->|Releases| n48
  n514 -->|Assembled by| n513
  n515 -->|Releases| n48
  n515 -->|Assembled by| n504
  n516 -->|Releases| n48
  n516 -->|Assembled by| n514
  n517 -->|Releases| n48
  n517 -->|Assembled by| n516
  n518 -->|Releases| n48
  n518 -->|Assembled by| n517
  n519 -->|Releases| n48
  n519 -->|Assembled by| n515
  n520 -->|Releases| n48
  n520 -->|Assembled by| n426
  n521 -->|Releases| n48
  n521 -->|Assembled by| n519
  n522 -->|Releases| n48
  n522 -->|Assembled by| n521
  n523 -->|Releases| n48
  n523 -->|Assembled by| n522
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
  n530 -->|Assembled by| n529
  n531 -->|Releases| n48
  n531 -->|Assembled by| n520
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
  n608 -->|In| n47
  n608 -->|Serves| n416
  n609 -->|In| n29
  n609 -->|In| n47
  n609 -->|Serves| n416
  n610 -->|In| n29
  n610 -->|In| n47
  n610 -->|Serves| n416
  n611 -->|Serves| n415
  n611 -->|Applied by| n41
  n612 -->|In| n29
  n612 -->|In| n47
  n612 -->|Serves| n416
  n613 -->|In| n29
  n613 -->|In| n47
  n613 -->|Serves| n416
  n614 -->|Serves| n416
  n614 -->|Applied by| n609
  n614 -->|Applied by| n610
  n614 -->|Applied by| n616
  n614 -->|Applied by| n615
  n614 -->|Applied by| n613
  n614 -->|Applied by| n612
  n614 -->|Applied by| n608
  n615 -->|In| n29
  n615 -->|In| n47
  n615 -->|Serves| n416
  n616 -->|In| n29
  n616 -->|In| n47
  n616 -->|Serves| n416
  n617 -->|Verifies| n634
  n617 -->|Verifies| n651
  n617 -->|In| n47
  n617 -->|Depends on| n648
  n617 -->|Depends on| n633
  n617 -->|Depends on| n270
  n618 -->|Verifies| n191
  n618 -->|Verifies| n822
  n618 -->|In| n47
  n618 -->|Depends on| n193
  n618 -->|Depends on| n36
  n618 -->|Depends on| n191
  n618 -->|Depends on| n19
  n618 -->|Depends on| n619
  n618 -->|Depends on| n270
  n620 -->|Verifies| n193
  n620 -->|Verifies| n223
  n620 -->|Verifies| n191
  n620 -->|Verifies| n822
  n620 -->|In| n47
  n620 -->|Depends on| n193
  n620 -->|Depends on| n36
  n620 -->|Depends on| n191
  n620 -->|Depends on| n158
  n620 -->|Depends on| n621
  n620 -->|Depends on| n270
  n622 -->|Verifies| n52
  n622 -->|Verifies| n193
  n622 -->|Verifies| n218
  n622 -->|In| n47
  n622 -->|Depends on| n52
  n622 -->|Depends on| n623
  n622 -->|Depends on| n193
  n622 -->|Depends on| n36
  n622 -->|Depends on| n19
  n622 -->|Depends on| n270
  n624 -->|Verifies| n193
  n624 -->|In| n47
  n624 -->|Depends on| n193
  n624 -->|Depends on| n36
  n624 -->|Depends on| n34
  n624 -->|Depends on| n641
  n624 -->|Depends on| n270
  n625 -->|Verifies| n193
  n625 -->|Verifies| n213
  n625 -->|Verifies| n218
  n625 -->|Verifies| n223
  n625 -->|Verifies| n202
  n625 -->|Verifies| n350
  n625 -->|Verifies| n364
  n625 -->|Verifies| n362
  n625 -->|Verifies| n327
  n625 -->|Verifies| n333
  n625 -->|Verifies| n316
  n625 -->|Verifies| n351
  n625 -->|Verifies| n349
  n625 -->|Verifies| n303
  n625 -->|In| n47
  n625 -->|Depends on| n193
  n625 -->|Depends on| n36
  n625 -->|Depends on| n19
  n625 -->|Depends on| n630
  n625 -->|Depends on| n270
  n626 -->|Verifies| n368
  n626 -->|Verifies| n58
  n626 -->|In| n47
  n626 -->|Depends on| n20
  n626 -->|Depends on| n58
  n626 -->|Depends on| n60
  n626 -->|Depends on| n270
  n627 -->|Verifies| n190
  n627 -->|Verifies| n296
  n627 -->|In| n47
  n627 -->|Depends on| n190
  n627 -->|Depends on| n296
  n627 -->|Depends on| n628
  n627 -->|Depends on| n270
  n629 -->|Verifies| n194
  n629 -->|Verifies| n201
  n629 -->|Verifies| n199
  n629 -->|Verifies| n215
  n629 -->|Verifies| n212
  n629 -->|In| n47
  n629 -->|Depends on| n194
  n629 -->|Depends on| n201
  n629 -->|Depends on| n199
  n629 -->|Depends on| n215
  n629 -->|Depends on| n212
  n629 -->|Depends on| n647
  n629 -->|Depends on| n270
  n631 -->|Amends| n630
  n634 -->|Implements| n648
  n634 -->|Depends on| n633
  n635 -->|Verifies| n139
  n635 -->|Verifies| n192
  n635 -->|Verifies| n221
  n635 -->|Verifies| n208
  n635 -->|Verifies| n207
  n635 -->|Verifies| n357
  n635 -->|In| n47
  n635 -->|Depends on| n139
  n635 -->|Depends on| n632
  n635 -->|Depends on| n163
  n635 -->|Depends on| n22
  n635 -->|Depends on| n34
  n635 -->|Depends on| n36
  n635 -->|Depends on| n167
  n635 -->|Depends on| n270
  n637 -->|Amends| n636
  n638 -->|Verifies| n191
  n638 -->|Verifies| n822
  n638 -->|In| n47
  n638 -->|Depends on| n193
  n638 -->|Depends on| n36
  n638 -->|Depends on| n191
  n638 -->|Depends on| n19
  n638 -->|Depends on| n636
  n638 -->|Depends on| n158
  n638 -->|Depends on| n270
  n640 -->|Verifies| n203
  n640 -->|In| n47
  n640 -->|Depends on| n203
  n640 -->|Depends on| n639
  n640 -->|Depends on| n270
  n642 -->|Verifies| n205
  n642 -->|In| n47
  n642 -->|Depends on| n205
  n642 -->|Depends on| n193
  n642 -->|Depends on| n36
  n642 -->|Depends on| n19
  n642 -->|Depends on| n270
  n645 -->|Verifies| n193
  n645 -->|In| n47
  n645 -->|Depends on| n193
  n645 -->|Depends on| n36
  n645 -->|Depends on| n34
  n645 -->|Depends on| n641
  n645 -->|Depends on| n643
  n645 -->|Depends on| n270
  n646 -->|Verifies| n193
  n646 -->|Verifies| n364
  n646 -->|In| n47
  n646 -->|Depends on| n193
  n646 -->|Depends on| n30
  n646 -->|Depends on| n36
  n646 -->|Depends on| n34
  n646 -->|Depends on| n644
  n646 -->|Depends on| n270
  n649 -->|Chooses| n651
  n649 -->|Chooses| n634
  n649 -->|In| n47
  n650 -->|Verifies| n193
  n650 -->|In| n47
  n650 -->|Depends on| n193
  n650 -->|Depends on| n36
  n650 -->|Depends on| n34
  n650 -->|Depends on| n24
  n650 -->|Depends on| n163
  n650 -->|Depends on| n793
  n650 -->|Depends on| n641
  n650 -->|Depends on| n261
  n650 -->|Depends on| n270
  n651 -->|Implements| n648
  n651 -->|Depends on| n633
  n653 -->|Verifies| n306
  n653 -->|Verifies| n305
  n653 -->|In| n47
  n653 -->|Depends on| n49
  n653 -->|Depends on| n306
  n653 -->|Depends on| n220
  n653 -->|Depends on| n652
  n653 -->|Depends on| n36
  n653 -->|Depends on| n34
  n653 -->|Depends on| n270
  n655 -->|Serves| n415
  n655 -->|Part of| n776
  n655 -->|Depends on| n36
  n655 -->|Depends on| n163
  n655 -->|Depends on| n167
  n655 -->|Depends on| n684
  n655 -->|Depends on| n671
  n655 -->|Depends on| n821
  n655 -->|Depends on| n757
  n656 -->|Verifies| n655
  n656 -->|In| n47
  n656 -->|Depends on| n655
  n656 -->|Depends on| n37
  n656 -->|Depends on| n167
  n656 -->|Depends on| n684
  n656 -->|Depends on| n657
  n656 -->|Depends on| n821
  n656 -->|Depends on| n270
  n658 -->|Serves| n415
  n658 -->|Applied by| n721
  n658 -->|Applied by| n777
  n659 -->|Serves| n415
  n659 -->|Part of| n776
  n659 -->|Depends on| n773
  n659 -->|Depends on| n689
  n659 -->|Depends on| n757
  n659 -->|Depends on| n167
  n660 -->|Serves| n415
  n661 -->|Serves| n415
  n662 -->|In| n43
  n663 -->|In| n29
  n664 -->|Serves| n415
  n665 -->|Checks| n671
  n665 -->|Run by| n152
  n665 -->|Signed by| n696
  n666 -->|Checks| n671
  n666 -->|Run by| n127
  n666 -->|Signed by| n696
  n666 -->|Verifies| n308
  n666 -->|Verifies| n310
  n666 -->|Verifies| n309
  n666 -->|Verifies| n335
  n666 -->|Verifies| n336
  n666 -->|Verifies| n337
  n666 -->|Verifies| n358
  n666 -->|Verifies| n342
  n666 -->|Verifies| n340
  n666 -->|Verifies| n356
  n667 -->|Chooses| n719
  n667 -->|Chooses| n718
  n667 -->|In| n29
  n667 -->|In| n43
  n667 -->|Serves| n415
  n668 -->|In| n29
  n668 -->|Serves| n415
  n669 -->|Signed by| n696
  n670 -->|Serves| n415
  n671 -->|Produced by| n48
  n672 -->|Serves| n415
  n673 -->|Serves| n415
  n674 -->|Its obligations| n673
  n674 -->|Its obligations| n687
  n674 -->|Its obligations| n660
  n674 -->|Its obligations| n664
  n674 -->|Its obligations| n661
  n674 -->|Its obligations| n672
  n674 -->|Its obligations| n670
  n675 -->|Depends on| n229
  n675 -->|Depends on| n22
  n675 -->|Depends on| n23
  n675 -->|Depends on| n34
  n675 -->|Depends on| n163
  n675 -->|Depends on| n162
  n675 -->|Depends on| n165
  n676 -->|Chooses| n675
  n676 -->|In| n29
  n676 -->|Serves| n415
  n677 -->|Serves| n415
  n677 -->|Part of| n776
  n677 -->|Depends on| n773
  n677 -->|Depends on| n724
  n677 -->|Depends on| n757
  n677 -->|Depends on| n167
  n678 -->|Verifies| n739
  n678 -->|Verifies| n677
  n678 -->|Verifies| n724
  n678 -->|In| n47
  n678 -->|Depends on| n739
  n678 -->|Depends on| n677
  n678 -->|Depends on| n724
  n678 -->|Depends on| n773
  n678 -->|Depends on| n728
  n678 -->|Depends on| n757
  n678 -->|Depends on| n167
  n678 -->|Depends on| n270
  n681 -->|Checks| n679
  n681 -->|Run by| n707
  n681 -->|Signed by| n696
  n683 -->|Serves| n415
  n685 -->|Ships| n771
  n685 -->|Requires| n688
  n685 -->|Requires| n730
  n685 -->|Requires| n686
  n685 -->|Programs assembled for| n29
  n685 -->|Follows the policy| n698
  n686 -->|Signed by| n696
  n687 -->|Serves| n415
  n688 -->|Signed by| n696
  n688 -->|Verifies| n712
  n690 -->|Amends| n689
  n691 -->|Amends| n689
  n692 -->|Amends| n689
  n692 -->|Replaces| n691
  n693 -->|Amends| n689
  n693 -->|Replaces| n692
  n694 -->|Amends| n689
  n694 -->|Replaces| n693
  n695 -->|Amends| n689
  n695 -->|Replaces| n694
  n697 -->|Serves| n415
  n697 -->|Applied by| n722
  n698 -->|Its obligations| n673
  n698 -->|Its obligations| n661
  n698 -->|Its obligations| n770
  n699 -->|Ships| n671
  n699 -->|Ships| n679
  n699 -->|Requires| n669
  n699 -->|Requires| n727
  n699 -->|Deployed by| n119
  n699 -->|Programs assembled for| n29
  n699 -->|Follows the policy| n674
  n700 -->|Programs assembled for| n29
  n700 -->|Follows the policy| n758
  n700 -->|Shipped by the role| n654
  n702 -->|Runs elsewhere| n705
  n702 -->|Its writer's settings| n701
  n703 -->|Chooses| n713
  n703 -->|In| n29
  n703 -->|Serves| n415
  n704 -->|Serves| n415
  n704 -->|Applied by| n721
  n704 -->|Applied by| n762
  n704 -->|Applied by| n767
  n704 -->|Applied by| n769
  n705 -->|Ships| n771
  n705 -->|Programs assembled for| n29
  n706 -->|Verifies| n707
  n706 -->|Verifies| n683
  n706 -->|In| n47
  n706 -->|Depends on| n707
  n706 -->|Depends on| n679
  n706 -->|Depends on| n683
  n706 -->|Depends on| n757
  n706 -->|Depends on| n682
  n706 -->|Depends on| n270
  n707 -->|Serves| n415
  n707 -->|Part of| n776
  n707 -->|Depends on| n679
  n707 -->|Depends on| n266
  n707 -->|Depends on| n683
  n707 -->|Depends on| n680
  n707 -->|Depends on| n757
  n708 -->|Verifies| n719
  n708 -->|Verifies| n718
  n708 -->|Verifies| n721
  n708 -->|In| n47
  n708 -->|Depends on| n760
  n708 -->|Depends on| n777
  n708 -->|Depends on| n773
  n708 -->|Depends on| n689
  n708 -->|Depends on| n741
  n708 -->|Depends on| n163
  n708 -->|Depends on| n167
  n708 -->|Depends on| n359
  n708 -->|Depends on| n270
  n709 -->|Verifies| n717
  n709 -->|In| n47
  n709 -->|Depends on| n773
  n709 -->|Depends on| n689
  n709 -->|Depends on| n163
  n709 -->|Depends on| n270
  n710 -->|In| n29
  n710 -->|In| n47
  n710 -->|Serves| n415
  n712 -->|Depends on| n711
  n713 -->|Serves| n415
  n713 -->|Depends on| n167
  n715 -->|Serves| n415
  n715 -->|Applied by| n710
  n715 -->|Applied by| n716
  n716 -->|Chooses| n717
  n716 -->|In| n29
  n716 -->|Serves| n415
  n717 -->|Serves| n415
  n717 -->|Depends on| n773
  n717 -->|Depends on| n689
  n717 -->|Depends on| n163
  n718 -->|Serves| n415
  n718 -->|Depends on| n163
  n718 -->|Depends on| n165
  n718 -->|Depends on| n167
  n718 -->|Depends on| n168
  n718 -->|Depends on| n359
  n718 -->|Depends on| n741
  n719 -->|Serves| n415
  n719 -->|Depends on| n773
  n719 -->|Depends on| n689
  n719 -->|Depends on| n163
  n719 -->|Depends on| n741
  n720 -->|Chooses| n719
  n720 -->|Chooses| n718
  n720 -->|Chooses| n721
  n720 -->|Chooses| n717
  n720 -->|Chooses| n713
  n720 -->|In| n47
  n721 -->|Serves| n415
  n721 -->|Depends on| n760
  n721 -->|Depends on| n777
  n721 -->|Depends on| n741
  n721 -->|Depends on| n163
  n721 -->|Depends on| n167
  n722 -->|In| n29
  n722 -->|In| n43
  n723 -->|Serves| n415
  n723 -->|Applied by| n726
  n723 -->|Applied by| n725
  n723 -->|Applied by| n724
  n724 -->|Serves| n415
  n724 -->|Depends on| n696
  n724 -->|Depends on| n753
  n725 -->|In| n47
  n726 -->|In| n29
  n727 -->|Run by| n739
  n727 -->|Signed by| n696
  n729 -->|Requires| n727
  n729 -->|Deployed by| n677
  n729 -->|Programs assembled for| n29
  n729 -->|Follows the policy| n758
  n729 -->|Shipped by the role| n654
  n730 -->|Signed by| n696
  n731 -->|Removes| n701
  n732 -->|Removes| n734
  n733 -->|Serves| n415
  n733 -->|Applied by| n676
  n735 -->|Runs elsewhere| n685
  n735 -->|Its writer's settings| n734
  n736 -->|Serves| n422
  n736 -->|Implements| n39
  n736 -->|Depends on| n741
  n736 -->|Depends on| n34
  n737 -->|Chooses| n736
  n737 -->|In| n29
  n737 -->|In| n47
  n737 -->|Serves| n422
  n738 -->|Serves| n422
  n738 -->|Applied by| n737
  n739 -->|Serves| n415
  n739 -->|Part of| n776
  n739 -->|Depends on| n773
  n739 -->|Depends on| n724
  n739 -->|Depends on| n757
  n740 -->|Serves| n415
  n740 -->|Part of| n776
  n740 -->|Depends on| n773
  n740 -->|Depends on| n689
  n740 -->|Depends on| n757
  n742 -->|Amends| n741
  n743 -->|Amends| n741
  n743 -->|Replaces| n742
  n744 -->|Amends| n741
  n744 -->|Replaces| n743
  n745 -->|Amends| n741
  n745 -->|Replaces| n744
  n746 -->|Amends| n741
  n746 -->|Replaces| n745
  n747 -->|Amends| n741
  n747 -->|Replaces| n746
  n748 -->|Amends| n741
  n748 -->|Replaces| n747
  n749 -->|Run by| n740
  n749 -->|Signed by| n696
  n751 -->|Requires| n749
  n751 -->|Deployed by| n659
  n751 -->|Programs assembled for| n29
  n751 -->|Follows the policy| n758
  n751 -->|Shipped by the role| n654
  n752 -->|In| n29
  n752 -->|In| n43
  n754 -->|Ships| n735
  n754 -->|Ships| n769
  n754 -->|Ships| n702
  n755 -->|In| n47
  n756 -->|In| n29
  n756 -->|In| n43
  n757 -->|Written in| n266
  n758 -->|Its obligations| n673
  n758 -->|Its obligations| n661
  n758 -->|Its obligations| n670
  n759 -->|Verifies| n740
  n759 -->|Verifies| n659
  n759 -->|In| n47
  n759 -->|Depends on| n740
  n759 -->|Depends on| n659
  n759 -->|Depends on| n773
  n759 -->|Depends on| n689
  n759 -->|Depends on| n750
  n759 -->|Depends on| n757
  n759 -->|Depends on| n167
  n759 -->|Depends on| n270
  n761 -->|Its obligations| n661
  n762 -->|Chooses| n721
  n762 -->|In| n29
  n762 -->|Serves| n415
  n764 -->|Amends| n763
  n765 -->|Amends| n763
  n765 -->|Replaces| n764
  n766 -->|Amends| n763
  n766 -->|Replaces| n765
  n767 -->|Ships| n760
  n767 -->|Programs assembled for| n29
  n767 -->|Follows the policy| n761
  n769 -->|Runs elsewhere| n767
  n769 -->|Its writer's settings| n763
  n769 -->|Makes available, once shipped| n760
  n770 -->|Serves| n422
  n772 -->|Serves| n415
  n772 -->|Applied by| n675
  n772 -->|Applied by| n676
  n772 -->|Applied by| n701
  n774 -->|Amends| n773
  n775 -->|Verifies| n713
  n775 -->|In| n47
  n775 -->|Depends on| n167
  n775 -->|Depends on| n270
  n776 -->|Deployed in| n29
  n778 -->|Chooses| n712
  n778 -->|In| n29
  n778 -->|In| n43
  n779 -->|In| n29
  n779 -->|In| n47
  n779 -->|Serves| n415
  n780 -->|In| n29
  n780 -->|Serves| n415
  n781 -->|Serves| n415
  n781 -->|Depends on| n163
  n781 -->|Depends on| n782
  n781 -->|Depends on| n22
  n781 -->|Depends on| n34
  n781 -->|Depends on| n260
  n783 -->|In| n47
  n783 -->|Serves| n415
  n784 -->|In| n29
  n784 -->|Serves| n415
  n785 -->|In| n29
  n785 -->|Serves| n415
  n787 -->|Serves| n415
  n787 -->|Depends on| n167
  n788 -->|Serves| n415
  n788 -->|Depends on| n163
  n788 -->|Depends on| n793
  n788 -->|Depends on| n22
  n788 -->|Depends on| n34
  n788 -->|Depends on| n25
  n788 -->|Depends on| n199
  n789 -->|In| n47
  n789 -->|Serves| n415
  n790 -->|Serves| n415
  n790 -->|Depends on| n167
  n790 -->|Depends on| n213
  n790 -->|Depends on| n209
  n790 -->|Depends on| n163
  n790 -->|Depends on| n22
  n790 -->|Depends on| n34
  n791 -->|Refines| n415
  n792 -->|Accepts| n791
  n800 -->|Serves| n415
  n800 -->|Depends on| n164
  n800 -->|Depends on| n263
  n804 -->|Written in| n266
  n805 -->|Serves| n415
  n805 -->|Applied by| n808
  n805 -->|Applied by| n44
  n806 -->|Serves| n415
  n806 -->|Applied by| n808
  n806 -->|Applied by| n800
  n806 -->|Applied by| n44
  n807 -->|In| n29
  n807 -->|In| n47
  n807 -->|Serves| n415
  n808 -->|Serves| n415
  n808 -->|Serves| n422
  n808 -->|Depends on| n44
  n808 -->|Depends on| n801
  n808 -->|Depends on| n804
  n808 -->|Depends on| n802
  n808 -->|Depends on| n803
  n808 -->|Depends on| n796
  n808 -->|Depends on| n22
  n808 -->|Depends on| n26
  n808 -->|Depends on| n40
  n808 -->|Depends on| n163
  n808 -->|Depends on| n34
  n808 -->|Depends on| n25
  n809 -->|Defined by| n812
  n809 -->|Read in| n815
  n809 -->|Depends on| n812
  n810 -->|Defined by| n812
  n810 -->|Read in| n815
  n810 -->|Depends on| n812
  n811 -->|Defined by| n812
  n811 -->|Read in| n815
  n811 -->|Depends on| n812
  n811 -->|Depends on| n815
  n813 -->|Defined by| n812
  n813 -->|Read in| n815
  n813 -->|Depends on| n812
  n813 -->|Depends on| n811
  n814 -->|Defined by| n812
  n814 -->|Read in| n815
  n814 -->|Depends on| n812
  n814 -->|Depends on| n818
  n814 -->|Depends on| n811
  n815 -->|Defined by| n812
  n815 -->|Read by| n808
  n815 -->|Uses| n280
  n816 -->|Serves| n415
  n816 -->|Depends on| n819
  n816 -->|Depends on| n812
  n816 -->|Depends on| n817
  n816 -->|Depends on| n263
  n820 -->|Serves| n415
  n820 -->|Depends on| n812
  n820 -->|Depends on| n818
  n820 -->|Depends on| n163
  n820 -->|Depends on| n810
  n820 -->|Depends on| n811
  n820 -->|Depends on| n813
  n820 -->|Depends on| n809
  n820 -->|Depends on| n814
  n820 -->|Depends on| n34
  n820 -->|Depends on| n35
  n820 -->|Depends on| n263
  n822 -->|Serves| n415
  n822 -->|Depends on| n158
  n822 -->|Depends on| n821
  n822 -->|Depends on| n166
  n822 -->|Depends on| n168
  n822 -->|Depends on| n34
  n822 -->|Depends on| n35
  n822 -->|Depends on| n263
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n226 -.->|Depends on| n48
  n226 -.->|Depends on| n29
  n684 -.->|Depends on| n48
  n684 -.->|Depends on| n776
  n684 -.->|Depends on| n29
  n684 -.->|Depends on| n699
  n748 -.->|Depends on| n754
  n799 -.->|Depends on| n801
  n691 -.-|Overlaps| n692
  n691 -.-|Overlaps| n693
  n691 -.-|Overlaps| n694
  n691 -.-|Overlaps| n695
  n692 -.-|Overlaps| n693
  n692 -.-|Overlaps| n694
  n692 -.-|Overlaps| n695
  n693 -.-|Overlaps| n694
  n693 -.-|Overlaps| n695
  n694 -.-|Overlaps| n695
  n742 -.-|Overlaps| n743
  n742 -.-|Overlaps| n744
  n742 -.-|Overlaps| n745
  n742 -.-|Overlaps| n746
  n742 -.-|Overlaps| n747
  n742 -.-|Overlaps| n748
  n743 -.-|Overlaps| n744
  n743 -.-|Overlaps| n745
  n743 -.-|Overlaps| n746
  n743 -.-|Overlaps| n747
  n743 -.-|Overlaps| n748
  n744 -.-|Overlaps| n745
  n744 -.-|Overlaps| n746
  n744 -.-|Overlaps| n747
  n744 -.-|Overlaps| n748
  n745 -.-|Overlaps| n746
  n745 -.-|Overlaps| n747
  n745 -.-|Overlaps| n748
  n746 -.-|Overlaps| n747
  n746 -.-|Overlaps| n748
  n747 -.-|Overlaps| n748
  n764 -.-|Overlaps| n765
  n764 -.-|Overlaps| n766
  n765 -.-|Overlaps| n766
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n108,n109,n160,n631,n637,n690,n691,n692,n693,n694,n695,n714,n731,n732,n742,n743,n744,n745,n746,n747,n748,n764,n765,n766,n768,n774 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
