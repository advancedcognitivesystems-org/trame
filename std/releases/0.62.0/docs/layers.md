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
    n181["Version 0.61.0<br/><small>Release</small>"]:::neutral
    n182["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n183["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n184["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n185["The automatic merge<br/><small>Port</small>"]:::neutral
    n186["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n187["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n188["The branches<br/><small>Port</small>"]:::neutral
    n189["Branches kept in memory<br/><small>Function</small>"]:::held
    n190["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n191["An environment compared with its settings<br/><small>Function</small>"]:::held
    n192["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n193["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n194["Git's branches<br/><small>Implementation</small>"]:::neutral
    n195["Git's command line<br/><small>Standard</small>"]:::neutral
    n196["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n197["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n198["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n199["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n200["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n201["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n202["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n203["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n204["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n205["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n206["A project's history on GitHub<br/><small>Function</small>"]:::held
    n207["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n208["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n209["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n210["Members kept in memory<br/><small>Function</small>"]:::held
    n211["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n212["Merged by a person<br/><small>Function</small>"]:::held
    n213["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n214["Merged when it holds<br/><small>Function</small>"]:::held
    n215["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n216["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n217["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n218["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n219["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n220["The members of a platform<br/><small>Port</small>"]:::neutral
    n221["Pull requests<br/><small>Port</small>"]:::neutral
    n222["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n223["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n224["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n225["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n226["A repository compared with its settings<br/><small>Function</small>"]:::held
    n227["A repository kept in memory<br/><small>Function</small>"]:::held
    n228["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n229["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n230["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n231["The runs of a repository<br/><small>Port</small>"]:::neutral
    n232["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n233["Runs kept in memory<br/><small>Function</small>"]:::held
    n234["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n235["A clock stopped<br/><small>Function</small>"]:::held
    n236["Serving HTTP<br/><small>Port</small>"]:::neutral
    n237["Lines kept<br/><small>Function</small>"]:::held
    n238["The lines printed<br/><small>Port</small>"]:::neutral
    n239["Printing as it goes<br/><small>Port</small>"]:::neutral
    n240["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n241["The machine's timers<br/><small>Implementation</small>"]:::held
    n242["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n243["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n244["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n245["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n246["A server in memory<br/><small>Function</small>"]:::held
    n247["The server asked<br/><small>Port</small>"]:::neutral
    n248["The standard output<br/><small>Implementation</small>"]:::neutral
    n249["The clock<br/><small>Port</small>"]:::neutral
    n250["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n251["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n252["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n253["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n254["The device, in memory<br/><small>Scenario</small>"]:::held
    n255["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n256["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n257["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n258["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n259["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n260["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n261["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n262["In memory<br/><small>Technical choice</small>"]:::held
    n263["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n264["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n265["Members given as decided<br/><small>Scenario</small>"]:::held
    n266["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n267["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n268["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n269["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n270["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n271["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n272["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n273["Merged by a person<br/><small>Environment</small>"]:::neutral
    n274["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n275["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n276["Documents without a format<br/><small>Scenario</small>"]:::held
    n277["Onboarded by role<br/><small>Scenario</small>"]:::held
    n278["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n279["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n280["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n281["A pull request opened<br/><small>Scenario</small>"]:::held
    n282["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n283["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n284["Running, in memory<br/><small>Scenario</small>"]:::held
    n285["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n286["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n287["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n288["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n289["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n290["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n291["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n292["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n293["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n294["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n295["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n296["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n297["A site made from its projects<br/><small>Scenario</small>"]:::held
    n298["Test<br/><small>Environment</small>"]:::neutral
    n299["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n300["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n301["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n302["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n303["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n304["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n305["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n306["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n307["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n308["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n309["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n310["The next version<br/><small>Shipment</small>"]:::unknown
    n311["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n312["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n313["On npm<br/><small>Shipment</small>"]:::unknown
    n314["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n315["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n316["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n317["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n318["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n319["Its rules held<br/><small>Obligation</small>"]:::neutral
    n320["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n321["What it states, published<br/><small>Obligation</small>"]:::neutral
    n322["The standard library<br/><small>Artefact</small>"]:::unknown
    n323["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n324["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n325["Exit status<br/><small>Standard</small>"]:::neutral
    n326["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n327["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n328["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n329["Node.js events<br/><small>Standard</small>"]:::neutral
    n330["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n331["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n332["npm's command line<br/><small>Standard</small>"]:::neutral
    n333["npm's manifest<br/><small>Standard</small>"]:::neutral
    n334["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n335["Browser<br/><small>Environment</small>"]:::neutral
    n336["commands<br/><small>Package</small>"]:::neutral
    n337["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n338["documents<br/><small>Package</small>"]:::neutral
    n339["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n340["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n341["Local<br/><small>Environment</small>"]:::neutral
    n342["npm<br/><small>Package</small>"]:::neutral
    n343["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n344["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n345["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n346["Positions in a file<br/><small>Standard</small>"]:::neutral
    n347["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n348["JSON formatting<br/><small>Decision</small>"]:::neutral
    n349["Text file<br/><small>Standard</small>"]:::neutral
    n350["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n351["Formats of an answer<br/><small>Port</small>"]:::neutral
    n352["Documents in JSON<br/><small>Function</small>"]:::held
    n353["A browser kept in memory<br/><small>Function</small>"]:::held
    n354["Browser script<br/><small>Port</small>"]:::neutral
    n355["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n356["A command's line, read<br/><small>Function</small>"]:::held
    n357["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n358["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n359["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n360["Project files<br/><small>Port</small>"]:::neutral
    n361["Files kept in memory<br/><small>Function</small>"]:::held
    n362["Files written<br/><small>Port</small>"]:::neutral
    n363["Headless browser<br/><small>Port</small>"]:::neutral
    n364["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n365["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n366["Long options<br/><small>Standard</small>"]:::neutral
    n367["The machine's files<br/><small>Implementation</small>"]:::neutral
    n368["What the machine must also have<br/><small>Port</small>"]:::neutral
    n369["Node's command line<br/><small>Implementation</small>"]:::neutral
    n370["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n371["The sources of each origin<br/><small>Port</small>"]:::neutral
    n372["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n373["Where a package comes from<br/><small>Port</small>"]:::neutral
    n374["Playwright's API<br/><small>Standard</small>"]:::neutral
    n375["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n376["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n377["Playwright<br/><small>Package</small>"]:::held
    n378["Commands of a program<br/><small>Port</small>"]:::neutral
    n379["Programs run<br/><small>Port</small>"]:::neutral
    n380["Programs run in memory<br/><small>Function</small>"]:::held
    n381["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n382["What repairs a project<br/><small>Port</small>"]:::neutral
    n383["Questions asked<br/><small>Port</small>"]:::neutral
    n384["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n385["Questions asked in memory<br/><small>Function</small>"]:::held
    n386["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n387["What a question says<br/><small>Message catalog</small>"]:::neutral
    n388["The options of every command<br/><small>Decision</small>"]:::neutral
    n389["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n390["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n391["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n392["List on several lines<br/><small>Syntax element</small>"]:::held
    n393["Type assertion<br/><small>Syntax element</small>"]:::held
    n394["Assignment<br/><small>Syntax element</small>"]:::held
    n395["Async function of a block<br/><small>Syntax element</small>"]:::held
    n396["Waiting<br/><small>Syntax element</small>"]:::held
    n397["Call<br/><small>Syntax element</small>"]:::held
    n398["Constant<br/><small>Syntax element</small>"]:::held
    n399["Default import<br/><small>Syntax element</small>"]:::held
    n400["Documentation comment<br/><small>Syntax element</small>"]:::held
    n401["Export<br/><small>Syntax element</small>"]:::held
    n402["Condition<br/><small>Syntax element</small>"]:::held
    n403["List on one line<br/><small>Syntax element</small>"]:::held
    n404["Comment<br/><small>Syntax element</small>"]:::held
    n405["Property access<br/><small>Syntax element</small>"]:::held
    n406["Title of a module<br/><small>Syntax element</small>"]:::held
    n407["Import of names<br/><small>Syntax element</small>"]:::held
    n408["Object on several lines<br/><small>Syntax element</small>"]:::held
    n409["Object<br/><small>Syntax element</small>"]:::held
    n410["Object type<br/><small>Syntax element</small>"]:::held
    n411["Optional property access<br/><small>Syntax element</small>"]:::held
    n412["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n413["Group<br/><small>Syntax element</small>"]:::held
    n414["Property<br/><small>Syntax element</small>"]:::held
    n415["Strict inequality<br/><small>Syntax element</small>"]:::held
    n416["Text<br/><small>Syntax element</small>"]:::held
    n417["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n418["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n419["CSSOM View<br/><small>Standard</small>"]:::neutral
    n420["HTTP<br/><small>Standard</small>"]:::neutral
    n421["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n422["Media types<br/><small>Standard</small>"]:::neutral
    n423["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n424["Server-sent events<br/><small>Standard</small>"]:::neutral
    n425["UI events<br/><small>Standard</small>"]:::neutral
    n426["URI<br/><small>Standard</small>"]:::neutral
    n427["Web Audio API<br/><small>Standard</small>"]:::neutral
    n428["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n383
  n17 -->|Applied by| n45
  n18 -->|Serves| n107
  n18 -->|Part of| n22
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n231
  n18 -->|Depends on| n45
  n18 -->|Depends on| n21
  n18 -->|Depends on| n325
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n334
  n20 -->|Serves| n107
  n20 -->|Applied by| n22
  n20 -->|Applied by| n28
  n20 -->|Applied by| n24
  n20 -->|Applied by| n29
  n20 -->|Applied by| n81
  n21 -->|Written in| n355
  n22 -->|Depends on| n378
  n23 -->|Serves| n107
  n23 -->|Part of| n22
  n23 -->|For| n6
  n23 -->|Depends on| n32
  n23 -->|Depends on| n360
  n23 -->|Depends on| n379
  n23 -->|Depends on| n201
  n23 -->|Depends on| n21
  n23 -->|Depends on| n325
  n23 -->|Depends on| n334
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n23 -->|Depends on| n8
  n24 -->|Serves| n107
  n24 -->|Part of| n22
  n24 -->|For| n6
  n24 -->|Depends on| n31
  n24 -->|Depends on| n188
  n24 -->|Depends on| n221
  n24 -->|Depends on| n21
  n24 -->|Depends on| n325
  n24 -->|Depends on| n8
  n24 -->|Depends on| n334
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n107
  n25 -->|Part of| n22
  n25 -->|For| n6
  n25 -->|Depends on| n27
  n25 -->|Depends on| n30
  n25 -->|Depends on| n50
  n25 -->|Depends on| n379
  n25 -->|Depends on| n45
  n25 -->|Depends on| n383
  n25 -->|Depends on| n21
  n25 -->|Depends on| n325
  n25 -->|Depends on| n324
  n25 -->|Depends on| n334
  n25 -->|Depends on| n10
  n25 -->|Depends on| n11
  n26 -->|Serves| n107
  n26 -->|Applied by| n25
  n26 -->|Applied by| n27
  n28 -->|Serves| n107
  n28 -->|Part of| n22
  n28 -->|For| n6
  n28 -->|Depends on| n31
  n28 -->|Depends on| n188
  n28 -->|Depends on| n221
  n28 -->|Depends on| n216
  n28 -->|Depends on| n21
  n28 -->|Depends on| n325
  n28 -->|Depends on| n8
  n28 -->|Depends on| n334
  n28 -->|Depends on| n10
  n29 -->|Serves| n107
  n29 -->|Part of| n22
  n29 -->|For| n6
  n29 -->|Depends on| n30
  n29 -->|Depends on| n360
  n29 -->|Depends on| n379
  n29 -->|Depends on| n21
  n29 -->|Depends on| n325
  n29 -->|Depends on| n9
  n29 -->|Depends on| n334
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
  n39 -->|Written in| n355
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
  n89 -->|Depends on| n425
  n90 -->|Implements| n98
  n91 -->|Implements| n102
  n91 -->|Depends on| n67
  n91 -->|Depends on| n428
  n92 -->|Implements| n99
  n92 -->|Depends on| n423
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
  n181 -->|Serves| n106
  n181 -->|Serves| n107
  n181 -->|Serves| n108
  n181 -->|Serves| n109
  n181 -->|Serves| n110
  n181 -->|Serves| n111
  n181 -->|Serves| n112
  n181 -->|Serves| n113
  n182 -->|Serves| n108
  n182 -->|Serves| n109
  n182 -->|Serves| n110
  n182 -->|Serves| n111
  n183 -->|Serves| n108
  n183 -->|Serves| n109
  n183 -->|Serves| n110
  n183 -->|Serves| n111
  n183 -->|Serves| n112
  n184 -->|Serves| n108
  n184 -->|Serves| n109
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n184 -->|Serves| n112
  n186 -->|Implements| n185
  n186 -->|Depends on| n196
  n186 -->|Depends on| n203
  n186 -->|Depends on| n215
  n186 -->|Depends on| n327
  n186 -->|Depends on| n329
  n186 -->|Depends on| n325
  n187 -->|Implements| n185
  n187 -->|Depends on| n196
  n187 -->|Depends on| n203
  n187 -->|Depends on| n202
  n187 -->|Depends on| n327
  n187 -->|Depends on| n329
  n187 -->|Depends on| n325
  n187 -->|Depends on| n10
  n189 -->|Serves| n110
  n189 -->|Implements| n188
  n189 -->|Implements| n190
  n191 -->|Serves| n110
  n191 -->|Depends on| n192
  n192 -->|Serves| n110
  n194 -->|Implements| n188
  n194 -->|Depends on| n195
  n194 -->|Depends on| n327
  n194 -->|Depends on| n329
  n194 -->|Depends on| n325
  n194 -->|Depends on| n10
  n194 -->|Depends on| n349
  n195 -->|Serves| n108
  n196 -->|Serves| n108
  n197 -->|Implements| n221
  n197 -->|Depends on| n203
  n197 -->|Depends on| n202
  n197 -->|Depends on| n327
  n197 -->|Depends on| n329
  n197 -->|Depends on| n325
  n197 -->|Depends on| n10
  n197 -->|Depends on| n11
  n197 -->|Depends on| n185
  n198 -->|Implements| n225
  n198 -->|Depends on| n203
  n198 -->|Depends on| n226
  n198 -->|Depends on| n224
  n198 -->|Depends on| n71
  n198 -->|Depends on| n327
  n198 -->|Depends on| n329
  n198 -->|Depends on| n325
  n198 -->|Depends on| n215
  n198 -->|Depends on| n8
  n198 -->|Depends on| n10
  n198 -->|Depends on| n11
  n199 -->|Implements| n231
  n199 -->|Depends on| n205
  n199 -->|Depends on| n204
  n199 -->|Depends on| n193
  n199 -->|Depends on| n16
  n199 -->|Depends on| n327
  n199 -->|Depends on| n329
  n199 -->|Depends on| n325
  n199 -->|Depends on| n328
  n199 -->|Depends on| n10
  n200 -->|Serves| n108
  n201 -->|Serves| n108
  n202 -->|Serves| n108
  n203 -->|Serves| n108
  n204 -->|Serves| n108
  n205 -->|Serves| n108
  n206 -->|Serves| n110
  n206 -->|Implements| n359
  n206 -->|Depends on| n218
  n206 -->|Depends on| n200
  n207 -->|Serves| n110
  n207 -->|Applied by| n359
  n207 -->|Applied by| n218
  n207 -->|Applied by| n206
  n208 -->|Serves| n110
  n209 -->|Serves| n110
  n210 -->|Serves| n110
  n210 -->|Implements| n220
  n210 -->|Implements| n211
  n210 -->|Depends on| n219
  n212 -->|Serves| n110
  n212 -->|Implements| n216
  n213 -->|Serves| n110
  n213 -->|Implements| n216
  n213 -->|Depends on| n8
  n214 -->|Serves| n110
  n214 -->|Implements| n216
  n215 -->|Serves| n108
  n217 -->|Serves| n110
  n217 -->|Applied by| n216
  n217 -->|Applied by| n212
  n217 -->|Applied by| n214
  n217 -->|Applied by| n213
  n222 -->|Serves| n110
  n222 -->|Implements| n221
  n222 -->|Implements| n223
  n222 -->|Depends on| n203
  n222 -->|Depends on| n202
  n222 -->|Depends on| n10
  n226 -->|Serves| n110
  n226 -->|Depends on| n229
  n227 -->|Serves| n110
  n227 -->|Implements| n225
  n227 -->|Implements| n228
  n229 -->|Serves| n110
  n230 -->|Serves| n110
  n230 -->|Applied by| n215
  n230 -->|Applied by| n229
  n230 -->|Applied by| n226
  n230 -->|Applied by| n192
  n230 -->|Applied by| n191
  n230 -->|Applied by| n208
  n230 -->|Applied by| n225
  n230 -->|Applied by| n198
  n230 -->|Applied by| n228
  n230 -->|Applied by| n227
  n232 -->|Serves| n110
  n232 -->|Applied by| n193
  n232 -->|Applied by| n231
  n232 -->|Applied by| n199
  n232 -->|Applied by| n234
  n232 -->|Applied by| n233
  n233 -->|Serves| n110
  n233 -->|Implements| n231
  n233 -->|Implements| n234
  n235 -->|Serves| n110
  n235 -->|Implements| n249
  n235 -->|Depends on| n245
  n237 -->|Serves| n110
  n237 -->|Implements| n239
  n237 -->|Implements| n238
  n240 -->|Implements| n249
  n241 -->|Implements| n250
  n242 -->|Implements| n236
  n243 -->|Serves| n110
  n243 -->|Applied by| n249
  n243 -->|Applied by| n250
  n243 -->|Applied by| n236
  n243 -->|Applied by| n239
  n243 -->|Applied by| n240
  n243 -->|Applied by| n241
  n243 -->|Applied by| n242
  n243 -->|Applied by| n248
  n243 -->|Applied by| n235
  n243 -->|Applied by| n246
  n243 -->|Applied by| n237
  n244 -->|Written in| n355
  n246 -->|Serves| n110
  n246 -->|Implements| n236
  n246 -->|Implements| n247
  n246 -->|Depends on| n329
  n246 -->|Depends on| n420
  n246 -->|Depends on| n10
  n246 -->|Depends on| n244
  n248 -->|Implements| n239
  n251 -->|Chooses| n212
  n251 -->|In| n273
  n251 -->|Follows| n84
  n251 -->|Serves| n110
  n252 -->|Verifies| n2
  n252 -->|In| n298
  n252 -->|Depends on| n5
  n252 -->|Depends on| n289
  n252 -->|Depends on| n287
  n253 -->|Chooses| n44
  n253 -->|In| n298
  n253 -->|Follows| n79
  n253 -->|Serves| n110
  n254 -->|Verifies| n96
  n254 -->|Verifies| n105
  n254 -->|Verifies| n86
  n254 -->|Verifies| n95
  n254 -->|In| n298
  n254 -->|Depends on| n98
  n254 -->|Depends on| n102
  n254 -->|Depends on| n101
  n254 -->|Depends on| n99
  n254 -->|Depends on| n100
  n254 -->|Depends on| n85
  n254 -->|Depends on| n104
  n254 -->|Depends on| n289
  n254 -->|Depends on| n8
  n254 -->|Depends on| n287
  n255 -->|Verifies| n15
  n255 -->|In| n298
  n255 -->|Depends on| n15
  n255 -->|Depends on| n289
  n255 -->|Depends on| n8
  n255 -->|Depends on| n287
  n256 -->|Serves| n110
  n256 -->|Applied by| n251
  n256 -->|Applied by| n303
  n257 -->|Verifies| n227
  n257 -->|Verifies| n191
  n257 -->|In| n298
  n257 -->|Depends on| n225
  n257 -->|Depends on| n228
  n257 -->|Depends on| n191
  n257 -->|Depends on| n289
  n257 -->|Depends on| n287
  n257 -->|Depends on| n8
  n258 -->|Chooses| n352
  n258 -->|In| n298
  n258 -->|Follows| n82
  n258 -->|Serves| n110
  n259 -->|Chooses| n206
  n259 -->|In| n298
  n259 -->|Follows| n82
  n259 -->|Serves| n110
  n260 -->|Verifies| n206
  n260 -->|Verifies| n292
  n260 -->|In| n298
  n260 -->|Depends on| n359
  n260 -->|Depends on| n289
  n260 -->|Depends on| n287
  n261 -->|Serves| n110
  n261 -->|Applied by| n262
  n261 -->|Applied by| n301
  n261 -->|Applied by| n295
  n261 -->|Applied by| n282
  n261 -->|Applied by| n258
  n261 -->|Applied by| n259
  n261 -->|Applied by| n253
  n262 -->|Chooses| n96
  n262 -->|Chooses| n105
  n262 -->|Chooses| n86
  n262 -->|Chooses| n95
  n262 -->|Chooses| n361
  n262 -->|Chooses| n353
  n262 -->|Chooses| n227
  n262 -->|Chooses| n189
  n262 -->|Chooses| n222
  n262 -->|Chooses| n380
  n262 -->|Chooses| n235
  n262 -->|Chooses| n246
  n262 -->|Chooses| n237
  n262 -->|Chooses| n233
  n262 -->|Chooses| n40
  n262 -->|Chooses| n2
  n262 -->|Chooses| n213
  n262 -->|Chooses| n385
  n262 -->|In| n298
  n262 -->|Follows| n84
  n262 -->|Serves| n110
  n263 -->|Verifies| n48
  n263 -->|In| n298
  n263 -->|Depends on| n43
  n263 -->|Depends on| n58
  n263 -->|Depends on| n57
  n263 -->|Depends on| n60
  n263 -->|Depends on| n8
  n263 -->|Depends on| n289
  n263 -->|Depends on| n287
  n264 -->|Verifies| n357
  n264 -->|Verifies| n356
  n264 -->|Verifies| n352
  n264 -->|In| n298
  n264 -->|Depends on| n357
  n264 -->|Depends on| n356
  n264 -->|Depends on| n288
  n264 -->|Depends on| n348
  n264 -->|Depends on| n366
  n264 -->|Depends on| n388
  n264 -->|Depends on| n325
  n264 -->|Depends on| n365
  n264 -->|Depends on| n287
  n264 -->|Depends on| n8
  n265 -->|Verifies| n209
  n265 -->|Verifies| n210
  n265 -->|In| n298
  n265 -->|Depends on| n220
  n265 -->|Depends on| n211
  n265 -->|Depends on| n209
  n265 -->|Depends on| n268
  n265 -->|Depends on| n287
  n265 -->|Depends on| n8
  n266 -->|Chooses| n210
  n266 -->|In| n298
  n266 -->|Follows| n82
  n266 -->|Serves| n110
  n267 -->|Serves| n110
  n267 -->|Applied by| n266
  n269 -->|Verifies| n212
  n269 -->|In| n273
  n269 -->|Depends on| n216
  n269 -->|Depends on| n275
  n269 -->|Depends on| n274
  n270 -->|Verifies| n24
  n270 -->|Verifies| n28
  n270 -->|Verifies| n189
  n270 -->|Verifies| n222
  n270 -->|Verifies| n294
  n270 -->|In| n298
  n270 -->|Depends on| n28
  n270 -->|Depends on| n24
  n270 -->|Depends on| n190
  n270 -->|Depends on| n223
  n270 -->|Depends on| n221
  n270 -->|Depends on| n289
  n270 -->|Depends on| n21
  n270 -->|Depends on| n287
  n270 -->|Depends on| n8
  n270 -->|Depends on| n325
  n271 -->|Verifies| n213
  n271 -->|In| n298
  n271 -->|Depends on| n216
  n271 -->|Depends on| n275
  n271 -->|Depends on| n274
  n272 -->|Verifies| n214
  n272 -->|In| n302
  n272 -->|Depends on| n216
  n272 -->|Depends on| n275
  n272 -->|Depends on| n274
  n274 -->|Written in| n290
  n276 -->|Verifies| n357
  n276 -->|Verifies| n356
  n276 -->|In| n304
  n276 -->|Depends on| n357
  n276 -->|Depends on| n288
  n276 -->|Depends on| n325
  n276 -->|Depends on| n365
  n276 -->|Depends on| n287
  n277 -->|Verifies| n25
  n277 -->|Verifies| n291
  n277 -->|Verifies| n299
  n277 -->|Verifies| n44
  n277 -->|Verifies| n380
  n277 -->|In| n298
  n277 -->|Depends on| n25
  n277 -->|Depends on| n381
  n277 -->|Depends on| n278
  n277 -->|Depends on| n289
  n277 -->|Depends on| n21
  n277 -->|Depends on| n287
  n277 -->|Depends on| n325
  n277 -->|Depends on| n324
  n277 -->|Depends on| n334
  n277 -->|Depends on| n10
  n277 -->|Depends on| n8
  n279 -->|Verifies| n25
  n279 -->|Verifies| n385
  n279 -->|Verifies| n40
  n279 -->|Verifies| n299
  n279 -->|Verifies| n44
  n279 -->|In| n298
  n279 -->|Depends on| n25
  n279 -->|Depends on| n386
  n279 -->|Depends on| n42
  n279 -->|Depends on| n278
  n279 -->|Depends on| n21
  n279 -->|Depends on| n287
  n279 -->|Depends on| n8
  n280 -->|Verifies| n29
  n280 -->|Verifies| n380
  n280 -->|Verifies| n293
  n280 -->|In| n298
  n280 -->|Depends on| n29
  n280 -->|Depends on| n360
  n280 -->|Depends on| n381
  n280 -->|Depends on| n289
  n280 -->|Depends on| n21
  n280 -->|Depends on| n287
  n280 -->|Depends on| n8
  n280 -->|Depends on| n9
  n280 -->|Depends on| n325
  n281 -->|Verifies| n28
  n281 -->|Verifies| n189
  n281 -->|Verifies| n222
  n281 -->|Verifies| n294
  n281 -->|In| n298
  n281 -->|Depends on| n28
  n281 -->|Depends on| n190
  n281 -->|Depends on| n223
  n281 -->|Depends on| n289
  n281 -->|Depends on| n21
  n281 -->|Depends on| n287
  n281 -->|Depends on| n8
  n281 -->|Depends on| n325
  n282 -->|Chooses| n48
  n282 -->|In| n298
  n282 -->|Follows| n79
  n282 -->|Serves| n110
  n283 -->|Verifies| n227
  n283 -->|Verifies| n226
  n283 -->|In| n298
  n283 -->|Depends on| n225
  n283 -->|Depends on| n228
  n283 -->|Depends on| n226
  n283 -->|Depends on| n289
  n283 -->|Depends on| n287
  n283 -->|Depends on| n8
  n284 -->|Verifies| n235
  n284 -->|Verifies| n246
  n284 -->|Verifies| n237
  n284 -->|Verifies| n241
  n284 -->|In| n298
  n284 -->|Depends on| n249
  n284 -->|Depends on| n245
  n284 -->|Depends on| n236
  n284 -->|Depends on| n247
  n284 -->|Depends on| n250
  n284 -->|Depends on| n239
  n284 -->|Depends on| n238
  n284 -->|Depends on| n329
  n284 -->|Depends on| n10
  n284 -->|Depends on| n289
  n284 -->|Depends on| n287
  n285 -->|Verifies| n18
  n285 -->|Verifies| n233
  n285 -->|Verifies| n40
  n285 -->|Verifies| n286
  n285 -->|In| n298
  n285 -->|Depends on| n18
  n285 -->|Depends on| n234
  n285 -->|Depends on| n42
  n285 -->|Depends on| n289
  n285 -->|Depends on| n21
  n285 -->|Depends on| n287
  n285 -->|Depends on| n8
  n285 -->|Depends on| n10
  n285 -->|Depends on| n325
  n285 -->|Depends on| n334
  n286 -->|Serves| n110
  n286 -->|Implements| n19
  n286 -->|Depends on| n289
  n287 -->|Written in| n290
  n291 -->|Serves| n110
  n291 -->|Implements| n27
  n291 -->|Depends on| n278
  n292 -->|Serves| n110
  n292 -->|Implements| n218
  n292 -->|Depends on| n289
  n293 -->|Serves| n110
  n293 -->|Implements| n30
  n293 -->|Depends on| n289
  n294 -->|Serves| n110
  n294 -->|Implements| n31
  n294 -->|Depends on| n289
  n295 -->|Chooses| n294
  n295 -->|Chooses| n293
  n295 -->|Chooses| n286
  n295 -->|Chooses| n296
  n295 -->|Chooses| n292
  n295 -->|Chooses| n291
  n295 -->|Chooses| n299
  n295 -->|In| n298
  n295 -->|Follows| n84
  n295 -->|Serves| n110
  n296 -->|Serves| n110
  n296 -->|Implements| n32
  n296 -->|Depends on| n289
  n297 -->|Verifies| n23
  n297 -->|Verifies| n380
  n297 -->|Verifies| n361
  n297 -->|Verifies| n296
  n297 -->|In| n298
  n297 -->|Depends on| n23
  n297 -->|Depends on| n360
  n297 -->|Depends on| n362
  n297 -->|Depends on| n381
  n297 -->|Depends on| n289
  n297 -->|Depends on| n21
  n297 -->|Depends on| n287
  n297 -->|Depends on| n325
  n299 -->|Serves| n110
  n299 -->|Implements| n47
  n299 -->|Depends on| n278
  n300 -->|Verifies| n361
  n300 -->|Verifies| n353
  n300 -->|In| n298
  n300 -->|Depends on| n360
  n300 -->|Depends on| n362
  n300 -->|Depends on| n363
  n300 -->|Depends on| n354
  n300 -->|Depends on| n289
  n300 -->|Depends on| n287
  n300 -->|Depends on| n10
  n300 -->|Depends on| n8
  n301 -->|Chooses| n241
  n301 -->|In| n298
  n301 -->|Follows| n79
  n301 -->|Serves| n110
  n303 -->|Chooses| n214
  n303 -->|In| n302
  n303 -->|Follows| n84
  n303 -->|Serves| n110
  n305 -->|Serves| n113
  n306 -->|Serves| n113
  n307 -->|Serves| n113
  n308 -->|Serves| n113
  n309 -->|Serves| n113
  n309 -->|Applied by| n314
  n310 -->|Ships| n322
  n310 -->|Follows the policy| n323
  n312 -->|Runs elsewhere| n313
  n312 -->|Its writer's settings| n311
  n313 -->|Ships| n322
  n313 -->|Programs assembled for| n341
  n314 -->|Chooses| n213
  n314 -->|In| n341
  n314 -->|Follows| n84
  n315 -->|Serves| n113
  n317 -->|Runs elsewhere| n310
  n317 -->|Its writer's settings| n316
  n318 -->|Serves| n113
  n319 -->|Serves| n113
  n320 -->|Ships| n317
  n320 -->|Ships| n312
  n321 -->|Serves| n113
  n323 -->|Its obligations| n308
  n323 -->|Its obligations| n318
  n323 -->|Its obligations| n307
  n323 -->|Its obligations| n319
  n323 -->|Its obligations| n315
  n323 -->|Its obligations| n305
  n323 -->|Its obligations| n306
  n323 -->|Its obligations| n321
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
  n334 -->|Serves| n108
  n336 -->|Serves| n110
  n337 -->|Chooses| n352
  n337 -->|Chooses| n358
  n337 -->|Chooses| n46
  n337 -->|Chooses| n367
  n337 -->|Chooses| n240
  n337 -->|Chooses| n241
  n337 -->|Chooses| n242
  n337 -->|Chooses| n248
  n337 -->|Chooses| n48
  n337 -->|In| n341
  n338 -->|Serves| n110
  n339 -->|Serves| n110
  n339 -->|Applied by| n340
  n340 -->|In| n298
  n340 -->|Follows| n84
  n340 -->|Serves| n110
  n342 -->|Serves| n110
  n343 -->|Chooses| n89
  n343 -->|In| n335
  n344 -->|Chooses| n199
  n344 -->|In| n341
  n345 -->|Serves| n110
  n345 -->|Applied by| n337
  n345 -->|Applied by| n343
  n345 -->|Applied by| n344
  n346 -->|Serves| n108
  n347 -->|Serves| n108
  n349 -->|Serves| n108
  n350 -->|Serves| n108
  n352 -->|Serves| n110
  n352 -->|Implements| n351
  n352 -->|Depends on| n422
  n352 -->|Depends on| n348
  n352 -->|Depends on| n8
  n353 -->|Implements| n363
  n353 -->|Implements| n354
  n353 -->|Depends on| n8
  n356 -->|Serves| n110
  n356 -->|Depends on| n366
  n356 -->|Depends on| n388
  n356 -->|Depends on| n9
  n356 -->|Depends on| n8
  n357 -->|Serves| n110
  n357 -->|Depends on| n356
  n357 -->|Depends on| n351
  n357 -->|Depends on| n366
  n357 -->|Depends on| n388
  n357 -->|Depends on| n325
  n357 -->|Depends on| n11
  n357 -->|Depends on| n9
  n357 -->|Depends on| n365
  n358 -->|Implements| n378
  n358 -->|Depends on| n325
  n358 -->|Depends on| n357
  n361 -->|Implements| n360
  n361 -->|Implements| n362
  n361 -->|Depends on| n15
  n361 -->|Depends on| n10
  n365 -->|Written in| n355
  n366 -->|Serves| n108
  n367 -->|Implements| n360
  n367 -->|Depends on| n16
  n367 -->|Depends on| n328
  n369 -->|Implements| n378
  n369 -->|Depends on| n326
  n369 -->|Depends on| n325
  n369 -->|Depends on| n11
  n369 -->|Depends on| n357
  n370 -->|Implements| n379
  n370 -->|Depends on| n327
  n370 -->|Depends on| n329
  n370 -->|Depends on| n325
  n370 -->|Depends on| n334
  n372 -->|Serves| n110
  n374 -->|Serves| n108
  n375 -->|Implements| n363
  n375 -->|Uses| n377
  n375 -->|Depends on| n364
  n375 -->|Depends on| n374
  n375 -->|Depends on| n8
  n375 -->|Depends on| n71
  n376 -->|Implements| n368
  n376 -->|Uses| n377
  n376 -->|Depends on| n390
  n380 -->|Serves| n110
  n380 -->|Implements| n379
  n380 -->|Implements| n381
  n380 -->|Depends on| n325
  n380 -->|Depends on| n360
  n384 -->|Implements| n383
  n384 -->|Depends on| n391
  n384 -->|Depends on| n387
  n385 -->|Serves| n110
  n385 -->|Implements| n383
  n385 -->|Implements| n386
  n387 -->|Written in| n355
  n389 -->|Serves| n110
  n389 -->|Applied by| n378
  n389 -->|Applied by| n369
  n389 -->|Applied by| n358
  n389 -->|Applied by| n368
  n389 -->|Applied by| n376
  n389 -->|Applied by| n382
  n389 -->|Applied by| n360
  n389 -->|Applied by| n362
  n389 -->|Applied by| n367
  n389 -->|Applied by| n361
  n389 -->|Applied by| n363
  n389 -->|Applied by| n375
  n389 -->|Applied by| n354
  n389 -->|Applied by| n353
  n389 -->|Applied by| n373
  n390 -->|Written in| n355
  n392 -->|Defined by| n417
  n392 -->|Read in| n60
  n392 -->|Depends on| n417
  n393 -->|Defined by| n417
  n393 -->|Read in| n60
  n393 -->|Depends on| n417
  n394 -->|Defined by| n417
  n394 -->|Read in| n60
  n394 -->|Depends on| n417
  n395 -->|Defined by| n417
  n395 -->|Read in| n60
  n395 -->|Depends on| n417
  n396 -->|Defined by| n417
  n396 -->|Read in| n60
  n396 -->|Depends on| n417
  n397 -->|Defined by| n417
  n397 -->|Read in| n60
  n397 -->|Depends on| n417
  n398 -->|Defined by| n417
  n398 -->|Read in| n60
  n398 -->|Depends on| n417
  n399 -->|Defined by| n417
  n399 -->|Read in| n60
  n399 -->|Depends on| n417
  n399 -->|Depends on| n416
  n400 -->|Defined by| n417
  n400 -->|Read in| n60
  n400 -->|Depends on| n417
  n401 -->|Defined by| n417
  n401 -->|Read in| n60
  n401 -->|Depends on| n417
  n402 -->|Defined by| n417
  n402 -->|Read in| n60
  n402 -->|Depends on| n417
  n403 -->|Defined by| n417
  n403 -->|Read in| n60
  n403 -->|Depends on| n417
  n404 -->|Defined by| n417
  n404 -->|Read in| n60
  n404 -->|Depends on| n417
  n405 -->|Defined by| n417
  n405 -->|Read in| n60
  n405 -->|Depends on| n417
  n406 -->|Defined by| n417
  n406 -->|Read in| n60
  n406 -->|Depends on| n417
  n407 -->|Defined by| n417
  n407 -->|Read in| n60
  n407 -->|Depends on| n417
  n407 -->|Depends on| n416
  n408 -->|Defined by| n417
  n408 -->|Read in| n60
  n408 -->|Depends on| n417
  n409 -->|Defined by| n417
  n409 -->|Read in| n60
  n409 -->|Depends on| n417
  n409 -->|Depends on| n8
  n410 -->|Defined by| n417
  n410 -->|Read in| n60
  n410 -->|Depends on| n417
  n411 -->|Defined by| n417
  n411 -->|Read in| n60
  n411 -->|Depends on| n417
  n412 -->|Defined by| n417
  n412 -->|Read in| n60
  n412 -->|Depends on| n417
  n413 -->|Defined by| n417
  n413 -->|Read in| n60
  n413 -->|Depends on| n417
  n414 -->|Defined by| n417
  n414 -->|Read in| n60
  n414 -->|Depends on| n417
  n414 -->|Depends on| n416
  n415 -->|Defined by| n417
  n415 -->|Read in| n60
  n415 -->|Depends on| n417
  n416 -->|Defined by| n417
  n416 -->|Read in| n60
  n416 -->|Depends on| n417
  n418 -->|Defined by| n417
  n418 -->|Read in| n60
  n418 -->|Depends on| n417
  n419 -->|Serves| n108
  n420 -->|Serves| n108
  n421 -->|Serves| n108
  n422 -->|Serves| n108
  n423 -->|Serves| n108
  n424 -->|Serves| n108
  n425 -->|Serves| n108
  n426 -->|Serves| n108
  n427 -->|Serves| n108
  n428 -->|Serves| n108
  n49 -.->|Refines| n10
  n417 -.->|Refines| n349
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
