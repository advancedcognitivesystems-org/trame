# Layers

*The graph in force on 29 December 2026, ordered by distance to the goals.*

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
    n22["A handle as a name<br/><small>Standard</small>"]:::neutral
    n23["Join<br/><small>Entry point</small>"]:::held
    n24["A person joins act by act<br/><small>Architecture decision</small>"]:::held
    n25["How a project joins its people<br/><small>Port</small>"]:::neutral
    n26["The library's commands<br/><small>Component</small>"]:::neutral
    n27["Make the repository's site<br/><small>Entry point</small>"]:::held
    n28["Merge a pull request<br/><small>Entry point</small>"]:::held
    n29["Onboard<br/><small>Entry point</small>"]:::held
    n30["The onboarding is the graph's<br/><small>Architecture decision</small>"]:::held
    n31["How a project onboards<br/><small>Port</small>"]:::neutral
    n32["Open a pull request<br/><small>Entry point</small>"]:::held
    n33["Propagate<br/><small>Entry point</small>"]:::held
    n34["How a version is carried<br/><small>Port</small>"]:::neutral
    n35["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n36["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n37["ECMAScript<br/><small>Standard</small>"]:::neutral
    n38["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n39["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n40["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n41["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n42["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n43["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n44["Evidence kept in memory<br/><small>Function</small>"]:::held
    n45["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n46["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n47["Reading a language<br/><small>Port</small>"]:::neutral
    n48["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n49["The project's evidence<br/><small>Port</small>"]:::neutral
    n50["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n51["The project of a scenario<br/><small>Port</small>"]:::neutral
    n52["Read by the engine<br/><small>Implementation</small>"]:::held
    n53["Trame references<br/><small>Standard</small>"]:::neutral
    n54["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n55["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n56["CSS<br/><small>Standard</small>"]:::neutral
    n57["HTML<br/><small>Standard</small>"]:::neutral
    n58["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n59["Bash scripts<br/><small>Standard</small>"]:::neutral
    n60["Bash<br/><small>Language</small>"]:::held
    n61["CSS style sheets<br/><small>Language</small>"]:::held
    n62["HTML markup<br/><small>Language</small>"]:::held
    n63["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n64["TypeScript<br/><small>Language</small>"]:::held
    n65["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n66["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n67["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n68["YAML<br/><small>Standard</small>"]:::neutral
    n69["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n70["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n71["Language tags<br/><small>Standard</small>"]:::neutral
    n72["Ratio<br/><small>Quantity</small>"]:::neutral
    n73["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n74["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n75["Time<br/><small>Quantity</small>"]:::neutral
    n76["Units of measure<br/><small>Standard</small>"]:::neutral
    n77["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n78["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n79["The judgment<br/><small>Package</small>"]:::neutral
    n80["Trame<br/><small>Package</small>"]:::neutral
    n81["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n82["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n83["Adapter<br/><small>Design pattern</small>"]:::held
    n84["Bridge<br/><small>Design pattern</small>"]:::held
    n85["Command<br/><small>Design pattern</small>"]:::held
    n86["Plugin<br/><small>Design pattern</small>"]:::held
    n87["Repository<br/><small>Design pattern</small>"]:::neutral
    n88["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n89["Animation frames<br/><small>Port</small>"]:::neutral
    n90["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n91["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n92["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n93["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n94["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n95["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n96["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n97["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n98["Languages of the device<br/><small>Port</small>"]:::neutral
    n99["Frames turned by hand<br/><small>Function</small>"]:::held
    n100["Preferences kept in memory<br/><small>Function</small>"]:::held
    n101["Loading of a page<br/><small>Port</small>"]:::neutral
    n102["Preferences<br/><small>Port</small>"]:::neutral
    n103["Screen kept awake<br/><small>Port</small>"]:::neutral
    n104["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n105["What was said<br/><small>Port</small>"]:::neutral
    n106["Speech<br/><small>Port</small>"]:::neutral
    n107["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n108["Time turned by hand<br/><small>Port</small>"]:::neutral
    n109["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n110["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n111["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n112["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n113["Known designs, named<br/><small>Goal</small>"]:::neutral
    n114["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n115["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n116["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n117["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n118["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n122["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n130["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n135["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n136["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n137["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n138["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n146["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n155["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n159["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n163["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n169["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n180["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n181["Version 0.58.0<br/><small>Release</small>"]:::neutral
    n182["Version 0.59.0<br/><small>Release</small>"]:::neutral
    n183["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n184["Version 0.60.0<br/><small>Release</small>"]:::neutral
    n185["Version 0.61.0<br/><small>Release</small>"]:::neutral
    n186["Version 0.62.0<br/><small>Release</small>"]:::neutral
    n187["Version 0.63.0<br/><small>Release</small>"]:::neutral
    n188["Version 0.64.0<br/><small>Release</small>"]:::neutral
    n189["Version 0.65.0<br/><small>Release</small>"]:::neutral
    n190["Version 0.66.0<br/><small>Release</small>"]:::neutral
    n191["Version 0.67.0<br/><small>Release</small>"]:::neutral
    n192["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n193["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n194["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n195["A person's access judged<br/><small>Function</small>"]:::held
    n196["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n197["The automatic merge<br/><small>Port</small>"]:::neutral
    n198["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n199["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n200["The branches<br/><small>Port</small>"]:::neutral
    n201["Branches kept in memory<br/><small>Function</small>"]:::held
    n202["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n203["The commits<br/><small>Port</small>"]:::neutral
    n204["Commits kept in memory<br/><small>Function</small>"]:::held
    n205["The commits a scenario keeps.<br/><small>Port</small>"]:::neutral
    n206["What a person declares, committed<br/><small>Architecture decision</small>"]:::held
    n207["An environment compared with its settings<br/><small>Function</small>"]:::held
    n208["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n209["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n210["Git's branches<br/><small>Implementation</small>"]:::neutral
    n211["Commits by git's command line<br/><small>Implementation</small>"]:::neutral
    n212["Git's command line<br/><small>Standard</small>"]:::neutral
    n213["Git's commits<br/><small>Standard</small>"]:::neutral
    n214["Git's configuration of the workspace<br/><small>Implementation</small>"]:::neutral
    n215["Git's configuration, read<br/><small>Standard</small>"]:::neutral
    n216["Git's configuration written in the repository<br/><small>Implementation</small>"]:::neutral
    n217["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n218["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n219["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n220["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n221["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n222["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n223["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n224["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n225["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n226["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n227["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n228["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n229["Git's settings in memory<br/><small>Function</small>"]:::held
    n230["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n231["Git's settings, given where the person works<br/><small>Port</small>"]:::neutral
    n232["A project's history on GitHub<br/><small>Function</small>"]:::held
    n233["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n234["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n235["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n236["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n237["Members kept in memory<br/><small>Function</small>"]:::held
    n238["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n239["Merged by a person<br/><small>Function</small>"]:::held
    n240["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n241["Merged when it holds<br/><small>Function</small>"]:::held
    n242["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n243["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n244["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n245["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n246["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n247["The members of a platform<br/><small>Port</small>"]:::neutral
    n248["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n249["The modes of a person's own files<br/><small>Standard</small>"]:::neutral
    n250["Pull requests<br/><small>Port</small>"]:::neutral
    n251["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n252["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n253["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n254["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n255["A repository compared with its settings<br/><small>Function</small>"]:::held
    n256["A repository kept in memory<br/><small>Function</small>"]:::held
    n257["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n258["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n259["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n260["The runs of a repository<br/><small>Port</small>"]:::neutral
    n261["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n262["Runs kept in memory<br/><small>Function</small>"]:::held
    n263["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n264["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n265["The files tokens live in, on the machine<br/><small>Implementation</small>"]:::neutral
    n266["A token's file, prepared<br/><small>Function</small>"]:::held
    n267["The files tokens live in<br/><small>Port</small>"]:::neutral
    n268["The files tokens live in, in memory<br/><small>Function</small>"]:::held
    n269["The token files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n270["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n271["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n272["Where a token lives<br/><small>Port</small>"]:::neutral
    n273["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
    n274["A token typed where it lives<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n275["A clock stopped<br/><small>Function</small>"]:::held
    n276["Serving HTTP<br/><small>Port</small>"]:::neutral
    n277["Lines kept<br/><small>Function</small>"]:::held
    n278["The lines printed<br/><small>Port</small>"]:::neutral
    n279["Printing as it goes<br/><small>Port</small>"]:::neutral
    n280["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n281["The machine's timers<br/><small>Implementation</small>"]:::held
    n282["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n283["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n284["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n285["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n286["A server in memory<br/><small>Function</small>"]:::held
    n287["The server asked<br/><small>Port</small>"]:::neutral
    n288["The standard output<br/><small>Implementation</small>"]:::neutral
    n289["The clock<br/><small>Port</small>"]:::neutral
    n290["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n291["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n292["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n293["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n294["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n295["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n296["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n297["The device, in memory<br/><small>Scenario</small>"]:::held
    n298["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n299["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n300["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n301["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n302["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n303["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n304["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n305["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n306["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n307["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n308["In memory<br/><small>Technical choice</small>"]:::held
    n309["What the scenario of join checks<br/><small>Message catalog</small>"]:::neutral
    n310["Joined act by act<br/><small>Scenario</small>"]:::held
    n311["Who joins, and what they lack<br/><small>Decision</small>"]:::neutral
    n312["How the scenarios join a person<br/><small>Decision</small>"]:::neutral
    n313["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n314["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n315["Members given as decided<br/><small>Scenario</small>"]:::held
    n316["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n317["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n318["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n319["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n320["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n321["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n322["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n323["Merged by a person<br/><small>Environment</small>"]:::neutral
    n324["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n325["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n326["Documents without a format<br/><small>Scenario</small>"]:::held
    n327["Onboarded by role<br/><small>Scenario</small>"]:::held
    n328["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n329["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n330["What join prepares, in the scenarios<br/><small>Technical choice</small>"]:::held
    n331["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n332["A pull request opened<br/><small>Scenario</small>"]:::held
    n333["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n334["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n335["Running, in memory<br/><small>Scenario</small>"]:::held
    n336["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n337["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n338["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n339["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n340["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n341["The joining of the scenarios<br/><small>Function</small>"]:::held
    n342["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n343["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n344["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n345["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n346["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n347["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n348["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n349["A site made from its projects<br/><small>Scenario</small>"]:::held
    n350["Test<br/><small>Environment</small>"]:::neutral
    n351["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n352["What the scenario of a token's file checks<br/><small>Message catalog</small>"]:::neutral
    n353["A person's tokens, on a new machine<br/><small>Decision</small>"]:::neutral
    n354["A token typed where it lives<br/><small>Scenario</small>"]:::held
    n355["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n356["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n357["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n358["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n359["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n360["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n361["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n362["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n363["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n364["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n365["The next version<br/><small>Shipment</small>"]:::unknown
    n366["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n367["The npm workflow<br/><small>Artefact</small>"]:::held
    n368["On npm<br/><small>Shipment</small>"]:::unknown
    n369["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n370["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n371["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n372["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n373["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n374["Its rules held<br/><small>Obligation</small>"]:::neutral
    n375["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n376["What it states, published<br/><small>Obligation</small>"]:::neutral
    n377["The standard library<br/><small>Artefact</small>"]:::unknown
    n378["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n379["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n380["Exit status<br/><small>Standard</small>"]:::neutral
    n381["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n382["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n383["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n384["Node.js events<br/><small>Standard</small>"]:::neutral
    n385["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n386["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n387["npm's command line<br/><small>Standard</small>"]:::neutral
    n388["npm's manifest<br/><small>Standard</small>"]:::neutral
    n389["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n390["Browser<br/><small>Environment</small>"]:::neutral
    n391["commands<br/><small>Package</small>"]:::neutral
    n392["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n393["documents<br/><small>Package</small>"]:::neutral
    n394["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n395["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n396["Local<br/><small>Environment</small>"]:::neutral
    n397["npm<br/><small>Package</small>"]:::neutral
    n398["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n399["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n400["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n401["Positions in a file<br/><small>Standard</small>"]:::neutral
    n402["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n403["JSON formatting<br/><small>Decision</small>"]:::neutral
    n404["Text file<br/><small>Standard</small>"]:::neutral
    n405["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n406["Formats of an answer<br/><small>Port</small>"]:::neutral
    n407["Documents in JSON<br/><small>Function</small>"]:::held
    n408["A browser kept in memory<br/><small>Function</small>"]:::held
    n409["Browser script<br/><small>Port</small>"]:::neutral
    n410["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n411["A command's line, read<br/><small>Function</small>"]:::held
    n412["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n413["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n414["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n415["Project files<br/><small>Port</small>"]:::neutral
    n416["Files kept in memory<br/><small>Function</small>"]:::held
    n417["Files written<br/><small>Port</small>"]:::neutral
    n418["Headless browser<br/><small>Port</small>"]:::neutral
    n419["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n420["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n421["Long options<br/><small>Standard</small>"]:::neutral
    n422["The machine's files<br/><small>Implementation</small>"]:::neutral
    n423["What the machine must also have<br/><small>Port</small>"]:::neutral
    n424["Node's command line<br/><small>Implementation</small>"]:::neutral
    n425["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n426["The sources of each origin<br/><small>Port</small>"]:::neutral
    n427["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n428["Where a package comes from<br/><small>Port</small>"]:::neutral
    n429["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n430["What prepares a person's workspace<br/><small>Port</small>"]:::neutral
    n431["Playwright's API<br/><small>Standard</small>"]:::neutral
    n432["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n433["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n434["Playwright<br/><small>Package</small>"]:::held
    n435["Preparations kept in memory<br/><small>Function</small>"]:::held
    n436["The preparations a scenario keeps.<br/><small>Port</small>"]:::neutral
    n437["Commands of a program<br/><small>Port</small>"]:::neutral
    n438["Programs run<br/><small>Port</small>"]:::neutral
    n439["Programs run in memory<br/><small>Function</small>"]:::held
    n440["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n441["What repairs a project<br/><small>Port</small>"]:::neutral
    n442["Questions asked<br/><small>Port</small>"]:::neutral
    n443["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n444["Questions asked in memory<br/><small>Function</small>"]:::held
    n445["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n446["What a question says<br/><small>Message catalog</small>"]:::neutral
    n447["The options of every command<br/><small>Decision</small>"]:::neutral
    n448["What a terminal sends as keys are typed<br/><small>Standard</small>"]:::neutral
    n449["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n450["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n451["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n452["List on several lines<br/><small>Syntax element</small>"]:::held
    n453["Type assertion<br/><small>Syntax element</small>"]:::held
    n454["Assignment<br/><small>Syntax element</small>"]:::held
    n455["Async function of a block<br/><small>Syntax element</small>"]:::held
    n456["Waiting<br/><small>Syntax element</small>"]:::held
    n457["Call<br/><small>Syntax element</small>"]:::held
    n458["Constant<br/><small>Syntax element</small>"]:::held
    n459["Default import<br/><small>Syntax element</small>"]:::held
    n460["Documentation comment<br/><small>Syntax element</small>"]:::held
    n461["Export<br/><small>Syntax element</small>"]:::held
    n462["Condition<br/><small>Syntax element</small>"]:::held
    n463["List on one line<br/><small>Syntax element</small>"]:::held
    n464["Comment<br/><small>Syntax element</small>"]:::held
    n465["Property access<br/><small>Syntax element</small>"]:::held
    n466["Title of a module<br/><small>Syntax element</small>"]:::held
    n467["Import of names<br/><small>Syntax element</small>"]:::held
    n468["Object on several lines<br/><small>Syntax element</small>"]:::held
    n469["Object<br/><small>Syntax element</small>"]:::held
    n470["Object type<br/><small>Syntax element</small>"]:::held
    n471["Optional property access<br/><small>Syntax element</small>"]:::held
    n472["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n473["Group<br/><small>Syntax element</small>"]:::held
    n474["Property<br/><small>Syntax element</small>"]:::held
    n475["Strict inequality<br/><small>Syntax element</small>"]:::held
    n476["Text<br/><small>Syntax element</small>"]:::held
    n477["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n478["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n479["CSSOM View<br/><small>Standard</small>"]:::neutral
    n480["HTTP<br/><small>Standard</small>"]:::neutral
    n481["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n482["Media types<br/><small>Standard</small>"]:::neutral
    n483["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n484["Server-sent events<br/><small>Standard</small>"]:::neutral
    n485["UI events<br/><small>Standard</small>"]:::neutral
    n486["URI<br/><small>Standard</small>"]:::neutral
    n487["Web Audio API<br/><small>Standard</small>"]:::neutral
    n488["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n110
  n2 -->|Serves| n110
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n110
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n110
  n7 -->|Serves| n110
  n8 -->|Serves| n115
  n9 -->|Serves| n115
  n9 -->|Depends on| n37
  n9 -->|Depends on| n8
  n10 -->|Serves| n115
  n10 -->|Depends on| n9
  n11 -->|Serves| n115
  n11 -->|Depends on| n39
  n12 -->|Serves| n112
  n13 -->|Serves| n112
  n14 -->|Serves| n112
  n15 -->|Serves| n115
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n37
  n15 -->|Depends on| n8
  n16 -->|Serves| n112
  n17 -->|Serves| n111
  n17 -->|Applied by| n29
  n17 -->|Applied by| n442
  n17 -->|Applied by| n49
  n18 -->|Serves| n111
  n18 -->|Part of| n26
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n260
  n18 -->|Depends on| n49
  n18 -->|Depends on| n21
  n18 -->|Depends on| n380
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n389
  n20 -->|Serves| n111
  n20 -->|Applied by| n26
  n20 -->|Applied by| n32
  n20 -->|Applied by| n28
  n20 -->|Applied by| n33
  n20 -->|Applied by| n85
  n21 -->|Written in| n410
  n22 -->|Serves| n111
  n23 -->|Serves| n111
  n23 -->|Part of| n26
  n23 -->|For| n6
  n23 -->|Depends on| n31
  n23 -->|Depends on| n25
  n23 -->|Depends on| n34
  n23 -->|Depends on| n54
  n23 -->|Depends on| n430
  n23 -->|Depends on| n438
  n23 -->|Depends on| n442
  n23 -->|Depends on| n203
  n23 -->|Depends on| n53
  n23 -->|Depends on| n22
  n23 -->|Depends on| n21
  n23 -->|Depends on| n380
  n23 -->|Depends on| n389
  n23 -->|Depends on| n10
  n23 -->|Depends on| n8
  n23 -->|Depends on| n11
  n24 -->|Serves| n111
  n24 -->|Applied by| n23
  n24 -->|Applied by| n430
  n26 -->|Depends on| n437
  n27 -->|Serves| n111
  n27 -->|Part of| n26
  n27 -->|For| n6
  n27 -->|Depends on| n36
  n27 -->|Depends on| n415
  n27 -->|Depends on| n438
  n27 -->|Depends on| n222
  n27 -->|Depends on| n21
  n27 -->|Depends on| n380
  n27 -->|Depends on| n389
  n27 -->|Depends on| n10
  n27 -->|Depends on| n11
  n27 -->|Depends on| n8
  n28 -->|Serves| n111
  n28 -->|Part of| n26
  n28 -->|For| n6
  n28 -->|Depends on| n35
  n28 -->|Depends on| n200
  n28 -->|Depends on| n250
  n28 -->|Depends on| n21
  n28 -->|Depends on| n380
  n28 -->|Depends on| n8
  n28 -->|Depends on| n389
  n28 -->|Depends on| n10
  n28 -->|Depends on| n11
  n29 -->|Serves| n111
  n29 -->|Part of| n26
  n29 -->|For| n6
  n29 -->|Depends on| n31
  n29 -->|Depends on| n34
  n29 -->|Depends on| n54
  n29 -->|Depends on| n438
  n29 -->|Depends on| n49
  n29 -->|Depends on| n442
  n29 -->|Depends on| n21
  n29 -->|Depends on| n380
  n29 -->|Depends on| n379
  n29 -->|Depends on| n389
  n29 -->|Depends on| n10
  n29 -->|Depends on| n11
  n30 -->|Serves| n111
  n30 -->|Applied by| n29
  n30 -->|Applied by| n31
  n32 -->|Serves| n111
  n32 -->|Part of| n26
  n32 -->|For| n6
  n32 -->|Depends on| n35
  n32 -->|Depends on| n200
  n32 -->|Depends on| n250
  n32 -->|Depends on| n243
  n32 -->|Depends on| n21
  n32 -->|Depends on| n380
  n32 -->|Depends on| n8
  n32 -->|Depends on| n389
  n32 -->|Depends on| n10
  n33 -->|Serves| n111
  n33 -->|Part of| n26
  n33 -->|For| n6
  n33 -->|Depends on| n34
  n33 -->|Depends on| n415
  n33 -->|Depends on| n438
  n33 -->|Depends on| n21
  n33 -->|Depends on| n380
  n33 -->|Depends on| n9
  n33 -->|Depends on| n389
  n33 -->|Depends on| n10
  n37 -->|Serves| n112
  n38 -->|Serves| n112
  n39 -->|Serves| n112
  n40 -->|Serves| n112
  n41 -->|Serves| n112
  n42 -->|Serves| n114
  n42 -->|Applied by| n54
  n42 -->|Applied by| n51
  n42 -->|Applied by| n50
  n42 -->|Applied by| n48
  n42 -->|Applied by| n49
  n42 -->|Applied by| n45
  n42 -->|Applied by| n46
  n42 -->|Applied by| n44
  n42 -->|Applied by| n47
  n42 -->|Applied by| n52
  n43 -->|Written in| n410
  n44 -->|Serves| n114
  n44 -->|Implements| n49
  n44 -->|Implements| n46
  n44 -->|Depends on| n8
  n45 -->|Implements| n49
  n45 -->|Depends on| n43
  n48 -->|Implements| n54
  n48 -->|Depends on| n51
  n48 -->|Depends on| n43
  n50 -->|Implements| n54
  n50 -->|Depends on| n43
  n52 -->|Implements| n47
  n52 -->|Depends on| n43
  n53 -->|Serves| n112
  n55 -->|Serves| n112
  n56 -->|Serves| n112
  n57 -->|Serves| n112
  n58 -->|Serves| n112
  n59 -->|Serves| n112
  n60 -->|Defined by| n59
  n60 -->|Queries written in| n63
  n60 -->|Read by| n47
  n61 -->|Defined by| n56
  n61 -->|Queries written in| n63
  n61 -->|Read by| n47
  n62 -->|Defined by| n57
  n62 -->|Queries written in| n63
  n62 -->|Read by| n47
  n64 -->|Defined by| n37
  n64 -->|Queries written in| n63
  n64 -->|Read by| n47
  n64 -->|Watches the globals| n67
  n65 -->|Serves| n112
  n66 -->|Serves| n112
  n68 -->|Serves| n112
  n69 -->|Defined by| n68
  n69 -->|Queries written in| n63
  n69 -->|Read by| n47
  n70 -->|Serves| n112
  n71 -->|Serves| n112
  n72 -->|Written with| n77
  n72 -->|Serves| n112
  n73 -->|Serves| n112
  n75 -->|Written with| n77
  n75 -->|Serves| n112
  n76 -->|Serves| n112
  n77 -->|Written in| n74
  n78 -->|Serves| n117
  n79 -->|Serves| n117
  n80 -->|Serves| n114
  n81 -->|Serves| n117
  n82 -->|Serves| n113
  n83 -->|Serves| n113
  n84 -->|Serves| n113
  n85 -->|Serves| n113
  n86 -->|Serves| n113
  n87 -->|Serves| n113
  n88 -->|Serves| n113
  n90 -->|Implements| n103
  n90 -->|Implements| n104
  n91 -->|Implements| n89
  n91 -->|Depends on| n75
  n92 -->|Implements| n98
  n93 -->|Implements| n101
  n93 -->|Depends on| n485
  n94 -->|Implements| n102
  n95 -->|Implements| n106
  n95 -->|Depends on| n71
  n95 -->|Depends on| n488
  n96 -->|Implements| n103
  n96 -->|Depends on| n483
  n97 -->|Serves| n114
  n97 -->|Applied by| n102
  n97 -->|Applied by| n94
  n97 -->|Applied by| n100
  n97 -->|Applied by| n98
  n97 -->|Applied by| n92
  n97 -->|Applied by| n106
  n97 -->|Applied by| n95
  n97 -->|Applied by| n109
  n97 -->|Applied by| n105
  n97 -->|Applied by| n103
  n97 -->|Applied by| n96
  n97 -->|Applied by| n90
  n97 -->|Applied by| n104
  n97 -->|Applied by| n89
  n97 -->|Applied by| n91
  n97 -->|Applied by| n99
  n97 -->|Applied by| n108
  n99 -->|Implements| n89
  n99 -->|Implements| n108
  n99 -->|Depends on| n8
  n100 -->|Implements| n102
  n107 -->|Serves| n114
  n107 -->|Applied by| n101
  n107 -->|Applied by| n93
  n109 -->|Implements| n106
  n109 -->|Implements| n105
  n118 -->|Serves| n112
  n118 -->|Serves| n113
  n118 -->|Serves| n114
  n118 -->|Serves| n115
  n119 -->|Serves| n112
  n119 -->|Serves| n113
  n119 -->|Serves| n114
  n119 -->|Serves| n115
  n119 -->|Serves| n116
  n120 -->|Serves| n112
  n120 -->|Serves| n113
  n120 -->|Serves| n114
  n120 -->|Serves| n115
  n120 -->|Serves| n116
  n121 -->|Serves| n112
  n121 -->|Serves| n113
  n121 -->|Serves| n114
  n121 -->|Serves| n115
  n121 -->|Serves| n116
  n122 -->|Serves| n112
  n122 -->|Serves| n113
  n122 -->|Serves| n114
  n122 -->|Serves| n115
  n122 -->|Serves| n116
  n123 -->|Serves| n112
  n123 -->|Serves| n113
  n123 -->|Serves| n114
  n123 -->|Serves| n115
  n123 -->|Serves| n116
  n124 -->|Serves| n112
  n124 -->|Serves| n113
  n124 -->|Serves| n114
  n124 -->|Serves| n115
  n124 -->|Serves| n116
  n125 -->|Serves| n112
  n125 -->|Serves| n113
  n125 -->|Serves| n114
  n125 -->|Serves| n115
  n125 -->|Serves| n116
  n126 -->|Serves| n112
  n126 -->|Serves| n113
  n126 -->|Serves| n114
  n126 -->|Serves| n115
  n126 -->|Serves| n116
  n126 -->|Serves| n117
  n127 -->|Serves| n112
  n127 -->|Serves| n113
  n127 -->|Serves| n114
  n127 -->|Serves| n115
  n127 -->|Serves| n116
  n127 -->|Serves| n117
  n128 -->|Serves| n112
  n128 -->|Serves| n113
  n128 -->|Serves| n114
  n128 -->|Serves| n115
  n128 -->|Serves| n116
  n128 -->|Serves| n117
  n129 -->|Serves| n112
  n129 -->|Serves| n113
  n129 -->|Serves| n114
  n129 -->|Serves| n115
  n129 -->|Serves| n116
  n129 -->|Serves| n117
  n130 -->|Serves| n112
  n130 -->|Serves| n113
  n130 -->|Serves| n114
  n130 -->|Serves| n115
  n130 -->|Serves| n116
  n130 -->|Serves| n117
  n131 -->|Serves| n112
  n131 -->|Serves| n113
  n131 -->|Serves| n114
  n131 -->|Serves| n115
  n132 -->|Serves| n112
  n132 -->|Serves| n113
  n132 -->|Serves| n114
  n132 -->|Serves| n115
  n132 -->|Serves| n116
  n132 -->|Serves| n117
  n133 -->|Serves| n112
  n133 -->|Serves| n113
  n133 -->|Serves| n114
  n133 -->|Serves| n115
  n133 -->|Serves| n116
  n133 -->|Serves| n117
  n134 -->|Serves| n111
  n134 -->|Serves| n112
  n134 -->|Serves| n113
  n134 -->|Serves| n114
  n134 -->|Serves| n115
  n134 -->|Serves| n116
  n134 -->|Serves| n117
  n135 -->|Serves| n111
  n135 -->|Serves| n112
  n135 -->|Serves| n113
  n135 -->|Serves| n114
  n135 -->|Serves| n115
  n135 -->|Serves| n116
  n135 -->|Serves| n117
  n136 -->|Serves| n111
  n136 -->|Serves| n112
  n136 -->|Serves| n113
  n136 -->|Serves| n114
  n136 -->|Serves| n115
  n136 -->|Serves| n116
  n136 -->|Serves| n117
  n137 -->|Serves| n111
  n137 -->|Serves| n112
  n137 -->|Serves| n113
  n137 -->|Serves| n114
  n137 -->|Serves| n115
  n137 -->|Serves| n116
  n137 -->|Serves| n117
  n138 -->|Serves| n111
  n138 -->|Serves| n112
  n138 -->|Serves| n113
  n138 -->|Serves| n114
  n138 -->|Serves| n115
  n138 -->|Serves| n116
  n138 -->|Serves| n117
  n139 -->|Serves| n111
  n139 -->|Serves| n112
  n139 -->|Serves| n113
  n139 -->|Serves| n114
  n139 -->|Serves| n115
  n139 -->|Serves| n116
  n139 -->|Serves| n117
  n140 -->|Serves| n111
  n140 -->|Serves| n112
  n140 -->|Serves| n113
  n140 -->|Serves| n114
  n140 -->|Serves| n115
  n140 -->|Serves| n116
  n140 -->|Serves| n117
  n141 -->|Serves| n111
  n141 -->|Serves| n112
  n141 -->|Serves| n113
  n141 -->|Serves| n114
  n141 -->|Serves| n115
  n141 -->|Serves| n116
  n141 -->|Serves| n117
  n142 -->|Serves| n111
  n142 -->|Serves| n112
  n142 -->|Serves| n113
  n142 -->|Serves| n114
  n142 -->|Serves| n115
  n142 -->|Serves| n116
  n142 -->|Serves| n117
  n143 -->|Serves| n111
  n143 -->|Serves| n112
  n143 -->|Serves| n113
  n143 -->|Serves| n114
  n143 -->|Serves| n115
  n143 -->|Serves| n116
  n143 -->|Serves| n117
  n144 -->|Serves| n111
  n144 -->|Serves| n112
  n144 -->|Serves| n113
  n144 -->|Serves| n114
  n144 -->|Serves| n115
  n144 -->|Serves| n116
  n144 -->|Serves| n117
  n145 -->|Serves| n111
  n145 -->|Serves| n112
  n145 -->|Serves| n113
  n145 -->|Serves| n114
  n145 -->|Serves| n115
  n145 -->|Serves| n116
  n145 -->|Serves| n117
  n146 -->|Serves| n112
  n146 -->|Serves| n113
  n146 -->|Serves| n114
  n146 -->|Serves| n115
  n147 -->|Serves| n111
  n147 -->|Serves| n112
  n147 -->|Serves| n113
  n147 -->|Serves| n114
  n147 -->|Serves| n115
  n147 -->|Serves| n116
  n147 -->|Serves| n117
  n148 -->|Serves| n111
  n148 -->|Serves| n112
  n148 -->|Serves| n113
  n148 -->|Serves| n114
  n148 -->|Serves| n115
  n148 -->|Serves| n116
  n148 -->|Serves| n117
  n149 -->|Serves| n111
  n149 -->|Serves| n112
  n149 -->|Serves| n113
  n149 -->|Serves| n114
  n149 -->|Serves| n115
  n149 -->|Serves| n116
  n149 -->|Serves| n117
  n150 -->|Serves| n111
  n150 -->|Serves| n112
  n150 -->|Serves| n113
  n150 -->|Serves| n114
  n150 -->|Serves| n115
  n150 -->|Serves| n116
  n150 -->|Serves| n117
  n151 -->|Serves| n111
  n151 -->|Serves| n112
  n151 -->|Serves| n113
  n151 -->|Serves| n114
  n151 -->|Serves| n115
  n151 -->|Serves| n116
  n151 -->|Serves| n117
  n152 -->|Serves| n110
  n152 -->|Serves| n111
  n152 -->|Serves| n112
  n152 -->|Serves| n113
  n152 -->|Serves| n114
  n152 -->|Serves| n115
  n152 -->|Serves| n116
  n152 -->|Serves| n117
  n153 -->|Serves| n110
  n153 -->|Serves| n111
  n153 -->|Serves| n112
  n153 -->|Serves| n113
  n153 -->|Serves| n114
  n153 -->|Serves| n115
  n153 -->|Serves| n116
  n153 -->|Serves| n117
  n154 -->|Serves| n110
  n154 -->|Serves| n111
  n154 -->|Serves| n112
  n154 -->|Serves| n113
  n154 -->|Serves| n114
  n154 -->|Serves| n115
  n154 -->|Serves| n116
  n154 -->|Serves| n117
  n155 -->|Serves| n110
  n155 -->|Serves| n111
  n155 -->|Serves| n112
  n155 -->|Serves| n113
  n155 -->|Serves| n114
  n155 -->|Serves| n115
  n155 -->|Serves| n116
  n155 -->|Serves| n117
  n156 -->|Serves| n110
  n156 -->|Serves| n111
  n156 -->|Serves| n112
  n156 -->|Serves| n113
  n156 -->|Serves| n114
  n156 -->|Serves| n115
  n156 -->|Serves| n116
  n156 -->|Serves| n117
  n157 -->|Serves| n110
  n157 -->|Serves| n111
  n157 -->|Serves| n112
  n157 -->|Serves| n113
  n157 -->|Serves| n114
  n157 -->|Serves| n115
  n157 -->|Serves| n116
  n157 -->|Serves| n117
  n158 -->|Serves| n110
  n158 -->|Serves| n111
  n158 -->|Serves| n112
  n158 -->|Serves| n113
  n158 -->|Serves| n114
  n158 -->|Serves| n115
  n158 -->|Serves| n116
  n158 -->|Serves| n117
  n159 -->|Serves| n112
  n159 -->|Serves| n113
  n159 -->|Serves| n114
  n159 -->|Serves| n115
  n160 -->|Serves| n110
  n160 -->|Serves| n111
  n160 -->|Serves| n112
  n160 -->|Serves| n113
  n160 -->|Serves| n114
  n160 -->|Serves| n115
  n160 -->|Serves| n116
  n160 -->|Serves| n117
  n161 -->|Serves| n110
  n161 -->|Serves| n111
  n161 -->|Serves| n112
  n161 -->|Serves| n113
  n161 -->|Serves| n114
  n161 -->|Serves| n115
  n161 -->|Serves| n116
  n161 -->|Serves| n117
  n162 -->|Serves| n110
  n162 -->|Serves| n111
  n162 -->|Serves| n112
  n162 -->|Serves| n113
  n162 -->|Serves| n114
  n162 -->|Serves| n115
  n162 -->|Serves| n116
  n162 -->|Serves| n117
  n163 -->|Serves| n110
  n163 -->|Serves| n111
  n163 -->|Serves| n112
  n163 -->|Serves| n113
  n163 -->|Serves| n114
  n163 -->|Serves| n115
  n163 -->|Serves| n116
  n163 -->|Serves| n117
  n164 -->|Serves| n110
  n164 -->|Serves| n111
  n164 -->|Serves| n112
  n164 -->|Serves| n113
  n164 -->|Serves| n114
  n164 -->|Serves| n115
  n164 -->|Serves| n116
  n164 -->|Serves| n117
  n165 -->|Serves| n110
  n165 -->|Serves| n111
  n165 -->|Serves| n112
  n165 -->|Serves| n113
  n165 -->|Serves| n114
  n165 -->|Serves| n115
  n165 -->|Serves| n116
  n165 -->|Serves| n117
  n166 -->|Serves| n110
  n166 -->|Serves| n111
  n166 -->|Serves| n112
  n166 -->|Serves| n113
  n166 -->|Serves| n114
  n166 -->|Serves| n115
  n166 -->|Serves| n116
  n166 -->|Serves| n117
  n167 -->|Serves| n110
  n167 -->|Serves| n111
  n167 -->|Serves| n112
  n167 -->|Serves| n113
  n167 -->|Serves| n114
  n167 -->|Serves| n115
  n167 -->|Serves| n116
  n167 -->|Serves| n117
  n168 -->|Serves| n110
  n168 -->|Serves| n111
  n168 -->|Serves| n112
  n168 -->|Serves| n113
  n168 -->|Serves| n114
  n168 -->|Serves| n115
  n168 -->|Serves| n116
  n168 -->|Serves| n117
  n169 -->|Serves| n110
  n169 -->|Serves| n111
  n169 -->|Serves| n112
  n169 -->|Serves| n113
  n169 -->|Serves| n114
  n169 -->|Serves| n115
  n169 -->|Serves| n116
  n169 -->|Serves| n117
  n170 -->|Serves| n110
  n170 -->|Serves| n111
  n170 -->|Serves| n112
  n170 -->|Serves| n113
  n170 -->|Serves| n114
  n170 -->|Serves| n115
  n170 -->|Serves| n116
  n170 -->|Serves| n117
  n171 -->|Serves| n110
  n171 -->|Serves| n111
  n171 -->|Serves| n112
  n171 -->|Serves| n113
  n171 -->|Serves| n114
  n171 -->|Serves| n115
  n171 -->|Serves| n116
  n171 -->|Serves| n117
  n172 -->|Serves| n112
  n172 -->|Serves| n113
  n172 -->|Serves| n114
  n172 -->|Serves| n115
  n173 -->|Serves| n110
  n173 -->|Serves| n111
  n173 -->|Serves| n112
  n173 -->|Serves| n113
  n173 -->|Serves| n114
  n173 -->|Serves| n115
  n173 -->|Serves| n116
  n173 -->|Serves| n117
  n174 -->|Serves| n110
  n174 -->|Serves| n111
  n174 -->|Serves| n112
  n174 -->|Serves| n113
  n174 -->|Serves| n114
  n174 -->|Serves| n115
  n174 -->|Serves| n116
  n174 -->|Serves| n117
  n175 -->|Serves| n110
  n175 -->|Serves| n111
  n175 -->|Serves| n112
  n175 -->|Serves| n113
  n175 -->|Serves| n114
  n175 -->|Serves| n115
  n175 -->|Serves| n116
  n175 -->|Serves| n117
  n176 -->|Serves| n110
  n176 -->|Serves| n111
  n176 -->|Serves| n112
  n176 -->|Serves| n113
  n176 -->|Serves| n114
  n176 -->|Serves| n115
  n176 -->|Serves| n116
  n176 -->|Serves| n117
  n177 -->|Serves| n110
  n177 -->|Serves| n111
  n177 -->|Serves| n112
  n177 -->|Serves| n113
  n177 -->|Serves| n114
  n177 -->|Serves| n115
  n177 -->|Serves| n116
  n177 -->|Serves| n117
  n178 -->|Serves| n110
  n178 -->|Serves| n111
  n178 -->|Serves| n112
  n178 -->|Serves| n113
  n178 -->|Serves| n114
  n178 -->|Serves| n115
  n178 -->|Serves| n116
  n178 -->|Serves| n117
  n179 -->|Serves| n110
  n179 -->|Serves| n111
  n179 -->|Serves| n112
  n179 -->|Serves| n113
  n179 -->|Serves| n114
  n179 -->|Serves| n115
  n179 -->|Serves| n116
  n179 -->|Serves| n117
  n180 -->|Serves| n110
  n180 -->|Serves| n111
  n180 -->|Serves| n112
  n180 -->|Serves| n113
  n180 -->|Serves| n114
  n180 -->|Serves| n115
  n180 -->|Serves| n116
  n180 -->|Serves| n117
  n181 -->|Serves| n110
  n181 -->|Serves| n111
  n181 -->|Serves| n112
  n181 -->|Serves| n113
  n181 -->|Serves| n114
  n181 -->|Serves| n115
  n181 -->|Serves| n116
  n181 -->|Serves| n117
  n182 -->|Serves| n110
  n182 -->|Serves| n111
  n182 -->|Serves| n112
  n182 -->|Serves| n113
  n182 -->|Serves| n114
  n182 -->|Serves| n115
  n182 -->|Serves| n116
  n182 -->|Serves| n117
  n183 -->|Serves| n112
  n183 -->|Serves| n113
  n183 -->|Serves| n114
  n183 -->|Serves| n115
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n184 -->|Serves| n112
  n184 -->|Serves| n113
  n184 -->|Serves| n114
  n184 -->|Serves| n115
  n184 -->|Serves| n116
  n184 -->|Serves| n117
  n185 -->|Serves| n110
  n185 -->|Serves| n111
  n185 -->|Serves| n112
  n185 -->|Serves| n113
  n185 -->|Serves| n114
  n185 -->|Serves| n115
  n185 -->|Serves| n116
  n185 -->|Serves| n117
  n186 -->|Serves| n110
  n186 -->|Serves| n111
  n186 -->|Serves| n112
  n186 -->|Serves| n113
  n186 -->|Serves| n114
  n186 -->|Serves| n115
  n186 -->|Serves| n116
  n186 -->|Serves| n117
  n187 -->|Serves| n110
  n187 -->|Serves| n111
  n187 -->|Serves| n112
  n187 -->|Serves| n113
  n187 -->|Serves| n114
  n187 -->|Serves| n115
  n187 -->|Serves| n116
  n187 -->|Serves| n117
  n188 -->|Serves| n110
  n188 -->|Serves| n111
  n188 -->|Serves| n112
  n188 -->|Serves| n113
  n188 -->|Serves| n114
  n188 -->|Serves| n115
  n188 -->|Serves| n116
  n188 -->|Serves| n117
  n189 -->|Serves| n110
  n189 -->|Serves| n111
  n189 -->|Serves| n112
  n189 -->|Serves| n113
  n189 -->|Serves| n114
  n189 -->|Serves| n115
  n189 -->|Serves| n116
  n189 -->|Serves| n117
  n190 -->|Serves| n110
  n190 -->|Serves| n111
  n190 -->|Serves| n112
  n190 -->|Serves| n113
  n190 -->|Serves| n114
  n190 -->|Serves| n115
  n190 -->|Serves| n116
  n190 -->|Serves| n117
  n191 -->|Serves| n110
  n191 -->|Serves| n111
  n191 -->|Serves| n112
  n191 -->|Serves| n113
  n191 -->|Serves| n114
  n191 -->|Serves| n115
  n191 -->|Serves| n116
  n191 -->|Serves| n117
  n192 -->|Serves| n112
  n192 -->|Serves| n113
  n192 -->|Serves| n114
  n192 -->|Serves| n115
  n193 -->|Serves| n112
  n193 -->|Serves| n113
  n193 -->|Serves| n114
  n193 -->|Serves| n115
  n193 -->|Serves| n116
  n194 -->|Serves| n112
  n194 -->|Serves| n113
  n194 -->|Serves| n114
  n194 -->|Serves| n115
  n194 -->|Serves| n116
  n195 -->|Serves| n114
  n195 -->|Depends on| n264
  n195 -->|Depends on| n8
  n195 -->|Depends on| n196
  n196 -->|Written in| n410
  n198 -->|Implements| n197
  n198 -->|Depends on| n217
  n198 -->|Depends on| n224
  n198 -->|Depends on| n242
  n198 -->|Depends on| n382
  n198 -->|Depends on| n384
  n198 -->|Depends on| n380
  n199 -->|Implements| n197
  n199 -->|Depends on| n217
  n199 -->|Depends on| n224
  n199 -->|Depends on| n223
  n199 -->|Depends on| n382
  n199 -->|Depends on| n384
  n199 -->|Depends on| n380
  n199 -->|Depends on| n10
  n201 -->|Serves| n114
  n201 -->|Implements| n200
  n201 -->|Implements| n202
  n204 -->|Serves| n114
  n204 -->|Implements| n203
  n204 -->|Implements| n205
  n206 -->|Serves| n114
  n206 -->|Applied by| n211
  n206 -->|Applied by| n204
  n206 -->|Applied by| n203
  n207 -->|Serves| n114
  n207 -->|Depends on| n208
  n208 -->|Serves| n114
  n210 -->|Implements| n200
  n210 -->|Depends on| n212
  n210 -->|Depends on| n382
  n210 -->|Depends on| n384
  n210 -->|Depends on| n380
  n210 -->|Depends on| n10
  n210 -->|Depends on| n404
  n211 -->|Implements| n203
  n211 -->|Depends on| n212
  n211 -->|Depends on| n213
  n211 -->|Depends on| n382
  n211 -->|Depends on| n380
  n212 -->|Serves| n112
  n213 -->|Serves| n112
  n214 -->|Implements| n228
  n214 -->|Depends on| n212
  n214 -->|Depends on| n215
  n214 -->|Depends on| n382
  n214 -->|Depends on| n383
  n215 -->|Serves| n112
  n216 -->|Implements| n231
  n216 -->|Depends on| n212
  n216 -->|Depends on| n215
  n216 -->|Depends on| n382
  n216 -->|Depends on| n380
  n217 -->|Serves| n112
  n218 -->|Implements| n250
  n218 -->|Depends on| n224
  n218 -->|Depends on| n223
  n218 -->|Depends on| n382
  n218 -->|Depends on| n384
  n218 -->|Depends on| n380
  n218 -->|Depends on| n10
  n218 -->|Depends on| n11
  n218 -->|Depends on| n197
  n219 -->|Implements| n254
  n219 -->|Depends on| n224
  n219 -->|Depends on| n255
  n219 -->|Depends on| n253
  n219 -->|Depends on| n75
  n219 -->|Depends on| n382
  n219 -->|Depends on| n384
  n219 -->|Depends on| n380
  n219 -->|Depends on| n242
  n219 -->|Depends on| n8
  n219 -->|Depends on| n10
  n219 -->|Depends on| n11
  n220 -->|Implements| n260
  n220 -->|Depends on| n226
  n220 -->|Depends on| n225
  n220 -->|Depends on| n209
  n220 -->|Depends on| n16
  n220 -->|Depends on| n382
  n220 -->|Depends on| n384
  n220 -->|Depends on| n380
  n220 -->|Depends on| n383
  n220 -->|Depends on| n10
  n221 -->|Serves| n112
  n222 -->|Serves| n112
  n223 -->|Serves| n112
  n224 -->|Serves| n112
  n225 -->|Serves| n112
  n226 -->|Serves| n112
  n227 -->|Serves| n114
  n227 -->|Applied by| n214
  n227 -->|Applied by| n229
  n227 -->|Applied by| n228
  n227 -->|Applied by| n216
  n227 -->|Applied by| n231
  n229 -->|Serves| n114
  n229 -->|Implements| n228
  n229 -->|Implements| n230
  n229 -->|Implements| n231
  n232 -->|Serves| n114
  n232 -->|Implements| n414
  n232 -->|Depends on| n245
  n232 -->|Depends on| n221
  n233 -->|Serves| n114
  n233 -->|Applied by| n414
  n233 -->|Applied by| n245
  n233 -->|Applied by| n232
  n234 -->|Serves| n114
  n235 -->|Serves| n114
  n237 -->|Serves| n114
  n237 -->|Implements| n247
  n237 -->|Implements| n238
  n237 -->|Depends on| n246
  n239 -->|Serves| n114
  n239 -->|Implements| n243
  n240 -->|Serves| n114
  n240 -->|Implements| n243
  n240 -->|Depends on| n8
  n241 -->|Serves| n114
  n241 -->|Implements| n243
  n242 -->|Serves| n112
  n244 -->|Serves| n114
  n244 -->|Applied by| n243
  n244 -->|Applied by| n239
  n244 -->|Applied by| n241
  n244 -->|Applied by| n240
  n248 -->|Serves| n112
  n249 -->|Serves| n112
  n251 -->|Serves| n114
  n251 -->|Implements| n250
  n251 -->|Implements| n252
  n251 -->|Depends on| n224
  n251 -->|Depends on| n223
  n251 -->|Depends on| n10
  n255 -->|Serves| n114
  n255 -->|Depends on| n258
  n256 -->|Serves| n114
  n256 -->|Implements| n254
  n256 -->|Implements| n257
  n258 -->|Serves| n114
  n259 -->|Serves| n114
  n259 -->|Applied by| n242
  n259 -->|Applied by| n258
  n259 -->|Applied by| n255
  n259 -->|Applied by| n208
  n259 -->|Applied by| n207
  n259 -->|Applied by| n234
  n259 -->|Applied by| n254
  n259 -->|Applied by| n219
  n259 -->|Applied by| n257
  n259 -->|Applied by| n256
  n261 -->|Serves| n114
  n261 -->|Applied by| n209
  n261 -->|Applied by| n260
  n261 -->|Applied by| n220
  n261 -->|Applied by| n263
  n261 -->|Applied by| n262
  n262 -->|Serves| n114
  n262 -->|Implements| n260
  n262 -->|Implements| n263
  n265 -->|Implements| n267
  n265 -->|Depends on| n249
  n266 -->|Serves| n114
  n266 -->|Implements| n430
  n266 -->|Depends on| n267
  n266 -->|Depends on| n271
  n266 -->|Depends on| n442
  n266 -->|Depends on| n196
  n268 -->|Serves| n114
  n268 -->|Implements| n267
  n268 -->|Implements| n269
  n270 -->|Implements| n272
  n270 -->|Depends on| n271
  n270 -->|Depends on| n248
  n270 -->|Depends on| n383
  n270 -->|Depends on| n8
  n270 -->|Depends on| n196
  n271 -->|Serves| n114
  n273 -->|Serves| n114
  n273 -->|Applied by| n270
  n273 -->|Applied by| n195
  n273 -->|Applied by| n272
  n273 -->|Applied by| n236
  n273 -->|Applied by| n429
  n274 -->|Serves| n114
  n274 -->|Applied by| n266
  n274 -->|Applied by| n265
  n275 -->|Serves| n114
  n275 -->|Implements| n289
  n275 -->|Depends on| n285
  n277 -->|Serves| n114
  n277 -->|Implements| n279
  n277 -->|Implements| n278
  n280 -->|Implements| n289
  n281 -->|Implements| n290
  n282 -->|Implements| n276
  n283 -->|Serves| n114
  n283 -->|Applied by| n289
  n283 -->|Applied by| n290
  n283 -->|Applied by| n276
  n283 -->|Applied by| n279
  n283 -->|Applied by| n280
  n283 -->|Applied by| n281
  n283 -->|Applied by| n282
  n283 -->|Applied by| n288
  n283 -->|Applied by| n275
  n283 -->|Applied by| n286
  n283 -->|Applied by| n277
  n284 -->|Written in| n410
  n286 -->|Serves| n114
  n286 -->|Implements| n276
  n286 -->|Implements| n287
  n286 -->|Depends on| n384
  n286 -->|Depends on| n480
  n286 -->|Depends on| n10
  n286 -->|Depends on| n284
  n288 -->|Implements| n279
  n291 -->|Written in| n410
  n292 -->|Verifies| n195
  n292 -->|In| n350
  n292 -->|Depends on| n195
  n292 -->|Depends on| n293
  n292 -->|Depends on| n291
  n294 -->|Chooses| n239
  n294 -->|In| n323
  n294 -->|Follows| n88
  n294 -->|Serves| n114
  n295 -->|Verifies| n2
  n295 -->|In| n350
  n295 -->|Depends on| n5
  n295 -->|Depends on| n340
  n295 -->|Depends on| n338
  n296 -->|Chooses| n48
  n296 -->|In| n350
  n296 -->|Follows| n83
  n296 -->|Serves| n114
  n297 -->|Verifies| n100
  n297 -->|Verifies| n109
  n297 -->|Verifies| n90
  n297 -->|Verifies| n99
  n297 -->|In| n350
  n297 -->|Depends on| n102
  n297 -->|Depends on| n106
  n297 -->|Depends on| n105
  n297 -->|Depends on| n103
  n297 -->|Depends on| n104
  n297 -->|Depends on| n89
  n297 -->|Depends on| n108
  n297 -->|Depends on| n340
  n297 -->|Depends on| n8
  n297 -->|Depends on| n338
  n298 -->|Verifies| n15
  n298 -->|In| n350
  n298 -->|Depends on| n15
  n298 -->|Depends on| n340
  n298 -->|Depends on| n8
  n298 -->|Depends on| n338
  n299 -->|Serves| n114
  n299 -->|Applied by| n294
  n299 -->|Applied by| n358
  n300 -->|Verifies| n256
  n300 -->|Verifies| n207
  n300 -->|In| n350
  n300 -->|Depends on| n254
  n300 -->|Depends on| n257
  n300 -->|Depends on| n207
  n300 -->|Depends on| n340
  n300 -->|Depends on| n338
  n300 -->|Depends on| n8
  n301 -->|Chooses| n407
  n301 -->|In| n350
  n301 -->|Follows| n86
  n301 -->|Serves| n114
  n302 -->|Verifies| n229
  n302 -->|In| n350
  n302 -->|Depends on| n228
  n302 -->|Depends on| n230
  n302 -->|Depends on| n304
  n302 -->|Depends on| n303
  n303 -->|Written in| n410
  n305 -->|Chooses| n232
  n305 -->|In| n350
  n305 -->|Follows| n86
  n305 -->|Serves| n114
  n306 -->|Verifies| n232
  n306 -->|Verifies| n344
  n306 -->|In| n350
  n306 -->|Depends on| n414
  n306 -->|Depends on| n340
  n306 -->|Depends on| n338
  n307 -->|Serves| n114
  n307 -->|Applied by| n308
  n307 -->|Applied by| n356
  n307 -->|Applied by| n347
  n307 -->|Applied by| n333
  n307 -->|Applied by| n301
  n307 -->|Applied by| n305
  n307 -->|Applied by| n296
  n307 -->|Applied by| n330
  n308 -->|Chooses| n100
  n308 -->|Chooses| n109
  n308 -->|Chooses| n90
  n308 -->|Chooses| n99
  n308 -->|Chooses| n416
  n308 -->|Chooses| n229
  n308 -->|Chooses| n408
  n308 -->|Chooses| n256
  n308 -->|Chooses| n201
  n308 -->|Chooses| n251
  n308 -->|Chooses| n439
  n308 -->|Chooses| n275
  n308 -->|Chooses| n286
  n308 -->|Chooses| n277
  n308 -->|Chooses| n262
  n308 -->|Chooses| n44
  n308 -->|Chooses| n2
  n308 -->|Chooses| n240
  n308 -->|Chooses| n444
  n308 -->|Chooses| n204
  n308 -->|Chooses| n268
  n308 -->|In| n350
  n308 -->|Follows| n88
  n308 -->|Serves| n114
  n309 -->|Written in| n410
  n310 -->|Verifies| n23
  n310 -->|Verifies| n435
  n310 -->|Verifies| n444
  n310 -->|Verifies| n351
  n310 -->|Verifies| n48
  n310 -->|Verifies| n439
  n310 -->|Verifies| n204
  n310 -->|Verifies| n341
  n310 -->|In| n350
  n310 -->|Depends on| n23
  n310 -->|Depends on| n436
  n310 -->|Depends on| n445
  n310 -->|Depends on| n440
  n310 -->|Depends on| n205
  n310 -->|Depends on| n311
  n310 -->|Depends on| n328
  n310 -->|Depends on| n312
  n310 -->|Depends on| n340
  n310 -->|Depends on| n21
  n310 -->|Depends on| n309
  n310 -->|Depends on| n380
  n313 -->|Verifies| n52
  n313 -->|In| n350
  n313 -->|Depends on| n47
  n313 -->|Depends on| n62
  n313 -->|Depends on| n61
  n313 -->|Depends on| n64
  n313 -->|Depends on| n8
  n313 -->|Depends on| n340
  n313 -->|Depends on| n338
  n314 -->|Verifies| n412
  n314 -->|Verifies| n411
  n314 -->|Verifies| n407
  n314 -->|In| n350
  n314 -->|Depends on| n412
  n314 -->|Depends on| n411
  n314 -->|Depends on| n339
  n314 -->|Depends on| n403
  n314 -->|Depends on| n421
  n314 -->|Depends on| n447
  n314 -->|Depends on| n380
  n314 -->|Depends on| n420
  n314 -->|Depends on| n338
  n314 -->|Depends on| n8
  n315 -->|Verifies| n235
  n315 -->|Verifies| n237
  n315 -->|In| n350
  n315 -->|Depends on| n247
  n315 -->|Depends on| n238
  n315 -->|Depends on| n235
  n315 -->|Depends on| n318
  n315 -->|Depends on| n338
  n315 -->|Depends on| n8
  n316 -->|Chooses| n237
  n316 -->|In| n350
  n316 -->|Follows| n86
  n316 -->|Serves| n114
  n317 -->|Serves| n114
  n317 -->|Applied by| n316
  n319 -->|Verifies| n239
  n319 -->|In| n323
  n319 -->|Depends on| n243
  n319 -->|Depends on| n325
  n319 -->|Depends on| n324
  n320 -->|Verifies| n28
  n320 -->|Verifies| n32
  n320 -->|Verifies| n201
  n320 -->|Verifies| n251
  n320 -->|Verifies| n346
  n320 -->|In| n350
  n320 -->|Depends on| n32
  n320 -->|Depends on| n28
  n320 -->|Depends on| n202
  n320 -->|Depends on| n252
  n320 -->|Depends on| n250
  n320 -->|Depends on| n340
  n320 -->|Depends on| n21
  n320 -->|Depends on| n338
  n320 -->|Depends on| n8
  n320 -->|Depends on| n380
  n321 -->|Verifies| n240
  n321 -->|In| n350
  n321 -->|Depends on| n243
  n321 -->|Depends on| n325
  n321 -->|Depends on| n324
  n322 -->|Verifies| n241
  n322 -->|In| n357
  n322 -->|Depends on| n243
  n322 -->|Depends on| n325
  n322 -->|Depends on| n324
  n324 -->|Written in| n342
  n326 -->|Verifies| n412
  n326 -->|Verifies| n411
  n326 -->|In| n359
  n326 -->|Depends on| n412
  n326 -->|Depends on| n339
  n326 -->|Depends on| n380
  n326 -->|Depends on| n420
  n326 -->|Depends on| n338
  n327 -->|Verifies| n29
  n327 -->|Verifies| n343
  n327 -->|Verifies| n351
  n327 -->|Verifies| n48
  n327 -->|Verifies| n439
  n327 -->|In| n350
  n327 -->|Depends on| n29
  n327 -->|Depends on| n440
  n327 -->|Depends on| n328
  n327 -->|Depends on| n340
  n327 -->|Depends on| n21
  n327 -->|Depends on| n338
  n327 -->|Depends on| n380
  n327 -->|Depends on| n379
  n327 -->|Depends on| n389
  n327 -->|Depends on| n10
  n327 -->|Depends on| n8
  n329 -->|Verifies| n29
  n329 -->|Verifies| n444
  n329 -->|Verifies| n44
  n329 -->|Verifies| n351
  n329 -->|Verifies| n48
  n329 -->|In| n350
  n329 -->|Depends on| n29
  n329 -->|Depends on| n445
  n329 -->|Depends on| n46
  n329 -->|Depends on| n328
  n329 -->|Depends on| n21
  n329 -->|Depends on| n338
  n329 -->|Depends on| n8
  n330 -->|Chooses| n435
  n330 -->|Chooses| n266
  n330 -->|In| n350
  n330 -->|Follows| n86
  n330 -->|Serves| n114
  n331 -->|Verifies| n33
  n331 -->|Verifies| n439
  n331 -->|Verifies| n345
  n331 -->|In| n350
  n331 -->|Depends on| n33
  n331 -->|Depends on| n415
  n331 -->|Depends on| n440
  n331 -->|Depends on| n340
  n331 -->|Depends on| n21
  n331 -->|Depends on| n338
  n331 -->|Depends on| n8
  n331 -->|Depends on| n9
  n331 -->|Depends on| n380
  n332 -->|Verifies| n32
  n332 -->|Verifies| n201
  n332 -->|Verifies| n251
  n332 -->|Verifies| n346
  n332 -->|In| n350
  n332 -->|Depends on| n32
  n332 -->|Depends on| n202
  n332 -->|Depends on| n252
  n332 -->|Depends on| n340
  n332 -->|Depends on| n21
  n332 -->|Depends on| n338
  n332 -->|Depends on| n8
  n332 -->|Depends on| n380
  n333 -->|Chooses| n52
  n333 -->|In| n350
  n333 -->|Follows| n83
  n333 -->|Serves| n114
  n334 -->|Verifies| n256
  n334 -->|Verifies| n255
  n334 -->|In| n350
  n334 -->|Depends on| n254
  n334 -->|Depends on| n257
  n334 -->|Depends on| n255
  n334 -->|Depends on| n340
  n334 -->|Depends on| n338
  n334 -->|Depends on| n8
  n335 -->|Verifies| n275
  n335 -->|Verifies| n286
  n335 -->|Verifies| n277
  n335 -->|Verifies| n281
  n335 -->|In| n350
  n335 -->|Depends on| n289
  n335 -->|Depends on| n285
  n335 -->|Depends on| n276
  n335 -->|Depends on| n287
  n335 -->|Depends on| n290
  n335 -->|Depends on| n279
  n335 -->|Depends on| n278
  n335 -->|Depends on| n384
  n335 -->|Depends on| n10
  n335 -->|Depends on| n340
  n335 -->|Depends on| n338
  n336 -->|Verifies| n18
  n336 -->|Verifies| n262
  n336 -->|Verifies| n44
  n336 -->|Verifies| n337
  n336 -->|In| n350
  n336 -->|Depends on| n18
  n336 -->|Depends on| n263
  n336 -->|Depends on| n46
  n336 -->|Depends on| n340
  n336 -->|Depends on| n21
  n336 -->|Depends on| n338
  n336 -->|Depends on| n8
  n336 -->|Depends on| n10
  n336 -->|Depends on| n380
  n336 -->|Depends on| n389
  n337 -->|Serves| n114
  n337 -->|Implements| n19
  n337 -->|Depends on| n340
  n338 -->|Written in| n342
  n341 -->|Serves| n114
  n341 -->|Implements| n25
  n341 -->|Depends on| n312
  n343 -->|Serves| n114
  n343 -->|Implements| n31
  n343 -->|Depends on| n328
  n344 -->|Serves| n114
  n344 -->|Implements| n245
  n344 -->|Depends on| n340
  n345 -->|Serves| n114
  n345 -->|Implements| n34
  n345 -->|Depends on| n340
  n346 -->|Serves| n114
  n346 -->|Implements| n35
  n346 -->|Depends on| n340
  n347 -->|Chooses| n346
  n347 -->|Chooses| n345
  n347 -->|Chooses| n337
  n347 -->|Chooses| n348
  n347 -->|Chooses| n344
  n347 -->|Chooses| n343
  n347 -->|Chooses| n341
  n347 -->|Chooses| n351
  n347 -->|In| n350
  n347 -->|Follows| n88
  n347 -->|Serves| n114
  n348 -->|Serves| n114
  n348 -->|Implements| n36
  n348 -->|Depends on| n340
  n349 -->|Verifies| n27
  n349 -->|Verifies| n439
  n349 -->|Verifies| n416
  n349 -->|Verifies| n348
  n349 -->|In| n350
  n349 -->|Depends on| n27
  n349 -->|Depends on| n415
  n349 -->|Depends on| n417
  n349 -->|Depends on| n440
  n349 -->|Depends on| n340
  n349 -->|Depends on| n21
  n349 -->|Depends on| n338
  n349 -->|Depends on| n380
  n351 -->|Serves| n114
  n351 -->|Implements| n51
  n351 -->|Depends on| n328
  n352 -->|Written in| n410
  n354 -->|Verifies| n266
  n354 -->|Verifies| n268
  n354 -->|Verifies| n444
  n354 -->|In| n350
  n354 -->|Depends on| n430
  n354 -->|Depends on| n445
  n354 -->|Depends on| n269
  n354 -->|Depends on| n353
  n354 -->|Depends on| n352
  n355 -->|Verifies| n416
  n355 -->|Verifies| n408
  n355 -->|In| n350
  n355 -->|Depends on| n415
  n355 -->|Depends on| n417
  n355 -->|Depends on| n418
  n355 -->|Depends on| n409
  n355 -->|Depends on| n340
  n355 -->|Depends on| n338
  n355 -->|Depends on| n10
  n355 -->|Depends on| n8
  n356 -->|Chooses| n281
  n356 -->|In| n350
  n356 -->|Follows| n83
  n356 -->|Serves| n114
  n358 -->|Chooses| n241
  n358 -->|In| n357
  n358 -->|Follows| n88
  n358 -->|Serves| n114
  n360 -->|Serves| n117
  n361 -->|Serves| n117
  n362 -->|Serves| n117
  n363 -->|Serves| n117
  n364 -->|Serves| n117
  n364 -->|Applied by| n369
  n365 -->|Ships| n377
  n365 -->|Follows the policy| n378
  n367 -->|Runs elsewhere| n368
  n367 -->|Its writer's settings| n366
  n368 -->|Ships| n377
  n368 -->|Programs assembled for| n396
  n369 -->|Chooses| n240
  n369 -->|In| n396
  n369 -->|Follows| n88
  n370 -->|Serves| n117
  n372 -->|Runs elsewhere| n365
  n372 -->|Its writer's settings| n371
  n373 -->|Serves| n117
  n374 -->|Serves| n117
  n375 -->|Ships| n372
  n375 -->|Ships| n367
  n376 -->|Serves| n117
  n378 -->|Its obligations| n363
  n378 -->|Its obligations| n373
  n378 -->|Its obligations| n362
  n378 -->|Its obligations| n374
  n378 -->|Its obligations| n370
  n378 -->|Its obligations| n360
  n378 -->|Its obligations| n361
  n378 -->|Its obligations| n376
  n379 -->|Serves| n112
  n380 -->|Serves| n112
  n381 -->|Serves| n112
  n382 -->|Serves| n112
  n383 -->|Serves| n112
  n384 -->|Serves| n112
  n385 -->|Serves| n112
  n386 -->|Serves| n112
  n387 -->|Serves| n112
  n388 -->|Serves| n112
  n389 -->|Serves| n112
  n391 -->|Serves| n114
  n392 -->|Chooses| n407
  n392 -->|Chooses| n413
  n392 -->|Chooses| n50
  n392 -->|Chooses| n422
  n392 -->|Chooses| n280
  n392 -->|Chooses| n281
  n392 -->|Chooses| n282
  n392 -->|Chooses| n288
  n392 -->|Chooses| n52
  n392 -->|In| n396
  n393 -->|Serves| n114
  n394 -->|Serves| n114
  n394 -->|Applied by| n395
  n395 -->|In| n350
  n395 -->|Follows| n88
  n395 -->|Serves| n114
  n397 -->|Serves| n114
  n398 -->|Chooses| n93
  n398 -->|In| n390
  n399 -->|Chooses| n220
  n399 -->|In| n396
  n400 -->|Serves| n114
  n400 -->|Applied by| n392
  n400 -->|Applied by| n398
  n400 -->|Applied by| n399
  n401 -->|Serves| n112
  n402 -->|Serves| n112
  n404 -->|Serves| n112
  n405 -->|Serves| n112
  n407 -->|Serves| n114
  n407 -->|Implements| n406
  n407 -->|Depends on| n482
  n407 -->|Depends on| n403
  n407 -->|Depends on| n8
  n408 -->|Implements| n418
  n408 -->|Implements| n409
  n408 -->|Depends on| n8
  n411 -->|Serves| n114
  n411 -->|Depends on| n421
  n411 -->|Depends on| n447
  n411 -->|Depends on| n9
  n411 -->|Depends on| n8
  n412 -->|Serves| n114
  n412 -->|Depends on| n411
  n412 -->|Depends on| n406
  n412 -->|Depends on| n421
  n412 -->|Depends on| n447
  n412 -->|Depends on| n380
  n412 -->|Depends on| n11
  n412 -->|Depends on| n9
  n412 -->|Depends on| n420
  n413 -->|Implements| n437
  n413 -->|Depends on| n380
  n413 -->|Depends on| n412
  n416 -->|Implements| n415
  n416 -->|Implements| n417
  n416 -->|Depends on| n15
  n416 -->|Depends on| n10
  n420 -->|Written in| n410
  n421 -->|Serves| n112
  n422 -->|Implements| n415
  n422 -->|Depends on| n16
  n422 -->|Depends on| n383
  n424 -->|Implements| n437
  n424 -->|Depends on| n381
  n424 -->|Depends on| n380
  n424 -->|Depends on| n11
  n424 -->|Depends on| n412
  n425 -->|Implements| n438
  n425 -->|Depends on| n382
  n425 -->|Depends on| n384
  n425 -->|Depends on| n380
  n425 -->|Depends on| n389
  n427 -->|Serves| n114
  n431 -->|Serves| n112
  n432 -->|Implements| n418
  n432 -->|Uses| n434
  n432 -->|Depends on| n419
  n432 -->|Depends on| n431
  n432 -->|Depends on| n8
  n432 -->|Depends on| n75
  n433 -->|Implements| n423
  n433 -->|Uses| n434
  n433 -->|Depends on| n450
  n435 -->|Serves| n114
  n435 -->|Implements| n430
  n435 -->|Implements| n436
  n439 -->|Serves| n114
  n439 -->|Implements| n438
  n439 -->|Implements| n440
  n439 -->|Depends on| n380
  n439 -->|Depends on| n415
  n443 -->|Implements| n442
  n443 -->|Depends on| n451
  n443 -->|Depends on| n448
  n443 -->|Depends on| n384
  n443 -->|Depends on| n383
  n443 -->|Depends on| n10
  n443 -->|Depends on| n8
  n443 -->|Depends on| n446
  n444 -->|Serves| n114
  n444 -->|Implements| n442
  n444 -->|Implements| n445
  n446 -->|Written in| n410
  n448 -->|Serves| n112
  n449 -->|Serves| n114
  n449 -->|Applied by| n437
  n449 -->|Applied by| n424
  n449 -->|Applied by| n413
  n449 -->|Applied by| n423
  n449 -->|Applied by| n433
  n449 -->|Applied by| n441
  n449 -->|Applied by| n415
  n449 -->|Applied by| n417
  n449 -->|Applied by| n422
  n449 -->|Applied by| n416
  n449 -->|Applied by| n418
  n449 -->|Applied by| n432
  n449 -->|Applied by| n409
  n449 -->|Applied by| n408
  n449 -->|Applied by| n428
  n450 -->|Written in| n410
  n452 -->|Defined by| n477
  n452 -->|Read in| n64
  n452 -->|Depends on| n477
  n453 -->|Defined by| n477
  n453 -->|Read in| n64
  n453 -->|Depends on| n477
  n454 -->|Defined by| n477
  n454 -->|Read in| n64
  n454 -->|Depends on| n477
  n455 -->|Defined by| n477
  n455 -->|Read in| n64
  n455 -->|Depends on| n477
  n456 -->|Defined by| n477
  n456 -->|Read in| n64
  n456 -->|Depends on| n477
  n457 -->|Defined by| n477
  n457 -->|Read in| n64
  n457 -->|Depends on| n477
  n458 -->|Defined by| n477
  n458 -->|Read in| n64
  n458 -->|Depends on| n477
  n459 -->|Defined by| n477
  n459 -->|Read in| n64
  n459 -->|Depends on| n477
  n459 -->|Depends on| n476
  n460 -->|Defined by| n477
  n460 -->|Read in| n64
  n460 -->|Depends on| n477
  n461 -->|Defined by| n477
  n461 -->|Read in| n64
  n461 -->|Depends on| n477
  n462 -->|Defined by| n477
  n462 -->|Read in| n64
  n462 -->|Depends on| n477
  n463 -->|Defined by| n477
  n463 -->|Read in| n64
  n463 -->|Depends on| n477
  n464 -->|Defined by| n477
  n464 -->|Read in| n64
  n464 -->|Depends on| n477
  n465 -->|Defined by| n477
  n465 -->|Read in| n64
  n465 -->|Depends on| n477
  n466 -->|Defined by| n477
  n466 -->|Read in| n64
  n466 -->|Depends on| n477
  n467 -->|Defined by| n477
  n467 -->|Read in| n64
  n467 -->|Depends on| n477
  n467 -->|Depends on| n476
  n468 -->|Defined by| n477
  n468 -->|Read in| n64
  n468 -->|Depends on| n477
  n469 -->|Defined by| n477
  n469 -->|Read in| n64
  n469 -->|Depends on| n477
  n469 -->|Depends on| n8
  n470 -->|Defined by| n477
  n470 -->|Read in| n64
  n470 -->|Depends on| n477
  n471 -->|Defined by| n477
  n471 -->|Read in| n64
  n471 -->|Depends on| n477
  n472 -->|Defined by| n477
  n472 -->|Read in| n64
  n472 -->|Depends on| n477
  n473 -->|Defined by| n477
  n473 -->|Read in| n64
  n473 -->|Depends on| n477
  n474 -->|Defined by| n477
  n474 -->|Read in| n64
  n474 -->|Depends on| n477
  n474 -->|Depends on| n476
  n475 -->|Defined by| n477
  n475 -->|Read in| n64
  n475 -->|Depends on| n477
  n476 -->|Defined by| n477
  n476 -->|Read in| n64
  n476 -->|Depends on| n477
  n478 -->|Defined by| n477
  n478 -->|Read in| n64
  n478 -->|Depends on| n477
  n479 -->|Serves| n112
  n480 -->|Serves| n112
  n481 -->|Serves| n112
  n482 -->|Serves| n112
  n483 -->|Serves| n112
  n484 -->|Serves| n112
  n485 -->|Serves| n112
  n486 -->|Serves| n112
  n487 -->|Serves| n112
  n488 -->|Serves| n112
  n53 -.->|Refines| n10
  n477 -.->|Refines| n404
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
