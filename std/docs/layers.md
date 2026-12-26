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
    n176["Version 0.59.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n180["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n181["The automatic merge<br/><small>Port</small>"]:::neutral
    n182["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n183["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n184["The branches<br/><small>Port</small>"]:::neutral
    n185["Branches kept in memory<br/><small>Function</small>"]:::held
    n186["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n187["An environment compared with its settings<br/><small>Function</small>"]:::held
    n188["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n189["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n190["Git's branches<br/><small>Implementation</small>"]:::neutral
    n191["Git's command line<br/><small>Standard</small>"]:::neutral
    n192["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n193["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n194["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n195["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n196["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n197["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n198["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n199["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n200["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n201["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n202["A project's history on GitHub<br/><small>Function</small>"]:::held
    n203["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n204["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n205["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n206["Members kept in memory<br/><small>Function</small>"]:::held
    n207["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n208["Merged by a person<br/><small>Function</small>"]:::held
    n209["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n210["Merged when it holds<br/><small>Function</small>"]:::held
    n211["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n212["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n213["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n214["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n215["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n216["The members of a platform<br/><small>Port</small>"]:::neutral
    n217["Pull requests<br/><small>Port</small>"]:::neutral
    n218["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n219["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n220["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n221["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n222["A repository compared with its settings<br/><small>Function</small>"]:::held
    n223["A repository kept in memory<br/><small>Function</small>"]:::held
    n224["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n225["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n226["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n227["The runs of a repository<br/><small>Port</small>"]:::neutral
    n228["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n229["Runs kept in memory<br/><small>Function</small>"]:::held
    n230["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
  end
  subgraph running["Standard library · Running"]
    n231["A clock stopped<br/><small>Function</small>"]:::held
    n232["Serving HTTP<br/><small>Port</small>"]:::neutral
    n233["Lines kept<br/><small>Function</small>"]:::held
    n234["The lines printed<br/><small>Port</small>"]:::neutral
    n235["Printing as it goes<br/><small>Port</small>"]:::neutral
    n236["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n237["The machine's timers<br/><small>Implementation</small>"]:::held
    n238["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n239["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n240["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n241["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n242["A server in memory<br/><small>Function</small>"]:::held
    n243["The server asked<br/><small>Port</small>"]:::neutral
    n244["The standard output<br/><small>Implementation</small>"]:::neutral
    n245["The clock<br/><small>Port</small>"]:::neutral
    n246["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n247["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n248["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n249["The device, in memory<br/><small>Scenario</small>"]:::held
    n250["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n251["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n252["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n253["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n254["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n255["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n256["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n257["In memory<br/><small>Technical choice</small>"]:::held
    n258["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n259["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n260["Members given as decided<br/><small>Scenario</small>"]:::held
    n261["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n262["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n263["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n264["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n265["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n266["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n267["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n268["Merged by a person<br/><small>Environment</small>"]:::neutral
    n269["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n270["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n271["Documents without a format<br/><small>Scenario</small>"]:::held
    n272["Onboarded by role<br/><small>Scenario</small>"]:::held
    n273["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n274["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n275["A pull request opened<br/><small>Scenario</small>"]:::held
    n276["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n277["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n278["Running, in memory<br/><small>Scenario</small>"]:::held
    n279["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n280["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n281["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n282["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n283["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n284["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n285["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n286["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n287["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n288["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n289["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n290["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n291["A site made from its projects<br/><small>Scenario</small>"]:::held
    n292["Test<br/><small>Environment</small>"]:::neutral
    n293["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n294["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n295["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n296["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n297["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n298["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n299["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n300["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n301["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n302["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n303["The next version<br/><small>Shipment</small>"]:::unknown
    n304["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n305["The npm workflow<br/><small>Artefact</small>"]:::held
    n306["On npm<br/><small>Shipment</small>"]:::unknown
    n307["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n308["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n309["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n310["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n311["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n312["Its rules held<br/><small>Obligation</small>"]:::neutral
    n313["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n314["What it states, published<br/><small>Obligation</small>"]:::neutral
    n315["The standard library<br/><small>Artefact</small>"]:::unknown
    n316["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n317["Exit status<br/><small>Standard</small>"]:::neutral
    n318["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n319["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n320["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n321["Node.js events<br/><small>Standard</small>"]:::neutral
    n322["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n323["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n324["npm's command line<br/><small>Standard</small>"]:::neutral
    n325["npm's manifest<br/><small>Standard</small>"]:::neutral
    n326["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n327["Browser<br/><small>Environment</small>"]:::neutral
    n328["commands<br/><small>Package</small>"]:::neutral
    n329["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n330["documents<br/><small>Package</small>"]:::neutral
    n331["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n332["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n333["Local<br/><small>Environment</small>"]:::neutral
    n334["npm<br/><small>Package</small>"]:::neutral
    n335["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n336["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n337["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n338["Positions in a file<br/><small>Standard</small>"]:::neutral
    n339["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n340["JSON formatting<br/><small>Decision</small>"]:::neutral
    n341["Text file<br/><small>Standard</small>"]:::neutral
    n342["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n343["Formats of an answer<br/><small>Port</small>"]:::neutral
    n344["Documents in JSON<br/><small>Function</small>"]:::held
    n345["A browser kept in memory<br/><small>Function</small>"]:::held
    n346["Browser script<br/><small>Port</small>"]:::neutral
    n347["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n348["A command's line, read<br/><small>Function</small>"]:::held
    n349["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n350["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n351["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n352["Project files<br/><small>Port</small>"]:::neutral
    n353["Files kept in memory<br/><small>Function</small>"]:::held
    n354["Files written<br/><small>Port</small>"]:::neutral
    n355["Headless browser<br/><small>Port</small>"]:::neutral
    n356["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n357["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n358["Long options<br/><small>Standard</small>"]:::neutral
    n359["The machine's files<br/><small>Implementation</small>"]:::neutral
    n360["What the machine must also have<br/><small>Port</small>"]:::neutral
    n361["Node's command line<br/><small>Implementation</small>"]:::neutral
    n362["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n363["The sources of each origin<br/><small>Port</small>"]:::neutral
    n364["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n365["Where a package comes from<br/><small>Port</small>"]:::neutral
    n366["Playwright's API<br/><small>Standard</small>"]:::neutral
    n367["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n368["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n369["Playwright<br/><small>Package</small>"]:::held
    n370["Commands of a program<br/><small>Port</small>"]:::neutral
    n371["Programs run<br/><small>Port</small>"]:::neutral
    n372["Programs run in memory<br/><small>Function</small>"]:::held
    n373["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n374["What repairs a project<br/><small>Port</small>"]:::neutral
    n375["The options of every command<br/><small>Decision</small>"]:::neutral
    n376["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n377["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n378["List on several lines<br/><small>Syntax element</small>"]:::held
    n379["Type assertion<br/><small>Syntax element</small>"]:::held
    n380["Assignment<br/><small>Syntax element</small>"]:::held
    n381["Async function of a block<br/><small>Syntax element</small>"]:::held
    n382["Waiting<br/><small>Syntax element</small>"]:::held
    n383["Call<br/><small>Syntax element</small>"]:::held
    n384["Constant<br/><small>Syntax element</small>"]:::held
    n385["Default import<br/><small>Syntax element</small>"]:::held
    n386["Documentation comment<br/><small>Syntax element</small>"]:::held
    n387["Export<br/><small>Syntax element</small>"]:::held
    n388["Condition<br/><small>Syntax element</small>"]:::held
    n389["List on one line<br/><small>Syntax element</small>"]:::held
    n390["Comment<br/><small>Syntax element</small>"]:::held
    n391["Property access<br/><small>Syntax element</small>"]:::held
    n392["Title of a module<br/><small>Syntax element</small>"]:::held
    n393["Import of names<br/><small>Syntax element</small>"]:::held
    n394["Object on several lines<br/><small>Syntax element</small>"]:::held
    n395["Object<br/><small>Syntax element</small>"]:::held
    n396["Object type<br/><small>Syntax element</small>"]:::held
    n397["Optional property access<br/><small>Syntax element</small>"]:::held
    n398["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n399["Group<br/><small>Syntax element</small>"]:::held
    n400["Property<br/><small>Syntax element</small>"]:::held
    n401["Strict inequality<br/><small>Syntax element</small>"]:::held
    n402["Text<br/><small>Syntax element</small>"]:::held
    n403["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n404["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n405["CSSOM View<br/><small>Standard</small>"]:::neutral
    n406["HTTP<br/><small>Standard</small>"]:::neutral
    n407["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n408["Media types<br/><small>Standard</small>"]:::neutral
    n409["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n410["Server-sent events<br/><small>Standard</small>"]:::neutral
    n411["UI events<br/><small>Standard</small>"]:::neutral
    n412["URI<br/><small>Standard</small>"]:::neutral
    n413["Web Audio API<br/><small>Standard</small>"]:::neutral
    n414["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Depends on| n227
  n17 -->|Depends on| n43
  n17 -->|Depends on| n20
  n17 -->|Depends on| n317
  n17 -->|Depends on| n8
  n17 -->|Depends on| n10
  n17 -->|Depends on| n326
  n19 -->|Serves| n105
  n19 -->|Applied by| n21
  n19 -->|Applied by| n26
  n19 -->|Applied by| n23
  n19 -->|Applied by| n27
  n19 -->|Applied by| n79
  n20 -->|Written in| n347
  n21 -->|Depends on| n370
  n22 -->|Serves| n105
  n22 -->|Part of| n21
  n22 -->|For| n6
  n22 -->|Depends on| n30
  n22 -->|Depends on| n352
  n22 -->|Depends on| n371
  n22 -->|Depends on| n197
  n22 -->|Depends on| n20
  n22 -->|Depends on| n317
  n22 -->|Depends on| n326
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n22 -->|Depends on| n8
  n23 -->|Serves| n105
  n23 -->|Part of| n21
  n23 -->|For| n6
  n23 -->|Depends on| n29
  n23 -->|Depends on| n184
  n23 -->|Depends on| n217
  n23 -->|Depends on| n20
  n23 -->|Depends on| n317
  n23 -->|Depends on| n8
  n23 -->|Depends on| n326
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n24 -->|Serves| n105
  n24 -->|Part of| n21
  n24 -->|For| n6
  n24 -->|Depends on| n25
  n24 -->|Depends on| n28
  n24 -->|Depends on| n371
  n24 -->|Depends on| n20
  n24 -->|Depends on| n317
  n24 -->|Depends on| n326
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n26 -->|Serves| n105
  n26 -->|Part of| n21
  n26 -->|For| n6
  n26 -->|Depends on| n29
  n26 -->|Depends on| n184
  n26 -->|Depends on| n217
  n26 -->|Depends on| n212
  n26 -->|Depends on| n20
  n26 -->|Depends on| n317
  n26 -->|Depends on| n8
  n26 -->|Depends on| n326
  n26 -->|Depends on| n10
  n27 -->|Serves| n105
  n27 -->|Part of| n21
  n27 -->|For| n6
  n27 -->|Depends on| n28
  n27 -->|Depends on| n352
  n27 -->|Depends on| n371
  n27 -->|Depends on| n20
  n27 -->|Depends on| n317
  n27 -->|Depends on| n9
  n27 -->|Depends on| n326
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
  n37 -->|Written in| n347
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
  n87 -->|Depends on| n411
  n88 -->|Implements| n96
  n89 -->|Implements| n100
  n89 -->|Depends on| n65
  n89 -->|Depends on| n414
  n90 -->|Implements| n97
  n90 -->|Depends on| n409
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
  n176 -->|Serves| n104
  n176 -->|Serves| n105
  n176 -->|Serves| n106
  n176 -->|Serves| n107
  n176 -->|Serves| n108
  n176 -->|Serves| n109
  n176 -->|Serves| n110
  n176 -->|Serves| n111
  n177 -->|Serves| n106
  n177 -->|Serves| n107
  n177 -->|Serves| n108
  n177 -->|Serves| n109
  n178 -->|Serves| n106
  n178 -->|Serves| n107
  n178 -->|Serves| n108
  n178 -->|Serves| n109
  n179 -->|Serves| n106
  n179 -->|Serves| n107
  n179 -->|Serves| n108
  n179 -->|Serves| n109
  n179 -->|Serves| n110
  n180 -->|Serves| n106
  n180 -->|Serves| n107
  n180 -->|Serves| n108
  n180 -->|Serves| n109
  n180 -->|Serves| n110
  n182 -->|Implements| n181
  n182 -->|Depends on| n192
  n182 -->|Depends on| n199
  n182 -->|Depends on| n211
  n182 -->|Depends on| n319
  n182 -->|Depends on| n321
  n182 -->|Depends on| n317
  n183 -->|Implements| n181
  n183 -->|Depends on| n192
  n183 -->|Depends on| n199
  n183 -->|Depends on| n198
  n183 -->|Depends on| n319
  n183 -->|Depends on| n321
  n183 -->|Depends on| n317
  n183 -->|Depends on| n10
  n185 -->|Serves| n108
  n185 -->|Implements| n184
  n185 -->|Implements| n186
  n187 -->|Serves| n108
  n187 -->|Depends on| n188
  n188 -->|Serves| n108
  n190 -->|Implements| n184
  n190 -->|Depends on| n191
  n190 -->|Depends on| n319
  n190 -->|Depends on| n321
  n190 -->|Depends on| n317
  n190 -->|Depends on| n10
  n190 -->|Depends on| n341
  n191 -->|Serves| n106
  n192 -->|Serves| n106
  n193 -->|Implements| n217
  n193 -->|Depends on| n199
  n193 -->|Depends on| n198
  n193 -->|Depends on| n319
  n193 -->|Depends on| n321
  n193 -->|Depends on| n317
  n193 -->|Depends on| n10
  n193 -->|Depends on| n11
  n193 -->|Depends on| n181
  n194 -->|Implements| n221
  n194 -->|Depends on| n199
  n194 -->|Depends on| n222
  n194 -->|Depends on| n220
  n194 -->|Depends on| n69
  n194 -->|Depends on| n319
  n194 -->|Depends on| n321
  n194 -->|Depends on| n317
  n194 -->|Depends on| n211
  n194 -->|Depends on| n8
  n194 -->|Depends on| n10
  n194 -->|Depends on| n11
  n195 -->|Implements| n227
  n195 -->|Depends on| n201
  n195 -->|Depends on| n200
  n195 -->|Depends on| n189
  n195 -->|Depends on| n16
  n195 -->|Depends on| n319
  n195 -->|Depends on| n321
  n195 -->|Depends on| n317
  n195 -->|Depends on| n320
  n195 -->|Depends on| n10
  n196 -->|Serves| n106
  n197 -->|Serves| n106
  n198 -->|Serves| n106
  n199 -->|Serves| n106
  n200 -->|Serves| n106
  n201 -->|Serves| n106
  n202 -->|Serves| n108
  n202 -->|Implements| n351
  n202 -->|Depends on| n214
  n202 -->|Depends on| n196
  n203 -->|Serves| n108
  n203 -->|Applied by| n351
  n203 -->|Applied by| n214
  n203 -->|Applied by| n202
  n204 -->|Serves| n108
  n205 -->|Serves| n108
  n206 -->|Serves| n108
  n206 -->|Implements| n216
  n206 -->|Implements| n207
  n206 -->|Depends on| n215
  n208 -->|Serves| n108
  n208 -->|Implements| n212
  n209 -->|Serves| n108
  n209 -->|Implements| n212
  n209 -->|Depends on| n8
  n210 -->|Serves| n108
  n210 -->|Implements| n212
  n211 -->|Serves| n106
  n213 -->|Serves| n108
  n213 -->|Applied by| n212
  n213 -->|Applied by| n208
  n213 -->|Applied by| n210
  n213 -->|Applied by| n209
  n218 -->|Serves| n108
  n218 -->|Implements| n217
  n218 -->|Implements| n219
  n218 -->|Depends on| n199
  n218 -->|Depends on| n198
  n218 -->|Depends on| n10
  n222 -->|Serves| n108
  n222 -->|Depends on| n225
  n223 -->|Serves| n108
  n223 -->|Implements| n221
  n223 -->|Implements| n224
  n225 -->|Serves| n108
  n226 -->|Serves| n108
  n226 -->|Applied by| n211
  n226 -->|Applied by| n225
  n226 -->|Applied by| n222
  n226 -->|Applied by| n188
  n226 -->|Applied by| n187
  n226 -->|Applied by| n204
  n226 -->|Applied by| n221
  n226 -->|Applied by| n194
  n226 -->|Applied by| n224
  n226 -->|Applied by| n223
  n228 -->|Serves| n108
  n228 -->|Applied by| n189
  n228 -->|Applied by| n227
  n228 -->|Applied by| n195
  n228 -->|Applied by| n230
  n228 -->|Applied by| n229
  n229 -->|Serves| n108
  n229 -->|Implements| n227
  n229 -->|Implements| n230
  n231 -->|Serves| n108
  n231 -->|Implements| n245
  n231 -->|Depends on| n241
  n233 -->|Serves| n108
  n233 -->|Implements| n235
  n233 -->|Implements| n234
  n236 -->|Implements| n245
  n237 -->|Implements| n246
  n238 -->|Implements| n232
  n239 -->|Serves| n108
  n239 -->|Applied by| n245
  n239 -->|Applied by| n246
  n239 -->|Applied by| n232
  n239 -->|Applied by| n235
  n239 -->|Applied by| n236
  n239 -->|Applied by| n237
  n239 -->|Applied by| n238
  n239 -->|Applied by| n244
  n239 -->|Applied by| n231
  n239 -->|Applied by| n242
  n239 -->|Applied by| n233
  n240 -->|Written in| n347
  n242 -->|Serves| n108
  n242 -->|Implements| n232
  n242 -->|Implements| n243
  n242 -->|Depends on| n321
  n242 -->|Depends on| n406
  n242 -->|Depends on| n10
  n242 -->|Depends on| n240
  n244 -->|Implements| n235
  n247 -->|Chooses| n208
  n247 -->|In| n268
  n247 -->|Follows| n82
  n247 -->|Serves| n108
  n248 -->|Verifies| n2
  n248 -->|In| n292
  n248 -->|Depends on| n5
  n248 -->|Depends on| n283
  n248 -->|Depends on| n281
  n249 -->|Verifies| n94
  n249 -->|Verifies| n103
  n249 -->|Verifies| n84
  n249 -->|Verifies| n93
  n249 -->|In| n292
  n249 -->|Depends on| n96
  n249 -->|Depends on| n100
  n249 -->|Depends on| n99
  n249 -->|Depends on| n97
  n249 -->|Depends on| n98
  n249 -->|Depends on| n83
  n249 -->|Depends on| n102
  n249 -->|Depends on| n283
  n249 -->|Depends on| n8
  n249 -->|Depends on| n281
  n250 -->|Verifies| n15
  n250 -->|In| n292
  n250 -->|Depends on| n15
  n250 -->|Depends on| n283
  n250 -->|Depends on| n8
  n250 -->|Depends on| n281
  n251 -->|Serves| n108
  n251 -->|Applied by| n247
  n251 -->|Applied by| n296
  n252 -->|Verifies| n223
  n252 -->|Verifies| n187
  n252 -->|In| n292
  n252 -->|Depends on| n221
  n252 -->|Depends on| n224
  n252 -->|Depends on| n187
  n252 -->|Depends on| n283
  n252 -->|Depends on| n281
  n252 -->|Depends on| n8
  n253 -->|Chooses| n344
  n253 -->|In| n292
  n253 -->|Follows| n80
  n253 -->|Serves| n108
  n254 -->|Chooses| n202
  n254 -->|In| n292
  n254 -->|Follows| n80
  n254 -->|Serves| n108
  n255 -->|Verifies| n202
  n255 -->|Verifies| n286
  n255 -->|In| n292
  n255 -->|Depends on| n351
  n255 -->|Depends on| n283
  n255 -->|Depends on| n281
  n256 -->|Serves| n108
  n256 -->|Applied by| n257
  n256 -->|Applied by| n294
  n256 -->|Applied by| n289
  n256 -->|Applied by| n276
  n256 -->|Applied by| n253
  n256 -->|Applied by| n254
  n257 -->|Chooses| n94
  n257 -->|Chooses| n103
  n257 -->|Chooses| n84
  n257 -->|Chooses| n93
  n257 -->|Chooses| n353
  n257 -->|Chooses| n345
  n257 -->|Chooses| n223
  n257 -->|Chooses| n185
  n257 -->|Chooses| n218
  n257 -->|Chooses| n372
  n257 -->|Chooses| n231
  n257 -->|Chooses| n242
  n257 -->|Chooses| n233
  n257 -->|Chooses| n229
  n257 -->|Chooses| n38
  n257 -->|Chooses| n2
  n257 -->|Chooses| n209
  n257 -->|In| n292
  n257 -->|Follows| n82
  n257 -->|Serves| n108
  n258 -->|Verifies| n46
  n258 -->|In| n292
  n258 -->|Depends on| n41
  n258 -->|Depends on| n56
  n258 -->|Depends on| n55
  n258 -->|Depends on| n58
  n258 -->|Depends on| n8
  n258 -->|Depends on| n283
  n258 -->|Depends on| n281
  n259 -->|Verifies| n349
  n259 -->|Verifies| n348
  n259 -->|Verifies| n344
  n259 -->|In| n292
  n259 -->|Depends on| n349
  n259 -->|Depends on| n348
  n259 -->|Depends on| n282
  n259 -->|Depends on| n340
  n259 -->|Depends on| n358
  n259 -->|Depends on| n375
  n259 -->|Depends on| n317
  n259 -->|Depends on| n357
  n259 -->|Depends on| n281
  n259 -->|Depends on| n8
  n260 -->|Verifies| n205
  n260 -->|Verifies| n206
  n260 -->|In| n292
  n260 -->|Depends on| n216
  n260 -->|Depends on| n207
  n260 -->|Depends on| n205
  n260 -->|Depends on| n263
  n260 -->|Depends on| n281
  n260 -->|Depends on| n8
  n261 -->|Chooses| n206
  n261 -->|In| n292
  n261 -->|Follows| n80
  n261 -->|Serves| n108
  n262 -->|Serves| n108
  n262 -->|Applied by| n261
  n264 -->|Verifies| n208
  n264 -->|In| n268
  n264 -->|Depends on| n212
  n264 -->|Depends on| n270
  n264 -->|Depends on| n269
  n265 -->|Verifies| n23
  n265 -->|Verifies| n26
  n265 -->|Verifies| n185
  n265 -->|Verifies| n218
  n265 -->|Verifies| n288
  n265 -->|In| n292
  n265 -->|Depends on| n26
  n265 -->|Depends on| n23
  n265 -->|Depends on| n186
  n265 -->|Depends on| n219
  n265 -->|Depends on| n217
  n265 -->|Depends on| n283
  n265 -->|Depends on| n20
  n265 -->|Depends on| n281
  n265 -->|Depends on| n8
  n265 -->|Depends on| n317
  n266 -->|Verifies| n209
  n266 -->|In| n292
  n266 -->|Depends on| n212
  n266 -->|Depends on| n270
  n266 -->|Depends on| n269
  n267 -->|Verifies| n210
  n267 -->|In| n295
  n267 -->|Depends on| n212
  n267 -->|Depends on| n270
  n267 -->|Depends on| n269
  n269 -->|Written in| n284
  n271 -->|Verifies| n349
  n271 -->|Verifies| n348
  n271 -->|In| n297
  n271 -->|Depends on| n349
  n271 -->|Depends on| n282
  n271 -->|Depends on| n317
  n271 -->|Depends on| n357
  n271 -->|Depends on| n281
  n272 -->|Verifies| n24
  n272 -->|Verifies| n285
  n272 -->|Verifies| n372
  n272 -->|In| n292
  n272 -->|Depends on| n24
  n272 -->|Depends on| n373
  n272 -->|Depends on| n273
  n272 -->|Depends on| n283
  n272 -->|Depends on| n20
  n272 -->|Depends on| n281
  n272 -->|Depends on| n317
  n272 -->|Depends on| n326
  n272 -->|Depends on| n8
  n274 -->|Verifies| n27
  n274 -->|Verifies| n372
  n274 -->|Verifies| n287
  n274 -->|In| n292
  n274 -->|Depends on| n27
  n274 -->|Depends on| n352
  n274 -->|Depends on| n373
  n274 -->|Depends on| n283
  n274 -->|Depends on| n20
  n274 -->|Depends on| n281
  n274 -->|Depends on| n8
  n274 -->|Depends on| n9
  n274 -->|Depends on| n317
  n275 -->|Verifies| n26
  n275 -->|Verifies| n185
  n275 -->|Verifies| n218
  n275 -->|Verifies| n288
  n275 -->|In| n292
  n275 -->|Depends on| n26
  n275 -->|Depends on| n186
  n275 -->|Depends on| n219
  n275 -->|Depends on| n283
  n275 -->|Depends on| n20
  n275 -->|Depends on| n281
  n275 -->|Depends on| n8
  n275 -->|Depends on| n317
  n276 -->|Chooses| n46
  n276 -->|In| n292
  n276 -->|Follows| n77
  n276 -->|Serves| n108
  n277 -->|Verifies| n223
  n277 -->|Verifies| n222
  n277 -->|In| n292
  n277 -->|Depends on| n221
  n277 -->|Depends on| n224
  n277 -->|Depends on| n222
  n277 -->|Depends on| n283
  n277 -->|Depends on| n281
  n277 -->|Depends on| n8
  n278 -->|Verifies| n231
  n278 -->|Verifies| n242
  n278 -->|Verifies| n233
  n278 -->|Verifies| n237
  n278 -->|In| n292
  n278 -->|Depends on| n245
  n278 -->|Depends on| n241
  n278 -->|Depends on| n232
  n278 -->|Depends on| n243
  n278 -->|Depends on| n246
  n278 -->|Depends on| n235
  n278 -->|Depends on| n234
  n278 -->|Depends on| n321
  n278 -->|Depends on| n10
  n278 -->|Depends on| n283
  n278 -->|Depends on| n281
  n279 -->|Verifies| n17
  n279 -->|Verifies| n229
  n279 -->|Verifies| n38
  n279 -->|Verifies| n280
  n279 -->|In| n292
  n279 -->|Depends on| n17
  n279 -->|Depends on| n230
  n279 -->|Depends on| n40
  n279 -->|Depends on| n283
  n279 -->|Depends on| n20
  n279 -->|Depends on| n281
  n279 -->|Depends on| n8
  n279 -->|Depends on| n10
  n279 -->|Depends on| n317
  n279 -->|Depends on| n326
  n280 -->|Serves| n108
  n280 -->|Implements| n18
  n280 -->|Depends on| n283
  n281 -->|Written in| n284
  n285 -->|Serves| n108
  n285 -->|Implements| n25
  n285 -->|Depends on| n273
  n286 -->|Serves| n108
  n286 -->|Implements| n214
  n286 -->|Depends on| n283
  n287 -->|Serves| n108
  n287 -->|Implements| n28
  n287 -->|Depends on| n283
  n288 -->|Serves| n108
  n288 -->|Implements| n29
  n288 -->|Depends on| n283
  n289 -->|Chooses| n288
  n289 -->|Chooses| n287
  n289 -->|Chooses| n280
  n289 -->|Chooses| n290
  n289 -->|Chooses| n286
  n289 -->|Chooses| n285
  n289 -->|In| n292
  n289 -->|Follows| n82
  n289 -->|Serves| n108
  n290 -->|Serves| n108
  n290 -->|Implements| n30
  n290 -->|Depends on| n283
  n291 -->|Verifies| n22
  n291 -->|Verifies| n372
  n291 -->|Verifies| n353
  n291 -->|Verifies| n290
  n291 -->|In| n292
  n291 -->|Depends on| n22
  n291 -->|Depends on| n352
  n291 -->|Depends on| n354
  n291 -->|Depends on| n373
  n291 -->|Depends on| n283
  n291 -->|Depends on| n20
  n291 -->|Depends on| n281
  n291 -->|Depends on| n317
  n293 -->|Verifies| n353
  n293 -->|Verifies| n345
  n293 -->|In| n292
  n293 -->|Depends on| n352
  n293 -->|Depends on| n354
  n293 -->|Depends on| n355
  n293 -->|Depends on| n346
  n293 -->|Depends on| n283
  n293 -->|Depends on| n281
  n293 -->|Depends on| n10
  n293 -->|Depends on| n8
  n294 -->|Chooses| n237
  n294 -->|In| n292
  n294 -->|Follows| n77
  n294 -->|Serves| n108
  n296 -->|Chooses| n210
  n296 -->|In| n295
  n296 -->|Follows| n82
  n296 -->|Serves| n108
  n298 -->|Serves| n111
  n299 -->|Serves| n111
  n300 -->|Serves| n111
  n301 -->|Serves| n111
  n302 -->|Serves| n111
  n302 -->|Applied by| n307
  n303 -->|Ships| n315
  n303 -->|Follows the policy| n316
  n305 -->|Runs elsewhere| n306
  n305 -->|Its writer's settings| n304
  n306 -->|Ships| n315
  n306 -->|Programs assembled for| n333
  n307 -->|Chooses| n209
  n307 -->|In| n333
  n307 -->|Follows| n82
  n308 -->|Serves| n111
  n310 -->|Runs elsewhere| n303
  n310 -->|Its writer's settings| n309
  n311 -->|Serves| n111
  n312 -->|Serves| n111
  n313 -->|Ships| n310
  n313 -->|Ships| n305
  n314 -->|Serves| n111
  n316 -->|Its obligations| n301
  n316 -->|Its obligations| n311
  n316 -->|Its obligations| n300
  n316 -->|Its obligations| n312
  n316 -->|Its obligations| n308
  n316 -->|Its obligations| n298
  n316 -->|Its obligations| n299
  n316 -->|Its obligations| n314
  n317 -->|Serves| n106
  n318 -->|Serves| n106
  n319 -->|Serves| n106
  n320 -->|Serves| n106
  n321 -->|Serves| n106
  n322 -->|Serves| n106
  n323 -->|Serves| n106
  n324 -->|Serves| n106
  n325 -->|Serves| n106
  n326 -->|Serves| n106
  n328 -->|Serves| n108
  n329 -->|Chooses| n344
  n329 -->|Chooses| n350
  n329 -->|Chooses| n44
  n329 -->|Chooses| n359
  n329 -->|Chooses| n236
  n329 -->|Chooses| n237
  n329 -->|Chooses| n238
  n329 -->|Chooses| n244
  n329 -->|Chooses| n46
  n329 -->|In| n333
  n330 -->|Serves| n108
  n331 -->|Serves| n108
  n331 -->|Applied by| n332
  n332 -->|In| n292
  n332 -->|Follows| n82
  n332 -->|Serves| n108
  n334 -->|Serves| n108
  n335 -->|Chooses| n87
  n335 -->|In| n327
  n336 -->|Chooses| n195
  n336 -->|In| n333
  n337 -->|Serves| n108
  n337 -->|Applied by| n329
  n337 -->|Applied by| n335
  n337 -->|Applied by| n336
  n338 -->|Serves| n106
  n339 -->|Serves| n106
  n341 -->|Serves| n106
  n342 -->|Serves| n106
  n344 -->|Serves| n108
  n344 -->|Implements| n343
  n344 -->|Depends on| n408
  n344 -->|Depends on| n340
  n344 -->|Depends on| n8
  n345 -->|Implements| n355
  n345 -->|Implements| n346
  n345 -->|Depends on| n8
  n348 -->|Serves| n108
  n348 -->|Depends on| n358
  n348 -->|Depends on| n375
  n348 -->|Depends on| n9
  n348 -->|Depends on| n8
  n349 -->|Serves| n108
  n349 -->|Depends on| n348
  n349 -->|Depends on| n343
  n349 -->|Depends on| n358
  n349 -->|Depends on| n375
  n349 -->|Depends on| n317
  n349 -->|Depends on| n11
  n349 -->|Depends on| n9
  n349 -->|Depends on| n357
  n350 -->|Implements| n370
  n350 -->|Depends on| n317
  n350 -->|Depends on| n349
  n353 -->|Implements| n352
  n353 -->|Implements| n354
  n353 -->|Depends on| n15
  n353 -->|Depends on| n10
  n357 -->|Written in| n347
  n358 -->|Serves| n106
  n359 -->|Implements| n352
  n359 -->|Depends on| n16
  n359 -->|Depends on| n320
  n361 -->|Implements| n370
  n361 -->|Depends on| n318
  n361 -->|Depends on| n317
  n361 -->|Depends on| n11
  n361 -->|Depends on| n349
  n362 -->|Implements| n371
  n362 -->|Depends on| n319
  n362 -->|Depends on| n321
  n362 -->|Depends on| n317
  n362 -->|Depends on| n326
  n364 -->|Serves| n108
  n366 -->|Serves| n106
  n367 -->|Implements| n355
  n367 -->|Uses| n369
  n367 -->|Depends on| n356
  n367 -->|Depends on| n366
  n367 -->|Depends on| n8
  n367 -->|Depends on| n69
  n368 -->|Implements| n360
  n368 -->|Uses| n369
  n368 -->|Depends on| n377
  n372 -->|Serves| n108
  n372 -->|Implements| n371
  n372 -->|Implements| n373
  n372 -->|Depends on| n317
  n372 -->|Depends on| n352
  n376 -->|Serves| n108
  n376 -->|Applied by| n370
  n376 -->|Applied by| n361
  n376 -->|Applied by| n350
  n376 -->|Applied by| n360
  n376 -->|Applied by| n368
  n376 -->|Applied by| n374
  n376 -->|Applied by| n352
  n376 -->|Applied by| n354
  n376 -->|Applied by| n359
  n376 -->|Applied by| n353
  n376 -->|Applied by| n355
  n376 -->|Applied by| n367
  n376 -->|Applied by| n346
  n376 -->|Applied by| n345
  n376 -->|Applied by| n365
  n377 -->|Written in| n347
  n378 -->|Defined by| n403
  n378 -->|Read in| n58
  n378 -->|Depends on| n403
  n379 -->|Defined by| n403
  n379 -->|Read in| n58
  n379 -->|Depends on| n403
  n380 -->|Defined by| n403
  n380 -->|Read in| n58
  n380 -->|Depends on| n403
  n381 -->|Defined by| n403
  n381 -->|Read in| n58
  n381 -->|Depends on| n403
  n382 -->|Defined by| n403
  n382 -->|Read in| n58
  n382 -->|Depends on| n403
  n383 -->|Defined by| n403
  n383 -->|Read in| n58
  n383 -->|Depends on| n403
  n384 -->|Defined by| n403
  n384 -->|Read in| n58
  n384 -->|Depends on| n403
  n385 -->|Defined by| n403
  n385 -->|Read in| n58
  n385 -->|Depends on| n403
  n385 -->|Depends on| n402
  n386 -->|Defined by| n403
  n386 -->|Read in| n58
  n386 -->|Depends on| n403
  n387 -->|Defined by| n403
  n387 -->|Read in| n58
  n387 -->|Depends on| n403
  n388 -->|Defined by| n403
  n388 -->|Read in| n58
  n388 -->|Depends on| n403
  n389 -->|Defined by| n403
  n389 -->|Read in| n58
  n389 -->|Depends on| n403
  n390 -->|Defined by| n403
  n390 -->|Read in| n58
  n390 -->|Depends on| n403
  n391 -->|Defined by| n403
  n391 -->|Read in| n58
  n391 -->|Depends on| n403
  n392 -->|Defined by| n403
  n392 -->|Read in| n58
  n392 -->|Depends on| n403
  n393 -->|Defined by| n403
  n393 -->|Read in| n58
  n393 -->|Depends on| n403
  n393 -->|Depends on| n402
  n394 -->|Defined by| n403
  n394 -->|Read in| n58
  n394 -->|Depends on| n403
  n395 -->|Defined by| n403
  n395 -->|Read in| n58
  n395 -->|Depends on| n403
  n395 -->|Depends on| n8
  n396 -->|Defined by| n403
  n396 -->|Read in| n58
  n396 -->|Depends on| n403
  n397 -->|Defined by| n403
  n397 -->|Read in| n58
  n397 -->|Depends on| n403
  n398 -->|Defined by| n403
  n398 -->|Read in| n58
  n398 -->|Depends on| n403
  n399 -->|Defined by| n403
  n399 -->|Read in| n58
  n399 -->|Depends on| n403
  n400 -->|Defined by| n403
  n400 -->|Read in| n58
  n400 -->|Depends on| n403
  n400 -->|Depends on| n402
  n401 -->|Defined by| n403
  n401 -->|Read in| n58
  n401 -->|Depends on| n403
  n402 -->|Defined by| n403
  n402 -->|Read in| n58
  n402 -->|Depends on| n403
  n404 -->|Defined by| n403
  n404 -->|Read in| n58
  n404 -->|Depends on| n403
  n405 -->|Serves| n106
  n406 -->|Serves| n106
  n407 -->|Serves| n106
  n408 -->|Serves| n106
  n409 -->|Serves| n106
  n410 -->|Serves| n106
  n411 -->|Serves| n106
  n412 -->|Serves| n106
  n413 -->|Serves| n106
  n414 -->|Serves| n106
  n47 -.->|Refines| n10
  n403 -.->|Refines| n341
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
