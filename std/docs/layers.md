# Layers

*The graph in force on 27 December 2026, ordered by distance to the goals.*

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
    n25["The onboarding is the graph's<br/><small>Architecture decision</small>"]:::held
    n26["How a project onboards<br/><small>Port</small>"]:::neutral
    n27["Open a pull request<br/><small>Entry point</small>"]:::held
    n28["Propagate<br/><small>Entry point</small>"]:::held
    n29["How a version is carried<br/><small>Port</small>"]:::neutral
    n30["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n31["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n32["ECMAScript<br/><small>Standard</small>"]:::neutral
    n33["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n34["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n35["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n36["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n37["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n38["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n39["Evidence kept in memory<br/><small>Function</small>"]:::held
    n40["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n41["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n42["Reading a language<br/><small>Port</small>"]:::neutral
    n43["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n44["The project's evidence<br/><small>Port</small>"]:::neutral
    n45["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n46["The project of a scenario<br/><small>Port</small>"]:::neutral
    n47["Read by the engine<br/><small>Implementation</small>"]:::held
    n48["Trame references<br/><small>Standard</small>"]:::neutral
    n49["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n50["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n51["CSS<br/><small>Standard</small>"]:::neutral
    n52["HTML<br/><small>Standard</small>"]:::neutral
    n53["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n54["Bash scripts<br/><small>Standard</small>"]:::neutral
    n55["Bash<br/><small>Language</small>"]:::held
    n56["CSS style sheets<br/><small>Language</small>"]:::held
    n57["HTML markup<br/><small>Language</small>"]:::held
    n58["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n59["TypeScript<br/><small>Language</small>"]:::held
    n60["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n61["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n62["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n63["YAML<br/><small>Standard</small>"]:::neutral
    n64["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n65["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n66["Language tags<br/><small>Standard</small>"]:::neutral
    n67["Ratio<br/><small>Quantity</small>"]:::neutral
    n68["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n69["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n70["Time<br/><small>Quantity</small>"]:::neutral
    n71["Units of measure<br/><small>Standard</small>"]:::neutral
    n72["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n73["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n74["The judgment<br/><small>Package</small>"]:::neutral
    n75["Trame<br/><small>Package</small>"]:::neutral
    n76["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n77["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n78["Adapter<br/><small>Design pattern</small>"]:::held
    n79["Bridge<br/><small>Design pattern</small>"]:::held
    n80["Command<br/><small>Design pattern</small>"]:::held
    n81["Plugin<br/><small>Design pattern</small>"]:::held
    n82["Repository<br/><small>Design pattern</small>"]:::neutral
    n83["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n84["Animation frames<br/><small>Port</small>"]:::neutral
    n85["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n86["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n87["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n88["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n89["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n90["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n91["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n92["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n93["Languages of the device<br/><small>Port</small>"]:::neutral
    n94["Frames turned by hand<br/><small>Function</small>"]:::held
    n95["Preferences kept in memory<br/><small>Function</small>"]:::held
    n96["Loading of a page<br/><small>Port</small>"]:::neutral
    n97["Preferences<br/><small>Port</small>"]:::neutral
    n98["Screen kept awake<br/><small>Port</small>"]:::neutral
    n99["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n100["What was said<br/><small>Port</small>"]:::neutral
    n101["Speech<br/><small>Port</small>"]:::neutral
    n102["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n103["Time turned by hand<br/><small>Port</small>"]:::neutral
    n104["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n105["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n106["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n107["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n108["Known designs, named<br/><small>Goal</small>"]:::neutral
    n109["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n110["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n111["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n112["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n113["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n114["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n117["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n125["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n131["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n132["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n133["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n141["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n150["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n154["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n158["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n164["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.58.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.59.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.60.0<br/><small>Release</small>"]:::neutral
    n180["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n181["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n182["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n183["The automatic merge<br/><small>Port</small>"]:::neutral
    n184["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n185["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n186["The branches<br/><small>Port</small>"]:::neutral
    n187["Branches kept in memory<br/><small>Function</small>"]:::held
    n188["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n189["An environment compared with its settings<br/><small>Function</small>"]:::held
    n190["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n191["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n192["Git's branches<br/><small>Implementation</small>"]:::neutral
    n193["Git's command line<br/><small>Standard</small>"]:::neutral
    n194["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n195["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n196["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n197["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n198["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n199["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n200["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n201["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n202["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n203["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n204["A project's history on GitHub<br/><small>Function</small>"]:::held
    n205["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n206["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n207["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n208["Members kept in memory<br/><small>Function</small>"]:::held
    n209["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n210["Merged by a person<br/><small>Function</small>"]:::held
    n211["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n212["Merged when it holds<br/><small>Function</small>"]:::held
    n213["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n214["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n215["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n216["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n217["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n218["The members of a platform<br/><small>Port</small>"]:::neutral
    n219["Pull requests<br/><small>Port</small>"]:::neutral
    n220["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n221["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n222["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n223["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n224["A repository compared with its settings<br/><small>Function</small>"]:::held
    n225["A repository kept in memory<br/><small>Function</small>"]:::held
    n226["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n227["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n228["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n229["The runs of a repository<br/><small>Port</small>"]:::neutral
    n230["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n231["Runs kept in memory<br/><small>Function</small>"]:::held
    n232["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n233["A clock stopped<br/><small>Function</small>"]:::held
    n234["Serving HTTP<br/><small>Port</small>"]:::neutral
    n235["Lines kept<br/><small>Function</small>"]:::held
    n236["The lines printed<br/><small>Port</small>"]:::neutral
    n237["Printing as it goes<br/><small>Port</small>"]:::neutral
    n238["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n239["The machine's timers<br/><small>Implementation</small>"]:::held
    n240["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n241["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n242["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n243["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n244["A server in memory<br/><small>Function</small>"]:::held
    n245["The server asked<br/><small>Port</small>"]:::neutral
    n246["The standard output<br/><small>Implementation</small>"]:::neutral
    n247["The clock<br/><small>Port</small>"]:::neutral
    n248["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n249["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n250["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n251["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n252["The device, in memory<br/><small>Scenario</small>"]:::held
    n253["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n254["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n255["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n256["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n257["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n258["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n259["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n260["In memory<br/><small>Technical choice</small>"]:::held
    n261["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n262["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n263["Members given as decided<br/><small>Scenario</small>"]:::held
    n264["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n265["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n266["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n267["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n268["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n269["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n270["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n271["Merged by a person<br/><small>Environment</small>"]:::neutral
    n272["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n273["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n274["Documents without a format<br/><small>Scenario</small>"]:::held
    n275["Onboarded by role<br/><small>Scenario</small>"]:::held
    n276["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n277["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n278["A pull request opened<br/><small>Scenario</small>"]:::held
    n279["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n280["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n281["Running, in memory<br/><small>Scenario</small>"]:::held
    n282["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n283["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n284["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n285["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n286["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n287["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n288["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n289["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n290["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n291["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n292["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n293["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n294["A site made from its projects<br/><small>Scenario</small>"]:::held
    n295["Test<br/><small>Environment</small>"]:::neutral
    n296["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n297["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n298["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n299["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n300["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n301["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n302["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n303["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n304["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n305["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n306["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n307["The next version<br/><small>Shipment</small>"]:::unknown
    n308["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n309["The npm workflow<br/><small>Artefact</small>"]:::held
    n310["On npm<br/><small>Shipment</small>"]:::unknown
    n311["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n312["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n313["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n314["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n315["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n316["Its rules held<br/><small>Obligation</small>"]:::neutral
    n317["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n318["What it states, published<br/><small>Obligation</small>"]:::neutral
    n319["The standard library<br/><small>Artefact</small>"]:::unknown
    n320["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n321["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n322["Exit status<br/><small>Standard</small>"]:::neutral
    n323["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n324["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n325["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n326["Node.js events<br/><small>Standard</small>"]:::neutral
    n327["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n328["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n329["npm's command line<br/><small>Standard</small>"]:::neutral
    n330["npm's manifest<br/><small>Standard</small>"]:::neutral
    n331["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n332["Browser<br/><small>Environment</small>"]:::neutral
    n333["commands<br/><small>Package</small>"]:::neutral
    n334["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n335["documents<br/><small>Package</small>"]:::neutral
    n336["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n337["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n338["Local<br/><small>Environment</small>"]:::neutral
    n339["npm<br/><small>Package</small>"]:::neutral
    n340["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n341["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n342["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n343["Positions in a file<br/><small>Standard</small>"]:::neutral
    n344["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n345["JSON formatting<br/><small>Decision</small>"]:::neutral
    n346["Text file<br/><small>Standard</small>"]:::neutral
    n347["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n348["Formats of an answer<br/><small>Port</small>"]:::neutral
    n349["Documents in JSON<br/><small>Function</small>"]:::held
    n350["A browser kept in memory<br/><small>Function</small>"]:::held
    n351["Browser script<br/><small>Port</small>"]:::neutral
    n352["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n353["A command's line, read<br/><small>Function</small>"]:::held
    n354["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n355["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n356["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n357["Project files<br/><small>Port</small>"]:::neutral
    n358["Files kept in memory<br/><small>Function</small>"]:::held
    n359["Files written<br/><small>Port</small>"]:::neutral
    n360["Headless browser<br/><small>Port</small>"]:::neutral
    n361["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n362["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n363["Long options<br/><small>Standard</small>"]:::neutral
    n364["The machine's files<br/><small>Implementation</small>"]:::neutral
    n365["What the machine must also have<br/><small>Port</small>"]:::neutral
    n366["Node's command line<br/><small>Implementation</small>"]:::neutral
    n367["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n368["The sources of each origin<br/><small>Port</small>"]:::neutral
    n369["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n370["Where a package comes from<br/><small>Port</small>"]:::neutral
    n371["Playwright's API<br/><small>Standard</small>"]:::neutral
    n372["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n373["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n374["Playwright<br/><small>Package</small>"]:::held
    n375["Commands of a program<br/><small>Port</small>"]:::neutral
    n376["Programs run<br/><small>Port</small>"]:::neutral
    n377["Programs run in memory<br/><small>Function</small>"]:::held
    n378["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n379["What repairs a project<br/><small>Port</small>"]:::neutral
    n380["The options of every command<br/><small>Decision</small>"]:::neutral
    n381["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n382["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n383["List on several lines<br/><small>Syntax element</small>"]:::held
    n384["Type assertion<br/><small>Syntax element</small>"]:::held
    n385["Assignment<br/><small>Syntax element</small>"]:::held
    n386["Async function of a block<br/><small>Syntax element</small>"]:::held
    n387["Waiting<br/><small>Syntax element</small>"]:::held
    n388["Call<br/><small>Syntax element</small>"]:::held
    n389["Constant<br/><small>Syntax element</small>"]:::held
    n390["Default import<br/><small>Syntax element</small>"]:::held
    n391["Documentation comment<br/><small>Syntax element</small>"]:::held
    n392["Export<br/><small>Syntax element</small>"]:::held
    n393["Condition<br/><small>Syntax element</small>"]:::held
    n394["List on one line<br/><small>Syntax element</small>"]:::held
    n395["Comment<br/><small>Syntax element</small>"]:::held
    n396["Property access<br/><small>Syntax element</small>"]:::held
    n397["Title of a module<br/><small>Syntax element</small>"]:::held
    n398["Import of names<br/><small>Syntax element</small>"]:::held
    n399["Object on several lines<br/><small>Syntax element</small>"]:::held
    n400["Object<br/><small>Syntax element</small>"]:::held
    n401["Object type<br/><small>Syntax element</small>"]:::held
    n402["Optional property access<br/><small>Syntax element</small>"]:::held
    n403["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n404["Group<br/><small>Syntax element</small>"]:::held
    n405["Property<br/><small>Syntax element</small>"]:::held
    n406["Strict inequality<br/><small>Syntax element</small>"]:::held
    n407["Text<br/><small>Syntax element</small>"]:::held
    n408["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n409["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n410["CSSOM View<br/><small>Standard</small>"]:::neutral
    n411["HTTP<br/><small>Standard</small>"]:::neutral
    n412["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n413["Media types<br/><small>Standard</small>"]:::neutral
    n414["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n415["Server-sent events<br/><small>Standard</small>"]:::neutral
    n416["UI events<br/><small>Standard</small>"]:::neutral
    n417["URI<br/><small>Standard</small>"]:::neutral
    n418["Web Audio API<br/><small>Standard</small>"]:::neutral
    n419["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n105
  n2 -->|Serves| n105
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n105
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n105
  n7 -->|Serves| n105
  n8 -->|Serves| n110
  n9 -->|Serves| n110
  n9 -->|Depends on| n32
  n9 -->|Depends on| n8
  n10 -->|Serves| n110
  n10 -->|Depends on| n9
  n11 -->|Serves| n110
  n11 -->|Depends on| n34
  n12 -->|Serves| n107
  n13 -->|Serves| n107
  n14 -->|Serves| n107
  n15 -->|Serves| n110
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n32
  n15 -->|Depends on| n8
  n16 -->|Serves| n107
  n17 -->|Serves| n106
  n17 -->|Part of| n21
  n17 -->|For| n6
  n17 -->|Depends on| n18
  n17 -->|Depends on| n229
  n17 -->|Depends on| n44
  n17 -->|Depends on| n20
  n17 -->|Depends on| n322
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n331
  n19 -->|Serves| n106
  n19 -->|Applied by| n21
  n19 -->|Applied by| n27
  n19 -->|Applied by| n23
  n19 -->|Applied by| n28
  n19 -->|Applied by| n80
  n20 -->|Written in| n352
  n21 -->|Depends on| n375
  n22 -->|Serves| n106
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n31
  n22 -->|Depends on| n357
  n22 -->|Depends on| n376
  n22 -->|Depends on| n199
  n22 -->|Depends on| n20
  n22 -->|Depends on| n322
  n22 -->|Depends on| n331
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n106
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n30
  n23 -->|Depends on| n186
  n23 -->|Depends on| n219
  n23 -->|Depends on| n20
  n23 -->|Depends on| n322
  n23 -->|Depends on| n8
  n23 -->|Depends on| n331
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n106
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n26
  n24 -->|Depends on| n29
  n24 -->|Depends on| n49
  n24 -->|Depends on| n376
  n24 -->|Depends on| n20
  n24 -->|Depends on| n322
  n24 -->|Depends on| n321
  n24 -->|Depends on| n331
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n106
  n25 -->|Applied by| n24
  n25 -->|Applied by| n26
  n27 -->|Serves| n106
  n27 -->|Part of| n21
  n27 -->|For| n6
  n27 -->|Depends on| n30
  n27 -->|Depends on| n186
  n27 -->|Depends on| n219
  n27 -->|Depends on| n214
  n27 -->|Depends on| n20
  n27 -->|Depends on| n322
  n27 -->|Depends on| n8
  n27 -->|Depends on| n331
  n27 -->|Depends on| n10
  n28 -->|Serves| n106
  n28 -->|Part of| n21
  n28 -->|For| n6
  n28 -->|Depends on| n29
  n28 -->|Depends on| n357
  n28 -->|Depends on| n376
  n28 -->|Depends on| n20
  n28 -->|Depends on| n322
  n28 -->|Depends on| n9
  n28 -->|Depends on| n331
  n28 -->|Depends on| n10
  n32 -->|Serves| n107
  n33 -->|Serves| n107
  n34 -->|Serves| n107
  n35 -->|Serves| n107
  n36 -->|Serves| n107
  n37 -->|Serves| n109
  n37 -->|Applied by| n49
  n37 -->|Applied by| n46
  n37 -->|Applied by| n45
  n37 -->|Applied by| n43
  n37 -->|Applied by| n44
  n37 -->|Applied by| n40
  n37 -->|Applied by| n41
  n37 -->|Applied by| n39
  n37 -->|Applied by| n42
  n37 -->|Applied by| n47
  n38 -->|Written in| n352
  n39 -->|Serves| n109
  n39 -->|Implements| n44
  n39 -->|Implements| n41
  n39 -->|Depends on| n8
  n40 -->|Implements| n44
  n40 -->|Depends on| n38
  n43 -->|Implements| n49
  n43 -->|Depends on| n46
  n43 -->|Depends on| n38
  n45 -->|Implements| n49
  n45 -->|Depends on| n38
  n47 -->|Implements| n42
  n47 -->|Depends on| n38
  n48 -->|Serves| n107
  n50 -->|Serves| n107
  n51 -->|Serves| n107
  n52 -->|Serves| n107
  n53 -->|Serves| n107
  n54 -->|Serves| n107
  n55 -->|Defined by| n54
  n55 -->|Queries written in| n58
  n55 -->|Read by| n42
  n56 -->|Defined by| n51
  n56 -->|Queries written in| n58
  n56 -->|Read by| n42
  n57 -->|Defined by| n52
  n57 -->|Queries written in| n58
  n57 -->|Read by| n42
  n59 -->|Defined by| n32
  n59 -->|Queries written in| n58
  n59 -->|Read by| n42
  n59 -->|Watches the globals| n62
  n60 -->|Serves| n107
  n61 -->|Serves| n107
  n63 -->|Serves| n107
  n64 -->|Defined by| n63
  n64 -->|Queries written in| n58
  n64 -->|Read by| n42
  n65 -->|Serves| n107
  n66 -->|Serves| n107
  n67 -->|Written with| n72
  n67 -->|Serves| n107
  n68 -->|Serves| n107
  n70 -->|Written with| n72
  n70 -->|Serves| n107
  n71 -->|Serves| n107
  n72 -->|Written in| n69
  n73 -->|Serves| n112
  n74 -->|Serves| n112
  n75 -->|Serves| n109
  n76 -->|Serves| n112
  n77 -->|Serves| n108
  n78 -->|Serves| n108
  n79 -->|Serves| n108
  n80 -->|Serves| n108
  n81 -->|Serves| n108
  n82 -->|Serves| n108
  n83 -->|Serves| n108
  n85 -->|Implements| n98
  n85 -->|Implements| n99
  n86 -->|Implements| n84
  n86 -->|Depends on| n70
  n87 -->|Implements| n93
  n88 -->|Implements| n96
  n88 -->|Depends on| n416
  n89 -->|Implements| n97
  n90 -->|Implements| n101
  n90 -->|Depends on| n66
  n90 -->|Depends on| n419
  n91 -->|Implements| n98
  n91 -->|Depends on| n414
  n92 -->|Serves| n109
  n92 -->|Applied by| n97
  n92 -->|Applied by| n89
  n92 -->|Applied by| n95
  n92 -->|Applied by| n93
  n92 -->|Applied by| n87
  n92 -->|Applied by| n101
  n92 -->|Applied by| n90
  n92 -->|Applied by| n104
  n92 -->|Applied by| n100
  n92 -->|Applied by| n98
  n92 -->|Applied by| n91
  n92 -->|Applied by| n85
  n92 -->|Applied by| n99
  n92 -->|Applied by| n84
  n92 -->|Applied by| n86
  n92 -->|Applied by| n94
  n92 -->|Applied by| n103
  n94 -->|Implements| n84
  n94 -->|Implements| n103
  n94 -->|Depends on| n8
  n95 -->|Implements| n97
  n102 -->|Serves| n109
  n102 -->|Applied by| n96
  n102 -->|Applied by| n88
  n104 -->|Implements| n101
  n104 -->|Implements| n100
  n113 -->|Serves| n107
  n113 -->|Serves| n108
  n113 -->|Serves| n109
  n113 -->|Serves| n110
  n114 -->|Serves| n107
  n114 -->|Serves| n108
  n114 -->|Serves| n109
  n114 -->|Serves| n110
  n114 -->|Serves| n111
  n115 -->|Serves| n107
  n115 -->|Serves| n108
  n115 -->|Serves| n109
  n115 -->|Serves| n110
  n115 -->|Serves| n111
  n116 -->|Serves| n107
  n116 -->|Serves| n108
  n116 -->|Serves| n109
  n116 -->|Serves| n110
  n116 -->|Serves| n111
  n117 -->|Serves| n107
  n117 -->|Serves| n108
  n117 -->|Serves| n109
  n117 -->|Serves| n110
  n117 -->|Serves| n111
  n118 -->|Serves| n107
  n118 -->|Serves| n108
  n118 -->|Serves| n109
  n118 -->|Serves| n110
  n118 -->|Serves| n111
  n119 -->|Serves| n107
  n119 -->|Serves| n108
  n119 -->|Serves| n109
  n119 -->|Serves| n110
  n119 -->|Serves| n111
  n120 -->|Serves| n107
  n120 -->|Serves| n108
  n120 -->|Serves| n109
  n120 -->|Serves| n110
  n120 -->|Serves| n111
  n121 -->|Serves| n107
  n121 -->|Serves| n108
  n121 -->|Serves| n109
  n121 -->|Serves| n110
  n121 -->|Serves| n111
  n121 -->|Serves| n112
  n122 -->|Serves| n107
  n122 -->|Serves| n108
  n122 -->|Serves| n109
  n122 -->|Serves| n110
  n122 -->|Serves| n111
  n122 -->|Serves| n112
  n123 -->|Serves| n107
  n123 -->|Serves| n108
  n123 -->|Serves| n109
  n123 -->|Serves| n110
  n123 -->|Serves| n111
  n123 -->|Serves| n112
  n124 -->|Serves| n107
  n124 -->|Serves| n108
  n124 -->|Serves| n109
  n124 -->|Serves| n110
  n124 -->|Serves| n111
  n124 -->|Serves| n112
  n125 -->|Serves| n107
  n125 -->|Serves| n108
  n125 -->|Serves| n109
  n125 -->|Serves| n110
  n125 -->|Serves| n111
  n125 -->|Serves| n112
  n126 -->|Serves| n107
  n126 -->|Serves| n108
  n126 -->|Serves| n109
  n126 -->|Serves| n110
  n127 -->|Serves| n107
  n127 -->|Serves| n108
  n127 -->|Serves| n109
  n127 -->|Serves| n110
  n127 -->|Serves| n111
  n127 -->|Serves| n112
  n128 -->|Serves| n107
  n128 -->|Serves| n108
  n128 -->|Serves| n109
  n128 -->|Serves| n110
  n128 -->|Serves| n111
  n128 -->|Serves| n112
  n129 -->|Serves| n106
  n129 -->|Serves| n107
  n129 -->|Serves| n108
  n129 -->|Serves| n109
  n129 -->|Serves| n110
  n129 -->|Serves| n111
  n129 -->|Serves| n112
  n130 -->|Serves| n106
  n130 -->|Serves| n107
  n130 -->|Serves| n108
  n130 -->|Serves| n109
  n130 -->|Serves| n110
  n130 -->|Serves| n111
  n130 -->|Serves| n112
  n131 -->|Serves| n106
  n131 -->|Serves| n107
  n131 -->|Serves| n108
  n131 -->|Serves| n109
  n131 -->|Serves| n110
  n131 -->|Serves| n111
  n131 -->|Serves| n112
  n132 -->|Serves| n106
  n132 -->|Serves| n107
  n132 -->|Serves| n108
  n132 -->|Serves| n109
  n132 -->|Serves| n110
  n132 -->|Serves| n111
  n132 -->|Serves| n112
  n133 -->|Serves| n106
  n133 -->|Serves| n107
  n133 -->|Serves| n108
  n133 -->|Serves| n109
  n133 -->|Serves| n110
  n133 -->|Serves| n111
  n133 -->|Serves| n112
  n134 -->|Serves| n106
  n134 -->|Serves| n107
  n134 -->|Serves| n108
  n134 -->|Serves| n109
  n134 -->|Serves| n110
  n134 -->|Serves| n111
  n134 -->|Serves| n112
  n135 -->|Serves| n106
  n135 -->|Serves| n107
  n135 -->|Serves| n108
  n135 -->|Serves| n109
  n135 -->|Serves| n110
  n135 -->|Serves| n111
  n135 -->|Serves| n112
  n136 -->|Serves| n106
  n136 -->|Serves| n107
  n136 -->|Serves| n108
  n136 -->|Serves| n109
  n136 -->|Serves| n110
  n136 -->|Serves| n111
  n136 -->|Serves| n112
  n137 -->|Serves| n106
  n137 -->|Serves| n107
  n137 -->|Serves| n108
  n137 -->|Serves| n109
  n137 -->|Serves| n110
  n137 -->|Serves| n111
  n137 -->|Serves| n112
  n138 -->|Serves| n106
  n138 -->|Serves| n107
  n138 -->|Serves| n108
  n138 -->|Serves| n109
  n138 -->|Serves| n110
  n138 -->|Serves| n111
  n138 -->|Serves| n112
  n139 -->|Serves| n106
  n139 -->|Serves| n107
  n139 -->|Serves| n108
  n139 -->|Serves| n109
  n139 -->|Serves| n110
  n139 -->|Serves| n111
  n139 -->|Serves| n112
  n140 -->|Serves| n106
  n140 -->|Serves| n107
  n140 -->|Serves| n108
  n140 -->|Serves| n109
  n140 -->|Serves| n110
  n140 -->|Serves| n111
  n140 -->|Serves| n112
  n141 -->|Serves| n107
  n141 -->|Serves| n108
  n141 -->|Serves| n109
  n141 -->|Serves| n110
  n142 -->|Serves| n106
  n142 -->|Serves| n107
  n142 -->|Serves| n108
  n142 -->|Serves| n109
  n142 -->|Serves| n110
  n142 -->|Serves| n111
  n142 -->|Serves| n112
  n143 -->|Serves| n106
  n143 -->|Serves| n107
  n143 -->|Serves| n108
  n143 -->|Serves| n109
  n143 -->|Serves| n110
  n143 -->|Serves| n111
  n143 -->|Serves| n112
  n144 -->|Serves| n106
  n144 -->|Serves| n107
  n144 -->|Serves| n108
  n144 -->|Serves| n109
  n144 -->|Serves| n110
  n144 -->|Serves| n111
  n144 -->|Serves| n112
  n145 -->|Serves| n106
  n145 -->|Serves| n107
  n145 -->|Serves| n108
  n145 -->|Serves| n109
  n145 -->|Serves| n110
  n145 -->|Serves| n111
  n145 -->|Serves| n112
  n146 -->|Serves| n106
  n146 -->|Serves| n107
  n146 -->|Serves| n108
  n146 -->|Serves| n109
  n146 -->|Serves| n110
  n146 -->|Serves| n111
  n146 -->|Serves| n112
  n147 -->|Serves| n105
  n147 -->|Serves| n106
  n147 -->|Serves| n107
  n147 -->|Serves| n108
  n147 -->|Serves| n109
  n147 -->|Serves| n110
  n147 -->|Serves| n111
  n147 -->|Serves| n112
  n148 -->|Serves| n105
  n148 -->|Serves| n106
  n148 -->|Serves| n107
  n148 -->|Serves| n108
  n148 -->|Serves| n109
  n148 -->|Serves| n110
  n148 -->|Serves| n111
  n148 -->|Serves| n112
  n149 -->|Serves| n105
  n149 -->|Serves| n106
  n149 -->|Serves| n107
  n149 -->|Serves| n108
  n149 -->|Serves| n109
  n149 -->|Serves| n110
  n149 -->|Serves| n111
  n149 -->|Serves| n112
  n150 -->|Serves| n105
  n150 -->|Serves| n106
  n150 -->|Serves| n107
  n150 -->|Serves| n108
  n150 -->|Serves| n109
  n150 -->|Serves| n110
  n150 -->|Serves| n111
  n150 -->|Serves| n112
  n151 -->|Serves| n105
  n151 -->|Serves| n106
  n151 -->|Serves| n107
  n151 -->|Serves| n108
  n151 -->|Serves| n109
  n151 -->|Serves| n110
  n151 -->|Serves| n111
  n151 -->|Serves| n112
  n152 -->|Serves| n105
  n152 -->|Serves| n106
  n152 -->|Serves| n107
  n152 -->|Serves| n108
  n152 -->|Serves| n109
  n152 -->|Serves| n110
  n152 -->|Serves| n111
  n152 -->|Serves| n112
  n153 -->|Serves| n105
  n153 -->|Serves| n106
  n153 -->|Serves| n107
  n153 -->|Serves| n108
  n153 -->|Serves| n109
  n153 -->|Serves| n110
  n153 -->|Serves| n111
  n153 -->|Serves| n112
  n154 -->|Serves| n107
  n154 -->|Serves| n108
  n154 -->|Serves| n109
  n154 -->|Serves| n110
  n155 -->|Serves| n105
  n155 -->|Serves| n106
  n155 -->|Serves| n107
  n155 -->|Serves| n108
  n155 -->|Serves| n109
  n155 -->|Serves| n110
  n155 -->|Serves| n111
  n155 -->|Serves| n112
  n156 -->|Serves| n105
  n156 -->|Serves| n106
  n156 -->|Serves| n107
  n156 -->|Serves| n108
  n156 -->|Serves| n109
  n156 -->|Serves| n110
  n156 -->|Serves| n111
  n156 -->|Serves| n112
  n157 -->|Serves| n105
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n157 -->|Serves| n108
  n157 -->|Serves| n109
  n157 -->|Serves| n110
  n157 -->|Serves| n111
  n157 -->|Serves| n112
  n158 -->|Serves| n105
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n158 -->|Serves| n108
  n158 -->|Serves| n109
  n158 -->|Serves| n110
  n158 -->|Serves| n111
  n158 -->|Serves| n112
  n159 -->|Serves| n105
  n159 -->|Serves| n106
  n159 -->|Serves| n107
  n159 -->|Serves| n108
  n159 -->|Serves| n109
  n159 -->|Serves| n110
  n159 -->|Serves| n111
  n159 -->|Serves| n112
  n160 -->|Serves| n105
  n160 -->|Serves| n106
  n160 -->|Serves| n107
  n160 -->|Serves| n108
  n160 -->|Serves| n109
  n160 -->|Serves| n110
  n160 -->|Serves| n111
  n160 -->|Serves| n112
  n161 -->|Serves| n105
  n161 -->|Serves| n106
  n161 -->|Serves| n107
  n161 -->|Serves| n108
  n161 -->|Serves| n109
  n161 -->|Serves| n110
  n161 -->|Serves| n111
  n161 -->|Serves| n112
  n162 -->|Serves| n105
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n162 -->|Serves| n108
  n162 -->|Serves| n109
  n162 -->|Serves| n110
  n162 -->|Serves| n111
  n162 -->|Serves| n112
  n163 -->|Serves| n105
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n163 -->|Serves| n108
  n163 -->|Serves| n109
  n163 -->|Serves| n110
  n163 -->|Serves| n111
  n163 -->|Serves| n112
  n164 -->|Serves| n105
  n164 -->|Serves| n106
  n164 -->|Serves| n107
  n164 -->|Serves| n108
  n164 -->|Serves| n109
  n164 -->|Serves| n110
  n164 -->|Serves| n111
  n164 -->|Serves| n112
  n165 -->|Serves| n105
  n165 -->|Serves| n106
  n165 -->|Serves| n107
  n165 -->|Serves| n108
  n165 -->|Serves| n109
  n165 -->|Serves| n110
  n165 -->|Serves| n111
  n165 -->|Serves| n112
  n166 -->|Serves| n105
  n166 -->|Serves| n106
  n166 -->|Serves| n107
  n166 -->|Serves| n108
  n166 -->|Serves| n109
  n166 -->|Serves| n110
  n166 -->|Serves| n111
  n166 -->|Serves| n112
  n167 -->|Serves| n107
  n167 -->|Serves| n108
  n167 -->|Serves| n109
  n167 -->|Serves| n110
  n168 -->|Serves| n105
  n168 -->|Serves| n106
  n168 -->|Serves| n107
  n168 -->|Serves| n108
  n168 -->|Serves| n109
  n168 -->|Serves| n110
  n168 -->|Serves| n111
  n168 -->|Serves| n112
  n169 -->|Serves| n105
  n169 -->|Serves| n106
  n169 -->|Serves| n107
  n169 -->|Serves| n108
  n169 -->|Serves| n109
  n169 -->|Serves| n110
  n169 -->|Serves| n111
  n169 -->|Serves| n112
  n170 -->|Serves| n105
  n170 -->|Serves| n106
  n170 -->|Serves| n107
  n170 -->|Serves| n108
  n170 -->|Serves| n109
  n170 -->|Serves| n110
  n170 -->|Serves| n111
  n170 -->|Serves| n112
  n171 -->|Serves| n105
  n171 -->|Serves| n106
  n171 -->|Serves| n107
  n171 -->|Serves| n108
  n171 -->|Serves| n109
  n171 -->|Serves| n110
  n171 -->|Serves| n111
  n171 -->|Serves| n112
  n172 -->|Serves| n105
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n172 -->|Serves| n108
  n172 -->|Serves| n109
  n172 -->|Serves| n110
  n172 -->|Serves| n111
  n172 -->|Serves| n112
  n173 -->|Serves| n105
  n173 -->|Serves| n106
  n173 -->|Serves| n107
  n173 -->|Serves| n108
  n173 -->|Serves| n109
  n173 -->|Serves| n110
  n173 -->|Serves| n111
  n173 -->|Serves| n112
  n174 -->|Serves| n105
  n174 -->|Serves| n106
  n174 -->|Serves| n107
  n174 -->|Serves| n108
  n174 -->|Serves| n109
  n174 -->|Serves| n110
  n174 -->|Serves| n111
  n174 -->|Serves| n112
  n175 -->|Serves| n105
  n175 -->|Serves| n106
  n175 -->|Serves| n107
  n175 -->|Serves| n108
  n175 -->|Serves| n109
  n175 -->|Serves| n110
  n175 -->|Serves| n111
  n175 -->|Serves| n112
  n176 -->|Serves| n105
  n176 -->|Serves| n106
  n176 -->|Serves| n107
  n176 -->|Serves| n108
  n176 -->|Serves| n109
  n176 -->|Serves| n110
  n176 -->|Serves| n111
  n176 -->|Serves| n112
  n177 -->|Serves| n105
  n177 -->|Serves| n106
  n177 -->|Serves| n107
  n177 -->|Serves| n108
  n177 -->|Serves| n109
  n177 -->|Serves| n110
  n177 -->|Serves| n111
  n177 -->|Serves| n112
  n178 -->|Serves| n107
  n178 -->|Serves| n108
  n178 -->|Serves| n109
  n178 -->|Serves| n110
  n179 -->|Serves| n105
  n179 -->|Serves| n106
  n179 -->|Serves| n107
  n179 -->|Serves| n108
  n179 -->|Serves| n109
  n179 -->|Serves| n110
  n179 -->|Serves| n111
  n179 -->|Serves| n112
  n180 -->|Serves| n107
  n180 -->|Serves| n108
  n180 -->|Serves| n109
  n180 -->|Serves| n110
  n181 -->|Serves| n107
  n181 -->|Serves| n108
  n181 -->|Serves| n109
  n181 -->|Serves| n110
  n181 -->|Serves| n111
  n182 -->|Serves| n107
  n182 -->|Serves| n108
  n182 -->|Serves| n109
  n182 -->|Serves| n110
  n182 -->|Serves| n111
  n184 -->|Implements| n183
  n184 -->|Depends on| n194
  n184 -->|Depends on| n201
  n184 -->|Depends on| n213
  n184 -->|Depends on| n324
  n184 -->|Depends on| n326
  n184 -->|Depends on| n322
  n185 -->|Implements| n183
  n185 -->|Depends on| n194
  n185 -->|Depends on| n201
  n185 -->|Depends on| n200
  n185 -->|Depends on| n324
  n185 -->|Depends on| n326
  n185 -->|Depends on| n322
  n185 -->|Depends on| n10
  n187 -->|Serves| n109
  n187 -->|Implements| n186
  n187 -->|Implements| n188
  n189 -->|Serves| n109
  n189 -->|Depends on| n190
  n190 -->|Serves| n109
  n192 -->|Implements| n186
  n192 -->|Depends on| n193
  n192 -->|Depends on| n324
  n192 -->|Depends on| n326
  n192 -->|Depends on| n322
  n192 -->|Depends on| n10
  n192 -->|Depends on| n346
  n193 -->|Serves| n107
  n194 -->|Serves| n107
  n195 -->|Implements| n219
  n195 -->|Depends on| n201
  n195 -->|Depends on| n200
  n195 -->|Depends on| n324
  n195 -->|Depends on| n326
  n195 -->|Depends on| n322
  n195 -->|Depends on| n10
  n195 -->|Depends on| n11
  n195 -->|Depends on| n183
  n196 -->|Implements| n223
  n196 -->|Depends on| n201
  n196 -->|Depends on| n224
  n196 -->|Depends on| n222
  n196 -->|Depends on| n70
  n196 -->|Depends on| n324
  n196 -->|Depends on| n326
  n196 -->|Depends on| n322
  n196 -->|Depends on| n213
  n196 -->|Depends on| n8
  n196 -->|Depends on| n10
  n196 -->|Depends on| n11
  n197 -->|Implements| n229
  n197 -->|Depends on| n203
  n197 -->|Depends on| n202
  n197 -->|Depends on| n191
  n197 -->|Depends on| n16
  n197 -->|Depends on| n324
  n197 -->|Depends on| n326
  n197 -->|Depends on| n322
  n197 -->|Depends on| n325
  n197 -->|Depends on| n10
  n198 -->|Serves| n107
  n199 -->|Serves| n107
  n200 -->|Serves| n107
  n201 -->|Serves| n107
  n202 -->|Serves| n107
  n203 -->|Serves| n107
  n204 -->|Serves| n109
  n204 -->|Implements| n356
  n204 -->|Depends on| n216
  n204 -->|Depends on| n198
  n205 -->|Serves| n109
  n205 -->|Applied by| n356
  n205 -->|Applied by| n216
  n205 -->|Applied by| n204
  n206 -->|Serves| n109
  n207 -->|Serves| n109
  n208 -->|Serves| n109
  n208 -->|Implements| n218
  n208 -->|Implements| n209
  n208 -->|Depends on| n217
  n210 -->|Serves| n109
  n210 -->|Implements| n214
  n211 -->|Serves| n109
  n211 -->|Implements| n214
  n211 -->|Depends on| n8
  n212 -->|Serves| n109
  n212 -->|Implements| n214
  n213 -->|Serves| n107
  n215 -->|Serves| n109
  n215 -->|Applied by| n214
  n215 -->|Applied by| n210
  n215 -->|Applied by| n212
  n215 -->|Applied by| n211
  n220 -->|Serves| n109
  n220 -->|Implements| n219
  n220 -->|Implements| n221
  n220 -->|Depends on| n201
  n220 -->|Depends on| n200
  n220 -->|Depends on| n10
  n224 -->|Serves| n109
  n224 -->|Depends on| n227
  n225 -->|Serves| n109
  n225 -->|Implements| n223
  n225 -->|Implements| n226
  n227 -->|Serves| n109
  n228 -->|Serves| n109
  n228 -->|Applied by| n213
  n228 -->|Applied by| n227
  n228 -->|Applied by| n224
  n228 -->|Applied by| n190
  n228 -->|Applied by| n189
  n228 -->|Applied by| n206
  n228 -->|Applied by| n223
  n228 -->|Applied by| n196
  n228 -->|Applied by| n226
  n228 -->|Applied by| n225
  n230 -->|Serves| n109
  n230 -->|Applied by| n191
  n230 -->|Applied by| n229
  n230 -->|Applied by| n197
  n230 -->|Applied by| n232
  n230 -->|Applied by| n231
  n231 -->|Serves| n109
  n231 -->|Implements| n229
  n231 -->|Implements| n232
  n233 -->|Serves| n109
  n233 -->|Implements| n247
  n233 -->|Depends on| n243
  n235 -->|Serves| n109
  n235 -->|Implements| n237
  n235 -->|Implements| n236
  n238 -->|Implements| n247
  n239 -->|Implements| n248
  n240 -->|Implements| n234
  n241 -->|Serves| n109
  n241 -->|Applied by| n247
  n241 -->|Applied by| n248
  n241 -->|Applied by| n234
  n241 -->|Applied by| n237
  n241 -->|Applied by| n238
  n241 -->|Applied by| n239
  n241 -->|Applied by| n240
  n241 -->|Applied by| n246
  n241 -->|Applied by| n233
  n241 -->|Applied by| n244
  n241 -->|Applied by| n235
  n242 -->|Written in| n352
  n244 -->|Serves| n109
  n244 -->|Implements| n234
  n244 -->|Implements| n245
  n244 -->|Depends on| n326
  n244 -->|Depends on| n411
  n244 -->|Depends on| n10
  n244 -->|Depends on| n242
  n246 -->|Implements| n237
  n249 -->|Chooses| n210
  n249 -->|In| n271
  n249 -->|Follows| n83
  n249 -->|Serves| n109
  n250 -->|Verifies| n2
  n250 -->|In| n295
  n250 -->|Depends on| n5
  n250 -->|Depends on| n286
  n250 -->|Depends on| n284
  n251 -->|Chooses| n43
  n251 -->|In| n295
  n251 -->|Follows| n78
  n251 -->|Serves| n109
  n252 -->|Verifies| n95
  n252 -->|Verifies| n104
  n252 -->|Verifies| n85
  n252 -->|Verifies| n94
  n252 -->|In| n295
  n252 -->|Depends on| n97
  n252 -->|Depends on| n101
  n252 -->|Depends on| n100
  n252 -->|Depends on| n98
  n252 -->|Depends on| n99
  n252 -->|Depends on| n84
  n252 -->|Depends on| n103
  n252 -->|Depends on| n286
  n252 -->|Depends on| n8
  n252 -->|Depends on| n284
  n253 -->|Verifies| n15
  n253 -->|In| n295
  n253 -->|Depends on| n15
  n253 -->|Depends on| n286
  n253 -->|Depends on| n8
  n253 -->|Depends on| n284
  n254 -->|Serves| n109
  n254 -->|Applied by| n249
  n254 -->|Applied by| n300
  n255 -->|Verifies| n225
  n255 -->|Verifies| n189
  n255 -->|In| n295
  n255 -->|Depends on| n223
  n255 -->|Depends on| n226
  n255 -->|Depends on| n189
  n255 -->|Depends on| n286
  n255 -->|Depends on| n284
  n255 -->|Depends on| n8
  n256 -->|Chooses| n349
  n256 -->|In| n295
  n256 -->|Follows| n81
  n256 -->|Serves| n109
  n257 -->|Chooses| n204
  n257 -->|In| n295
  n257 -->|Follows| n81
  n257 -->|Serves| n109
  n258 -->|Verifies| n204
  n258 -->|Verifies| n289
  n258 -->|In| n295
  n258 -->|Depends on| n356
  n258 -->|Depends on| n286
  n258 -->|Depends on| n284
  n259 -->|Serves| n109
  n259 -->|Applied by| n260
  n259 -->|Applied by| n298
  n259 -->|Applied by| n292
  n259 -->|Applied by| n279
  n259 -->|Applied by| n256
  n259 -->|Applied by| n257
  n259 -->|Applied by| n251
  n260 -->|Chooses| n95
  n260 -->|Chooses| n104
  n260 -->|Chooses| n85
  n260 -->|Chooses| n94
  n260 -->|Chooses| n358
  n260 -->|Chooses| n350
  n260 -->|Chooses| n225
  n260 -->|Chooses| n187
  n260 -->|Chooses| n220
  n260 -->|Chooses| n377
  n260 -->|Chooses| n233
  n260 -->|Chooses| n244
  n260 -->|Chooses| n235
  n260 -->|Chooses| n231
  n260 -->|Chooses| n39
  n260 -->|Chooses| n2
  n260 -->|Chooses| n211
  n260 -->|In| n295
  n260 -->|Follows| n83
  n260 -->|Serves| n109
  n261 -->|Verifies| n47
  n261 -->|In| n295
  n261 -->|Depends on| n42
  n261 -->|Depends on| n57
  n261 -->|Depends on| n56
  n261 -->|Depends on| n59
  n261 -->|Depends on| n8
  n261 -->|Depends on| n286
  n261 -->|Depends on| n284
  n262 -->|Verifies| n354
  n262 -->|Verifies| n353
  n262 -->|Verifies| n349
  n262 -->|In| n295
  n262 -->|Depends on| n354
  n262 -->|Depends on| n353
  n262 -->|Depends on| n285
  n262 -->|Depends on| n345
  n262 -->|Depends on| n363
  n262 -->|Depends on| n380
  n262 -->|Depends on| n322
  n262 -->|Depends on| n362
  n262 -->|Depends on| n284
  n262 -->|Depends on| n8
  n263 -->|Verifies| n207
  n263 -->|Verifies| n208
  n263 -->|In| n295
  n263 -->|Depends on| n218
  n263 -->|Depends on| n209
  n263 -->|Depends on| n207
  n263 -->|Depends on| n266
  n263 -->|Depends on| n284
  n263 -->|Depends on| n8
  n264 -->|Chooses| n208
  n264 -->|In| n295
  n264 -->|Follows| n81
  n264 -->|Serves| n109
  n265 -->|Serves| n109
  n265 -->|Applied by| n264
  n267 -->|Verifies| n210
  n267 -->|In| n271
  n267 -->|Depends on| n214
  n267 -->|Depends on| n273
  n267 -->|Depends on| n272
  n268 -->|Verifies| n23
  n268 -->|Verifies| n27
  n268 -->|Verifies| n187
  n268 -->|Verifies| n220
  n268 -->|Verifies| n291
  n268 -->|In| n295
  n268 -->|Depends on| n27
  n268 -->|Depends on| n23
  n268 -->|Depends on| n188
  n268 -->|Depends on| n221
  n268 -->|Depends on| n219
  n268 -->|Depends on| n286
  n268 -->|Depends on| n20
  n268 -->|Depends on| n284
  n268 -->|Depends on| n8
  n268 -->|Depends on| n322
  n269 -->|Verifies| n211
  n269 -->|In| n295
  n269 -->|Depends on| n214
  n269 -->|Depends on| n273
  n269 -->|Depends on| n272
  n270 -->|Verifies| n212
  n270 -->|In| n299
  n270 -->|Depends on| n214
  n270 -->|Depends on| n273
  n270 -->|Depends on| n272
  n272 -->|Written in| n287
  n274 -->|Verifies| n354
  n274 -->|Verifies| n353
  n274 -->|In| n301
  n274 -->|Depends on| n354
  n274 -->|Depends on| n285
  n274 -->|Depends on| n322
  n274 -->|Depends on| n362
  n274 -->|Depends on| n284
  n275 -->|Verifies| n24
  n275 -->|Verifies| n288
  n275 -->|Verifies| n296
  n275 -->|Verifies| n43
  n275 -->|Verifies| n377
  n275 -->|In| n295
  n275 -->|Depends on| n24
  n275 -->|Depends on| n378
  n275 -->|Depends on| n276
  n275 -->|Depends on| n286
  n275 -->|Depends on| n20
  n275 -->|Depends on| n284
  n275 -->|Depends on| n322
  n275 -->|Depends on| n321
  n275 -->|Depends on| n331
  n275 -->|Depends on| n10
  n275 -->|Depends on| n8
  n277 -->|Verifies| n28
  n277 -->|Verifies| n377
  n277 -->|Verifies| n290
  n277 -->|In| n295
  n277 -->|Depends on| n28
  n277 -->|Depends on| n357
  n277 -->|Depends on| n378
  n277 -->|Depends on| n286
  n277 -->|Depends on| n20
  n277 -->|Depends on| n284
  n277 -->|Depends on| n8
  n277 -->|Depends on| n9
  n277 -->|Depends on| n322
  n278 -->|Verifies| n27
  n278 -->|Verifies| n187
  n278 -->|Verifies| n220
  n278 -->|Verifies| n291
  n278 -->|In| n295
  n278 -->|Depends on| n27
  n278 -->|Depends on| n188
  n278 -->|Depends on| n221
  n278 -->|Depends on| n286
  n278 -->|Depends on| n20
  n278 -->|Depends on| n284
  n278 -->|Depends on| n8
  n278 -->|Depends on| n322
  n279 -->|Chooses| n47
  n279 -->|In| n295
  n279 -->|Follows| n78
  n279 -->|Serves| n109
  n280 -->|Verifies| n225
  n280 -->|Verifies| n224
  n280 -->|In| n295
  n280 -->|Depends on| n223
  n280 -->|Depends on| n226
  n280 -->|Depends on| n224
  n280 -->|Depends on| n286
  n280 -->|Depends on| n284
  n280 -->|Depends on| n8
  n281 -->|Verifies| n233
  n281 -->|Verifies| n244
  n281 -->|Verifies| n235
  n281 -->|Verifies| n239
  n281 -->|In| n295
  n281 -->|Depends on| n247
  n281 -->|Depends on| n243
  n281 -->|Depends on| n234
  n281 -->|Depends on| n245
  n281 -->|Depends on| n248
  n281 -->|Depends on| n237
  n281 -->|Depends on| n236
  n281 -->|Depends on| n326
  n281 -->|Depends on| n10
  n281 -->|Depends on| n286
  n281 -->|Depends on| n284
  n282 -->|Verifies| n17
  n282 -->|Verifies| n231
  n282 -->|Verifies| n39
  n282 -->|Verifies| n283
  n282 -->|In| n295
  n282 -->|Depends on| n17
  n282 -->|Depends on| n232
  n282 -->|Depends on| n41
  n282 -->|Depends on| n286
  n282 -->|Depends on| n20
  n282 -->|Depends on| n284
  n282 -->|Depends on| n8
  n282 -->|Depends on| n10
  n282 -->|Depends on| n322
  n282 -->|Depends on| n331
  n283 -->|Serves| n109
  n283 -->|Implements| n18
  n283 -->|Depends on| n286
  n284 -->|Written in| n287
  n288 -->|Serves| n109
  n288 -->|Implements| n26
  n288 -->|Depends on| n276
  n289 -->|Serves| n109
  n289 -->|Implements| n216
  n289 -->|Depends on| n286
  n290 -->|Serves| n109
  n290 -->|Implements| n29
  n290 -->|Depends on| n286
  n291 -->|Serves| n109
  n291 -->|Implements| n30
  n291 -->|Depends on| n286
  n292 -->|Chooses| n291
  n292 -->|Chooses| n290
  n292 -->|Chooses| n283
  n292 -->|Chooses| n293
  n292 -->|Chooses| n289
  n292 -->|Chooses| n288
  n292 -->|Chooses| n296
  n292 -->|In| n295
  n292 -->|Follows| n83
  n292 -->|Serves| n109
  n293 -->|Serves| n109
  n293 -->|Implements| n31
  n293 -->|Depends on| n286
  n294 -->|Verifies| n22
  n294 -->|Verifies| n377
  n294 -->|Verifies| n358
  n294 -->|Verifies| n293
  n294 -->|In| n295
  n294 -->|Depends on| n22
  n294 -->|Depends on| n357
  n294 -->|Depends on| n359
  n294 -->|Depends on| n378
  n294 -->|Depends on| n286
  n294 -->|Depends on| n20
  n294 -->|Depends on| n284
  n294 -->|Depends on| n322
  n296 -->|Serves| n109
  n296 -->|Implements| n46
  n296 -->|Depends on| n276
  n297 -->|Verifies| n358
  n297 -->|Verifies| n350
  n297 -->|In| n295
  n297 -->|Depends on| n357
  n297 -->|Depends on| n359
  n297 -->|Depends on| n360
  n297 -->|Depends on| n351
  n297 -->|Depends on| n286
  n297 -->|Depends on| n284
  n297 -->|Depends on| n10
  n297 -->|Depends on| n8
  n298 -->|Chooses| n239
  n298 -->|In| n295
  n298 -->|Follows| n78
  n298 -->|Serves| n109
  n300 -->|Chooses| n212
  n300 -->|In| n299
  n300 -->|Follows| n83
  n300 -->|Serves| n109
  n302 -->|Serves| n112
  n303 -->|Serves| n112
  n304 -->|Serves| n112
  n305 -->|Serves| n112
  n306 -->|Serves| n112
  n306 -->|Applied by| n311
  n307 -->|Ships| n319
  n307 -->|Follows the policy| n320
  n309 -->|Runs elsewhere| n310
  n309 -->|Its writer's settings| n308
  n310 -->|Ships| n319
  n310 -->|Programs assembled for| n338
  n311 -->|Chooses| n211
  n311 -->|In| n338
  n311 -->|Follows| n83
  n312 -->|Serves| n112
  n314 -->|Runs elsewhere| n307
  n314 -->|Its writer's settings| n313
  n315 -->|Serves| n112
  n316 -->|Serves| n112
  n317 -->|Ships| n314
  n317 -->|Ships| n309
  n318 -->|Serves| n112
  n320 -->|Its obligations| n305
  n320 -->|Its obligations| n315
  n320 -->|Its obligations| n304
  n320 -->|Its obligations| n316
  n320 -->|Its obligations| n312
  n320 -->|Its obligations| n302
  n320 -->|Its obligations| n303
  n320 -->|Its obligations| n318
  n321 -->|Serves| n107
  n322 -->|Serves| n107
  n323 -->|Serves| n107
  n324 -->|Serves| n107
  n325 -->|Serves| n107
  n326 -->|Serves| n107
  n327 -->|Serves| n107
  n328 -->|Serves| n107
  n329 -->|Serves| n107
  n330 -->|Serves| n107
  n331 -->|Serves| n107
  n333 -->|Serves| n109
  n334 -->|Chooses| n349
  n334 -->|Chooses| n355
  n334 -->|Chooses| n45
  n334 -->|Chooses| n364
  n334 -->|Chooses| n238
  n334 -->|Chooses| n239
  n334 -->|Chooses| n240
  n334 -->|Chooses| n246
  n334 -->|Chooses| n47
  n334 -->|In| n338
  n335 -->|Serves| n109
  n336 -->|Serves| n109
  n336 -->|Applied by| n337
  n337 -->|In| n295
  n337 -->|Follows| n83
  n337 -->|Serves| n109
  n339 -->|Serves| n109
  n340 -->|Chooses| n88
  n340 -->|In| n332
  n341 -->|Chooses| n197
  n341 -->|In| n338
  n342 -->|Serves| n109
  n342 -->|Applied by| n334
  n342 -->|Applied by| n340
  n342 -->|Applied by| n341
  n343 -->|Serves| n107
  n344 -->|Serves| n107
  n346 -->|Serves| n107
  n347 -->|Serves| n107
  n349 -->|Serves| n109
  n349 -->|Implements| n348
  n349 -->|Depends on| n413
  n349 -->|Depends on| n345
  n349 -->|Depends on| n8
  n350 -->|Implements| n360
  n350 -->|Implements| n351
  n350 -->|Depends on| n8
  n353 -->|Serves| n109
  n353 -->|Depends on| n363
  n353 -->|Depends on| n380
  n353 -->|Depends on| n9
  n353 -->|Depends on| n8
  n354 -->|Serves| n109
  n354 -->|Depends on| n353
  n354 -->|Depends on| n348
  n354 -->|Depends on| n363
  n354 -->|Depends on| n380
  n354 -->|Depends on| n322
  n354 -->|Depends on| n11
  n354 -->|Depends on| n9
  n354 -->|Depends on| n362
  n355 -->|Implements| n375
  n355 -->|Depends on| n322
  n355 -->|Depends on| n354
  n358 -->|Implements| n357
  n358 -->|Implements| n359
  n358 -->|Depends on| n15
  n358 -->|Depends on| n10
  n362 -->|Written in| n352
  n363 -->|Serves| n107
  n364 -->|Implements| n357
  n364 -->|Depends on| n16
  n364 -->|Depends on| n325
  n366 -->|Implements| n375
  n366 -->|Depends on| n323
  n366 -->|Depends on| n322
  n366 -->|Depends on| n11
  n366 -->|Depends on| n354
  n367 -->|Implements| n376
  n367 -->|Depends on| n324
  n367 -->|Depends on| n326
  n367 -->|Depends on| n322
  n367 -->|Depends on| n331
  n369 -->|Serves| n109
  n371 -->|Serves| n107
  n372 -->|Implements| n360
  n372 -->|Uses| n374
  n372 -->|Depends on| n361
  n372 -->|Depends on| n371
  n372 -->|Depends on| n8
  n372 -->|Depends on| n70
  n373 -->|Implements| n365
  n373 -->|Uses| n374
  n373 -->|Depends on| n382
  n377 -->|Serves| n109
  n377 -->|Implements| n376
  n377 -->|Implements| n378
  n377 -->|Depends on| n322
  n377 -->|Depends on| n357
  n381 -->|Serves| n109
  n381 -->|Applied by| n375
  n381 -->|Applied by| n366
  n381 -->|Applied by| n355
  n381 -->|Applied by| n365
  n381 -->|Applied by| n373
  n381 -->|Applied by| n379
  n381 -->|Applied by| n357
  n381 -->|Applied by| n359
  n381 -->|Applied by| n364
  n381 -->|Applied by| n358
  n381 -->|Applied by| n360
  n381 -->|Applied by| n372
  n381 -->|Applied by| n351
  n381 -->|Applied by| n350
  n381 -->|Applied by| n370
  n382 -->|Written in| n352
  n383 -->|Defined by| n408
  n383 -->|Read in| n59
  n383 -->|Depends on| n408
  n384 -->|Defined by| n408
  n384 -->|Read in| n59
  n384 -->|Depends on| n408
  n385 -->|Defined by| n408
  n385 -->|Read in| n59
  n385 -->|Depends on| n408
  n386 -->|Defined by| n408
  n386 -->|Read in| n59
  n386 -->|Depends on| n408
  n387 -->|Defined by| n408
  n387 -->|Read in| n59
  n387 -->|Depends on| n408
  n388 -->|Defined by| n408
  n388 -->|Read in| n59
  n388 -->|Depends on| n408
  n389 -->|Defined by| n408
  n389 -->|Read in| n59
  n389 -->|Depends on| n408
  n390 -->|Defined by| n408
  n390 -->|Read in| n59
  n390 -->|Depends on| n408
  n390 -->|Depends on| n407
  n391 -->|Defined by| n408
  n391 -->|Read in| n59
  n391 -->|Depends on| n408
  n392 -->|Defined by| n408
  n392 -->|Read in| n59
  n392 -->|Depends on| n408
  n393 -->|Defined by| n408
  n393 -->|Read in| n59
  n393 -->|Depends on| n408
  n394 -->|Defined by| n408
  n394 -->|Read in| n59
  n394 -->|Depends on| n408
  n395 -->|Defined by| n408
  n395 -->|Read in| n59
  n395 -->|Depends on| n408
  n396 -->|Defined by| n408
  n396 -->|Read in| n59
  n396 -->|Depends on| n408
  n397 -->|Defined by| n408
  n397 -->|Read in| n59
  n397 -->|Depends on| n408
  n398 -->|Defined by| n408
  n398 -->|Read in| n59
  n398 -->|Depends on| n408
  n398 -->|Depends on| n407
  n399 -->|Defined by| n408
  n399 -->|Read in| n59
  n399 -->|Depends on| n408
  n400 -->|Defined by| n408
  n400 -->|Read in| n59
  n400 -->|Depends on| n408
  n400 -->|Depends on| n8
  n401 -->|Defined by| n408
  n401 -->|Read in| n59
  n401 -->|Depends on| n408
  n402 -->|Defined by| n408
  n402 -->|Read in| n59
  n402 -->|Depends on| n408
  n403 -->|Defined by| n408
  n403 -->|Read in| n59
  n403 -->|Depends on| n408
  n404 -->|Defined by| n408
  n404 -->|Read in| n59
  n404 -->|Depends on| n408
  n405 -->|Defined by| n408
  n405 -->|Read in| n59
  n405 -->|Depends on| n408
  n405 -->|Depends on| n407
  n406 -->|Defined by| n408
  n406 -->|Read in| n59
  n406 -->|Depends on| n408
  n407 -->|Defined by| n408
  n407 -->|Read in| n59
  n407 -->|Depends on| n408
  n409 -->|Defined by| n408
  n409 -->|Read in| n59
  n409 -->|Depends on| n408
  n410 -->|Serves| n107
  n411 -->|Serves| n107
  n412 -->|Serves| n107
  n413 -->|Serves| n107
  n414 -->|Serves| n107
  n415 -->|Serves| n107
  n416 -->|Serves| n107
  n417 -->|Serves| n107
  n418 -->|Serves| n107
  n419 -->|Serves| n107
  n48 -.->|Refines| n10
  n408 -.->|Refines| n346
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
