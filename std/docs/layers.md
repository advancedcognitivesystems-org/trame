# Layers

*The graph in force on 28 December 2026, ordered by distance to the goals.*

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
    n22["Join<br/><small>Entry point</small>"]:::held
    n23["A person joins act by act<br/><small>Architecture decision</small>"]:::held
    n24["How a project joins its people<br/><small>Port</small>"]:::neutral
    n25["The library's commands<br/><small>Component</small>"]:::neutral
    n26["Make the repository's site<br/><small>Entry point</small>"]:::held
    n27["Merge a pull request<br/><small>Entry point</small>"]:::held
    n28["Onboard<br/><small>Entry point</small>"]:::held
    n29["The onboarding is the graph's<br/><small>Architecture decision</small>"]:::held
    n30["How a project onboards<br/><small>Port</small>"]:::neutral
    n31["Open a pull request<br/><small>Entry point</small>"]:::held
    n32["Propagate<br/><small>Entry point</small>"]:::held
    n33["How a version is carried<br/><small>Port</small>"]:::neutral
    n34["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n35["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n36["ECMAScript<br/><small>Standard</small>"]:::neutral
    n37["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n38["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n39["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n40["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n41["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n42["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n43["Evidence kept in memory<br/><small>Function</small>"]:::held
    n44["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n45["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n46["Reading a language<br/><small>Port</small>"]:::neutral
    n47["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n48["The project's evidence<br/><small>Port</small>"]:::neutral
    n49["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n50["The project of a scenario<br/><small>Port</small>"]:::neutral
    n51["Read by the engine<br/><small>Implementation</small>"]:::held
    n52["Trame references<br/><small>Standard</small>"]:::neutral
    n53["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n54["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n55["CSS<br/><small>Standard</small>"]:::neutral
    n56["HTML<br/><small>Standard</small>"]:::neutral
    n57["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n58["Bash scripts<br/><small>Standard</small>"]:::neutral
    n59["Bash<br/><small>Language</small>"]:::held
    n60["CSS style sheets<br/><small>Language</small>"]:::held
    n61["HTML markup<br/><small>Language</small>"]:::held
    n62["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n63["TypeScript<br/><small>Language</small>"]:::held
    n64["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n65["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n66["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n67["YAML<br/><small>Standard</small>"]:::neutral
    n68["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n69["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n70["Language tags<br/><small>Standard</small>"]:::neutral
    n71["Ratio<br/><small>Quantity</small>"]:::neutral
    n72["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n73["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n74["Time<br/><small>Quantity</small>"]:::neutral
    n75["Units of measure<br/><small>Standard</small>"]:::neutral
    n76["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n77["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n78["The judgment<br/><small>Package</small>"]:::neutral
    n79["Trame<br/><small>Package</small>"]:::neutral
    n80["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n81["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n82["Adapter<br/><small>Design pattern</small>"]:::held
    n83["Bridge<br/><small>Design pattern</small>"]:::held
    n84["Command<br/><small>Design pattern</small>"]:::held
    n85["Plugin<br/><small>Design pattern</small>"]:::held
    n86["Repository<br/><small>Design pattern</small>"]:::neutral
    n87["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n88["Animation frames<br/><small>Port</small>"]:::neutral
    n89["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n90["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n91["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n92["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n93["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n94["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n95["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n96["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n97["Languages of the device<br/><small>Port</small>"]:::neutral
    n98["Frames turned by hand<br/><small>Function</small>"]:::held
    n99["Preferences kept in memory<br/><small>Function</small>"]:::held
    n100["Loading of a page<br/><small>Port</small>"]:::neutral
    n101["Preferences<br/><small>Port</small>"]:::neutral
    n102["Screen kept awake<br/><small>Port</small>"]:::neutral
    n103["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n104["What was said<br/><small>Port</small>"]:::neutral
    n105["Speech<br/><small>Port</small>"]:::neutral
    n106["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n107["Time turned by hand<br/><small>Port</small>"]:::neutral
    n108["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n109["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n110["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n111["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n112["Known designs, named<br/><small>Goal</small>"]:::neutral
    n113["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n114["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n115["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n116["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n117["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n120["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n121["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n128["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n129["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n134["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n135["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n136["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n137["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n144["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n145["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n153["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n154["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n157["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n158["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n161["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n162["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n167["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n168["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n180["Version 0.58.0<br/><small>Release</small>"]:::neutral
    n181["Version 0.59.0<br/><small>Release</small>"]:::neutral
    n182["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n183["Version 0.60.0<br/><small>Release</small>"]:::neutral
    n184["Version 0.61.0<br/><small>Release</small>"]:::neutral
    n185["Version 0.62.0<br/><small>Release</small>"]:::neutral
    n186["Version 0.63.0<br/><small>Release</small>"]:::neutral
    n187["Version 0.64.0<br/><small>Release</small>"]:::neutral
    n188["Version 0.65.0<br/><small>Release</small>"]:::neutral
    n189["Version 0.66.0<br/><small>Release</small>"]:::neutral
    n190["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n191["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n192["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n193["A person's access judged<br/><small>Function</small>"]:::held
    n194["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n195["The automatic merge<br/><small>Port</small>"]:::neutral
    n196["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n197["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n198["The branches<br/><small>Port</small>"]:::neutral
    n199["Branches kept in memory<br/><small>Function</small>"]:::held
    n200["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n201["The commits<br/><small>Port</small>"]:::neutral
    n202["Commits kept in memory<br/><small>Function</small>"]:::held
    n203["The commits a scenario keeps.<br/><small>Port</small>"]:::neutral
    n204["What a person declares, committed<br/><small>Architecture decision</small>"]:::held
    n205["An environment compared with its settings<br/><small>Function</small>"]:::held
    n206["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n207["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n208["Git's branches<br/><small>Implementation</small>"]:::neutral
    n209["Commits by git's command line<br/><small>Implementation</small>"]:::neutral
    n210["Git's command line<br/><small>Standard</small>"]:::neutral
    n211["Git's commits<br/><small>Standard</small>"]:::neutral
    n212["Git's configuration of the workspace<br/><small>Implementation</small>"]:::neutral
    n213["Git's configuration, read<br/><small>Standard</small>"]:::neutral
    n214["Git's configuration written in the repository<br/><small>Implementation</small>"]:::neutral
    n215["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n216["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n217["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n218["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n219["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n220["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n221["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n222["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n223["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n224["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n225["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n226["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n227["Git's settings in memory<br/><small>Function</small>"]:::held
    n228["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n229["Git's settings, given where the person works<br/><small>Port</small>"]:::neutral
    n230["A project's history on GitHub<br/><small>Function</small>"]:::held
    n231["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n232["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n233["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n234["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n235["Members kept in memory<br/><small>Function</small>"]:::held
    n236["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n237["Merged by a person<br/><small>Function</small>"]:::held
    n238["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n239["Merged when it holds<br/><small>Function</small>"]:::held
    n240["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n241["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n242["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n243["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n244["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n245["The members of a platform<br/><small>Port</small>"]:::neutral
    n246["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n247["Pull requests<br/><small>Port</small>"]:::neutral
    n248["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n249["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n250["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n251["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n252["A repository compared with its settings<br/><small>Function</small>"]:::held
    n253["A repository kept in memory<br/><small>Function</small>"]:::held
    n254["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n255["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n256["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n257["The runs of a repository<br/><small>Port</small>"]:::neutral
    n258["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n259["Runs kept in memory<br/><small>Function</small>"]:::held
    n260["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n261["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n262["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n263["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n264["Where a token lives<br/><small>Port</small>"]:::neutral
    n265["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n266["A clock stopped<br/><small>Function</small>"]:::held
    n267["Serving HTTP<br/><small>Port</small>"]:::neutral
    n268["Lines kept<br/><small>Function</small>"]:::held
    n269["The lines printed<br/><small>Port</small>"]:::neutral
    n270["Printing as it goes<br/><small>Port</small>"]:::neutral
    n271["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n272["The machine's timers<br/><small>Implementation</small>"]:::held
    n273["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n274["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n275["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n276["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n277["A server in memory<br/><small>Function</small>"]:::held
    n278["The server asked<br/><small>Port</small>"]:::neutral
    n279["The standard output<br/><small>Implementation</small>"]:::neutral
    n280["The clock<br/><small>Port</small>"]:::neutral
    n281["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n282["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n283["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n284["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n285["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n286["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n287["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n288["The device, in memory<br/><small>Scenario</small>"]:::held
    n289["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n290["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n291["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n292["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n293["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n294["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n295["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n296["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n297["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n298["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n299["In memory<br/><small>Technical choice</small>"]:::held
    n300["What the scenario of join checks<br/><small>Message catalog</small>"]:::neutral
    n301["Joined act by act<br/><small>Scenario</small>"]:::held
    n302["Who joins, and what they lack<br/><small>Decision</small>"]:::neutral
    n303["How the scenarios join a person<br/><small>Decision</small>"]:::neutral
    n304["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n305["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n306["Members given as decided<br/><small>Scenario</small>"]:::held
    n307["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n308["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n309["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n310["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n311["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n312["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n313["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n314["Merged by a person<br/><small>Environment</small>"]:::neutral
    n315["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n316["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n317["Documents without a format<br/><small>Scenario</small>"]:::held
    n318["Onboarded by role<br/><small>Scenario</small>"]:::held
    n319["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n320["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n321["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n322["A pull request opened<br/><small>Scenario</small>"]:::held
    n323["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n324["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n325["Running, in memory<br/><small>Scenario</small>"]:::held
    n326["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n327["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n328["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n329["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n330["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n331["The joining of the scenarios<br/><small>Function</small>"]:::held
    n332["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n333["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n334["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n335["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n336["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n337["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n338["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n339["A site made from its projects<br/><small>Scenario</small>"]:::held
    n340["Test<br/><small>Environment</small>"]:::neutral
    n341["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n342["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n343["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n344["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n345["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n346["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n347["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n348["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n349["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n350["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n351["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n352["The next version<br/><small>Shipment</small>"]:::held
    n353["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n354["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n355["On npm<br/><small>Shipment</small>"]:::held
    n356["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n357["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n358["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n359["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n360["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n361["Its rules held<br/><small>Obligation</small>"]:::neutral
    n362["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n363["What it states, published<br/><small>Obligation</small>"]:::neutral
    n364["The standard library<br/><small>Artefact</small>"]:::held
    n365["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n366["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n367["Exit status<br/><small>Standard</small>"]:::neutral
    n368["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n369["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n370["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n371["Node.js events<br/><small>Standard</small>"]:::neutral
    n372["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n373["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n374["npm's command line<br/><small>Standard</small>"]:::neutral
    n375["npm's manifest<br/><small>Standard</small>"]:::neutral
    n376["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n377["Browser<br/><small>Environment</small>"]:::neutral
    n378["commands<br/><small>Package</small>"]:::neutral
    n379["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n380["documents<br/><small>Package</small>"]:::neutral
    n381["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n382["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n383["Local<br/><small>Environment</small>"]:::neutral
    n384["npm<br/><small>Package</small>"]:::neutral
    n385["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n386["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n387["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n388["Positions in a file<br/><small>Standard</small>"]:::neutral
    n389["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n390["JSON formatting<br/><small>Decision</small>"]:::neutral
    n391["Text file<br/><small>Standard</small>"]:::neutral
    n392["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n393["Formats of an answer<br/><small>Port</small>"]:::neutral
    n394["Documents in JSON<br/><small>Function</small>"]:::held
    n395["A browser kept in memory<br/><small>Function</small>"]:::held
    n396["Browser script<br/><small>Port</small>"]:::neutral
    n397["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n398["A command's line, read<br/><small>Function</small>"]:::held
    n399["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n400["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n401["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n402["Project files<br/><small>Port</small>"]:::neutral
    n403["Files kept in memory<br/><small>Function</small>"]:::held
    n404["Files written<br/><small>Port</small>"]:::neutral
    n405["Headless browser<br/><small>Port</small>"]:::neutral
    n406["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n407["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n408["Long options<br/><small>Standard</small>"]:::neutral
    n409["The machine's files<br/><small>Implementation</small>"]:::neutral
    n410["What the machine must also have<br/><small>Port</small>"]:::neutral
    n411["Node's command line<br/><small>Implementation</small>"]:::neutral
    n412["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n413["The sources of each origin<br/><small>Port</small>"]:::neutral
    n414["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n415["Where a package comes from<br/><small>Port</small>"]:::neutral
    n416["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n417["What prepares a person's workspace<br/><small>Port</small>"]:::neutral
    n418["Playwright's API<br/><small>Standard</small>"]:::neutral
    n419["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n420["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n421["Playwright<br/><small>Package</small>"]:::held
    n422["Preparations kept in memory<br/><small>Function</small>"]:::held
    n423["The preparations a scenario keeps.<br/><small>Port</small>"]:::neutral
    n424["Commands of a program<br/><small>Port</small>"]:::neutral
    n425["Programs run<br/><small>Port</small>"]:::neutral
    n426["Programs run in memory<br/><small>Function</small>"]:::held
    n427["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n428["What repairs a project<br/><small>Port</small>"]:::neutral
    n429["Questions asked<br/><small>Port</small>"]:::neutral
    n430["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n431["Questions asked in memory<br/><small>Function</small>"]:::held
    n432["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n433["What a question says<br/><small>Message catalog</small>"]:::neutral
    n434["The options of every command<br/><small>Decision</small>"]:::neutral
    n435["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n436["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n437["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n438["List on several lines<br/><small>Syntax element</small>"]:::held
    n439["Type assertion<br/><small>Syntax element</small>"]:::held
    n440["Assignment<br/><small>Syntax element</small>"]:::held
    n441["Async function of a block<br/><small>Syntax element</small>"]:::held
    n442["Waiting<br/><small>Syntax element</small>"]:::held
    n443["Call<br/><small>Syntax element</small>"]:::held
    n444["Constant<br/><small>Syntax element</small>"]:::held
    n445["Default import<br/><small>Syntax element</small>"]:::held
    n446["Documentation comment<br/><small>Syntax element</small>"]:::held
    n447["Export<br/><small>Syntax element</small>"]:::held
    n448["Condition<br/><small>Syntax element</small>"]:::held
    n449["List on one line<br/><small>Syntax element</small>"]:::held
    n450["Comment<br/><small>Syntax element</small>"]:::held
    n451["Property access<br/><small>Syntax element</small>"]:::held
    n452["Title of a module<br/><small>Syntax element</small>"]:::held
    n453["Import of names<br/><small>Syntax element</small>"]:::held
    n454["Object on several lines<br/><small>Syntax element</small>"]:::held
    n455["Object<br/><small>Syntax element</small>"]:::held
    n456["Object type<br/><small>Syntax element</small>"]:::held
    n457["Optional property access<br/><small>Syntax element</small>"]:::held
    n458["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n459["Group<br/><small>Syntax element</small>"]:::held
    n460["Property<br/><small>Syntax element</small>"]:::held
    n461["Strict inequality<br/><small>Syntax element</small>"]:::held
    n462["Text<br/><small>Syntax element</small>"]:::held
    n463["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n464["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n465["CSSOM View<br/><small>Standard</small>"]:::neutral
    n466["HTTP<br/><small>Standard</small>"]:::neutral
    n467["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n468["Media types<br/><small>Standard</small>"]:::neutral
    n469["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n470["Server-sent events<br/><small>Standard</small>"]:::neutral
    n471["UI events<br/><small>Standard</small>"]:::neutral
    n472["URI<br/><small>Standard</small>"]:::neutral
    n473["Web Audio API<br/><small>Standard</small>"]:::neutral
    n474["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n109
  n2 -->|Serves| n109
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n109
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n109
  n7 -->|Serves| n109
  n8 -->|Serves| n114
  n9 -->|Serves| n114
  n9 -->|Depends on| n36
  n9 -->|Depends on| n8
  n10 -->|Serves| n114
  n10 -->|Depends on| n9
  n11 -->|Serves| n114
  n11 -->|Depends on| n38
  n12 -->|Serves| n111
  n13 -->|Serves| n111
  n14 -->|Serves| n111
  n15 -->|Serves| n114
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n36
  n15 -->|Depends on| n8
  n16 -->|Serves| n111
  n17 -->|Serves| n110
  n17 -->|Applied by| n28
  n17 -->|Applied by| n429
  n17 -->|Applied by| n48
  n18 -->|Serves| n110
  n18 -->|Part of| n25
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n257
  n18 -->|Depends on| n48
  n18 -->|Depends on| n21
  n18 -->|Depends on| n367
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n376
  n20 -->|Serves| n110
  n20 -->|Applied by| n25
  n20 -->|Applied by| n31
  n20 -->|Applied by| n27
  n20 -->|Applied by| n32
  n20 -->|Applied by| n84
  n21 -->|Written in| n397
  n22 -->|Serves| n110
  n22 -->|Part of| n25
  n22 -->|For| n6
  n22 -->|Depends on| n30
  n22 -->|Depends on| n24
  n22 -->|Depends on| n33
  n22 -->|Depends on| n53
  n22 -->|Depends on| n417
  n22 -->|Depends on| n425
  n22 -->|Depends on| n429
  n22 -->|Depends on| n201
  n22 -->|Depends on| n52
  n22 -->|Depends on| n21
  n22 -->|Depends on| n367
  n22 -->|Depends on| n376
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n23 -->|Serves| n110
  n23 -->|Applied by| n22
  n23 -->|Applied by| n417
  n25 -->|Depends on| n424
  n26 -->|Serves| n110
  n26 -->|Part of| n25
  n26 -->|For| n6
  n26 -->|Depends on| n35
  n26 -->|Depends on| n402
  n26 -->|Depends on| n425
  n26 -->|Depends on| n220
  n26 -->|Depends on| n21
  n26 -->|Depends on| n367
  n26 -->|Depends on| n376
  n26 -->|Depends on| n10
  n26 -->|Depends on| n11
  n26 -->|Depends on| n8
  n27 -->|Serves| n110
  n27 -->|Part of| n25
  n27 -->|For| n6
  n27 -->|Depends on| n34
  n27 -->|Depends on| n198
  n27 -->|Depends on| n247
  n27 -->|Depends on| n21
  n27 -->|Depends on| n367
  n27 -->|Depends on| n8
  n27 -->|Depends on| n376
  n27 -->|Depends on| n10
  n27 -->|Depends on| n11
  n28 -->|Serves| n110
  n28 -->|Part of| n25
  n28 -->|For| n6
  n28 -->|Depends on| n30
  n28 -->|Depends on| n33
  n28 -->|Depends on| n53
  n28 -->|Depends on| n425
  n28 -->|Depends on| n48
  n28 -->|Depends on| n429
  n28 -->|Depends on| n21
  n28 -->|Depends on| n367
  n28 -->|Depends on| n366
  n28 -->|Depends on| n376
  n28 -->|Depends on| n10
  n28 -->|Depends on| n11
  n29 -->|Serves| n110
  n29 -->|Applied by| n28
  n29 -->|Applied by| n30
  n31 -->|Serves| n110
  n31 -->|Part of| n25
  n31 -->|For| n6
  n31 -->|Depends on| n34
  n31 -->|Depends on| n198
  n31 -->|Depends on| n247
  n31 -->|Depends on| n241
  n31 -->|Depends on| n21
  n31 -->|Depends on| n367
  n31 -->|Depends on| n8
  n31 -->|Depends on| n376
  n31 -->|Depends on| n10
  n32 -->|Serves| n110
  n32 -->|Part of| n25
  n32 -->|For| n6
  n32 -->|Depends on| n33
  n32 -->|Depends on| n402
  n32 -->|Depends on| n425
  n32 -->|Depends on| n21
  n32 -->|Depends on| n367
  n32 -->|Depends on| n9
  n32 -->|Depends on| n376
  n32 -->|Depends on| n10
  n36 -->|Serves| n111
  n37 -->|Serves| n111
  n38 -->|Serves| n111
  n39 -->|Serves| n111
  n40 -->|Serves| n111
  n41 -->|Serves| n113
  n41 -->|Applied by| n53
  n41 -->|Applied by| n50
  n41 -->|Applied by| n49
  n41 -->|Applied by| n47
  n41 -->|Applied by| n48
  n41 -->|Applied by| n44
  n41 -->|Applied by| n45
  n41 -->|Applied by| n43
  n41 -->|Applied by| n46
  n41 -->|Applied by| n51
  n42 -->|Written in| n397
  n43 -->|Serves| n113
  n43 -->|Implements| n48
  n43 -->|Implements| n45
  n43 -->|Depends on| n8
  n44 -->|Implements| n48
  n44 -->|Depends on| n42
  n47 -->|Implements| n53
  n47 -->|Depends on| n50
  n47 -->|Depends on| n42
  n49 -->|Implements| n53
  n49 -->|Depends on| n42
  n51 -->|Implements| n46
  n51 -->|Depends on| n42
  n52 -->|Serves| n111
  n54 -->|Serves| n111
  n55 -->|Serves| n111
  n56 -->|Serves| n111
  n57 -->|Serves| n111
  n58 -->|Serves| n111
  n59 -->|Defined by| n58
  n59 -->|Queries written in| n62
  n59 -->|Read by| n46
  n60 -->|Defined by| n55
  n60 -->|Queries written in| n62
  n60 -->|Read by| n46
  n61 -->|Defined by| n56
  n61 -->|Queries written in| n62
  n61 -->|Read by| n46
  n63 -->|Defined by| n36
  n63 -->|Queries written in| n62
  n63 -->|Read by| n46
  n63 -->|Watches the globals| n66
  n64 -->|Serves| n111
  n65 -->|Serves| n111
  n67 -->|Serves| n111
  n68 -->|Defined by| n67
  n68 -->|Queries written in| n62
  n68 -->|Read by| n46
  n69 -->|Serves| n111
  n70 -->|Serves| n111
  n71 -->|Written with| n76
  n71 -->|Serves| n111
  n72 -->|Serves| n111
  n74 -->|Written with| n76
  n74 -->|Serves| n111
  n75 -->|Serves| n111
  n76 -->|Written in| n73
  n77 -->|Serves| n116
  n78 -->|Serves| n116
  n79 -->|Serves| n113
  n80 -->|Serves| n116
  n81 -->|Serves| n112
  n82 -->|Serves| n112
  n83 -->|Serves| n112
  n84 -->|Serves| n112
  n85 -->|Serves| n112
  n86 -->|Serves| n112
  n87 -->|Serves| n112
  n89 -->|Implements| n102
  n89 -->|Implements| n103
  n90 -->|Implements| n88
  n90 -->|Depends on| n74
  n91 -->|Implements| n97
  n92 -->|Implements| n100
  n92 -->|Depends on| n471
  n93 -->|Implements| n101
  n94 -->|Implements| n105
  n94 -->|Depends on| n70
  n94 -->|Depends on| n474
  n95 -->|Implements| n102
  n95 -->|Depends on| n469
  n96 -->|Serves| n113
  n96 -->|Applied by| n101
  n96 -->|Applied by| n93
  n96 -->|Applied by| n99
  n96 -->|Applied by| n97
  n96 -->|Applied by| n91
  n96 -->|Applied by| n105
  n96 -->|Applied by| n94
  n96 -->|Applied by| n108
  n96 -->|Applied by| n104
  n96 -->|Applied by| n102
  n96 -->|Applied by| n95
  n96 -->|Applied by| n89
  n96 -->|Applied by| n103
  n96 -->|Applied by| n88
  n96 -->|Applied by| n90
  n96 -->|Applied by| n98
  n96 -->|Applied by| n107
  n98 -->|Implements| n88
  n98 -->|Implements| n107
  n98 -->|Depends on| n8
  n99 -->|Implements| n101
  n106 -->|Serves| n113
  n106 -->|Applied by| n100
  n106 -->|Applied by| n92
  n108 -->|Implements| n105
  n108 -->|Implements| n104
  n117 -->|Serves| n111
  n117 -->|Serves| n112
  n117 -->|Serves| n113
  n117 -->|Serves| n114
  n118 -->|Serves| n111
  n118 -->|Serves| n112
  n118 -->|Serves| n113
  n118 -->|Serves| n114
  n118 -->|Serves| n115
  n119 -->|Serves| n111
  n119 -->|Serves| n112
  n119 -->|Serves| n113
  n119 -->|Serves| n114
  n119 -->|Serves| n115
  n120 -->|Serves| n111
  n120 -->|Serves| n112
  n120 -->|Serves| n113
  n120 -->|Serves| n114
  n120 -->|Serves| n115
  n121 -->|Serves| n111
  n121 -->|Serves| n112
  n121 -->|Serves| n113
  n121 -->|Serves| n114
  n121 -->|Serves| n115
  n122 -->|Serves| n111
  n122 -->|Serves| n112
  n122 -->|Serves| n113
  n122 -->|Serves| n114
  n122 -->|Serves| n115
  n123 -->|Serves| n111
  n123 -->|Serves| n112
  n123 -->|Serves| n113
  n123 -->|Serves| n114
  n123 -->|Serves| n115
  n124 -->|Serves| n111
  n124 -->|Serves| n112
  n124 -->|Serves| n113
  n124 -->|Serves| n114
  n124 -->|Serves| n115
  n125 -->|Serves| n111
  n125 -->|Serves| n112
  n125 -->|Serves| n113
  n125 -->|Serves| n114
  n125 -->|Serves| n115
  n125 -->|Serves| n116
  n126 -->|Serves| n111
  n126 -->|Serves| n112
  n126 -->|Serves| n113
  n126 -->|Serves| n114
  n126 -->|Serves| n115
  n126 -->|Serves| n116
  n127 -->|Serves| n111
  n127 -->|Serves| n112
  n127 -->|Serves| n113
  n127 -->|Serves| n114
  n127 -->|Serves| n115
  n127 -->|Serves| n116
  n128 -->|Serves| n111
  n128 -->|Serves| n112
  n128 -->|Serves| n113
  n128 -->|Serves| n114
  n128 -->|Serves| n115
  n128 -->|Serves| n116
  n129 -->|Serves| n111
  n129 -->|Serves| n112
  n129 -->|Serves| n113
  n129 -->|Serves| n114
  n129 -->|Serves| n115
  n129 -->|Serves| n116
  n130 -->|Serves| n111
  n130 -->|Serves| n112
  n130 -->|Serves| n113
  n130 -->|Serves| n114
  n131 -->|Serves| n111
  n131 -->|Serves| n112
  n131 -->|Serves| n113
  n131 -->|Serves| n114
  n131 -->|Serves| n115
  n131 -->|Serves| n116
  n132 -->|Serves| n111
  n132 -->|Serves| n112
  n132 -->|Serves| n113
  n132 -->|Serves| n114
  n132 -->|Serves| n115
  n132 -->|Serves| n116
  n133 -->|Serves| n110
  n133 -->|Serves| n111
  n133 -->|Serves| n112
  n133 -->|Serves| n113
  n133 -->|Serves| n114
  n133 -->|Serves| n115
  n133 -->|Serves| n116
  n134 -->|Serves| n110
  n134 -->|Serves| n111
  n134 -->|Serves| n112
  n134 -->|Serves| n113
  n134 -->|Serves| n114
  n134 -->|Serves| n115
  n134 -->|Serves| n116
  n135 -->|Serves| n110
  n135 -->|Serves| n111
  n135 -->|Serves| n112
  n135 -->|Serves| n113
  n135 -->|Serves| n114
  n135 -->|Serves| n115
  n135 -->|Serves| n116
  n136 -->|Serves| n110
  n136 -->|Serves| n111
  n136 -->|Serves| n112
  n136 -->|Serves| n113
  n136 -->|Serves| n114
  n136 -->|Serves| n115
  n136 -->|Serves| n116
  n137 -->|Serves| n110
  n137 -->|Serves| n111
  n137 -->|Serves| n112
  n137 -->|Serves| n113
  n137 -->|Serves| n114
  n137 -->|Serves| n115
  n137 -->|Serves| n116
  n138 -->|Serves| n110
  n138 -->|Serves| n111
  n138 -->|Serves| n112
  n138 -->|Serves| n113
  n138 -->|Serves| n114
  n138 -->|Serves| n115
  n138 -->|Serves| n116
  n139 -->|Serves| n110
  n139 -->|Serves| n111
  n139 -->|Serves| n112
  n139 -->|Serves| n113
  n139 -->|Serves| n114
  n139 -->|Serves| n115
  n139 -->|Serves| n116
  n140 -->|Serves| n110
  n140 -->|Serves| n111
  n140 -->|Serves| n112
  n140 -->|Serves| n113
  n140 -->|Serves| n114
  n140 -->|Serves| n115
  n140 -->|Serves| n116
  n141 -->|Serves| n110
  n141 -->|Serves| n111
  n141 -->|Serves| n112
  n141 -->|Serves| n113
  n141 -->|Serves| n114
  n141 -->|Serves| n115
  n141 -->|Serves| n116
  n142 -->|Serves| n110
  n142 -->|Serves| n111
  n142 -->|Serves| n112
  n142 -->|Serves| n113
  n142 -->|Serves| n114
  n142 -->|Serves| n115
  n142 -->|Serves| n116
  n143 -->|Serves| n110
  n143 -->|Serves| n111
  n143 -->|Serves| n112
  n143 -->|Serves| n113
  n143 -->|Serves| n114
  n143 -->|Serves| n115
  n143 -->|Serves| n116
  n144 -->|Serves| n110
  n144 -->|Serves| n111
  n144 -->|Serves| n112
  n144 -->|Serves| n113
  n144 -->|Serves| n114
  n144 -->|Serves| n115
  n144 -->|Serves| n116
  n145 -->|Serves| n111
  n145 -->|Serves| n112
  n145 -->|Serves| n113
  n145 -->|Serves| n114
  n146 -->|Serves| n110
  n146 -->|Serves| n111
  n146 -->|Serves| n112
  n146 -->|Serves| n113
  n146 -->|Serves| n114
  n146 -->|Serves| n115
  n146 -->|Serves| n116
  n147 -->|Serves| n110
  n147 -->|Serves| n111
  n147 -->|Serves| n112
  n147 -->|Serves| n113
  n147 -->|Serves| n114
  n147 -->|Serves| n115
  n147 -->|Serves| n116
  n148 -->|Serves| n110
  n148 -->|Serves| n111
  n148 -->|Serves| n112
  n148 -->|Serves| n113
  n148 -->|Serves| n114
  n148 -->|Serves| n115
  n148 -->|Serves| n116
  n149 -->|Serves| n110
  n149 -->|Serves| n111
  n149 -->|Serves| n112
  n149 -->|Serves| n113
  n149 -->|Serves| n114
  n149 -->|Serves| n115
  n149 -->|Serves| n116
  n150 -->|Serves| n110
  n150 -->|Serves| n111
  n150 -->|Serves| n112
  n150 -->|Serves| n113
  n150 -->|Serves| n114
  n150 -->|Serves| n115
  n150 -->|Serves| n116
  n151 -->|Serves| n109
  n151 -->|Serves| n110
  n151 -->|Serves| n111
  n151 -->|Serves| n112
  n151 -->|Serves| n113
  n151 -->|Serves| n114
  n151 -->|Serves| n115
  n151 -->|Serves| n116
  n152 -->|Serves| n109
  n152 -->|Serves| n110
  n152 -->|Serves| n111
  n152 -->|Serves| n112
  n152 -->|Serves| n113
  n152 -->|Serves| n114
  n152 -->|Serves| n115
  n152 -->|Serves| n116
  n153 -->|Serves| n109
  n153 -->|Serves| n110
  n153 -->|Serves| n111
  n153 -->|Serves| n112
  n153 -->|Serves| n113
  n153 -->|Serves| n114
  n153 -->|Serves| n115
  n153 -->|Serves| n116
  n154 -->|Serves| n109
  n154 -->|Serves| n110
  n154 -->|Serves| n111
  n154 -->|Serves| n112
  n154 -->|Serves| n113
  n154 -->|Serves| n114
  n154 -->|Serves| n115
  n154 -->|Serves| n116
  n155 -->|Serves| n109
  n155 -->|Serves| n110
  n155 -->|Serves| n111
  n155 -->|Serves| n112
  n155 -->|Serves| n113
  n155 -->|Serves| n114
  n155 -->|Serves| n115
  n155 -->|Serves| n116
  n156 -->|Serves| n109
  n156 -->|Serves| n110
  n156 -->|Serves| n111
  n156 -->|Serves| n112
  n156 -->|Serves| n113
  n156 -->|Serves| n114
  n156 -->|Serves| n115
  n156 -->|Serves| n116
  n157 -->|Serves| n109
  n157 -->|Serves| n110
  n157 -->|Serves| n111
  n157 -->|Serves| n112
  n157 -->|Serves| n113
  n157 -->|Serves| n114
  n157 -->|Serves| n115
  n157 -->|Serves| n116
  n158 -->|Serves| n111
  n158 -->|Serves| n112
  n158 -->|Serves| n113
  n158 -->|Serves| n114
  n159 -->|Serves| n109
  n159 -->|Serves| n110
  n159 -->|Serves| n111
  n159 -->|Serves| n112
  n159 -->|Serves| n113
  n159 -->|Serves| n114
  n159 -->|Serves| n115
  n159 -->|Serves| n116
  n160 -->|Serves| n109
  n160 -->|Serves| n110
  n160 -->|Serves| n111
  n160 -->|Serves| n112
  n160 -->|Serves| n113
  n160 -->|Serves| n114
  n160 -->|Serves| n115
  n160 -->|Serves| n116
  n161 -->|Serves| n109
  n161 -->|Serves| n110
  n161 -->|Serves| n111
  n161 -->|Serves| n112
  n161 -->|Serves| n113
  n161 -->|Serves| n114
  n161 -->|Serves| n115
  n161 -->|Serves| n116
  n162 -->|Serves| n109
  n162 -->|Serves| n110
  n162 -->|Serves| n111
  n162 -->|Serves| n112
  n162 -->|Serves| n113
  n162 -->|Serves| n114
  n162 -->|Serves| n115
  n162 -->|Serves| n116
  n163 -->|Serves| n109
  n163 -->|Serves| n110
  n163 -->|Serves| n111
  n163 -->|Serves| n112
  n163 -->|Serves| n113
  n163 -->|Serves| n114
  n163 -->|Serves| n115
  n163 -->|Serves| n116
  n164 -->|Serves| n109
  n164 -->|Serves| n110
  n164 -->|Serves| n111
  n164 -->|Serves| n112
  n164 -->|Serves| n113
  n164 -->|Serves| n114
  n164 -->|Serves| n115
  n164 -->|Serves| n116
  n165 -->|Serves| n109
  n165 -->|Serves| n110
  n165 -->|Serves| n111
  n165 -->|Serves| n112
  n165 -->|Serves| n113
  n165 -->|Serves| n114
  n165 -->|Serves| n115
  n165 -->|Serves| n116
  n166 -->|Serves| n109
  n166 -->|Serves| n110
  n166 -->|Serves| n111
  n166 -->|Serves| n112
  n166 -->|Serves| n113
  n166 -->|Serves| n114
  n166 -->|Serves| n115
  n166 -->|Serves| n116
  n167 -->|Serves| n109
  n167 -->|Serves| n110
  n167 -->|Serves| n111
  n167 -->|Serves| n112
  n167 -->|Serves| n113
  n167 -->|Serves| n114
  n167 -->|Serves| n115
  n167 -->|Serves| n116
  n168 -->|Serves| n109
  n168 -->|Serves| n110
  n168 -->|Serves| n111
  n168 -->|Serves| n112
  n168 -->|Serves| n113
  n168 -->|Serves| n114
  n168 -->|Serves| n115
  n168 -->|Serves| n116
  n169 -->|Serves| n109
  n169 -->|Serves| n110
  n169 -->|Serves| n111
  n169 -->|Serves| n112
  n169 -->|Serves| n113
  n169 -->|Serves| n114
  n169 -->|Serves| n115
  n169 -->|Serves| n116
  n170 -->|Serves| n109
  n170 -->|Serves| n110
  n170 -->|Serves| n111
  n170 -->|Serves| n112
  n170 -->|Serves| n113
  n170 -->|Serves| n114
  n170 -->|Serves| n115
  n170 -->|Serves| n116
  n171 -->|Serves| n111
  n171 -->|Serves| n112
  n171 -->|Serves| n113
  n171 -->|Serves| n114
  n172 -->|Serves| n109
  n172 -->|Serves| n110
  n172 -->|Serves| n111
  n172 -->|Serves| n112
  n172 -->|Serves| n113
  n172 -->|Serves| n114
  n172 -->|Serves| n115
  n172 -->|Serves| n116
  n173 -->|Serves| n109
  n173 -->|Serves| n110
  n173 -->|Serves| n111
  n173 -->|Serves| n112
  n173 -->|Serves| n113
  n173 -->|Serves| n114
  n173 -->|Serves| n115
  n173 -->|Serves| n116
  n174 -->|Serves| n109
  n174 -->|Serves| n110
  n174 -->|Serves| n111
  n174 -->|Serves| n112
  n174 -->|Serves| n113
  n174 -->|Serves| n114
  n174 -->|Serves| n115
  n174 -->|Serves| n116
  n175 -->|Serves| n109
  n175 -->|Serves| n110
  n175 -->|Serves| n111
  n175 -->|Serves| n112
  n175 -->|Serves| n113
  n175 -->|Serves| n114
  n175 -->|Serves| n115
  n175 -->|Serves| n116
  n176 -->|Serves| n109
  n176 -->|Serves| n110
  n176 -->|Serves| n111
  n176 -->|Serves| n112
  n176 -->|Serves| n113
  n176 -->|Serves| n114
  n176 -->|Serves| n115
  n176 -->|Serves| n116
  n177 -->|Serves| n109
  n177 -->|Serves| n110
  n177 -->|Serves| n111
  n177 -->|Serves| n112
  n177 -->|Serves| n113
  n177 -->|Serves| n114
  n177 -->|Serves| n115
  n177 -->|Serves| n116
  n178 -->|Serves| n109
  n178 -->|Serves| n110
  n178 -->|Serves| n111
  n178 -->|Serves| n112
  n178 -->|Serves| n113
  n178 -->|Serves| n114
  n178 -->|Serves| n115
  n178 -->|Serves| n116
  n179 -->|Serves| n109
  n179 -->|Serves| n110
  n179 -->|Serves| n111
  n179 -->|Serves| n112
  n179 -->|Serves| n113
  n179 -->|Serves| n114
  n179 -->|Serves| n115
  n179 -->|Serves| n116
  n180 -->|Serves| n109
  n180 -->|Serves| n110
  n180 -->|Serves| n111
  n180 -->|Serves| n112
  n180 -->|Serves| n113
  n180 -->|Serves| n114
  n180 -->|Serves| n115
  n180 -->|Serves| n116
  n181 -->|Serves| n109
  n181 -->|Serves| n110
  n181 -->|Serves| n111
  n181 -->|Serves| n112
  n181 -->|Serves| n113
  n181 -->|Serves| n114
  n181 -->|Serves| n115
  n181 -->|Serves| n116
  n182 -->|Serves| n111
  n182 -->|Serves| n112
  n182 -->|Serves| n113
  n182 -->|Serves| n114
  n183 -->|Serves| n109
  n183 -->|Serves| n110
  n183 -->|Serves| n111
  n183 -->|Serves| n112
  n183 -->|Serves| n113
  n183 -->|Serves| n114
  n183 -->|Serves| n115
  n183 -->|Serves| n116
  n184 -->|Serves| n109
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n184 -->|Serves| n112
  n184 -->|Serves| n113
  n184 -->|Serves| n114
  n184 -->|Serves| n115
  n184 -->|Serves| n116
  n185 -->|Serves| n109
  n185 -->|Serves| n110
  n185 -->|Serves| n111
  n185 -->|Serves| n112
  n185 -->|Serves| n113
  n185 -->|Serves| n114
  n185 -->|Serves| n115
  n185 -->|Serves| n116
  n186 -->|Serves| n109
  n186 -->|Serves| n110
  n186 -->|Serves| n111
  n186 -->|Serves| n112
  n186 -->|Serves| n113
  n186 -->|Serves| n114
  n186 -->|Serves| n115
  n186 -->|Serves| n116
  n187 -->|Serves| n109
  n187 -->|Serves| n110
  n187 -->|Serves| n111
  n187 -->|Serves| n112
  n187 -->|Serves| n113
  n187 -->|Serves| n114
  n187 -->|Serves| n115
  n187 -->|Serves| n116
  n188 -->|Serves| n109
  n188 -->|Serves| n110
  n188 -->|Serves| n111
  n188 -->|Serves| n112
  n188 -->|Serves| n113
  n188 -->|Serves| n114
  n188 -->|Serves| n115
  n188 -->|Serves| n116
  n189 -->|Serves| n109
  n189 -->|Serves| n110
  n189 -->|Serves| n111
  n189 -->|Serves| n112
  n189 -->|Serves| n113
  n189 -->|Serves| n114
  n189 -->|Serves| n115
  n189 -->|Serves| n116
  n190 -->|Serves| n111
  n190 -->|Serves| n112
  n190 -->|Serves| n113
  n190 -->|Serves| n114
  n191 -->|Serves| n111
  n191 -->|Serves| n112
  n191 -->|Serves| n113
  n191 -->|Serves| n114
  n191 -->|Serves| n115
  n192 -->|Serves| n111
  n192 -->|Serves| n112
  n192 -->|Serves| n113
  n192 -->|Serves| n114
  n192 -->|Serves| n115
  n193 -->|Serves| n113
  n193 -->|Depends on| n261
  n193 -->|Depends on| n8
  n193 -->|Depends on| n194
  n194 -->|Written in| n397
  n196 -->|Implements| n195
  n196 -->|Depends on| n215
  n196 -->|Depends on| n222
  n196 -->|Depends on| n240
  n196 -->|Depends on| n369
  n196 -->|Depends on| n371
  n196 -->|Depends on| n367
  n197 -->|Implements| n195
  n197 -->|Depends on| n215
  n197 -->|Depends on| n222
  n197 -->|Depends on| n221
  n197 -->|Depends on| n369
  n197 -->|Depends on| n371
  n197 -->|Depends on| n367
  n197 -->|Depends on| n10
  n199 -->|Serves| n113
  n199 -->|Implements| n198
  n199 -->|Implements| n200
  n202 -->|Serves| n113
  n202 -->|Implements| n201
  n202 -->|Implements| n203
  n204 -->|Serves| n113
  n204 -->|Applied by| n209
  n204 -->|Applied by| n202
  n204 -->|Applied by| n201
  n205 -->|Serves| n113
  n205 -->|Depends on| n206
  n206 -->|Serves| n113
  n208 -->|Implements| n198
  n208 -->|Depends on| n210
  n208 -->|Depends on| n369
  n208 -->|Depends on| n371
  n208 -->|Depends on| n367
  n208 -->|Depends on| n10
  n208 -->|Depends on| n391
  n209 -->|Implements| n201
  n209 -->|Depends on| n210
  n209 -->|Depends on| n211
  n209 -->|Depends on| n369
  n209 -->|Depends on| n367
  n210 -->|Serves| n111
  n211 -->|Serves| n111
  n212 -->|Implements| n226
  n212 -->|Depends on| n210
  n212 -->|Depends on| n213
  n212 -->|Depends on| n369
  n212 -->|Depends on| n370
  n213 -->|Serves| n111
  n214 -->|Implements| n229
  n214 -->|Depends on| n210
  n214 -->|Depends on| n213
  n214 -->|Depends on| n369
  n214 -->|Depends on| n367
  n215 -->|Serves| n111
  n216 -->|Implements| n247
  n216 -->|Depends on| n222
  n216 -->|Depends on| n221
  n216 -->|Depends on| n369
  n216 -->|Depends on| n371
  n216 -->|Depends on| n367
  n216 -->|Depends on| n10
  n216 -->|Depends on| n11
  n216 -->|Depends on| n195
  n217 -->|Implements| n251
  n217 -->|Depends on| n222
  n217 -->|Depends on| n252
  n217 -->|Depends on| n250
  n217 -->|Depends on| n74
  n217 -->|Depends on| n369
  n217 -->|Depends on| n371
  n217 -->|Depends on| n367
  n217 -->|Depends on| n240
  n217 -->|Depends on| n8
  n217 -->|Depends on| n10
  n217 -->|Depends on| n11
  n218 -->|Implements| n257
  n218 -->|Depends on| n224
  n218 -->|Depends on| n223
  n218 -->|Depends on| n207
  n218 -->|Depends on| n16
  n218 -->|Depends on| n369
  n218 -->|Depends on| n371
  n218 -->|Depends on| n367
  n218 -->|Depends on| n370
  n218 -->|Depends on| n10
  n219 -->|Serves| n111
  n220 -->|Serves| n111
  n221 -->|Serves| n111
  n222 -->|Serves| n111
  n223 -->|Serves| n111
  n224 -->|Serves| n111
  n225 -->|Serves| n113
  n225 -->|Applied by| n212
  n225 -->|Applied by| n227
  n225 -->|Applied by| n226
  n225 -->|Applied by| n214
  n225 -->|Applied by| n229
  n227 -->|Serves| n113
  n227 -->|Implements| n226
  n227 -->|Implements| n228
  n227 -->|Implements| n229
  n230 -->|Serves| n113
  n230 -->|Implements| n401
  n230 -->|Depends on| n243
  n230 -->|Depends on| n219
  n231 -->|Serves| n113
  n231 -->|Applied by| n401
  n231 -->|Applied by| n243
  n231 -->|Applied by| n230
  n232 -->|Serves| n113
  n233 -->|Serves| n113
  n235 -->|Serves| n113
  n235 -->|Implements| n245
  n235 -->|Implements| n236
  n235 -->|Depends on| n244
  n237 -->|Serves| n113
  n237 -->|Implements| n241
  n238 -->|Serves| n113
  n238 -->|Implements| n241
  n238 -->|Depends on| n8
  n239 -->|Serves| n113
  n239 -->|Implements| n241
  n240 -->|Serves| n111
  n242 -->|Serves| n113
  n242 -->|Applied by| n241
  n242 -->|Applied by| n237
  n242 -->|Applied by| n239
  n242 -->|Applied by| n238
  n246 -->|Serves| n111
  n248 -->|Serves| n113
  n248 -->|Implements| n247
  n248 -->|Implements| n249
  n248 -->|Depends on| n222
  n248 -->|Depends on| n221
  n248 -->|Depends on| n10
  n252 -->|Serves| n113
  n252 -->|Depends on| n255
  n253 -->|Serves| n113
  n253 -->|Implements| n251
  n253 -->|Implements| n254
  n255 -->|Serves| n113
  n256 -->|Serves| n113
  n256 -->|Applied by| n240
  n256 -->|Applied by| n255
  n256 -->|Applied by| n252
  n256 -->|Applied by| n206
  n256 -->|Applied by| n205
  n256 -->|Applied by| n232
  n256 -->|Applied by| n251
  n256 -->|Applied by| n217
  n256 -->|Applied by| n254
  n256 -->|Applied by| n253
  n258 -->|Serves| n113
  n258 -->|Applied by| n207
  n258 -->|Applied by| n257
  n258 -->|Applied by| n218
  n258 -->|Applied by| n260
  n258 -->|Applied by| n259
  n259 -->|Serves| n113
  n259 -->|Implements| n257
  n259 -->|Implements| n260
  n262 -->|Implements| n264
  n262 -->|Depends on| n263
  n262 -->|Depends on| n246
  n262 -->|Depends on| n370
  n262 -->|Depends on| n8
  n262 -->|Depends on| n194
  n263 -->|Serves| n113
  n265 -->|Serves| n113
  n265 -->|Applied by| n262
  n265 -->|Applied by| n193
  n265 -->|Applied by| n264
  n265 -->|Applied by| n234
  n265 -->|Applied by| n416
  n266 -->|Serves| n113
  n266 -->|Implements| n280
  n266 -->|Depends on| n276
  n268 -->|Serves| n113
  n268 -->|Implements| n270
  n268 -->|Implements| n269
  n271 -->|Implements| n280
  n272 -->|Implements| n281
  n273 -->|Implements| n267
  n274 -->|Serves| n113
  n274 -->|Applied by| n280
  n274 -->|Applied by| n281
  n274 -->|Applied by| n267
  n274 -->|Applied by| n270
  n274 -->|Applied by| n271
  n274 -->|Applied by| n272
  n274 -->|Applied by| n273
  n274 -->|Applied by| n279
  n274 -->|Applied by| n266
  n274 -->|Applied by| n277
  n274 -->|Applied by| n268
  n275 -->|Written in| n397
  n277 -->|Serves| n113
  n277 -->|Implements| n267
  n277 -->|Implements| n278
  n277 -->|Depends on| n371
  n277 -->|Depends on| n466
  n277 -->|Depends on| n10
  n277 -->|Depends on| n275
  n279 -->|Implements| n270
  n282 -->|Written in| n397
  n283 -->|Verifies| n193
  n283 -->|In| n340
  n283 -->|Depends on| n193
  n283 -->|Depends on| n284
  n283 -->|Depends on| n282
  n285 -->|Chooses| n237
  n285 -->|In| n314
  n285 -->|Follows| n87
  n285 -->|Serves| n113
  n286 -->|Verifies| n2
  n286 -->|In| n340
  n286 -->|Depends on| n5
  n286 -->|Depends on| n330
  n286 -->|Depends on| n328
  n287 -->|Chooses| n47
  n287 -->|In| n340
  n287 -->|Follows| n82
  n287 -->|Serves| n113
  n288 -->|Verifies| n99
  n288 -->|Verifies| n108
  n288 -->|Verifies| n89
  n288 -->|Verifies| n98
  n288 -->|In| n340
  n288 -->|Depends on| n101
  n288 -->|Depends on| n105
  n288 -->|Depends on| n104
  n288 -->|Depends on| n102
  n288 -->|Depends on| n103
  n288 -->|Depends on| n88
  n288 -->|Depends on| n107
  n288 -->|Depends on| n330
  n288 -->|Depends on| n8
  n288 -->|Depends on| n328
  n289 -->|Verifies| n15
  n289 -->|In| n340
  n289 -->|Depends on| n15
  n289 -->|Depends on| n330
  n289 -->|Depends on| n8
  n289 -->|Depends on| n328
  n290 -->|Serves| n113
  n290 -->|Applied by| n285
  n290 -->|Applied by| n345
  n291 -->|Verifies| n253
  n291 -->|Verifies| n205
  n291 -->|In| n340
  n291 -->|Depends on| n251
  n291 -->|Depends on| n254
  n291 -->|Depends on| n205
  n291 -->|Depends on| n330
  n291 -->|Depends on| n328
  n291 -->|Depends on| n8
  n292 -->|Chooses| n394
  n292 -->|In| n340
  n292 -->|Follows| n85
  n292 -->|Serves| n113
  n293 -->|Verifies| n227
  n293 -->|In| n340
  n293 -->|Depends on| n226
  n293 -->|Depends on| n228
  n293 -->|Depends on| n295
  n293 -->|Depends on| n294
  n294 -->|Written in| n397
  n296 -->|Chooses| n230
  n296 -->|In| n340
  n296 -->|Follows| n85
  n296 -->|Serves| n113
  n297 -->|Verifies| n230
  n297 -->|Verifies| n334
  n297 -->|In| n340
  n297 -->|Depends on| n401
  n297 -->|Depends on| n330
  n297 -->|Depends on| n328
  n298 -->|Serves| n113
  n298 -->|Applied by| n299
  n298 -->|Applied by| n343
  n298 -->|Applied by| n337
  n298 -->|Applied by| n323
  n298 -->|Applied by| n292
  n298 -->|Applied by| n296
  n298 -->|Applied by| n287
  n299 -->|Chooses| n99
  n299 -->|Chooses| n108
  n299 -->|Chooses| n89
  n299 -->|Chooses| n98
  n299 -->|Chooses| n403
  n299 -->|Chooses| n227
  n299 -->|Chooses| n395
  n299 -->|Chooses| n253
  n299 -->|Chooses| n199
  n299 -->|Chooses| n248
  n299 -->|Chooses| n426
  n299 -->|Chooses| n266
  n299 -->|Chooses| n277
  n299 -->|Chooses| n268
  n299 -->|Chooses| n259
  n299 -->|Chooses| n43
  n299 -->|Chooses| n2
  n299 -->|Chooses| n238
  n299 -->|Chooses| n431
  n299 -->|Chooses| n422
  n299 -->|Chooses| n202
  n299 -->|In| n340
  n299 -->|Follows| n87
  n299 -->|Serves| n113
  n300 -->|Written in| n397
  n301 -->|Verifies| n22
  n301 -->|Verifies| n422
  n301 -->|Verifies| n431
  n301 -->|Verifies| n341
  n301 -->|Verifies| n47
  n301 -->|Verifies| n426
  n301 -->|Verifies| n202
  n301 -->|Verifies| n331
  n301 -->|In| n340
  n301 -->|Depends on| n22
  n301 -->|Depends on| n423
  n301 -->|Depends on| n432
  n301 -->|Depends on| n427
  n301 -->|Depends on| n203
  n301 -->|Depends on| n302
  n301 -->|Depends on| n319
  n301 -->|Depends on| n303
  n301 -->|Depends on| n330
  n301 -->|Depends on| n21
  n301 -->|Depends on| n300
  n301 -->|Depends on| n367
  n304 -->|Verifies| n51
  n304 -->|In| n340
  n304 -->|Depends on| n46
  n304 -->|Depends on| n61
  n304 -->|Depends on| n60
  n304 -->|Depends on| n63
  n304 -->|Depends on| n8
  n304 -->|Depends on| n330
  n304 -->|Depends on| n328
  n305 -->|Verifies| n399
  n305 -->|Verifies| n398
  n305 -->|Verifies| n394
  n305 -->|In| n340
  n305 -->|Depends on| n399
  n305 -->|Depends on| n398
  n305 -->|Depends on| n329
  n305 -->|Depends on| n390
  n305 -->|Depends on| n408
  n305 -->|Depends on| n434
  n305 -->|Depends on| n367
  n305 -->|Depends on| n407
  n305 -->|Depends on| n328
  n305 -->|Depends on| n8
  n306 -->|Verifies| n233
  n306 -->|Verifies| n235
  n306 -->|In| n340
  n306 -->|Depends on| n245
  n306 -->|Depends on| n236
  n306 -->|Depends on| n233
  n306 -->|Depends on| n309
  n306 -->|Depends on| n328
  n306 -->|Depends on| n8
  n307 -->|Chooses| n235
  n307 -->|In| n340
  n307 -->|Follows| n85
  n307 -->|Serves| n113
  n308 -->|Serves| n113
  n308 -->|Applied by| n307
  n310 -->|Verifies| n237
  n310 -->|In| n314
  n310 -->|Depends on| n241
  n310 -->|Depends on| n316
  n310 -->|Depends on| n315
  n311 -->|Verifies| n27
  n311 -->|Verifies| n31
  n311 -->|Verifies| n199
  n311 -->|Verifies| n248
  n311 -->|Verifies| n336
  n311 -->|In| n340
  n311 -->|Depends on| n31
  n311 -->|Depends on| n27
  n311 -->|Depends on| n200
  n311 -->|Depends on| n249
  n311 -->|Depends on| n247
  n311 -->|Depends on| n330
  n311 -->|Depends on| n21
  n311 -->|Depends on| n328
  n311 -->|Depends on| n8
  n311 -->|Depends on| n367
  n312 -->|Verifies| n238
  n312 -->|In| n340
  n312 -->|Depends on| n241
  n312 -->|Depends on| n316
  n312 -->|Depends on| n315
  n313 -->|Verifies| n239
  n313 -->|In| n344
  n313 -->|Depends on| n241
  n313 -->|Depends on| n316
  n313 -->|Depends on| n315
  n315 -->|Written in| n332
  n317 -->|Verifies| n399
  n317 -->|Verifies| n398
  n317 -->|In| n346
  n317 -->|Depends on| n399
  n317 -->|Depends on| n329
  n317 -->|Depends on| n367
  n317 -->|Depends on| n407
  n317 -->|Depends on| n328
  n318 -->|Verifies| n28
  n318 -->|Verifies| n333
  n318 -->|Verifies| n341
  n318 -->|Verifies| n47
  n318 -->|Verifies| n426
  n318 -->|In| n340
  n318 -->|Depends on| n28
  n318 -->|Depends on| n427
  n318 -->|Depends on| n319
  n318 -->|Depends on| n330
  n318 -->|Depends on| n21
  n318 -->|Depends on| n328
  n318 -->|Depends on| n367
  n318 -->|Depends on| n366
  n318 -->|Depends on| n376
  n318 -->|Depends on| n10
  n318 -->|Depends on| n8
  n320 -->|Verifies| n28
  n320 -->|Verifies| n431
  n320 -->|Verifies| n43
  n320 -->|Verifies| n341
  n320 -->|Verifies| n47
  n320 -->|In| n340
  n320 -->|Depends on| n28
  n320 -->|Depends on| n432
  n320 -->|Depends on| n45
  n320 -->|Depends on| n319
  n320 -->|Depends on| n21
  n320 -->|Depends on| n328
  n320 -->|Depends on| n8
  n321 -->|Verifies| n32
  n321 -->|Verifies| n426
  n321 -->|Verifies| n335
  n321 -->|In| n340
  n321 -->|Depends on| n32
  n321 -->|Depends on| n402
  n321 -->|Depends on| n427
  n321 -->|Depends on| n330
  n321 -->|Depends on| n21
  n321 -->|Depends on| n328
  n321 -->|Depends on| n8
  n321 -->|Depends on| n9
  n321 -->|Depends on| n367
  n322 -->|Verifies| n31
  n322 -->|Verifies| n199
  n322 -->|Verifies| n248
  n322 -->|Verifies| n336
  n322 -->|In| n340
  n322 -->|Depends on| n31
  n322 -->|Depends on| n200
  n322 -->|Depends on| n249
  n322 -->|Depends on| n330
  n322 -->|Depends on| n21
  n322 -->|Depends on| n328
  n322 -->|Depends on| n8
  n322 -->|Depends on| n367
  n323 -->|Chooses| n51
  n323 -->|In| n340
  n323 -->|Follows| n82
  n323 -->|Serves| n113
  n324 -->|Verifies| n253
  n324 -->|Verifies| n252
  n324 -->|In| n340
  n324 -->|Depends on| n251
  n324 -->|Depends on| n254
  n324 -->|Depends on| n252
  n324 -->|Depends on| n330
  n324 -->|Depends on| n328
  n324 -->|Depends on| n8
  n325 -->|Verifies| n266
  n325 -->|Verifies| n277
  n325 -->|Verifies| n268
  n325 -->|Verifies| n272
  n325 -->|In| n340
  n325 -->|Depends on| n280
  n325 -->|Depends on| n276
  n325 -->|Depends on| n267
  n325 -->|Depends on| n278
  n325 -->|Depends on| n281
  n325 -->|Depends on| n270
  n325 -->|Depends on| n269
  n325 -->|Depends on| n371
  n325 -->|Depends on| n10
  n325 -->|Depends on| n330
  n325 -->|Depends on| n328
  n326 -->|Verifies| n18
  n326 -->|Verifies| n259
  n326 -->|Verifies| n43
  n326 -->|Verifies| n327
  n326 -->|In| n340
  n326 -->|Depends on| n18
  n326 -->|Depends on| n260
  n326 -->|Depends on| n45
  n326 -->|Depends on| n330
  n326 -->|Depends on| n21
  n326 -->|Depends on| n328
  n326 -->|Depends on| n8
  n326 -->|Depends on| n10
  n326 -->|Depends on| n367
  n326 -->|Depends on| n376
  n327 -->|Serves| n113
  n327 -->|Implements| n19
  n327 -->|Depends on| n330
  n328 -->|Written in| n332
  n331 -->|Serves| n113
  n331 -->|Implements| n24
  n331 -->|Depends on| n303
  n333 -->|Serves| n113
  n333 -->|Implements| n30
  n333 -->|Depends on| n319
  n334 -->|Serves| n113
  n334 -->|Implements| n243
  n334 -->|Depends on| n330
  n335 -->|Serves| n113
  n335 -->|Implements| n33
  n335 -->|Depends on| n330
  n336 -->|Serves| n113
  n336 -->|Implements| n34
  n336 -->|Depends on| n330
  n337 -->|Chooses| n336
  n337 -->|Chooses| n335
  n337 -->|Chooses| n327
  n337 -->|Chooses| n338
  n337 -->|Chooses| n334
  n337 -->|Chooses| n333
  n337 -->|Chooses| n331
  n337 -->|Chooses| n341
  n337 -->|In| n340
  n337 -->|Follows| n87
  n337 -->|Serves| n113
  n338 -->|Serves| n113
  n338 -->|Implements| n35
  n338 -->|Depends on| n330
  n339 -->|Verifies| n26
  n339 -->|Verifies| n426
  n339 -->|Verifies| n403
  n339 -->|Verifies| n338
  n339 -->|In| n340
  n339 -->|Depends on| n26
  n339 -->|Depends on| n402
  n339 -->|Depends on| n404
  n339 -->|Depends on| n427
  n339 -->|Depends on| n330
  n339 -->|Depends on| n21
  n339 -->|Depends on| n328
  n339 -->|Depends on| n367
  n341 -->|Serves| n113
  n341 -->|Implements| n50
  n341 -->|Depends on| n319
  n342 -->|Verifies| n403
  n342 -->|Verifies| n395
  n342 -->|In| n340
  n342 -->|Depends on| n402
  n342 -->|Depends on| n404
  n342 -->|Depends on| n405
  n342 -->|Depends on| n396
  n342 -->|Depends on| n330
  n342 -->|Depends on| n328
  n342 -->|Depends on| n10
  n342 -->|Depends on| n8
  n343 -->|Chooses| n272
  n343 -->|In| n340
  n343 -->|Follows| n82
  n343 -->|Serves| n113
  n345 -->|Chooses| n239
  n345 -->|In| n344
  n345 -->|Follows| n87
  n345 -->|Serves| n113
  n347 -->|Serves| n116
  n348 -->|Serves| n116
  n349 -->|Serves| n116
  n350 -->|Serves| n116
  n351 -->|Serves| n116
  n351 -->|Applied by| n356
  n352 -->|Ships| n364
  n352 -->|Follows the policy| n365
  n354 -->|Runs elsewhere| n355
  n354 -->|Its writer's settings| n353
  n355 -->|Ships| n364
  n355 -->|Programs assembled for| n383
  n356 -->|Chooses| n238
  n356 -->|In| n383
  n356 -->|Follows| n87
  n357 -->|Serves| n116
  n359 -->|Runs elsewhere| n352
  n359 -->|Its writer's settings| n358
  n360 -->|Serves| n116
  n361 -->|Serves| n116
  n362 -->|Ships| n359
  n362 -->|Ships| n354
  n363 -->|Serves| n116
  n365 -->|Its obligations| n350
  n365 -->|Its obligations| n360
  n365 -->|Its obligations| n349
  n365 -->|Its obligations| n361
  n365 -->|Its obligations| n357
  n365 -->|Its obligations| n347
  n365 -->|Its obligations| n348
  n365 -->|Its obligations| n363
  n366 -->|Serves| n111
  n367 -->|Serves| n111
  n368 -->|Serves| n111
  n369 -->|Serves| n111
  n370 -->|Serves| n111
  n371 -->|Serves| n111
  n372 -->|Serves| n111
  n373 -->|Serves| n111
  n374 -->|Serves| n111
  n375 -->|Serves| n111
  n376 -->|Serves| n111
  n378 -->|Serves| n113
  n379 -->|Chooses| n394
  n379 -->|Chooses| n400
  n379 -->|Chooses| n49
  n379 -->|Chooses| n409
  n379 -->|Chooses| n271
  n379 -->|Chooses| n272
  n379 -->|Chooses| n273
  n379 -->|Chooses| n279
  n379 -->|Chooses| n51
  n379 -->|In| n383
  n380 -->|Serves| n113
  n381 -->|Serves| n113
  n381 -->|Applied by| n382
  n382 -->|In| n340
  n382 -->|Follows| n87
  n382 -->|Serves| n113
  n384 -->|Serves| n113
  n385 -->|Chooses| n92
  n385 -->|In| n377
  n386 -->|Chooses| n218
  n386 -->|In| n383
  n387 -->|Serves| n113
  n387 -->|Applied by| n379
  n387 -->|Applied by| n385
  n387 -->|Applied by| n386
  n388 -->|Serves| n111
  n389 -->|Serves| n111
  n391 -->|Serves| n111
  n392 -->|Serves| n111
  n394 -->|Serves| n113
  n394 -->|Implements| n393
  n394 -->|Depends on| n468
  n394 -->|Depends on| n390
  n394 -->|Depends on| n8
  n395 -->|Implements| n405
  n395 -->|Implements| n396
  n395 -->|Depends on| n8
  n398 -->|Serves| n113
  n398 -->|Depends on| n408
  n398 -->|Depends on| n434
  n398 -->|Depends on| n9
  n398 -->|Depends on| n8
  n399 -->|Serves| n113
  n399 -->|Depends on| n398
  n399 -->|Depends on| n393
  n399 -->|Depends on| n408
  n399 -->|Depends on| n434
  n399 -->|Depends on| n367
  n399 -->|Depends on| n11
  n399 -->|Depends on| n9
  n399 -->|Depends on| n407
  n400 -->|Implements| n424
  n400 -->|Depends on| n367
  n400 -->|Depends on| n399
  n403 -->|Implements| n402
  n403 -->|Implements| n404
  n403 -->|Depends on| n15
  n403 -->|Depends on| n10
  n407 -->|Written in| n397
  n408 -->|Serves| n111
  n409 -->|Implements| n402
  n409 -->|Depends on| n16
  n409 -->|Depends on| n370
  n411 -->|Implements| n424
  n411 -->|Depends on| n368
  n411 -->|Depends on| n367
  n411 -->|Depends on| n11
  n411 -->|Depends on| n399
  n412 -->|Implements| n425
  n412 -->|Depends on| n369
  n412 -->|Depends on| n371
  n412 -->|Depends on| n367
  n412 -->|Depends on| n376
  n414 -->|Serves| n113
  n418 -->|Serves| n111
  n419 -->|Implements| n405
  n419 -->|Uses| n421
  n419 -->|Depends on| n406
  n419 -->|Depends on| n418
  n419 -->|Depends on| n8
  n419 -->|Depends on| n74
  n420 -->|Implements| n410
  n420 -->|Uses| n421
  n420 -->|Depends on| n436
  n422 -->|Serves| n113
  n422 -->|Implements| n417
  n422 -->|Implements| n423
  n426 -->|Serves| n113
  n426 -->|Implements| n425
  n426 -->|Implements| n427
  n426 -->|Depends on| n367
  n426 -->|Depends on| n402
  n430 -->|Implements| n429
  n430 -->|Depends on| n437
  n430 -->|Depends on| n433
  n431 -->|Serves| n113
  n431 -->|Implements| n429
  n431 -->|Implements| n432
  n433 -->|Written in| n397
  n435 -->|Serves| n113
  n435 -->|Applied by| n424
  n435 -->|Applied by| n411
  n435 -->|Applied by| n400
  n435 -->|Applied by| n410
  n435 -->|Applied by| n420
  n435 -->|Applied by| n428
  n435 -->|Applied by| n402
  n435 -->|Applied by| n404
  n435 -->|Applied by| n409
  n435 -->|Applied by| n403
  n435 -->|Applied by| n405
  n435 -->|Applied by| n419
  n435 -->|Applied by| n396
  n435 -->|Applied by| n395
  n435 -->|Applied by| n415
  n436 -->|Written in| n397
  n438 -->|Defined by| n463
  n438 -->|Read in| n63
  n438 -->|Depends on| n463
  n439 -->|Defined by| n463
  n439 -->|Read in| n63
  n439 -->|Depends on| n463
  n440 -->|Defined by| n463
  n440 -->|Read in| n63
  n440 -->|Depends on| n463
  n441 -->|Defined by| n463
  n441 -->|Read in| n63
  n441 -->|Depends on| n463
  n442 -->|Defined by| n463
  n442 -->|Read in| n63
  n442 -->|Depends on| n463
  n443 -->|Defined by| n463
  n443 -->|Read in| n63
  n443 -->|Depends on| n463
  n444 -->|Defined by| n463
  n444 -->|Read in| n63
  n444 -->|Depends on| n463
  n445 -->|Defined by| n463
  n445 -->|Read in| n63
  n445 -->|Depends on| n463
  n445 -->|Depends on| n462
  n446 -->|Defined by| n463
  n446 -->|Read in| n63
  n446 -->|Depends on| n463
  n447 -->|Defined by| n463
  n447 -->|Read in| n63
  n447 -->|Depends on| n463
  n448 -->|Defined by| n463
  n448 -->|Read in| n63
  n448 -->|Depends on| n463
  n449 -->|Defined by| n463
  n449 -->|Read in| n63
  n449 -->|Depends on| n463
  n450 -->|Defined by| n463
  n450 -->|Read in| n63
  n450 -->|Depends on| n463
  n451 -->|Defined by| n463
  n451 -->|Read in| n63
  n451 -->|Depends on| n463
  n452 -->|Defined by| n463
  n452 -->|Read in| n63
  n452 -->|Depends on| n463
  n453 -->|Defined by| n463
  n453 -->|Read in| n63
  n453 -->|Depends on| n463
  n453 -->|Depends on| n462
  n454 -->|Defined by| n463
  n454 -->|Read in| n63
  n454 -->|Depends on| n463
  n455 -->|Defined by| n463
  n455 -->|Read in| n63
  n455 -->|Depends on| n463
  n455 -->|Depends on| n8
  n456 -->|Defined by| n463
  n456 -->|Read in| n63
  n456 -->|Depends on| n463
  n457 -->|Defined by| n463
  n457 -->|Read in| n63
  n457 -->|Depends on| n463
  n458 -->|Defined by| n463
  n458 -->|Read in| n63
  n458 -->|Depends on| n463
  n459 -->|Defined by| n463
  n459 -->|Read in| n63
  n459 -->|Depends on| n463
  n460 -->|Defined by| n463
  n460 -->|Read in| n63
  n460 -->|Depends on| n463
  n460 -->|Depends on| n462
  n461 -->|Defined by| n463
  n461 -->|Read in| n63
  n461 -->|Depends on| n463
  n462 -->|Defined by| n463
  n462 -->|Read in| n63
  n462 -->|Depends on| n463
  n464 -->|Defined by| n463
  n464 -->|Read in| n63
  n464 -->|Depends on| n463
  n465 -->|Serves| n111
  n466 -->|Serves| n111
  n467 -->|Serves| n111
  n468 -->|Serves| n111
  n469 -->|Serves| n111
  n470 -->|Serves| n111
  n471 -->|Serves| n111
  n472 -->|Serves| n111
  n473 -->|Serves| n111
  n474 -->|Serves| n111
  n52 -.->|Refines| n10
  n463 -.->|Refines| n391
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
