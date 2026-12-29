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
    n249["Pull requests<br/><small>Port</small>"]:::neutral
    n250["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n251["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n252["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n253["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n254["A repository compared with its settings<br/><small>Function</small>"]:::held
    n255["A repository kept in memory<br/><small>Function</small>"]:::held
    n256["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n257["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n258["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n259["The runs of a repository<br/><small>Port</small>"]:::neutral
    n260["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n261["Runs kept in memory<br/><small>Function</small>"]:::held
    n262["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n263["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n264["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n265["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n266["Where a token lives<br/><small>Port</small>"]:::neutral
    n267["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n268["A clock stopped<br/><small>Function</small>"]:::held
    n269["Serving HTTP<br/><small>Port</small>"]:::neutral
    n270["Lines kept<br/><small>Function</small>"]:::held
    n271["The lines printed<br/><small>Port</small>"]:::neutral
    n272["Printing as it goes<br/><small>Port</small>"]:::neutral
    n273["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n274["The machine's timers<br/><small>Implementation</small>"]:::held
    n275["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n276["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n277["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n278["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n279["A server in memory<br/><small>Function</small>"]:::held
    n280["The server asked<br/><small>Port</small>"]:::neutral
    n281["The standard output<br/><small>Implementation</small>"]:::neutral
    n282["The clock<br/><small>Port</small>"]:::neutral
    n283["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n284["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n285["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n286["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n287["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n288["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n289["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n290["The device, in memory<br/><small>Scenario</small>"]:::held
    n291["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n292["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n293["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n294["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n295["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n296["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n297["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n298["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n299["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n300["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n301["In memory<br/><small>Technical choice</small>"]:::held
    n302["What the scenario of join checks<br/><small>Message catalog</small>"]:::neutral
    n303["Joined act by act<br/><small>Scenario</small>"]:::held
    n304["Who joins, and what they lack<br/><small>Decision</small>"]:::neutral
    n305["How the scenarios join a person<br/><small>Decision</small>"]:::neutral
    n306["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n307["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n308["Members given as decided<br/><small>Scenario</small>"]:::held
    n309["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n310["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n311["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n312["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n313["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n314["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n315["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n316["Merged by a person<br/><small>Environment</small>"]:::neutral
    n317["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n318["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n319["Documents without a format<br/><small>Scenario</small>"]:::held
    n320["Onboarded by role<br/><small>Scenario</small>"]:::held
    n321["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n322["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n323["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n324["A pull request opened<br/><small>Scenario</small>"]:::held
    n325["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n326["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n327["Running, in memory<br/><small>Scenario</small>"]:::held
    n328["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n329["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n330["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n331["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n332["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n333["The joining of the scenarios<br/><small>Function</small>"]:::held
    n334["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n335["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n336["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n337["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n338["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n339["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n340["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n341["A site made from its projects<br/><small>Scenario</small>"]:::held
    n342["Test<br/><small>Environment</small>"]:::neutral
    n343["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n344["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n345["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n346["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n347["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n348["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n349["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n350["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n351["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n352["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n353["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n354["The next version<br/><small>Shipment</small>"]:::unknown
    n355["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n356["The npm workflow<br/><small>Artefact</small>"]:::held
    n357["On npm<br/><small>Shipment</small>"]:::unknown
    n358["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n359["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n360["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n361["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n362["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n363["Its rules held<br/><small>Obligation</small>"]:::neutral
    n364["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n365["What it states, published<br/><small>Obligation</small>"]:::neutral
    n366["The standard library<br/><small>Artefact</small>"]:::unknown
    n367["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n368["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n369["Exit status<br/><small>Standard</small>"]:::neutral
    n370["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n371["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n372["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n373["Node.js events<br/><small>Standard</small>"]:::neutral
    n374["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n375["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n376["npm's command line<br/><small>Standard</small>"]:::neutral
    n377["npm's manifest<br/><small>Standard</small>"]:::neutral
    n378["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n379["Browser<br/><small>Environment</small>"]:::neutral
    n380["commands<br/><small>Package</small>"]:::neutral
    n381["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n382["documents<br/><small>Package</small>"]:::neutral
    n383["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n384["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n385["Local<br/><small>Environment</small>"]:::neutral
    n386["npm<br/><small>Package</small>"]:::neutral
    n387["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n388["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n389["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n390["Positions in a file<br/><small>Standard</small>"]:::neutral
    n391["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n392["JSON formatting<br/><small>Decision</small>"]:::neutral
    n393["Text file<br/><small>Standard</small>"]:::neutral
    n394["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n395["Formats of an answer<br/><small>Port</small>"]:::neutral
    n396["Documents in JSON<br/><small>Function</small>"]:::held
    n397["A browser kept in memory<br/><small>Function</small>"]:::held
    n398["Browser script<br/><small>Port</small>"]:::neutral
    n399["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n400["A command's line, read<br/><small>Function</small>"]:::held
    n401["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n402["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n403["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n404["Project files<br/><small>Port</small>"]:::neutral
    n405["Files kept in memory<br/><small>Function</small>"]:::held
    n406["Files written<br/><small>Port</small>"]:::neutral
    n407["Headless browser<br/><small>Port</small>"]:::neutral
    n408["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n409["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n410["Long options<br/><small>Standard</small>"]:::neutral
    n411["The machine's files<br/><small>Implementation</small>"]:::neutral
    n412["What the machine must also have<br/><small>Port</small>"]:::neutral
    n413["Node's command line<br/><small>Implementation</small>"]:::neutral
    n414["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n415["The sources of each origin<br/><small>Port</small>"]:::neutral
    n416["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n417["Where a package comes from<br/><small>Port</small>"]:::neutral
    n418["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n419["What prepares a person's workspace<br/><small>Port</small>"]:::neutral
    n420["Playwright's API<br/><small>Standard</small>"]:::neutral
    n421["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n422["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n423["Playwright<br/><small>Package</small>"]:::held
    n424["Preparations kept in memory<br/><small>Function</small>"]:::held
    n425["The preparations a scenario keeps.<br/><small>Port</small>"]:::neutral
    n426["Commands of a program<br/><small>Port</small>"]:::neutral
    n427["Programs run<br/><small>Port</small>"]:::neutral
    n428["Programs run in memory<br/><small>Function</small>"]:::held
    n429["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n430["What repairs a project<br/><small>Port</small>"]:::neutral
    n431["Questions asked<br/><small>Port</small>"]:::neutral
    n432["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n433["Questions asked in memory<br/><small>Function</small>"]:::held
    n434["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n435["What a question says<br/><small>Message catalog</small>"]:::neutral
    n436["The options of every command<br/><small>Decision</small>"]:::neutral
    n437["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n438["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n439["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n440["List on several lines<br/><small>Syntax element</small>"]:::held
    n441["Type assertion<br/><small>Syntax element</small>"]:::held
    n442["Assignment<br/><small>Syntax element</small>"]:::held
    n443["Async function of a block<br/><small>Syntax element</small>"]:::held
    n444["Waiting<br/><small>Syntax element</small>"]:::held
    n445["Call<br/><small>Syntax element</small>"]:::held
    n446["Constant<br/><small>Syntax element</small>"]:::held
    n447["Default import<br/><small>Syntax element</small>"]:::held
    n448["Documentation comment<br/><small>Syntax element</small>"]:::held
    n449["Export<br/><small>Syntax element</small>"]:::held
    n450["Condition<br/><small>Syntax element</small>"]:::held
    n451["List on one line<br/><small>Syntax element</small>"]:::held
    n452["Comment<br/><small>Syntax element</small>"]:::held
    n453["Property access<br/><small>Syntax element</small>"]:::held
    n454["Title of a module<br/><small>Syntax element</small>"]:::held
    n455["Import of names<br/><small>Syntax element</small>"]:::held
    n456["Object on several lines<br/><small>Syntax element</small>"]:::held
    n457["Object<br/><small>Syntax element</small>"]:::held
    n458["Object type<br/><small>Syntax element</small>"]:::held
    n459["Optional property access<br/><small>Syntax element</small>"]:::held
    n460["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n461["Group<br/><small>Syntax element</small>"]:::held
    n462["Property<br/><small>Syntax element</small>"]:::held
    n463["Strict inequality<br/><small>Syntax element</small>"]:::held
    n464["Text<br/><small>Syntax element</small>"]:::held
    n465["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n466["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n467["CSSOM View<br/><small>Standard</small>"]:::neutral
    n468["HTTP<br/><small>Standard</small>"]:::neutral
    n469["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n470["Media types<br/><small>Standard</small>"]:::neutral
    n471["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n472["Server-sent events<br/><small>Standard</small>"]:::neutral
    n473["UI events<br/><small>Standard</small>"]:::neutral
    n474["URI<br/><small>Standard</small>"]:::neutral
    n475["Web Audio API<br/><small>Standard</small>"]:::neutral
    n476["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n431
  n17 -->|Applied by| n49
  n18 -->|Serves| n111
  n18 -->|Part of| n26
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n259
  n18 -->|Depends on| n49
  n18 -->|Depends on| n21
  n18 -->|Depends on| n369
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n378
  n20 -->|Serves| n111
  n20 -->|Applied by| n26
  n20 -->|Applied by| n32
  n20 -->|Applied by| n28
  n20 -->|Applied by| n33
  n20 -->|Applied by| n85
  n21 -->|Written in| n399
  n22 -->|Serves| n111
  n23 -->|Serves| n111
  n23 -->|Part of| n26
  n23 -->|For| n6
  n23 -->|Depends on| n31
  n23 -->|Depends on| n25
  n23 -->|Depends on| n34
  n23 -->|Depends on| n54
  n23 -->|Depends on| n419
  n23 -->|Depends on| n427
  n23 -->|Depends on| n431
  n23 -->|Depends on| n203
  n23 -->|Depends on| n53
  n23 -->|Depends on| n22
  n23 -->|Depends on| n21
  n23 -->|Depends on| n369
  n23 -->|Depends on| n378
  n23 -->|Depends on| n10
  n23 -->|Depends on| n8
  n23 -->|Depends on| n11
  n24 -->|Serves| n111
  n24 -->|Applied by| n23
  n24 -->|Applied by| n419
  n26 -->|Depends on| n426
  n27 -->|Serves| n111
  n27 -->|Part of| n26
  n27 -->|For| n6
  n27 -->|Depends on| n36
  n27 -->|Depends on| n404
  n27 -->|Depends on| n427
  n27 -->|Depends on| n222
  n27 -->|Depends on| n21
  n27 -->|Depends on| n369
  n27 -->|Depends on| n378
  n27 -->|Depends on| n10
  n27 -->|Depends on| n11
  n27 -->|Depends on| n8
  n28 -->|Serves| n111
  n28 -->|Part of| n26
  n28 -->|For| n6
  n28 -->|Depends on| n35
  n28 -->|Depends on| n200
  n28 -->|Depends on| n249
  n28 -->|Depends on| n21
  n28 -->|Depends on| n369
  n28 -->|Depends on| n8
  n28 -->|Depends on| n378
  n28 -->|Depends on| n10
  n28 -->|Depends on| n11
  n29 -->|Serves| n111
  n29 -->|Part of| n26
  n29 -->|For| n6
  n29 -->|Depends on| n31
  n29 -->|Depends on| n34
  n29 -->|Depends on| n54
  n29 -->|Depends on| n427
  n29 -->|Depends on| n49
  n29 -->|Depends on| n431
  n29 -->|Depends on| n21
  n29 -->|Depends on| n369
  n29 -->|Depends on| n368
  n29 -->|Depends on| n378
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
  n32 -->|Depends on| n249
  n32 -->|Depends on| n243
  n32 -->|Depends on| n21
  n32 -->|Depends on| n369
  n32 -->|Depends on| n8
  n32 -->|Depends on| n378
  n32 -->|Depends on| n10
  n33 -->|Serves| n111
  n33 -->|Part of| n26
  n33 -->|For| n6
  n33 -->|Depends on| n34
  n33 -->|Depends on| n404
  n33 -->|Depends on| n427
  n33 -->|Depends on| n21
  n33 -->|Depends on| n369
  n33 -->|Depends on| n9
  n33 -->|Depends on| n378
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
  n43 -->|Written in| n399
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
  n93 -->|Depends on| n473
  n94 -->|Implements| n102
  n95 -->|Implements| n106
  n95 -->|Depends on| n71
  n95 -->|Depends on| n476
  n96 -->|Implements| n103
  n96 -->|Depends on| n471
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
  n195 -->|Depends on| n263
  n195 -->|Depends on| n8
  n195 -->|Depends on| n196
  n196 -->|Written in| n399
  n198 -->|Implements| n197
  n198 -->|Depends on| n217
  n198 -->|Depends on| n224
  n198 -->|Depends on| n242
  n198 -->|Depends on| n371
  n198 -->|Depends on| n373
  n198 -->|Depends on| n369
  n199 -->|Implements| n197
  n199 -->|Depends on| n217
  n199 -->|Depends on| n224
  n199 -->|Depends on| n223
  n199 -->|Depends on| n371
  n199 -->|Depends on| n373
  n199 -->|Depends on| n369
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
  n210 -->|Depends on| n371
  n210 -->|Depends on| n373
  n210 -->|Depends on| n369
  n210 -->|Depends on| n10
  n210 -->|Depends on| n393
  n211 -->|Implements| n203
  n211 -->|Depends on| n212
  n211 -->|Depends on| n213
  n211 -->|Depends on| n371
  n211 -->|Depends on| n369
  n212 -->|Serves| n112
  n213 -->|Serves| n112
  n214 -->|Implements| n228
  n214 -->|Depends on| n212
  n214 -->|Depends on| n215
  n214 -->|Depends on| n371
  n214 -->|Depends on| n372
  n215 -->|Serves| n112
  n216 -->|Implements| n231
  n216 -->|Depends on| n212
  n216 -->|Depends on| n215
  n216 -->|Depends on| n371
  n216 -->|Depends on| n369
  n217 -->|Serves| n112
  n218 -->|Implements| n249
  n218 -->|Depends on| n224
  n218 -->|Depends on| n223
  n218 -->|Depends on| n371
  n218 -->|Depends on| n373
  n218 -->|Depends on| n369
  n218 -->|Depends on| n10
  n218 -->|Depends on| n11
  n218 -->|Depends on| n197
  n219 -->|Implements| n253
  n219 -->|Depends on| n224
  n219 -->|Depends on| n254
  n219 -->|Depends on| n252
  n219 -->|Depends on| n75
  n219 -->|Depends on| n371
  n219 -->|Depends on| n373
  n219 -->|Depends on| n369
  n219 -->|Depends on| n242
  n219 -->|Depends on| n8
  n219 -->|Depends on| n10
  n219 -->|Depends on| n11
  n220 -->|Implements| n259
  n220 -->|Depends on| n226
  n220 -->|Depends on| n225
  n220 -->|Depends on| n209
  n220 -->|Depends on| n16
  n220 -->|Depends on| n371
  n220 -->|Depends on| n373
  n220 -->|Depends on| n369
  n220 -->|Depends on| n372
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
  n232 -->|Implements| n403
  n232 -->|Depends on| n245
  n232 -->|Depends on| n221
  n233 -->|Serves| n114
  n233 -->|Applied by| n403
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
  n250 -->|Serves| n114
  n250 -->|Implements| n249
  n250 -->|Implements| n251
  n250 -->|Depends on| n224
  n250 -->|Depends on| n223
  n250 -->|Depends on| n10
  n254 -->|Serves| n114
  n254 -->|Depends on| n257
  n255 -->|Serves| n114
  n255 -->|Implements| n253
  n255 -->|Implements| n256
  n257 -->|Serves| n114
  n258 -->|Serves| n114
  n258 -->|Applied by| n242
  n258 -->|Applied by| n257
  n258 -->|Applied by| n254
  n258 -->|Applied by| n208
  n258 -->|Applied by| n207
  n258 -->|Applied by| n234
  n258 -->|Applied by| n253
  n258 -->|Applied by| n219
  n258 -->|Applied by| n256
  n258 -->|Applied by| n255
  n260 -->|Serves| n114
  n260 -->|Applied by| n209
  n260 -->|Applied by| n259
  n260 -->|Applied by| n220
  n260 -->|Applied by| n262
  n260 -->|Applied by| n261
  n261 -->|Serves| n114
  n261 -->|Implements| n259
  n261 -->|Implements| n262
  n264 -->|Implements| n266
  n264 -->|Depends on| n265
  n264 -->|Depends on| n248
  n264 -->|Depends on| n372
  n264 -->|Depends on| n8
  n264 -->|Depends on| n196
  n265 -->|Serves| n114
  n267 -->|Serves| n114
  n267 -->|Applied by| n264
  n267 -->|Applied by| n195
  n267 -->|Applied by| n266
  n267 -->|Applied by| n236
  n267 -->|Applied by| n418
  n268 -->|Serves| n114
  n268 -->|Implements| n282
  n268 -->|Depends on| n278
  n270 -->|Serves| n114
  n270 -->|Implements| n272
  n270 -->|Implements| n271
  n273 -->|Implements| n282
  n274 -->|Implements| n283
  n275 -->|Implements| n269
  n276 -->|Serves| n114
  n276 -->|Applied by| n282
  n276 -->|Applied by| n283
  n276 -->|Applied by| n269
  n276 -->|Applied by| n272
  n276 -->|Applied by| n273
  n276 -->|Applied by| n274
  n276 -->|Applied by| n275
  n276 -->|Applied by| n281
  n276 -->|Applied by| n268
  n276 -->|Applied by| n279
  n276 -->|Applied by| n270
  n277 -->|Written in| n399
  n279 -->|Serves| n114
  n279 -->|Implements| n269
  n279 -->|Implements| n280
  n279 -->|Depends on| n373
  n279 -->|Depends on| n468
  n279 -->|Depends on| n10
  n279 -->|Depends on| n277
  n281 -->|Implements| n272
  n284 -->|Written in| n399
  n285 -->|Verifies| n195
  n285 -->|In| n342
  n285 -->|Depends on| n195
  n285 -->|Depends on| n286
  n285 -->|Depends on| n284
  n287 -->|Chooses| n239
  n287 -->|In| n316
  n287 -->|Follows| n88
  n287 -->|Serves| n114
  n288 -->|Verifies| n2
  n288 -->|In| n342
  n288 -->|Depends on| n5
  n288 -->|Depends on| n332
  n288 -->|Depends on| n330
  n289 -->|Chooses| n48
  n289 -->|In| n342
  n289 -->|Follows| n83
  n289 -->|Serves| n114
  n290 -->|Verifies| n100
  n290 -->|Verifies| n109
  n290 -->|Verifies| n90
  n290 -->|Verifies| n99
  n290 -->|In| n342
  n290 -->|Depends on| n102
  n290 -->|Depends on| n106
  n290 -->|Depends on| n105
  n290 -->|Depends on| n103
  n290 -->|Depends on| n104
  n290 -->|Depends on| n89
  n290 -->|Depends on| n108
  n290 -->|Depends on| n332
  n290 -->|Depends on| n8
  n290 -->|Depends on| n330
  n291 -->|Verifies| n15
  n291 -->|In| n342
  n291 -->|Depends on| n15
  n291 -->|Depends on| n332
  n291 -->|Depends on| n8
  n291 -->|Depends on| n330
  n292 -->|Serves| n114
  n292 -->|Applied by| n287
  n292 -->|Applied by| n347
  n293 -->|Verifies| n255
  n293 -->|Verifies| n207
  n293 -->|In| n342
  n293 -->|Depends on| n253
  n293 -->|Depends on| n256
  n293 -->|Depends on| n207
  n293 -->|Depends on| n332
  n293 -->|Depends on| n330
  n293 -->|Depends on| n8
  n294 -->|Chooses| n396
  n294 -->|In| n342
  n294 -->|Follows| n86
  n294 -->|Serves| n114
  n295 -->|Verifies| n229
  n295 -->|In| n342
  n295 -->|Depends on| n228
  n295 -->|Depends on| n230
  n295 -->|Depends on| n297
  n295 -->|Depends on| n296
  n296 -->|Written in| n399
  n298 -->|Chooses| n232
  n298 -->|In| n342
  n298 -->|Follows| n86
  n298 -->|Serves| n114
  n299 -->|Verifies| n232
  n299 -->|Verifies| n336
  n299 -->|In| n342
  n299 -->|Depends on| n403
  n299 -->|Depends on| n332
  n299 -->|Depends on| n330
  n300 -->|Serves| n114
  n300 -->|Applied by| n301
  n300 -->|Applied by| n345
  n300 -->|Applied by| n339
  n300 -->|Applied by| n325
  n300 -->|Applied by| n294
  n300 -->|Applied by| n298
  n300 -->|Applied by| n289
  n301 -->|Chooses| n100
  n301 -->|Chooses| n109
  n301 -->|Chooses| n90
  n301 -->|Chooses| n99
  n301 -->|Chooses| n405
  n301 -->|Chooses| n229
  n301 -->|Chooses| n397
  n301 -->|Chooses| n255
  n301 -->|Chooses| n201
  n301 -->|Chooses| n250
  n301 -->|Chooses| n428
  n301 -->|Chooses| n268
  n301 -->|Chooses| n279
  n301 -->|Chooses| n270
  n301 -->|Chooses| n261
  n301 -->|Chooses| n44
  n301 -->|Chooses| n2
  n301 -->|Chooses| n240
  n301 -->|Chooses| n433
  n301 -->|Chooses| n424
  n301 -->|Chooses| n204
  n301 -->|In| n342
  n301 -->|Follows| n88
  n301 -->|Serves| n114
  n302 -->|Written in| n399
  n303 -->|Verifies| n23
  n303 -->|Verifies| n424
  n303 -->|Verifies| n433
  n303 -->|Verifies| n343
  n303 -->|Verifies| n48
  n303 -->|Verifies| n428
  n303 -->|Verifies| n204
  n303 -->|Verifies| n333
  n303 -->|In| n342
  n303 -->|Depends on| n23
  n303 -->|Depends on| n425
  n303 -->|Depends on| n434
  n303 -->|Depends on| n429
  n303 -->|Depends on| n205
  n303 -->|Depends on| n304
  n303 -->|Depends on| n321
  n303 -->|Depends on| n305
  n303 -->|Depends on| n332
  n303 -->|Depends on| n21
  n303 -->|Depends on| n302
  n303 -->|Depends on| n369
  n306 -->|Verifies| n52
  n306 -->|In| n342
  n306 -->|Depends on| n47
  n306 -->|Depends on| n62
  n306 -->|Depends on| n61
  n306 -->|Depends on| n64
  n306 -->|Depends on| n8
  n306 -->|Depends on| n332
  n306 -->|Depends on| n330
  n307 -->|Verifies| n401
  n307 -->|Verifies| n400
  n307 -->|Verifies| n396
  n307 -->|In| n342
  n307 -->|Depends on| n401
  n307 -->|Depends on| n400
  n307 -->|Depends on| n331
  n307 -->|Depends on| n392
  n307 -->|Depends on| n410
  n307 -->|Depends on| n436
  n307 -->|Depends on| n369
  n307 -->|Depends on| n409
  n307 -->|Depends on| n330
  n307 -->|Depends on| n8
  n308 -->|Verifies| n235
  n308 -->|Verifies| n237
  n308 -->|In| n342
  n308 -->|Depends on| n247
  n308 -->|Depends on| n238
  n308 -->|Depends on| n235
  n308 -->|Depends on| n311
  n308 -->|Depends on| n330
  n308 -->|Depends on| n8
  n309 -->|Chooses| n237
  n309 -->|In| n342
  n309 -->|Follows| n86
  n309 -->|Serves| n114
  n310 -->|Serves| n114
  n310 -->|Applied by| n309
  n312 -->|Verifies| n239
  n312 -->|In| n316
  n312 -->|Depends on| n243
  n312 -->|Depends on| n318
  n312 -->|Depends on| n317
  n313 -->|Verifies| n28
  n313 -->|Verifies| n32
  n313 -->|Verifies| n201
  n313 -->|Verifies| n250
  n313 -->|Verifies| n338
  n313 -->|In| n342
  n313 -->|Depends on| n32
  n313 -->|Depends on| n28
  n313 -->|Depends on| n202
  n313 -->|Depends on| n251
  n313 -->|Depends on| n249
  n313 -->|Depends on| n332
  n313 -->|Depends on| n21
  n313 -->|Depends on| n330
  n313 -->|Depends on| n8
  n313 -->|Depends on| n369
  n314 -->|Verifies| n240
  n314 -->|In| n342
  n314 -->|Depends on| n243
  n314 -->|Depends on| n318
  n314 -->|Depends on| n317
  n315 -->|Verifies| n241
  n315 -->|In| n346
  n315 -->|Depends on| n243
  n315 -->|Depends on| n318
  n315 -->|Depends on| n317
  n317 -->|Written in| n334
  n319 -->|Verifies| n401
  n319 -->|Verifies| n400
  n319 -->|In| n348
  n319 -->|Depends on| n401
  n319 -->|Depends on| n331
  n319 -->|Depends on| n369
  n319 -->|Depends on| n409
  n319 -->|Depends on| n330
  n320 -->|Verifies| n29
  n320 -->|Verifies| n335
  n320 -->|Verifies| n343
  n320 -->|Verifies| n48
  n320 -->|Verifies| n428
  n320 -->|In| n342
  n320 -->|Depends on| n29
  n320 -->|Depends on| n429
  n320 -->|Depends on| n321
  n320 -->|Depends on| n332
  n320 -->|Depends on| n21
  n320 -->|Depends on| n330
  n320 -->|Depends on| n369
  n320 -->|Depends on| n368
  n320 -->|Depends on| n378
  n320 -->|Depends on| n10
  n320 -->|Depends on| n8
  n322 -->|Verifies| n29
  n322 -->|Verifies| n433
  n322 -->|Verifies| n44
  n322 -->|Verifies| n343
  n322 -->|Verifies| n48
  n322 -->|In| n342
  n322 -->|Depends on| n29
  n322 -->|Depends on| n434
  n322 -->|Depends on| n46
  n322 -->|Depends on| n321
  n322 -->|Depends on| n21
  n322 -->|Depends on| n330
  n322 -->|Depends on| n8
  n323 -->|Verifies| n33
  n323 -->|Verifies| n428
  n323 -->|Verifies| n337
  n323 -->|In| n342
  n323 -->|Depends on| n33
  n323 -->|Depends on| n404
  n323 -->|Depends on| n429
  n323 -->|Depends on| n332
  n323 -->|Depends on| n21
  n323 -->|Depends on| n330
  n323 -->|Depends on| n8
  n323 -->|Depends on| n9
  n323 -->|Depends on| n369
  n324 -->|Verifies| n32
  n324 -->|Verifies| n201
  n324 -->|Verifies| n250
  n324 -->|Verifies| n338
  n324 -->|In| n342
  n324 -->|Depends on| n32
  n324 -->|Depends on| n202
  n324 -->|Depends on| n251
  n324 -->|Depends on| n332
  n324 -->|Depends on| n21
  n324 -->|Depends on| n330
  n324 -->|Depends on| n8
  n324 -->|Depends on| n369
  n325 -->|Chooses| n52
  n325 -->|In| n342
  n325 -->|Follows| n83
  n325 -->|Serves| n114
  n326 -->|Verifies| n255
  n326 -->|Verifies| n254
  n326 -->|In| n342
  n326 -->|Depends on| n253
  n326 -->|Depends on| n256
  n326 -->|Depends on| n254
  n326 -->|Depends on| n332
  n326 -->|Depends on| n330
  n326 -->|Depends on| n8
  n327 -->|Verifies| n268
  n327 -->|Verifies| n279
  n327 -->|Verifies| n270
  n327 -->|Verifies| n274
  n327 -->|In| n342
  n327 -->|Depends on| n282
  n327 -->|Depends on| n278
  n327 -->|Depends on| n269
  n327 -->|Depends on| n280
  n327 -->|Depends on| n283
  n327 -->|Depends on| n272
  n327 -->|Depends on| n271
  n327 -->|Depends on| n373
  n327 -->|Depends on| n10
  n327 -->|Depends on| n332
  n327 -->|Depends on| n330
  n328 -->|Verifies| n18
  n328 -->|Verifies| n261
  n328 -->|Verifies| n44
  n328 -->|Verifies| n329
  n328 -->|In| n342
  n328 -->|Depends on| n18
  n328 -->|Depends on| n262
  n328 -->|Depends on| n46
  n328 -->|Depends on| n332
  n328 -->|Depends on| n21
  n328 -->|Depends on| n330
  n328 -->|Depends on| n8
  n328 -->|Depends on| n10
  n328 -->|Depends on| n369
  n328 -->|Depends on| n378
  n329 -->|Serves| n114
  n329 -->|Implements| n19
  n329 -->|Depends on| n332
  n330 -->|Written in| n334
  n333 -->|Serves| n114
  n333 -->|Implements| n25
  n333 -->|Depends on| n305
  n335 -->|Serves| n114
  n335 -->|Implements| n31
  n335 -->|Depends on| n321
  n336 -->|Serves| n114
  n336 -->|Implements| n245
  n336 -->|Depends on| n332
  n337 -->|Serves| n114
  n337 -->|Implements| n34
  n337 -->|Depends on| n332
  n338 -->|Serves| n114
  n338 -->|Implements| n35
  n338 -->|Depends on| n332
  n339 -->|Chooses| n338
  n339 -->|Chooses| n337
  n339 -->|Chooses| n329
  n339 -->|Chooses| n340
  n339 -->|Chooses| n336
  n339 -->|Chooses| n335
  n339 -->|Chooses| n333
  n339 -->|Chooses| n343
  n339 -->|In| n342
  n339 -->|Follows| n88
  n339 -->|Serves| n114
  n340 -->|Serves| n114
  n340 -->|Implements| n36
  n340 -->|Depends on| n332
  n341 -->|Verifies| n27
  n341 -->|Verifies| n428
  n341 -->|Verifies| n405
  n341 -->|Verifies| n340
  n341 -->|In| n342
  n341 -->|Depends on| n27
  n341 -->|Depends on| n404
  n341 -->|Depends on| n406
  n341 -->|Depends on| n429
  n341 -->|Depends on| n332
  n341 -->|Depends on| n21
  n341 -->|Depends on| n330
  n341 -->|Depends on| n369
  n343 -->|Serves| n114
  n343 -->|Implements| n51
  n343 -->|Depends on| n321
  n344 -->|Verifies| n405
  n344 -->|Verifies| n397
  n344 -->|In| n342
  n344 -->|Depends on| n404
  n344 -->|Depends on| n406
  n344 -->|Depends on| n407
  n344 -->|Depends on| n398
  n344 -->|Depends on| n332
  n344 -->|Depends on| n330
  n344 -->|Depends on| n10
  n344 -->|Depends on| n8
  n345 -->|Chooses| n274
  n345 -->|In| n342
  n345 -->|Follows| n83
  n345 -->|Serves| n114
  n347 -->|Chooses| n241
  n347 -->|In| n346
  n347 -->|Follows| n88
  n347 -->|Serves| n114
  n349 -->|Serves| n117
  n350 -->|Serves| n117
  n351 -->|Serves| n117
  n352 -->|Serves| n117
  n353 -->|Serves| n117
  n353 -->|Applied by| n358
  n354 -->|Ships| n366
  n354 -->|Follows the policy| n367
  n356 -->|Runs elsewhere| n357
  n356 -->|Its writer's settings| n355
  n357 -->|Ships| n366
  n357 -->|Programs assembled for| n385
  n358 -->|Chooses| n240
  n358 -->|In| n385
  n358 -->|Follows| n88
  n359 -->|Serves| n117
  n361 -->|Runs elsewhere| n354
  n361 -->|Its writer's settings| n360
  n362 -->|Serves| n117
  n363 -->|Serves| n117
  n364 -->|Ships| n361
  n364 -->|Ships| n356
  n365 -->|Serves| n117
  n367 -->|Its obligations| n352
  n367 -->|Its obligations| n362
  n367 -->|Its obligations| n351
  n367 -->|Its obligations| n363
  n367 -->|Its obligations| n359
  n367 -->|Its obligations| n349
  n367 -->|Its obligations| n350
  n367 -->|Its obligations| n365
  n368 -->|Serves| n112
  n369 -->|Serves| n112
  n370 -->|Serves| n112
  n371 -->|Serves| n112
  n372 -->|Serves| n112
  n373 -->|Serves| n112
  n374 -->|Serves| n112
  n375 -->|Serves| n112
  n376 -->|Serves| n112
  n377 -->|Serves| n112
  n378 -->|Serves| n112
  n380 -->|Serves| n114
  n381 -->|Chooses| n396
  n381 -->|Chooses| n402
  n381 -->|Chooses| n50
  n381 -->|Chooses| n411
  n381 -->|Chooses| n273
  n381 -->|Chooses| n274
  n381 -->|Chooses| n275
  n381 -->|Chooses| n281
  n381 -->|Chooses| n52
  n381 -->|In| n385
  n382 -->|Serves| n114
  n383 -->|Serves| n114
  n383 -->|Applied by| n384
  n384 -->|In| n342
  n384 -->|Follows| n88
  n384 -->|Serves| n114
  n386 -->|Serves| n114
  n387 -->|Chooses| n93
  n387 -->|In| n379
  n388 -->|Chooses| n220
  n388 -->|In| n385
  n389 -->|Serves| n114
  n389 -->|Applied by| n381
  n389 -->|Applied by| n387
  n389 -->|Applied by| n388
  n390 -->|Serves| n112
  n391 -->|Serves| n112
  n393 -->|Serves| n112
  n394 -->|Serves| n112
  n396 -->|Serves| n114
  n396 -->|Implements| n395
  n396 -->|Depends on| n470
  n396 -->|Depends on| n392
  n396 -->|Depends on| n8
  n397 -->|Implements| n407
  n397 -->|Implements| n398
  n397 -->|Depends on| n8
  n400 -->|Serves| n114
  n400 -->|Depends on| n410
  n400 -->|Depends on| n436
  n400 -->|Depends on| n9
  n400 -->|Depends on| n8
  n401 -->|Serves| n114
  n401 -->|Depends on| n400
  n401 -->|Depends on| n395
  n401 -->|Depends on| n410
  n401 -->|Depends on| n436
  n401 -->|Depends on| n369
  n401 -->|Depends on| n11
  n401 -->|Depends on| n9
  n401 -->|Depends on| n409
  n402 -->|Implements| n426
  n402 -->|Depends on| n369
  n402 -->|Depends on| n401
  n405 -->|Implements| n404
  n405 -->|Implements| n406
  n405 -->|Depends on| n15
  n405 -->|Depends on| n10
  n409 -->|Written in| n399
  n410 -->|Serves| n112
  n411 -->|Implements| n404
  n411 -->|Depends on| n16
  n411 -->|Depends on| n372
  n413 -->|Implements| n426
  n413 -->|Depends on| n370
  n413 -->|Depends on| n369
  n413 -->|Depends on| n11
  n413 -->|Depends on| n401
  n414 -->|Implements| n427
  n414 -->|Depends on| n371
  n414 -->|Depends on| n373
  n414 -->|Depends on| n369
  n414 -->|Depends on| n378
  n416 -->|Serves| n114
  n420 -->|Serves| n112
  n421 -->|Implements| n407
  n421 -->|Uses| n423
  n421 -->|Depends on| n408
  n421 -->|Depends on| n420
  n421 -->|Depends on| n8
  n421 -->|Depends on| n75
  n422 -->|Implements| n412
  n422 -->|Uses| n423
  n422 -->|Depends on| n438
  n424 -->|Serves| n114
  n424 -->|Implements| n419
  n424 -->|Implements| n425
  n428 -->|Serves| n114
  n428 -->|Implements| n427
  n428 -->|Implements| n429
  n428 -->|Depends on| n369
  n428 -->|Depends on| n404
  n432 -->|Implements| n431
  n432 -->|Depends on| n439
  n432 -->|Depends on| n435
  n433 -->|Serves| n114
  n433 -->|Implements| n431
  n433 -->|Implements| n434
  n435 -->|Written in| n399
  n437 -->|Serves| n114
  n437 -->|Applied by| n426
  n437 -->|Applied by| n413
  n437 -->|Applied by| n402
  n437 -->|Applied by| n412
  n437 -->|Applied by| n422
  n437 -->|Applied by| n430
  n437 -->|Applied by| n404
  n437 -->|Applied by| n406
  n437 -->|Applied by| n411
  n437 -->|Applied by| n405
  n437 -->|Applied by| n407
  n437 -->|Applied by| n421
  n437 -->|Applied by| n398
  n437 -->|Applied by| n397
  n437 -->|Applied by| n417
  n438 -->|Written in| n399
  n440 -->|Defined by| n465
  n440 -->|Read in| n64
  n440 -->|Depends on| n465
  n441 -->|Defined by| n465
  n441 -->|Read in| n64
  n441 -->|Depends on| n465
  n442 -->|Defined by| n465
  n442 -->|Read in| n64
  n442 -->|Depends on| n465
  n443 -->|Defined by| n465
  n443 -->|Read in| n64
  n443 -->|Depends on| n465
  n444 -->|Defined by| n465
  n444 -->|Read in| n64
  n444 -->|Depends on| n465
  n445 -->|Defined by| n465
  n445 -->|Read in| n64
  n445 -->|Depends on| n465
  n446 -->|Defined by| n465
  n446 -->|Read in| n64
  n446 -->|Depends on| n465
  n447 -->|Defined by| n465
  n447 -->|Read in| n64
  n447 -->|Depends on| n465
  n447 -->|Depends on| n464
  n448 -->|Defined by| n465
  n448 -->|Read in| n64
  n448 -->|Depends on| n465
  n449 -->|Defined by| n465
  n449 -->|Read in| n64
  n449 -->|Depends on| n465
  n450 -->|Defined by| n465
  n450 -->|Read in| n64
  n450 -->|Depends on| n465
  n451 -->|Defined by| n465
  n451 -->|Read in| n64
  n451 -->|Depends on| n465
  n452 -->|Defined by| n465
  n452 -->|Read in| n64
  n452 -->|Depends on| n465
  n453 -->|Defined by| n465
  n453 -->|Read in| n64
  n453 -->|Depends on| n465
  n454 -->|Defined by| n465
  n454 -->|Read in| n64
  n454 -->|Depends on| n465
  n455 -->|Defined by| n465
  n455 -->|Read in| n64
  n455 -->|Depends on| n465
  n455 -->|Depends on| n464
  n456 -->|Defined by| n465
  n456 -->|Read in| n64
  n456 -->|Depends on| n465
  n457 -->|Defined by| n465
  n457 -->|Read in| n64
  n457 -->|Depends on| n465
  n457 -->|Depends on| n8
  n458 -->|Defined by| n465
  n458 -->|Read in| n64
  n458 -->|Depends on| n465
  n459 -->|Defined by| n465
  n459 -->|Read in| n64
  n459 -->|Depends on| n465
  n460 -->|Defined by| n465
  n460 -->|Read in| n64
  n460 -->|Depends on| n465
  n461 -->|Defined by| n465
  n461 -->|Read in| n64
  n461 -->|Depends on| n465
  n462 -->|Defined by| n465
  n462 -->|Read in| n64
  n462 -->|Depends on| n465
  n462 -->|Depends on| n464
  n463 -->|Defined by| n465
  n463 -->|Read in| n64
  n463 -->|Depends on| n465
  n464 -->|Defined by| n465
  n464 -->|Read in| n64
  n464 -->|Depends on| n465
  n466 -->|Defined by| n465
  n466 -->|Read in| n64
  n466 -->|Depends on| n465
  n467 -->|Serves| n112
  n468 -->|Serves| n112
  n469 -->|Serves| n112
  n470 -->|Serves| n112
  n471 -->|Serves| n112
  n472 -->|Serves| n112
  n473 -->|Serves| n112
  n474 -->|Serves| n112
  n475 -->|Serves| n112
  n476 -->|Serves| n112
  n53 -.->|Refines| n10
  n465 -.->|Refines| n393
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
