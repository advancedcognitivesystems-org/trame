# Layers

*The graph in force on 25 December 2026, ordered by distance to the goals.*

```mermaid
flowchart TB
  subgraph access["Standard library · Access"]
    n0["Anyone<br/><small>Audience</small>"]:::neutral
    n1["The decision that an entry point says who may call it, with the family that proves it<br/><small>Repeal</small>"]:::neutral
    n2["The caller kept in memory<br/><small>Function</small>"]:::held
    n3["The caller of the request<br/><small>Implementation</small>"]:::neutral
    n4["Each caller is kept to their own records<br/><small>Architecture decision</small>"]:::held
    n5["Who calls<br/><small>Port</small>"]:::neutral
    n6["The operators<br/><small>Audience</small>"]:::neutral
    n7["The system<br/><small>Audience</small>"]:::neutral
  end
  subgraph algebra["Standard library · Algebra"]
    n8["Counts<br/><small>Algebraic structure</small>"]:::held
    n9["Sequences<br/><small>Algebraic structure</small>"]:::held
    n10["Texts<br/><small>Algebraic structure</small>"]:::held
    n11["Types of values<br/><small>Algebraic structure</small>"]:::held
  end
  subgraph algorithms["Standard library · Algorithms"]
    n12["Depth-first search<br/><small>Standard</small>"]:::neutral
    n13["Mulberry32<br/><small>Standard</small>"]:::neutral
    n14["Multiplicative hashing<br/><small>Standard</small>"]:::neutral
    n15["Seeded draws<br/><small>Function</small>"]:::held
    n16["SHA-256<br/><small>Standard</small>"]:::neutral
  end
  subgraph commands["Standard library · Commands"]
    n17["Bring a run back<br/><small>Entry point</small>"]:::held
    n18["How runs are brought back<br/><small>Port</small>"]:::neutral
    n19["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
    n20["What the library's commands say<br/><small>Message catalog</small>"]:::neutral
    n21["The library's commands<br/><small>Component</small>"]:::neutral
    n22["Make the repository's site<br/><small>Entry point</small>"]:::held
    n23["Merge a pull request<br/><small>Entry point</small>"]:::held
    n24["Open a pull request<br/><small>Entry point</small>"]:::held
    n25["Propagate<br/><small>Entry point</small>"]:::held
    n26["How a version is carried<br/><small>Port</small>"]:::neutral
    n27["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n28["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n29["ECMAScript<br/><small>Standard</small>"]:::neutral
    n30["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n31["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n32["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n33["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n34["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n35["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n36["Evidence kept in memory<br/><small>Function</small>"]:::held
    n37["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n38["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n39["Reading a language<br/><small>Port</small>"]:::neutral
    n40["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n41["The project's evidence<br/><small>Port</small>"]:::neutral
    n42["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n43["The project of a scenario<br/><small>Port</small>"]:::neutral
    n44["Read by the engine<br/><small>Implementation</small>"]:::held
    n45["Trame references<br/><small>Standard</small>"]:::neutral
    n46["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n47["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n48["CSS<br/><small>Standard</small>"]:::neutral
    n49["HTML<br/><small>Standard</small>"]:::neutral
    n50["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n51["Bash scripts<br/><small>Standard</small>"]:::neutral
    n52["Bash<br/><small>Language</small>"]:::held
    n53["CSS style sheets<br/><small>Language</small>"]:::held
    n54["HTML markup<br/><small>Language</small>"]:::held
    n55["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n56["TypeScript<br/><small>Language</small>"]:::held
    n57["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n58["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n59["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n60["YAML<br/><small>Standard</small>"]:::neutral
    n61["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n62["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n63["Language tags<br/><small>Standard</small>"]:::neutral
    n64["Ratio<br/><small>Quantity</small>"]:::neutral
    n65["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n66["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n67["Time<br/><small>Quantity</small>"]:::neutral
    n68["Units of measure<br/><small>Standard</small>"]:::neutral
    n69["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n70["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n71["The judgment<br/><small>Package</small>"]:::neutral
    n72["Trame<br/><small>Package</small>"]:::neutral
    n73["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n74["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n75["Adapter<br/><small>Design pattern</small>"]:::held
    n76["Bridge<br/><small>Design pattern</small>"]:::held
    n77["Command<br/><small>Design pattern</small>"]:::held
    n78["Plugin<br/><small>Design pattern</small>"]:::held
    n79["Repository<br/><small>Design pattern</small>"]:::neutral
    n80["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n81["Animation frames<br/><small>Port</small>"]:::neutral
    n82["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n83["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n84["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n85["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n86["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n87["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n88["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n89["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n90["Languages of the device<br/><small>Port</small>"]:::neutral
    n91["Frames turned by hand<br/><small>Function</small>"]:::held
    n92["Preferences kept in memory<br/><small>Function</small>"]:::held
    n93["Loading of a page<br/><small>Port</small>"]:::neutral
    n94["Preferences<br/><small>Port</small>"]:::neutral
    n95["Screen kept awake<br/><small>Port</small>"]:::neutral
    n96["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n97["What was said<br/><small>Port</small>"]:::neutral
    n98["Speech<br/><small>Port</small>"]:::neutral
    n99["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n100["Time turned by hand<br/><small>Port</small>"]:::neutral
    n101["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n102["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n103["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n104["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n105["Known designs, named<br/><small>Goal</small>"]:::neutral
    n106["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n107["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n108["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n109["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n110["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n111["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n112["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n113["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n114["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n122["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n128["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n129["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n130["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n138["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n147["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n151["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n155["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n161["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n176["The automatic merge<br/><small>Port</small>"]:::neutral
    n177["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n178["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n179["The branches<br/><small>Port</small>"]:::neutral
    n180["Branches kept in memory<br/><small>Function</small>"]:::held
    n181["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n182["An environment compared with its settings<br/><small>Function</small>"]:::held
    n183["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n184["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n185["Git's branches<br/><small>Implementation</small>"]:::neutral
    n186["Git's command line<br/><small>Standard</small>"]:::neutral
    n187["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n188["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n189["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n190["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n191["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n192["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n193["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n194["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n195["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n196["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n197["A project's history on GitHub<br/><small>Function</small>"]:::held
    n198["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n199["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n200["Merged by a person<br/><small>Function</small>"]:::held
    n201["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n202["Merged when it holds<br/><small>Function</small>"]:::held
    n203["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n204["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n205["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n206["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n207["Pull requests<br/><small>Port</small>"]:::neutral
    n208["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n209["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n210["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n211["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n212["A repository compared with its settings<br/><small>Function</small>"]:::held
    n213["A repository kept in memory<br/><small>Function</small>"]:::held
    n214["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n215["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n216["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n217["The runs of a repository<br/><small>Port</small>"]:::neutral
    n218["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n219["Runs kept in memory<br/><small>Function</small>"]:::held
    n220["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n221["A clock stopped<br/><small>Function</small>"]:::held
    n222["Serving HTTP<br/><small>Port</small>"]:::neutral
    n223["Lines kept<br/><small>Function</small>"]:::held
    n224["The lines printed<br/><small>Port</small>"]:::neutral
    n225["Printing as it goes<br/><small>Port</small>"]:::neutral
    n226["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n227["The machine's timers<br/><small>Implementation</small>"]:::held
    n228["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n229["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n230["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n231["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n232["A server in memory<br/><small>Function</small>"]:::held
    n233["The server asked<br/><small>Port</small>"]:::neutral
    n234["The standard output<br/><small>Implementation</small>"]:::neutral
    n235["The clock<br/><small>Port</small>"]:::neutral
    n236["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n237["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n238["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n239["The device, in memory<br/><small>Scenario</small>"]:::held
    n240["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n241["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n242["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n243["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n244["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n245["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n246["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n247["In memory<br/><small>Technical choice</small>"]:::held
    n248["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n249["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n250["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n251["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n252["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n253["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n254["Merged by a person<br/><small>Environment</small>"]:::neutral
    n255["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n256["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n257["Documents without a format<br/><small>Scenario</small>"]:::held
    n258["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n259["A pull request opened<br/><small>Scenario</small>"]:::held
    n260["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n261["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n262["Running, in memory<br/><small>Scenario</small>"]:::held
    n263["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n264["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n265["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n266["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n267["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n268["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n269["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n270["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n271["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n272["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n273["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n274["A site made from its projects<br/><small>Scenario</small>"]:::held
    n275["Test<br/><small>Environment</small>"]:::neutral
    n276["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n277["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n278["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n279["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n280["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n281["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n282["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n283["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n284["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n285["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n286["The next version<br/><small>Shipment</small>"]:::held
    n287["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n288["The npm workflow<br/><small>Artefact</small>"]:::held
    n289["On npm<br/><small>Shipment</small>"]:::held
    n290["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n291["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n292["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n293["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n294["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n295["Its rules held<br/><small>Obligation</small>"]:::neutral
    n296["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n297["What it states, published<br/><small>Obligation</small>"]:::neutral
    n298["The standard library<br/><small>Artefact</small>"]:::held
    n299["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n300["Exit status<br/><small>Standard</small>"]:::neutral
    n301["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n302["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n303["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n304["Node.js events<br/><small>Standard</small>"]:::neutral
    n305["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n306["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n307["npm's command line<br/><small>Standard</small>"]:::neutral
    n308["npm's manifest<br/><small>Standard</small>"]:::neutral
    n309["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n310["Browser<br/><small>Environment</small>"]:::neutral
    n311["commands<br/><small>Package</small>"]:::neutral
    n312["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n313["documents<br/><small>Package</small>"]:::neutral
    n314["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n315["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n316["Local<br/><small>Environment</small>"]:::neutral
    n317["npm<br/><small>Package</small>"]:::neutral
    n318["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n319["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n320["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n321["Positions in a file<br/><small>Standard</small>"]:::neutral
    n322["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n323["JSON formatting<br/><small>Decision</small>"]:::neutral
    n324["Text file<br/><small>Standard</small>"]:::neutral
    n325["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n326["Formats of an answer<br/><small>Port</small>"]:::neutral
    n327["Documents in JSON<br/><small>Function</small>"]:::held
    n328["A browser kept in memory<br/><small>Function</small>"]:::held
    n329["Browser script<br/><small>Port</small>"]:::neutral
    n330["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n331["A command's line, read<br/><small>Function</small>"]:::held
    n332["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n333["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n334["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n335["Project files<br/><small>Port</small>"]:::neutral
    n336["Files kept in memory<br/><small>Function</small>"]:::held
    n337["Files written<br/><small>Port</small>"]:::neutral
    n338["Headless browser<br/><small>Port</small>"]:::neutral
    n339["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n340["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n341["Long options<br/><small>Standard</small>"]:::neutral
    n342["The machine's files<br/><small>Implementation</small>"]:::neutral
    n343["What the machine must also have<br/><small>Port</small>"]:::neutral
    n344["Node's command line<br/><small>Implementation</small>"]:::neutral
    n345["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n346["The sources of each origin<br/><small>Port</small>"]:::neutral
    n347["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n348["Where a package comes from<br/><small>Port</small>"]:::neutral
    n349["Playwright's API<br/><small>Standard</small>"]:::neutral
    n350["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n351["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n352["Playwright<br/><small>Package</small>"]:::held
    n353["Commands of a program<br/><small>Port</small>"]:::neutral
    n354["Programs run<br/><small>Port</small>"]:::neutral
    n355["Programs run in memory<br/><small>Function</small>"]:::held
    n356["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n357["What repairs a project<br/><small>Port</small>"]:::neutral
    n358["The options of every command<br/><small>Decision</small>"]:::neutral
    n359["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n360["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n361["List on several lines<br/><small>Syntax element</small>"]:::held
    n362["Type assertion<br/><small>Syntax element</small>"]:::held
    n363["Assignment<br/><small>Syntax element</small>"]:::held
    n364["Async function of a block<br/><small>Syntax element</small>"]:::held
    n365["Waiting<br/><small>Syntax element</small>"]:::held
    n366["Call<br/><small>Syntax element</small>"]:::held
    n367["Constant<br/><small>Syntax element</small>"]:::held
    n368["Default import<br/><small>Syntax element</small>"]:::held
    n369["Documentation comment<br/><small>Syntax element</small>"]:::held
    n370["Export<br/><small>Syntax element</small>"]:::held
    n371["Condition<br/><small>Syntax element</small>"]:::held
    n372["List on one line<br/><small>Syntax element</small>"]:::held
    n373["Comment<br/><small>Syntax element</small>"]:::held
    n374["Property access<br/><small>Syntax element</small>"]:::held
    n375["Title of a module<br/><small>Syntax element</small>"]:::held
    n376["Import of names<br/><small>Syntax element</small>"]:::held
    n377["Object on several lines<br/><small>Syntax element</small>"]:::held
    n378["Object<br/><small>Syntax element</small>"]:::held
    n379["Object type<br/><small>Syntax element</small>"]:::held
    n380["Optional property access<br/><small>Syntax element</small>"]:::held
    n381["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n382["Group<br/><small>Syntax element</small>"]:::held
    n383["Property<br/><small>Syntax element</small>"]:::held
    n384["Strict inequality<br/><small>Syntax element</small>"]:::held
    n385["Text<br/><small>Syntax element</small>"]:::held
    n386["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n387["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n388["CSSOM View<br/><small>Standard</small>"]:::neutral
    n389["HTTP<br/><small>Standard</small>"]:::neutral
    n390["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n391["Media types<br/><small>Standard</small>"]:::neutral
    n392["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n393["Server-sent events<br/><small>Standard</small>"]:::neutral
    n394["UI events<br/><small>Standard</small>"]:::neutral
    n395["URI<br/><small>Standard</small>"]:::neutral
    n396["Web Audio API<br/><small>Standard</small>"]:::neutral
    n397["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n102
  n2 -->|Serves| n102
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n102
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n102
  n7 -->|Serves| n102
  n8 -->|Serves| n107
  n9 -->|Serves| n107
  n9 -->|Depends on| n29
  n9 -->|Depends on| n8
  n10 -->|Serves| n107
  n10 -->|Depends on| n9
  n11 -->|Serves| n107
  n11 -->|Depends on| n31
  n12 -->|Serves| n104
  n13 -->|Serves| n104
  n14 -->|Serves| n104
  n15 -->|Serves| n107
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n29
  n15 -->|Depends on| n8
  n16 -->|Serves| n104
  n17 -->|Serves| n103
  n17 -->|Part of| n21
  n17 -->|For| n6
  n17 -->|Depends on| n18
  n17 -->|Depends on| n217
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n300
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n309
  n19 -->|Serves| n103
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n77
  n20 -->|Written in| n330
  n21 -->|Depends on| n353
  n22 -->|Serves| n103
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n335
  n22 -->|Depends on| n354
  n22 -->|Depends on| n192
  n22 -->|Depends on| n20
  n22 -->|Depends on| n300
  n22 -->|Depends on| n309
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n103
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n179
  n23 -->|Depends on| n207
  n23 -->|Depends on| n20
  n23 -->|Depends on| n300
  n23 -->|Depends on| n8
  n23 -->|Depends on| n309
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n103
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n179
  n24 -->|Depends on| n207
  n24 -->|Depends on| n204
  n24 -->|Depends on| n20
  n24 -->|Depends on| n300
  n24 -->|Depends on| n8
  n24 -->|Depends on| n309
  n24 -->|Depends on| n10
  n25 -->|Serves| n103
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n335
  n25 -->|Depends on| n354
  n25 -->|Depends on| n20
  n25 -->|Depends on| n300
  n25 -->|Depends on| n9
  n25 -->|Depends on| n309
  n25 -->|Depends on| n10
  n29 -->|Serves| n104
  n30 -->|Serves| n104
  n31 -->|Serves| n104
  n32 -->|Serves| n104
  n33 -->|Serves| n104
  n34 -->|Serves| n106
  n34 -->|Applied by| n46
  n34 -->|Applied by| n43
  n34 -->|Applied by| n42
  n34 -->|Applied by| n40
  n34 -->|Applied by| n41
  n34 -->|Applied by| n37
  n34 -->|Applied by| n38
  n34 -->|Applied by| n36
  n34 -->|Applied by| n39
  n34 -->|Applied by| n44
  n35 -->|Written in| n330
  n36 -->|Serves| n106
  n36 -->|Implements| n41
  n36 -->|Implements| n38
  n36 -->|Depends on| n8
  n37 -->|Implements| n41
  n37 -->|Depends on| n35
  n40 -->|Implements| n46
  n40 -->|Depends on| n43
  n40 -->|Depends on| n35
  n42 -->|Implements| n46
  n42 -->|Depends on| n35
  n44 -->|Implements| n39
  n44 -->|Depends on| n35
  n45 -->|Serves| n104
  n47 -->|Serves| n104
  n48 -->|Serves| n104
  n49 -->|Serves| n104
  n50 -->|Serves| n104
  n51 -->|Serves| n104
  n52 -->|Defined by| n51
  n52 -->|Queries written in| n55
  n52 -->|Read by| n39
  n53 -->|Defined by| n48
  n53 -->|Queries written in| n55
  n53 -->|Read by| n39
  n54 -->|Defined by| n49
  n54 -->|Queries written in| n55
  n54 -->|Read by| n39
  n56 -->|Defined by| n29
  n56 -->|Queries written in| n55
  n56 -->|Read by| n39
  n56 -->|Watches the globals| n59
  n57 -->|Serves| n104
  n58 -->|Serves| n104
  n60 -->|Serves| n104
  n61 -->|Defined by| n60
  n61 -->|Queries written in| n55
  n61 -->|Read by| n39
  n62 -->|Serves| n104
  n63 -->|Serves| n104
  n64 -->|Written with| n69
  n64 -->|Serves| n104
  n65 -->|Serves| n104
  n67 -->|Written with| n69
  n67 -->|Serves| n104
  n68 -->|Serves| n104
  n69 -->|Written in| n66
  n70 -->|Serves| n109
  n71 -->|Serves| n109
  n72 -->|Serves| n106
  n73 -->|Serves| n109
  n74 -->|Serves| n105
  n75 -->|Serves| n105
  n76 -->|Serves| n105
  n77 -->|Serves| n105
  n78 -->|Serves| n105
  n79 -->|Serves| n105
  n80 -->|Serves| n105
  n82 -->|Implements| n95
  n82 -->|Implements| n96
  n83 -->|Implements| n81
  n83 -->|Depends on| n67
  n84 -->|Implements| n90
  n85 -->|Implements| n93
  n85 -->|Depends on| n394
  n86 -->|Implements| n94
  n87 -->|Implements| n98
  n87 -->|Depends on| n63
  n87 -->|Depends on| n397
  n88 -->|Implements| n95
  n88 -->|Depends on| n392
  n89 -->|Serves| n106
  n89 -->|Applied by| n94
  n89 -->|Applied by| n86
  n89 -->|Applied by| n92
  n89 -->|Applied by| n90
  n89 -->|Applied by| n84
  n89 -->|Applied by| n98
  n89 -->|Applied by| n87
  n89 -->|Applied by| n101
  n89 -->|Applied by| n97
  n89 -->|Applied by| n95
  n89 -->|Applied by| n88
  n89 -->|Applied by| n82
  n89 -->|Applied by| n96
  n89 -->|Applied by| n81
  n89 -->|Applied by| n83
  n89 -->|Applied by| n91
  n89 -->|Applied by| n100
  n91 -->|Implements| n81
  n91 -->|Implements| n100
  n91 -->|Depends on| n8
  n92 -->|Implements| n94
  n99 -->|Serves| n106
  n99 -->|Applied by| n93
  n99 -->|Applied by| n85
  n101 -->|Implements| n98
  n101 -->|Implements| n97
  n110 -->|Serves| n104
  n110 -->|Serves| n105
  n110 -->|Serves| n106
  n110 -->|Serves| n107
  n111 -->|Serves| n104
  n111 -->|Serves| n105
  n111 -->|Serves| n106
  n111 -->|Serves| n107
  n111 -->|Serves| n108
  n112 -->|Serves| n104
  n112 -->|Serves| n105
  n112 -->|Serves| n106
  n112 -->|Serves| n107
  n112 -->|Serves| n108
  n113 -->|Serves| n104
  n113 -->|Serves| n105
  n113 -->|Serves| n106
  n113 -->|Serves| n107
  n113 -->|Serves| n108
  n114 -->|Serves| n104
  n114 -->|Serves| n105
  n114 -->|Serves| n106
  n114 -->|Serves| n107
  n114 -->|Serves| n108
  n115 -->|Serves| n104
  n115 -->|Serves| n105
  n115 -->|Serves| n106
  n115 -->|Serves| n107
  n115 -->|Serves| n108
  n116 -->|Serves| n104
  n116 -->|Serves| n105
  n116 -->|Serves| n106
  n116 -->|Serves| n107
  n116 -->|Serves| n108
  n117 -->|Serves| n104
  n117 -->|Serves| n105
  n117 -->|Serves| n106
  n117 -->|Serves| n107
  n117 -->|Serves| n108
  n118 -->|Serves| n104
  n118 -->|Serves| n105
  n118 -->|Serves| n106
  n118 -->|Serves| n107
  n118 -->|Serves| n108
  n118 -->|Serves| n109
  n119 -->|Serves| n104
  n119 -->|Serves| n105
  n119 -->|Serves| n106
  n119 -->|Serves| n107
  n119 -->|Serves| n108
  n119 -->|Serves| n109
  n120 -->|Serves| n104
  n120 -->|Serves| n105
  n120 -->|Serves| n106
  n120 -->|Serves| n107
  n120 -->|Serves| n108
  n120 -->|Serves| n109
  n121 -->|Serves| n104
  n121 -->|Serves| n105
  n121 -->|Serves| n106
  n121 -->|Serves| n107
  n121 -->|Serves| n108
  n121 -->|Serves| n109
  n122 -->|Serves| n104
  n122 -->|Serves| n105
  n122 -->|Serves| n106
  n122 -->|Serves| n107
  n122 -->|Serves| n108
  n122 -->|Serves| n109
  n123 -->|Serves| n104
  n123 -->|Serves| n105
  n123 -->|Serves| n106
  n123 -->|Serves| n107
  n124 -->|Serves| n104
  n124 -->|Serves| n105
  n124 -->|Serves| n106
  n124 -->|Serves| n107
  n124 -->|Serves| n108
  n124 -->|Serves| n109
  n125 -->|Serves| n104
  n125 -->|Serves| n105
  n125 -->|Serves| n106
  n125 -->|Serves| n107
  n125 -->|Serves| n108
  n125 -->|Serves| n109
  n126 -->|Serves| n103
  n126 -->|Serves| n104
  n126 -->|Serves| n105
  n126 -->|Serves| n106
  n126 -->|Serves| n107
  n126 -->|Serves| n108
  n126 -->|Serves| n109
  n127 -->|Serves| n103
  n127 -->|Serves| n104
  n127 -->|Serves| n105
  n127 -->|Serves| n106
  n127 -->|Serves| n107
  n127 -->|Serves| n108
  n127 -->|Serves| n109
  n128 -->|Serves| n103
  n128 -->|Serves| n104
  n128 -->|Serves| n105
  n128 -->|Serves| n106
  n128 -->|Serves| n107
  n128 -->|Serves| n108
  n128 -->|Serves| n109
  n129 -->|Serves| n103
  n129 -->|Serves| n104
  n129 -->|Serves| n105
  n129 -->|Serves| n106
  n129 -->|Serves| n107
  n129 -->|Serves| n108
  n129 -->|Serves| n109
  n130 -->|Serves| n103
  n130 -->|Serves| n104
  n130 -->|Serves| n105
  n130 -->|Serves| n106
  n130 -->|Serves| n107
  n130 -->|Serves| n108
  n130 -->|Serves| n109
  n131 -->|Serves| n103
  n131 -->|Serves| n104
  n131 -->|Serves| n105
  n131 -->|Serves| n106
  n131 -->|Serves| n107
  n131 -->|Serves| n108
  n131 -->|Serves| n109
  n132 -->|Serves| n103
  n132 -->|Serves| n104
  n132 -->|Serves| n105
  n132 -->|Serves| n106
  n132 -->|Serves| n107
  n132 -->|Serves| n108
  n132 -->|Serves| n109
  n133 -->|Serves| n103
  n133 -->|Serves| n104
  n133 -->|Serves| n105
  n133 -->|Serves| n106
  n133 -->|Serves| n107
  n133 -->|Serves| n108
  n133 -->|Serves| n109
  n134 -->|Serves| n103
  n134 -->|Serves| n104
  n134 -->|Serves| n105
  n134 -->|Serves| n106
  n134 -->|Serves| n107
  n134 -->|Serves| n108
  n134 -->|Serves| n109
  n135 -->|Serves| n103
  n135 -->|Serves| n104
  n135 -->|Serves| n105
  n135 -->|Serves| n106
  n135 -->|Serves| n107
  n135 -->|Serves| n108
  n135 -->|Serves| n109
  n136 -->|Serves| n103
  n136 -->|Serves| n104
  n136 -->|Serves| n105
  n136 -->|Serves| n106
  n136 -->|Serves| n107
  n136 -->|Serves| n108
  n136 -->|Serves| n109
  n137 -->|Serves| n103
  n137 -->|Serves| n104
  n137 -->|Serves| n105
  n137 -->|Serves| n106
  n137 -->|Serves| n107
  n137 -->|Serves| n108
  n137 -->|Serves| n109
  n138 -->|Serves| n104
  n138 -->|Serves| n105
  n138 -->|Serves| n106
  n138 -->|Serves| n107
  n139 -->|Serves| n103
  n139 -->|Serves| n104
  n139 -->|Serves| n105
  n139 -->|Serves| n106
  n139 -->|Serves| n107
  n139 -->|Serves| n108
  n139 -->|Serves| n109
  n140 -->|Serves| n103
  n140 -->|Serves| n104
  n140 -->|Serves| n105
  n140 -->|Serves| n106
  n140 -->|Serves| n107
  n140 -->|Serves| n108
  n140 -->|Serves| n109
  n141 -->|Serves| n103
  n141 -->|Serves| n104
  n141 -->|Serves| n105
  n141 -->|Serves| n106
  n141 -->|Serves| n107
  n141 -->|Serves| n108
  n141 -->|Serves| n109
  n142 -->|Serves| n103
  n142 -->|Serves| n104
  n142 -->|Serves| n105
  n142 -->|Serves| n106
  n142 -->|Serves| n107
  n142 -->|Serves| n108
  n142 -->|Serves| n109
  n143 -->|Serves| n103
  n143 -->|Serves| n104
  n143 -->|Serves| n105
  n143 -->|Serves| n106
  n143 -->|Serves| n107
  n143 -->|Serves| n108
  n143 -->|Serves| n109
  n144 -->|Serves| n102
  n144 -->|Serves| n103
  n144 -->|Serves| n104
  n144 -->|Serves| n105
  n144 -->|Serves| n106
  n144 -->|Serves| n107
  n144 -->|Serves| n108
  n144 -->|Serves| n109
  n145 -->|Serves| n102
  n145 -->|Serves| n103
  n145 -->|Serves| n104
  n145 -->|Serves| n105
  n145 -->|Serves| n106
  n145 -->|Serves| n107
  n145 -->|Serves| n108
  n145 -->|Serves| n109
  n146 -->|Serves| n102
  n146 -->|Serves| n103
  n146 -->|Serves| n104
  n146 -->|Serves| n105
  n146 -->|Serves| n106
  n146 -->|Serves| n107
  n146 -->|Serves| n108
  n146 -->|Serves| n109
  n147 -->|Serves| n102
  n147 -->|Serves| n103
  n147 -->|Serves| n104
  n147 -->|Serves| n105
  n147 -->|Serves| n106
  n147 -->|Serves| n107
  n147 -->|Serves| n108
  n147 -->|Serves| n109
  n148 -->|Serves| n102
  n148 -->|Serves| n103
  n148 -->|Serves| n104
  n148 -->|Serves| n105
  n148 -->|Serves| n106
  n148 -->|Serves| n107
  n148 -->|Serves| n108
  n148 -->|Serves| n109
  n149 -->|Serves| n102
  n149 -->|Serves| n103
  n149 -->|Serves| n104
  n149 -->|Serves| n105
  n149 -->|Serves| n106
  n149 -->|Serves| n107
  n149 -->|Serves| n108
  n149 -->|Serves| n109
  n150 -->|Serves| n102
  n150 -->|Serves| n103
  n150 -->|Serves| n104
  n150 -->|Serves| n105
  n150 -->|Serves| n106
  n150 -->|Serves| n107
  n150 -->|Serves| n108
  n150 -->|Serves| n109
  n151 -->|Serves| n104
  n151 -->|Serves| n105
  n151 -->|Serves| n106
  n151 -->|Serves| n107
  n152 -->|Serves| n102
  n152 -->|Serves| n103
  n152 -->|Serves| n104
  n152 -->|Serves| n105
  n152 -->|Serves| n106
  n152 -->|Serves| n107
  n152 -->|Serves| n108
  n152 -->|Serves| n109
  n153 -->|Serves| n102
  n153 -->|Serves| n103
  n153 -->|Serves| n104
  n153 -->|Serves| n105
  n153 -->|Serves| n106
  n153 -->|Serves| n107
  n153 -->|Serves| n108
  n153 -->|Serves| n109
  n154 -->|Serves| n102
  n154 -->|Serves| n103
  n154 -->|Serves| n104
  n154 -->|Serves| n105
  n154 -->|Serves| n106
  n154 -->|Serves| n107
  n154 -->|Serves| n108
  n154 -->|Serves| n109
  n155 -->|Serves| n102
  n155 -->|Serves| n103
  n155 -->|Serves| n104
  n155 -->|Serves| n105
  n155 -->|Serves| n106
  n155 -->|Serves| n107
  n155 -->|Serves| n108
  n155 -->|Serves| n109
  n156 -->|Serves| n102
  n156 -->|Serves| n103
  n156 -->|Serves| n104
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n156 -->|Serves| n107
  n156 -->|Serves| n108
  n156 -->|Serves| n109
  n157 -->|Serves| n102
  n157 -->|Serves| n103
  n157 -->|Serves| n104
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n157 -->|Serves| n108
  n157 -->|Serves| n109
  n158 -->|Serves| n102
  n158 -->|Serves| n103
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n158 -->|Serves| n108
  n158 -->|Serves| n109
  n159 -->|Serves| n102
  n159 -->|Serves| n103
  n159 -->|Serves| n104
  n159 -->|Serves| n105
  n159 -->|Serves| n106
  n159 -->|Serves| n107
  n159 -->|Serves| n108
  n159 -->|Serves| n109
  n160 -->|Serves| n102
  n160 -->|Serves| n103
  n160 -->|Serves| n104
  n160 -->|Serves| n105
  n160 -->|Serves| n106
  n160 -->|Serves| n107
  n160 -->|Serves| n108
  n160 -->|Serves| n109
  n161 -->|Serves| n102
  n161 -->|Serves| n103
  n161 -->|Serves| n104
  n161 -->|Serves| n105
  n161 -->|Serves| n106
  n161 -->|Serves| n107
  n161 -->|Serves| n108
  n161 -->|Serves| n109
  n162 -->|Serves| n102
  n162 -->|Serves| n103
  n162 -->|Serves| n104
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n162 -->|Serves| n108
  n162 -->|Serves| n109
  n163 -->|Serves| n102
  n163 -->|Serves| n103
  n163 -->|Serves| n104
  n163 -->|Serves| n105
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n163 -->|Serves| n108
  n163 -->|Serves| n109
  n164 -->|Serves| n104
  n164 -->|Serves| n105
  n164 -->|Serves| n106
  n164 -->|Serves| n107
  n165 -->|Serves| n102
  n165 -->|Serves| n103
  n165 -->|Serves| n104
  n165 -->|Serves| n105
  n165 -->|Serves| n106
  n165 -->|Serves| n107
  n165 -->|Serves| n108
  n165 -->|Serves| n109
  n166 -->|Serves| n102
  n166 -->|Serves| n103
  n166 -->|Serves| n104
  n166 -->|Serves| n105
  n166 -->|Serves| n106
  n166 -->|Serves| n107
  n166 -->|Serves| n108
  n166 -->|Serves| n109
  n167 -->|Serves| n102
  n167 -->|Serves| n103
  n167 -->|Serves| n104
  n167 -->|Serves| n105
  n167 -->|Serves| n106
  n167 -->|Serves| n107
  n167 -->|Serves| n108
  n167 -->|Serves| n109
  n168 -->|Serves| n102
  n168 -->|Serves| n103
  n168 -->|Serves| n104
  n168 -->|Serves| n105
  n168 -->|Serves| n106
  n168 -->|Serves| n107
  n168 -->|Serves| n108
  n168 -->|Serves| n109
  n169 -->|Serves| n102
  n169 -->|Serves| n103
  n169 -->|Serves| n104
  n169 -->|Serves| n105
  n169 -->|Serves| n106
  n169 -->|Serves| n107
  n169 -->|Serves| n108
  n169 -->|Serves| n109
  n170 -->|Serves| n102
  n170 -->|Serves| n103
  n170 -->|Serves| n104
  n170 -->|Serves| n105
  n170 -->|Serves| n106
  n170 -->|Serves| n107
  n170 -->|Serves| n108
  n170 -->|Serves| n109
  n171 -->|Serves| n102
  n171 -->|Serves| n103
  n171 -->|Serves| n104
  n171 -->|Serves| n105
  n171 -->|Serves| n106
  n171 -->|Serves| n107
  n171 -->|Serves| n108
  n171 -->|Serves| n109
  n172 -->|Serves| n104
  n172 -->|Serves| n105
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n173 -->|Serves| n104
  n173 -->|Serves| n105
  n173 -->|Serves| n106
  n173 -->|Serves| n107
  n174 -->|Serves| n104
  n174 -->|Serves| n105
  n174 -->|Serves| n106
  n174 -->|Serves| n107
  n174 -->|Serves| n108
  n175 -->|Serves| n104
  n175 -->|Serves| n105
  n175 -->|Serves| n106
  n175 -->|Serves| n107
  n175 -->|Serves| n108
  n177 -->|Implements| n176
  n177 -->|Depends on| n187
  n177 -->|Depends on| n194
  n177 -->|Depends on| n203
  n177 -->|Depends on| n302
  n177 -->|Depends on| n304
  n177 -->|Depends on| n300
  n178 -->|Implements| n176
  n178 -->|Depends on| n187
  n178 -->|Depends on| n194
  n178 -->|Depends on| n193
  n178 -->|Depends on| n302
  n178 -->|Depends on| n304
  n178 -->|Depends on| n300
  n178 -->|Depends on| n10
  n180 -->|Serves| n106
  n180 -->|Implements| n179
  n180 -->|Implements| n181
  n182 -->|Serves| n106
  n182 -->|Depends on| n183
  n183 -->|Serves| n106
  n185 -->|Implements| n179
  n185 -->|Depends on| n186
  n185 -->|Depends on| n302
  n185 -->|Depends on| n304
  n185 -->|Depends on| n300
  n185 -->|Depends on| n10
  n185 -->|Depends on| n324
  n186 -->|Serves| n104
  n187 -->|Serves| n104
  n188 -->|Implements| n207
  n188 -->|Depends on| n194
  n188 -->|Depends on| n193
  n188 -->|Depends on| n302
  n188 -->|Depends on| n304
  n188 -->|Depends on| n300
  n188 -->|Depends on| n10
  n188 -->|Depends on| n11
  n188 -->|Depends on| n176
  n189 -->|Implements| n211
  n189 -->|Depends on| n194
  n189 -->|Depends on| n212
  n189 -->|Depends on| n210
  n189 -->|Depends on| n67
  n189 -->|Depends on| n302
  n189 -->|Depends on| n304
  n189 -->|Depends on| n300
  n189 -->|Depends on| n203
  n189 -->|Depends on| n8
  n189 -->|Depends on| n10
  n189 -->|Depends on| n11
  n190 -->|Implements| n217
  n190 -->|Depends on| n196
  n190 -->|Depends on| n195
  n190 -->|Depends on| n184
  n190 -->|Depends on| n16
  n190 -->|Depends on| n302
  n190 -->|Depends on| n304
  n190 -->|Depends on| n300
  n190 -->|Depends on| n303
  n190 -->|Depends on| n10
  n191 -->|Serves| n104
  n192 -->|Serves| n104
  n193 -->|Serves| n104
  n194 -->|Serves| n104
  n195 -->|Serves| n104
  n196 -->|Serves| n104
  n197 -->|Serves| n106
  n197 -->|Implements| n334
  n197 -->|Depends on| n206
  n197 -->|Depends on| n191
  n198 -->|Serves| n106
  n198 -->|Applied by| n334
  n198 -->|Applied by| n206
  n198 -->|Applied by| n197
  n199 -->|Serves| n106
  n200 -->|Serves| n106
  n200 -->|Implements| n204
  n201 -->|Serves| n106
  n201 -->|Implements| n204
  n201 -->|Depends on| n8
  n202 -->|Serves| n106
  n202 -->|Implements| n204
  n203 -->|Serves| n104
  n205 -->|Serves| n106
  n205 -->|Applied by| n204
  n205 -->|Applied by| n200
  n205 -->|Applied by| n202
  n205 -->|Applied by| n201
  n208 -->|Serves| n106
  n208 -->|Implements| n207
  n208 -->|Implements| n209
  n208 -->|Depends on| n194
  n208 -->|Depends on| n193
  n208 -->|Depends on| n10
  n212 -->|Serves| n106
  n212 -->|Depends on| n215
  n213 -->|Serves| n106
  n213 -->|Implements| n211
  n213 -->|Implements| n214
  n215 -->|Serves| n106
  n216 -->|Serves| n106
  n216 -->|Applied by| n203
  n216 -->|Applied by| n215
  n216 -->|Applied by| n212
  n216 -->|Applied by| n183
  n216 -->|Applied by| n182
  n216 -->|Applied by| n199
  n216 -->|Applied by| n211
  n216 -->|Applied by| n189
  n216 -->|Applied by| n214
  n216 -->|Applied by| n213
  n218 -->|Serves| n106
  n218 -->|Applied by| n184
  n218 -->|Applied by| n217
  n218 -->|Applied by| n190
  n218 -->|Applied by| n220
  n218 -->|Applied by| n219
  n219 -->|Serves| n106
  n219 -->|Implements| n217
  n219 -->|Implements| n220
  n221 -->|Serves| n106
  n221 -->|Implements| n235
  n221 -->|Depends on| n231
  n223 -->|Serves| n106
  n223 -->|Implements| n225
  n223 -->|Implements| n224
  n226 -->|Implements| n235
  n227 -->|Implements| n236
  n228 -->|Implements| n222
  n229 -->|Serves| n106
  n229 -->|Applied by| n235
  n229 -->|Applied by| n236
  n229 -->|Applied by| n222
  n229 -->|Applied by| n225
  n229 -->|Applied by| n226
  n229 -->|Applied by| n227
  n229 -->|Applied by| n228
  n229 -->|Applied by| n234
  n229 -->|Applied by| n221
  n229 -->|Applied by| n232
  n229 -->|Applied by| n223
  n230 -->|Written in| n330
  n232 -->|Serves| n106
  n232 -->|Implements| n222
  n232 -->|Implements| n233
  n232 -->|Depends on| n304
  n232 -->|Depends on| n389
  n232 -->|Depends on| n10
  n232 -->|Depends on| n230
  n234 -->|Implements| n225
  n237 -->|Chooses| n200
  n237 -->|In| n254
  n237 -->|Follows| n80
  n237 -->|Serves| n106
  n238 -->|Verifies| n2
  n238 -->|In| n275
  n238 -->|Depends on| n5
  n238 -->|Depends on| n267
  n238 -->|Depends on| n265
  n239 -->|Verifies| n92
  n239 -->|Verifies| n101
  n239 -->|Verifies| n82
  n239 -->|Verifies| n91
  n239 -->|In| n275
  n239 -->|Depends on| n94
  n239 -->|Depends on| n98
  n239 -->|Depends on| n97
  n239 -->|Depends on| n95
  n239 -->|Depends on| n96
  n239 -->|Depends on| n81
  n239 -->|Depends on| n100
  n239 -->|Depends on| n267
  n239 -->|Depends on| n8
  n239 -->|Depends on| n265
  n240 -->|Verifies| n15
  n240 -->|In| n275
  n240 -->|Depends on| n15
  n240 -->|Depends on| n267
  n240 -->|Depends on| n8
  n240 -->|Depends on| n265
  n241 -->|Serves| n106
  n241 -->|Applied by| n237
  n241 -->|Applied by| n279
  n242 -->|Verifies| n213
  n242 -->|Verifies| n182
  n242 -->|In| n275
  n242 -->|Depends on| n211
  n242 -->|Depends on| n214
  n242 -->|Depends on| n182
  n242 -->|Depends on| n267
  n242 -->|Depends on| n265
  n242 -->|Depends on| n8
  n243 -->|Chooses| n327
  n243 -->|In| n275
  n243 -->|Follows| n78
  n243 -->|Serves| n106
  n244 -->|Chooses| n197
  n244 -->|In| n275
  n244 -->|Follows| n78
  n244 -->|Serves| n106
  n245 -->|Verifies| n197
  n245 -->|Verifies| n269
  n245 -->|In| n275
  n245 -->|Depends on| n334
  n245 -->|Depends on| n267
  n245 -->|Depends on| n265
  n246 -->|Serves| n106
  n246 -->|Applied by| n247
  n246 -->|Applied by| n277
  n246 -->|Applied by| n272
  n246 -->|Applied by| n260
  n246 -->|Applied by| n243
  n246 -->|Applied by| n244
  n247 -->|Chooses| n92
  n247 -->|Chooses| n101
  n247 -->|Chooses| n82
  n247 -->|Chooses| n91
  n247 -->|Chooses| n336
  n247 -->|Chooses| n328
  n247 -->|Chooses| n213
  n247 -->|Chooses| n180
  n247 -->|Chooses| n208
  n247 -->|Chooses| n355
  n247 -->|Chooses| n221
  n247 -->|Chooses| n232
  n247 -->|Chooses| n223
  n247 -->|Chooses| n219
  n247 -->|Chooses| n36
  n247 -->|Chooses| n2
  n247 -->|Chooses| n201
  n247 -->|In| n275
  n247 -->|Follows| n80
  n247 -->|Serves| n106
  n248 -->|Verifies| n44
  n248 -->|In| n275
  n248 -->|Depends on| n39
  n248 -->|Depends on| n54
  n248 -->|Depends on| n53
  n248 -->|Depends on| n56
  n248 -->|Depends on| n8
  n248 -->|Depends on| n267
  n248 -->|Depends on| n265
  n249 -->|Verifies| n332
  n249 -->|Verifies| n331
  n249 -->|Verifies| n327
  n249 -->|In| n275
  n249 -->|Depends on| n332
  n249 -->|Depends on| n331
  n249 -->|Depends on| n266
  n249 -->|Depends on| n323
  n249 -->|Depends on| n341
  n249 -->|Depends on| n358
  n249 -->|Depends on| n300
  n249 -->|Depends on| n340
  n249 -->|Depends on| n265
  n249 -->|Depends on| n8
  n250 -->|Verifies| n200
  n250 -->|In| n254
  n250 -->|Depends on| n204
  n250 -->|Depends on| n256
  n250 -->|Depends on| n255
  n251 -->|Verifies| n23
  n251 -->|Verifies| n24
  n251 -->|Verifies| n180
  n251 -->|Verifies| n208
  n251 -->|Verifies| n271
  n251 -->|In| n275
  n251 -->|Depends on| n24
  n251 -->|Depends on| n23
  n251 -->|Depends on| n181
  n251 -->|Depends on| n209
  n251 -->|Depends on| n207
  n251 -->|Depends on| n267
  n251 -->|Depends on| n20
  n251 -->|Depends on| n265
  n251 -->|Depends on| n8
  n251 -->|Depends on| n300
  n252 -->|Verifies| n201
  n252 -->|In| n275
  n252 -->|Depends on| n204
  n252 -->|Depends on| n256
  n252 -->|Depends on| n255
  n253 -->|Verifies| n202
  n253 -->|In| n278
  n253 -->|Depends on| n204
  n253 -->|Depends on| n256
  n253 -->|Depends on| n255
  n255 -->|Written in| n268
  n257 -->|Verifies| n332
  n257 -->|Verifies| n331
  n257 -->|In| n280
  n257 -->|Depends on| n332
  n257 -->|Depends on| n266
  n257 -->|Depends on| n300
  n257 -->|Depends on| n340
  n257 -->|Depends on| n265
  n258 -->|Verifies| n25
  n258 -->|Verifies| n355
  n258 -->|Verifies| n270
  n258 -->|In| n275
  n258 -->|Depends on| n25
  n258 -->|Depends on| n335
  n258 -->|Depends on| n356
  n258 -->|Depends on| n267
  n258 -->|Depends on| n20
  n258 -->|Depends on| n265
  n258 -->|Depends on| n8
  n258 -->|Depends on| n9
  n258 -->|Depends on| n300
  n259 -->|Verifies| n24
  n259 -->|Verifies| n180
  n259 -->|Verifies| n208
  n259 -->|Verifies| n271
  n259 -->|In| n275
  n259 -->|Depends on| n24
  n259 -->|Depends on| n181
  n259 -->|Depends on| n209
  n259 -->|Depends on| n267
  n259 -->|Depends on| n20
  n259 -->|Depends on| n265
  n259 -->|Depends on| n8
  n259 -->|Depends on| n300
  n260 -->|Chooses| n44
  n260 -->|In| n275
  n260 -->|Follows| n75
  n260 -->|Serves| n106
  n261 -->|Verifies| n213
  n261 -->|Verifies| n212
  n261 -->|In| n275
  n261 -->|Depends on| n211
  n261 -->|Depends on| n214
  n261 -->|Depends on| n212
  n261 -->|Depends on| n267
  n261 -->|Depends on| n265
  n261 -->|Depends on| n8
  n262 -->|Verifies| n221
  n262 -->|Verifies| n232
  n262 -->|Verifies| n223
  n262 -->|Verifies| n227
  n262 -->|In| n275
  n262 -->|Depends on| n235
  n262 -->|Depends on| n231
  n262 -->|Depends on| n222
  n262 -->|Depends on| n233
  n262 -->|Depends on| n236
  n262 -->|Depends on| n225
  n262 -->|Depends on| n224
  n262 -->|Depends on| n304
  n262 -->|Depends on| n10
  n262 -->|Depends on| n267
  n262 -->|Depends on| n265
  n263 -->|Verifies| n17
  n263 -->|Verifies| n219
  n263 -->|Verifies| n36
  n263 -->|Verifies| n264
  n263 -->|In| n275
  n263 -->|Depends on| n17
  n263 -->|Depends on| n220
  n263 -->|Depends on| n38
  n263 -->|Depends on| n267
  n263 -->|Depends on| n20
  n263 -->|Depends on| n265
  n263 -->|Depends on| n8
  n263 -->|Depends on| n10
  n263 -->|Depends on| n300
  n263 -->|Depends on| n309
  n264 -->|Serves| n106
  n264 -->|Implements| n18
  n264 -->|Depends on| n267
  n265 -->|Written in| n268
  n269 -->|Serves| n106
  n269 -->|Implements| n206
  n269 -->|Depends on| n267
  n270 -->|Serves| n106
  n270 -->|Implements| n26
  n270 -->|Depends on| n267
  n271 -->|Serves| n106
  n271 -->|Implements| n27
  n271 -->|Depends on| n267
  n272 -->|Chooses| n271
  n272 -->|Chooses| n270
  n272 -->|Chooses| n264
  n272 -->|Chooses| n273
  n272 -->|Chooses| n269
  n272 -->|In| n275
  n272 -->|Follows| n80
  n272 -->|Serves| n106
  n273 -->|Serves| n106
  n273 -->|Implements| n28
  n273 -->|Depends on| n267
  n274 -->|Verifies| n22
  n274 -->|Verifies| n355
  n274 -->|Verifies| n336
  n274 -->|Verifies| n273
  n274 -->|In| n275
  n274 -->|Depends on| n22
  n274 -->|Depends on| n335
  n274 -->|Depends on| n337
  n274 -->|Depends on| n356
  n274 -->|Depends on| n267
  n274 -->|Depends on| n20
  n274 -->|Depends on| n265
  n274 -->|Depends on| n300
  n276 -->|Verifies| n336
  n276 -->|Verifies| n328
  n276 -->|In| n275
  n276 -->|Depends on| n335
  n276 -->|Depends on| n337
  n276 -->|Depends on| n338
  n276 -->|Depends on| n329
  n276 -->|Depends on| n267
  n276 -->|Depends on| n265
  n276 -->|Depends on| n10
  n276 -->|Depends on| n8
  n277 -->|Chooses| n227
  n277 -->|In| n275
  n277 -->|Follows| n75
  n277 -->|Serves| n106
  n279 -->|Chooses| n202
  n279 -->|In| n278
  n279 -->|Follows| n80
  n279 -->|Serves| n106
  n281 -->|Serves| n109
  n282 -->|Serves| n109
  n283 -->|Serves| n109
  n284 -->|Serves| n109
  n285 -->|Serves| n109
  n285 -->|Applied by| n290
  n286 -->|Ships| n298
  n286 -->|Follows the policy| n299
  n288 -->|Runs elsewhere| n289
  n288 -->|Its writer's settings| n287
  n289 -->|Ships| n298
  n289 -->|Programs assembled for| n316
  n290 -->|Chooses| n201
  n290 -->|In| n316
  n290 -->|Follows| n80
  n291 -->|Serves| n109
  n293 -->|Runs elsewhere| n286
  n293 -->|Its writer's settings| n292
  n294 -->|Serves| n109
  n295 -->|Serves| n109
  n296 -->|Ships| n293
  n296 -->|Ships| n288
  n297 -->|Serves| n109
  n299 -->|Its obligations| n284
  n299 -->|Its obligations| n294
  n299 -->|Its obligations| n283
  n299 -->|Its obligations| n295
  n299 -->|Its obligations| n291
  n299 -->|Its obligations| n281
  n299 -->|Its obligations| n282
  n299 -->|Its obligations| n297
  n300 -->|Serves| n104
  n301 -->|Serves| n104
  n302 -->|Serves| n104
  n303 -->|Serves| n104
  n304 -->|Serves| n104
  n305 -->|Serves| n104
  n306 -->|Serves| n104
  n307 -->|Serves| n104
  n308 -->|Serves| n104
  n309 -->|Serves| n104
  n311 -->|Serves| n106
  n312 -->|Chooses| n327
  n312 -->|Chooses| n333
  n312 -->|Chooses| n42
  n312 -->|Chooses| n342
  n312 -->|Chooses| n226
  n312 -->|Chooses| n227
  n312 -->|Chooses| n228
  n312 -->|Chooses| n234
  n312 -->|Chooses| n44
  n312 -->|In| n316
  n313 -->|Serves| n106
  n314 -->|Serves| n106
  n314 -->|Applied by| n315
  n315 -->|In| n275
  n315 -->|Follows| n80
  n315 -->|Serves| n106
  n317 -->|Serves| n106
  n318 -->|Chooses| n85
  n318 -->|In| n310
  n319 -->|Chooses| n190
  n319 -->|In| n316
  n320 -->|Serves| n106
  n320 -->|Applied by| n312
  n320 -->|Applied by| n318
  n320 -->|Applied by| n319
  n321 -->|Serves| n104
  n322 -->|Serves| n104
  n324 -->|Serves| n104
  n325 -->|Serves| n104
  n327 -->|Serves| n106
  n327 -->|Implements| n326
  n327 -->|Depends on| n391
  n327 -->|Depends on| n323
  n327 -->|Depends on| n8
  n328 -->|Implements| n338
  n328 -->|Implements| n329
  n328 -->|Depends on| n8
  n331 -->|Serves| n106
  n331 -->|Depends on| n341
  n331 -->|Depends on| n358
  n331 -->|Depends on| n9
  n331 -->|Depends on| n8
  n332 -->|Serves| n106
  n332 -->|Depends on| n331
  n332 -->|Depends on| n326
  n332 -->|Depends on| n341
  n332 -->|Depends on| n358
  n332 -->|Depends on| n300
  n332 -->|Depends on| n11
  n332 -->|Depends on| n9
  n332 -->|Depends on| n340
  n333 -->|Implements| n353
  n333 -->|Depends on| n300
  n333 -->|Depends on| n332
  n336 -->|Implements| n335
  n336 -->|Implements| n337
  n336 -->|Depends on| n15
  n336 -->|Depends on| n10
  n340 -->|Written in| n330
  n341 -->|Serves| n104
  n342 -->|Implements| n335
  n342 -->|Depends on| n16
  n342 -->|Depends on| n303
  n344 -->|Implements| n353
  n344 -->|Depends on| n301
  n344 -->|Depends on| n300
  n344 -->|Depends on| n11
  n344 -->|Depends on| n332
  n345 -->|Implements| n354
  n345 -->|Depends on| n302
  n345 -->|Depends on| n304
  n345 -->|Depends on| n300
  n345 -->|Depends on| n309
  n347 -->|Serves| n106
  n349 -->|Serves| n104
  n350 -->|Implements| n338
  n350 -->|Uses| n352
  n350 -->|Depends on| n339
  n350 -->|Depends on| n349
  n350 -->|Depends on| n8
  n350 -->|Depends on| n67
  n351 -->|Implements| n343
  n351 -->|Uses| n352
  n351 -->|Depends on| n360
  n355 -->|Serves| n106
  n355 -->|Implements| n354
  n355 -->|Implements| n356
  n355 -->|Depends on| n300
  n355 -->|Depends on| n335
  n359 -->|Serves| n106
  n359 -->|Applied by| n353
  n359 -->|Applied by| n344
  n359 -->|Applied by| n333
  n359 -->|Applied by| n343
  n359 -->|Applied by| n351
  n359 -->|Applied by| n357
  n359 -->|Applied by| n335
  n359 -->|Applied by| n337
  n359 -->|Applied by| n342
  n359 -->|Applied by| n336
  n359 -->|Applied by| n338
  n359 -->|Applied by| n350
  n359 -->|Applied by| n329
  n359 -->|Applied by| n328
  n359 -->|Applied by| n348
  n360 -->|Written in| n330
  n361 -->|Defined by| n386
  n361 -->|Read in| n56
  n361 -->|Depends on| n386
  n362 -->|Defined by| n386
  n362 -->|Read in| n56
  n362 -->|Depends on| n386
  n363 -->|Defined by| n386
  n363 -->|Read in| n56
  n363 -->|Depends on| n386
  n364 -->|Defined by| n386
  n364 -->|Read in| n56
  n364 -->|Depends on| n386
  n365 -->|Defined by| n386
  n365 -->|Read in| n56
  n365 -->|Depends on| n386
  n366 -->|Defined by| n386
  n366 -->|Read in| n56
  n366 -->|Depends on| n386
  n367 -->|Defined by| n386
  n367 -->|Read in| n56
  n367 -->|Depends on| n386
  n368 -->|Defined by| n386
  n368 -->|Read in| n56
  n368 -->|Depends on| n386
  n368 -->|Depends on| n385
  n369 -->|Defined by| n386
  n369 -->|Read in| n56
  n369 -->|Depends on| n386
  n370 -->|Defined by| n386
  n370 -->|Read in| n56
  n370 -->|Depends on| n386
  n371 -->|Defined by| n386
  n371 -->|Read in| n56
  n371 -->|Depends on| n386
  n372 -->|Defined by| n386
  n372 -->|Read in| n56
  n372 -->|Depends on| n386
  n373 -->|Defined by| n386
  n373 -->|Read in| n56
  n373 -->|Depends on| n386
  n374 -->|Defined by| n386
  n374 -->|Read in| n56
  n374 -->|Depends on| n386
  n375 -->|Defined by| n386
  n375 -->|Read in| n56
  n375 -->|Depends on| n386
  n376 -->|Defined by| n386
  n376 -->|Read in| n56
  n376 -->|Depends on| n386
  n376 -->|Depends on| n385
  n377 -->|Defined by| n386
  n377 -->|Read in| n56
  n377 -->|Depends on| n386
  n378 -->|Defined by| n386
  n378 -->|Read in| n56
  n378 -->|Depends on| n386
  n378 -->|Depends on| n8
  n379 -->|Defined by| n386
  n379 -->|Read in| n56
  n379 -->|Depends on| n386
  n380 -->|Defined by| n386
  n380 -->|Read in| n56
  n380 -->|Depends on| n386
  n381 -->|Defined by| n386
  n381 -->|Read in| n56
  n381 -->|Depends on| n386
  n382 -->|Defined by| n386
  n382 -->|Read in| n56
  n382 -->|Depends on| n386
  n383 -->|Defined by| n386
  n383 -->|Read in| n56
  n383 -->|Depends on| n386
  n383 -->|Depends on| n385
  n384 -->|Defined by| n386
  n384 -->|Read in| n56
  n384 -->|Depends on| n386
  n385 -->|Defined by| n386
  n385 -->|Read in| n56
  n385 -->|Depends on| n386
  n387 -->|Defined by| n386
  n387 -->|Read in| n56
  n387 -->|Depends on| n386
  n388 -->|Serves| n104
  n389 -->|Serves| n104
  n390 -->|Serves| n104
  n391 -->|Serves| n104
  n392 -->|Serves| n104
  n393 -->|Serves| n104
  n394 -->|Serves| n104
  n395 -->|Serves| n104
  n396 -->|Serves| n104
  n397 -->|Serves| n104
  n45 -.->|Refines| n10
  n386 -.->|Refines| n324
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
