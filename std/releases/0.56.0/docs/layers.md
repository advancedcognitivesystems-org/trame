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
    n171["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n175["The automatic merge<br/><small>Port</small>"]:::neutral
    n176["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n177["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n178["The branches<br/><small>Port</small>"]:::neutral
    n179["Branches kept in memory<br/><small>Function</small>"]:::held
    n180["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n181["An environment compared with its settings<br/><small>Function</small>"]:::held
    n182["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n183["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n184["Git's branches<br/><small>Implementation</small>"]:::neutral
    n185["Git's command line<br/><small>Standard</small>"]:::neutral
    n186["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n187["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n188["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n189["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n190["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n191["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n192["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n193["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n194["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n195["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n196["A project's history on GitHub<br/><small>Function</small>"]:::held
    n197["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n198["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n199["Merged by a person<br/><small>Function</small>"]:::held
    n200["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n201["Merged when it holds<br/><small>Function</small>"]:::held
    n202["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n203["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n204["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n205["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n206["Pull requests<br/><small>Port</small>"]:::neutral
    n207["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n208["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n209["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n210["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n211["A repository compared with its settings<br/><small>Function</small>"]:::held
    n212["A repository kept in memory<br/><small>Function</small>"]:::held
    n213["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n214["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n215["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n216["The runs of a repository<br/><small>Port</small>"]:::neutral
    n217["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n218["Runs kept in memory<br/><small>Function</small>"]:::held
    n219["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n220["A clock stopped<br/><small>Function</small>"]:::held
    n221["Serving HTTP<br/><small>Port</small>"]:::neutral
    n222["Lines kept<br/><small>Function</small>"]:::held
    n223["The lines printed<br/><small>Port</small>"]:::neutral
    n224["Printing as it goes<br/><small>Port</small>"]:::neutral
    n225["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n226["The machine's timers<br/><small>Implementation</small>"]:::held
    n227["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n228["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n229["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n230["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n231["A server in memory<br/><small>Function</small>"]:::held
    n232["The server asked<br/><small>Port</small>"]:::neutral
    n233["The standard output<br/><small>Implementation</small>"]:::neutral
    n234["The clock<br/><small>Port</small>"]:::neutral
    n235["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n236["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n237["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n238["The device, in memory<br/><small>Scenario</small>"]:::held
    n239["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n240["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n241["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n242["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n243["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n244["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n245["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n246["In memory<br/><small>Technical choice</small>"]:::held
    n247["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n248["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n249["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n250["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n251["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n252["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n253["Merged by a person<br/><small>Environment</small>"]:::neutral
    n254["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n255["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n256["Documents without a format<br/><small>Scenario</small>"]:::held
    n257["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n258["A pull request opened<br/><small>Scenario</small>"]:::held
    n259["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n260["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n261["Running, in memory<br/><small>Scenario</small>"]:::held
    n262["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n263["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n264["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n265["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n266["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n267["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n268["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n269["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n270["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n271["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n272["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n273["A site made from its projects<br/><small>Scenario</small>"]:::held
    n274["Test<br/><small>Environment</small>"]:::neutral
    n275["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n276["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n277["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n278["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n279["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n280["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n281["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n282["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n283["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n284["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n285["The next version<br/><small>Shipment</small>"]:::unknown
    n286["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n287["The npm workflow<br/><small>Artefact</small>"]:::held
    n288["On npm<br/><small>Shipment</small>"]:::unknown
    n289["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n290["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n291["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n292["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n293["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n294["Its rules held<br/><small>Obligation</small>"]:::neutral
    n295["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n296["What it states, published<br/><small>Obligation</small>"]:::neutral
    n297["The standard library<br/><small>Artefact</small>"]:::unknown
    n298["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n299["Exit status<br/><small>Standard</small>"]:::neutral
    n300["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n301["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n302["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n303["Node.js events<br/><small>Standard</small>"]:::neutral
    n304["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n305["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n306["npm's command line<br/><small>Standard</small>"]:::neutral
    n307["npm's manifest<br/><small>Standard</small>"]:::neutral
    n308["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n309["Browser<br/><small>Environment</small>"]:::neutral
    n310["commands<br/><small>Package</small>"]:::neutral
    n311["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n312["documents<br/><small>Package</small>"]:::neutral
    n313["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n314["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n315["Local<br/><small>Environment</small>"]:::neutral
    n316["npm<br/><small>Package</small>"]:::neutral
    n317["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n318["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n319["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n320["Positions in a file<br/><small>Standard</small>"]:::neutral
    n321["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n322["JSON formatting<br/><small>Decision</small>"]:::neutral
    n323["Text file<br/><small>Standard</small>"]:::neutral
    n324["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n325["Formats of an answer<br/><small>Port</small>"]:::neutral
    n326["Documents in JSON<br/><small>Function</small>"]:::held
    n327["A browser kept in memory<br/><small>Function</small>"]:::held
    n328["Browser script<br/><small>Port</small>"]:::neutral
    n329["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n330["A command's line, read<br/><small>Function</small>"]:::held
    n331["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n332["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n333["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n334["Project files<br/><small>Port</small>"]:::neutral
    n335["Files kept in memory<br/><small>Function</small>"]:::held
    n336["Files written<br/><small>Port</small>"]:::neutral
    n337["Headless browser<br/><small>Port</small>"]:::neutral
    n338["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n339["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n340["Long options<br/><small>Standard</small>"]:::neutral
    n341["The machine's files<br/><small>Implementation</small>"]:::neutral
    n342["What the machine must also have<br/><small>Port</small>"]:::neutral
    n343["Node's command line<br/><small>Implementation</small>"]:::neutral
    n344["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n345["The sources of each origin<br/><small>Port</small>"]:::neutral
    n346["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n347["Where a package comes from<br/><small>Port</small>"]:::neutral
    n348["Playwright's API<br/><small>Standard</small>"]:::neutral
    n349["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n350["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n351["Playwright<br/><small>Package</small>"]:::held
    n352["Commands of a program<br/><small>Port</small>"]:::neutral
    n353["Programs run<br/><small>Port</small>"]:::neutral
    n354["Programs run in memory<br/><small>Function</small>"]:::held
    n355["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n356["What repairs a project<br/><small>Port</small>"]:::neutral
    n357["The options of every command<br/><small>Decision</small>"]:::neutral
    n358["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n359["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n360["List on several lines<br/><small>Syntax element</small>"]:::held
    n361["Type assertion<br/><small>Syntax element</small>"]:::held
    n362["Assignment<br/><small>Syntax element</small>"]:::held
    n363["Async function of a block<br/><small>Syntax element</small>"]:::held
    n364["Waiting<br/><small>Syntax element</small>"]:::held
    n365["Call<br/><small>Syntax element</small>"]:::held
    n366["Constant<br/><small>Syntax element</small>"]:::held
    n367["Default import<br/><small>Syntax element</small>"]:::held
    n368["Documentation comment<br/><small>Syntax element</small>"]:::held
    n369["Export<br/><small>Syntax element</small>"]:::held
    n370["Condition<br/><small>Syntax element</small>"]:::held
    n371["List on one line<br/><small>Syntax element</small>"]:::held
    n372["Comment<br/><small>Syntax element</small>"]:::held
    n373["Property access<br/><small>Syntax element</small>"]:::held
    n374["Title of a module<br/><small>Syntax element</small>"]:::held
    n375["Import of names<br/><small>Syntax element</small>"]:::held
    n376["Object on several lines<br/><small>Syntax element</small>"]:::held
    n377["Object<br/><small>Syntax element</small>"]:::held
    n378["Object type<br/><small>Syntax element</small>"]:::held
    n379["Optional property access<br/><small>Syntax element</small>"]:::held
    n380["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n381["Group<br/><small>Syntax element</small>"]:::held
    n382["Property<br/><small>Syntax element</small>"]:::held
    n383["Strict inequality<br/><small>Syntax element</small>"]:::held
    n384["Text<br/><small>Syntax element</small>"]:::held
    n385["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n386["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n387["CSSOM View<br/><small>Standard</small>"]:::neutral
    n388["HTTP<br/><small>Standard</small>"]:::neutral
    n389["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n390["Media types<br/><small>Standard</small>"]:::neutral
    n391["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n392["Server-sent events<br/><small>Standard</small>"]:::neutral
    n393["UI events<br/><small>Standard</small>"]:::neutral
    n394["URI<br/><small>Standard</small>"]:::neutral
    n395["Web Audio API<br/><small>Standard</small>"]:::neutral
    n396["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n216
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n299
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n308
  n19 -->|Serves| n103
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n77
  n20 -->|Written in| n329
  n21 -->|Depends on| n352
  n22 -->|Serves| n103
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n334
  n22 -->|Depends on| n353
  n22 -->|Depends on| n191
  n22 -->|Depends on| n20
  n22 -->|Depends on| n299
  n22 -->|Depends on| n308
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n103
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n178
  n23 -->|Depends on| n206
  n23 -->|Depends on| n20
  n23 -->|Depends on| n299
  n23 -->|Depends on| n8
  n23 -->|Depends on| n308
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n103
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n178
  n24 -->|Depends on| n206
  n24 -->|Depends on| n203
  n24 -->|Depends on| n20
  n24 -->|Depends on| n299
  n24 -->|Depends on| n8
  n24 -->|Depends on| n308
  n24 -->|Depends on| n10
  n25 -->|Serves| n103
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n334
  n25 -->|Depends on| n353
  n25 -->|Depends on| n20
  n25 -->|Depends on| n299
  n25 -->|Depends on| n9
  n25 -->|Depends on| n308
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
  n35 -->|Written in| n329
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
  n85 -->|Depends on| n393
  n86 -->|Implements| n94
  n87 -->|Implements| n98
  n87 -->|Depends on| n63
  n87 -->|Depends on| n396
  n88 -->|Implements| n95
  n88 -->|Depends on| n391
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
  n171 -->|Serves| n104
  n171 -->|Serves| n105
  n171 -->|Serves| n106
  n171 -->|Serves| n107
  n172 -->|Serves| n104
  n172 -->|Serves| n105
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n173 -->|Serves| n104
  n173 -->|Serves| n105
  n173 -->|Serves| n106
  n173 -->|Serves| n107
  n173 -->|Serves| n108
  n174 -->|Serves| n104
  n174 -->|Serves| n105
  n174 -->|Serves| n106
  n174 -->|Serves| n107
  n174 -->|Serves| n108
  n176 -->|Implements| n175
  n176 -->|Depends on| n186
  n176 -->|Depends on| n193
  n176 -->|Depends on| n202
  n176 -->|Depends on| n301
  n176 -->|Depends on| n303
  n176 -->|Depends on| n299
  n177 -->|Implements| n175
  n177 -->|Depends on| n186
  n177 -->|Depends on| n193
  n177 -->|Depends on| n192
  n177 -->|Depends on| n301
  n177 -->|Depends on| n303
  n177 -->|Depends on| n299
  n177 -->|Depends on| n10
  n179 -->|Serves| n106
  n179 -->|Implements| n178
  n179 -->|Implements| n180
  n181 -->|Serves| n106
  n181 -->|Depends on| n182
  n182 -->|Serves| n106
  n184 -->|Implements| n178
  n184 -->|Depends on| n185
  n184 -->|Depends on| n301
  n184 -->|Depends on| n303
  n184 -->|Depends on| n299
  n184 -->|Depends on| n10
  n184 -->|Depends on| n323
  n185 -->|Serves| n104
  n186 -->|Serves| n104
  n187 -->|Implements| n206
  n187 -->|Depends on| n193
  n187 -->|Depends on| n192
  n187 -->|Depends on| n301
  n187 -->|Depends on| n303
  n187 -->|Depends on| n299
  n187 -->|Depends on| n10
  n187 -->|Depends on| n11
  n187 -->|Depends on| n175
  n188 -->|Implements| n210
  n188 -->|Depends on| n193
  n188 -->|Depends on| n211
  n188 -->|Depends on| n209
  n188 -->|Depends on| n67
  n188 -->|Depends on| n301
  n188 -->|Depends on| n303
  n188 -->|Depends on| n299
  n188 -->|Depends on| n202
  n188 -->|Depends on| n8
  n188 -->|Depends on| n10
  n188 -->|Depends on| n11
  n189 -->|Implements| n216
  n189 -->|Depends on| n195
  n189 -->|Depends on| n194
  n189 -->|Depends on| n183
  n189 -->|Depends on| n16
  n189 -->|Depends on| n301
  n189 -->|Depends on| n303
  n189 -->|Depends on| n299
  n189 -->|Depends on| n302
  n189 -->|Depends on| n10
  n190 -->|Serves| n104
  n191 -->|Serves| n104
  n192 -->|Serves| n104
  n193 -->|Serves| n104
  n194 -->|Serves| n104
  n195 -->|Serves| n104
  n196 -->|Serves| n106
  n196 -->|Implements| n333
  n196 -->|Depends on| n205
  n196 -->|Depends on| n190
  n197 -->|Serves| n106
  n197 -->|Applied by| n333
  n197 -->|Applied by| n205
  n197 -->|Applied by| n196
  n198 -->|Serves| n106
  n199 -->|Serves| n106
  n199 -->|Implements| n203
  n200 -->|Serves| n106
  n200 -->|Implements| n203
  n200 -->|Depends on| n8
  n201 -->|Serves| n106
  n201 -->|Implements| n203
  n202 -->|Serves| n104
  n204 -->|Serves| n106
  n204 -->|Applied by| n203
  n204 -->|Applied by| n199
  n204 -->|Applied by| n201
  n204 -->|Applied by| n200
  n207 -->|Serves| n106
  n207 -->|Implements| n206
  n207 -->|Implements| n208
  n207 -->|Depends on| n193
  n207 -->|Depends on| n192
  n207 -->|Depends on| n10
  n211 -->|Serves| n106
  n211 -->|Depends on| n214
  n212 -->|Serves| n106
  n212 -->|Implements| n210
  n212 -->|Implements| n213
  n214 -->|Serves| n106
  n215 -->|Serves| n106
  n215 -->|Applied by| n202
  n215 -->|Applied by| n214
  n215 -->|Applied by| n211
  n215 -->|Applied by| n182
  n215 -->|Applied by| n181
  n215 -->|Applied by| n198
  n215 -->|Applied by| n210
  n215 -->|Applied by| n188
  n215 -->|Applied by| n213
  n215 -->|Applied by| n212
  n217 -->|Serves| n106
  n217 -->|Applied by| n183
  n217 -->|Applied by| n216
  n217 -->|Applied by| n189
  n217 -->|Applied by| n219
  n217 -->|Applied by| n218
  n218 -->|Serves| n106
  n218 -->|Implements| n216
  n218 -->|Implements| n219
  n220 -->|Serves| n106
  n220 -->|Implements| n234
  n220 -->|Depends on| n230
  n222 -->|Serves| n106
  n222 -->|Implements| n224
  n222 -->|Implements| n223
  n225 -->|Implements| n234
  n226 -->|Implements| n235
  n227 -->|Implements| n221
  n228 -->|Serves| n106
  n228 -->|Applied by| n234
  n228 -->|Applied by| n235
  n228 -->|Applied by| n221
  n228 -->|Applied by| n224
  n228 -->|Applied by| n225
  n228 -->|Applied by| n226
  n228 -->|Applied by| n227
  n228 -->|Applied by| n233
  n228 -->|Applied by| n220
  n228 -->|Applied by| n231
  n228 -->|Applied by| n222
  n229 -->|Written in| n329
  n231 -->|Serves| n106
  n231 -->|Implements| n221
  n231 -->|Implements| n232
  n231 -->|Depends on| n303
  n231 -->|Depends on| n388
  n231 -->|Depends on| n10
  n231 -->|Depends on| n229
  n233 -->|Implements| n224
  n236 -->|Chooses| n199
  n236 -->|In| n253
  n236 -->|Follows| n80
  n236 -->|Serves| n106
  n237 -->|Verifies| n2
  n237 -->|In| n274
  n237 -->|Depends on| n5
  n237 -->|Depends on| n266
  n237 -->|Depends on| n264
  n238 -->|Verifies| n92
  n238 -->|Verifies| n101
  n238 -->|Verifies| n82
  n238 -->|Verifies| n91
  n238 -->|In| n274
  n238 -->|Depends on| n94
  n238 -->|Depends on| n98
  n238 -->|Depends on| n97
  n238 -->|Depends on| n95
  n238 -->|Depends on| n96
  n238 -->|Depends on| n81
  n238 -->|Depends on| n100
  n238 -->|Depends on| n266
  n238 -->|Depends on| n8
  n238 -->|Depends on| n264
  n239 -->|Verifies| n15
  n239 -->|In| n274
  n239 -->|Depends on| n15
  n239 -->|Depends on| n266
  n239 -->|Depends on| n8
  n239 -->|Depends on| n264
  n240 -->|Serves| n106
  n240 -->|Applied by| n236
  n240 -->|Applied by| n278
  n241 -->|Verifies| n212
  n241 -->|Verifies| n181
  n241 -->|In| n274
  n241 -->|Depends on| n210
  n241 -->|Depends on| n213
  n241 -->|Depends on| n181
  n241 -->|Depends on| n266
  n241 -->|Depends on| n264
  n241 -->|Depends on| n8
  n242 -->|Chooses| n326
  n242 -->|In| n274
  n242 -->|Follows| n78
  n242 -->|Serves| n106
  n243 -->|Chooses| n196
  n243 -->|In| n274
  n243 -->|Follows| n78
  n243 -->|Serves| n106
  n244 -->|Verifies| n196
  n244 -->|Verifies| n268
  n244 -->|In| n274
  n244 -->|Depends on| n333
  n244 -->|Depends on| n266
  n244 -->|Depends on| n264
  n245 -->|Serves| n106
  n245 -->|Applied by| n246
  n245 -->|Applied by| n276
  n245 -->|Applied by| n271
  n245 -->|Applied by| n259
  n245 -->|Applied by| n242
  n245 -->|Applied by| n243
  n246 -->|Chooses| n92
  n246 -->|Chooses| n101
  n246 -->|Chooses| n82
  n246 -->|Chooses| n91
  n246 -->|Chooses| n335
  n246 -->|Chooses| n327
  n246 -->|Chooses| n212
  n246 -->|Chooses| n179
  n246 -->|Chooses| n207
  n246 -->|Chooses| n354
  n246 -->|Chooses| n220
  n246 -->|Chooses| n231
  n246 -->|Chooses| n222
  n246 -->|Chooses| n218
  n246 -->|Chooses| n36
  n246 -->|Chooses| n2
  n246 -->|Chooses| n200
  n246 -->|In| n274
  n246 -->|Follows| n80
  n246 -->|Serves| n106
  n247 -->|Verifies| n44
  n247 -->|In| n274
  n247 -->|Depends on| n39
  n247 -->|Depends on| n54
  n247 -->|Depends on| n53
  n247 -->|Depends on| n56
  n247 -->|Depends on| n8
  n247 -->|Depends on| n266
  n247 -->|Depends on| n264
  n248 -->|Verifies| n331
  n248 -->|Verifies| n330
  n248 -->|Verifies| n326
  n248 -->|In| n274
  n248 -->|Depends on| n331
  n248 -->|Depends on| n330
  n248 -->|Depends on| n265
  n248 -->|Depends on| n322
  n248 -->|Depends on| n340
  n248 -->|Depends on| n357
  n248 -->|Depends on| n299
  n248 -->|Depends on| n339
  n248 -->|Depends on| n264
  n248 -->|Depends on| n8
  n249 -->|Verifies| n199
  n249 -->|In| n253
  n249 -->|Depends on| n203
  n249 -->|Depends on| n255
  n249 -->|Depends on| n254
  n250 -->|Verifies| n23
  n250 -->|Verifies| n24
  n250 -->|Verifies| n179
  n250 -->|Verifies| n207
  n250 -->|Verifies| n270
  n250 -->|In| n274
  n250 -->|Depends on| n24
  n250 -->|Depends on| n23
  n250 -->|Depends on| n180
  n250 -->|Depends on| n208
  n250 -->|Depends on| n206
  n250 -->|Depends on| n266
  n250 -->|Depends on| n20
  n250 -->|Depends on| n264
  n250 -->|Depends on| n8
  n250 -->|Depends on| n299
  n251 -->|Verifies| n200
  n251 -->|In| n274
  n251 -->|Depends on| n203
  n251 -->|Depends on| n255
  n251 -->|Depends on| n254
  n252 -->|Verifies| n201
  n252 -->|In| n277
  n252 -->|Depends on| n203
  n252 -->|Depends on| n255
  n252 -->|Depends on| n254
  n254 -->|Written in| n267
  n256 -->|Verifies| n331
  n256 -->|Verifies| n330
  n256 -->|In| n279
  n256 -->|Depends on| n331
  n256 -->|Depends on| n265
  n256 -->|Depends on| n299
  n256 -->|Depends on| n339
  n256 -->|Depends on| n264
  n257 -->|Verifies| n25
  n257 -->|Verifies| n354
  n257 -->|Verifies| n269
  n257 -->|In| n274
  n257 -->|Depends on| n25
  n257 -->|Depends on| n334
  n257 -->|Depends on| n355
  n257 -->|Depends on| n266
  n257 -->|Depends on| n20
  n257 -->|Depends on| n264
  n257 -->|Depends on| n8
  n257 -->|Depends on| n9
  n257 -->|Depends on| n299
  n258 -->|Verifies| n24
  n258 -->|Verifies| n179
  n258 -->|Verifies| n207
  n258 -->|Verifies| n270
  n258 -->|In| n274
  n258 -->|Depends on| n24
  n258 -->|Depends on| n180
  n258 -->|Depends on| n208
  n258 -->|Depends on| n266
  n258 -->|Depends on| n20
  n258 -->|Depends on| n264
  n258 -->|Depends on| n8
  n258 -->|Depends on| n299
  n259 -->|Chooses| n44
  n259 -->|In| n274
  n259 -->|Follows| n75
  n259 -->|Serves| n106
  n260 -->|Verifies| n212
  n260 -->|Verifies| n211
  n260 -->|In| n274
  n260 -->|Depends on| n210
  n260 -->|Depends on| n213
  n260 -->|Depends on| n211
  n260 -->|Depends on| n266
  n260 -->|Depends on| n264
  n260 -->|Depends on| n8
  n261 -->|Verifies| n220
  n261 -->|Verifies| n231
  n261 -->|Verifies| n222
  n261 -->|Verifies| n226
  n261 -->|In| n274
  n261 -->|Depends on| n234
  n261 -->|Depends on| n230
  n261 -->|Depends on| n221
  n261 -->|Depends on| n232
  n261 -->|Depends on| n235
  n261 -->|Depends on| n224
  n261 -->|Depends on| n223
  n261 -->|Depends on| n303
  n261 -->|Depends on| n10
  n261 -->|Depends on| n266
  n261 -->|Depends on| n264
  n262 -->|Verifies| n17
  n262 -->|Verifies| n218
  n262 -->|Verifies| n36
  n262 -->|Verifies| n263
  n262 -->|In| n274
  n262 -->|Depends on| n17
  n262 -->|Depends on| n219
  n262 -->|Depends on| n38
  n262 -->|Depends on| n266
  n262 -->|Depends on| n20
  n262 -->|Depends on| n264
  n262 -->|Depends on| n8
  n262 -->|Depends on| n10
  n262 -->|Depends on| n299
  n262 -->|Depends on| n308
  n263 -->|Serves| n106
  n263 -->|Implements| n18
  n263 -->|Depends on| n266
  n264 -->|Written in| n267
  n268 -->|Serves| n106
  n268 -->|Implements| n205
  n268 -->|Depends on| n266
  n269 -->|Serves| n106
  n269 -->|Implements| n26
  n269 -->|Depends on| n266
  n270 -->|Serves| n106
  n270 -->|Implements| n27
  n270 -->|Depends on| n266
  n271 -->|Chooses| n270
  n271 -->|Chooses| n269
  n271 -->|Chooses| n263
  n271 -->|Chooses| n272
  n271 -->|Chooses| n268
  n271 -->|In| n274
  n271 -->|Follows| n80
  n271 -->|Serves| n106
  n272 -->|Serves| n106
  n272 -->|Implements| n28
  n272 -->|Depends on| n266
  n273 -->|Verifies| n22
  n273 -->|Verifies| n354
  n273 -->|Verifies| n335
  n273 -->|Verifies| n272
  n273 -->|In| n274
  n273 -->|Depends on| n22
  n273 -->|Depends on| n334
  n273 -->|Depends on| n336
  n273 -->|Depends on| n355
  n273 -->|Depends on| n266
  n273 -->|Depends on| n20
  n273 -->|Depends on| n264
  n273 -->|Depends on| n299
  n275 -->|Verifies| n335
  n275 -->|Verifies| n327
  n275 -->|In| n274
  n275 -->|Depends on| n334
  n275 -->|Depends on| n336
  n275 -->|Depends on| n337
  n275 -->|Depends on| n328
  n275 -->|Depends on| n266
  n275 -->|Depends on| n264
  n275 -->|Depends on| n10
  n275 -->|Depends on| n8
  n276 -->|Chooses| n226
  n276 -->|In| n274
  n276 -->|Follows| n75
  n276 -->|Serves| n106
  n278 -->|Chooses| n201
  n278 -->|In| n277
  n278 -->|Follows| n80
  n278 -->|Serves| n106
  n280 -->|Serves| n109
  n281 -->|Serves| n109
  n282 -->|Serves| n109
  n283 -->|Serves| n109
  n284 -->|Serves| n109
  n284 -->|Applied by| n289
  n285 -->|Ships| n297
  n285 -->|Follows the policy| n298
  n287 -->|Runs elsewhere| n288
  n287 -->|Its writer's settings| n286
  n288 -->|Ships| n297
  n288 -->|Programs assembled for| n315
  n289 -->|Chooses| n200
  n289 -->|In| n315
  n289 -->|Follows| n80
  n290 -->|Serves| n109
  n292 -->|Runs elsewhere| n285
  n292 -->|Its writer's settings| n291
  n293 -->|Serves| n109
  n294 -->|Serves| n109
  n295 -->|Ships| n292
  n295 -->|Ships| n287
  n296 -->|Serves| n109
  n298 -->|Its obligations| n283
  n298 -->|Its obligations| n293
  n298 -->|Its obligations| n282
  n298 -->|Its obligations| n294
  n298 -->|Its obligations| n290
  n298 -->|Its obligations| n280
  n298 -->|Its obligations| n281
  n298 -->|Its obligations| n296
  n299 -->|Serves| n104
  n300 -->|Serves| n104
  n301 -->|Serves| n104
  n302 -->|Serves| n104
  n303 -->|Serves| n104
  n304 -->|Serves| n104
  n305 -->|Serves| n104
  n306 -->|Serves| n104
  n307 -->|Serves| n104
  n308 -->|Serves| n104
  n310 -->|Serves| n106
  n311 -->|Chooses| n326
  n311 -->|Chooses| n332
  n311 -->|Chooses| n42
  n311 -->|Chooses| n341
  n311 -->|Chooses| n225
  n311 -->|Chooses| n226
  n311 -->|Chooses| n227
  n311 -->|Chooses| n233
  n311 -->|Chooses| n44
  n311 -->|In| n315
  n312 -->|Serves| n106
  n313 -->|Serves| n106
  n313 -->|Applied by| n314
  n314 -->|In| n274
  n314 -->|Follows| n80
  n314 -->|Serves| n106
  n316 -->|Serves| n106
  n317 -->|Chooses| n85
  n317 -->|In| n309
  n318 -->|Chooses| n189
  n318 -->|In| n315
  n319 -->|Serves| n106
  n319 -->|Applied by| n311
  n319 -->|Applied by| n317
  n319 -->|Applied by| n318
  n320 -->|Serves| n104
  n321 -->|Serves| n104
  n323 -->|Serves| n104
  n324 -->|Serves| n104
  n326 -->|Serves| n106
  n326 -->|Implements| n325
  n326 -->|Depends on| n390
  n326 -->|Depends on| n322
  n326 -->|Depends on| n8
  n327 -->|Implements| n337
  n327 -->|Implements| n328
  n327 -->|Depends on| n8
  n330 -->|Serves| n106
  n330 -->|Depends on| n340
  n330 -->|Depends on| n357
  n330 -->|Depends on| n9
  n330 -->|Depends on| n8
  n331 -->|Serves| n106
  n331 -->|Depends on| n330
  n331 -->|Depends on| n325
  n331 -->|Depends on| n340
  n331 -->|Depends on| n357
  n331 -->|Depends on| n299
  n331 -->|Depends on| n11
  n331 -->|Depends on| n9
  n331 -->|Depends on| n339
  n332 -->|Implements| n352
  n332 -->|Depends on| n299
  n332 -->|Depends on| n331
  n335 -->|Implements| n334
  n335 -->|Implements| n336
  n335 -->|Depends on| n15
  n335 -->|Depends on| n10
  n339 -->|Written in| n329
  n340 -->|Serves| n104
  n341 -->|Implements| n334
  n341 -->|Depends on| n16
  n341 -->|Depends on| n302
  n343 -->|Implements| n352
  n343 -->|Depends on| n300
  n343 -->|Depends on| n299
  n343 -->|Depends on| n11
  n343 -->|Depends on| n331
  n344 -->|Implements| n353
  n344 -->|Depends on| n301
  n344 -->|Depends on| n303
  n344 -->|Depends on| n299
  n344 -->|Depends on| n308
  n346 -->|Serves| n106
  n348 -->|Serves| n104
  n349 -->|Implements| n337
  n349 -->|Uses| n351
  n349 -->|Depends on| n338
  n349 -->|Depends on| n348
  n349 -->|Depends on| n8
  n349 -->|Depends on| n67
  n350 -->|Implements| n342
  n350 -->|Uses| n351
  n350 -->|Depends on| n359
  n354 -->|Serves| n106
  n354 -->|Implements| n353
  n354 -->|Implements| n355
  n354 -->|Depends on| n299
  n354 -->|Depends on| n334
  n358 -->|Serves| n106
  n358 -->|Applied by| n352
  n358 -->|Applied by| n343
  n358 -->|Applied by| n332
  n358 -->|Applied by| n342
  n358 -->|Applied by| n350
  n358 -->|Applied by| n356
  n358 -->|Applied by| n334
  n358 -->|Applied by| n336
  n358 -->|Applied by| n341
  n358 -->|Applied by| n335
  n358 -->|Applied by| n337
  n358 -->|Applied by| n349
  n358 -->|Applied by| n328
  n358 -->|Applied by| n327
  n358 -->|Applied by| n347
  n359 -->|Written in| n329
  n360 -->|Defined by| n385
  n360 -->|Read in| n56
  n360 -->|Depends on| n385
  n361 -->|Defined by| n385
  n361 -->|Read in| n56
  n361 -->|Depends on| n385
  n362 -->|Defined by| n385
  n362 -->|Read in| n56
  n362 -->|Depends on| n385
  n363 -->|Defined by| n385
  n363 -->|Read in| n56
  n363 -->|Depends on| n385
  n364 -->|Defined by| n385
  n364 -->|Read in| n56
  n364 -->|Depends on| n385
  n365 -->|Defined by| n385
  n365 -->|Read in| n56
  n365 -->|Depends on| n385
  n366 -->|Defined by| n385
  n366 -->|Read in| n56
  n366 -->|Depends on| n385
  n367 -->|Defined by| n385
  n367 -->|Read in| n56
  n367 -->|Depends on| n385
  n367 -->|Depends on| n384
  n368 -->|Defined by| n385
  n368 -->|Read in| n56
  n368 -->|Depends on| n385
  n369 -->|Defined by| n385
  n369 -->|Read in| n56
  n369 -->|Depends on| n385
  n370 -->|Defined by| n385
  n370 -->|Read in| n56
  n370 -->|Depends on| n385
  n371 -->|Defined by| n385
  n371 -->|Read in| n56
  n371 -->|Depends on| n385
  n372 -->|Defined by| n385
  n372 -->|Read in| n56
  n372 -->|Depends on| n385
  n373 -->|Defined by| n385
  n373 -->|Read in| n56
  n373 -->|Depends on| n385
  n374 -->|Defined by| n385
  n374 -->|Read in| n56
  n374 -->|Depends on| n385
  n375 -->|Defined by| n385
  n375 -->|Read in| n56
  n375 -->|Depends on| n385
  n375 -->|Depends on| n384
  n376 -->|Defined by| n385
  n376 -->|Read in| n56
  n376 -->|Depends on| n385
  n377 -->|Defined by| n385
  n377 -->|Read in| n56
  n377 -->|Depends on| n385
  n377 -->|Depends on| n8
  n378 -->|Defined by| n385
  n378 -->|Read in| n56
  n378 -->|Depends on| n385
  n379 -->|Defined by| n385
  n379 -->|Read in| n56
  n379 -->|Depends on| n385
  n380 -->|Defined by| n385
  n380 -->|Read in| n56
  n380 -->|Depends on| n385
  n381 -->|Defined by| n385
  n381 -->|Read in| n56
  n381 -->|Depends on| n385
  n382 -->|Defined by| n385
  n382 -->|Read in| n56
  n382 -->|Depends on| n385
  n382 -->|Depends on| n384
  n383 -->|Defined by| n385
  n383 -->|Read in| n56
  n383 -->|Depends on| n385
  n384 -->|Defined by| n385
  n384 -->|Read in| n56
  n384 -->|Depends on| n385
  n386 -->|Defined by| n385
  n386 -->|Read in| n56
  n386 -->|Depends on| n385
  n387 -->|Serves| n104
  n388 -->|Serves| n104
  n389 -->|Serves| n104
  n390 -->|Serves| n104
  n391 -->|Serves| n104
  n392 -->|Serves| n104
  n393 -->|Serves| n104
  n394 -->|Serves| n104
  n395 -->|Serves| n104
  n396 -->|Serves| n104
  n45 -.->|Refines| n10
  n385 -.->|Refines| n323
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
