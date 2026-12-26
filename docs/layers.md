# Layers

*The graph in force on 26 December 2026, ordered by distance to the goals.*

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
    n308["System files, for reading<br/><small>Implementation</small>"]:::unknown
    n309["Trees on disk<br/><small>Implementation</small>"]:::unknown
    n310["System files, for writing<br/><small>Implementation</small>"]:::unknown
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
    n332["On a machine, Node.js reads, writes and runs<br/><small>Technical choice</small>"]:::unknown
    n333["Node paths<br/><small>Implementation</small>"]:::held
    n334["NodePlatform<br/><small>Technical choice</small>"]:::held
    n335["Node process<br/><small>Implementation</small>"]:::unknown
    n336["Node programs<br/><small>Implementation</small>"]:::unknown
    n337["Node terminal<br/><small>Implementation</small>"]:::unknown
    n338["No installer in test<br/><small>Implementation</small>"]:::held
    n339["No registry in test<br/><small>Function</small>"]:::held
    n340["npm installs<br/><small>Implementation</small>"]:::unknown
    n341["npm on this machine<br/><small>Technical choice</small>"]:::unknown
    n342["npm's reports<br/><small>Implementation</small>"]:::unknown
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
    n355["On a machine, runs are kept on disk<br/><small>Technical choice</small>"]:::unknown
    n356["Runs kept on disk<br/><small>Implementation</small>"]:::unknown
    n357["Stopped clock<br/><small>Function</small>"]:::held
    n358["System clock<br/><small>Implementation</small>"]:::unknown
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
    n389["Code holds no hidden decision<br/><small>Architecture decision</small>"]:::held
    n390["The prelude and the compiler know no kind of node<br/><small>Architecture decision</small>"]:::held
    n391["A literal in a kind or a view is an error<br/><small>Architecture decision</small>"]:::held
    n392["One output for each reader<br/><small>Architecture decision</small>"]:::held
    n393["The traversal API is the only way to read the graph<br/><small>Architecture decision</small>"]:::held
    n394["A package is used by its name<br/><small>Architecture decision</small>"]:::held
    n395["What a command does is played in memory first<br/><small>Architecture decision</small>"]:::held
    n396["The prelude: the runtime of the language<br/><small>Architecture decision</small>"]:::held
    n397["A project chooses the parts it publishes<br/><small>Architecture decision</small>"]:::held
    n398["A reading is kept by the code that reads<br/><small>Architecture decision</small>"]:::held
    n399["A part of a value is removed by a removal<br/><small>Architecture decision</small>"]:::held
    n400["A rule's cases are measured<br/><small>Architecture decision</small>"]:::held
    n401["A run is kept while what it reads is as it was<br/><small>Architecture decision</small>"]:::unknown
    n402["A scenario decides for itself<br/><small>Architecture decision</small>"]:::held
    n403["Trame's SDLC runs with std's tooling<br/><small>Architecture decision</small>"]:::unknown
    n404["A version ships through the graph<br/><small>Architecture decision</small>"]:::unknown
    n405["A technology is chosen in one node<br/><small>Architecture decision</small>"]:::unknown
    n406["Trame builds Trame<br/><small>Architecture decision</small>"]:::held
    n407["Types checked by TypeScript 7<br/><small>Architecture decision</small>"]:::held
    n408["An undecided value blocks; it does not crash<br/><small>Architecture decision</small>"]:::held
    n409["Without evidence, a status is unknown<br/><small>Architecture decision</small>"]:::held
    n410["Kinds and views: the vocabulary, as reviewed files<br/><small>Architecture decision</small>"]:::held
    n411["The words are in catalogs<br/><small>Architecture decision</small>"]:::held
  end
  subgraph product["Trame · Product"]
    n412["Candidate dates<br/><small>Decision</small>"]:::neutral
    n413["Claim sets<br/><small>Decision</small>"]:::neutral
    n414["A specification that runs<br/><small>Goal</small>"]:::neutral
    n415["A technology is changed in one node<br/><small>Goal</small>"]:::neutral
    n416["Nodes drawn per kind<br/><small>Decision</small>"]:::neutral
    n417["Owners drawn at random<br/><small>Decision</small>"]:::neutral
    n418["Values drawn by the laws<br/><small>Decision</small>"]:::neutral
    n419["Sort problems by severity<br/><small>Requirement</small>"]:::held
    n420["Criteria of the sort by severity<br/><small>Acceptance criteria</small>"]:::held
    n421["A single source of truth<br/><small>Goal</small>"]:::neutral
    n422["Every choice is a strategy of its domain<br/><small>Goal</small>"]:::neutral
    n423["Values drawn by the laws of a structure<br/><small>Decision</small>"]:::neutral
    n424["What is generic is written once<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Trame · Releases"]
    n425["Generation 1<br/><small>Release</small>"]:::neutral
    n426["Generation 10<br/><small>Release</small>"]:::neutral
    n427["Generation 100<br/><small>Release</small>"]:::neutral
    n428["Generation 101<br/><small>Release</small>"]:::neutral
    n429["Generation 102<br/><small>Release</small>"]:::neutral
    n430["Generation 103<br/><small>Release</small>"]:::neutral
    n431["Generation 104<br/><small>Release</small>"]:::neutral
    n432["Generation 105<br/><small>Release</small>"]:::neutral
    n433["Generation 106<br/><small>Release</small>"]:::neutral
    n434["Generation 107<br/><small>Release</small>"]:::neutral
    n435["Generation 108<br/><small>Release</small>"]:::neutral
    n436["Generation 109<br/><small>Release</small>"]:::neutral
    n437["Generation 11<br/><small>Release</small>"]:::neutral
    n438["Generation 110<br/><small>Release</small>"]:::neutral
    n439["Generation 111<br/><small>Release</small>"]:::neutral
    n440["Generation 112<br/><small>Release</small>"]:::neutral
    n441["Generation 113<br/><small>Release</small>"]:::neutral
    n442["Generation 114<br/><small>Release</small>"]:::neutral
    n443["Generation 115<br/><small>Release</small>"]:::neutral
    n444["Generation 116<br/><small>Release</small>"]:::neutral
    n445["Generation 117<br/><small>Release</small>"]:::neutral
    n446["Generation 118<br/><small>Release</small>"]:::neutral
    n447["Generation 119<br/><small>Release</small>"]:::neutral
    n448["Generation 12<br/><small>Release</small>"]:::neutral
    n449["Generation 120<br/><small>Release</small>"]:::neutral
    n450["Generation 121<br/><small>Release</small>"]:::neutral
    n451["Generation 122<br/><small>Release</small>"]:::neutral
    n452["Generation 123<br/><small>Release</small>"]:::neutral
    n453["Generation 124<br/><small>Release</small>"]:::neutral
    n454["Generation 125<br/><small>Release</small>"]:::neutral
    n455["Generation 126<br/><small>Release</small>"]:::neutral
    n456["Generation 127<br/><small>Release</small>"]:::neutral
    n457["Generation 128<br/><small>Release</small>"]:::neutral
    n458["Generation 129<br/><small>Release</small>"]:::neutral
    n459["Generation 13<br/><small>Release</small>"]:::neutral
    n460["Generation 130<br/><small>Release</small>"]:::neutral
    n461["Generation 131<br/><small>Release</small>"]:::neutral
    n462["Generation 132<br/><small>Release</small>"]:::neutral
    n463["Generation 133<br/><small>Release</small>"]:::neutral
    n464["Generation 134<br/><small>Release</small>"]:::neutral
    n465["Generation 135<br/><small>Release</small>"]:::neutral
    n466["Generation 136<br/><small>Release</small>"]:::neutral
    n467["Generation 137<br/><small>Release</small>"]:::neutral
    n468["Generation 138<br/><small>Release</small>"]:::neutral
    n469["Generation 139<br/><small>Release</small>"]:::neutral
    n470["Generation 14<br/><small>Release</small>"]:::neutral
    n471["Generation 140<br/><small>Release</small>"]:::neutral
    n472["Generation 141<br/><small>Release</small>"]:::neutral
    n473["Generation 142<br/><small>Release</small>"]:::neutral
    n474["Generation 143<br/><small>Release</small>"]:::neutral
    n475["Generation 144<br/><small>Release</small>"]:::neutral
    n476["Generation 145<br/><small>Release</small>"]:::neutral
    n477["Generation 146<br/><small>Release</small>"]:::neutral
    n478["Generation 147<br/><small>Release</small>"]:::neutral
    n479["Generation 148<br/><small>Release</small>"]:::neutral
    n480["Generation 149<br/><small>Release</small>"]:::neutral
    n481["Generation 15<br/><small>Release</small>"]:::neutral
    n482["Generation 150<br/><small>Release</small>"]:::neutral
    n483["Generation 151<br/><small>Release</small>"]:::neutral
    n484["Generation 152<br/><small>Release</small>"]:::neutral
    n485["Generation 153<br/><small>Release</small>"]:::neutral
    n486["Generation 154<br/><small>Release</small>"]:::neutral
    n487["Generation 155<br/><small>Release</small>"]:::neutral
    n488["Generation 156<br/><small>Release</small>"]:::neutral
    n489["Generation 157<br/><small>Release</small>"]:::neutral
    n490["Generation 158<br/><small>Release</small>"]:::neutral
    n491["Generation 159<br/><small>Release</small>"]:::neutral
    n492["Generation 16<br/><small>Release</small>"]:::neutral
    n493["Generation 160<br/><small>Release</small>"]:::neutral
    n494["Generation 161<br/><small>Release</small>"]:::neutral
    n495["Generation 162<br/><small>Release</small>"]:::neutral
    n496["Generation 163<br/><small>Release</small>"]:::neutral
    n497["Generation 164<br/><small>Release</small>"]:::neutral
    n498["Generation 165<br/><small>Release</small>"]:::neutral
    n499["Generation 166<br/><small>Release</small>"]:::neutral
    n500["Generation 167<br/><small>Release</small>"]:::neutral
    n501["Generation 168<br/><small>Release</small>"]:::neutral
    n502["Generation 169<br/><small>Release</small>"]:::neutral
    n503["Generation 17<br/><small>Release</small>"]:::neutral
    n504["Generation 170<br/><small>Release</small>"]:::neutral
    n505["Generation 171<br/><small>Release</small>"]:::neutral
    n506["Generation 172<br/><small>Release</small>"]:::neutral
    n507["Generation 173<br/><small>Release</small>"]:::neutral
    n508["Generation 174<br/><small>Release</small>"]:::neutral
    n509["Generation 175<br/><small>Release</small>"]:::neutral
    n510["Generation 176<br/><small>Release</small>"]:::neutral
    n511["Generation 177<br/><small>Release</small>"]:::neutral
    n512["Generation 178<br/><small>Release</small>"]:::neutral
    n513["Generation 179<br/><small>Release</small>"]:::neutral
    n514["Generation 18<br/><small>Release</small>"]:::neutral
    n515["Generation 19<br/><small>Release</small>"]:::neutral
    n516["Generation 2<br/><small>Release</small>"]:::neutral
    n517["Generation 20<br/><small>Release</small>"]:::neutral
    n518["Generation 21<br/><small>Release</small>"]:::neutral
    n519["Generation 22<br/><small>Release</small>"]:::neutral
    n520["Generation 23<br/><small>Release</small>"]:::neutral
    n521["Generation 24<br/><small>Release</small>"]:::neutral
    n522["Generation 25<br/><small>Release</small>"]:::neutral
    n523["Generation 26<br/><small>Release</small>"]:::neutral
    n524["Generation 27<br/><small>Release</small>"]:::neutral
    n525["Generation 28<br/><small>Release</small>"]:::neutral
    n526["Generation 29<br/><small>Release</small>"]:::neutral
    n527["Generation 3<br/><small>Release</small>"]:::neutral
    n528["Generation 30<br/><small>Release</small>"]:::neutral
    n529["Generation 31<br/><small>Release</small>"]:::neutral
    n530["Generation 32<br/><small>Release</small>"]:::neutral
    n531["Generation 33<br/><small>Release</small>"]:::neutral
    n532["Generation 34<br/><small>Release</small>"]:::neutral
    n533["Generation 35<br/><small>Release</small>"]:::neutral
    n534["Generation 36<br/><small>Release</small>"]:::neutral
    n535["Generation 37<br/><small>Release</small>"]:::neutral
    n536["Generation 38<br/><small>Release</small>"]:::neutral
    n537["Generation 39<br/><small>Release</small>"]:::neutral
    n538["Generation 4<br/><small>Release</small>"]:::neutral
    n539["Generation 40<br/><small>Release</small>"]:::neutral
    n540["Generation 41<br/><small>Release</small>"]:::neutral
    n541["Generation 42<br/><small>Release</small>"]:::neutral
    n542["Generation 43<br/><small>Release</small>"]:::neutral
    n543["Generation 44<br/><small>Release</small>"]:::neutral
    n544["Generation 45<br/><small>Release</small>"]:::neutral
    n545["Generation 46<br/><small>Release</small>"]:::neutral
    n546["Generation 47<br/><small>Release</small>"]:::neutral
    n547["Generation 48<br/><small>Release</small>"]:::neutral
    n548["Generation 49<br/><small>Release</small>"]:::neutral
    n549["Generation 5<br/><small>Release</small>"]:::neutral
    n550["Generation 50<br/><small>Release</small>"]:::neutral
    n551["Generation 51<br/><small>Release</small>"]:::neutral
    n552["Generation 52<br/><small>Release</small>"]:::neutral
    n553["Generation 53<br/><small>Release</small>"]:::neutral
    n554["Generation 54<br/><small>Release</small>"]:::neutral
    n555["Generation 55<br/><small>Release</small>"]:::neutral
    n556["Generation 56<br/><small>Release</small>"]:::neutral
    n557["Generation 57<br/><small>Release</small>"]:::neutral
    n558["Generation 58<br/><small>Release</small>"]:::neutral
    n559["Generation 59<br/><small>Release</small>"]:::neutral
    n560["Generation 6<br/><small>Release</small>"]:::neutral
    n561["Generation 60<br/><small>Release</small>"]:::neutral
    n562["Generation 61<br/><small>Release</small>"]:::neutral
    n563["Generation 62<br/><small>Release</small>"]:::neutral
    n564["Generation 63<br/><small>Release</small>"]:::neutral
    n565["Generation 64<br/><small>Release</small>"]:::neutral
    n566["Generation 65<br/><small>Release</small>"]:::neutral
    n567["Generation 66<br/><small>Release</small>"]:::neutral
    n568["Generation 67<br/><small>Release</small>"]:::neutral
    n569["Generation 68<br/><small>Release</small>"]:::neutral
    n570["Generation 69<br/><small>Release</small>"]:::neutral
    n571["Generation 7<br/><small>Release</small>"]:::neutral
    n572["Generation 70<br/><small>Release</small>"]:::neutral
    n573["Generation 71<br/><small>Release</small>"]:::neutral
    n574["Generation 72<br/><small>Release</small>"]:::neutral
    n575["Generation 73<br/><small>Release</small>"]:::neutral
    n576["Generation 74<br/><small>Release</small>"]:::neutral
    n577["Generation 75<br/><small>Release</small>"]:::neutral
    n578["Generation 76<br/><small>Release</small>"]:::neutral
    n579["Generation 77<br/><small>Release</small>"]:::neutral
    n580["Generation 78<br/><small>Release</small>"]:::neutral
    n581["Generation 79<br/><small>Release</small>"]:::neutral
    n582["Generation 8<br/><small>Release</small>"]:::neutral
    n583["Generation 80<br/><small>Release</small>"]:::neutral
    n584["Generation 81<br/><small>Release</small>"]:::neutral
    n585["Generation 82<br/><small>Release</small>"]:::neutral
    n586["Generation 83<br/><small>Release</small>"]:::neutral
    n587["Generation 84<br/><small>Release</small>"]:::neutral
    n588["Generation 85<br/><small>Release</small>"]:::neutral
    n589["Generation 86<br/><small>Release</small>"]:::neutral
    n590["Generation 87<br/><small>Release</small>"]:::neutral
    n591["Generation 88<br/><small>Release</small>"]:::neutral
    n592["Generation 89<br/><small>Release</small>"]:::neutral
    n593["Generation 9<br/><small>Release</small>"]:::neutral
    n594["Generation 90<br/><small>Release</small>"]:::neutral
    n595["Generation 91<br/><small>Release</small>"]:::neutral
    n596["Generation 92<br/><small>Release</small>"]:::neutral
    n597["Generation 93<br/><small>Release</small>"]:::neutral
    n598["Generation 94<br/><small>Release</small>"]:::neutral
    n599["Generation 95<br/><small>Release</small>"]:::neutral
    n600["Generation 96<br/><small>Release</small>"]:::neutral
    n601["Generation 97<br/><small>Release</small>"]:::neutral
    n602["Generation 98<br/><small>Release</small>"]:::neutral
    n603["Generation 99<br/><small>Release</small>"]:::neutral
  end
  subgraph rendering["Trame · Rendering"]
    n604["The formats of a command's documents<br/><small>Technical choice</small>"]:::held
    n605["Documents in Markdown<br/><small>Technical choice</small>"]:::held
    n606["Figures in Mermaid<br/><small>Technical choice</small>"]:::held
    n607["Kinds and views say what; renderers say how<br/><small>Architecture decision</small>"]:::held
    n608["The page's figures in SVG<br/><small>Technical choice</small>"]:::held
    n609["The page in HTML<br/><small>Technical choice</small>"]:::held
    n610["Trame's documents, rendered by the library of documents<br/><small>Architecture decision</small>"]:::held
    n611["Figures in the terminal, as text<br/><small>Technical choice</small>"]:::held
    n612["The terminal in plain text<br/><small>Technical choice</small>"]:::held
  end
  subgraph scenarios["Trame · Scenarios"]
    n613["Add-ons, in the order chosen<br/><small>Scenario</small>"]:::held
    n614["What an audience asks is written before the body<br/><small>Scenario</small>"]:::held
    n615["An entry point for callers to identify, in the example<br/><small>Decision</small>"]:::neutral
    n616["A body amended runs amended<br/><small>Scenario</small>"]:::held
    n617["A day an amendment of a body is in force<br/><small>Decision</small>"]:::neutral
    n618["Each branch classed by what decides it<br/><small>Scenario</small>"]:::held
    n619["Branches to class<br/><small>Decision</small>"]:::neutral
    n620["A compilation given back<br/><small>Scenario</small>"]:::held
    n621["The described engine compiles the example<br/><small>Scenario</small>"]:::held
    n622["V8 counts each way<br/><small>Scenario</small>"]:::held
    n623["The documents write in the decided language<br/><small>Scenario</small>"]:::held
    n624["How the documents write what they show, checked<br/><small>Decision</small>"]:::neutral
    n625["EngineReckons<br/><small>Scenario</small>"]:::held
    n626["Shape of the example<br/><small>Decision</small>"]:::neutral
    n627["C7: the example plays signing in and being admitted (SignedInDrivers), the rules that guard a reservation<br/><small>Amendment</small>"]:::neutral
    n628["Expected differences on the example<br/><small>Decision</small>"]:::neutral
    n629["The names the sample add-ons give, and the order a choice gives them in: the second first.<br/><small>Decision</small>"]:::neutral
    n630["The first sample add-on<br/><small>Function</small>"]:::held
    n631["The graph as before<br/><small>Scenario</small>"]:::held
    n632["An entry point guarded by rules, in the example<br/><small>Decision</small>"]:::neutral
    n633["C7, the end: the example's support cancels only up to the agent's limit, a third rule that guards (AboveTheirLimit)<br/><small>Amendment</small>"]:::neutral
    n634["The rules that guard an entry point are built with it<br/><small>Scenario</small>"]:::held
    n635["What the scenario of the judgment answers<br/><small>Decision</small>"]:::neutral
    n636["A project judges harder, never softer<br/><small>Scenario</small>"]:::held
    n637["Seals and days of the compilations kept apart<br/><small>Decision</small>"]:::neutral
    n638["The laws of the kinds hold<br/><small>Scenario</small>"]:::held
    n639["A name read apart<br/><small>Decision</small>"]:::neutral
    n640["Another project read apart<br/><small>Scenario</small>"]:::held
    n641["What the engine's reckoning is checked with<br/><small>Decision</small>"]:::neutral
    n642["A sample extension point<br/><small>Port</small>"]:::neutral
    n643["The sample add-ons, second first<br/><small>Technical choice</small>"]:::held
    n644["A seal by a key an amendment declares<br/><small>Scenario</small>"]:::held
    n645["The second sample add-on<br/><small>Function</small>"]:::held
    n646["A file with a type error<br/><small>Decision</small>"]:::neutral
    n647["TypeScript 7 checks as TypeScript 6 does<br/><small>Scenario</small>"]:::held
  end
  subgraph sdlc["Trame · SDLC"]
    n648["Trame's administrators<br/><small>Role</small>"]:::neutral
    n649["Advance<br/><small>Entry point</small>"]:::held
    n650["A generation advanced in one command<br/><small>Scenario</small>"]:::held
    n651["Who advances, and what changes<br/><small>Decision</small>"]:::neutral
    n652["A project that uses Trame keeps its own workflows<br/><small>Architecture decision</small>"]:::held
    n653["Set the repository's settings<br/><small>Entry point</small>"]:::held
    n654["The decisions of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n655["The rules of the architecture hold<br/><small>Obligation</small>"]:::neutral
    n656["GitHub merges once it holds, asked in a session<br/><small>Technical choice</small>"]:::unknown
    n657["GitHub merges once it holds, asked by its command line<br/><small>Technical choice</small>"]:::unknown
    n658["The candidate is checked by programs<br/><small>Obligation</small>"]:::neutral
    n659["The candidate plays the laws<br/><small>Check</small>"]:::unknown
    n660["The candidate runs on the machine<br/><small>Check</small>"]:::unknown
    n661["The commands Trame takes from std<br/><small>Technical choice</small>"]:::held
    n662["The commands Trame takes from libs/commands<br/><small>Technical choice</small>"]:::unknown
    n663["What the scenarios run is measured<br/><small>Check</small>"]:::held
    n664["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n665["The candidate engine<br/><small>Artefact</small>"]:::unknown
    n666["The packages are safe<br/><small>Obligation</small>"]:::neutral
    n667["The engine is verified<br/><small>Obligation</small>"]:::neutral
    n668["How a generation is made<br/><small>Policy</small>"]:::neutral
    n669["The language's generations, on npm<br/><small>Implementation</small>"]:::unknown
    n670["Trame's generations published from a machine<br/><small>Technical choice</small>"]:::unknown
    n671["Give the roles the graph gives<br/><small>Entry point</small>"]:::held
    n672["The roles are given as the graph gives them<br/><small>Scenario</small>"]:::held
    n673["The graph page<br/><small>Artefact</small>"]:::held
    n674["How the graph page is opened<br/><small>Decision</small>"]:::neutral
    n675["The graph page opens<br/><small>Check</small>"]:::unknown
    n676["What the scenario of the graph page shows<br/><small>Decision</small>"]:::neutral
    n677["What the graph page is asked<br/><small>Function</small>"]:::held
    n678["How a generation advances<br/><small>Decision</small>"]:::neutral
    n679["Into the main branch<br/><small>Shipment</small>"]:::unknown
    n680["The keys our people declare are those GitHub publishes<br/><small>Check</small>"]:::unknown
    n681["The language serves what it says<br/><small>Obligation</small>"]:::neutral
    n682["The machine has what Trame needs<br/><small>Check</small>"]:::unknown
    n683["How the repository merges into main<br/><small>Decision</small>"]:::neutral
    n684["D2, decided on 4 and 5 December: the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)<br/><small>Amendment</small>"]:::neutral
    n685["C7: libs/access is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n686["C4: libs/signatures is a project of the repository; its check is required on each pull request<br/><small>Amendment</small>"]:::neutral
    n687["Poselia's check no longer required<br/><small>Amendment</small>"]:::neutral
    n688["libs/npm's check required<br/><small>Amendment</small>"]:::neutral
    n689["libs/github's check, required<br/><small>Amendment</small>"]:::neutral
    n690["Trame's maintainers<br/><small>Role</small>"]:::neutral
    n691["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n692["How a change merges<br/><small>Policy</small>"]:::neutral
    n693["The next generation<br/><small>Shipment</small>"]:::unknown
    n694["How a generation is published on npm<br/><small>Decision</small>"]:::neutral
    n695["The npm workflow<br/><small>Artefact</small>"]:::held
    n696["One site, made from the graphs<br/><small>Architecture decision</small>"]:::unknown
    n697["On npm<br/><small>Shipment</small>"]:::unknown
    n698["The graph page is opened as a person would<br/><small>Scenario</small>"]:::held
    n699["Open the graph page<br/><small>Entry point</small>"]:::held
    n700["Trame's settings, as std's commands read them<br/><small>Scenario</small>"]:::held
    n701["Trame's history is read on GitHub<br/><small>Scenario</small>"]:::held
    n702["Trame's history, on GitHub<br/><small>Technical choice</small>"]:::held
    n703["The machines Trame runs on<br/><small>Decision</small>"]:::neutral
    n704["What the machine runs, for Trame<br/><small>Function</small>"]:::unknown
    n705["Trame's onboarding<br/><small>Function</small>"]:::held
    n706["How Trame onboards its people<br/><small>Decision</small>"]:::neutral
    n707["Trame's page carries its day, and links to its history<br/><small>Architecture decision</small>"]:::held
    n708["Where Trame is, on the machine<br/><small>Technical choice</small>"]:::held
    n709["Where Trame is on GitHub<br/><small>Function</small>"]:::held
    n710["How a version is carried across Trame's repository<br/><small>Function</small>"]:::held
    n711["How Trame's pull requests are opened<br/><small>Function</small>"]:::held
    n712["Trame's settings in the scenarios<br/><small>Technical choice</small>"]:::held
    n713["How Trame's site is made<br/><small>Function</small>"]:::held
    n714["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n715["Who may act, as the roles give it<br/><small>Architecture decision</small>"]:::unknown
    n716["The roles, as the graph gives them on GitHub<br/><small>Function</small>"]:::held
    n717["Members kept in memory, in Trame's scenarios<br/><small>Technical choice</small>"]:::held
    n718["GitHub's members, on the machine<br/><small>Technical choice</small>"]:::unknown
    n719["Who holds which role, read from GitHub<br/><small>Check</small>"]:::unknown
    n720["The people left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n721["Who holds which role, as the graph gives it<br/><small>Shipment</small>"]:::unknown
    n722["trame plan runs in the engine<br/><small>Check</small>"]:::unknown
    n723["The workflow that publishes on npm installs nothing besides<br/><small>Removal</small>"]:::neutral
    n724["The pull requests' workflow installs nothing besides<br/><small>Removal</small>"]:::neutral
    n725["The repository brought onto npm by one command<br/><small>Architecture decision</small>"]:::unknown
    n726["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n727["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n728["What a project of Trame's repository reads<br/><small>Function</small>"]:::held
    n729["What a project reads, as the repository says<br/><small>Technical choice</small>"]:::held
    n730["What a project reads is said once<br/><small>Architecture decision</small>"]:::held
    n731["Read who holds which role<br/><small>Entry point</small>"]:::held
    n732["Read the repository's settings<br/><small>Entry point</small>"]:::held
    n733["The repository's projects<br/><small>Decision</small>"]:::neutral
    n734["C7: libs/access is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n735["C4: libs/signatures is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n736["Trame in public: libs/npm is a project of the repository, carried after the libraries it imports<br/><small>Amendment</small>"]:::neutral
    n737["Trame reads Poselia: its scenarios compile it<br/><small>Amendment</small>"]:::neutral
    n738["Trame reads the application of its scenarios, its own<br/><small>Amendment</small>"]:::neutral
    n739["libs/github joins the repository's projects<br/><small>Amendment</small>"]:::neutral
    n740["The repository is read from GitHub<br/><small>Check</small>"]:::unknown
    n741["The repository left by hand, in the scenario<br/><small>Decision</small>"]:::neutral
    n742["The repository as decided<br/><small>Shipment</small>"]:::unknown
    n743["The repository's work on a machine<br/><small>Technical choice</small>"]:::unknown
    n744["The rights Trame's roles give on GitHub<br/><small>Decision</small>"]:::neutral
    n745["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n746["The SDLC in memory<br/><small>Technical choice</small>"]:::held
    n747["The SDLC on the machine<br/><small>Technical choice</small>"]:::unknown
    n748["What the programs of Trame's SDLC say<br/><small>Message catalog</small>"]:::neutral
    n749["How the repository is set<br/><small>Policy</small>"]:::neutral
    n750["The repository is set as the graph decides<br/><small>Scenario</small>"]:::held
    n751["The repository's site<br/><small>Artefact</small>"]:::unknown
    n752["The way of the site<br/><small>Policy</small>"]:::neutral
    n753["The site Trame takes from std<br/><small>Technical choice</small>"]:::held
    n754["When the site is made on GitHub<br/><small>Decision</small>"]:::neutral
    n755["C7: libs/access is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n756["C4: libs/signatures is a project of the repository, whose graph the site exports<br/><small>Amendment</small>"]:::neutral
    n757["The site's workflow installs nothing of Poselia's<br/><small>Amendment</small>"]:::neutral
    n758["The site on GitHub Pages<br/><small>Shipment</small>"]:::unknown
    n759["Poselia apart from the site<br/><small>Repeal</small>"]:::neutral
    n760["The site's workflow<br/><small>Artefact</small>"]:::held
    n761["What it states, published<br/><small>Obligation</small>"]:::neutral
    n762["The engine<br/><small>Artefact</small>"]:::unknown
    n763["The engine on npm<br/><small>Architecture decision</small>"]:::unknown
    n764["Trame's repository<br/><small>Decision</small>"]:::neutral
    n765["Trame moved to an organization<br/><small>Amendment</small>"]:::neutral
    n766["Trame's onboarding, as its roles give it<br/><small>Scenario</small>"]:::held
    n767["Trame's SDLC<br/><small>Component</small>"]:::neutral
    n768["What Trame's site holds<br/><small>Decision</small>"]:::neutral
    n769["What the machine must also have<br/><small>Technical choice</small>"]:::unknown
  end
  subgraph shipping["Trame · Shipping"]
    n770["Every way, checked<br/><small>Technical choice</small>"]:::held
    n771["The key git signs with<br/><small>Technical choice</small>"]:::held
    n772["A measure recorded<br/><small>Function</small>"]:::held
    n773["Where measures are kept<br/><small>Decision</small>"]:::neutral
    n774["No key, in the scenarios<br/><small>Technical choice</small>"]:::held
    n775["Our keys, read on GitHub<br/><small>Technical choice</small>"]:::unknown
    n776["Trame's ways of sealing<br/><small>Technical choice</small>"]:::held
    n777["The fingerprint of a program<br/><small>Decision</small>"]:::neutral
    n778["Who a program is given<br/><small>Function</small>"]:::held
    n779["Evidence of the SDLC<br/><small>Function</small>"]:::held
    n780["The ways of sealing, in the scenarios<br/><small>Technical choice</small>"]:::held
    n781["The plan of a run elsewhere<br/><small>Function</small>"]:::held
    n782["Ship only what holds<br/><small>Requirement</small>"]:::held
    n783["Criteria of shipping only what holds<br/><small>Acceptance criteria</small>"]:::held
    n784["Where the SDLC's evidence is kept<br/><small>Decision</small>"]:::neutral
  end
  subgraph standards["Trame · Standards"]
    n785["The inspector protocol<br/><small>Standard</small>"]:::neutral
    n786["Source maps<br/><small>Standard</small>"]:::neutral
    n787["tree-sitter API<br/><small>Standard</small>"]:::neutral
    n788["TypeScript compiler API<br/><small>Standard</small>"]:::neutral
  end
  subgraph syntax["Trame · Syntax"]
    n789["What the engine's analyses answer<br/><small>Decision</small>"]:::neutral
    n790["What a check answered by a query reads<br/><small>Decision</small>"]:::neutral
    n791["Checks of a body<br/><small>Function</small>"]:::held
    n792["Captures<br/><small>Standard</small>"]:::neutral
    n793["Categories of literals<br/><small>Decision</small>"]:::neutral
    n794["How a literal is shown<br/><small>Decision</small>"]:::neutral
    n795["Roles of a literal<br/><small>Message catalog</small>"]:::neutral
    n796["tree-sitter says what it keeps aside<br/><small>Architecture decision</small>"]:::held
    n797["Every language is read alike, with tree-sitter<br/><small>Architecture decision</small>"]:::held
    n798["std's languages, read by the engine<br/><small>Technical choice</small>"]:::held
    n799["Syntax reader<br/><small>Function</small>"]:::held
  end
  subgraph terraform["Trame · Terraform"]
    n800["Attribute<br/><small>Syntax element</small>"]:::held
    n801["Comment<br/><small>Syntax element</small>"]:::held
    n802["Text<br/><small>Syntax element</small>"]:::held
    n803["HCL<br/><small>Standard</small>"]:::neutral
    n804["Value<br/><small>Syntax element</small>"]:::held
    n805["Module call<br/><small>Syntax element</small>"]:::held
    n806["Terraform<br/><small>Language</small>"]:::held
    n807["Checks of a Terraform module<br/><small>Function</small>"]:::held
    n808["What Terraform's resources may do<br/><small>Decision</small>"]:::neutral
    n809["Terraform modules<br/><small>Standard</small>"]:::neutral
    n810["Terraform's types<br/><small>Standard</small>"]:::neutral
    n811["Terraform writer<br/><small>Function</small>"]:::held
  end
  subgraph typescript["Trame · TypeScript"]
    n812["Names of a program<br/><small>Decision</small>"]:::neutral
    n813["TypeScript writer<br/><small>Function</small>"]:::held
  end
  n0 -->|Approves| n627
  n1 -->|Approves| n633
  n2 -->|Approves| n685
  n3 -->|Approves| n686
  n4 -->|Approves| n684
  n5 -->|Approves| n723
  n6 -->|Approves| n724
  n7 -->|Approves| n735
  n8 -->|Approves| n736
  n9 -->|Approves| n737
  n10 -->|Approves| n738
  n11 -->|Approves| n734
  n12 -->|Approves| n108
  n13 -->|Approves| n109
  n14 -->|Approves| n756
  n15 -->|Approves| n755
  n48 -->|Deployed in| n29
  n48 -->|Deployed in| n47
  n48 -->|Depends on| n21
  n52 -->|Serves| n422
  n52 -->|Depends on| n61
  n52 -->|Depends on| n54
  n52 -->|Depends on| n56
  n55 -->|Serves| n422
  n55 -->|Applied by| n56
  n55 -->|Applied by| n52
  n57 -->|Serves| n422
  n57 -->|Applied by| n53
  n57 -->|Applied by| n61
  n57 -->|Applied by| n54
  n57 -->|Applied by| n52
  n58 -->|Serves| n414
  n58 -->|Depends on| n59
  n62 -->|Serves| n414
  n62 -->|Applied by| n63
  n63 -->|In| n17
  n63 -->|Serves| n415
  n64 -->|Verifies| n144
  n64 -->|Verifies| n129
  n64 -->|In| n47
  n64 -->|Depends on| n144
  n64 -->|Depends on| n51
  n64 -->|Depends on| n36
  n64 -->|Depends on| n34
  n64 -->|Depends on| n163
  n64 -->|Depends on| n784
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
  n71 -->|Verifies| n799
  n71 -->|Verifies| n791
  n71 -->|Verifies| n369
  n71 -->|In| n47
  n71 -->|Depends on| n799
  n71 -->|Depends on| n791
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
  n75 -->|Verifies| n813
  n75 -->|Verifies| n811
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
  n80 -->|Verifies| n779
  n80 -->|In| n47
  n80 -->|Depends on| n128
  n80 -->|Depends on| n779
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
  n81 -->|Depends on| n784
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
  n84 -->|Depends on| n779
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
  n87 -->|Depends on| n784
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
  n89 -->|Verifies| n772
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
  n89 -->|Depends on| n773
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
  n92 -->|Verifies| n728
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
  n99 -->|Verifies| n778
  n99 -->|In| n47
  n99 -->|Depends on| n778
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
  n111 -->|Verifies| n779
  n111 -->|Verifies| n130
  n111 -->|Verifies| n217
  n111 -->|Verifies| n781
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
  n111 -->|Depends on| n784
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
  n112 -->|Depends on| n784
  n112 -->|Depends on| n110
  n112 -->|Depends on| n102
  n112 -->|Depends on| n167
  n112 -->|Depends on| n270
  n113 -->|Verifies| n807
  n113 -->|In| n47
  n113 -->|Depends on| n799
  n113 -->|Depends on| n806
  n113 -->|Depends on| n807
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
  n117 -->|Serves| n782
  n118 -->|Serves| n414
  n118 -->|Depends on| n223
  n118 -->|Depends on| n260
  n119 -->|Serves| n414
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
  n120 -->|Serves| n421
  n120 -->|Part of| n48
  n120 -->|Depends on| n139
  n120 -->|Depends on| n121
  n120 -->|Depends on| n16
  n120 -->|Depends on| n45
  n120 -->|Depends on| n260
  n121 -->|Serves| n421
  n121 -->|Depends on| n139
  n121 -->|Depends on| n208
  n121 -->|Depends on| n35
  n121 -->|Depends on| n215
  n121 -->|Depends on| n213
  n121 -->|Depends on| n163
  n121 -->|Depends on| n34
  n121 -->|Depends on| n260
  n121 -->|Depends on| n155
  n122 -->|Serves| n414
  n122 -->|Part of| n48
  n122 -->|Depends on| n139
  n122 -->|Depends on| n123
  n122 -->|Depends on| n24
  n122 -->|Depends on| n34
  n122 -->|Depends on| n45
  n122 -->|Depends on| n260
  n123 -->|Serves| n414
  n123 -->|Depends on| n139
  n123 -->|Depends on| n191
  n123 -->|Depends on| n260
  n124 -->|Serves| n421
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
  n125 -->|Serves| n414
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
  n126 -->|Serves| n414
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
  n127 -->|Serves| n414
  n127 -->|Part of| n48
  n127 -->|Depends on| n139
  n127 -->|Depends on| n177
  n127 -->|Depends on| n45
  n127 -->|Depends on| n260
  n127 -->|Depends on| n118
  n128 -->|Serves| n782
  n128 -->|Depends on| n779
  n128 -->|Depends on| n22
  n128 -->|Depends on| n34
  n128 -->|Depends on| n260
  n129 -->|Serves| n782
  n129 -->|Depends on| n167
  n129 -->|Depends on| n779
  n129 -->|Depends on| n117
  n129 -->|Depends on| n260
  n130 -->|Serves| n414
  n130 -->|Depends on| n118
  n130 -->|Depends on| n260
  n131 -->|Serves| n414
  n131 -->|Depends on| n50
  n132 -->|Serves| n414
  n132 -->|Part of| n48
  n132 -->|Depends on| n139
  n132 -->|Depends on| n131
  n132 -->|Depends on| n22
  n132 -->|Depends on| n24
  n132 -->|Depends on| n34
  n132 -->|Depends on| n45
  n132 -->|Depends on| n167
  n132 -->|Depends on| n260
  n133 -->|Serves| n414
  n133 -->|Part of| n48
  n133 -->|Depends on| n139
  n133 -->|Depends on| n141
  n133 -->|Depends on| n221
  n133 -->|Depends on| n45
  n133 -->|Depends on| n260
  n134 -->|Serves| n421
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
  n135 -->|Serves| n421
  n135 -->|Part of| n48
  n135 -->|Depends on| n139
  n135 -->|Depends on| n209
  n135 -->|Depends on| n32
  n135 -->|Depends on| n22
  n135 -->|Depends on| n34
  n135 -->|Depends on| n45
  n135 -->|Depends on| n260
  n136 -->|Serves| n421
  n136 -->|Applied by| n209
  n136 -->|Applied by| n135
  n137 -->|Serves| n414
  n137 -->|Part of| n48
  n137 -->|Depends on| n139
  n137 -->|Depends on| n20
  n137 -->|Depends on| n45
  n138 -->|Serves| n422
  n138 -->|Applied by| n137
  n138 -->|Applied by| n200
  n138 -->|Applied by| n772
  n138 -->|Applied by| n773
  n139 -->|Serves| n414
  n139 -->|Depends on| n167
  n139 -->|Depends on| n193
  n139 -->|Depends on| n192
  n139 -->|Depends on| n205
  n139 -->|Depends on| n221
  n139 -->|Depends on| n207
  n139 -->|Depends on| n45
  n139 -->|Depends on| n36
  n139 -->|Depends on| n19
  n139 -->|Depends on| n419
  n139 -->|Depends on| n260
  n139 -->|Depends on| n163
  n139 -->|Depends on| n215
  n139 -->|Depends on| n141
  n139 -->|Depends on| n161
  n139 -->|Depends on| n208
  n139 -->|Depends on| n34
  n139 -->|Depends on| n22
  n139 -->|Depends on| n799
  n139 -->|Depends on| n211
  n139 -->|Depends on| n195
  n139 -->|Depends on| n200
  n139 -->|Depends on| n222
  n139 -->|Depends on| n213
  n140 -->|Serves| n414
  n140 -->|Depends on| n121
  n140 -->|Depends on| n129
  n140 -->|Depends on| n128
  n140 -->|Depends on| n779
  n140 -->|Depends on| n772
  n140 -->|Depends on| n130
  n140 -->|Depends on| n34
  n141 -->|Serves| n414
  n141 -->|Depends on| n223
  n141 -->|Depends on| n260
  n142 -->|Serves| n414
  n142 -->|Depends on| n301
  n142 -->|Depends on| n123
  n142 -->|Depends on| n191
  n142 -->|Depends on| n18
  n142 -->|Depends on| n173
  n142 -->|Depends on| n299
  n142 -->|Depends on| n34
  n142 -->|Depends on| n260
  n143 -->|Serves| n421
  n143 -->|Part of| n48
  n143 -->|Depends on| n139
  n143 -->|Depends on| n207
  n143 -->|Depends on| n24
  n143 -->|Depends on| n45
  n143 -->|Depends on| n260
  n144 -->|Serves| n782
  n144 -->|Part of| n48
  n144 -->|Depends on| n167
  n144 -->|Depends on| n139
  n144 -->|Depends on| n129
  n144 -->|Depends on| n779
  n144 -->|Depends on| n130
  n144 -->|Depends on| n24
  n144 -->|Depends on| n34
  n144 -->|Depends on| n45
  n144 -->|Depends on| n260
  n145 -->|Serves| n421
  n146 -->|Serves| n421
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
  n147 -->|Serves| n421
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
  n148 -->|Serves| n414
  n148 -->|Depends on| n139
  n148 -->|Depends on| n221
  n148 -->|Depends on| n45
  n149 -->|Serves| n414
  n149 -->|Part of| n48
  n149 -->|Depends on| n122
  n149 -->|Depends on| n36
  n150 -->|Serves| n782
  n150 -->|Part of| n48
  n150 -->|Depends on| n167
  n150 -->|Depends on| n139
  n150 -->|Depends on| n126
  n150 -->|Depends on| n191
  n150 -->|Depends on| n123
  n150 -->|Depends on| n779
  n150 -->|Depends on| n130
  n150 -->|Depends on| n781
  n150 -->|Depends on| n117
  n150 -->|Depends on| n782
  n150 -->|Depends on| n18
  n150 -->|Depends on| n173
  n150 -->|Depends on| n777
  n150 -->|Depends on| n36
  n150 -->|Depends on| n141
  n150 -->|Depends on| n22
  n150 -->|Depends on| n24
  n150 -->|Depends on| n34
  n150 -->|Depends on| n45
  n150 -->|Depends on| n197
  n150 -->|Depends on| n260
  n150 -->|Depends on| n142
  n150 -->|Depends on| n799
  n150 -->|Depends on| n778
  n150 -->|Depends on| n140
  n150 -->|Depends on| n16
  n151 -->|Serves| n421
  n151 -->|Depends on| n170
  n151 -->|Depends on| n165
  n151 -->|Depends on| n163
  n151 -->|Depends on| n213
  n151 -->|Depends on| n145
  n151 -->|Depends on| n22
  n151 -->|Depends on| n34
  n151 -->|Depends on| n260
  n152 -->|Serves| n414
  n152 -->|Part of| n48
  n152 -->|Depends on| n139
  n152 -->|Depends on| n193
  n152 -->|Depends on| n221
  n152 -->|Depends on| n205
  n152 -->|Depends on| n45
  n152 -->|Depends on| n260
  n153 -->|Serves| n421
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
  n154 -->|Serves| n421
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
  n173 -->|Serves| n414
  n173 -->|Depends on| n30
  n173 -->|Depends on| n171
  n174 -->|Serves| n414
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
  n187 -->|Serves| n421
  n189 -->|Serves| n421
  n189 -->|Applied by| n187
  n189 -->|Applied by| n266
  n190 -->|Serves| n421
  n191 -->|Serves| n414
  n191 -->|Depends on| n167
  n191 -->|Depends on| n163
  n191 -->|Depends on| n34
  n191 -->|Depends on| n223
  n191 -->|Depends on| n35
  n191 -->|Depends on| n231
  n191 -->|Depends on| n261
  n191 -->|Depends on| n162
  n192 -->|Serves| n414
  n192 -->|Depends on| n156
  n192 -->|Depends on| n212
  n192 -->|Depends on| n215
  n192 -->|Depends on| n35
  n192 -->|Depends on| n163
  n192 -->|Depends on| n271
  n192 -->|Depends on| n217
  n192 -->|Depends on| n167
  n193 -->|Serves| n414
  n193 -->|Depends on| n163
  n193 -->|Depends on| n419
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
  n193 -->|Depends on| n790
  n193 -->|Depends on| n789
  n193 -->|Depends on| n792
  n193 -->|Depends on| n52
  n193 -->|Depends on| n53
  n193 -->|Depends on| n20
  n194 -->|Serves| n414
  n195 -->|Serves| n414
  n195 -->|Depends on| n167
  n195 -->|Depends on| n216
  n195 -->|Depends on| n19
  n195 -->|Depends on| n268
  n197 -->|Serves| n414
  n197 -->|Depends on| n163
  n197 -->|Depends on| n226
  n197 -->|Depends on| n213
  n197 -->|Depends on| n22
  n197 -->|Depends on| n34
  n197 -->|Depends on| n25
  n197 -->|Depends on| n198
  n199 -->|Serves| n414
  n200 -->|Serves| n414
  n200 -->|Depends on| n167
  n200 -->|Depends on| n216
  n200 -->|Depends on| n268
  n201 -->|Serves| n414
  n202 -->|Serves| n414
  n202 -->|Depends on| n35
  n202 -->|Depends on| n261
  n202 -->|Depends on| n212
  n202 -->|Depends on| n215
  n202 -->|Depends on| n188
  n202 -->|Depends on| n201
  n202 -->|Depends on| n423
  n202 -->|Depends on| n163
  n202 -->|Depends on| n296
  n202 -->|Depends on| n190
  n202 -->|Depends on| n199
  n203 -->|Serves| n414
  n203 -->|Depends on| n419
  n203 -->|Depends on| n261
  n205 -->|Serves| n414
  n205 -->|Depends on| n26
  n205 -->|Depends on| n231
  n205 -->|Depends on| n164
  n205 -->|Depends on| n163
  n205 -->|Depends on| n416
  n205 -->|Depends on| n413
  n205 -->|Depends on| n201
  n205 -->|Depends on| n417
  n205 -->|Depends on| n418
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
  n207 -->|Serves| n421
  n207 -->|Depends on| n163
  n207 -->|Depends on| n215
  n207 -->|Depends on| n22
  n207 -->|Depends on| n34
  n207 -->|Depends on| n35
  n207 -->|Depends on| n268
  n208 -->|Serves| n421
  n208 -->|Depends on| n212
  n208 -->|Depends on| n35
  n208 -->|Depends on| n268
  n209 -->|Serves| n414
  n209 -->|Depends on| n213
  n209 -->|Depends on| n22
  n209 -->|Depends on| n34
  n209 -->|Depends on| n163
  n209 -->|Depends on| n39
  n211 -->|Serves| n414
  n211 -->|Depends on| n163
  n211 -->|Depends on| n412
  n211 -->|Depends on| n210
  n211 -->|Depends on| n19
  n211 -->|Depends on| n208
  n211 -->|Depends on| n221
  n211 -->|Depends on| n266
  n212 -->|Serves| n414
  n212 -->|Depends on| n788
  n213 -->|Serves| n414
  n213 -->|Depends on| n163
  n213 -->|Depends on| n22
  n213 -->|Depends on| n34
  n213 -->|Depends on| n227
  n213 -->|Depends on| n35
  n213 -->|Depends on| n162
  n214 -->|Serves| n414
  n214 -->|Implements| n27
  n214 -->|Depends on| n22
  n214 -->|Depends on| n34
  n214 -->|Depends on| n25
  n214 -->|Depends on| n204
  n214 -->|Depends on| n42
  n215 -->|Serves| n414
  n215 -->|Depends on| n254
  n216 -->|Serves| n414
  n216 -->|Depends on| n36
  n217 -->|Serves| n414
  n217 -->|Depends on| n260
  n218 -->|Serves| n414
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
  n219 -->|Serves| n421
  n219 -->|Applied by| n202
  n219 -->|Applied by| n221
  n221 -->|Serves| n414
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
  n222 -->|Serves| n414
  n222 -->|Depends on| n22
  n222 -->|Depends on| n34
  n222 -->|Depends on| n163
  n222 -->|Depends on| n213
  n222 -->|Depends on| n196
  n223 -->|Serves| n414
  n223 -->|Depends on| n166
  n223 -->|Depends on| n163
  n223 -->|Depends on| n34
  n223 -->|Depends on| n35
  n223 -->|Depends on| n231
  n223 -->|Depends on| n261
  n223 -->|Depends on| n199
  n224 -->|Refines| n414
  n225 -->|Accepts| n224
  n229 -->|Serves| n414
  n229 -->|Depends on| n230
  n231 -->|Serves| n414
  n231 -->|Depends on| n799
  n231 -->|Depends on| n791
  n231 -->|Depends on| n813
  n231 -->|Depends on| n806
  n231 -->|Depends on| n809
  n231 -->|Depends on| n811
  n231 -->|Depends on| n807
  n231 -->|Depends on| n30
  n231 -->|Depends on| n22
  n231 -->|Depends on| n34
  n231 -->|Depends on| n263
  n232 -->|Serves| n414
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
  n254 -->|Refines| n424
  n255 -->|Accepts| n254
  n257 -->|Refines| n424
  n258 -->|Accepts| n257
  n259 -->|Written in| n266
  n259 -->|Depends on| n266
  n260 -->|Written in| n266
  n260 -->|Depends on| n266
  n261 -->|Written in| n266
  n261 -->|Depends on| n266
  n262 -->|Serves| n421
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
  n274 -->|Serves| n421
  n276 -->|Serves| n421
  n278 -->|Serves| n421
  n279 -->|Serves| n421
  n282 -->|Serves| n421
  n283 -->|Serves| n421
  n285 -->|Serves| n421
  n286 -->|Serves| n421
  n287 -->|Serves| n421
  n289 -->|Serves| n421
  n290 -->|Serves| n421
  n291 -->|Serves| n421
  n296 -->|Serves| n421
  n300 -->|In| n29
  n300 -->|In| n47
  n300 -->|Serves| n415
  n302 -->|Serves| n414
  n302 -->|Applied by| n300
  n303 -->|Depends on| n163
  n304 -->|Chooses| n320
  n304 -->|In| n29
  n304 -->|In| n47
  n304 -->|Serves| n415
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
  n307 -->|Serves| n415
  n308 -->|Implements| n22
  n309 -->|Implements| n23
  n310 -->|Implements| n24
  n311 -->|Chooses| n322
  n311 -->|Chooses| n323
  n311 -->|In| n29
  n313 -->|Chooses| n362
  n313 -->|In| n29
  n313 -->|In| n47
  n313 -->|Serves| n415
  n314 -->|Implements| n18
  n314 -->|Uses| n277
  n315 -->|Chooses| n314
  n315 -->|In| n29
  n315 -->|In| n47
  n315 -->|Serves| n415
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
  n318 -->|Serves| n415
  n319 -->|Chooses| n329
  n319 -->|Chooses| n357
  n319 -->|Chooses| n339
  n319 -->|Chooses| n316
  n319 -->|In| n47
  n319 -->|Serves| n415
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
  n326 -->|Serves| n415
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
  n332 -->|Serves| n415
  n333 -->|Implements| n34
  n334 -->|Chooses| n333
  n334 -->|Chooses| n331
  n334 -->|Chooses| n330
  n334 -->|Chooses| n351
  n334 -->|In| n29
  n334 -->|In| n47
  n334 -->|Serves| n415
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
  n343 -->|Serves| n415
  n343 -->|Applied by| n311
  n343 -->|Applied by| n344
  n343 -->|Applied by| n345
  n344 -->|Chooses| n322
  n344 -->|Chooses| n323
  n344 -->|In| n47
  n346 -->|Chooses| n345
  n346 -->|In| n29
  n346 -->|In| n47
  n346 -->|Serves| n415
  n347 -->|Serves| n415
  n347 -->|Applied by| n311
  n347 -->|Applied by| n341
  n347 -->|Applied by| n361
  n348 -->|Chooses| n349
  n348 -->|In| n29
  n348 -->|In| n47
  n348 -->|Serves| n415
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
  n352 -->|Serves| n415
  n353 -->|Implements| n42
  n354 -->|Chooses| n353
  n354 -->|In| n47
  n354 -->|Serves| n415
  n355 -->|Chooses| n356
  n355 -->|In| n29
  n355 -->|Serves| n415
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
  n363 -->|Serves| n415
  n364 -->|Implements| n30
  n364 -->|Uses| n292
  n364 -->|Depends on| n35
  n364 -->|Depends on| n162
  n365 -->|Chooses| n364
  n365 -->|In| n29
  n365 -->|In| n47
  n365 -->|Serves| n415
  n366 -->|Chooses| n305
  n366 -->|In| n29
  n366 -->|In| n47
  n366 -->|Serves| n415
  n368 -->|Implements| n20
  n368 -->|Depends on| n785
  n368 -->|Depends on| n786
  n369 -->|Implements| n44
  n369 -->|Uses| n297
  n369 -->|Uses| n293
  n369 -->|Uses| n281
  n369 -->|Uses| n275
  n369 -->|Uses| n273
  n369 -->|Uses| n298
  n369 -->|Depends on| n269
  n370 -->|Serves| n414
  n370 -->|Applied by| n193
  n370 -->|Applied by| n134
  n371 -->|Serves| n421
  n371 -->|Applied by| n304
  n372 -->|Serves| n421
  n372 -->|Applied by| n193
  n372 -->|Applied by| n205
  n373 -->|Serves| n424
  n373 -->|Applied by| n661
  n373 -->|Applied by| n662
  n374 -->|Serves| n421
  n374 -->|Applied by| n199
  n374 -->|Applied by| n202
  n375 -->|Serves| n414
  n375 -->|Applied by| n126
  n375 -->|Applied by| n172
  n376 -->|Serves| n414
  n376 -->|Applied by| n48
  n376 -->|Applied by| n41
  n376 -->|Applied by| n31
  n376 -->|Applied by| n28
  n377 -->|Serves| n424
  n377 -->|Applied by| n662
  n377 -->|Applied by| n798
  n378 -->|Serves| n422
  n379 -->|Serves| n421
  n379 -->|Applied by| n193
  n379 -->|Applied by| n799
  n380 -->|Serves| n414
  n380 -->|Applied by| n776
  n380 -->|Applied by| n780
  n380 -->|Applied by| n770
  n380 -->|Applied by| n771
  n380 -->|Applied by| n774
  n380 -->|Applied by| n775
  n381 -->|Serves| n414
  n381 -->|Applied by| n119
  n381 -->|Applied by| n224
  n381 -->|Applied by| n631
  n381 -->|Applied by| n628
  n382 -->|Serves| n414
  n382 -->|Applied by| n218
  n382 -->|Applied by| n50
  n382 -->|Applied by| n157
  n383 -->|Serves| n414
  n383 -->|Applied by| n193
  n383 -->|Applied by| n192
  n384 -->|Serves| n421
  n384 -->|Applied by| n207
  n384 -->|Applied by| n143
  n385 -->|Serves| n421
  n385 -->|Applied by| n193
  n385 -->|Applied by| n192
  n385 -->|Applied by| n211
  n385 -->|Applied by| n218
  n385 -->|Applied by| n205
  n386 -->|Serves| n424
  n386 -->|Applied by| n213
  n386 -->|Applied by| n193
  n386 -->|Applied by| n192
  n386 -->|Applied by| n215
  n386 -->|Applied by| n254
  n386 -->|Applied by| n119
  n387 -->|Serves| n424
  n387 -->|Applied by| n213
  n387 -->|Applied by| n205
  n387 -->|Applied by| n154
  n387 -->|Applied by| n147
  n387 -->|Applied by| n257
  n387 -->|Applied by| n256
  n388 -->|Serves| n414
  n388 -->|Applied by| n178
  n388 -->|Applied by| n769
  n389 -->|Serves| n421
  n389 -->|Applied by| n791
  n389 -->|Applied by| n231
  n389 -->|Applied by| n193
  n389 -->|Applied by| n28
  n389 -->|Applied by| n31
  n390 -->|Serves| n414
  n390 -->|Applied by| n205
  n390 -->|Applied by| n193
  n390 -->|Applied by| n213
  n391 -->|Serves| n421
  n391 -->|Applied by| n193
  n391 -->|Applied by| n799
  n392 -->|Serves| n421
  n392 -->|Applied by| n208
  n392 -->|Applied by| n191
  n393 -->|Serves| n414
  n393 -->|Applied by| n192
  n393 -->|Applied by| n202
  n393 -->|Applied by| n221
  n393 -->|Applied by| n41
  n394 -->|Serves| n424
  n394 -->|Applied by| n213
  n394 -->|Applied by| n154
  n394 -->|Applied by| n345
  n394 -->|Applied by| n346
  n394 -->|Applied by| n119
  n394 -->|Applied by| n205
  n394 -->|Applied by| n134
  n395 -->|Serves| n414
  n395 -->|Applied by| n318
  n395 -->|Applied by| n746
  n395 -->|Applied by| n712
  n395 -->|Applied by| n643
  n396 -->|Serves| n414
  n396 -->|Applied by| n35
  n396 -->|Applied by| n164
  n396 -->|Applied by| n158
  n396 -->|Applied by| n205
  n397 -->|Serves| n421
  n397 -->|Applied by| n193
  n397 -->|Applied by| n207
  n397 -->|Applied by| n143
  n398 -->|Serves| n414
  n398 -->|Applied by| n348
  n399 -->|Serves| n421
  n399 -->|Applied by| n193
  n400 -->|Serves| n414
  n400 -->|Applied by| n202
  n400 -->|Applied by| n193
  n401 -->|Serves| n414
  n401 -->|Applied by| n352
  n401 -->|Applied by| n355
  n401 -->|Applied by| n354
  n402 -->|Serves| n414
  n402 -->|Applied by| n223
  n402 -->|Applied by| n202
  n402 -->|Applied by| n193
  n403 -->|Serves| n424
  n403 -->|Applied by| n747
  n403 -->|Applied by| n743
  n403 -->|Applied by| n657
  n403 -->|Applied by| n656
  n404 -->|Serves| n414
  n404 -->|Applied by| n150
  n404 -->|Applied by| n144
  n404 -->|Applied by| n779
  n404 -->|Applied by| n784
  n404 -->|Applied by| n782
  n404 -->|Applied by| n693
  n404 -->|Applied by| n659
  n405 -->|Serves| n415
  n405 -->|Applied by| n334
  n405 -->|Applied by| n332
  n405 -->|Applied by| n319
  n405 -->|Applied by| n315
  n405 -->|Applied by| n363
  n405 -->|Applied by| n365
  n405 -->|Applied by| n307
  n405 -->|Applied by| n313
  n405 -->|Applied by| n605
  n405 -->|Applied by| n606
  n405 -->|Applied by| n612
  n405 -->|Applied by| n611
  n405 -->|Applied by| n609
  n405 -->|Applied by| n608
  n406 -->|Serves| n414
  n406 -->|Applied by| n119
  n406 -->|Applied by| n224
  n406 -->|Applied by| n621
  n406 -->|Applied by| n631
  n406 -->|Applied by| n638
  n407 -->|Serves| n415
  n407 -->|Applied by| n49
  n407 -->|Applied by| n306
  n407 -->|Applied by| n305
  n407 -->|Applied by| n366
  n407 -->|Applied by| n295
  n408 -->|Serves| n414
  n408 -->|Applied by| n193
  n408 -->|Applied by| n223
  n409 -->|Serves| n414
  n409 -->|Applied by| n205
  n409 -->|Applied by| n638
  n410 -->|Serves| n414
  n410 -->|Applied by| n205
  n410 -->|Applied by| n221
  n410 -->|Applied by| n213
  n411 -->|Serves| n421
  n411 -->|Applied by| n799
  n411 -->|Applied by| n791
  n411 -->|Applied by| n261
  n411 -->|Applied by| n263
  n411 -->|Applied by| n267
  n411 -->|Applied by| n271
  n411 -->|Applied by| n268
  n411 -->|Applied by| n260
  n411 -->|Applied by| n259
  n411 -->|Applied by| n269
  n411 -->|Applied by| n270
  n419 -->|Refines| n414
  n420 -->|Accepts| n419
  n425 -->|Releases| n48
  n426 -->|Releases| n48
  n426 -->|Assembled by| n593
  n427 -->|Releases| n48
  n427 -->|Assembled by| n603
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
  n436 -->|Assembled by| n435
  n437 -->|Releases| n48
  n437 -->|Assembled by| n426
  n438 -->|Releases| n48
  n438 -->|Assembled by| n436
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
  n447 -->|Assembled by| n446
  n448 -->|Releases| n48
  n448 -->|Assembled by| n437
  n449 -->|Releases| n48
  n449 -->|Assembled by| n447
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
  n458 -->|Assembled by| n457
  n459 -->|Releases| n48
  n459 -->|Assembled by| n448
  n460 -->|Releases| n48
  n460 -->|Assembled by| n458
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
  n469 -->|Assembled by| n468
  n470 -->|Releases| n48
  n470 -->|Assembled by| n459
  n471 -->|Releases| n48
  n471 -->|Assembled by| n469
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
  n480 -->|Assembled by| n479
  n481 -->|Releases| n48
  n481 -->|Assembled by| n470
  n482 -->|Releases| n48
  n482 -->|Assembled by| n480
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
  n491 -->|Assembled by| n490
  n492 -->|Releases| n48
  n492 -->|Assembled by| n481
  n493 -->|Releases| n48
  n493 -->|Assembled by| n491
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
  n502 -->|Assembled by| n501
  n503 -->|Releases| n48
  n503 -->|Assembled by| n492
  n504 -->|Releases| n48
  n504 -->|Assembled by| n502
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
  n513 -->|Assembled by| n512
  n514 -->|Releases| n48
  n514 -->|Assembled by| n503
  n515 -->|Releases| n48
  n515 -->|Assembled by| n514
  n516 -->|Releases| n48
  n516 -->|Assembled by| n425
  n517 -->|Releases| n48
  n517 -->|Assembled by| n515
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
  n526 -->|Assembled by| n525
  n527 -->|Releases| n48
  n527 -->|Assembled by| n516
  n528 -->|Releases| n48
  n528 -->|Assembled by| n526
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
  n537 -->|Assembled by| n536
  n538 -->|Releases| n48
  n538 -->|Assembled by| n527
  n539 -->|Releases| n48
  n539 -->|Assembled by| n537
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
  n548 -->|Assembled by| n547
  n549 -->|Releases| n48
  n549 -->|Assembled by| n538
  n550 -->|Releases| n48
  n550 -->|Assembled by| n548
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
  n559 -->|Assembled by| n558
  n560 -->|Releases| n48
  n560 -->|Assembled by| n549
  n561 -->|Releases| n48
  n561 -->|Assembled by| n559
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
  n570 -->|Assembled by| n569
  n571 -->|Releases| n48
  n571 -->|Assembled by| n560
  n572 -->|Releases| n48
  n572 -->|Assembled by| n570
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
  n581 -->|Assembled by| n580
  n582 -->|Releases| n48
  n582 -->|Assembled by| n571
  n583 -->|Releases| n48
  n583 -->|Assembled by| n581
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
  n592 -->|Assembled by| n591
  n593 -->|Releases| n48
  n593 -->|Assembled by| n582
  n594 -->|Releases| n48
  n594 -->|Assembled by| n592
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
  n603 -->|Releases| n48
  n603 -->|Assembled by| n602
  n604 -->|In| n47
  n604 -->|Serves| n415
  n605 -->|In| n29
  n605 -->|In| n47
  n605 -->|Serves| n415
  n606 -->|In| n29
  n606 -->|In| n47
  n606 -->|Serves| n415
  n607 -->|Serves| n414
  n607 -->|Applied by| n41
  n608 -->|In| n29
  n608 -->|In| n47
  n608 -->|Serves| n415
  n609 -->|In| n29
  n609 -->|In| n47
  n609 -->|Serves| n415
  n610 -->|Serves| n415
  n610 -->|Applied by| n605
  n610 -->|Applied by| n606
  n610 -->|Applied by| n612
  n610 -->|Applied by| n611
  n610 -->|Applied by| n609
  n610 -->|Applied by| n608
  n610 -->|Applied by| n604
  n611 -->|In| n29
  n611 -->|In| n47
  n611 -->|Serves| n415
  n612 -->|In| n29
  n612 -->|In| n47
  n612 -->|Serves| n415
  n613 -->|Verifies| n630
  n613 -->|Verifies| n645
  n613 -->|In| n47
  n613 -->|Depends on| n642
  n613 -->|Depends on| n629
  n613 -->|Depends on| n270
  n614 -->|Verifies| n191
  n614 -->|Verifies| n813
  n614 -->|In| n47
  n614 -->|Depends on| n193
  n614 -->|Depends on| n36
  n614 -->|Depends on| n191
  n614 -->|Depends on| n19
  n614 -->|Depends on| n615
  n614 -->|Depends on| n270
  n616 -->|Verifies| n193
  n616 -->|Verifies| n223
  n616 -->|Verifies| n191
  n616 -->|Verifies| n813
  n616 -->|In| n47
  n616 -->|Depends on| n193
  n616 -->|Depends on| n36
  n616 -->|Depends on| n191
  n616 -->|Depends on| n158
  n616 -->|Depends on| n617
  n616 -->|Depends on| n270
  n618 -->|Verifies| n52
  n618 -->|Verifies| n193
  n618 -->|Verifies| n218
  n618 -->|In| n47
  n618 -->|Depends on| n52
  n618 -->|Depends on| n619
  n618 -->|Depends on| n193
  n618 -->|Depends on| n36
  n618 -->|Depends on| n19
  n618 -->|Depends on| n270
  n620 -->|Verifies| n193
  n620 -->|In| n47
  n620 -->|Depends on| n193
  n620 -->|Depends on| n36
  n620 -->|Depends on| n34
  n620 -->|Depends on| n637
  n620 -->|Depends on| n270
  n621 -->|Verifies| n193
  n621 -->|Verifies| n213
  n621 -->|Verifies| n218
  n621 -->|Verifies| n223
  n621 -->|Verifies| n202
  n621 -->|Verifies| n350
  n621 -->|Verifies| n364
  n621 -->|Verifies| n362
  n621 -->|Verifies| n327
  n621 -->|Verifies| n333
  n621 -->|Verifies| n316
  n621 -->|Verifies| n351
  n621 -->|Verifies| n349
  n621 -->|Verifies| n303
  n621 -->|In| n47
  n621 -->|Depends on| n193
  n621 -->|Depends on| n36
  n621 -->|Depends on| n19
  n621 -->|Depends on| n626
  n621 -->|Depends on| n270
  n622 -->|Verifies| n368
  n622 -->|Verifies| n58
  n622 -->|In| n47
  n622 -->|Depends on| n20
  n622 -->|Depends on| n58
  n622 -->|Depends on| n60
  n622 -->|Depends on| n270
  n623 -->|Verifies| n190
  n623 -->|Verifies| n296
  n623 -->|In| n47
  n623 -->|Depends on| n190
  n623 -->|Depends on| n296
  n623 -->|Depends on| n624
  n623 -->|Depends on| n270
  n625 -->|Verifies| n194
  n625 -->|Verifies| n201
  n625 -->|Verifies| n199
  n625 -->|Verifies| n215
  n625 -->|Verifies| n212
  n625 -->|In| n47
  n625 -->|Depends on| n194
  n625 -->|Depends on| n201
  n625 -->|Depends on| n199
  n625 -->|Depends on| n215
  n625 -->|Depends on| n212
  n625 -->|Depends on| n641
  n625 -->|Depends on| n270
  n627 -->|Amends| n626
  n630 -->|Implements| n642
  n630 -->|Depends on| n629
  n631 -->|Verifies| n139
  n631 -->|Verifies| n192
  n631 -->|Verifies| n221
  n631 -->|Verifies| n208
  n631 -->|Verifies| n207
  n631 -->|Verifies| n357
  n631 -->|In| n47
  n631 -->|Depends on| n139
  n631 -->|Depends on| n628
  n631 -->|Depends on| n163
  n631 -->|Depends on| n22
  n631 -->|Depends on| n34
  n631 -->|Depends on| n36
  n631 -->|Depends on| n167
  n631 -->|Depends on| n270
  n633 -->|Amends| n632
  n634 -->|Verifies| n191
  n634 -->|Verifies| n813
  n634 -->|In| n47
  n634 -->|Depends on| n193
  n634 -->|Depends on| n36
  n634 -->|Depends on| n191
  n634 -->|Depends on| n19
  n634 -->|Depends on| n632
  n634 -->|Depends on| n158
  n634 -->|Depends on| n270
  n636 -->|Verifies| n203
  n636 -->|In| n47
  n636 -->|Depends on| n203
  n636 -->|Depends on| n635
  n636 -->|Depends on| n270
  n638 -->|Verifies| n205
  n638 -->|In| n47
  n638 -->|Depends on| n205
  n638 -->|Depends on| n193
  n638 -->|Depends on| n36
  n638 -->|Depends on| n19
  n638 -->|Depends on| n270
  n640 -->|Verifies| n193
  n640 -->|Verifies| n364
  n640 -->|In| n47
  n640 -->|Depends on| n193
  n640 -->|Depends on| n30
  n640 -->|Depends on| n36
  n640 -->|Depends on| n34
  n640 -->|Depends on| n639
  n640 -->|Depends on| n270
  n643 -->|Chooses| n645
  n643 -->|Chooses| n630
  n643 -->|In| n47
  n644 -->|Verifies| n193
  n644 -->|In| n47
  n644 -->|Depends on| n193
  n644 -->|Depends on| n36
  n644 -->|Depends on| n34
  n644 -->|Depends on| n24
  n644 -->|Depends on| n163
  n644 -->|Depends on| n784
  n644 -->|Depends on| n637
  n644 -->|Depends on| n261
  n644 -->|Depends on| n270
  n645 -->|Implements| n642
  n645 -->|Depends on| n629
  n647 -->|Verifies| n306
  n647 -->|Verifies| n305
  n647 -->|In| n47
  n647 -->|Depends on| n49
  n647 -->|Depends on| n306
  n647 -->|Depends on| n220
  n647 -->|Depends on| n646
  n647 -->|Depends on| n36
  n647 -->|Depends on| n34
  n647 -->|Depends on| n270
  n649 -->|Serves| n414
  n649 -->|Part of| n767
  n649 -->|Depends on| n36
  n649 -->|Depends on| n163
  n649 -->|Depends on| n167
  n649 -->|Depends on| n678
  n649 -->|Depends on| n665
  n649 -->|Depends on| n812
  n649 -->|Depends on| n748
  n650 -->|Verifies| n649
  n650 -->|In| n47
  n650 -->|Depends on| n649
  n650 -->|Depends on| n37
  n650 -->|Depends on| n167
  n650 -->|Depends on| n678
  n650 -->|Depends on| n651
  n650 -->|Depends on| n812
  n650 -->|Depends on| n270
  n652 -->|Serves| n414
  n652 -->|Applied by| n713
  n652 -->|Applied by| n768
  n653 -->|Serves| n414
  n653 -->|Part of| n767
  n653 -->|Depends on| n764
  n653 -->|Depends on| n683
  n653 -->|Depends on| n748
  n654 -->|Serves| n414
  n655 -->|Serves| n414
  n656 -->|In| n43
  n657 -->|In| n29
  n658 -->|Serves| n414
  n659 -->|Checks| n665
  n659 -->|Run by| n152
  n659 -->|Signed by| n690
  n660 -->|Checks| n665
  n660 -->|Run by| n127
  n660 -->|Signed by| n690
  n660 -->|Verifies| n308
  n660 -->|Verifies| n310
  n660 -->|Verifies| n309
  n660 -->|Verifies| n335
  n660 -->|Verifies| n336
  n660 -->|Verifies| n337
  n660 -->|Verifies| n358
  n660 -->|Verifies| n342
  n660 -->|Verifies| n340
  n660 -->|Verifies| n356
  n661 -->|Chooses| n711
  n661 -->|Chooses| n710
  n661 -->|Chooses| n705
  n661 -->|In| n29
  n661 -->|In| n43
  n661 -->|Serves| n414
  n662 -->|In| n29
  n662 -->|Serves| n414
  n663 -->|Signed by| n690
  n664 -->|Serves| n414
  n665 -->|Produced by| n48
  n666 -->|Serves| n414
  n667 -->|Serves| n414
  n668 -->|Its obligations| n667
  n668 -->|Its obligations| n681
  n668 -->|Its obligations| n654
  n668 -->|Its obligations| n658
  n668 -->|Its obligations| n655
  n668 -->|Its obligations| n666
  n668 -->|Its obligations| n664
  n669 -->|Depends on| n229
  n669 -->|Depends on| n22
  n669 -->|Depends on| n23
  n669 -->|Depends on| n34
  n669 -->|Depends on| n163
  n669 -->|Depends on| n162
  n669 -->|Depends on| n165
  n670 -->|Chooses| n669
  n670 -->|In| n29
  n670 -->|Serves| n414
  n671 -->|Serves| n414
  n671 -->|Part of| n767
  n671 -->|Depends on| n764
  n671 -->|Depends on| n716
  n671 -->|Depends on| n748
  n672 -->|Verifies| n731
  n672 -->|Verifies| n671
  n672 -->|Verifies| n716
  n672 -->|In| n47
  n672 -->|Depends on| n731
  n672 -->|Depends on| n671
  n672 -->|Depends on| n716
  n672 -->|Depends on| n764
  n672 -->|Depends on| n720
  n672 -->|Depends on| n748
  n672 -->|Depends on| n270
  n675 -->|Checks| n673
  n675 -->|Run by| n699
  n675 -->|Signed by| n690
  n677 -->|Serves| n414
  n679 -->|Ships| n762
  n679 -->|Requires| n682
  n679 -->|Requires| n722
  n679 -->|Requires| n680
  n679 -->|Programs assembled for| n29
  n679 -->|Follows the policy| n692
  n680 -->|Signed by| n690
  n681 -->|Serves| n414
  n682 -->|Signed by| n690
  n682 -->|Verifies| n704
  n684 -->|Amends| n683
  n685 -->|Amends| n683
  n686 -->|Amends| n683
  n686 -->|Replaces| n685
  n687 -->|Amends| n683
  n687 -->|Replaces| n686
  n688 -->|Amends| n683
  n688 -->|Replaces| n687
  n689 -->|Amends| n683
  n689 -->|Replaces| n688
  n691 -->|Serves| n414
  n691 -->|Applied by| n714
  n692 -->|Its obligations| n667
  n692 -->|Its obligations| n655
  n692 -->|Its obligations| n761
  n693 -->|Ships| n665
  n693 -->|Ships| n673
  n693 -->|Requires| n663
  n693 -->|Deployed by| n119
  n693 -->|Programs assembled for| n29
  n693 -->|Follows the policy| n668
  n695 -->|Runs elsewhere| n697
  n695 -->|Its writer's settings| n694
  n696 -->|Serves| n414
  n696 -->|Applied by| n713
  n696 -->|Applied by| n753
  n696 -->|Applied by| n758
  n696 -->|Applied by| n760
  n697 -->|Ships| n762
  n697 -->|Programs assembled for| n29
  n698 -->|Verifies| n699
  n698 -->|Verifies| n677
  n698 -->|In| n47
  n698 -->|Depends on| n699
  n698 -->|Depends on| n673
  n698 -->|Depends on| n677
  n698 -->|Depends on| n748
  n698 -->|Depends on| n676
  n698 -->|Depends on| n270
  n699 -->|Serves| n414
  n699 -->|Part of| n767
  n699 -->|Depends on| n673
  n699 -->|Depends on| n266
  n699 -->|Depends on| n677
  n699 -->|Depends on| n674
  n699 -->|Depends on| n748
  n700 -->|Verifies| n711
  n700 -->|Verifies| n710
  n700 -->|Verifies| n713
  n700 -->|In| n47
  n700 -->|Depends on| n751
  n700 -->|Depends on| n768
  n700 -->|Depends on| n764
  n700 -->|Depends on| n683
  n700 -->|Depends on| n733
  n700 -->|Depends on| n163
  n700 -->|Depends on| n167
  n700 -->|Depends on| n359
  n700 -->|Depends on| n270
  n701 -->|Verifies| n709
  n701 -->|In| n47
  n701 -->|Depends on| n764
  n701 -->|Depends on| n683
  n701 -->|Depends on| n163
  n701 -->|Depends on| n270
  n702 -->|In| n29
  n702 -->|In| n47
  n702 -->|Serves| n414
  n704 -->|Depends on| n703
  n705 -->|Serves| n414
  n705 -->|Depends on| n706
  n705 -->|Depends on| n690
  n705 -->|Depends on| n648
  n705 -->|Depends on| n748
  n707 -->|Serves| n414
  n707 -->|Applied by| n702
  n707 -->|Applied by| n708
  n708 -->|Chooses| n709
  n708 -->|In| n29
  n708 -->|Serves| n414
  n709 -->|Serves| n414
  n709 -->|Depends on| n764
  n709 -->|Depends on| n683
  n709 -->|Depends on| n163
  n710 -->|Serves| n414
  n710 -->|Depends on| n163
  n710 -->|Depends on| n165
  n710 -->|Depends on| n167
  n710 -->|Depends on| n168
  n710 -->|Depends on| n359
  n710 -->|Depends on| n733
  n711 -->|Serves| n414
  n711 -->|Depends on| n764
  n711 -->|Depends on| n683
  n711 -->|Depends on| n163
  n711 -->|Depends on| n733
  n712 -->|Chooses| n711
  n712 -->|Chooses| n710
  n712 -->|Chooses| n713
  n712 -->|Chooses| n709
  n712 -->|Chooses| n705
  n712 -->|In| n47
  n713 -->|Serves| n414
  n713 -->|Depends on| n751
  n713 -->|Depends on| n768
  n713 -->|Depends on| n733
  n713 -->|Depends on| n163
  n713 -->|Depends on| n167
  n714 -->|In| n29
  n714 -->|In| n43
  n715 -->|Serves| n414
  n715 -->|Applied by| n718
  n715 -->|Applied by| n717
  n715 -->|Applied by| n716
  n716 -->|Serves| n414
  n716 -->|Depends on| n690
  n716 -->|Depends on| n744
  n717 -->|In| n47
  n718 -->|In| n29
  n719 -->|Run by| n731
  n719 -->|Signed by| n690
  n721 -->|Requires| n719
  n721 -->|Deployed by| n671
  n721 -->|Programs assembled for| n29
  n721 -->|Follows the policy| n749
  n722 -->|Signed by| n690
  n723 -->|Removes| n694
  n724 -->|Removes| n726
  n725 -->|Serves| n414
  n725 -->|Applied by| n670
  n727 -->|Runs elsewhere| n679
  n727 -->|Its writer's settings| n726
  n728 -->|Serves| n421
  n728 -->|Implements| n39
  n728 -->|Depends on| n733
  n728 -->|Depends on| n34
  n729 -->|Chooses| n728
  n729 -->|In| n29
  n729 -->|In| n47
  n729 -->|Serves| n421
  n730 -->|Serves| n421
  n730 -->|Applied by| n729
  n731 -->|Serves| n414
  n731 -->|Part of| n767
  n731 -->|Depends on| n764
  n731 -->|Depends on| n716
  n731 -->|Depends on| n748
  n732 -->|Serves| n414
  n732 -->|Part of| n767
  n732 -->|Depends on| n764
  n732 -->|Depends on| n683
  n732 -->|Depends on| n748
  n734 -->|Amends| n733
  n735 -->|Amends| n733
  n735 -->|Replaces| n734
  n736 -->|Amends| n733
  n736 -->|Replaces| n735
  n737 -->|Amends| n733
  n737 -->|Replaces| n736
  n738 -->|Amends| n733
  n738 -->|Replaces| n737
  n739 -->|Amends| n733
  n739 -->|Replaces| n738
  n740 -->|Run by| n732
  n740 -->|Signed by| n690
  n742 -->|Requires| n740
  n742 -->|Deployed by| n653
  n742 -->|Programs assembled for| n29
  n742 -->|Follows the policy| n749
  n743 -->|In| n29
  n743 -->|In| n43
  n745 -->|Ships| n727
  n745 -->|Ships| n760
  n745 -->|Ships| n695
  n746 -->|In| n47
  n747 -->|In| n29
  n747 -->|In| n43
  n748 -->|Written in| n266
  n749 -->|Its obligations| n667
  n749 -->|Its obligations| n655
  n749 -->|Its obligations| n664
  n750 -->|Verifies| n732
  n750 -->|Verifies| n653
  n750 -->|In| n47
  n750 -->|Depends on| n732
  n750 -->|Depends on| n653
  n750 -->|Depends on| n764
  n750 -->|Depends on| n683
  n750 -->|Depends on| n741
  n750 -->|Depends on| n748
  n750 -->|Depends on| n270
  n752 -->|Its obligations| n655
  n753 -->|Chooses| n713
  n753 -->|In| n29
  n753 -->|Serves| n414
  n755 -->|Amends| n754
  n756 -->|Amends| n754
  n756 -->|Replaces| n755
  n757 -->|Amends| n754
  n757 -->|Replaces| n756
  n758 -->|Ships| n751
  n758 -->|Programs assembled for| n29
  n758 -->|Follows the policy| n752
  n760 -->|Runs elsewhere| n758
  n760 -->|Its writer's settings| n754
  n760 -->|Makes available, once shipped| n751
  n761 -->|Serves| n421
  n763 -->|Serves| n414
  n763 -->|Applied by| n669
  n763 -->|Applied by| n670
  n763 -->|Applied by| n694
  n765 -->|Amends| n764
  n766 -->|Verifies| n705
  n766 -->|In| n47
  n766 -->|Depends on| n706
  n766 -->|Depends on| n690
  n766 -->|Depends on| n648
  n766 -->|Depends on| n748
  n766 -->|Depends on| n270
  n767 -->|Deployed in| n29
  n769 -->|Chooses| n704
  n769 -->|In| n29
  n769 -->|In| n43
  n770 -->|In| n29
  n770 -->|In| n47
  n770 -->|Serves| n414
  n771 -->|In| n29
  n771 -->|Serves| n414
  n772 -->|Serves| n414
  n772 -->|Depends on| n163
  n772 -->|Depends on| n773
  n772 -->|Depends on| n22
  n772 -->|Depends on| n34
  n772 -->|Depends on| n260
  n774 -->|In| n47
  n774 -->|Serves| n414
  n775 -->|In| n29
  n775 -->|Serves| n414
  n776 -->|In| n29
  n776 -->|Serves| n414
  n778 -->|Serves| n414
  n778 -->|Depends on| n167
  n779 -->|Serves| n414
  n779 -->|Depends on| n163
  n779 -->|Depends on| n784
  n779 -->|Depends on| n22
  n779 -->|Depends on| n34
  n779 -->|Depends on| n25
  n779 -->|Depends on| n199
  n780 -->|In| n47
  n780 -->|Serves| n414
  n781 -->|Serves| n414
  n781 -->|Depends on| n167
  n781 -->|Depends on| n213
  n781 -->|Depends on| n209
  n781 -->|Depends on| n163
  n781 -->|Depends on| n22
  n781 -->|Depends on| n34
  n782 -->|Refines| n414
  n783 -->|Accepts| n782
  n791 -->|Serves| n414
  n791 -->|Depends on| n164
  n791 -->|Depends on| n263
  n795 -->|Written in| n266
  n796 -->|Serves| n414
  n796 -->|Applied by| n799
  n796 -->|Applied by| n44
  n797 -->|Serves| n414
  n797 -->|Applied by| n799
  n797 -->|Applied by| n791
  n797 -->|Applied by| n44
  n798 -->|In| n29
  n798 -->|In| n47
  n798 -->|Serves| n414
  n799 -->|Serves| n414
  n799 -->|Serves| n421
  n799 -->|Depends on| n44
  n799 -->|Depends on| n792
  n799 -->|Depends on| n795
  n799 -->|Depends on| n793
  n799 -->|Depends on| n794
  n799 -->|Depends on| n787
  n799 -->|Depends on| n22
  n799 -->|Depends on| n26
  n799 -->|Depends on| n40
  n799 -->|Depends on| n163
  n799 -->|Depends on| n34
  n799 -->|Depends on| n25
  n800 -->|Defined by| n803
  n800 -->|Read in| n806
  n800 -->|Depends on| n803
  n801 -->|Defined by| n803
  n801 -->|Read in| n806
  n801 -->|Depends on| n803
  n802 -->|Defined by| n803
  n802 -->|Read in| n806
  n802 -->|Depends on| n803
  n802 -->|Depends on| n806
  n804 -->|Defined by| n803
  n804 -->|Read in| n806
  n804 -->|Depends on| n803
  n804 -->|Depends on| n802
  n805 -->|Defined by| n803
  n805 -->|Read in| n806
  n805 -->|Depends on| n803
  n805 -->|Depends on| n809
  n805 -->|Depends on| n802
  n806 -->|Defined by| n803
  n806 -->|Read by| n799
  n806 -->|Uses| n280
  n807 -->|Serves| n414
  n807 -->|Depends on| n810
  n807 -->|Depends on| n803
  n807 -->|Depends on| n808
  n807 -->|Depends on| n263
  n811 -->|Serves| n414
  n811 -->|Depends on| n803
  n811 -->|Depends on| n809
  n811 -->|Depends on| n163
  n811 -->|Depends on| n801
  n811 -->|Depends on| n802
  n811 -->|Depends on| n804
  n811 -->|Depends on| n800
  n811 -->|Depends on| n805
  n811 -->|Depends on| n34
  n811 -->|Depends on| n35
  n811 -->|Depends on| n263
  n813 -->|Serves| n414
  n813 -->|Depends on| n158
  n813 -->|Depends on| n812
  n813 -->|Depends on| n166
  n813 -->|Depends on| n168
  n813 -->|Depends on| n34
  n813 -->|Depends on| n35
  n813 -->|Depends on| n263
  n40 -.->|Depends on| n42
  n41 -.->|Depends on| n35
  n790 -.->|Depends on| n792
  n685 -.-|Overlaps| n686
  n685 -.-|Overlaps| n687
  n685 -.-|Overlaps| n688
  n685 -.-|Overlaps| n689
  n686 -.-|Overlaps| n687
  n686 -.-|Overlaps| n688
  n686 -.-|Overlaps| n689
  n687 -.-|Overlaps| n688
  n687 -.-|Overlaps| n689
  n688 -.-|Overlaps| n689
  n734 -.-|Overlaps| n735
  n734 -.-|Overlaps| n736
  n734 -.-|Overlaps| n737
  n734 -.-|Overlaps| n738
  n734 -.-|Overlaps| n739
  n735 -.-|Overlaps| n736
  n735 -.-|Overlaps| n737
  n735 -.-|Overlaps| n738
  n735 -.-|Overlaps| n739
  n736 -.-|Overlaps| n737
  n736 -.-|Overlaps| n738
  n736 -.-|Overlaps| n739
  n737 -.-|Overlaps| n738
  n737 -.-|Overlaps| n739
  n738 -.-|Overlaps| n739
  n755 -.-|Overlaps| n756
  n755 -.-|Overlaps| n757
  n756 -.-|Overlaps| n757
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n0,n1,n2,n3,n4,n5,n6,n7,n8,n9,n10,n11,n12,n13,n14,n15,n108,n109,n160,n627,n633,n684,n685,n686,n687,n688,n689,n723,n724,n734,n735,n736,n737,n738,n739,n755,n756,n757,n759,n765 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
