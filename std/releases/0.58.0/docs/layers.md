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
    n24["Onboard<br/><small>Entry point</small>"]:::held
    n25["How a project onboards its people<br/><small>Port</small>"]:::neutral
    n26["Open a pull request<br/><small>Entry point</small>"]:::held
    n27["Propagate<br/><small>Entry point</small>"]:::held
    n28["How a version is carried<br/><small>Port</small>"]:::neutral
    n29["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n30["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n31["ECMAScript<br/><small>Standard</small>"]:::neutral
    n32["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n33["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n34["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n35["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n36["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n37["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n38["Evidence kept in memory<br/><small>Function</small>"]:::held
    n39["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n40["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n41["Reading a language<br/><small>Port</small>"]:::neutral
    n42["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n43["The project's evidence<br/><small>Port</small>"]:::neutral
    n44["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n45["The project of a scenario<br/><small>Port</small>"]:::neutral
    n46["Read by the engine<br/><small>Implementation</small>"]:::held
    n47["Trame references<br/><small>Standard</small>"]:::neutral
    n48["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n49["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n50["CSS<br/><small>Standard</small>"]:::neutral
    n51["HTML<br/><small>Standard</small>"]:::neutral
    n52["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n53["Bash scripts<br/><small>Standard</small>"]:::neutral
    n54["Bash<br/><small>Language</small>"]:::held
    n55["CSS style sheets<br/><small>Language</small>"]:::held
    n56["HTML markup<br/><small>Language</small>"]:::held
    n57["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n58["TypeScript<br/><small>Language</small>"]:::held
    n59["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n60["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n61["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n62["YAML<br/><small>Standard</small>"]:::neutral
    n63["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n64["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n65["Language tags<br/><small>Standard</small>"]:::neutral
    n66["Ratio<br/><small>Quantity</small>"]:::neutral
    n67["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n68["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n69["Time<br/><small>Quantity</small>"]:::neutral
    n70["Units of measure<br/><small>Standard</small>"]:::neutral
    n71["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n72["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n73["The judgment<br/><small>Package</small>"]:::neutral
    n74["Trame<br/><small>Package</small>"]:::neutral
    n75["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n76["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n77["Adapter<br/><small>Design pattern</small>"]:::held
    n78["Bridge<br/><small>Design pattern</small>"]:::held
    n79["Command<br/><small>Design pattern</small>"]:::held
    n80["Plugin<br/><small>Design pattern</small>"]:::held
    n81["Repository<br/><small>Design pattern</small>"]:::neutral
    n82["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n83["Animation frames<br/><small>Port</small>"]:::neutral
    n84["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n85["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n86["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n87["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n88["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n89["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n90["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n91["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n92["Languages of the device<br/><small>Port</small>"]:::neutral
    n93["Frames turned by hand<br/><small>Function</small>"]:::held
    n94["Preferences kept in memory<br/><small>Function</small>"]:::held
    n95["Loading of a page<br/><small>Port</small>"]:::neutral
    n96["Preferences<br/><small>Port</small>"]:::neutral
    n97["Screen kept awake<br/><small>Port</small>"]:::neutral
    n98["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n99["What was said<br/><small>Port</small>"]:::neutral
    n100["Speech<br/><small>Port</small>"]:::neutral
    n101["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n102["Time turned by hand<br/><small>Port</small>"]:::neutral
    n103["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n104["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n105["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n106["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n107["Known designs, named<br/><small>Goal</small>"]:::neutral
    n108["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n109["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n110["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n111["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n112["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n113["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n116["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n124["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n130["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n131["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n132["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n140["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n149["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n153["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n157["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n163["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n179["The automatic merge<br/><small>Port</small>"]:::neutral
    n180["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n181["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n182["The branches<br/><small>Port</small>"]:::neutral
    n183["Branches kept in memory<br/><small>Function</small>"]:::held
    n184["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n185["An environment compared with its settings<br/><small>Function</small>"]:::held
    n186["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n187["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n188["Git's branches<br/><small>Implementation</small>"]:::neutral
    n189["Git's command line<br/><small>Standard</small>"]:::neutral
    n190["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n191["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n192["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n193["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n194["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n195["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n196["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n197["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n198["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n199["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n200["A project's history on GitHub<br/><small>Function</small>"]:::held
    n201["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n202["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n203["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n204["Members kept in memory<br/><small>Function</small>"]:::held
    n205["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n206["Merged by a person<br/><small>Function</small>"]:::held
    n207["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n208["Merged when it holds<br/><small>Function</small>"]:::held
    n209["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n210["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n211["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n212["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n213["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n214["The members of a platform<br/><small>Port</small>"]:::neutral
    n215["Pull requests<br/><small>Port</small>"]:::neutral
    n216["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n217["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n218["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n219["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n220["A repository compared with its settings<br/><small>Function</small>"]:::held
    n221["A repository kept in memory<br/><small>Function</small>"]:::held
    n222["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n223["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n224["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n225["The runs of a repository<br/><small>Port</small>"]:::neutral
    n226["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n227["Runs kept in memory<br/><small>Function</small>"]:::held
    n228["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n229["A clock stopped<br/><small>Function</small>"]:::held
    n230["Serving HTTP<br/><small>Port</small>"]:::neutral
    n231["Lines kept<br/><small>Function</small>"]:::held
    n232["The lines printed<br/><small>Port</small>"]:::neutral
    n233["Printing as it goes<br/><small>Port</small>"]:::neutral
    n234["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n235["The machine's timers<br/><small>Implementation</small>"]:::held
    n236["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n237["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n238["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n239["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n240["A server in memory<br/><small>Function</small>"]:::held
    n241["The server asked<br/><small>Port</small>"]:::neutral
    n242["The standard output<br/><small>Implementation</small>"]:::neutral
    n243["The clock<br/><small>Port</small>"]:::neutral
    n244["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n245["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n246["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n247["The device, in memory<br/><small>Scenario</small>"]:::held
    n248["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n249["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n250["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n251["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n252["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n253["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n254["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n255["In memory<br/><small>Technical choice</small>"]:::held
    n256["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n257["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n258["Members given as decided<br/><small>Scenario</small>"]:::held
    n259["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n260["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n261["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n262["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n263["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n264["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n265["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n266["Merged by a person<br/><small>Environment</small>"]:::neutral
    n267["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n268["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n269["Documents without a format<br/><small>Scenario</small>"]:::held
    n270["Onboarded by role<br/><small>Scenario</small>"]:::held
    n271["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n272["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n273["A pull request opened<br/><small>Scenario</small>"]:::held
    n274["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n275["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n276["Running, in memory<br/><small>Scenario</small>"]:::held
    n277["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n278["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n279["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n280["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n281["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n282["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n283["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n284["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n285["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n286["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n287["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n288["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n289["A site made from its projects<br/><small>Scenario</small>"]:::held
    n290["Test<br/><small>Environment</small>"]:::neutral
    n291["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n292["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n293["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n294["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n295["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n296["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n297["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n298["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n299["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n300["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n301["The next version<br/><small>Shipment</small>"]:::unknown
    n302["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n303["The npm workflow<br/><small>Artefact</small>"]:::held
    n304["On npm<br/><small>Shipment</small>"]:::unknown
    n305["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n306["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n307["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n308["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n309["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n310["Its rules held<br/><small>Obligation</small>"]:::neutral
    n311["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n312["What it states, published<br/><small>Obligation</small>"]:::neutral
    n313["The standard library<br/><small>Artefact</small>"]:::unknown
    n314["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n315["Exit status<br/><small>Standard</small>"]:::neutral
    n316["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n317["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n318["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n319["Node.js events<br/><small>Standard</small>"]:::neutral
    n320["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n321["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n322["npm's command line<br/><small>Standard</small>"]:::neutral
    n323["npm's manifest<br/><small>Standard</small>"]:::neutral
    n324["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n325["Browser<br/><small>Environment</small>"]:::neutral
    n326["commands<br/><small>Package</small>"]:::neutral
    n327["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n328["documents<br/><small>Package</small>"]:::neutral
    n329["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n330["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n331["Local<br/><small>Environment</small>"]:::neutral
    n332["npm<br/><small>Package</small>"]:::neutral
    n333["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n334["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n335["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n336["Positions in a file<br/><small>Standard</small>"]:::neutral
    n337["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n338["JSON formatting<br/><small>Decision</small>"]:::neutral
    n339["Text file<br/><small>Standard</small>"]:::neutral
    n340["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n341["Formats of an answer<br/><small>Port</small>"]:::neutral
    n342["Documents in JSON<br/><small>Function</small>"]:::held
    n343["A browser kept in memory<br/><small>Function</small>"]:::held
    n344["Browser script<br/><small>Port</small>"]:::neutral
    n345["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n346["A command's line, read<br/><small>Function</small>"]:::held
    n347["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n348["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n349["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n350["Project files<br/><small>Port</small>"]:::neutral
    n351["Files kept in memory<br/><small>Function</small>"]:::held
    n352["Files written<br/><small>Port</small>"]:::neutral
    n353["Headless browser<br/><small>Port</small>"]:::neutral
    n354["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n355["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n356["Long options<br/><small>Standard</small>"]:::neutral
    n357["The machine's files<br/><small>Implementation</small>"]:::neutral
    n358["What the machine must also have<br/><small>Port</small>"]:::neutral
    n359["Node's command line<br/><small>Implementation</small>"]:::neutral
    n360["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n361["The sources of each origin<br/><small>Port</small>"]:::neutral
    n362["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n363["Where a package comes from<br/><small>Port</small>"]:::neutral
    n364["Playwright's API<br/><small>Standard</small>"]:::neutral
    n365["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n366["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n367["Playwright<br/><small>Package</small>"]:::held
    n368["Commands of a program<br/><small>Port</small>"]:::neutral
    n369["Programs run<br/><small>Port</small>"]:::neutral
    n370["Programs run in memory<br/><small>Function</small>"]:::held
    n371["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n372["What repairs a project<br/><small>Port</small>"]:::neutral
    n373["The options of every command<br/><small>Decision</small>"]:::neutral
    n374["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n375["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n376["List on several lines<br/><small>Syntax element</small>"]:::held
    n377["Type assertion<br/><small>Syntax element</small>"]:::held
    n378["Assignment<br/><small>Syntax element</small>"]:::held
    n379["Async function of a block<br/><small>Syntax element</small>"]:::held
    n380["Waiting<br/><small>Syntax element</small>"]:::held
    n381["Call<br/><small>Syntax element</small>"]:::held
    n382["Constant<br/><small>Syntax element</small>"]:::held
    n383["Default import<br/><small>Syntax element</small>"]:::held
    n384["Documentation comment<br/><small>Syntax element</small>"]:::held
    n385["Export<br/><small>Syntax element</small>"]:::held
    n386["Condition<br/><small>Syntax element</small>"]:::held
    n387["List on one line<br/><small>Syntax element</small>"]:::held
    n388["Comment<br/><small>Syntax element</small>"]:::held
    n389["Property access<br/><small>Syntax element</small>"]:::held
    n390["Title of a module<br/><small>Syntax element</small>"]:::held
    n391["Import of names<br/><small>Syntax element</small>"]:::held
    n392["Object on several lines<br/><small>Syntax element</small>"]:::held
    n393["Object<br/><small>Syntax element</small>"]:::held
    n394["Object type<br/><small>Syntax element</small>"]:::held
    n395["Optional property access<br/><small>Syntax element</small>"]:::held
    n396["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n397["Group<br/><small>Syntax element</small>"]:::held
    n398["Property<br/><small>Syntax element</small>"]:::held
    n399["Strict inequality<br/><small>Syntax element</small>"]:::held
    n400["Text<br/><small>Syntax element</small>"]:::held
    n401["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n402["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n403["CSSOM View<br/><small>Standard</small>"]:::neutral
    n404["HTTP<br/><small>Standard</small>"]:::neutral
    n405["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n406["Media types<br/><small>Standard</small>"]:::neutral
    n407["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n408["Server-sent events<br/><small>Standard</small>"]:::neutral
    n409["UI events<br/><small>Standard</small>"]:::neutral
    n410["URI<br/><small>Standard</small>"]:::neutral
    n411["Web Audio API<br/><small>Standard</small>"]:::neutral
    n412["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n104
  n2 -->|Serves| n104
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n104
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n104
  n7 -->|Serves| n104
  n8 -->|Serves| n109
  n9 -->|Serves| n109
  n9 -->|Depends on| n31
  n9 -->|Depends on| n8
  n10 -->|Serves| n109
  n10 -->|Depends on| n9
  n11 -->|Serves| n109
  n11 -->|Depends on| n33
  n12 -->|Serves| n106
  n13 -->|Serves| n106
  n14 -->|Serves| n106
  n15 -->|Serves| n109
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n31
  n15 -->|Depends on| n8
  n16 -->|Serves| n106
  n17 -->|Serves| n105
  n17 -->|Part of| n21
  n17 -->|For| n6
  n17 -->|Depends on| n18
  n17 -->|Depends on| n225
  n17 -->|Depends on| n43
  n17 -->|Depends on| n20
  n17 -->|Depends on| n315
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n324
  n19 -->|Serves| n105
  n19 -->|Applied by| n21
  n19 -->|Applied by| n26
  n19 -->|Applied by| n23
  n19 -->|Applied by| n27
  n19 -->|Applied by| n79
  n20 -->|Written in| n345
  n21 -->|Depends on| n368
  n22 -->|Serves| n105
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n30
  n22 -->|Depends on| n350
  n22 -->|Depends on| n369
  n22 -->|Depends on| n195
  n22 -->|Depends on| n20
  n22 -->|Depends on| n315
  n22 -->|Depends on| n324
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n105
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n29
  n23 -->|Depends on| n182
  n23 -->|Depends on| n215
  n23 -->|Depends on| n20
  n23 -->|Depends on| n315
  n23 -->|Depends on| n8
  n23 -->|Depends on| n324
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n105
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n25
  n24 -->|Depends on| n28
  n24 -->|Depends on| n369
  n24 -->|Depends on| n20
  n24 -->|Depends on| n315
  n24 -->|Depends on| n324
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n26 -->|Serves| n105
  n26 -->|Part of| n21
  n26 -->|For| n6
  n26 -->|Depends on| n29
  n26 -->|Depends on| n182
  n26 -->|Depends on| n215
  n26 -->|Depends on| n210
  n26 -->|Depends on| n20
  n26 -->|Depends on| n315
  n26 -->|Depends on| n8
  n26 -->|Depends on| n324
  n26 -->|Depends on| n10
  n27 -->|Serves| n105
  n27 -->|Part of| n21
  n27 -->|For| n6
  n27 -->|Depends on| n28
  n27 -->|Depends on| n350
  n27 -->|Depends on| n369
  n27 -->|Depends on| n20
  n27 -->|Depends on| n315
  n27 -->|Depends on| n9
  n27 -->|Depends on| n324
  n27 -->|Depends on| n10
  n31 -->|Serves| n106
  n32 -->|Serves| n106
  n33 -->|Serves| n106
  n34 -->|Serves| n106
  n35 -->|Serves| n106
  n36 -->|Serves| n108
  n36 -->|Applied by| n48
  n36 -->|Applied by| n45
  n36 -->|Applied by| n44
  n36 -->|Applied by| n42
  n36 -->|Applied by| n43
  n36 -->|Applied by| n39
  n36 -->|Applied by| n40
  n36 -->|Applied by| n38
  n36 -->|Applied by| n41
  n36 -->|Applied by| n46
  n37 -->|Written in| n345
  n38 -->|Serves| n108
  n38 -->|Implements| n43
  n38 -->|Implements| n40
  n38 -->|Depends on| n8
  n39 -->|Implements| n43
  n39 -->|Depends on| n37
  n42 -->|Implements| n48
  n42 -->|Depends on| n45
  n42 -->|Depends on| n37
  n44 -->|Implements| n48
  n44 -->|Depends on| n37
  n46 -->|Implements| n41
  n46 -->|Depends on| n37
  n47 -->|Serves| n106
  n49 -->|Serves| n106
  n50 -->|Serves| n106
  n51 -->|Serves| n106
  n52 -->|Serves| n106
  n53 -->|Serves| n106
  n54 -->|Defined by| n53
  n54 -->|Queries written in| n57
  n54 -->|Read by| n41
  n55 -->|Defined by| n50
  n55 -->|Queries written in| n57
  n55 -->|Read by| n41
  n56 -->|Defined by| n51
  n56 -->|Queries written in| n57
  n56 -->|Read by| n41
  n58 -->|Defined by| n31
  n58 -->|Queries written in| n57
  n58 -->|Read by| n41
  n58 -->|Watches the globals| n61
  n59 -->|Serves| n106
  n60 -->|Serves| n106
  n62 -->|Serves| n106
  n63 -->|Defined by| n62
  n63 -->|Queries written in| n57
  n63 -->|Read by| n41
  n64 -->|Serves| n106
  n65 -->|Serves| n106
  n66 -->|Written with| n71
  n66 -->|Serves| n106
  n67 -->|Serves| n106
  n69 -->|Written with| n71
  n69 -->|Serves| n106
  n70 -->|Serves| n106
  n71 -->|Written in| n68
  n72 -->|Serves| n111
  n73 -->|Serves| n111
  n74 -->|Serves| n108
  n75 -->|Serves| n111
  n76 -->|Serves| n107
  n77 -->|Serves| n107
  n78 -->|Serves| n107
  n79 -->|Serves| n107
  n80 -->|Serves| n107
  n81 -->|Serves| n107
  n82 -->|Serves| n107
  n84 -->|Implements| n97
  n84 -->|Implements| n98
  n85 -->|Implements| n83
  n85 -->|Depends on| n69
  n86 -->|Implements| n92
  n87 -->|Implements| n95
  n87 -->|Depends on| n409
  n88 -->|Implements| n96
  n89 -->|Implements| n100
  n89 -->|Depends on| n65
  n89 -->|Depends on| n412
  n90 -->|Implements| n97
  n90 -->|Depends on| n407
  n91 -->|Serves| n108
  n91 -->|Applied by| n96
  n91 -->|Applied by| n88
  n91 -->|Applied by| n94
  n91 -->|Applied by| n92
  n91 -->|Applied by| n86
  n91 -->|Applied by| n100
  n91 -->|Applied by| n89
  n91 -->|Applied by| n103
  n91 -->|Applied by| n99
  n91 -->|Applied by| n97
  n91 -->|Applied by| n90
  n91 -->|Applied by| n84
  n91 -->|Applied by| n98
  n91 -->|Applied by| n83
  n91 -->|Applied by| n85
  n91 -->|Applied by| n93
  n91 -->|Applied by| n102
  n93 -->|Implements| n83
  n93 -->|Implements| n102
  n93 -->|Depends on| n8
  n94 -->|Implements| n96
  n101 -->|Serves| n108
  n101 -->|Applied by| n95
  n101 -->|Applied by| n87
  n103 -->|Implements| n100
  n103 -->|Implements| n99
  n112 -->|Serves| n106
  n112 -->|Serves| n107
  n112 -->|Serves| n108
  n112 -->|Serves| n109
  n113 -->|Serves| n106
  n113 -->|Serves| n107
  n113 -->|Serves| n108
  n113 -->|Serves| n109
  n113 -->|Serves| n110
  n114 -->|Serves| n106
  n114 -->|Serves| n107
  n114 -->|Serves| n108
  n114 -->|Serves| n109
  n114 -->|Serves| n110
  n115 -->|Serves| n106
  n115 -->|Serves| n107
  n115 -->|Serves| n108
  n115 -->|Serves| n109
  n115 -->|Serves| n110
  n116 -->|Serves| n106
  n116 -->|Serves| n107
  n116 -->|Serves| n108
  n116 -->|Serves| n109
  n116 -->|Serves| n110
  n117 -->|Serves| n106
  n117 -->|Serves| n107
  n117 -->|Serves| n108
  n117 -->|Serves| n109
  n117 -->|Serves| n110
  n118 -->|Serves| n106
  n118 -->|Serves| n107
  n118 -->|Serves| n108
  n118 -->|Serves| n109
  n118 -->|Serves| n110
  n119 -->|Serves| n106
  n119 -->|Serves| n107
  n119 -->|Serves| n108
  n119 -->|Serves| n109
  n119 -->|Serves| n110
  n120 -->|Serves| n106
  n120 -->|Serves| n107
  n120 -->|Serves| n108
  n120 -->|Serves| n109
  n120 -->|Serves| n110
  n120 -->|Serves| n111
  n121 -->|Serves| n106
  n121 -->|Serves| n107
  n121 -->|Serves| n108
  n121 -->|Serves| n109
  n121 -->|Serves| n110
  n121 -->|Serves| n111
  n122 -->|Serves| n106
  n122 -->|Serves| n107
  n122 -->|Serves| n108
  n122 -->|Serves| n109
  n122 -->|Serves| n110
  n122 -->|Serves| n111
  n123 -->|Serves| n106
  n123 -->|Serves| n107
  n123 -->|Serves| n108
  n123 -->|Serves| n109
  n123 -->|Serves| n110
  n123 -->|Serves| n111
  n124 -->|Serves| n106
  n124 -->|Serves| n107
  n124 -->|Serves| n108
  n124 -->|Serves| n109
  n124 -->|Serves| n110
  n124 -->|Serves| n111
  n125 -->|Serves| n106
  n125 -->|Serves| n107
  n125 -->|Serves| n108
  n125 -->|Serves| n109
  n126 -->|Serves| n106
  n126 -->|Serves| n107
  n126 -->|Serves| n108
  n126 -->|Serves| n109
  n126 -->|Serves| n110
  n126 -->|Serves| n111
  n127 -->|Serves| n106
  n127 -->|Serves| n107
  n127 -->|Serves| n108
  n127 -->|Serves| n109
  n127 -->|Serves| n110
  n127 -->|Serves| n111
  n128 -->|Serves| n105
  n128 -->|Serves| n106
  n128 -->|Serves| n107
  n128 -->|Serves| n108
  n128 -->|Serves| n109
  n128 -->|Serves| n110
  n128 -->|Serves| n111
  n129 -->|Serves| n105
  n129 -->|Serves| n106
  n129 -->|Serves| n107
  n129 -->|Serves| n108
  n129 -->|Serves| n109
  n129 -->|Serves| n110
  n129 -->|Serves| n111
  n130 -->|Serves| n105
  n130 -->|Serves| n106
  n130 -->|Serves| n107
  n130 -->|Serves| n108
  n130 -->|Serves| n109
  n130 -->|Serves| n110
  n130 -->|Serves| n111
  n131 -->|Serves| n105
  n131 -->|Serves| n106
  n131 -->|Serves| n107
  n131 -->|Serves| n108
  n131 -->|Serves| n109
  n131 -->|Serves| n110
  n131 -->|Serves| n111
  n132 -->|Serves| n105
  n132 -->|Serves| n106
  n132 -->|Serves| n107
  n132 -->|Serves| n108
  n132 -->|Serves| n109
  n132 -->|Serves| n110
  n132 -->|Serves| n111
  n133 -->|Serves| n105
  n133 -->|Serves| n106
  n133 -->|Serves| n107
  n133 -->|Serves| n108
  n133 -->|Serves| n109
  n133 -->|Serves| n110
  n133 -->|Serves| n111
  n134 -->|Serves| n105
  n134 -->|Serves| n106
  n134 -->|Serves| n107
  n134 -->|Serves| n108
  n134 -->|Serves| n109
  n134 -->|Serves| n110
  n134 -->|Serves| n111
  n135 -->|Serves| n105
  n135 -->|Serves| n106
  n135 -->|Serves| n107
  n135 -->|Serves| n108
  n135 -->|Serves| n109
  n135 -->|Serves| n110
  n135 -->|Serves| n111
  n136 -->|Serves| n105
  n136 -->|Serves| n106
  n136 -->|Serves| n107
  n136 -->|Serves| n108
  n136 -->|Serves| n109
  n136 -->|Serves| n110
  n136 -->|Serves| n111
  n137 -->|Serves| n105
  n137 -->|Serves| n106
  n137 -->|Serves| n107
  n137 -->|Serves| n108
  n137 -->|Serves| n109
  n137 -->|Serves| n110
  n137 -->|Serves| n111
  n138 -->|Serves| n105
  n138 -->|Serves| n106
  n138 -->|Serves| n107
  n138 -->|Serves| n108
  n138 -->|Serves| n109
  n138 -->|Serves| n110
  n138 -->|Serves| n111
  n139 -->|Serves| n105
  n139 -->|Serves| n106
  n139 -->|Serves| n107
  n139 -->|Serves| n108
  n139 -->|Serves| n109
  n139 -->|Serves| n110
  n139 -->|Serves| n111
  n140 -->|Serves| n106
  n140 -->|Serves| n107
  n140 -->|Serves| n108
  n140 -->|Serves| n109
  n141 -->|Serves| n105
  n141 -->|Serves| n106
  n141 -->|Serves| n107
  n141 -->|Serves| n108
  n141 -->|Serves| n109
  n141 -->|Serves| n110
  n141 -->|Serves| n111
  n142 -->|Serves| n105
  n142 -->|Serves| n106
  n142 -->|Serves| n107
  n142 -->|Serves| n108
  n142 -->|Serves| n109
  n142 -->|Serves| n110
  n142 -->|Serves| n111
  n143 -->|Serves| n105
  n143 -->|Serves| n106
  n143 -->|Serves| n107
  n143 -->|Serves| n108
  n143 -->|Serves| n109
  n143 -->|Serves| n110
  n143 -->|Serves| n111
  n144 -->|Serves| n105
  n144 -->|Serves| n106
  n144 -->|Serves| n107
  n144 -->|Serves| n108
  n144 -->|Serves| n109
  n144 -->|Serves| n110
  n144 -->|Serves| n111
  n145 -->|Serves| n105
  n145 -->|Serves| n106
  n145 -->|Serves| n107
  n145 -->|Serves| n108
  n145 -->|Serves| n109
  n145 -->|Serves| n110
  n145 -->|Serves| n111
  n146 -->|Serves| n104
  n146 -->|Serves| n105
  n146 -->|Serves| n106
  n146 -->|Serves| n107
  n146 -->|Serves| n108
  n146 -->|Serves| n109
  n146 -->|Serves| n110
  n146 -->|Serves| n111
  n147 -->|Serves| n104
  n147 -->|Serves| n105
  n147 -->|Serves| n106
  n147 -->|Serves| n107
  n147 -->|Serves| n108
  n147 -->|Serves| n109
  n147 -->|Serves| n110
  n147 -->|Serves| n111
  n148 -->|Serves| n104
  n148 -->|Serves| n105
  n148 -->|Serves| n106
  n148 -->|Serves| n107
  n148 -->|Serves| n108
  n148 -->|Serves| n109
  n148 -->|Serves| n110
  n148 -->|Serves| n111
  n149 -->|Serves| n104
  n149 -->|Serves| n105
  n149 -->|Serves| n106
  n149 -->|Serves| n107
  n149 -->|Serves| n108
  n149 -->|Serves| n109
  n149 -->|Serves| n110
  n149 -->|Serves| n111
  n150 -->|Serves| n104
  n150 -->|Serves| n105
  n150 -->|Serves| n106
  n150 -->|Serves| n107
  n150 -->|Serves| n108
  n150 -->|Serves| n109
  n150 -->|Serves| n110
  n150 -->|Serves| n111
  n151 -->|Serves| n104
  n151 -->|Serves| n105
  n151 -->|Serves| n106
  n151 -->|Serves| n107
  n151 -->|Serves| n108
  n151 -->|Serves| n109
  n151 -->|Serves| n110
  n151 -->|Serves| n111
  n152 -->|Serves| n104
  n152 -->|Serves| n105
  n152 -->|Serves| n106
  n152 -->|Serves| n107
  n152 -->|Serves| n108
  n152 -->|Serves| n109
  n152 -->|Serves| n110
  n152 -->|Serves| n111
  n153 -->|Serves| n106
  n153 -->|Serves| n107
  n153 -->|Serves| n108
  n153 -->|Serves| n109
  n154 -->|Serves| n104
  n154 -->|Serves| n105
  n154 -->|Serves| n106
  n154 -->|Serves| n107
  n154 -->|Serves| n108
  n154 -->|Serves| n109
  n154 -->|Serves| n110
  n154 -->|Serves| n111
  n155 -->|Serves| n104
  n155 -->|Serves| n105
  n155 -->|Serves| n106
  n155 -->|Serves| n107
  n155 -->|Serves| n108
  n155 -->|Serves| n109
  n155 -->|Serves| n110
  n155 -->|Serves| n111
  n156 -->|Serves| n104
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n156 -->|Serves| n107
  n156 -->|Serves| n108
  n156 -->|Serves| n109
  n156 -->|Serves| n110
  n156 -->|Serves| n111
  n157 -->|Serves| n104
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n157 -->|Serves| n108
  n157 -->|Serves| n109
  n157 -->|Serves| n110
  n157 -->|Serves| n111
  n158 -->|Serves| n104
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n158 -->|Serves| n108
  n158 -->|Serves| n109
  n158 -->|Serves| n110
  n158 -->|Serves| n111
  n159 -->|Serves| n104
  n159 -->|Serves| n105
  n159 -->|Serves| n106
  n159 -->|Serves| n107
  n159 -->|Serves| n108
  n159 -->|Serves| n109
  n159 -->|Serves| n110
  n159 -->|Serves| n111
  n160 -->|Serves| n104
  n160 -->|Serves| n105
  n160 -->|Serves| n106
  n160 -->|Serves| n107
  n160 -->|Serves| n108
  n160 -->|Serves| n109
  n160 -->|Serves| n110
  n160 -->|Serves| n111
  n161 -->|Serves| n104
  n161 -->|Serves| n105
  n161 -->|Serves| n106
  n161 -->|Serves| n107
  n161 -->|Serves| n108
  n161 -->|Serves| n109
  n161 -->|Serves| n110
  n161 -->|Serves| n111
  n162 -->|Serves| n104
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n162 -->|Serves| n108
  n162 -->|Serves| n109
  n162 -->|Serves| n110
  n162 -->|Serves| n111
  n163 -->|Serves| n104
  n163 -->|Serves| n105
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n163 -->|Serves| n108
  n163 -->|Serves| n109
  n163 -->|Serves| n110
  n163 -->|Serves| n111
  n164 -->|Serves| n104
  n164 -->|Serves| n105
  n164 -->|Serves| n106
  n164 -->|Serves| n107
  n164 -->|Serves| n108
  n164 -->|Serves| n109
  n164 -->|Serves| n110
  n164 -->|Serves| n111
  n165 -->|Serves| n104
  n165 -->|Serves| n105
  n165 -->|Serves| n106
  n165 -->|Serves| n107
  n165 -->|Serves| n108
  n165 -->|Serves| n109
  n165 -->|Serves| n110
  n165 -->|Serves| n111
  n166 -->|Serves| n106
  n166 -->|Serves| n107
  n166 -->|Serves| n108
  n166 -->|Serves| n109
  n167 -->|Serves| n104
  n167 -->|Serves| n105
  n167 -->|Serves| n106
  n167 -->|Serves| n107
  n167 -->|Serves| n108
  n167 -->|Serves| n109
  n167 -->|Serves| n110
  n167 -->|Serves| n111
  n168 -->|Serves| n104
  n168 -->|Serves| n105
  n168 -->|Serves| n106
  n168 -->|Serves| n107
  n168 -->|Serves| n108
  n168 -->|Serves| n109
  n168 -->|Serves| n110
  n168 -->|Serves| n111
  n169 -->|Serves| n104
  n169 -->|Serves| n105
  n169 -->|Serves| n106
  n169 -->|Serves| n107
  n169 -->|Serves| n108
  n169 -->|Serves| n109
  n169 -->|Serves| n110
  n169 -->|Serves| n111
  n170 -->|Serves| n104
  n170 -->|Serves| n105
  n170 -->|Serves| n106
  n170 -->|Serves| n107
  n170 -->|Serves| n108
  n170 -->|Serves| n109
  n170 -->|Serves| n110
  n170 -->|Serves| n111
  n171 -->|Serves| n104
  n171 -->|Serves| n105
  n171 -->|Serves| n106
  n171 -->|Serves| n107
  n171 -->|Serves| n108
  n171 -->|Serves| n109
  n171 -->|Serves| n110
  n171 -->|Serves| n111
  n172 -->|Serves| n104
  n172 -->|Serves| n105
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n172 -->|Serves| n108
  n172 -->|Serves| n109
  n172 -->|Serves| n110
  n172 -->|Serves| n111
  n173 -->|Serves| n104
  n173 -->|Serves| n105
  n173 -->|Serves| n106
  n173 -->|Serves| n107
  n173 -->|Serves| n108
  n173 -->|Serves| n109
  n173 -->|Serves| n110
  n173 -->|Serves| n111
  n174 -->|Serves| n104
  n174 -->|Serves| n105
  n174 -->|Serves| n106
  n174 -->|Serves| n107
  n174 -->|Serves| n108
  n174 -->|Serves| n109
  n174 -->|Serves| n110
  n174 -->|Serves| n111
  n175 -->|Serves| n106
  n175 -->|Serves| n107
  n175 -->|Serves| n108
  n175 -->|Serves| n109
  n176 -->|Serves| n106
  n176 -->|Serves| n107
  n176 -->|Serves| n108
  n176 -->|Serves| n109
  n177 -->|Serves| n106
  n177 -->|Serves| n107
  n177 -->|Serves| n108
  n177 -->|Serves| n109
  n177 -->|Serves| n110
  n178 -->|Serves| n106
  n178 -->|Serves| n107
  n178 -->|Serves| n108
  n178 -->|Serves| n109
  n178 -->|Serves| n110
  n180 -->|Implements| n179
  n180 -->|Depends on| n190
  n180 -->|Depends on| n197
  n180 -->|Depends on| n209
  n180 -->|Depends on| n317
  n180 -->|Depends on| n319
  n180 -->|Depends on| n315
  n181 -->|Implements| n179
  n181 -->|Depends on| n190
  n181 -->|Depends on| n197
  n181 -->|Depends on| n196
  n181 -->|Depends on| n317
  n181 -->|Depends on| n319
  n181 -->|Depends on| n315
  n181 -->|Depends on| n10
  n183 -->|Serves| n108
  n183 -->|Implements| n182
  n183 -->|Implements| n184
  n185 -->|Serves| n108
  n185 -->|Depends on| n186
  n186 -->|Serves| n108
  n188 -->|Implements| n182
  n188 -->|Depends on| n189
  n188 -->|Depends on| n317
  n188 -->|Depends on| n319
  n188 -->|Depends on| n315
  n188 -->|Depends on| n10
  n188 -->|Depends on| n339
  n189 -->|Serves| n106
  n190 -->|Serves| n106
  n191 -->|Implements| n215
  n191 -->|Depends on| n197
  n191 -->|Depends on| n196
  n191 -->|Depends on| n317
  n191 -->|Depends on| n319
  n191 -->|Depends on| n315
  n191 -->|Depends on| n10
  n191 -->|Depends on| n11
  n191 -->|Depends on| n179
  n192 -->|Implements| n219
  n192 -->|Depends on| n197
  n192 -->|Depends on| n220
  n192 -->|Depends on| n218
  n192 -->|Depends on| n69
  n192 -->|Depends on| n317
  n192 -->|Depends on| n319
  n192 -->|Depends on| n315
  n192 -->|Depends on| n209
  n192 -->|Depends on| n8
  n192 -->|Depends on| n10
  n192 -->|Depends on| n11
  n193 -->|Implements| n225
  n193 -->|Depends on| n199
  n193 -->|Depends on| n198
  n193 -->|Depends on| n187
  n193 -->|Depends on| n16
  n193 -->|Depends on| n317
  n193 -->|Depends on| n319
  n193 -->|Depends on| n315
  n193 -->|Depends on| n318
  n193 -->|Depends on| n10
  n194 -->|Serves| n106
  n195 -->|Serves| n106
  n196 -->|Serves| n106
  n197 -->|Serves| n106
  n198 -->|Serves| n106
  n199 -->|Serves| n106
  n200 -->|Serves| n108
  n200 -->|Implements| n349
  n200 -->|Depends on| n212
  n200 -->|Depends on| n194
  n201 -->|Serves| n108
  n201 -->|Applied by| n349
  n201 -->|Applied by| n212
  n201 -->|Applied by| n200
  n202 -->|Serves| n108
  n203 -->|Serves| n108
  n204 -->|Serves| n108
  n204 -->|Implements| n214
  n204 -->|Implements| n205
  n204 -->|Depends on| n213
  n206 -->|Serves| n108
  n206 -->|Implements| n210
  n207 -->|Serves| n108
  n207 -->|Implements| n210
  n207 -->|Depends on| n8
  n208 -->|Serves| n108
  n208 -->|Implements| n210
  n209 -->|Serves| n106
  n211 -->|Serves| n108
  n211 -->|Applied by| n210
  n211 -->|Applied by| n206
  n211 -->|Applied by| n208
  n211 -->|Applied by| n207
  n216 -->|Serves| n108
  n216 -->|Implements| n215
  n216 -->|Implements| n217
  n216 -->|Depends on| n197
  n216 -->|Depends on| n196
  n216 -->|Depends on| n10
  n220 -->|Serves| n108
  n220 -->|Depends on| n223
  n221 -->|Serves| n108
  n221 -->|Implements| n219
  n221 -->|Implements| n222
  n223 -->|Serves| n108
  n224 -->|Serves| n108
  n224 -->|Applied by| n209
  n224 -->|Applied by| n223
  n224 -->|Applied by| n220
  n224 -->|Applied by| n186
  n224 -->|Applied by| n185
  n224 -->|Applied by| n202
  n224 -->|Applied by| n219
  n224 -->|Applied by| n192
  n224 -->|Applied by| n222
  n224 -->|Applied by| n221
  n226 -->|Serves| n108
  n226 -->|Applied by| n187
  n226 -->|Applied by| n225
  n226 -->|Applied by| n193
  n226 -->|Applied by| n228
  n226 -->|Applied by| n227
  n227 -->|Serves| n108
  n227 -->|Implements| n225
  n227 -->|Implements| n228
  n229 -->|Serves| n108
  n229 -->|Implements| n243
  n229 -->|Depends on| n239
  n231 -->|Serves| n108
  n231 -->|Implements| n233
  n231 -->|Implements| n232
  n234 -->|Implements| n243
  n235 -->|Implements| n244
  n236 -->|Implements| n230
  n237 -->|Serves| n108
  n237 -->|Applied by| n243
  n237 -->|Applied by| n244
  n237 -->|Applied by| n230
  n237 -->|Applied by| n233
  n237 -->|Applied by| n234
  n237 -->|Applied by| n235
  n237 -->|Applied by| n236
  n237 -->|Applied by| n242
  n237 -->|Applied by| n229
  n237 -->|Applied by| n240
  n237 -->|Applied by| n231
  n238 -->|Written in| n345
  n240 -->|Serves| n108
  n240 -->|Implements| n230
  n240 -->|Implements| n241
  n240 -->|Depends on| n319
  n240 -->|Depends on| n404
  n240 -->|Depends on| n10
  n240 -->|Depends on| n238
  n242 -->|Implements| n233
  n245 -->|Chooses| n206
  n245 -->|In| n266
  n245 -->|Follows| n82
  n245 -->|Serves| n108
  n246 -->|Verifies| n2
  n246 -->|In| n290
  n246 -->|Depends on| n5
  n246 -->|Depends on| n281
  n246 -->|Depends on| n279
  n247 -->|Verifies| n94
  n247 -->|Verifies| n103
  n247 -->|Verifies| n84
  n247 -->|Verifies| n93
  n247 -->|In| n290
  n247 -->|Depends on| n96
  n247 -->|Depends on| n100
  n247 -->|Depends on| n99
  n247 -->|Depends on| n97
  n247 -->|Depends on| n98
  n247 -->|Depends on| n83
  n247 -->|Depends on| n102
  n247 -->|Depends on| n281
  n247 -->|Depends on| n8
  n247 -->|Depends on| n279
  n248 -->|Verifies| n15
  n248 -->|In| n290
  n248 -->|Depends on| n15
  n248 -->|Depends on| n281
  n248 -->|Depends on| n8
  n248 -->|Depends on| n279
  n249 -->|Serves| n108
  n249 -->|Applied by| n245
  n249 -->|Applied by| n294
  n250 -->|Verifies| n221
  n250 -->|Verifies| n185
  n250 -->|In| n290
  n250 -->|Depends on| n219
  n250 -->|Depends on| n222
  n250 -->|Depends on| n185
  n250 -->|Depends on| n281
  n250 -->|Depends on| n279
  n250 -->|Depends on| n8
  n251 -->|Chooses| n342
  n251 -->|In| n290
  n251 -->|Follows| n80
  n251 -->|Serves| n108
  n252 -->|Chooses| n200
  n252 -->|In| n290
  n252 -->|Follows| n80
  n252 -->|Serves| n108
  n253 -->|Verifies| n200
  n253 -->|Verifies| n284
  n253 -->|In| n290
  n253 -->|Depends on| n349
  n253 -->|Depends on| n281
  n253 -->|Depends on| n279
  n254 -->|Serves| n108
  n254 -->|Applied by| n255
  n254 -->|Applied by| n292
  n254 -->|Applied by| n287
  n254 -->|Applied by| n274
  n254 -->|Applied by| n251
  n254 -->|Applied by| n252
  n255 -->|Chooses| n94
  n255 -->|Chooses| n103
  n255 -->|Chooses| n84
  n255 -->|Chooses| n93
  n255 -->|Chooses| n351
  n255 -->|Chooses| n343
  n255 -->|Chooses| n221
  n255 -->|Chooses| n183
  n255 -->|Chooses| n216
  n255 -->|Chooses| n370
  n255 -->|Chooses| n229
  n255 -->|Chooses| n240
  n255 -->|Chooses| n231
  n255 -->|Chooses| n227
  n255 -->|Chooses| n38
  n255 -->|Chooses| n2
  n255 -->|Chooses| n207
  n255 -->|In| n290
  n255 -->|Follows| n82
  n255 -->|Serves| n108
  n256 -->|Verifies| n46
  n256 -->|In| n290
  n256 -->|Depends on| n41
  n256 -->|Depends on| n56
  n256 -->|Depends on| n55
  n256 -->|Depends on| n58
  n256 -->|Depends on| n8
  n256 -->|Depends on| n281
  n256 -->|Depends on| n279
  n257 -->|Verifies| n347
  n257 -->|Verifies| n346
  n257 -->|Verifies| n342
  n257 -->|In| n290
  n257 -->|Depends on| n347
  n257 -->|Depends on| n346
  n257 -->|Depends on| n280
  n257 -->|Depends on| n338
  n257 -->|Depends on| n356
  n257 -->|Depends on| n373
  n257 -->|Depends on| n315
  n257 -->|Depends on| n355
  n257 -->|Depends on| n279
  n257 -->|Depends on| n8
  n258 -->|Verifies| n203
  n258 -->|Verifies| n204
  n258 -->|In| n290
  n258 -->|Depends on| n214
  n258 -->|Depends on| n205
  n258 -->|Depends on| n203
  n258 -->|Depends on| n261
  n258 -->|Depends on| n279
  n258 -->|Depends on| n8
  n259 -->|Chooses| n204
  n259 -->|In| n290
  n259 -->|Follows| n80
  n259 -->|Serves| n108
  n260 -->|Serves| n108
  n260 -->|Applied by| n259
  n262 -->|Verifies| n206
  n262 -->|In| n266
  n262 -->|Depends on| n210
  n262 -->|Depends on| n268
  n262 -->|Depends on| n267
  n263 -->|Verifies| n23
  n263 -->|Verifies| n26
  n263 -->|Verifies| n183
  n263 -->|Verifies| n216
  n263 -->|Verifies| n286
  n263 -->|In| n290
  n263 -->|Depends on| n26
  n263 -->|Depends on| n23
  n263 -->|Depends on| n184
  n263 -->|Depends on| n217
  n263 -->|Depends on| n215
  n263 -->|Depends on| n281
  n263 -->|Depends on| n20
  n263 -->|Depends on| n279
  n263 -->|Depends on| n8
  n263 -->|Depends on| n315
  n264 -->|Verifies| n207
  n264 -->|In| n290
  n264 -->|Depends on| n210
  n264 -->|Depends on| n268
  n264 -->|Depends on| n267
  n265 -->|Verifies| n208
  n265 -->|In| n293
  n265 -->|Depends on| n210
  n265 -->|Depends on| n268
  n265 -->|Depends on| n267
  n267 -->|Written in| n282
  n269 -->|Verifies| n347
  n269 -->|Verifies| n346
  n269 -->|In| n295
  n269 -->|Depends on| n347
  n269 -->|Depends on| n280
  n269 -->|Depends on| n315
  n269 -->|Depends on| n355
  n269 -->|Depends on| n279
  n270 -->|Verifies| n24
  n270 -->|Verifies| n283
  n270 -->|Verifies| n370
  n270 -->|In| n290
  n270 -->|Depends on| n24
  n270 -->|Depends on| n371
  n270 -->|Depends on| n271
  n270 -->|Depends on| n281
  n270 -->|Depends on| n20
  n270 -->|Depends on| n279
  n270 -->|Depends on| n315
  n270 -->|Depends on| n324
  n270 -->|Depends on| n8
  n272 -->|Verifies| n27
  n272 -->|Verifies| n370
  n272 -->|Verifies| n285
  n272 -->|In| n290
  n272 -->|Depends on| n27
  n272 -->|Depends on| n350
  n272 -->|Depends on| n371
  n272 -->|Depends on| n281
  n272 -->|Depends on| n20
  n272 -->|Depends on| n279
  n272 -->|Depends on| n8
  n272 -->|Depends on| n9
  n272 -->|Depends on| n315
  n273 -->|Verifies| n26
  n273 -->|Verifies| n183
  n273 -->|Verifies| n216
  n273 -->|Verifies| n286
  n273 -->|In| n290
  n273 -->|Depends on| n26
  n273 -->|Depends on| n184
  n273 -->|Depends on| n217
  n273 -->|Depends on| n281
  n273 -->|Depends on| n20
  n273 -->|Depends on| n279
  n273 -->|Depends on| n8
  n273 -->|Depends on| n315
  n274 -->|Chooses| n46
  n274 -->|In| n290
  n274 -->|Follows| n77
  n274 -->|Serves| n108
  n275 -->|Verifies| n221
  n275 -->|Verifies| n220
  n275 -->|In| n290
  n275 -->|Depends on| n219
  n275 -->|Depends on| n222
  n275 -->|Depends on| n220
  n275 -->|Depends on| n281
  n275 -->|Depends on| n279
  n275 -->|Depends on| n8
  n276 -->|Verifies| n229
  n276 -->|Verifies| n240
  n276 -->|Verifies| n231
  n276 -->|Verifies| n235
  n276 -->|In| n290
  n276 -->|Depends on| n243
  n276 -->|Depends on| n239
  n276 -->|Depends on| n230
  n276 -->|Depends on| n241
  n276 -->|Depends on| n244
  n276 -->|Depends on| n233
  n276 -->|Depends on| n232
  n276 -->|Depends on| n319
  n276 -->|Depends on| n10
  n276 -->|Depends on| n281
  n276 -->|Depends on| n279
  n277 -->|Verifies| n17
  n277 -->|Verifies| n227
  n277 -->|Verifies| n38
  n277 -->|Verifies| n278
  n277 -->|In| n290
  n277 -->|Depends on| n17
  n277 -->|Depends on| n228
  n277 -->|Depends on| n40
  n277 -->|Depends on| n281
  n277 -->|Depends on| n20
  n277 -->|Depends on| n279
  n277 -->|Depends on| n8
  n277 -->|Depends on| n10
  n277 -->|Depends on| n315
  n277 -->|Depends on| n324
  n278 -->|Serves| n108
  n278 -->|Implements| n18
  n278 -->|Depends on| n281
  n279 -->|Written in| n282
  n283 -->|Serves| n108
  n283 -->|Implements| n25
  n283 -->|Depends on| n271
  n284 -->|Serves| n108
  n284 -->|Implements| n212
  n284 -->|Depends on| n281
  n285 -->|Serves| n108
  n285 -->|Implements| n28
  n285 -->|Depends on| n281
  n286 -->|Serves| n108
  n286 -->|Implements| n29
  n286 -->|Depends on| n281
  n287 -->|Chooses| n286
  n287 -->|Chooses| n285
  n287 -->|Chooses| n278
  n287 -->|Chooses| n288
  n287 -->|Chooses| n284
  n287 -->|Chooses| n283
  n287 -->|In| n290
  n287 -->|Follows| n82
  n287 -->|Serves| n108
  n288 -->|Serves| n108
  n288 -->|Implements| n30
  n288 -->|Depends on| n281
  n289 -->|Verifies| n22
  n289 -->|Verifies| n370
  n289 -->|Verifies| n351
  n289 -->|Verifies| n288
  n289 -->|In| n290
  n289 -->|Depends on| n22
  n289 -->|Depends on| n350
  n289 -->|Depends on| n352
  n289 -->|Depends on| n371
  n289 -->|Depends on| n281
  n289 -->|Depends on| n20
  n289 -->|Depends on| n279
  n289 -->|Depends on| n315
  n291 -->|Verifies| n351
  n291 -->|Verifies| n343
  n291 -->|In| n290
  n291 -->|Depends on| n350
  n291 -->|Depends on| n352
  n291 -->|Depends on| n353
  n291 -->|Depends on| n344
  n291 -->|Depends on| n281
  n291 -->|Depends on| n279
  n291 -->|Depends on| n10
  n291 -->|Depends on| n8
  n292 -->|Chooses| n235
  n292 -->|In| n290
  n292 -->|Follows| n77
  n292 -->|Serves| n108
  n294 -->|Chooses| n208
  n294 -->|In| n293
  n294 -->|Follows| n82
  n294 -->|Serves| n108
  n296 -->|Serves| n111
  n297 -->|Serves| n111
  n298 -->|Serves| n111
  n299 -->|Serves| n111
  n300 -->|Serves| n111
  n300 -->|Applied by| n305
  n301 -->|Ships| n313
  n301 -->|Follows the policy| n314
  n303 -->|Runs elsewhere| n304
  n303 -->|Its writer's settings| n302
  n304 -->|Ships| n313
  n304 -->|Programs assembled for| n331
  n305 -->|Chooses| n207
  n305 -->|In| n331
  n305 -->|Follows| n82
  n306 -->|Serves| n111
  n308 -->|Runs elsewhere| n301
  n308 -->|Its writer's settings| n307
  n309 -->|Serves| n111
  n310 -->|Serves| n111
  n311 -->|Ships| n308
  n311 -->|Ships| n303
  n312 -->|Serves| n111
  n314 -->|Its obligations| n299
  n314 -->|Its obligations| n309
  n314 -->|Its obligations| n298
  n314 -->|Its obligations| n310
  n314 -->|Its obligations| n306
  n314 -->|Its obligations| n296
  n314 -->|Its obligations| n297
  n314 -->|Its obligations| n312
  n315 -->|Serves| n106
  n316 -->|Serves| n106
  n317 -->|Serves| n106
  n318 -->|Serves| n106
  n319 -->|Serves| n106
  n320 -->|Serves| n106
  n321 -->|Serves| n106
  n322 -->|Serves| n106
  n323 -->|Serves| n106
  n324 -->|Serves| n106
  n326 -->|Serves| n108
  n327 -->|Chooses| n342
  n327 -->|Chooses| n348
  n327 -->|Chooses| n44
  n327 -->|Chooses| n357
  n327 -->|Chooses| n234
  n327 -->|Chooses| n235
  n327 -->|Chooses| n236
  n327 -->|Chooses| n242
  n327 -->|Chooses| n46
  n327 -->|In| n331
  n328 -->|Serves| n108
  n329 -->|Serves| n108
  n329 -->|Applied by| n330
  n330 -->|In| n290
  n330 -->|Follows| n82
  n330 -->|Serves| n108
  n332 -->|Serves| n108
  n333 -->|Chooses| n87
  n333 -->|In| n325
  n334 -->|Chooses| n193
  n334 -->|In| n331
  n335 -->|Serves| n108
  n335 -->|Applied by| n327
  n335 -->|Applied by| n333
  n335 -->|Applied by| n334
  n336 -->|Serves| n106
  n337 -->|Serves| n106
  n339 -->|Serves| n106
  n340 -->|Serves| n106
  n342 -->|Serves| n108
  n342 -->|Implements| n341
  n342 -->|Depends on| n406
  n342 -->|Depends on| n338
  n342 -->|Depends on| n8
  n343 -->|Implements| n353
  n343 -->|Implements| n344
  n343 -->|Depends on| n8
  n346 -->|Serves| n108
  n346 -->|Depends on| n356
  n346 -->|Depends on| n373
  n346 -->|Depends on| n9
  n346 -->|Depends on| n8
  n347 -->|Serves| n108
  n347 -->|Depends on| n346
  n347 -->|Depends on| n341
  n347 -->|Depends on| n356
  n347 -->|Depends on| n373
  n347 -->|Depends on| n315
  n347 -->|Depends on| n11
  n347 -->|Depends on| n9
  n347 -->|Depends on| n355
  n348 -->|Implements| n368
  n348 -->|Depends on| n315
  n348 -->|Depends on| n347
  n351 -->|Implements| n350
  n351 -->|Implements| n352
  n351 -->|Depends on| n15
  n351 -->|Depends on| n10
  n355 -->|Written in| n345
  n356 -->|Serves| n106
  n357 -->|Implements| n350
  n357 -->|Depends on| n16
  n357 -->|Depends on| n318
  n359 -->|Implements| n368
  n359 -->|Depends on| n316
  n359 -->|Depends on| n315
  n359 -->|Depends on| n11
  n359 -->|Depends on| n347
  n360 -->|Implements| n369
  n360 -->|Depends on| n317
  n360 -->|Depends on| n319
  n360 -->|Depends on| n315
  n360 -->|Depends on| n324
  n362 -->|Serves| n108
  n364 -->|Serves| n106
  n365 -->|Implements| n353
  n365 -->|Uses| n367
  n365 -->|Depends on| n354
  n365 -->|Depends on| n364
  n365 -->|Depends on| n8
  n365 -->|Depends on| n69
  n366 -->|Implements| n358
  n366 -->|Uses| n367
  n366 -->|Depends on| n375
  n370 -->|Serves| n108
  n370 -->|Implements| n369
  n370 -->|Implements| n371
  n370 -->|Depends on| n315
  n370 -->|Depends on| n350
  n374 -->|Serves| n108
  n374 -->|Applied by| n368
  n374 -->|Applied by| n359
  n374 -->|Applied by| n348
  n374 -->|Applied by| n358
  n374 -->|Applied by| n366
  n374 -->|Applied by| n372
  n374 -->|Applied by| n350
  n374 -->|Applied by| n352
  n374 -->|Applied by| n357
  n374 -->|Applied by| n351
  n374 -->|Applied by| n353
  n374 -->|Applied by| n365
  n374 -->|Applied by| n344
  n374 -->|Applied by| n343
  n374 -->|Applied by| n363
  n375 -->|Written in| n345
  n376 -->|Defined by| n401
  n376 -->|Read in| n58
  n376 -->|Depends on| n401
  n377 -->|Defined by| n401
  n377 -->|Read in| n58
  n377 -->|Depends on| n401
  n378 -->|Defined by| n401
  n378 -->|Read in| n58
  n378 -->|Depends on| n401
  n379 -->|Defined by| n401
  n379 -->|Read in| n58
  n379 -->|Depends on| n401
  n380 -->|Defined by| n401
  n380 -->|Read in| n58
  n380 -->|Depends on| n401
  n381 -->|Defined by| n401
  n381 -->|Read in| n58
  n381 -->|Depends on| n401
  n382 -->|Defined by| n401
  n382 -->|Read in| n58
  n382 -->|Depends on| n401
  n383 -->|Defined by| n401
  n383 -->|Read in| n58
  n383 -->|Depends on| n401
  n383 -->|Depends on| n400
  n384 -->|Defined by| n401
  n384 -->|Read in| n58
  n384 -->|Depends on| n401
  n385 -->|Defined by| n401
  n385 -->|Read in| n58
  n385 -->|Depends on| n401
  n386 -->|Defined by| n401
  n386 -->|Read in| n58
  n386 -->|Depends on| n401
  n387 -->|Defined by| n401
  n387 -->|Read in| n58
  n387 -->|Depends on| n401
  n388 -->|Defined by| n401
  n388 -->|Read in| n58
  n388 -->|Depends on| n401
  n389 -->|Defined by| n401
  n389 -->|Read in| n58
  n389 -->|Depends on| n401
  n390 -->|Defined by| n401
  n390 -->|Read in| n58
  n390 -->|Depends on| n401
  n391 -->|Defined by| n401
  n391 -->|Read in| n58
  n391 -->|Depends on| n401
  n391 -->|Depends on| n400
  n392 -->|Defined by| n401
  n392 -->|Read in| n58
  n392 -->|Depends on| n401
  n393 -->|Defined by| n401
  n393 -->|Read in| n58
  n393 -->|Depends on| n401
  n393 -->|Depends on| n8
  n394 -->|Defined by| n401
  n394 -->|Read in| n58
  n394 -->|Depends on| n401
  n395 -->|Defined by| n401
  n395 -->|Read in| n58
  n395 -->|Depends on| n401
  n396 -->|Defined by| n401
  n396 -->|Read in| n58
  n396 -->|Depends on| n401
  n397 -->|Defined by| n401
  n397 -->|Read in| n58
  n397 -->|Depends on| n401
  n398 -->|Defined by| n401
  n398 -->|Read in| n58
  n398 -->|Depends on| n401
  n398 -->|Depends on| n400
  n399 -->|Defined by| n401
  n399 -->|Read in| n58
  n399 -->|Depends on| n401
  n400 -->|Defined by| n401
  n400 -->|Read in| n58
  n400 -->|Depends on| n401
  n402 -->|Defined by| n401
  n402 -->|Read in| n58
  n402 -->|Depends on| n401
  n403 -->|Serves| n106
  n404 -->|Serves| n106
  n405 -->|Serves| n106
  n406 -->|Serves| n106
  n407 -->|Serves| n106
  n408 -->|Serves| n106
  n409 -->|Serves| n106
  n410 -->|Serves| n106
  n411 -->|Serves| n106
  n412 -->|Serves| n106
  n47 -.->|Refines| n10
  n401 -.->|Refines| n339
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
