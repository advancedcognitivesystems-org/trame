# Layers

*The graph in force on 26 December 2026, ordered by distance to the goals.*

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
    n172["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n177["The automatic merge<br/><small>Port</small>"]:::neutral
    n178["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n179["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n180["The branches<br/><small>Port</small>"]:::neutral
    n181["Branches kept in memory<br/><small>Function</small>"]:::held
    n182["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n183["An environment compared with its settings<br/><small>Function</small>"]:::held
    n184["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n185["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n186["Git's branches<br/><small>Implementation</small>"]:::neutral
    n187["Git's command line<br/><small>Standard</small>"]:::neutral
    n188["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n189["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n190["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n191["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n192["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n193["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n194["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n195["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n196["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n197["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n198["A project's history on GitHub<br/><small>Function</small>"]:::held
    n199["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n200["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n201["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n202["Members kept in memory<br/><small>Function</small>"]:::held
    n203["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n204["Merged by a person<br/><small>Function</small>"]:::held
    n205["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n206["Merged when it holds<br/><small>Function</small>"]:::held
    n207["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n208["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n209["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n210["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n211["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n212["The members of a platform<br/><small>Port</small>"]:::neutral
    n213["Pull requests<br/><small>Port</small>"]:::neutral
    n214["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n215["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n216["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n217["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n218["A repository compared with its settings<br/><small>Function</small>"]:::held
    n219["A repository kept in memory<br/><small>Function</small>"]:::held
    n220["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n221["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n222["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n223["The runs of a repository<br/><small>Port</small>"]:::neutral
    n224["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n225["Runs kept in memory<br/><small>Function</small>"]:::held
    n226["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n227["A clock stopped<br/><small>Function</small>"]:::held
    n228["Serving HTTP<br/><small>Port</small>"]:::neutral
    n229["Lines kept<br/><small>Function</small>"]:::held
    n230["The lines printed<br/><small>Port</small>"]:::neutral
    n231["Printing as it goes<br/><small>Port</small>"]:::neutral
    n232["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n233["The machine's timers<br/><small>Implementation</small>"]:::held
    n234["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n235["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n236["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n237["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n238["A server in memory<br/><small>Function</small>"]:::held
    n239["The server asked<br/><small>Port</small>"]:::neutral
    n240["The standard output<br/><small>Implementation</small>"]:::neutral
    n241["The clock<br/><small>Port</small>"]:::neutral
    n242["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n243["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n244["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n245["The device, in memory<br/><small>Scenario</small>"]:::held
    n246["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n247["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n248["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n249["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n250["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n251["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n252["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n253["In memory<br/><small>Technical choice</small>"]:::held
    n254["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n255["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n256["Members given as decided<br/><small>Scenario</small>"]:::held
    n257["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n258["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n259["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n260["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n261["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n262["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n263["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n264["Merged by a person<br/><small>Environment</small>"]:::neutral
    n265["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n266["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n267["Documents without a format<br/><small>Scenario</small>"]:::held
    n268["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n269["A pull request opened<br/><small>Scenario</small>"]:::held
    n270["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n271["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n272["Running, in memory<br/><small>Scenario</small>"]:::held
    n273["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n274["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n275["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n276["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n277["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n278["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n279["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n280["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n281["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n282["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n283["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n284["A site made from its projects<br/><small>Scenario</small>"]:::held
    n285["Test<br/><small>Environment</small>"]:::neutral
    n286["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n287["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n288["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n289["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n290["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n291["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n292["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n293["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n294["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n295["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n296["The next version<br/><small>Shipment</small>"]:::held
    n297["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n298["The npm workflow<br/><small>Artefact</small>"]:::held
    n299["On npm<br/><small>Shipment</small>"]:::held
    n300["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n301["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n302["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n303["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n304["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n305["Its rules held<br/><small>Obligation</small>"]:::neutral
    n306["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n307["What it states, published<br/><small>Obligation</small>"]:::neutral
    n308["The standard library<br/><small>Artefact</small>"]:::held
    n309["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n310["Exit status<br/><small>Standard</small>"]:::neutral
    n311["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n312["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n313["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n314["Node.js events<br/><small>Standard</small>"]:::neutral
    n315["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n316["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n317["npm's command line<br/><small>Standard</small>"]:::neutral
    n318["npm's manifest<br/><small>Standard</small>"]:::neutral
    n319["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n320["Browser<br/><small>Environment</small>"]:::neutral
    n321["commands<br/><small>Package</small>"]:::neutral
    n322["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n323["documents<br/><small>Package</small>"]:::neutral
    n324["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n325["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n326["Local<br/><small>Environment</small>"]:::neutral
    n327["npm<br/><small>Package</small>"]:::neutral
    n328["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n329["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n330["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n331["Positions in a file<br/><small>Standard</small>"]:::neutral
    n332["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n333["JSON formatting<br/><small>Decision</small>"]:::neutral
    n334["Text file<br/><small>Standard</small>"]:::neutral
    n335["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n336["Formats of an answer<br/><small>Port</small>"]:::neutral
    n337["Documents in JSON<br/><small>Function</small>"]:::held
    n338["A browser kept in memory<br/><small>Function</small>"]:::held
    n339["Browser script<br/><small>Port</small>"]:::neutral
    n340["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n341["A command's line, read<br/><small>Function</small>"]:::held
    n342["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n343["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n344["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n345["Project files<br/><small>Port</small>"]:::neutral
    n346["Files kept in memory<br/><small>Function</small>"]:::held
    n347["Files written<br/><small>Port</small>"]:::neutral
    n348["Headless browser<br/><small>Port</small>"]:::neutral
    n349["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n350["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n351["Long options<br/><small>Standard</small>"]:::neutral
    n352["The machine's files<br/><small>Implementation</small>"]:::neutral
    n353["What the machine must also have<br/><small>Port</small>"]:::neutral
    n354["Node's command line<br/><small>Implementation</small>"]:::neutral
    n355["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n356["The sources of each origin<br/><small>Port</small>"]:::neutral
    n357["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n358["Where a package comes from<br/><small>Port</small>"]:::neutral
    n359["Playwright's API<br/><small>Standard</small>"]:::neutral
    n360["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n361["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n362["Playwright<br/><small>Package</small>"]:::held
    n363["Commands of a program<br/><small>Port</small>"]:::neutral
    n364["Programs run<br/><small>Port</small>"]:::neutral
    n365["Programs run in memory<br/><small>Function</small>"]:::held
    n366["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n367["What repairs a project<br/><small>Port</small>"]:::neutral
    n368["The options of every command<br/><small>Decision</small>"]:::neutral
    n369["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n370["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n371["List on several lines<br/><small>Syntax element</small>"]:::held
    n372["Type assertion<br/><small>Syntax element</small>"]:::held
    n373["Assignment<br/><small>Syntax element</small>"]:::held
    n374["Async function of a block<br/><small>Syntax element</small>"]:::held
    n375["Waiting<br/><small>Syntax element</small>"]:::held
    n376["Call<br/><small>Syntax element</small>"]:::held
    n377["Constant<br/><small>Syntax element</small>"]:::held
    n378["Default import<br/><small>Syntax element</small>"]:::held
    n379["Documentation comment<br/><small>Syntax element</small>"]:::held
    n380["Export<br/><small>Syntax element</small>"]:::held
    n381["Condition<br/><small>Syntax element</small>"]:::held
    n382["List on one line<br/><small>Syntax element</small>"]:::held
    n383["Comment<br/><small>Syntax element</small>"]:::held
    n384["Property access<br/><small>Syntax element</small>"]:::held
    n385["Title of a module<br/><small>Syntax element</small>"]:::held
    n386["Import of names<br/><small>Syntax element</small>"]:::held
    n387["Object on several lines<br/><small>Syntax element</small>"]:::held
    n388["Object<br/><small>Syntax element</small>"]:::held
    n389["Object type<br/><small>Syntax element</small>"]:::held
    n390["Optional property access<br/><small>Syntax element</small>"]:::held
    n391["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n392["Group<br/><small>Syntax element</small>"]:::held
    n393["Property<br/><small>Syntax element</small>"]:::held
    n394["Strict inequality<br/><small>Syntax element</small>"]:::held
    n395["Text<br/><small>Syntax element</small>"]:::held
    n396["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n397["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n398["CSSOM View<br/><small>Standard</small>"]:::neutral
    n399["HTTP<br/><small>Standard</small>"]:::neutral
    n400["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n401["Media types<br/><small>Standard</small>"]:::neutral
    n402["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n403["Server-sent events<br/><small>Standard</small>"]:::neutral
    n404["UI events<br/><small>Standard</small>"]:::neutral
    n405["URI<br/><small>Standard</small>"]:::neutral
    n406["Web Audio API<br/><small>Standard</small>"]:::neutral
    n407["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n223
  n17 -->|Depends on| n41
  n17 -->|Depends on| n20
  n17 -->|Depends on| n310
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n319
  n19 -->|Serves| n103
  n19 -->|Applied by| n21
  n19 -->|Applied by| n24
  n19 -->|Applied by| n23
  n19 -->|Applied by| n25
  n19 -->|Applied by| n77
  n20 -->|Written in| n340
  n21 -->|Depends on| n363
  n22 -->|Serves| n103
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n28
  n22 -->|Depends on| n345
  n22 -->|Depends on| n364
  n22 -->|Depends on| n193
  n22 -->|Depends on| n20
  n22 -->|Depends on| n310
  n22 -->|Depends on| n319
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n103
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n27
  n23 -->|Depends on| n180
  n23 -->|Depends on| n213
  n23 -->|Depends on| n20
  n23 -->|Depends on| n310
  n23 -->|Depends on| n8
  n23 -->|Depends on| n319
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n103
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n27
  n24 -->|Depends on| n180
  n24 -->|Depends on| n213
  n24 -->|Depends on| n208
  n24 -->|Depends on| n20
  n24 -->|Depends on| n310
  n24 -->|Depends on| n8
  n24 -->|Depends on| n319
  n24 -->|Depends on| n10
  n25 -->|Serves| n103
  n25 -->|Part of| n21
  n25 -->|For| n6
  n25 -->|Depends on| n26
  n25 -->|Depends on| n345
  n25 -->|Depends on| n364
  n25 -->|Depends on| n20
  n25 -->|Depends on| n310
  n25 -->|Depends on| n9
  n25 -->|Depends on| n319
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
  n35 -->|Written in| n340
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
  n85 -->|Depends on| n404
  n86 -->|Implements| n94
  n87 -->|Implements| n98
  n87 -->|Depends on| n63
  n87 -->|Depends on| n407
  n88 -->|Implements| n95
  n88 -->|Depends on| n402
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
  n172 -->|Serves| n102
  n172 -->|Serves| n103
  n172 -->|Serves| n104
  n172 -->|Serves| n105
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n172 -->|Serves| n108
  n172 -->|Serves| n109
  n173 -->|Serves| n104
  n173 -->|Serves| n105
  n173 -->|Serves| n106
  n173 -->|Serves| n107
  n174 -->|Serves| n104
  n174 -->|Serves| n105
  n174 -->|Serves| n106
  n174 -->|Serves| n107
  n175 -->|Serves| n104
  n175 -->|Serves| n105
  n175 -->|Serves| n106
  n175 -->|Serves| n107
  n175 -->|Serves| n108
  n176 -->|Serves| n104
  n176 -->|Serves| n105
  n176 -->|Serves| n106
  n176 -->|Serves| n107
  n176 -->|Serves| n108
  n178 -->|Implements| n177
  n178 -->|Depends on| n188
  n178 -->|Depends on| n195
  n178 -->|Depends on| n207
  n178 -->|Depends on| n312
  n178 -->|Depends on| n314
  n178 -->|Depends on| n310
  n179 -->|Implements| n177
  n179 -->|Depends on| n188
  n179 -->|Depends on| n195
  n179 -->|Depends on| n194
  n179 -->|Depends on| n312
  n179 -->|Depends on| n314
  n179 -->|Depends on| n310
  n179 -->|Depends on| n10
  n181 -->|Serves| n106
  n181 -->|Implements| n180
  n181 -->|Implements| n182
  n183 -->|Serves| n106
  n183 -->|Depends on| n184
  n184 -->|Serves| n106
  n186 -->|Implements| n180
  n186 -->|Depends on| n187
  n186 -->|Depends on| n312
  n186 -->|Depends on| n314
  n186 -->|Depends on| n310
  n186 -->|Depends on| n10
  n186 -->|Depends on| n334
  n187 -->|Serves| n104
  n188 -->|Serves| n104
  n189 -->|Implements| n213
  n189 -->|Depends on| n195
  n189 -->|Depends on| n194
  n189 -->|Depends on| n312
  n189 -->|Depends on| n314
  n189 -->|Depends on| n310
  n189 -->|Depends on| n10
  n189 -->|Depends on| n11
  n189 -->|Depends on| n177
  n190 -->|Implements| n217
  n190 -->|Depends on| n195
  n190 -->|Depends on| n218
  n190 -->|Depends on| n216
  n190 -->|Depends on| n67
  n190 -->|Depends on| n312
  n190 -->|Depends on| n314
  n190 -->|Depends on| n310
  n190 -->|Depends on| n207
  n190 -->|Depends on| n8
  n190 -->|Depends on| n10
  n190 -->|Depends on| n11
  n191 -->|Implements| n223
  n191 -->|Depends on| n197
  n191 -->|Depends on| n196
  n191 -->|Depends on| n185
  n191 -->|Depends on| n16
  n191 -->|Depends on| n312
  n191 -->|Depends on| n314
  n191 -->|Depends on| n310
  n191 -->|Depends on| n313
  n191 -->|Depends on| n10
  n192 -->|Serves| n104
  n193 -->|Serves| n104
  n194 -->|Serves| n104
  n195 -->|Serves| n104
  n196 -->|Serves| n104
  n197 -->|Serves| n104
  n198 -->|Serves| n106
  n198 -->|Implements| n344
  n198 -->|Depends on| n210
  n198 -->|Depends on| n192
  n199 -->|Serves| n106
  n199 -->|Applied by| n344
  n199 -->|Applied by| n210
  n199 -->|Applied by| n198
  n200 -->|Serves| n106
  n201 -->|Serves| n106
  n202 -->|Serves| n106
  n202 -->|Implements| n212
  n202 -->|Implements| n203
  n202 -->|Depends on| n211
  n204 -->|Serves| n106
  n204 -->|Implements| n208
  n205 -->|Serves| n106
  n205 -->|Implements| n208
  n205 -->|Depends on| n8
  n206 -->|Serves| n106
  n206 -->|Implements| n208
  n207 -->|Serves| n104
  n209 -->|Serves| n106
  n209 -->|Applied by| n208
  n209 -->|Applied by| n204
  n209 -->|Applied by| n206
  n209 -->|Applied by| n205
  n214 -->|Serves| n106
  n214 -->|Implements| n213
  n214 -->|Implements| n215
  n214 -->|Depends on| n195
  n214 -->|Depends on| n194
  n214 -->|Depends on| n10
  n218 -->|Serves| n106
  n218 -->|Depends on| n221
  n219 -->|Serves| n106
  n219 -->|Implements| n217
  n219 -->|Implements| n220
  n221 -->|Serves| n106
  n222 -->|Serves| n106
  n222 -->|Applied by| n207
  n222 -->|Applied by| n221
  n222 -->|Applied by| n218
  n222 -->|Applied by| n184
  n222 -->|Applied by| n183
  n222 -->|Applied by| n200
  n222 -->|Applied by| n217
  n222 -->|Applied by| n190
  n222 -->|Applied by| n220
  n222 -->|Applied by| n219
  n224 -->|Serves| n106
  n224 -->|Applied by| n185
  n224 -->|Applied by| n223
  n224 -->|Applied by| n191
  n224 -->|Applied by| n226
  n224 -->|Applied by| n225
  n225 -->|Serves| n106
  n225 -->|Implements| n223
  n225 -->|Implements| n226
  n227 -->|Serves| n106
  n227 -->|Implements| n241
  n227 -->|Depends on| n237
  n229 -->|Serves| n106
  n229 -->|Implements| n231
  n229 -->|Implements| n230
  n232 -->|Implements| n241
  n233 -->|Implements| n242
  n234 -->|Implements| n228
  n235 -->|Serves| n106
  n235 -->|Applied by| n241
  n235 -->|Applied by| n242
  n235 -->|Applied by| n228
  n235 -->|Applied by| n231
  n235 -->|Applied by| n232
  n235 -->|Applied by| n233
  n235 -->|Applied by| n234
  n235 -->|Applied by| n240
  n235 -->|Applied by| n227
  n235 -->|Applied by| n238
  n235 -->|Applied by| n229
  n236 -->|Written in| n340
  n238 -->|Serves| n106
  n238 -->|Implements| n228
  n238 -->|Implements| n239
  n238 -->|Depends on| n314
  n238 -->|Depends on| n399
  n238 -->|Depends on| n10
  n238 -->|Depends on| n236
  n240 -->|Implements| n231
  n243 -->|Chooses| n204
  n243 -->|In| n264
  n243 -->|Follows| n80
  n243 -->|Serves| n106
  n244 -->|Verifies| n2
  n244 -->|In| n285
  n244 -->|Depends on| n5
  n244 -->|Depends on| n277
  n244 -->|Depends on| n275
  n245 -->|Verifies| n92
  n245 -->|Verifies| n101
  n245 -->|Verifies| n82
  n245 -->|Verifies| n91
  n245 -->|In| n285
  n245 -->|Depends on| n94
  n245 -->|Depends on| n98
  n245 -->|Depends on| n97
  n245 -->|Depends on| n95
  n245 -->|Depends on| n96
  n245 -->|Depends on| n81
  n245 -->|Depends on| n100
  n245 -->|Depends on| n277
  n245 -->|Depends on| n8
  n245 -->|Depends on| n275
  n246 -->|Verifies| n15
  n246 -->|In| n285
  n246 -->|Depends on| n15
  n246 -->|Depends on| n277
  n246 -->|Depends on| n8
  n246 -->|Depends on| n275
  n247 -->|Serves| n106
  n247 -->|Applied by| n243
  n247 -->|Applied by| n289
  n248 -->|Verifies| n219
  n248 -->|Verifies| n183
  n248 -->|In| n285
  n248 -->|Depends on| n217
  n248 -->|Depends on| n220
  n248 -->|Depends on| n183
  n248 -->|Depends on| n277
  n248 -->|Depends on| n275
  n248 -->|Depends on| n8
  n249 -->|Chooses| n337
  n249 -->|In| n285
  n249 -->|Follows| n78
  n249 -->|Serves| n106
  n250 -->|Chooses| n198
  n250 -->|In| n285
  n250 -->|Follows| n78
  n250 -->|Serves| n106
  n251 -->|Verifies| n198
  n251 -->|Verifies| n279
  n251 -->|In| n285
  n251 -->|Depends on| n344
  n251 -->|Depends on| n277
  n251 -->|Depends on| n275
  n252 -->|Serves| n106
  n252 -->|Applied by| n253
  n252 -->|Applied by| n287
  n252 -->|Applied by| n282
  n252 -->|Applied by| n270
  n252 -->|Applied by| n249
  n252 -->|Applied by| n250
  n253 -->|Chooses| n92
  n253 -->|Chooses| n101
  n253 -->|Chooses| n82
  n253 -->|Chooses| n91
  n253 -->|Chooses| n346
  n253 -->|Chooses| n338
  n253 -->|Chooses| n219
  n253 -->|Chooses| n181
  n253 -->|Chooses| n214
  n253 -->|Chooses| n365
  n253 -->|Chooses| n227
  n253 -->|Chooses| n238
  n253 -->|Chooses| n229
  n253 -->|Chooses| n225
  n253 -->|Chooses| n36
  n253 -->|Chooses| n2
  n253 -->|Chooses| n205
  n253 -->|In| n285
  n253 -->|Follows| n80
  n253 -->|Serves| n106
  n254 -->|Verifies| n44
  n254 -->|In| n285
  n254 -->|Depends on| n39
  n254 -->|Depends on| n54
  n254 -->|Depends on| n53
  n254 -->|Depends on| n56
  n254 -->|Depends on| n8
  n254 -->|Depends on| n277
  n254 -->|Depends on| n275
  n255 -->|Verifies| n342
  n255 -->|Verifies| n341
  n255 -->|Verifies| n337
  n255 -->|In| n285
  n255 -->|Depends on| n342
  n255 -->|Depends on| n341
  n255 -->|Depends on| n276
  n255 -->|Depends on| n333
  n255 -->|Depends on| n351
  n255 -->|Depends on| n368
  n255 -->|Depends on| n310
  n255 -->|Depends on| n350
  n255 -->|Depends on| n275
  n255 -->|Depends on| n8
  n256 -->|Verifies| n201
  n256 -->|Verifies| n202
  n256 -->|In| n285
  n256 -->|Depends on| n212
  n256 -->|Depends on| n203
  n256 -->|Depends on| n201
  n256 -->|Depends on| n259
  n256 -->|Depends on| n275
  n256 -->|Depends on| n8
  n257 -->|Chooses| n202
  n257 -->|In| n285
  n257 -->|Follows| n78
  n257 -->|Serves| n106
  n258 -->|Serves| n106
  n258 -->|Applied by| n257
  n260 -->|Verifies| n204
  n260 -->|In| n264
  n260 -->|Depends on| n208
  n260 -->|Depends on| n266
  n260 -->|Depends on| n265
  n261 -->|Verifies| n23
  n261 -->|Verifies| n24
  n261 -->|Verifies| n181
  n261 -->|Verifies| n214
  n261 -->|Verifies| n281
  n261 -->|In| n285
  n261 -->|Depends on| n24
  n261 -->|Depends on| n23
  n261 -->|Depends on| n182
  n261 -->|Depends on| n215
  n261 -->|Depends on| n213
  n261 -->|Depends on| n277
  n261 -->|Depends on| n20
  n261 -->|Depends on| n275
  n261 -->|Depends on| n8
  n261 -->|Depends on| n310
  n262 -->|Verifies| n205
  n262 -->|In| n285
  n262 -->|Depends on| n208
  n262 -->|Depends on| n266
  n262 -->|Depends on| n265
  n263 -->|Verifies| n206
  n263 -->|In| n288
  n263 -->|Depends on| n208
  n263 -->|Depends on| n266
  n263 -->|Depends on| n265
  n265 -->|Written in| n278
  n267 -->|Verifies| n342
  n267 -->|Verifies| n341
  n267 -->|In| n290
  n267 -->|Depends on| n342
  n267 -->|Depends on| n276
  n267 -->|Depends on| n310
  n267 -->|Depends on| n350
  n267 -->|Depends on| n275
  n268 -->|Verifies| n25
  n268 -->|Verifies| n365
  n268 -->|Verifies| n280
  n268 -->|In| n285
  n268 -->|Depends on| n25
  n268 -->|Depends on| n345
  n268 -->|Depends on| n366
  n268 -->|Depends on| n277
  n268 -->|Depends on| n20
  n268 -->|Depends on| n275
  n268 -->|Depends on| n8
  n268 -->|Depends on| n9
  n268 -->|Depends on| n310
  n269 -->|Verifies| n24
  n269 -->|Verifies| n181
  n269 -->|Verifies| n214
  n269 -->|Verifies| n281
  n269 -->|In| n285
  n269 -->|Depends on| n24
  n269 -->|Depends on| n182
  n269 -->|Depends on| n215
  n269 -->|Depends on| n277
  n269 -->|Depends on| n20
  n269 -->|Depends on| n275
  n269 -->|Depends on| n8
  n269 -->|Depends on| n310
  n270 -->|Chooses| n44
  n270 -->|In| n285
  n270 -->|Follows| n75
  n270 -->|Serves| n106
  n271 -->|Verifies| n219
  n271 -->|Verifies| n218
  n271 -->|In| n285
  n271 -->|Depends on| n217
  n271 -->|Depends on| n220
  n271 -->|Depends on| n218
  n271 -->|Depends on| n277
  n271 -->|Depends on| n275
  n271 -->|Depends on| n8
  n272 -->|Verifies| n227
  n272 -->|Verifies| n238
  n272 -->|Verifies| n229
  n272 -->|Verifies| n233
  n272 -->|In| n285
  n272 -->|Depends on| n241
  n272 -->|Depends on| n237
  n272 -->|Depends on| n228
  n272 -->|Depends on| n239
  n272 -->|Depends on| n242
  n272 -->|Depends on| n231
  n272 -->|Depends on| n230
  n272 -->|Depends on| n314
  n272 -->|Depends on| n10
  n272 -->|Depends on| n277
  n272 -->|Depends on| n275
  n273 -->|Verifies| n17
  n273 -->|Verifies| n225
  n273 -->|Verifies| n36
  n273 -->|Verifies| n274
  n273 -->|In| n285
  n273 -->|Depends on| n17
  n273 -->|Depends on| n226
  n273 -->|Depends on| n38
  n273 -->|Depends on| n277
  n273 -->|Depends on| n20
  n273 -->|Depends on| n275
  n273 -->|Depends on| n8
  n273 -->|Depends on| n10
  n273 -->|Depends on| n310
  n273 -->|Depends on| n319
  n274 -->|Serves| n106
  n274 -->|Implements| n18
  n274 -->|Depends on| n277
  n275 -->|Written in| n278
  n279 -->|Serves| n106
  n279 -->|Implements| n210
  n279 -->|Depends on| n277
  n280 -->|Serves| n106
  n280 -->|Implements| n26
  n280 -->|Depends on| n277
  n281 -->|Serves| n106
  n281 -->|Implements| n27
  n281 -->|Depends on| n277
  n282 -->|Chooses| n281
  n282 -->|Chooses| n280
  n282 -->|Chooses| n274
  n282 -->|Chooses| n283
  n282 -->|Chooses| n279
  n282 -->|In| n285
  n282 -->|Follows| n80
  n282 -->|Serves| n106
  n283 -->|Serves| n106
  n283 -->|Implements| n28
  n283 -->|Depends on| n277
  n284 -->|Verifies| n22
  n284 -->|Verifies| n365
  n284 -->|Verifies| n346
  n284 -->|Verifies| n283
  n284 -->|In| n285
  n284 -->|Depends on| n22
  n284 -->|Depends on| n345
  n284 -->|Depends on| n347
  n284 -->|Depends on| n366
  n284 -->|Depends on| n277
  n284 -->|Depends on| n20
  n284 -->|Depends on| n275
  n284 -->|Depends on| n310
  n286 -->|Verifies| n346
  n286 -->|Verifies| n338
  n286 -->|In| n285
  n286 -->|Depends on| n345
  n286 -->|Depends on| n347
  n286 -->|Depends on| n348
  n286 -->|Depends on| n339
  n286 -->|Depends on| n277
  n286 -->|Depends on| n275
  n286 -->|Depends on| n10
  n286 -->|Depends on| n8
  n287 -->|Chooses| n233
  n287 -->|In| n285
  n287 -->|Follows| n75
  n287 -->|Serves| n106
  n289 -->|Chooses| n206
  n289 -->|In| n288
  n289 -->|Follows| n80
  n289 -->|Serves| n106
  n291 -->|Serves| n109
  n292 -->|Serves| n109
  n293 -->|Serves| n109
  n294 -->|Serves| n109
  n295 -->|Serves| n109
  n295 -->|Applied by| n300
  n296 -->|Ships| n308
  n296 -->|Follows the policy| n309
  n298 -->|Runs elsewhere| n299
  n298 -->|Its writer's settings| n297
  n299 -->|Ships| n308
  n299 -->|Programs assembled for| n326
  n300 -->|Chooses| n205
  n300 -->|In| n326
  n300 -->|Follows| n80
  n301 -->|Serves| n109
  n303 -->|Runs elsewhere| n296
  n303 -->|Its writer's settings| n302
  n304 -->|Serves| n109
  n305 -->|Serves| n109
  n306 -->|Ships| n303
  n306 -->|Ships| n298
  n307 -->|Serves| n109
  n309 -->|Its obligations| n294
  n309 -->|Its obligations| n304
  n309 -->|Its obligations| n293
  n309 -->|Its obligations| n305
  n309 -->|Its obligations| n301
  n309 -->|Its obligations| n291
  n309 -->|Its obligations| n292
  n309 -->|Its obligations| n307
  n310 -->|Serves| n104
  n311 -->|Serves| n104
  n312 -->|Serves| n104
  n313 -->|Serves| n104
  n314 -->|Serves| n104
  n315 -->|Serves| n104
  n316 -->|Serves| n104
  n317 -->|Serves| n104
  n318 -->|Serves| n104
  n319 -->|Serves| n104
  n321 -->|Serves| n106
  n322 -->|Chooses| n337
  n322 -->|Chooses| n343
  n322 -->|Chooses| n42
  n322 -->|Chooses| n352
  n322 -->|Chooses| n232
  n322 -->|Chooses| n233
  n322 -->|Chooses| n234
  n322 -->|Chooses| n240
  n322 -->|Chooses| n44
  n322 -->|In| n326
  n323 -->|Serves| n106
  n324 -->|Serves| n106
  n324 -->|Applied by| n325
  n325 -->|In| n285
  n325 -->|Follows| n80
  n325 -->|Serves| n106
  n327 -->|Serves| n106
  n328 -->|Chooses| n85
  n328 -->|In| n320
  n329 -->|Chooses| n191
  n329 -->|In| n326
  n330 -->|Serves| n106
  n330 -->|Applied by| n322
  n330 -->|Applied by| n328
  n330 -->|Applied by| n329
  n331 -->|Serves| n104
  n332 -->|Serves| n104
  n334 -->|Serves| n104
  n335 -->|Serves| n104
  n337 -->|Serves| n106
  n337 -->|Implements| n336
  n337 -->|Depends on| n401
  n337 -->|Depends on| n333
  n337 -->|Depends on| n8
  n338 -->|Implements| n348
  n338 -->|Implements| n339
  n338 -->|Depends on| n8
  n341 -->|Serves| n106
  n341 -->|Depends on| n351
  n341 -->|Depends on| n368
  n341 -->|Depends on| n9
  n341 -->|Depends on| n8
  n342 -->|Serves| n106
  n342 -->|Depends on| n341
  n342 -->|Depends on| n336
  n342 -->|Depends on| n351
  n342 -->|Depends on| n368
  n342 -->|Depends on| n310
  n342 -->|Depends on| n11
  n342 -->|Depends on| n9
  n342 -->|Depends on| n350
  n343 -->|Implements| n363
  n343 -->|Depends on| n310
  n343 -->|Depends on| n342
  n346 -->|Implements| n345
  n346 -->|Implements| n347
  n346 -->|Depends on| n15
  n346 -->|Depends on| n10
  n350 -->|Written in| n340
  n351 -->|Serves| n104
  n352 -->|Implements| n345
  n352 -->|Depends on| n16
  n352 -->|Depends on| n313
  n354 -->|Implements| n363
  n354 -->|Depends on| n311
  n354 -->|Depends on| n310
  n354 -->|Depends on| n11
  n354 -->|Depends on| n342
  n355 -->|Implements| n364
  n355 -->|Depends on| n312
  n355 -->|Depends on| n314
  n355 -->|Depends on| n310
  n355 -->|Depends on| n319
  n357 -->|Serves| n106
  n359 -->|Serves| n104
  n360 -->|Implements| n348
  n360 -->|Uses| n362
  n360 -->|Depends on| n349
  n360 -->|Depends on| n359
  n360 -->|Depends on| n8
  n360 -->|Depends on| n67
  n361 -->|Implements| n353
  n361 -->|Uses| n362
  n361 -->|Depends on| n370
  n365 -->|Serves| n106
  n365 -->|Implements| n364
  n365 -->|Implements| n366
  n365 -->|Depends on| n310
  n365 -->|Depends on| n345
  n369 -->|Serves| n106
  n369 -->|Applied by| n363
  n369 -->|Applied by| n354
  n369 -->|Applied by| n343
  n369 -->|Applied by| n353
  n369 -->|Applied by| n361
  n369 -->|Applied by| n367
  n369 -->|Applied by| n345
  n369 -->|Applied by| n347
  n369 -->|Applied by| n352
  n369 -->|Applied by| n346
  n369 -->|Applied by| n348
  n369 -->|Applied by| n360
  n369 -->|Applied by| n339
  n369 -->|Applied by| n338
  n369 -->|Applied by| n358
  n370 -->|Written in| n340
  n371 -->|Defined by| n396
  n371 -->|Read in| n56
  n371 -->|Depends on| n396
  n372 -->|Defined by| n396
  n372 -->|Read in| n56
  n372 -->|Depends on| n396
  n373 -->|Defined by| n396
  n373 -->|Read in| n56
  n373 -->|Depends on| n396
  n374 -->|Defined by| n396
  n374 -->|Read in| n56
  n374 -->|Depends on| n396
  n375 -->|Defined by| n396
  n375 -->|Read in| n56
  n375 -->|Depends on| n396
  n376 -->|Defined by| n396
  n376 -->|Read in| n56
  n376 -->|Depends on| n396
  n377 -->|Defined by| n396
  n377 -->|Read in| n56
  n377 -->|Depends on| n396
  n378 -->|Defined by| n396
  n378 -->|Read in| n56
  n378 -->|Depends on| n396
  n378 -->|Depends on| n395
  n379 -->|Defined by| n396
  n379 -->|Read in| n56
  n379 -->|Depends on| n396
  n380 -->|Defined by| n396
  n380 -->|Read in| n56
  n380 -->|Depends on| n396
  n381 -->|Defined by| n396
  n381 -->|Read in| n56
  n381 -->|Depends on| n396
  n382 -->|Defined by| n396
  n382 -->|Read in| n56
  n382 -->|Depends on| n396
  n383 -->|Defined by| n396
  n383 -->|Read in| n56
  n383 -->|Depends on| n396
  n384 -->|Defined by| n396
  n384 -->|Read in| n56
  n384 -->|Depends on| n396
  n385 -->|Defined by| n396
  n385 -->|Read in| n56
  n385 -->|Depends on| n396
  n386 -->|Defined by| n396
  n386 -->|Read in| n56
  n386 -->|Depends on| n396
  n386 -->|Depends on| n395
  n387 -->|Defined by| n396
  n387 -->|Read in| n56
  n387 -->|Depends on| n396
  n388 -->|Defined by| n396
  n388 -->|Read in| n56
  n388 -->|Depends on| n396
  n388 -->|Depends on| n8
  n389 -->|Defined by| n396
  n389 -->|Read in| n56
  n389 -->|Depends on| n396
  n390 -->|Defined by| n396
  n390 -->|Read in| n56
  n390 -->|Depends on| n396
  n391 -->|Defined by| n396
  n391 -->|Read in| n56
  n391 -->|Depends on| n396
  n392 -->|Defined by| n396
  n392 -->|Read in| n56
  n392 -->|Depends on| n396
  n393 -->|Defined by| n396
  n393 -->|Read in| n56
  n393 -->|Depends on| n396
  n393 -->|Depends on| n395
  n394 -->|Defined by| n396
  n394 -->|Read in| n56
  n394 -->|Depends on| n396
  n395 -->|Defined by| n396
  n395 -->|Read in| n56
  n395 -->|Depends on| n396
  n397 -->|Defined by| n396
  n397 -->|Read in| n56
  n397 -->|Depends on| n396
  n398 -->|Serves| n104
  n399 -->|Serves| n104
  n400 -->|Serves| n104
  n401 -->|Serves| n104
  n402 -->|Serves| n104
  n403 -->|Serves| n104
  n404 -->|Serves| n104
  n405 -->|Serves| n104
  n406 -->|Serves| n104
  n407 -->|Serves| n104
  n45 -.->|Refines| n10
  n396 -.->|Refines| n334
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
