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
    n175["Version 0.58.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n180["The automatic merge<br/><small>Port</small>"]:::neutral
    n181["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n182["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n183["The branches<br/><small>Port</small>"]:::neutral
    n184["Branches kept in memory<br/><small>Function</small>"]:::held
    n185["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n186["An environment compared with its settings<br/><small>Function</small>"]:::held
    n187["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n188["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n189["Git's branches<br/><small>Implementation</small>"]:::neutral
    n190["Git's command line<br/><small>Standard</small>"]:::neutral
    n191["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n192["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n193["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n194["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n195["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n196["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n197["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n198["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n199["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n200["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n201["A project's history on GitHub<br/><small>Function</small>"]:::held
    n202["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n203["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n204["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n205["Members kept in memory<br/><small>Function</small>"]:::held
    n206["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n207["Merged by a person<br/><small>Function</small>"]:::held
    n208["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n209["Merged when it holds<br/><small>Function</small>"]:::held
    n210["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n211["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n212["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n213["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n214["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n215["The members of a platform<br/><small>Port</small>"]:::neutral
    n216["Pull requests<br/><small>Port</small>"]:::neutral
    n217["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n218["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n219["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n220["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n221["A repository compared with its settings<br/><small>Function</small>"]:::held
    n222["A repository kept in memory<br/><small>Function</small>"]:::held
    n223["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n224["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n225["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n226["The runs of a repository<br/><small>Port</small>"]:::neutral
    n227["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n228["Runs kept in memory<br/><small>Function</small>"]:::held
    n229["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n230["A clock stopped<br/><small>Function</small>"]:::held
    n231["Serving HTTP<br/><small>Port</small>"]:::neutral
    n232["Lines kept<br/><small>Function</small>"]:::held
    n233["The lines printed<br/><small>Port</small>"]:::neutral
    n234["Printing as it goes<br/><small>Port</small>"]:::neutral
    n235["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n236["The machine's timers<br/><small>Implementation</small>"]:::held
    n237["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n238["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n239["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n240["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n241["A server in memory<br/><small>Function</small>"]:::held
    n242["The server asked<br/><small>Port</small>"]:::neutral
    n243["The standard output<br/><small>Implementation</small>"]:::neutral
    n244["The clock<br/><small>Port</small>"]:::neutral
    n245["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n246["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n247["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n248["The device, in memory<br/><small>Scenario</small>"]:::held
    n249["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n250["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n251["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n252["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n253["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n254["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n255["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n256["In memory<br/><small>Technical choice</small>"]:::held
    n257["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n258["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n259["Members given as decided<br/><small>Scenario</small>"]:::held
    n260["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n261["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n262["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n263["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n264["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n265["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n266["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n267["Merged by a person<br/><small>Environment</small>"]:::neutral
    n268["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n269["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n270["Documents without a format<br/><small>Scenario</small>"]:::held
    n271["Onboarded by role<br/><small>Scenario</small>"]:::held
    n272["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n273["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n274["A pull request opened<br/><small>Scenario</small>"]:::held
    n275["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n276["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n277["Running, in memory<br/><small>Scenario</small>"]:::held
    n278["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n279["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n280["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n281["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n282["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n283["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n284["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n285["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n286["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n287["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n288["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n289["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n290["A site made from its projects<br/><small>Scenario</small>"]:::held
    n291["Test<br/><small>Environment</small>"]:::neutral
    n292["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n293["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n294["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n295["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n296["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n297["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n298["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n299["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n300["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n301["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n302["The next version<br/><small>Shipment</small>"]:::unknown
    n303["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n304["The npm workflow<br/><small>Artefact</small>"]:::held
    n305["On npm<br/><small>Shipment</small>"]:::unknown
    n306["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n307["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n308["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n309["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n310["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n311["Its rules held<br/><small>Obligation</small>"]:::neutral
    n312["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n313["What it states, published<br/><small>Obligation</small>"]:::neutral
    n314["The standard library<br/><small>Artefact</small>"]:::unknown
    n315["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n316["Exit status<br/><small>Standard</small>"]:::neutral
    n317["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n318["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n319["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n320["Node.js events<br/><small>Standard</small>"]:::neutral
    n321["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n322["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n323["npm's command line<br/><small>Standard</small>"]:::neutral
    n324["npm's manifest<br/><small>Standard</small>"]:::neutral
    n325["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n326["Browser<br/><small>Environment</small>"]:::neutral
    n327["commands<br/><small>Package</small>"]:::neutral
    n328["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n329["documents<br/><small>Package</small>"]:::neutral
    n330["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n331["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n332["Local<br/><small>Environment</small>"]:::neutral
    n333["npm<br/><small>Package</small>"]:::neutral
    n334["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n335["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n336["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n337["Positions in a file<br/><small>Standard</small>"]:::neutral
    n338["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n339["JSON formatting<br/><small>Decision</small>"]:::neutral
    n340["Text file<br/><small>Standard</small>"]:::neutral
    n341["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n342["Formats of an answer<br/><small>Port</small>"]:::neutral
    n343["Documents in JSON<br/><small>Function</small>"]:::held
    n344["A browser kept in memory<br/><small>Function</small>"]:::held
    n345["Browser script<br/><small>Port</small>"]:::neutral
    n346["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n347["A command's line, read<br/><small>Function</small>"]:::held
    n348["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n349["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n350["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n351["Project files<br/><small>Port</small>"]:::neutral
    n352["Files kept in memory<br/><small>Function</small>"]:::held
    n353["Files written<br/><small>Port</small>"]:::neutral
    n354["Headless browser<br/><small>Port</small>"]:::neutral
    n355["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n356["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n357["Long options<br/><small>Standard</small>"]:::neutral
    n358["The machine's files<br/><small>Implementation</small>"]:::neutral
    n359["What the machine must also have<br/><small>Port</small>"]:::neutral
    n360["Node's command line<br/><small>Implementation</small>"]:::neutral
    n361["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n362["The sources of each origin<br/><small>Port</small>"]:::neutral
    n363["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n364["Where a package comes from<br/><small>Port</small>"]:::neutral
    n365["Playwright's API<br/><small>Standard</small>"]:::neutral
    n366["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n367["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n368["Playwright<br/><small>Package</small>"]:::held
    n369["Commands of a program<br/><small>Port</small>"]:::neutral
    n370["Programs run<br/><small>Port</small>"]:::neutral
    n371["Programs run in memory<br/><small>Function</small>"]:::held
    n372["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n373["What repairs a project<br/><small>Port</small>"]:::neutral
    n374["The options of every command<br/><small>Decision</small>"]:::neutral
    n375["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n376["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n377["List on several lines<br/><small>Syntax element</small>"]:::held
    n378["Type assertion<br/><small>Syntax element</small>"]:::held
    n379["Assignment<br/><small>Syntax element</small>"]:::held
    n380["Async function of a block<br/><small>Syntax element</small>"]:::held
    n381["Waiting<br/><small>Syntax element</small>"]:::held
    n382["Call<br/><small>Syntax element</small>"]:::held
    n383["Constant<br/><small>Syntax element</small>"]:::held
    n384["Default import<br/><small>Syntax element</small>"]:::held
    n385["Documentation comment<br/><small>Syntax element</small>"]:::held
    n386["Export<br/><small>Syntax element</small>"]:::held
    n387["Condition<br/><small>Syntax element</small>"]:::held
    n388["List on one line<br/><small>Syntax element</small>"]:::held
    n389["Comment<br/><small>Syntax element</small>"]:::held
    n390["Property access<br/><small>Syntax element</small>"]:::held
    n391["Title of a module<br/><small>Syntax element</small>"]:::held
    n392["Import of names<br/><small>Syntax element</small>"]:::held
    n393["Object on several lines<br/><small>Syntax element</small>"]:::held
    n394["Object<br/><small>Syntax element</small>"]:::held
    n395["Object type<br/><small>Syntax element</small>"]:::held
    n396["Optional property access<br/><small>Syntax element</small>"]:::held
    n397["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n398["Group<br/><small>Syntax element</small>"]:::held
    n399["Property<br/><small>Syntax element</small>"]:::held
    n400["Strict inequality<br/><small>Syntax element</small>"]:::held
    n401["Text<br/><small>Syntax element</small>"]:::held
    n402["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n403["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n404["CSSOM View<br/><small>Standard</small>"]:::neutral
    n405["HTTP<br/><small>Standard</small>"]:::neutral
    n406["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n407["Media types<br/><small>Standard</small>"]:::neutral
    n408["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n409["Server-sent events<br/><small>Standard</small>"]:::neutral
    n410["UI events<br/><small>Standard</small>"]:::neutral
    n411["URI<br/><small>Standard</small>"]:::neutral
    n412["Web Audio API<br/><small>Standard</small>"]:::neutral
    n413["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n226
  n17 -->|Depends on| n43
  n17 -->|Depends on| n20
  n17 -->|Depends on| n316
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n325
  n19 -->|Serves| n105
  n19 -->|Applied by| n21
  n19 -->|Applied by| n26
  n19 -->|Applied by| n23
  n19 -->|Applied by| n27
  n19 -->|Applied by| n79
  n20 -->|Written in| n346
  n21 -->|Depends on| n369
  n22 -->|Serves| n105
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n30
  n22 -->|Depends on| n351
  n22 -->|Depends on| n370
  n22 -->|Depends on| n196
  n22 -->|Depends on| n20
  n22 -->|Depends on| n316
  n22 -->|Depends on| n325
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n105
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n29
  n23 -->|Depends on| n183
  n23 -->|Depends on| n216
  n23 -->|Depends on| n20
  n23 -->|Depends on| n316
  n23 -->|Depends on| n8
  n23 -->|Depends on| n325
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n105
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n25
  n24 -->|Depends on| n28
  n24 -->|Depends on| n370
  n24 -->|Depends on| n20
  n24 -->|Depends on| n316
  n24 -->|Depends on| n325
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n26 -->|Serves| n105
  n26 -->|Part of| n21
  n26 -->|For| n6
  n26 -->|Depends on| n29
  n26 -->|Depends on| n183
  n26 -->|Depends on| n216
  n26 -->|Depends on| n211
  n26 -->|Depends on| n20
  n26 -->|Depends on| n316
  n26 -->|Depends on| n8
  n26 -->|Depends on| n325
  n26 -->|Depends on| n10
  n27 -->|Serves| n105
  n27 -->|Part of| n21
  n27 -->|For| n6
  n27 -->|Depends on| n28
  n27 -->|Depends on| n351
  n27 -->|Depends on| n370
  n27 -->|Depends on| n20
  n27 -->|Depends on| n316
  n27 -->|Depends on| n9
  n27 -->|Depends on| n325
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
  n37 -->|Written in| n346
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
  n87 -->|Depends on| n410
  n88 -->|Implements| n96
  n89 -->|Implements| n100
  n89 -->|Depends on| n65
  n89 -->|Depends on| n413
  n90 -->|Implements| n97
  n90 -->|Depends on| n408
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
  n175 -->|Serves| n104
  n175 -->|Serves| n105
  n175 -->|Serves| n106
  n175 -->|Serves| n107
  n175 -->|Serves| n108
  n175 -->|Serves| n109
  n175 -->|Serves| n110
  n175 -->|Serves| n111
  n176 -->|Serves| n106
  n176 -->|Serves| n107
  n176 -->|Serves| n108
  n176 -->|Serves| n109
  n177 -->|Serves| n106
  n177 -->|Serves| n107
  n177 -->|Serves| n108
  n177 -->|Serves| n109
  n178 -->|Serves| n106
  n178 -->|Serves| n107
  n178 -->|Serves| n108
  n178 -->|Serves| n109
  n178 -->|Serves| n110
  n179 -->|Serves| n106
  n179 -->|Serves| n107
  n179 -->|Serves| n108
  n179 -->|Serves| n109
  n179 -->|Serves| n110
  n181 -->|Implements| n180
  n181 -->|Depends on| n191
  n181 -->|Depends on| n198
  n181 -->|Depends on| n210
  n181 -->|Depends on| n318
  n181 -->|Depends on| n320
  n181 -->|Depends on| n316
  n182 -->|Implements| n180
  n182 -->|Depends on| n191
  n182 -->|Depends on| n198
  n182 -->|Depends on| n197
  n182 -->|Depends on| n318
  n182 -->|Depends on| n320
  n182 -->|Depends on| n316
  n182 -->|Depends on| n10
  n184 -->|Serves| n108
  n184 -->|Implements| n183
  n184 -->|Implements| n185
  n186 -->|Serves| n108
  n186 -->|Depends on| n187
  n187 -->|Serves| n108
  n189 -->|Implements| n183
  n189 -->|Depends on| n190
  n189 -->|Depends on| n318
  n189 -->|Depends on| n320
  n189 -->|Depends on| n316
  n189 -->|Depends on| n10
  n189 -->|Depends on| n340
  n190 -->|Serves| n106
  n191 -->|Serves| n106
  n192 -->|Implements| n216
  n192 -->|Depends on| n198
  n192 -->|Depends on| n197
  n192 -->|Depends on| n318
  n192 -->|Depends on| n320
  n192 -->|Depends on| n316
  n192 -->|Depends on| n10
  n192 -->|Depends on| n11
  n192 -->|Depends on| n180
  n193 -->|Implements| n220
  n193 -->|Depends on| n198
  n193 -->|Depends on| n221
  n193 -->|Depends on| n219
  n193 -->|Depends on| n69
  n193 -->|Depends on| n318
  n193 -->|Depends on| n320
  n193 -->|Depends on| n316
  n193 -->|Depends on| n210
  n193 -->|Depends on| n8
  n193 -->|Depends on| n10
  n193 -->|Depends on| n11
  n194 -->|Implements| n226
  n194 -->|Depends on| n200
  n194 -->|Depends on| n199
  n194 -->|Depends on| n188
  n194 -->|Depends on| n16
  n194 -->|Depends on| n318
  n194 -->|Depends on| n320
  n194 -->|Depends on| n316
  n194 -->|Depends on| n319
  n194 -->|Depends on| n10
  n195 -->|Serves| n106
  n196 -->|Serves| n106
  n197 -->|Serves| n106
  n198 -->|Serves| n106
  n199 -->|Serves| n106
  n200 -->|Serves| n106
  n201 -->|Serves| n108
  n201 -->|Implements| n350
  n201 -->|Depends on| n213
  n201 -->|Depends on| n195
  n202 -->|Serves| n108
  n202 -->|Applied by| n350
  n202 -->|Applied by| n213
  n202 -->|Applied by| n201
  n203 -->|Serves| n108
  n204 -->|Serves| n108
  n205 -->|Serves| n108
  n205 -->|Implements| n215
  n205 -->|Implements| n206
  n205 -->|Depends on| n214
  n207 -->|Serves| n108
  n207 -->|Implements| n211
  n208 -->|Serves| n108
  n208 -->|Implements| n211
  n208 -->|Depends on| n8
  n209 -->|Serves| n108
  n209 -->|Implements| n211
  n210 -->|Serves| n106
  n212 -->|Serves| n108
  n212 -->|Applied by| n211
  n212 -->|Applied by| n207
  n212 -->|Applied by| n209
  n212 -->|Applied by| n208
  n217 -->|Serves| n108
  n217 -->|Implements| n216
  n217 -->|Implements| n218
  n217 -->|Depends on| n198
  n217 -->|Depends on| n197
  n217 -->|Depends on| n10
  n221 -->|Serves| n108
  n221 -->|Depends on| n224
  n222 -->|Serves| n108
  n222 -->|Implements| n220
  n222 -->|Implements| n223
  n224 -->|Serves| n108
  n225 -->|Serves| n108
  n225 -->|Applied by| n210
  n225 -->|Applied by| n224
  n225 -->|Applied by| n221
  n225 -->|Applied by| n187
  n225 -->|Applied by| n186
  n225 -->|Applied by| n203
  n225 -->|Applied by| n220
  n225 -->|Applied by| n193
  n225 -->|Applied by| n223
  n225 -->|Applied by| n222
  n227 -->|Serves| n108
  n227 -->|Applied by| n188
  n227 -->|Applied by| n226
  n227 -->|Applied by| n194
  n227 -->|Applied by| n229
  n227 -->|Applied by| n228
  n228 -->|Serves| n108
  n228 -->|Implements| n226
  n228 -->|Implements| n229
  n230 -->|Serves| n108
  n230 -->|Implements| n244
  n230 -->|Depends on| n240
  n232 -->|Serves| n108
  n232 -->|Implements| n234
  n232 -->|Implements| n233
  n235 -->|Implements| n244
  n236 -->|Implements| n245
  n237 -->|Implements| n231
  n238 -->|Serves| n108
  n238 -->|Applied by| n244
  n238 -->|Applied by| n245
  n238 -->|Applied by| n231
  n238 -->|Applied by| n234
  n238 -->|Applied by| n235
  n238 -->|Applied by| n236
  n238 -->|Applied by| n237
  n238 -->|Applied by| n243
  n238 -->|Applied by| n230
  n238 -->|Applied by| n241
  n238 -->|Applied by| n232
  n239 -->|Written in| n346
  n241 -->|Serves| n108
  n241 -->|Implements| n231
  n241 -->|Implements| n242
  n241 -->|Depends on| n320
  n241 -->|Depends on| n405
  n241 -->|Depends on| n10
  n241 -->|Depends on| n239
  n243 -->|Implements| n234
  n246 -->|Chooses| n207
  n246 -->|In| n267
  n246 -->|Follows| n82
  n246 -->|Serves| n108
  n247 -->|Verifies| n2
  n247 -->|In| n291
  n247 -->|Depends on| n5
  n247 -->|Depends on| n282
  n247 -->|Depends on| n280
  n248 -->|Verifies| n94
  n248 -->|Verifies| n103
  n248 -->|Verifies| n84
  n248 -->|Verifies| n93
  n248 -->|In| n291
  n248 -->|Depends on| n96
  n248 -->|Depends on| n100
  n248 -->|Depends on| n99
  n248 -->|Depends on| n97
  n248 -->|Depends on| n98
  n248 -->|Depends on| n83
  n248 -->|Depends on| n102
  n248 -->|Depends on| n282
  n248 -->|Depends on| n8
  n248 -->|Depends on| n280
  n249 -->|Verifies| n15
  n249 -->|In| n291
  n249 -->|Depends on| n15
  n249 -->|Depends on| n282
  n249 -->|Depends on| n8
  n249 -->|Depends on| n280
  n250 -->|Serves| n108
  n250 -->|Applied by| n246
  n250 -->|Applied by| n295
  n251 -->|Verifies| n222
  n251 -->|Verifies| n186
  n251 -->|In| n291
  n251 -->|Depends on| n220
  n251 -->|Depends on| n223
  n251 -->|Depends on| n186
  n251 -->|Depends on| n282
  n251 -->|Depends on| n280
  n251 -->|Depends on| n8
  n252 -->|Chooses| n343
  n252 -->|In| n291
  n252 -->|Follows| n80
  n252 -->|Serves| n108
  n253 -->|Chooses| n201
  n253 -->|In| n291
  n253 -->|Follows| n80
  n253 -->|Serves| n108
  n254 -->|Verifies| n201
  n254 -->|Verifies| n285
  n254 -->|In| n291
  n254 -->|Depends on| n350
  n254 -->|Depends on| n282
  n254 -->|Depends on| n280
  n255 -->|Serves| n108
  n255 -->|Applied by| n256
  n255 -->|Applied by| n293
  n255 -->|Applied by| n288
  n255 -->|Applied by| n275
  n255 -->|Applied by| n252
  n255 -->|Applied by| n253
  n256 -->|Chooses| n94
  n256 -->|Chooses| n103
  n256 -->|Chooses| n84
  n256 -->|Chooses| n93
  n256 -->|Chooses| n352
  n256 -->|Chooses| n344
  n256 -->|Chooses| n222
  n256 -->|Chooses| n184
  n256 -->|Chooses| n217
  n256 -->|Chooses| n371
  n256 -->|Chooses| n230
  n256 -->|Chooses| n241
  n256 -->|Chooses| n232
  n256 -->|Chooses| n228
  n256 -->|Chooses| n38
  n256 -->|Chooses| n2
  n256 -->|Chooses| n208
  n256 -->|In| n291
  n256 -->|Follows| n82
  n256 -->|Serves| n108
  n257 -->|Verifies| n46
  n257 -->|In| n291
  n257 -->|Depends on| n41
  n257 -->|Depends on| n56
  n257 -->|Depends on| n55
  n257 -->|Depends on| n58
  n257 -->|Depends on| n8
  n257 -->|Depends on| n282
  n257 -->|Depends on| n280
  n258 -->|Verifies| n348
  n258 -->|Verifies| n347
  n258 -->|Verifies| n343
  n258 -->|In| n291
  n258 -->|Depends on| n348
  n258 -->|Depends on| n347
  n258 -->|Depends on| n281
  n258 -->|Depends on| n339
  n258 -->|Depends on| n357
  n258 -->|Depends on| n374
  n258 -->|Depends on| n316
  n258 -->|Depends on| n356
  n258 -->|Depends on| n280
  n258 -->|Depends on| n8
  n259 -->|Verifies| n204
  n259 -->|Verifies| n205
  n259 -->|In| n291
  n259 -->|Depends on| n215
  n259 -->|Depends on| n206
  n259 -->|Depends on| n204
  n259 -->|Depends on| n262
  n259 -->|Depends on| n280
  n259 -->|Depends on| n8
  n260 -->|Chooses| n205
  n260 -->|In| n291
  n260 -->|Follows| n80
  n260 -->|Serves| n108
  n261 -->|Serves| n108
  n261 -->|Applied by| n260
  n263 -->|Verifies| n207
  n263 -->|In| n267
  n263 -->|Depends on| n211
  n263 -->|Depends on| n269
  n263 -->|Depends on| n268
  n264 -->|Verifies| n23
  n264 -->|Verifies| n26
  n264 -->|Verifies| n184
  n264 -->|Verifies| n217
  n264 -->|Verifies| n287
  n264 -->|In| n291
  n264 -->|Depends on| n26
  n264 -->|Depends on| n23
  n264 -->|Depends on| n185
  n264 -->|Depends on| n218
  n264 -->|Depends on| n216
  n264 -->|Depends on| n282
  n264 -->|Depends on| n20
  n264 -->|Depends on| n280
  n264 -->|Depends on| n8
  n264 -->|Depends on| n316
  n265 -->|Verifies| n208
  n265 -->|In| n291
  n265 -->|Depends on| n211
  n265 -->|Depends on| n269
  n265 -->|Depends on| n268
  n266 -->|Verifies| n209
  n266 -->|In| n294
  n266 -->|Depends on| n211
  n266 -->|Depends on| n269
  n266 -->|Depends on| n268
  n268 -->|Written in| n283
  n270 -->|Verifies| n348
  n270 -->|Verifies| n347
  n270 -->|In| n296
  n270 -->|Depends on| n348
  n270 -->|Depends on| n281
  n270 -->|Depends on| n316
  n270 -->|Depends on| n356
  n270 -->|Depends on| n280
  n271 -->|Verifies| n24
  n271 -->|Verifies| n284
  n271 -->|Verifies| n371
  n271 -->|In| n291
  n271 -->|Depends on| n24
  n271 -->|Depends on| n372
  n271 -->|Depends on| n272
  n271 -->|Depends on| n282
  n271 -->|Depends on| n20
  n271 -->|Depends on| n280
  n271 -->|Depends on| n316
  n271 -->|Depends on| n325
  n271 -->|Depends on| n8
  n273 -->|Verifies| n27
  n273 -->|Verifies| n371
  n273 -->|Verifies| n286
  n273 -->|In| n291
  n273 -->|Depends on| n27
  n273 -->|Depends on| n351
  n273 -->|Depends on| n372
  n273 -->|Depends on| n282
  n273 -->|Depends on| n20
  n273 -->|Depends on| n280
  n273 -->|Depends on| n8
  n273 -->|Depends on| n9
  n273 -->|Depends on| n316
  n274 -->|Verifies| n26
  n274 -->|Verifies| n184
  n274 -->|Verifies| n217
  n274 -->|Verifies| n287
  n274 -->|In| n291
  n274 -->|Depends on| n26
  n274 -->|Depends on| n185
  n274 -->|Depends on| n218
  n274 -->|Depends on| n282
  n274 -->|Depends on| n20
  n274 -->|Depends on| n280
  n274 -->|Depends on| n8
  n274 -->|Depends on| n316
  n275 -->|Chooses| n46
  n275 -->|In| n291
  n275 -->|Follows| n77
  n275 -->|Serves| n108
  n276 -->|Verifies| n222
  n276 -->|Verifies| n221
  n276 -->|In| n291
  n276 -->|Depends on| n220
  n276 -->|Depends on| n223
  n276 -->|Depends on| n221
  n276 -->|Depends on| n282
  n276 -->|Depends on| n280
  n276 -->|Depends on| n8
  n277 -->|Verifies| n230
  n277 -->|Verifies| n241
  n277 -->|Verifies| n232
  n277 -->|Verifies| n236
  n277 -->|In| n291
  n277 -->|Depends on| n244
  n277 -->|Depends on| n240
  n277 -->|Depends on| n231
  n277 -->|Depends on| n242
  n277 -->|Depends on| n245
  n277 -->|Depends on| n234
  n277 -->|Depends on| n233
  n277 -->|Depends on| n320
  n277 -->|Depends on| n10
  n277 -->|Depends on| n282
  n277 -->|Depends on| n280
  n278 -->|Verifies| n17
  n278 -->|Verifies| n228
  n278 -->|Verifies| n38
  n278 -->|Verifies| n279
  n278 -->|In| n291
  n278 -->|Depends on| n17
  n278 -->|Depends on| n229
  n278 -->|Depends on| n40
  n278 -->|Depends on| n282
  n278 -->|Depends on| n20
  n278 -->|Depends on| n280
  n278 -->|Depends on| n8
  n278 -->|Depends on| n10
  n278 -->|Depends on| n316
  n278 -->|Depends on| n325
  n279 -->|Serves| n108
  n279 -->|Implements| n18
  n279 -->|Depends on| n282
  n280 -->|Written in| n283
  n284 -->|Serves| n108
  n284 -->|Implements| n25
  n284 -->|Depends on| n272
  n285 -->|Serves| n108
  n285 -->|Implements| n213
  n285 -->|Depends on| n282
  n286 -->|Serves| n108
  n286 -->|Implements| n28
  n286 -->|Depends on| n282
  n287 -->|Serves| n108
  n287 -->|Implements| n29
  n287 -->|Depends on| n282
  n288 -->|Chooses| n287
  n288 -->|Chooses| n286
  n288 -->|Chooses| n279
  n288 -->|Chooses| n289
  n288 -->|Chooses| n285
  n288 -->|Chooses| n284
  n288 -->|In| n291
  n288 -->|Follows| n82
  n288 -->|Serves| n108
  n289 -->|Serves| n108
  n289 -->|Implements| n30
  n289 -->|Depends on| n282
  n290 -->|Verifies| n22
  n290 -->|Verifies| n371
  n290 -->|Verifies| n352
  n290 -->|Verifies| n289
  n290 -->|In| n291
  n290 -->|Depends on| n22
  n290 -->|Depends on| n351
  n290 -->|Depends on| n353
  n290 -->|Depends on| n372
  n290 -->|Depends on| n282
  n290 -->|Depends on| n20
  n290 -->|Depends on| n280
  n290 -->|Depends on| n316
  n292 -->|Verifies| n352
  n292 -->|Verifies| n344
  n292 -->|In| n291
  n292 -->|Depends on| n351
  n292 -->|Depends on| n353
  n292 -->|Depends on| n354
  n292 -->|Depends on| n345
  n292 -->|Depends on| n282
  n292 -->|Depends on| n280
  n292 -->|Depends on| n10
  n292 -->|Depends on| n8
  n293 -->|Chooses| n236
  n293 -->|In| n291
  n293 -->|Follows| n77
  n293 -->|Serves| n108
  n295 -->|Chooses| n209
  n295 -->|In| n294
  n295 -->|Follows| n82
  n295 -->|Serves| n108
  n297 -->|Serves| n111
  n298 -->|Serves| n111
  n299 -->|Serves| n111
  n300 -->|Serves| n111
  n301 -->|Serves| n111
  n301 -->|Applied by| n306
  n302 -->|Ships| n314
  n302 -->|Follows the policy| n315
  n304 -->|Runs elsewhere| n305
  n304 -->|Its writer's settings| n303
  n305 -->|Ships| n314
  n305 -->|Programs assembled for| n332
  n306 -->|Chooses| n208
  n306 -->|In| n332
  n306 -->|Follows| n82
  n307 -->|Serves| n111
  n309 -->|Runs elsewhere| n302
  n309 -->|Its writer's settings| n308
  n310 -->|Serves| n111
  n311 -->|Serves| n111
  n312 -->|Ships| n309
  n312 -->|Ships| n304
  n313 -->|Serves| n111
  n315 -->|Its obligations| n300
  n315 -->|Its obligations| n310
  n315 -->|Its obligations| n299
  n315 -->|Its obligations| n311
  n315 -->|Its obligations| n307
  n315 -->|Its obligations| n297
  n315 -->|Its obligations| n298
  n315 -->|Its obligations| n313
  n316 -->|Serves| n106
  n317 -->|Serves| n106
  n318 -->|Serves| n106
  n319 -->|Serves| n106
  n320 -->|Serves| n106
  n321 -->|Serves| n106
  n322 -->|Serves| n106
  n323 -->|Serves| n106
  n324 -->|Serves| n106
  n325 -->|Serves| n106
  n327 -->|Serves| n108
  n328 -->|Chooses| n343
  n328 -->|Chooses| n349
  n328 -->|Chooses| n44
  n328 -->|Chooses| n358
  n328 -->|Chooses| n235
  n328 -->|Chooses| n236
  n328 -->|Chooses| n237
  n328 -->|Chooses| n243
  n328 -->|Chooses| n46
  n328 -->|In| n332
  n329 -->|Serves| n108
  n330 -->|Serves| n108
  n330 -->|Applied by| n331
  n331 -->|In| n291
  n331 -->|Follows| n82
  n331 -->|Serves| n108
  n333 -->|Serves| n108
  n334 -->|Chooses| n87
  n334 -->|In| n326
  n335 -->|Chooses| n194
  n335 -->|In| n332
  n336 -->|Serves| n108
  n336 -->|Applied by| n328
  n336 -->|Applied by| n334
  n336 -->|Applied by| n335
  n337 -->|Serves| n106
  n338 -->|Serves| n106
  n340 -->|Serves| n106
  n341 -->|Serves| n106
  n343 -->|Serves| n108
  n343 -->|Implements| n342
  n343 -->|Depends on| n407
  n343 -->|Depends on| n339
  n343 -->|Depends on| n8
  n344 -->|Implements| n354
  n344 -->|Implements| n345
  n344 -->|Depends on| n8
  n347 -->|Serves| n108
  n347 -->|Depends on| n357
  n347 -->|Depends on| n374
  n347 -->|Depends on| n9
  n347 -->|Depends on| n8
  n348 -->|Serves| n108
  n348 -->|Depends on| n347
  n348 -->|Depends on| n342
  n348 -->|Depends on| n357
  n348 -->|Depends on| n374
  n348 -->|Depends on| n316
  n348 -->|Depends on| n11
  n348 -->|Depends on| n9
  n348 -->|Depends on| n356
  n349 -->|Implements| n369
  n349 -->|Depends on| n316
  n349 -->|Depends on| n348
  n352 -->|Implements| n351
  n352 -->|Implements| n353
  n352 -->|Depends on| n15
  n352 -->|Depends on| n10
  n356 -->|Written in| n346
  n357 -->|Serves| n106
  n358 -->|Implements| n351
  n358 -->|Depends on| n16
  n358 -->|Depends on| n319
  n360 -->|Implements| n369
  n360 -->|Depends on| n317
  n360 -->|Depends on| n316
  n360 -->|Depends on| n11
  n360 -->|Depends on| n348
  n361 -->|Implements| n370
  n361 -->|Depends on| n318
  n361 -->|Depends on| n320
  n361 -->|Depends on| n316
  n361 -->|Depends on| n325
  n363 -->|Serves| n108
  n365 -->|Serves| n106
  n366 -->|Implements| n354
  n366 -->|Uses| n368
  n366 -->|Depends on| n355
  n366 -->|Depends on| n365
  n366 -->|Depends on| n8
  n366 -->|Depends on| n69
  n367 -->|Implements| n359
  n367 -->|Uses| n368
  n367 -->|Depends on| n376
  n371 -->|Serves| n108
  n371 -->|Implements| n370
  n371 -->|Implements| n372
  n371 -->|Depends on| n316
  n371 -->|Depends on| n351
  n375 -->|Serves| n108
  n375 -->|Applied by| n369
  n375 -->|Applied by| n360
  n375 -->|Applied by| n349
  n375 -->|Applied by| n359
  n375 -->|Applied by| n367
  n375 -->|Applied by| n373
  n375 -->|Applied by| n351
  n375 -->|Applied by| n353
  n375 -->|Applied by| n358
  n375 -->|Applied by| n352
  n375 -->|Applied by| n354
  n375 -->|Applied by| n366
  n375 -->|Applied by| n345
  n375 -->|Applied by| n344
  n375 -->|Applied by| n364
  n376 -->|Written in| n346
  n377 -->|Defined by| n402
  n377 -->|Read in| n58
  n377 -->|Depends on| n402
  n378 -->|Defined by| n402
  n378 -->|Read in| n58
  n378 -->|Depends on| n402
  n379 -->|Defined by| n402
  n379 -->|Read in| n58
  n379 -->|Depends on| n402
  n380 -->|Defined by| n402
  n380 -->|Read in| n58
  n380 -->|Depends on| n402
  n381 -->|Defined by| n402
  n381 -->|Read in| n58
  n381 -->|Depends on| n402
  n382 -->|Defined by| n402
  n382 -->|Read in| n58
  n382 -->|Depends on| n402
  n383 -->|Defined by| n402
  n383 -->|Read in| n58
  n383 -->|Depends on| n402
  n384 -->|Defined by| n402
  n384 -->|Read in| n58
  n384 -->|Depends on| n402
  n384 -->|Depends on| n401
  n385 -->|Defined by| n402
  n385 -->|Read in| n58
  n385 -->|Depends on| n402
  n386 -->|Defined by| n402
  n386 -->|Read in| n58
  n386 -->|Depends on| n402
  n387 -->|Defined by| n402
  n387 -->|Read in| n58
  n387 -->|Depends on| n402
  n388 -->|Defined by| n402
  n388 -->|Read in| n58
  n388 -->|Depends on| n402
  n389 -->|Defined by| n402
  n389 -->|Read in| n58
  n389 -->|Depends on| n402
  n390 -->|Defined by| n402
  n390 -->|Read in| n58
  n390 -->|Depends on| n402
  n391 -->|Defined by| n402
  n391 -->|Read in| n58
  n391 -->|Depends on| n402
  n392 -->|Defined by| n402
  n392 -->|Read in| n58
  n392 -->|Depends on| n402
  n392 -->|Depends on| n401
  n393 -->|Defined by| n402
  n393 -->|Read in| n58
  n393 -->|Depends on| n402
  n394 -->|Defined by| n402
  n394 -->|Read in| n58
  n394 -->|Depends on| n402
  n394 -->|Depends on| n8
  n395 -->|Defined by| n402
  n395 -->|Read in| n58
  n395 -->|Depends on| n402
  n396 -->|Defined by| n402
  n396 -->|Read in| n58
  n396 -->|Depends on| n402
  n397 -->|Defined by| n402
  n397 -->|Read in| n58
  n397 -->|Depends on| n402
  n398 -->|Defined by| n402
  n398 -->|Read in| n58
  n398 -->|Depends on| n402
  n399 -->|Defined by| n402
  n399 -->|Read in| n58
  n399 -->|Depends on| n402
  n399 -->|Depends on| n401
  n400 -->|Defined by| n402
  n400 -->|Read in| n58
  n400 -->|Depends on| n402
  n401 -->|Defined by| n402
  n401 -->|Read in| n58
  n401 -->|Depends on| n402
  n403 -->|Defined by| n402
  n403 -->|Read in| n58
  n403 -->|Depends on| n402
  n404 -->|Serves| n106
  n405 -->|Serves| n106
  n406 -->|Serves| n106
  n407 -->|Serves| n106
  n408 -->|Serves| n106
  n409 -->|Serves| n106
  n410 -->|Serves| n106
  n411 -->|Serves| n106
  n412 -->|Serves| n106
  n413 -->|Serves| n106
  n47 -.->|Refines| n10
  n402 -.->|Refines| n340
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
