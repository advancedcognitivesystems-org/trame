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
    n17["What awaits the owner's act, asked one by one<br/><small>Architecture decision</small>"]:::held
    n18["Bring a run back<br/><small>Entry point</small>"]:::held
    n19["How runs are brought back<br/><small>Port</small>"]:::neutral
    n20["A library offers commands, a project chooses them<br/><small>Architecture decision</small>"]:::held
    n21["What the library's commands say<br/><small>Message catalog</small>"]:::neutral
    n22["The library's commands<br/><small>Component</small>"]:::neutral
    n23["Make the repository's site<br/><small>Entry point</small>"]:::held
    n24["Merge a pull request<br/><small>Entry point</small>"]:::held
    n25["Onboard<br/><small>Entry point</small>"]:::held
    n26["The onboarding is the graph's<br/><small>Architecture decision</small>"]:::held
    n27["How a project onboards<br/><small>Port</small>"]:::neutral
    n28["Open a pull request<br/><small>Entry point</small>"]:::held
    n29["Propagate<br/><small>Entry point</small>"]:::held
    n30["How a version is carried<br/><small>Port</small>"]:::neutral
    n31["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n32["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n33["ECMAScript<br/><small>Standard</small>"]:::neutral
    n34["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n35["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n36["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n37["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n38["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n39["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n40["Evidence kept in memory<br/><small>Function</small>"]:::held
    n41["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n42["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n43["Reading a language<br/><small>Port</small>"]:::neutral
    n44["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n45["The project's evidence<br/><small>Port</small>"]:::neutral
    n46["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n47["The project of a scenario<br/><small>Port</small>"]:::neutral
    n48["Read by the engine<br/><small>Implementation</small>"]:::held
    n49["Trame references<br/><small>Standard</small>"]:::neutral
    n50["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n51["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n52["CSS<br/><small>Standard</small>"]:::neutral
    n53["HTML<br/><small>Standard</small>"]:::neutral
    n54["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n55["Bash scripts<br/><small>Standard</small>"]:::neutral
    n56["Bash<br/><small>Language</small>"]:::held
    n57["CSS style sheets<br/><small>Language</small>"]:::held
    n58["HTML markup<br/><small>Language</small>"]:::held
    n59["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n60["TypeScript<br/><small>Language</small>"]:::held
    n61["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n62["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n63["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n64["YAML<br/><small>Standard</small>"]:::neutral
    n65["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n66["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n67["Language tags<br/><small>Standard</small>"]:::neutral
    n68["Ratio<br/><small>Quantity</small>"]:::neutral
    n69["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n70["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n71["Time<br/><small>Quantity</small>"]:::neutral
    n72["Units of measure<br/><small>Standard</small>"]:::neutral
    n73["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n74["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n75["The judgment<br/><small>Package</small>"]:::neutral
    n76["Trame<br/><small>Package</small>"]:::neutral
    n77["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n78["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n79["Adapter<br/><small>Design pattern</small>"]:::held
    n80["Bridge<br/><small>Design pattern</small>"]:::held
    n81["Command<br/><small>Design pattern</small>"]:::held
    n82["Plugin<br/><small>Design pattern</small>"]:::held
    n83["Repository<br/><small>Design pattern</small>"]:::neutral
    n84["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n85["Animation frames<br/><small>Port</small>"]:::neutral
    n86["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n87["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n88["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n89["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n90["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n91["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n92["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n93["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n94["Languages of the device<br/><small>Port</small>"]:::neutral
    n95["Frames turned by hand<br/><small>Function</small>"]:::held
    n96["Preferences kept in memory<br/><small>Function</small>"]:::held
    n97["Loading of a page<br/><small>Port</small>"]:::neutral
    n98["Preferences<br/><small>Port</small>"]:::neutral
    n99["Screen kept awake<br/><small>Port</small>"]:::neutral
    n100["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n101["What was said<br/><small>Port</small>"]:::neutral
    n102["Speech<br/><small>Port</small>"]:::neutral
    n103["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n104["Time turned by hand<br/><small>Port</small>"]:::neutral
    n105["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n106["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n107["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n108["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n109["Known designs, named<br/><small>Goal</small>"]:::neutral
    n110["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n111["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n112["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n113["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n114["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n115["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n116["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n118["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n126["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n132["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n133["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n134["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n136["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n142["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n151["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n155["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n159["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n165["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.58.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.59.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n180["Version 0.60.0<br/><small>Release</small>"]:::neutral
    n181["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n182["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n183["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n184["The automatic merge<br/><small>Port</small>"]:::neutral
    n185["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n186["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n187["The branches<br/><small>Port</small>"]:::neutral
    n188["Branches kept in memory<br/><small>Function</small>"]:::held
    n189["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n190["An environment compared with its settings<br/><small>Function</small>"]:::held
    n191["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n192["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n193["Git's branches<br/><small>Implementation</small>"]:::neutral
    n194["Git's command line<br/><small>Standard</small>"]:::neutral
    n195["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n196["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n197["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n198["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n199["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n200["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n201["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n202["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n203["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n204["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n205["A project's history on GitHub<br/><small>Function</small>"]:::held
    n206["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n207["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n208["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n209["Members kept in memory<br/><small>Function</small>"]:::held
    n210["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n211["Merged by a person<br/><small>Function</small>"]:::held
    n212["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n213["Merged when it holds<br/><small>Function</small>"]:::held
    n214["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n215["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n216["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n217["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n218["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n219["The members of a platform<br/><small>Port</small>"]:::neutral
    n220["Pull requests<br/><small>Port</small>"]:::neutral
    n221["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n222["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n223["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n224["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n225["A repository compared with its settings<br/><small>Function</small>"]:::held
    n226["A repository kept in memory<br/><small>Function</small>"]:::held
    n227["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n228["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n229["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n230["The runs of a repository<br/><small>Port</small>"]:::neutral
    n231["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n232["Runs kept in memory<br/><small>Function</small>"]:::held
    n233["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n234["A clock stopped<br/><small>Function</small>"]:::held
    n235["Serving HTTP<br/><small>Port</small>"]:::neutral
    n236["Lines kept<br/><small>Function</small>"]:::held
    n237["The lines printed<br/><small>Port</small>"]:::neutral
    n238["Printing as it goes<br/><small>Port</small>"]:::neutral
    n239["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n240["The machine's timers<br/><small>Implementation</small>"]:::held
    n241["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n242["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n243["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n244["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n245["A server in memory<br/><small>Function</small>"]:::held
    n246["The server asked<br/><small>Port</small>"]:::neutral
    n247["The standard output<br/><small>Implementation</small>"]:::neutral
    n248["The clock<br/><small>Port</small>"]:::neutral
    n249["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n250["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n251["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n252["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n253["The device, in memory<br/><small>Scenario</small>"]:::held
    n254["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n255["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n256["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n257["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n258["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n259["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n260["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n261["In memory<br/><small>Technical choice</small>"]:::held
    n262["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n263["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n264["Members given as decided<br/><small>Scenario</small>"]:::held
    n265["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n266["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n267["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n268["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n269["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n270["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n271["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n272["Merged by a person<br/><small>Environment</small>"]:::neutral
    n273["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n274["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n275["Documents without a format<br/><small>Scenario</small>"]:::held
    n276["Onboarded by role<br/><small>Scenario</small>"]:::held
    n277["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n278["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n279["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n280["A pull request opened<br/><small>Scenario</small>"]:::held
    n281["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n282["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n283["Running, in memory<br/><small>Scenario</small>"]:::held
    n284["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n285["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n286["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n287["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n288["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n289["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n290["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n291["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n292["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n293["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n294["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n295["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n296["A site made from its projects<br/><small>Scenario</small>"]:::held
    n297["Test<br/><small>Environment</small>"]:::neutral
    n298["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n299["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n300["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n301["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n302["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n303["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n304["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n305["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n306["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n307["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n308["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n309["The next version<br/><small>Shipment</small>"]:::unknown
    n310["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n311["The npm workflow<br/><small>Artefact</small>"]:::held
    n312["On npm<br/><small>Shipment</small>"]:::unknown
    n313["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n314["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n315["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n316["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n317["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n318["Its rules held<br/><small>Obligation</small>"]:::neutral
    n319["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n320["What it states, published<br/><small>Obligation</small>"]:::neutral
    n321["The standard library<br/><small>Artefact</small>"]:::unknown
    n322["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n323["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n324["Exit status<br/><small>Standard</small>"]:::neutral
    n325["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n326["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n327["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n328["Node.js events<br/><small>Standard</small>"]:::neutral
    n329["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n330["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n331["npm's command line<br/><small>Standard</small>"]:::neutral
    n332["npm's manifest<br/><small>Standard</small>"]:::neutral
    n333["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n334["Browser<br/><small>Environment</small>"]:::neutral
    n335["commands<br/><small>Package</small>"]:::neutral
    n336["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n337["documents<br/><small>Package</small>"]:::neutral
    n338["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n339["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n340["Local<br/><small>Environment</small>"]:::neutral
    n341["npm<br/><small>Package</small>"]:::neutral
    n342["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n343["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n344["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n345["Positions in a file<br/><small>Standard</small>"]:::neutral
    n346["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n347["JSON formatting<br/><small>Decision</small>"]:::neutral
    n348["Text file<br/><small>Standard</small>"]:::neutral
    n349["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n350["Formats of an answer<br/><small>Port</small>"]:::neutral
    n351["Documents in JSON<br/><small>Function</small>"]:::held
    n352["A browser kept in memory<br/><small>Function</small>"]:::held
    n353["Browser script<br/><small>Port</small>"]:::neutral
    n354["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n355["A command's line, read<br/><small>Function</small>"]:::held
    n356["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n357["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n358["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n359["Project files<br/><small>Port</small>"]:::neutral
    n360["Files kept in memory<br/><small>Function</small>"]:::held
    n361["Files written<br/><small>Port</small>"]:::neutral
    n362["Headless browser<br/><small>Port</small>"]:::neutral
    n363["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n364["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n365["Long options<br/><small>Standard</small>"]:::neutral
    n366["The machine's files<br/><small>Implementation</small>"]:::neutral
    n367["What the machine must also have<br/><small>Port</small>"]:::neutral
    n368["Node's command line<br/><small>Implementation</small>"]:::neutral
    n369["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n370["The sources of each origin<br/><small>Port</small>"]:::neutral
    n371["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n372["Where a package comes from<br/><small>Port</small>"]:::neutral
    n373["Playwright's API<br/><small>Standard</small>"]:::neutral
    n374["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n375["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n376["Playwright<br/><small>Package</small>"]:::held
    n377["Commands of a program<br/><small>Port</small>"]:::neutral
    n378["Programs run<br/><small>Port</small>"]:::neutral
    n379["Programs run in memory<br/><small>Function</small>"]:::held
    n380["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n381["What repairs a project<br/><small>Port</small>"]:::neutral
    n382["Questions asked<br/><small>Port</small>"]:::neutral
    n383["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n384["Questions asked in memory<br/><small>Function</small>"]:::held
    n385["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n386["What a question says<br/><small>Message catalog</small>"]:::neutral
    n387["The options of every command<br/><small>Decision</small>"]:::neutral
    n388["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n389["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n390["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n391["List on several lines<br/><small>Syntax element</small>"]:::held
    n392["Type assertion<br/><small>Syntax element</small>"]:::held
    n393["Assignment<br/><small>Syntax element</small>"]:::held
    n394["Async function of a block<br/><small>Syntax element</small>"]:::held
    n395["Waiting<br/><small>Syntax element</small>"]:::held
    n396["Call<br/><small>Syntax element</small>"]:::held
    n397["Constant<br/><small>Syntax element</small>"]:::held
    n398["Default import<br/><small>Syntax element</small>"]:::held
    n399["Documentation comment<br/><small>Syntax element</small>"]:::held
    n400["Export<br/><small>Syntax element</small>"]:::held
    n401["Condition<br/><small>Syntax element</small>"]:::held
    n402["List on one line<br/><small>Syntax element</small>"]:::held
    n403["Comment<br/><small>Syntax element</small>"]:::held
    n404["Property access<br/><small>Syntax element</small>"]:::held
    n405["Title of a module<br/><small>Syntax element</small>"]:::held
    n406["Import of names<br/><small>Syntax element</small>"]:::held
    n407["Object on several lines<br/><small>Syntax element</small>"]:::held
    n408["Object<br/><small>Syntax element</small>"]:::held
    n409["Object type<br/><small>Syntax element</small>"]:::held
    n410["Optional property access<br/><small>Syntax element</small>"]:::held
    n411["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n412["Group<br/><small>Syntax element</small>"]:::held
    n413["Property<br/><small>Syntax element</small>"]:::held
    n414["Strict inequality<br/><small>Syntax element</small>"]:::held
    n415["Text<br/><small>Syntax element</small>"]:::held
    n416["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n417["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n418["CSSOM View<br/><small>Standard</small>"]:::neutral
    n419["HTTP<br/><small>Standard</small>"]:::neutral
    n420["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n421["Media types<br/><small>Standard</small>"]:::neutral
    n422["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n423["Server-sent events<br/><small>Standard</small>"]:::neutral
    n424["UI events<br/><small>Standard</small>"]:::neutral
    n425["URI<br/><small>Standard</small>"]:::neutral
    n426["Web Audio API<br/><small>Standard</small>"]:::neutral
    n427["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n106
  n2 -->|Serves| n106
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n106
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n106
  n7 -->|Serves| n106
  n8 -->|Serves| n111
  n9 -->|Serves| n111
  n9 -->|Depends on| n33
  n9 -->|Depends on| n8
  n10 -->|Serves| n111
  n10 -->|Depends on| n9
  n11 -->|Serves| n111
  n11 -->|Depends on| n35
  n12 -->|Serves| n108
  n13 -->|Serves| n108
  n14 -->|Serves| n108
  n15 -->|Serves| n111
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n33
  n15 -->|Depends on| n8
  n16 -->|Serves| n108
  n17 -->|Serves| n107
  n17 -->|Applied by| n25
  n17 -->|Applied by| n382
  n17 -->|Applied by| n45
  n18 -->|Serves| n107
  n18 -->|Part of| n22
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n230
  n18 -->|Depends on| n45
  n18 -->|Depends on| n21
  n18 -->|Depends on| n324
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n333
  n20 -->|Serves| n107
  n20 -->|Applied by| n22
  n20 -->|Applied by| n28
  n20 -->|Applied by| n24
  n20 -->|Applied by| n29
  n20 -->|Applied by| n81
  n21 -->|Written in| n354
  n22 -->|Depends on| n377
  n23 -->|Serves| n107
  n23 -->|Part of| n22
  n23 -->|For| n6
  n23 -->|Depends on| n32
  n23 -->|Depends on| n359
  n23 -->|Depends on| n378
  n23 -->|Depends on| n200
  n23 -->|Depends on| n21
  n23 -->|Depends on| n324
  n23 -->|Depends on| n333
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n23 -->|Depends on| n8
  n24 -->|Serves| n107
  n24 -->|Part of| n22
  n24 -->|For| n6
  n24 -->|Depends on| n31
  n24 -->|Depends on| n187
  n24 -->|Depends on| n220
  n24 -->|Depends on| n21
  n24 -->|Depends on| n324
  n24 -->|Depends on| n8
  n24 -->|Depends on| n333
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n107
  n25 -->|Part of| n22
  n25 -->|For| n6
  n25 -->|Depends on| n27
  n25 -->|Depends on| n30
  n25 -->|Depends on| n50
  n25 -->|Depends on| n378
  n25 -->|Depends on| n45
  n25 -->|Depends on| n382
  n25 -->|Depends on| n21
  n25 -->|Depends on| n324
  n25 -->|Depends on| n323
  n25 -->|Depends on| n333
  n25 -->|Depends on| n10
  n25 -->|Depends on| n11
  n26 -->|Serves| n107
  n26 -->|Applied by| n25
  n26 -->|Applied by| n27
  n28 -->|Serves| n107
  n28 -->|Part of| n22
  n28 -->|For| n6
  n28 -->|Depends on| n31
  n28 -->|Depends on| n187
  n28 -->|Depends on| n220
  n28 -->|Depends on| n215
  n28 -->|Depends on| n21
  n28 -->|Depends on| n324
  n28 -->|Depends on| n8
  n28 -->|Depends on| n333
  n28 -->|Depends on| n10
  n29 -->|Serves| n107
  n29 -->|Part of| n22
  n29 -->|For| n6
  n29 -->|Depends on| n30
  n29 -->|Depends on| n359
  n29 -->|Depends on| n378
  n29 -->|Depends on| n21
  n29 -->|Depends on| n324
  n29 -->|Depends on| n9
  n29 -->|Depends on| n333
  n29 -->|Depends on| n10
  n33 -->|Serves| n108
  n34 -->|Serves| n108
  n35 -->|Serves| n108
  n36 -->|Serves| n108
  n37 -->|Serves| n108
  n38 -->|Serves| n110
  n38 -->|Applied by| n50
  n38 -->|Applied by| n47
  n38 -->|Applied by| n46
  n38 -->|Applied by| n44
  n38 -->|Applied by| n45
  n38 -->|Applied by| n41
  n38 -->|Applied by| n42
  n38 -->|Applied by| n40
  n38 -->|Applied by| n43
  n38 -->|Applied by| n48
  n39 -->|Written in| n354
  n40 -->|Serves| n110
  n40 -->|Implements| n45
  n40 -->|Implements| n42
  n40 -->|Depends on| n8
  n41 -->|Implements| n45
  n41 -->|Depends on| n39
  n44 -->|Implements| n50
  n44 -->|Depends on| n47
  n44 -->|Depends on| n39
  n46 -->|Implements| n50
  n46 -->|Depends on| n39
  n48 -->|Implements| n43
  n48 -->|Depends on| n39
  n49 -->|Serves| n108
  n51 -->|Serves| n108
  n52 -->|Serves| n108
  n53 -->|Serves| n108
  n54 -->|Serves| n108
  n55 -->|Serves| n108
  n56 -->|Defined by| n55
  n56 -->|Queries written in| n59
  n56 -->|Read by| n43
  n57 -->|Defined by| n52
  n57 -->|Queries written in| n59
  n57 -->|Read by| n43
  n58 -->|Defined by| n53
  n58 -->|Queries written in| n59
  n58 -->|Read by| n43
  n60 -->|Defined by| n33
  n60 -->|Queries written in| n59
  n60 -->|Read by| n43
  n60 -->|Watches the globals| n63
  n61 -->|Serves| n108
  n62 -->|Serves| n108
  n64 -->|Serves| n108
  n65 -->|Defined by| n64
  n65 -->|Queries written in| n59
  n65 -->|Read by| n43
  n66 -->|Serves| n108
  n67 -->|Serves| n108
  n68 -->|Written with| n73
  n68 -->|Serves| n108
  n69 -->|Serves| n108
  n71 -->|Written with| n73
  n71 -->|Serves| n108
  n72 -->|Serves| n108
  n73 -->|Written in| n70
  n74 -->|Serves| n113
  n75 -->|Serves| n113
  n76 -->|Serves| n110
  n77 -->|Serves| n113
  n78 -->|Serves| n109
  n79 -->|Serves| n109
  n80 -->|Serves| n109
  n81 -->|Serves| n109
  n82 -->|Serves| n109
  n83 -->|Serves| n109
  n84 -->|Serves| n109
  n86 -->|Implements| n99
  n86 -->|Implements| n100
  n87 -->|Implements| n85
  n87 -->|Depends on| n71
  n88 -->|Implements| n94
  n89 -->|Implements| n97
  n89 -->|Depends on| n424
  n90 -->|Implements| n98
  n91 -->|Implements| n102
  n91 -->|Depends on| n67
  n91 -->|Depends on| n427
  n92 -->|Implements| n99
  n92 -->|Depends on| n422
  n93 -->|Serves| n110
  n93 -->|Applied by| n98
  n93 -->|Applied by| n90
  n93 -->|Applied by| n96
  n93 -->|Applied by| n94
  n93 -->|Applied by| n88
  n93 -->|Applied by| n102
  n93 -->|Applied by| n91
  n93 -->|Applied by| n105
  n93 -->|Applied by| n101
  n93 -->|Applied by| n99
  n93 -->|Applied by| n92
  n93 -->|Applied by| n86
  n93 -->|Applied by| n100
  n93 -->|Applied by| n85
  n93 -->|Applied by| n87
  n93 -->|Applied by| n95
  n93 -->|Applied by| n104
  n95 -->|Implements| n85
  n95 -->|Implements| n104
  n95 -->|Depends on| n8
  n96 -->|Implements| n98
  n103 -->|Serves| n110
  n103 -->|Applied by| n97
  n103 -->|Applied by| n89
  n105 -->|Implements| n102
  n105 -->|Implements| n101
  n114 -->|Serves| n108
  n114 -->|Serves| n109
  n114 -->|Serves| n110
  n114 -->|Serves| n111
  n115 -->|Serves| n108
  n115 -->|Serves| n109
  n115 -->|Serves| n110
  n115 -->|Serves| n111
  n115 -->|Serves| n112
  n116 -->|Serves| n108
  n116 -->|Serves| n109
  n116 -->|Serves| n110
  n116 -->|Serves| n111
  n116 -->|Serves| n112
  n117 -->|Serves| n108
  n117 -->|Serves| n109
  n117 -->|Serves| n110
  n117 -->|Serves| n111
  n117 -->|Serves| n112
  n118 -->|Serves| n108
  n118 -->|Serves| n109
  n118 -->|Serves| n110
  n118 -->|Serves| n111
  n118 -->|Serves| n112
  n119 -->|Serves| n108
  n119 -->|Serves| n109
  n119 -->|Serves| n110
  n119 -->|Serves| n111
  n119 -->|Serves| n112
  n120 -->|Serves| n108
  n120 -->|Serves| n109
  n120 -->|Serves| n110
  n120 -->|Serves| n111
  n120 -->|Serves| n112
  n121 -->|Serves| n108
  n121 -->|Serves| n109
  n121 -->|Serves| n110
  n121 -->|Serves| n111
  n121 -->|Serves| n112
  n122 -->|Serves| n108
  n122 -->|Serves| n109
  n122 -->|Serves| n110
  n122 -->|Serves| n111
  n122 -->|Serves| n112
  n122 -->|Serves| n113
  n123 -->|Serves| n108
  n123 -->|Serves| n109
  n123 -->|Serves| n110
  n123 -->|Serves| n111
  n123 -->|Serves| n112
  n123 -->|Serves| n113
  n124 -->|Serves| n108
  n124 -->|Serves| n109
  n124 -->|Serves| n110
  n124 -->|Serves| n111
  n124 -->|Serves| n112
  n124 -->|Serves| n113
  n125 -->|Serves| n108
  n125 -->|Serves| n109
  n125 -->|Serves| n110
  n125 -->|Serves| n111
  n125 -->|Serves| n112
  n125 -->|Serves| n113
  n126 -->|Serves| n108
  n126 -->|Serves| n109
  n126 -->|Serves| n110
  n126 -->|Serves| n111
  n126 -->|Serves| n112
  n126 -->|Serves| n113
  n127 -->|Serves| n108
  n127 -->|Serves| n109
  n127 -->|Serves| n110
  n127 -->|Serves| n111
  n128 -->|Serves| n108
  n128 -->|Serves| n109
  n128 -->|Serves| n110
  n128 -->|Serves| n111
  n128 -->|Serves| n112
  n128 -->|Serves| n113
  n129 -->|Serves| n108
  n129 -->|Serves| n109
  n129 -->|Serves| n110
  n129 -->|Serves| n111
  n129 -->|Serves| n112
  n129 -->|Serves| n113
  n130 -->|Serves| n107
  n130 -->|Serves| n108
  n130 -->|Serves| n109
  n130 -->|Serves| n110
  n130 -->|Serves| n111
  n130 -->|Serves| n112
  n130 -->|Serves| n113
  n131 -->|Serves| n107
  n131 -->|Serves| n108
  n131 -->|Serves| n109
  n131 -->|Serves| n110
  n131 -->|Serves| n111
  n131 -->|Serves| n112
  n131 -->|Serves| n113
  n132 -->|Serves| n107
  n132 -->|Serves| n108
  n132 -->|Serves| n109
  n132 -->|Serves| n110
  n132 -->|Serves| n111
  n132 -->|Serves| n112
  n132 -->|Serves| n113
  n133 -->|Serves| n107
  n133 -->|Serves| n108
  n133 -->|Serves| n109
  n133 -->|Serves| n110
  n133 -->|Serves| n111
  n133 -->|Serves| n112
  n133 -->|Serves| n113
  n134 -->|Serves| n107
  n134 -->|Serves| n108
  n134 -->|Serves| n109
  n134 -->|Serves| n110
  n134 -->|Serves| n111
  n134 -->|Serves| n112
  n134 -->|Serves| n113
  n135 -->|Serves| n107
  n135 -->|Serves| n108
  n135 -->|Serves| n109
  n135 -->|Serves| n110
  n135 -->|Serves| n111
  n135 -->|Serves| n112
  n135 -->|Serves| n113
  n136 -->|Serves| n107
  n136 -->|Serves| n108
  n136 -->|Serves| n109
  n136 -->|Serves| n110
  n136 -->|Serves| n111
  n136 -->|Serves| n112
  n136 -->|Serves| n113
  n137 -->|Serves| n107
  n137 -->|Serves| n108
  n137 -->|Serves| n109
  n137 -->|Serves| n110
  n137 -->|Serves| n111
  n137 -->|Serves| n112
  n137 -->|Serves| n113
  n138 -->|Serves| n107
  n138 -->|Serves| n108
  n138 -->|Serves| n109
  n138 -->|Serves| n110
  n138 -->|Serves| n111
  n138 -->|Serves| n112
  n138 -->|Serves| n113
  n139 -->|Serves| n107
  n139 -->|Serves| n108
  n139 -->|Serves| n109
  n139 -->|Serves| n110
  n139 -->|Serves| n111
  n139 -->|Serves| n112
  n139 -->|Serves| n113
  n140 -->|Serves| n107
  n140 -->|Serves| n108
  n140 -->|Serves| n109
  n140 -->|Serves| n110
  n140 -->|Serves| n111
  n140 -->|Serves| n112
  n140 -->|Serves| n113
  n141 -->|Serves| n107
  n141 -->|Serves| n108
  n141 -->|Serves| n109
  n141 -->|Serves| n110
  n141 -->|Serves| n111
  n141 -->|Serves| n112
  n141 -->|Serves| n113
  n142 -->|Serves| n108
  n142 -->|Serves| n109
  n142 -->|Serves| n110
  n142 -->|Serves| n111
  n143 -->|Serves| n107
  n143 -->|Serves| n108
  n143 -->|Serves| n109
  n143 -->|Serves| n110
  n143 -->|Serves| n111
  n143 -->|Serves| n112
  n143 -->|Serves| n113
  n144 -->|Serves| n107
  n144 -->|Serves| n108
  n144 -->|Serves| n109
  n144 -->|Serves| n110
  n144 -->|Serves| n111
  n144 -->|Serves| n112
  n144 -->|Serves| n113
  n145 -->|Serves| n107
  n145 -->|Serves| n108
  n145 -->|Serves| n109
  n145 -->|Serves| n110
  n145 -->|Serves| n111
  n145 -->|Serves| n112
  n145 -->|Serves| n113
  n146 -->|Serves| n107
  n146 -->|Serves| n108
  n146 -->|Serves| n109
  n146 -->|Serves| n110
  n146 -->|Serves| n111
  n146 -->|Serves| n112
  n146 -->|Serves| n113
  n147 -->|Serves| n107
  n147 -->|Serves| n108
  n147 -->|Serves| n109
  n147 -->|Serves| n110
  n147 -->|Serves| n111
  n147 -->|Serves| n112
  n147 -->|Serves| n113
  n148 -->|Serves| n106
  n148 -->|Serves| n107
  n148 -->|Serves| n108
  n148 -->|Serves| n109
  n148 -->|Serves| n110
  n148 -->|Serves| n111
  n148 -->|Serves| n112
  n148 -->|Serves| n113
  n149 -->|Serves| n106
  n149 -->|Serves| n107
  n149 -->|Serves| n108
  n149 -->|Serves| n109
  n149 -->|Serves| n110
  n149 -->|Serves| n111
  n149 -->|Serves| n112
  n149 -->|Serves| n113
  n150 -->|Serves| n106
  n150 -->|Serves| n107
  n150 -->|Serves| n108
  n150 -->|Serves| n109
  n150 -->|Serves| n110
  n150 -->|Serves| n111
  n150 -->|Serves| n112
  n150 -->|Serves| n113
  n151 -->|Serves| n106
  n151 -->|Serves| n107
  n151 -->|Serves| n108
  n151 -->|Serves| n109
  n151 -->|Serves| n110
  n151 -->|Serves| n111
  n151 -->|Serves| n112
  n151 -->|Serves| n113
  n152 -->|Serves| n106
  n152 -->|Serves| n107
  n152 -->|Serves| n108
  n152 -->|Serves| n109
  n152 -->|Serves| n110
  n152 -->|Serves| n111
  n152 -->|Serves| n112
  n152 -->|Serves| n113
  n153 -->|Serves| n106
  n153 -->|Serves| n107
  n153 -->|Serves| n108
  n153 -->|Serves| n109
  n153 -->|Serves| n110
  n153 -->|Serves| n111
  n153 -->|Serves| n112
  n153 -->|Serves| n113
  n154 -->|Serves| n106
  n154 -->|Serves| n107
  n154 -->|Serves| n108
  n154 -->|Serves| n109
  n154 -->|Serves| n110
  n154 -->|Serves| n111
  n154 -->|Serves| n112
  n154 -->|Serves| n113
  n155 -->|Serves| n108
  n155 -->|Serves| n109
  n155 -->|Serves| n110
  n155 -->|Serves| n111
  n156 -->|Serves| n106
  n156 -->|Serves| n107
  n156 -->|Serves| n108
  n156 -->|Serves| n109
  n156 -->|Serves| n110
  n156 -->|Serves| n111
  n156 -->|Serves| n112
  n156 -->|Serves| n113
  n157 -->|Serves| n106
  n157 -->|Serves| n107
  n157 -->|Serves| n108
  n157 -->|Serves| n109
  n157 -->|Serves| n110
  n157 -->|Serves| n111
  n157 -->|Serves| n112
  n157 -->|Serves| n113
  n158 -->|Serves| n106
  n158 -->|Serves| n107
  n158 -->|Serves| n108
  n158 -->|Serves| n109
  n158 -->|Serves| n110
  n158 -->|Serves| n111
  n158 -->|Serves| n112
  n158 -->|Serves| n113
  n159 -->|Serves| n106
  n159 -->|Serves| n107
  n159 -->|Serves| n108
  n159 -->|Serves| n109
  n159 -->|Serves| n110
  n159 -->|Serves| n111
  n159 -->|Serves| n112
  n159 -->|Serves| n113
  n160 -->|Serves| n106
  n160 -->|Serves| n107
  n160 -->|Serves| n108
  n160 -->|Serves| n109
  n160 -->|Serves| n110
  n160 -->|Serves| n111
  n160 -->|Serves| n112
  n160 -->|Serves| n113
  n161 -->|Serves| n106
  n161 -->|Serves| n107
  n161 -->|Serves| n108
  n161 -->|Serves| n109
  n161 -->|Serves| n110
  n161 -->|Serves| n111
  n161 -->|Serves| n112
  n161 -->|Serves| n113
  n162 -->|Serves| n106
  n162 -->|Serves| n107
  n162 -->|Serves| n108
  n162 -->|Serves| n109
  n162 -->|Serves| n110
  n162 -->|Serves| n111
  n162 -->|Serves| n112
  n162 -->|Serves| n113
  n163 -->|Serves| n106
  n163 -->|Serves| n107
  n163 -->|Serves| n108
  n163 -->|Serves| n109
  n163 -->|Serves| n110
  n163 -->|Serves| n111
  n163 -->|Serves| n112
  n163 -->|Serves| n113
  n164 -->|Serves| n106
  n164 -->|Serves| n107
  n164 -->|Serves| n108
  n164 -->|Serves| n109
  n164 -->|Serves| n110
  n164 -->|Serves| n111
  n164 -->|Serves| n112
  n164 -->|Serves| n113
  n165 -->|Serves| n106
  n165 -->|Serves| n107
  n165 -->|Serves| n108
  n165 -->|Serves| n109
  n165 -->|Serves| n110
  n165 -->|Serves| n111
  n165 -->|Serves| n112
  n165 -->|Serves| n113
  n166 -->|Serves| n106
  n166 -->|Serves| n107
  n166 -->|Serves| n108
  n166 -->|Serves| n109
  n166 -->|Serves| n110
  n166 -->|Serves| n111
  n166 -->|Serves| n112
  n166 -->|Serves| n113
  n167 -->|Serves| n106
  n167 -->|Serves| n107
  n167 -->|Serves| n108
  n167 -->|Serves| n109
  n167 -->|Serves| n110
  n167 -->|Serves| n111
  n167 -->|Serves| n112
  n167 -->|Serves| n113
  n168 -->|Serves| n108
  n168 -->|Serves| n109
  n168 -->|Serves| n110
  n168 -->|Serves| n111
  n169 -->|Serves| n106
  n169 -->|Serves| n107
  n169 -->|Serves| n108
  n169 -->|Serves| n109
  n169 -->|Serves| n110
  n169 -->|Serves| n111
  n169 -->|Serves| n112
  n169 -->|Serves| n113
  n170 -->|Serves| n106
  n170 -->|Serves| n107
  n170 -->|Serves| n108
  n170 -->|Serves| n109
  n170 -->|Serves| n110
  n170 -->|Serves| n111
  n170 -->|Serves| n112
  n170 -->|Serves| n113
  n171 -->|Serves| n106
  n171 -->|Serves| n107
  n171 -->|Serves| n108
  n171 -->|Serves| n109
  n171 -->|Serves| n110
  n171 -->|Serves| n111
  n171 -->|Serves| n112
  n171 -->|Serves| n113
  n172 -->|Serves| n106
  n172 -->|Serves| n107
  n172 -->|Serves| n108
  n172 -->|Serves| n109
  n172 -->|Serves| n110
  n172 -->|Serves| n111
  n172 -->|Serves| n112
  n172 -->|Serves| n113
  n173 -->|Serves| n106
  n173 -->|Serves| n107
  n173 -->|Serves| n108
  n173 -->|Serves| n109
  n173 -->|Serves| n110
  n173 -->|Serves| n111
  n173 -->|Serves| n112
  n173 -->|Serves| n113
  n174 -->|Serves| n106
  n174 -->|Serves| n107
  n174 -->|Serves| n108
  n174 -->|Serves| n109
  n174 -->|Serves| n110
  n174 -->|Serves| n111
  n174 -->|Serves| n112
  n174 -->|Serves| n113
  n175 -->|Serves| n106
  n175 -->|Serves| n107
  n175 -->|Serves| n108
  n175 -->|Serves| n109
  n175 -->|Serves| n110
  n175 -->|Serves| n111
  n175 -->|Serves| n112
  n175 -->|Serves| n113
  n176 -->|Serves| n106
  n176 -->|Serves| n107
  n176 -->|Serves| n108
  n176 -->|Serves| n109
  n176 -->|Serves| n110
  n176 -->|Serves| n111
  n176 -->|Serves| n112
  n176 -->|Serves| n113
  n177 -->|Serves| n106
  n177 -->|Serves| n107
  n177 -->|Serves| n108
  n177 -->|Serves| n109
  n177 -->|Serves| n110
  n177 -->|Serves| n111
  n177 -->|Serves| n112
  n177 -->|Serves| n113
  n178 -->|Serves| n106
  n178 -->|Serves| n107
  n178 -->|Serves| n108
  n178 -->|Serves| n109
  n178 -->|Serves| n110
  n178 -->|Serves| n111
  n178 -->|Serves| n112
  n178 -->|Serves| n113
  n179 -->|Serves| n108
  n179 -->|Serves| n109
  n179 -->|Serves| n110
  n179 -->|Serves| n111
  n180 -->|Serves| n106
  n180 -->|Serves| n107
  n180 -->|Serves| n108
  n180 -->|Serves| n109
  n180 -->|Serves| n110
  n180 -->|Serves| n111
  n180 -->|Serves| n112
  n180 -->|Serves| n113
  n181 -->|Serves| n108
  n181 -->|Serves| n109
  n181 -->|Serves| n110
  n181 -->|Serves| n111
  n182 -->|Serves| n108
  n182 -->|Serves| n109
  n182 -->|Serves| n110
  n182 -->|Serves| n111
  n182 -->|Serves| n112
  n183 -->|Serves| n108
  n183 -->|Serves| n109
  n183 -->|Serves| n110
  n183 -->|Serves| n111
  n183 -->|Serves| n112
  n185 -->|Implements| n184
  n185 -->|Depends on| n195
  n185 -->|Depends on| n202
  n185 -->|Depends on| n214
  n185 -->|Depends on| n326
  n185 -->|Depends on| n328
  n185 -->|Depends on| n324
  n186 -->|Implements| n184
  n186 -->|Depends on| n195
  n186 -->|Depends on| n202
  n186 -->|Depends on| n201
  n186 -->|Depends on| n326
  n186 -->|Depends on| n328
  n186 -->|Depends on| n324
  n186 -->|Depends on| n10
  n188 -->|Serves| n110
  n188 -->|Implements| n187
  n188 -->|Implements| n189
  n190 -->|Serves| n110
  n190 -->|Depends on| n191
  n191 -->|Serves| n110
  n193 -->|Implements| n187
  n193 -->|Depends on| n194
  n193 -->|Depends on| n326
  n193 -->|Depends on| n328
  n193 -->|Depends on| n324
  n193 -->|Depends on| n10
  n193 -->|Depends on| n348
  n194 -->|Serves| n108
  n195 -->|Serves| n108
  n196 -->|Implements| n220
  n196 -->|Depends on| n202
  n196 -->|Depends on| n201
  n196 -->|Depends on| n326
  n196 -->|Depends on| n328
  n196 -->|Depends on| n324
  n196 -->|Depends on| n10
  n196 -->|Depends on| n11
  n196 -->|Depends on| n184
  n197 -->|Implements| n224
  n197 -->|Depends on| n202
  n197 -->|Depends on| n225
  n197 -->|Depends on| n223
  n197 -->|Depends on| n71
  n197 -->|Depends on| n326
  n197 -->|Depends on| n328
  n197 -->|Depends on| n324
  n197 -->|Depends on| n214
  n197 -->|Depends on| n8
  n197 -->|Depends on| n10
  n197 -->|Depends on| n11
  n198 -->|Implements| n230
  n198 -->|Depends on| n204
  n198 -->|Depends on| n203
  n198 -->|Depends on| n192
  n198 -->|Depends on| n16
  n198 -->|Depends on| n326
  n198 -->|Depends on| n328
  n198 -->|Depends on| n324
  n198 -->|Depends on| n327
  n198 -->|Depends on| n10
  n199 -->|Serves| n108
  n200 -->|Serves| n108
  n201 -->|Serves| n108
  n202 -->|Serves| n108
  n203 -->|Serves| n108
  n204 -->|Serves| n108
  n205 -->|Serves| n110
  n205 -->|Implements| n358
  n205 -->|Depends on| n217
  n205 -->|Depends on| n199
  n206 -->|Serves| n110
  n206 -->|Applied by| n358
  n206 -->|Applied by| n217
  n206 -->|Applied by| n205
  n207 -->|Serves| n110
  n208 -->|Serves| n110
  n209 -->|Serves| n110
  n209 -->|Implements| n219
  n209 -->|Implements| n210
  n209 -->|Depends on| n218
  n211 -->|Serves| n110
  n211 -->|Implements| n215
  n212 -->|Serves| n110
  n212 -->|Implements| n215
  n212 -->|Depends on| n8
  n213 -->|Serves| n110
  n213 -->|Implements| n215
  n214 -->|Serves| n108
  n216 -->|Serves| n110
  n216 -->|Applied by| n215
  n216 -->|Applied by| n211
  n216 -->|Applied by| n213
  n216 -->|Applied by| n212
  n221 -->|Serves| n110
  n221 -->|Implements| n220
  n221 -->|Implements| n222
  n221 -->|Depends on| n202
  n221 -->|Depends on| n201
  n221 -->|Depends on| n10
  n225 -->|Serves| n110
  n225 -->|Depends on| n228
  n226 -->|Serves| n110
  n226 -->|Implements| n224
  n226 -->|Implements| n227
  n228 -->|Serves| n110
  n229 -->|Serves| n110
  n229 -->|Applied by| n214
  n229 -->|Applied by| n228
  n229 -->|Applied by| n225
  n229 -->|Applied by| n191
  n229 -->|Applied by| n190
  n229 -->|Applied by| n207
  n229 -->|Applied by| n224
  n229 -->|Applied by| n197
  n229 -->|Applied by| n227
  n229 -->|Applied by| n226
  n231 -->|Serves| n110
  n231 -->|Applied by| n192
  n231 -->|Applied by| n230
  n231 -->|Applied by| n198
  n231 -->|Applied by| n233
  n231 -->|Applied by| n232
  n232 -->|Serves| n110
  n232 -->|Implements| n230
  n232 -->|Implements| n233
  n234 -->|Serves| n110
  n234 -->|Implements| n248
  n234 -->|Depends on| n244
  n236 -->|Serves| n110
  n236 -->|Implements| n238
  n236 -->|Implements| n237
  n239 -->|Implements| n248
  n240 -->|Implements| n249
  n241 -->|Implements| n235
  n242 -->|Serves| n110
  n242 -->|Applied by| n248
  n242 -->|Applied by| n249
  n242 -->|Applied by| n235
  n242 -->|Applied by| n238
  n242 -->|Applied by| n239
  n242 -->|Applied by| n240
  n242 -->|Applied by| n241
  n242 -->|Applied by| n247
  n242 -->|Applied by| n234
  n242 -->|Applied by| n245
  n242 -->|Applied by| n236
  n243 -->|Written in| n354
  n245 -->|Serves| n110
  n245 -->|Implements| n235
  n245 -->|Implements| n246
  n245 -->|Depends on| n328
  n245 -->|Depends on| n419
  n245 -->|Depends on| n10
  n245 -->|Depends on| n243
  n247 -->|Implements| n238
  n250 -->|Chooses| n211
  n250 -->|In| n272
  n250 -->|Follows| n84
  n250 -->|Serves| n110
  n251 -->|Verifies| n2
  n251 -->|In| n297
  n251 -->|Depends on| n5
  n251 -->|Depends on| n288
  n251 -->|Depends on| n286
  n252 -->|Chooses| n44
  n252 -->|In| n297
  n252 -->|Follows| n79
  n252 -->|Serves| n110
  n253 -->|Verifies| n96
  n253 -->|Verifies| n105
  n253 -->|Verifies| n86
  n253 -->|Verifies| n95
  n253 -->|In| n297
  n253 -->|Depends on| n98
  n253 -->|Depends on| n102
  n253 -->|Depends on| n101
  n253 -->|Depends on| n99
  n253 -->|Depends on| n100
  n253 -->|Depends on| n85
  n253 -->|Depends on| n104
  n253 -->|Depends on| n288
  n253 -->|Depends on| n8
  n253 -->|Depends on| n286
  n254 -->|Verifies| n15
  n254 -->|In| n297
  n254 -->|Depends on| n15
  n254 -->|Depends on| n288
  n254 -->|Depends on| n8
  n254 -->|Depends on| n286
  n255 -->|Serves| n110
  n255 -->|Applied by| n250
  n255 -->|Applied by| n302
  n256 -->|Verifies| n226
  n256 -->|Verifies| n190
  n256 -->|In| n297
  n256 -->|Depends on| n224
  n256 -->|Depends on| n227
  n256 -->|Depends on| n190
  n256 -->|Depends on| n288
  n256 -->|Depends on| n286
  n256 -->|Depends on| n8
  n257 -->|Chooses| n351
  n257 -->|In| n297
  n257 -->|Follows| n82
  n257 -->|Serves| n110
  n258 -->|Chooses| n205
  n258 -->|In| n297
  n258 -->|Follows| n82
  n258 -->|Serves| n110
  n259 -->|Verifies| n205
  n259 -->|Verifies| n291
  n259 -->|In| n297
  n259 -->|Depends on| n358
  n259 -->|Depends on| n288
  n259 -->|Depends on| n286
  n260 -->|Serves| n110
  n260 -->|Applied by| n261
  n260 -->|Applied by| n300
  n260 -->|Applied by| n294
  n260 -->|Applied by| n281
  n260 -->|Applied by| n257
  n260 -->|Applied by| n258
  n260 -->|Applied by| n252
  n261 -->|Chooses| n96
  n261 -->|Chooses| n105
  n261 -->|Chooses| n86
  n261 -->|Chooses| n95
  n261 -->|Chooses| n360
  n261 -->|Chooses| n352
  n261 -->|Chooses| n226
  n261 -->|Chooses| n188
  n261 -->|Chooses| n221
  n261 -->|Chooses| n379
  n261 -->|Chooses| n234
  n261 -->|Chooses| n245
  n261 -->|Chooses| n236
  n261 -->|Chooses| n232
  n261 -->|Chooses| n40
  n261 -->|Chooses| n2
  n261 -->|Chooses| n212
  n261 -->|Chooses| n384
  n261 -->|In| n297
  n261 -->|Follows| n84
  n261 -->|Serves| n110
  n262 -->|Verifies| n48
  n262 -->|In| n297
  n262 -->|Depends on| n43
  n262 -->|Depends on| n58
  n262 -->|Depends on| n57
  n262 -->|Depends on| n60
  n262 -->|Depends on| n8
  n262 -->|Depends on| n288
  n262 -->|Depends on| n286
  n263 -->|Verifies| n356
  n263 -->|Verifies| n355
  n263 -->|Verifies| n351
  n263 -->|In| n297
  n263 -->|Depends on| n356
  n263 -->|Depends on| n355
  n263 -->|Depends on| n287
  n263 -->|Depends on| n347
  n263 -->|Depends on| n365
  n263 -->|Depends on| n387
  n263 -->|Depends on| n324
  n263 -->|Depends on| n364
  n263 -->|Depends on| n286
  n263 -->|Depends on| n8
  n264 -->|Verifies| n208
  n264 -->|Verifies| n209
  n264 -->|In| n297
  n264 -->|Depends on| n219
  n264 -->|Depends on| n210
  n264 -->|Depends on| n208
  n264 -->|Depends on| n267
  n264 -->|Depends on| n286
  n264 -->|Depends on| n8
  n265 -->|Chooses| n209
  n265 -->|In| n297
  n265 -->|Follows| n82
  n265 -->|Serves| n110
  n266 -->|Serves| n110
  n266 -->|Applied by| n265
  n268 -->|Verifies| n211
  n268 -->|In| n272
  n268 -->|Depends on| n215
  n268 -->|Depends on| n274
  n268 -->|Depends on| n273
  n269 -->|Verifies| n24
  n269 -->|Verifies| n28
  n269 -->|Verifies| n188
  n269 -->|Verifies| n221
  n269 -->|Verifies| n293
  n269 -->|In| n297
  n269 -->|Depends on| n28
  n269 -->|Depends on| n24
  n269 -->|Depends on| n189
  n269 -->|Depends on| n222
  n269 -->|Depends on| n220
  n269 -->|Depends on| n288
  n269 -->|Depends on| n21
  n269 -->|Depends on| n286
  n269 -->|Depends on| n8
  n269 -->|Depends on| n324
  n270 -->|Verifies| n212
  n270 -->|In| n297
  n270 -->|Depends on| n215
  n270 -->|Depends on| n274
  n270 -->|Depends on| n273
  n271 -->|Verifies| n213
  n271 -->|In| n301
  n271 -->|Depends on| n215
  n271 -->|Depends on| n274
  n271 -->|Depends on| n273
  n273 -->|Written in| n289
  n275 -->|Verifies| n356
  n275 -->|Verifies| n355
  n275 -->|In| n303
  n275 -->|Depends on| n356
  n275 -->|Depends on| n287
  n275 -->|Depends on| n324
  n275 -->|Depends on| n364
  n275 -->|Depends on| n286
  n276 -->|Verifies| n25
  n276 -->|Verifies| n290
  n276 -->|Verifies| n298
  n276 -->|Verifies| n44
  n276 -->|Verifies| n379
  n276 -->|In| n297
  n276 -->|Depends on| n25
  n276 -->|Depends on| n380
  n276 -->|Depends on| n277
  n276 -->|Depends on| n288
  n276 -->|Depends on| n21
  n276 -->|Depends on| n286
  n276 -->|Depends on| n324
  n276 -->|Depends on| n323
  n276 -->|Depends on| n333
  n276 -->|Depends on| n10
  n276 -->|Depends on| n8
  n278 -->|Verifies| n25
  n278 -->|Verifies| n384
  n278 -->|Verifies| n40
  n278 -->|Verifies| n298
  n278 -->|Verifies| n44
  n278 -->|In| n297
  n278 -->|Depends on| n25
  n278 -->|Depends on| n385
  n278 -->|Depends on| n42
  n278 -->|Depends on| n277
  n278 -->|Depends on| n21
  n278 -->|Depends on| n286
  n278 -->|Depends on| n8
  n279 -->|Verifies| n29
  n279 -->|Verifies| n379
  n279 -->|Verifies| n292
  n279 -->|In| n297
  n279 -->|Depends on| n29
  n279 -->|Depends on| n359
  n279 -->|Depends on| n380
  n279 -->|Depends on| n288
  n279 -->|Depends on| n21
  n279 -->|Depends on| n286
  n279 -->|Depends on| n8
  n279 -->|Depends on| n9
  n279 -->|Depends on| n324
  n280 -->|Verifies| n28
  n280 -->|Verifies| n188
  n280 -->|Verifies| n221
  n280 -->|Verifies| n293
  n280 -->|In| n297
  n280 -->|Depends on| n28
  n280 -->|Depends on| n189
  n280 -->|Depends on| n222
  n280 -->|Depends on| n288
  n280 -->|Depends on| n21
  n280 -->|Depends on| n286
  n280 -->|Depends on| n8
  n280 -->|Depends on| n324
  n281 -->|Chooses| n48
  n281 -->|In| n297
  n281 -->|Follows| n79
  n281 -->|Serves| n110
  n282 -->|Verifies| n226
  n282 -->|Verifies| n225
  n282 -->|In| n297
  n282 -->|Depends on| n224
  n282 -->|Depends on| n227
  n282 -->|Depends on| n225
  n282 -->|Depends on| n288
  n282 -->|Depends on| n286
  n282 -->|Depends on| n8
  n283 -->|Verifies| n234
  n283 -->|Verifies| n245
  n283 -->|Verifies| n236
  n283 -->|Verifies| n240
  n283 -->|In| n297
  n283 -->|Depends on| n248
  n283 -->|Depends on| n244
  n283 -->|Depends on| n235
  n283 -->|Depends on| n246
  n283 -->|Depends on| n249
  n283 -->|Depends on| n238
  n283 -->|Depends on| n237
  n283 -->|Depends on| n328
  n283 -->|Depends on| n10
  n283 -->|Depends on| n288
  n283 -->|Depends on| n286
  n284 -->|Verifies| n18
  n284 -->|Verifies| n232
  n284 -->|Verifies| n40
  n284 -->|Verifies| n285
  n284 -->|In| n297
  n284 -->|Depends on| n18
  n284 -->|Depends on| n233
  n284 -->|Depends on| n42
  n284 -->|Depends on| n288
  n284 -->|Depends on| n21
  n284 -->|Depends on| n286
  n284 -->|Depends on| n8
  n284 -->|Depends on| n10
  n284 -->|Depends on| n324
  n284 -->|Depends on| n333
  n285 -->|Serves| n110
  n285 -->|Implements| n19
  n285 -->|Depends on| n288
  n286 -->|Written in| n289
  n290 -->|Serves| n110
  n290 -->|Implements| n27
  n290 -->|Depends on| n277
  n291 -->|Serves| n110
  n291 -->|Implements| n217
  n291 -->|Depends on| n288
  n292 -->|Serves| n110
  n292 -->|Implements| n30
  n292 -->|Depends on| n288
  n293 -->|Serves| n110
  n293 -->|Implements| n31
  n293 -->|Depends on| n288
  n294 -->|Chooses| n293
  n294 -->|Chooses| n292
  n294 -->|Chooses| n285
  n294 -->|Chooses| n295
  n294 -->|Chooses| n291
  n294 -->|Chooses| n290
  n294 -->|Chooses| n298
  n294 -->|In| n297
  n294 -->|Follows| n84
  n294 -->|Serves| n110
  n295 -->|Serves| n110
  n295 -->|Implements| n32
  n295 -->|Depends on| n288
  n296 -->|Verifies| n23
  n296 -->|Verifies| n379
  n296 -->|Verifies| n360
  n296 -->|Verifies| n295
  n296 -->|In| n297
  n296 -->|Depends on| n23
  n296 -->|Depends on| n359
  n296 -->|Depends on| n361
  n296 -->|Depends on| n380
  n296 -->|Depends on| n288
  n296 -->|Depends on| n21
  n296 -->|Depends on| n286
  n296 -->|Depends on| n324
  n298 -->|Serves| n110
  n298 -->|Implements| n47
  n298 -->|Depends on| n277
  n299 -->|Verifies| n360
  n299 -->|Verifies| n352
  n299 -->|In| n297
  n299 -->|Depends on| n359
  n299 -->|Depends on| n361
  n299 -->|Depends on| n362
  n299 -->|Depends on| n353
  n299 -->|Depends on| n288
  n299 -->|Depends on| n286
  n299 -->|Depends on| n10
  n299 -->|Depends on| n8
  n300 -->|Chooses| n240
  n300 -->|In| n297
  n300 -->|Follows| n79
  n300 -->|Serves| n110
  n302 -->|Chooses| n213
  n302 -->|In| n301
  n302 -->|Follows| n84
  n302 -->|Serves| n110
  n304 -->|Serves| n113
  n305 -->|Serves| n113
  n306 -->|Serves| n113
  n307 -->|Serves| n113
  n308 -->|Serves| n113
  n308 -->|Applied by| n313
  n309 -->|Ships| n321
  n309 -->|Follows the policy| n322
  n311 -->|Runs elsewhere| n312
  n311 -->|Its writer's settings| n310
  n312 -->|Ships| n321
  n312 -->|Programs assembled for| n340
  n313 -->|Chooses| n212
  n313 -->|In| n340
  n313 -->|Follows| n84
  n314 -->|Serves| n113
  n316 -->|Runs elsewhere| n309
  n316 -->|Its writer's settings| n315
  n317 -->|Serves| n113
  n318 -->|Serves| n113
  n319 -->|Ships| n316
  n319 -->|Ships| n311
  n320 -->|Serves| n113
  n322 -->|Its obligations| n307
  n322 -->|Its obligations| n317
  n322 -->|Its obligations| n306
  n322 -->|Its obligations| n318
  n322 -->|Its obligations| n314
  n322 -->|Its obligations| n304
  n322 -->|Its obligations| n305
  n322 -->|Its obligations| n320
  n323 -->|Serves| n108
  n324 -->|Serves| n108
  n325 -->|Serves| n108
  n326 -->|Serves| n108
  n327 -->|Serves| n108
  n328 -->|Serves| n108
  n329 -->|Serves| n108
  n330 -->|Serves| n108
  n331 -->|Serves| n108
  n332 -->|Serves| n108
  n333 -->|Serves| n108
  n335 -->|Serves| n110
  n336 -->|Chooses| n351
  n336 -->|Chooses| n357
  n336 -->|Chooses| n46
  n336 -->|Chooses| n366
  n336 -->|Chooses| n239
  n336 -->|Chooses| n240
  n336 -->|Chooses| n241
  n336 -->|Chooses| n247
  n336 -->|Chooses| n48
  n336 -->|In| n340
  n337 -->|Serves| n110
  n338 -->|Serves| n110
  n338 -->|Applied by| n339
  n339 -->|In| n297
  n339 -->|Follows| n84
  n339 -->|Serves| n110
  n341 -->|Serves| n110
  n342 -->|Chooses| n89
  n342 -->|In| n334
  n343 -->|Chooses| n198
  n343 -->|In| n340
  n344 -->|Serves| n110
  n344 -->|Applied by| n336
  n344 -->|Applied by| n342
  n344 -->|Applied by| n343
  n345 -->|Serves| n108
  n346 -->|Serves| n108
  n348 -->|Serves| n108
  n349 -->|Serves| n108
  n351 -->|Serves| n110
  n351 -->|Implements| n350
  n351 -->|Depends on| n421
  n351 -->|Depends on| n347
  n351 -->|Depends on| n8
  n352 -->|Implements| n362
  n352 -->|Implements| n353
  n352 -->|Depends on| n8
  n355 -->|Serves| n110
  n355 -->|Depends on| n365
  n355 -->|Depends on| n387
  n355 -->|Depends on| n9
  n355 -->|Depends on| n8
  n356 -->|Serves| n110
  n356 -->|Depends on| n355
  n356 -->|Depends on| n350
  n356 -->|Depends on| n365
  n356 -->|Depends on| n387
  n356 -->|Depends on| n324
  n356 -->|Depends on| n11
  n356 -->|Depends on| n9
  n356 -->|Depends on| n364
  n357 -->|Implements| n377
  n357 -->|Depends on| n324
  n357 -->|Depends on| n356
  n360 -->|Implements| n359
  n360 -->|Implements| n361
  n360 -->|Depends on| n15
  n360 -->|Depends on| n10
  n364 -->|Written in| n354
  n365 -->|Serves| n108
  n366 -->|Implements| n359
  n366 -->|Depends on| n16
  n366 -->|Depends on| n327
  n368 -->|Implements| n377
  n368 -->|Depends on| n325
  n368 -->|Depends on| n324
  n368 -->|Depends on| n11
  n368 -->|Depends on| n356
  n369 -->|Implements| n378
  n369 -->|Depends on| n326
  n369 -->|Depends on| n328
  n369 -->|Depends on| n324
  n369 -->|Depends on| n333
  n371 -->|Serves| n110
  n373 -->|Serves| n108
  n374 -->|Implements| n362
  n374 -->|Uses| n376
  n374 -->|Depends on| n363
  n374 -->|Depends on| n373
  n374 -->|Depends on| n8
  n374 -->|Depends on| n71
  n375 -->|Implements| n367
  n375 -->|Uses| n376
  n375 -->|Depends on| n389
  n379 -->|Serves| n110
  n379 -->|Implements| n378
  n379 -->|Implements| n380
  n379 -->|Depends on| n324
  n379 -->|Depends on| n359
  n383 -->|Implements| n382
  n383 -->|Depends on| n390
  n383 -->|Depends on| n386
  n384 -->|Serves| n110
  n384 -->|Implements| n382
  n384 -->|Implements| n385
  n386 -->|Written in| n354
  n388 -->|Serves| n110
  n388 -->|Applied by| n377
  n388 -->|Applied by| n368
  n388 -->|Applied by| n357
  n388 -->|Applied by| n367
  n388 -->|Applied by| n375
  n388 -->|Applied by| n381
  n388 -->|Applied by| n359
  n388 -->|Applied by| n361
  n388 -->|Applied by| n366
  n388 -->|Applied by| n360
  n388 -->|Applied by| n362
  n388 -->|Applied by| n374
  n388 -->|Applied by| n353
  n388 -->|Applied by| n352
  n388 -->|Applied by| n372
  n389 -->|Written in| n354
  n391 -->|Defined by| n416
  n391 -->|Read in| n60
  n391 -->|Depends on| n416
  n392 -->|Defined by| n416
  n392 -->|Read in| n60
  n392 -->|Depends on| n416
  n393 -->|Defined by| n416
  n393 -->|Read in| n60
  n393 -->|Depends on| n416
  n394 -->|Defined by| n416
  n394 -->|Read in| n60
  n394 -->|Depends on| n416
  n395 -->|Defined by| n416
  n395 -->|Read in| n60
  n395 -->|Depends on| n416
  n396 -->|Defined by| n416
  n396 -->|Read in| n60
  n396 -->|Depends on| n416
  n397 -->|Defined by| n416
  n397 -->|Read in| n60
  n397 -->|Depends on| n416
  n398 -->|Defined by| n416
  n398 -->|Read in| n60
  n398 -->|Depends on| n416
  n398 -->|Depends on| n415
  n399 -->|Defined by| n416
  n399 -->|Read in| n60
  n399 -->|Depends on| n416
  n400 -->|Defined by| n416
  n400 -->|Read in| n60
  n400 -->|Depends on| n416
  n401 -->|Defined by| n416
  n401 -->|Read in| n60
  n401 -->|Depends on| n416
  n402 -->|Defined by| n416
  n402 -->|Read in| n60
  n402 -->|Depends on| n416
  n403 -->|Defined by| n416
  n403 -->|Read in| n60
  n403 -->|Depends on| n416
  n404 -->|Defined by| n416
  n404 -->|Read in| n60
  n404 -->|Depends on| n416
  n405 -->|Defined by| n416
  n405 -->|Read in| n60
  n405 -->|Depends on| n416
  n406 -->|Defined by| n416
  n406 -->|Read in| n60
  n406 -->|Depends on| n416
  n406 -->|Depends on| n415
  n407 -->|Defined by| n416
  n407 -->|Read in| n60
  n407 -->|Depends on| n416
  n408 -->|Defined by| n416
  n408 -->|Read in| n60
  n408 -->|Depends on| n416
  n408 -->|Depends on| n8
  n409 -->|Defined by| n416
  n409 -->|Read in| n60
  n409 -->|Depends on| n416
  n410 -->|Defined by| n416
  n410 -->|Read in| n60
  n410 -->|Depends on| n416
  n411 -->|Defined by| n416
  n411 -->|Read in| n60
  n411 -->|Depends on| n416
  n412 -->|Defined by| n416
  n412 -->|Read in| n60
  n412 -->|Depends on| n416
  n413 -->|Defined by| n416
  n413 -->|Read in| n60
  n413 -->|Depends on| n416
  n413 -->|Depends on| n415
  n414 -->|Defined by| n416
  n414 -->|Read in| n60
  n414 -->|Depends on| n416
  n415 -->|Defined by| n416
  n415 -->|Read in| n60
  n415 -->|Depends on| n416
  n417 -->|Defined by| n416
  n417 -->|Read in| n60
  n417 -->|Depends on| n416
  n418 -->|Serves| n108
  n419 -->|Serves| n108
  n420 -->|Serves| n108
  n421 -->|Serves| n108
  n422 -->|Serves| n108
  n423 -->|Serves| n108
  n424 -->|Serves| n108
  n425 -->|Serves| n108
  n426 -->|Serves| n108
  n427 -->|Serves| n108
  n49 -.->|Refines| n10
  n416 -.->|Refines| n348
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
