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
    n24["The library's commands<br/><small>Component</small>"]:::neutral
    n25["Make the repository's site<br/><small>Entry point</small>"]:::held
    n26["Merge a pull request<br/><small>Entry point</small>"]:::held
    n27["Onboard<br/><small>Entry point</small>"]:::held
    n28["The onboarding is the graph's<br/><small>Architecture decision</small>"]:::held
    n29["How a project onboards<br/><small>Port</small>"]:::neutral
    n30["Open a pull request<br/><small>Entry point</small>"]:::held
    n31["Propagate<br/><small>Entry point</small>"]:::held
    n32["How a version is carried<br/><small>Port</small>"]:::neutral
    n33["How pull requests are opened<br/><small>Port</small>"]:::neutral
    n34["How a site is made<br/><small>Port</small>"]:::neutral
  end
  subgraph ecmascript["Standard library · ECMAScript"]
    n35["ECMAScript<br/><small>Standard</small>"]:::neutral
    n36["ECMAScript reserved words<br/><small>Vocabulary</small>"]:::neutral
    n37["ECMAScript types<br/><small>Standard</small>"]:::neutral
    n38["Text run as code<br/><small>Vocabulary</small>"]:::neutral
    n39["Unicode escape of a text<br/><small>Standard</small>"]:::neutral
  end
  subgraph engine["Standard library · The engine"]
    n40["The engine is a provider<br/><small>Architecture decision</small>"]:::held
    n41["What the engine's adapters say<br/><small>Message catalog</small>"]:::neutral
    n42["Evidence kept in memory<br/><small>Function</small>"]:::held
    n43["Recorded by the engine<br/><small>Implementation</small>"]:::neutral
    n44["The evidence a scenario keeps<br/><small>Port</small>"]:::neutral
    n45["Reading a language<br/><small>Port</small>"]:::neutral
    n46["A project compiled by the engine that plays the scenario<br/><small>Implementation</small>"]:::held
    n47["The project's evidence<br/><small>Port</small>"]:::neutral
    n48["The project the engine prepared<br/><small>Implementation</small>"]:::neutral
    n49["The project of a scenario<br/><small>Port</small>"]:::neutral
    n50["Read by the engine<br/><small>Implementation</small>"]:::held
    n51["Trame references<br/><small>Standard</small>"]:::neutral
    n52["The project at hand<br/><small>Port</small>"]:::neutral
  end
  subgraph html["Standard library · HTML and CSS"]
    n53["WAI-ARIA<br/><small>Standard</small>"]:::neutral
    n54["CSS<br/><small>Standard</small>"]:::neutral
    n55["HTML<br/><small>Standard</small>"]:::neutral
    n56["SVG<br/><small>Standard</small>"]:::neutral
  end
  subgraph languages["Standard library · Languages"]
    n57["Bash scripts<br/><small>Standard</small>"]:::neutral
    n58["Bash<br/><small>Language</small>"]:::held
    n59["CSS style sheets<br/><small>Language</small>"]:::held
    n60["HTML markup<br/><small>Language</small>"]:::held
    n61["tree-sitter queries<br/><small>Standard</small>"]:::neutral
    n62["TypeScript<br/><small>Language</small>"]:::held
    n63["TypeScript's configuration of a project<br/><small>Standard</small>"]:::neutral
    n64["TypeScript's libraries of types<br/><small>Standard</small>"]:::neutral
    n65["Globals that reach outside<br/><small>Vocabulary</small>"]:::neutral
    n66["YAML<br/><small>Standard</small>"]:::neutral
    n67["YAML documents<br/><small>Language</small>"]:::held
  end
  subgraph measures["Standard library · Measures"]
    n68["ISO 8601 dates<br/><small>Standard</small>"]:::neutral
    n69["Language tags<br/><small>Standard</small>"]:::neutral
    n70["Ratio<br/><small>Quantity</small>"]:::neutral
    n71["Semantic versioning<br/><small>Standard</small>"]:::neutral
    n72["The language the symbols of units are written in: the same in most languages, as the SI writes them.<br/><small>Decision</small>"]:::neutral
    n73["Time<br/><small>Quantity</small>"]:::neutral
    n74["Units of measure<br/><small>Standard</small>"]:::neutral
    n75["Symbols of units<br/><small>Message catalog</small>"]:::neutral
  end
  subgraph packages["Standard library · Packages"]
    n76["The library of continuous integration<br/><small>Package</small>"]:::neutral
    n77["The judgment<br/><small>Package</small>"]:::neutral
    n78["Trame<br/><small>Package</small>"]:::neutral
    n79["The people of the repository<br/><small>Package</small>"]:::neutral
  end
  subgraph patterns["Standard library · Design patterns"]
    n80["Abstract Factory<br/><small>Design pattern</small>"]:::neutral
    n81["Adapter<br/><small>Design pattern</small>"]:::held
    n82["Bridge<br/><small>Design pattern</small>"]:::held
    n83["Command<br/><small>Design pattern</small>"]:::held
    n84["Plugin<br/><small>Design pattern</small>"]:::held
    n85["Repository<br/><small>Design pattern</small>"]:::neutral
    n86["Strategy<br/><small>Design pattern</small>"]:::held
  end
  subgraph platform["Standard library · Platform"]
    n87["Animation frames<br/><small>Port</small>"]:::neutral
    n88["The screen kept awake, in memory<br/><small>Function</small>"]:::held
    n89["The browser's frames<br/><small>Implementation</small>"]:::neutral
    n90["The browser's languages<br/><small>Implementation</small>"]:::neutral
    n91["The browser loads the page<br/><small>Implementation</small>"]:::neutral
    n92["The browser keeps the preferences<br/><small>Implementation</small>"]:::neutral
    n93["The browser's voice<br/><small>Implementation</small>"]:::neutral
    n94["The browser keeps the screen awake<br/><small>Implementation</small>"]:::neutral
    n95["The device's services, as ports<br/><small>Architecture decision</small>"]:::held
    n96["Languages of the device<br/><small>Port</small>"]:::neutral
    n97["Frames turned by hand<br/><small>Function</small>"]:::held
    n98["Preferences kept in memory<br/><small>Function</small>"]:::held
    n99["Loading of a page<br/><small>Port</small>"]:::neutral
    n100["Preferences<br/><small>Port</small>"]:::neutral
    n101["Screen kept awake<br/><small>Port</small>"]:::neutral
    n102["Whether the screen is kept awake<br/><small>Port</small>"]:::neutral
    n103["What was said<br/><small>Port</small>"]:::neutral
    n104["Speech<br/><small>Port</small>"]:::neutral
    n105["A component in a browser starts with its page<br/><small>Architecture decision</small>"]:::neutral
    n106["Time turned by hand<br/><small>Port</small>"]:::neutral
    n107["A voice that writes down<br/><small>Function</small>"]:::held
  end
  subgraph product["Standard library · Product"]
    n108["Who calls, named once<br/><small>Goal</small>"]:::neutral
    n109["Commands chosen, not written again<br/><small>Goal</small>"]:::neutral
    n110["A published value is cited, not copied<br/><small>Goal</small>"]:::neutral
    n111["Known designs, named<br/><small>Goal</small>"]:::neutral
    n112["Ports of the platform, realized once<br/><small>Goal</small>"]:::neutral
    n113["Shared operations instead of literals<br/><small>Goal</small>"]:::neutral
    n114["Rules applied, not written again<br/><small>Goal</small>"]:::neutral
    n115["Versions that hold<br/><small>Goal</small>"]:::neutral
  end
  subgraph releases["Standard library · Releases"]
    n116["Version 0.1.0<br/><small>Release</small>"]:::neutral
    n117["Version 0.10.0<br/><small>Release</small>"]:::neutral
    n118["Version 0.11.0<br/><small>Release</small>"]:::neutral
    n119["Version 0.11.1<br/><small>Release</small>"]:::neutral
    n120["Version 0.12.0<br/><small>Release</small>"]:::neutral
    n121["Version 0.13.0<br/><small>Release</small>"]:::neutral
    n122["Version 0.14.0<br/><small>Release</small>"]:::neutral
    n123["Version 0.15.0<br/><small>Release</small>"]:::neutral
    n124["Version 0.16.0<br/><small>Release</small>"]:::neutral
    n125["Version 0.17.0<br/><small>Release</small>"]:::neutral
    n126["Version 0.18.0<br/><small>Release</small>"]:::neutral
    n127["Version 0.18.1<br/><small>Release</small>"]:::neutral
    n128["Version 0.19.0<br/><small>Release</small>"]:::neutral
    n129["Version 0.2.0<br/><small>Release</small>"]:::neutral
    n130["Version 0.20.0<br/><small>Release</small>"]:::neutral
    n131["Version 0.21.0<br/><small>Release</small>"]:::neutral
    n132["Version 0.22.0<br/><small>Release</small>"]:::neutral
    n133["Version 0.22.1<br/><small>Release</small>"]:::neutral
    n134["Version 0.22.2<br/><small>Release</small>"]:::neutral
    n135["Version 0.22.3<br/><small>Release</small>"]:::neutral
    n136["Version 0.23.0<br/><small>Release</small>"]:::neutral
    n137["Version 0.24.0<br/><small>Release</small>"]:::neutral
    n138["Version 0.25.0<br/><small>Release</small>"]:::neutral
    n139["Version 0.26.0<br/><small>Release</small>"]:::neutral
    n140["Version 0.27.0<br/><small>Release</small>"]:::neutral
    n141["Version 0.28.0<br/><small>Release</small>"]:::neutral
    n142["Version 0.29.0<br/><small>Release</small>"]:::neutral
    n143["Version 0.29.1<br/><small>Release</small>"]:::neutral
    n144["Version 0.3.0<br/><small>Release</small>"]:::neutral
    n145["Version 0.30.0<br/><small>Release</small>"]:::neutral
    n146["Version 0.31.0<br/><small>Release</small>"]:::neutral
    n147["Version 0.32.0<br/><small>Release</small>"]:::neutral
    n148["Version 0.33.0<br/><small>Release</small>"]:::neutral
    n149["Version 0.34.0<br/><small>Release</small>"]:::neutral
    n150["Version 0.35.0<br/><small>Release</small>"]:::neutral
    n151["Version 0.36.0<br/><small>Release</small>"]:::neutral
    n152["Version 0.36.1<br/><small>Release</small>"]:::neutral
    n153["Version 0.37.0<br/><small>Release</small>"]:::neutral
    n154["Version 0.38.0<br/><small>Release</small>"]:::neutral
    n155["Version 0.39.0<br/><small>Release</small>"]:::neutral
    n156["Version 0.39.1<br/><small>Release</small>"]:::neutral
    n157["Version 0.4.0<br/><small>Release</small>"]:::neutral
    n158["Version 0.40.0<br/><small>Release</small>"]:::neutral
    n159["Version 0.41.0<br/><small>Release</small>"]:::neutral
    n160["Version 0.41.1<br/><small>Release</small>"]:::neutral
    n161["Version 0.42.0<br/><small>Release</small>"]:::neutral
    n162["Version 0.43.0<br/><small>Release</small>"]:::neutral
    n163["Version 0.44.0<br/><small>Release</small>"]:::neutral
    n164["Version 0.45.0<br/><small>Release</small>"]:::neutral
    n165["Version 0.46.0<br/><small>Release</small>"]:::neutral
    n166["Version 0.46.1<br/><small>Release</small>"]:::neutral
    n167["Version 0.47.0<br/><small>Release</small>"]:::neutral
    n168["Version 0.48.0<br/><small>Release</small>"]:::neutral
    n169["Version 0.49.0<br/><small>Release</small>"]:::neutral
    n170["Version 0.5.0<br/><small>Release</small>"]:::neutral
    n171["Version 0.50.0<br/><small>Release</small>"]:::neutral
    n172["Version 0.51.0<br/><small>Release</small>"]:::neutral
    n173["Version 0.52.0<br/><small>Release</small>"]:::neutral
    n174["Version 0.53.0<br/><small>Release</small>"]:::neutral
    n175["Version 0.54.0<br/><small>Release</small>"]:::neutral
    n176["Version 0.55.0<br/><small>Release</small>"]:::neutral
    n177["Version 0.56.0<br/><small>Release</small>"]:::neutral
    n178["Version 0.57.0<br/><small>Release</small>"]:::neutral
    n179["Version 0.58.0<br/><small>Release</small>"]:::neutral
    n180["Version 0.59.0<br/><small>Release</small>"]:::neutral
    n181["Version 0.6.0<br/><small>Release</small>"]:::neutral
    n182["Version 0.60.0<br/><small>Release</small>"]:::neutral
    n183["Version 0.61.0<br/><small>Release</small>"]:::neutral
    n184["Version 0.62.0<br/><small>Release</small>"]:::neutral
    n185["Version 0.63.0<br/><small>Release</small>"]:::neutral
    n186["Version 0.64.0<br/><small>Release</small>"]:::neutral
    n187["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n188["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n189["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n190["A person's access judged<br/><small>Function</small>"]:::held
    n191["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n192["The automatic merge<br/><small>Port</small>"]:::neutral
    n193["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n194["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n195["The branches<br/><small>Port</small>"]:::neutral
    n196["Branches kept in memory<br/><small>Function</small>"]:::held
    n197["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n198["An environment compared with its settings<br/><small>Function</small>"]:::held
    n199["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n200["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n201["Git's branches<br/><small>Implementation</small>"]:::neutral
    n202["Git's command line<br/><small>Standard</small>"]:::neutral
    n203["Git's configuration of the workspace<br/><small>Implementation</small>"]:::neutral
    n204["Git's configuration, read<br/><small>Standard</small>"]:::neutral
    n205["Git's configuration written in the repository<br/><small>Implementation</small>"]:::neutral
    n206["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n207["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n208["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n209["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n210["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n211["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n212["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n213["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n214["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n215["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n216["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n217["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n218["Git's settings in memory<br/><small>Function</small>"]:::held
    n219["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n220["Git's settings, given where the person works<br/><small>Port</small>"]:::neutral
    n221["A project's history on GitHub<br/><small>Function</small>"]:::held
    n222["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n223["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n224["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n225["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n226["Members kept in memory<br/><small>Function</small>"]:::held
    n227["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n228["Merged by a person<br/><small>Function</small>"]:::held
    n229["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n230["Merged when it holds<br/><small>Function</small>"]:::held
    n231["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n232["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n233["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n234["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n235["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n236["The members of a platform<br/><small>Port</small>"]:::neutral
    n237["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n238["Pull requests<br/><small>Port</small>"]:::neutral
    n239["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n240["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n241["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n242["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n243["A repository compared with its settings<br/><small>Function</small>"]:::held
    n244["A repository kept in memory<br/><small>Function</small>"]:::held
    n245["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n246["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n247["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n248["The runs of a repository<br/><small>Port</small>"]:::neutral
    n249["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n250["Runs kept in memory<br/><small>Function</small>"]:::held
    n251["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n252["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n253["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n254["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n255["Where a token lives<br/><small>Port</small>"]:::neutral
    n256["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n257["A clock stopped<br/><small>Function</small>"]:::held
    n258["Serving HTTP<br/><small>Port</small>"]:::neutral
    n259["Lines kept<br/><small>Function</small>"]:::held
    n260["The lines printed<br/><small>Port</small>"]:::neutral
    n261["Printing as it goes<br/><small>Port</small>"]:::neutral
    n262["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n263["The machine's timers<br/><small>Implementation</small>"]:::held
    n264["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n265["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n266["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n267["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n268["A server in memory<br/><small>Function</small>"]:::held
    n269["The server asked<br/><small>Port</small>"]:::neutral
    n270["The standard output<br/><small>Implementation</small>"]:::neutral
    n271["The clock<br/><small>Port</small>"]:::neutral
    n272["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n273["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n274["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n275["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n276["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n277["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n278["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n279["The device, in memory<br/><small>Scenario</small>"]:::held
    n280["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n281["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n282["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n283["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n284["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n285["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n286["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n287["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n288["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n289["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n290["In memory<br/><small>Technical choice</small>"]:::held
    n291["What the scenario of join checks<br/><small>Message catalog</small>"]:::neutral
    n292["Joined act by act<br/><small>Scenario</small>"]:::held
    n293["Who joins, and what they lack<br/><small>Decision</small>"]:::neutral
    n294["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n295["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n296["Members given as decided<br/><small>Scenario</small>"]:::held
    n297["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n298["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n299["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n300["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n301["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n302["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n303["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n304["Merged by a person<br/><small>Environment</small>"]:::neutral
    n305["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n306["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n307["Documents without a format<br/><small>Scenario</small>"]:::held
    n308["Onboarded by role<br/><small>Scenario</small>"]:::held
    n309["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n310["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n311["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n312["A pull request opened<br/><small>Scenario</small>"]:::held
    n313["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n314["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n315["Running, in memory<br/><small>Scenario</small>"]:::held
    n316["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n317["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n318["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n319["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n320["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n321["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n322["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n323["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n324["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n325["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n326["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n327["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n328["A site made from its projects<br/><small>Scenario</small>"]:::held
    n329["Test<br/><small>Environment</small>"]:::neutral
    n330["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n331["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n332["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n333["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n334["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n335["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n336["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n337["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n338["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n339["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n340["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n341["The next version<br/><small>Shipment</small>"]:::unknown
    n342["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n343["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n344["On npm<br/><small>Shipment</small>"]:::unknown
    n345["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n346["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n347["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n348["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n349["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n350["Its rules held<br/><small>Obligation</small>"]:::neutral
    n351["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n352["What it states, published<br/><small>Obligation</small>"]:::neutral
    n353["The standard library<br/><small>Artefact</small>"]:::unknown
    n354["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n355["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n356["Exit status<br/><small>Standard</small>"]:::neutral
    n357["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n358["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n359["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n360["Node.js events<br/><small>Standard</small>"]:::neutral
    n361["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n362["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n363["npm's command line<br/><small>Standard</small>"]:::neutral
    n364["npm's manifest<br/><small>Standard</small>"]:::neutral
    n365["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n366["Browser<br/><small>Environment</small>"]:::neutral
    n367["commands<br/><small>Package</small>"]:::neutral
    n368["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n369["documents<br/><small>Package</small>"]:::neutral
    n370["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n371["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n372["Local<br/><small>Environment</small>"]:::neutral
    n373["npm<br/><small>Package</small>"]:::neutral
    n374["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n375["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n376["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n377["Positions in a file<br/><small>Standard</small>"]:::neutral
    n378["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n379["JSON formatting<br/><small>Decision</small>"]:::neutral
    n380["Text file<br/><small>Standard</small>"]:::neutral
    n381["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n382["Formats of an answer<br/><small>Port</small>"]:::neutral
    n383["Documents in JSON<br/><small>Function</small>"]:::held
    n384["A browser kept in memory<br/><small>Function</small>"]:::held
    n385["Browser script<br/><small>Port</small>"]:::neutral
    n386["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n387["A command's line, read<br/><small>Function</small>"]:::held
    n388["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n389["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n390["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n391["Project files<br/><small>Port</small>"]:::neutral
    n392["Files kept in memory<br/><small>Function</small>"]:::held
    n393["Files written<br/><small>Port</small>"]:::neutral
    n394["Headless browser<br/><small>Port</small>"]:::neutral
    n395["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n396["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n397["Long options<br/><small>Standard</small>"]:::neutral
    n398["The machine's files<br/><small>Implementation</small>"]:::neutral
    n399["What the machine must also have<br/><small>Port</small>"]:::neutral
    n400["Node's command line<br/><small>Implementation</small>"]:::neutral
    n401["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n402["The sources of each origin<br/><small>Port</small>"]:::neutral
    n403["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n404["Where a package comes from<br/><small>Port</small>"]:::neutral
    n405["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n406["What prepares a person's workspace<br/><small>Port</small>"]:::neutral
    n407["Playwright's API<br/><small>Standard</small>"]:::neutral
    n408["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n409["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n410["Playwright<br/><small>Package</small>"]:::held
    n411["Preparations kept in memory<br/><small>Function</small>"]:::held
    n412["The preparations a scenario keeps.<br/><small>Port</small>"]:::neutral
    n413["Commands of a program<br/><small>Port</small>"]:::neutral
    n414["Programs run<br/><small>Port</small>"]:::neutral
    n415["Programs run in memory<br/><small>Function</small>"]:::held
    n416["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n417["What repairs a project<br/><small>Port</small>"]:::neutral
    n418["Questions asked<br/><small>Port</small>"]:::neutral
    n419["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n420["Questions asked in memory<br/><small>Function</small>"]:::held
    n421["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n422["What a question says<br/><small>Message catalog</small>"]:::neutral
    n423["The options of every command<br/><small>Decision</small>"]:::neutral
    n424["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n425["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n426["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n427["List on several lines<br/><small>Syntax element</small>"]:::held
    n428["Type assertion<br/><small>Syntax element</small>"]:::held
    n429["Assignment<br/><small>Syntax element</small>"]:::held
    n430["Async function of a block<br/><small>Syntax element</small>"]:::held
    n431["Waiting<br/><small>Syntax element</small>"]:::held
    n432["Call<br/><small>Syntax element</small>"]:::held
    n433["Constant<br/><small>Syntax element</small>"]:::held
    n434["Default import<br/><small>Syntax element</small>"]:::held
    n435["Documentation comment<br/><small>Syntax element</small>"]:::held
    n436["Export<br/><small>Syntax element</small>"]:::held
    n437["Condition<br/><small>Syntax element</small>"]:::held
    n438["List on one line<br/><small>Syntax element</small>"]:::held
    n439["Comment<br/><small>Syntax element</small>"]:::held
    n440["Property access<br/><small>Syntax element</small>"]:::held
    n441["Title of a module<br/><small>Syntax element</small>"]:::held
    n442["Import of names<br/><small>Syntax element</small>"]:::held
    n443["Object on several lines<br/><small>Syntax element</small>"]:::held
    n444["Object<br/><small>Syntax element</small>"]:::held
    n445["Object type<br/><small>Syntax element</small>"]:::held
    n446["Optional property access<br/><small>Syntax element</small>"]:::held
    n447["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n448["Group<br/><small>Syntax element</small>"]:::held
    n449["Property<br/><small>Syntax element</small>"]:::held
    n450["Strict inequality<br/><small>Syntax element</small>"]:::held
    n451["Text<br/><small>Syntax element</small>"]:::held
    n452["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n453["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n454["CSSOM View<br/><small>Standard</small>"]:::neutral
    n455["HTTP<br/><small>Standard</small>"]:::neutral
    n456["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n457["Media types<br/><small>Standard</small>"]:::neutral
    n458["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n459["Server-sent events<br/><small>Standard</small>"]:::neutral
    n460["UI events<br/><small>Standard</small>"]:::neutral
    n461["URI<br/><small>Standard</small>"]:::neutral
    n462["Web Audio API<br/><small>Standard</small>"]:::neutral
    n463["Web Speech API<br/><small>Standard</small>"]:::neutral
  end
  n0 -->|Serves| n108
  n2 -->|Serves| n108
  n2 -->|Implements| n5
  n3 -->|Implements| n5
  n4 -->|Serves| n108
  n4 -->|Applied by| n5
  n4 -->|Applied by| n3
  n4 -->|Applied by| n2
  n6 -->|Serves| n108
  n7 -->|Serves| n108
  n8 -->|Serves| n113
  n9 -->|Serves| n113
  n9 -->|Depends on| n35
  n9 -->|Depends on| n8
  n10 -->|Serves| n113
  n10 -->|Depends on| n9
  n11 -->|Serves| n113
  n11 -->|Depends on| n37
  n12 -->|Serves| n110
  n13 -->|Serves| n110
  n14 -->|Serves| n110
  n15 -->|Serves| n113
  n15 -->|Depends on| n13
  n15 -->|Depends on| n14
  n15 -->|Depends on| n35
  n15 -->|Depends on| n8
  n16 -->|Serves| n110
  n17 -->|Serves| n109
  n17 -->|Applied by| n27
  n17 -->|Applied by| n418
  n17 -->|Applied by| n47
  n18 -->|Serves| n109
  n18 -->|Part of| n24
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n248
  n18 -->|Depends on| n47
  n18 -->|Depends on| n21
  n18 -->|Depends on| n356
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n365
  n20 -->|Serves| n109
  n20 -->|Applied by| n24
  n20 -->|Applied by| n30
  n20 -->|Applied by| n26
  n20 -->|Applied by| n31
  n20 -->|Applied by| n83
  n21 -->|Written in| n386
  n22 -->|Serves| n109
  n22 -->|Part of| n24
  n22 -->|For| n6
  n22 -->|Depends on| n29
  n22 -->|Depends on| n32
  n22 -->|Depends on| n52
  n22 -->|Depends on| n406
  n22 -->|Depends on| n414
  n22 -->|Depends on| n418
  n22 -->|Depends on| n21
  n22 -->|Depends on| n356
  n22 -->|Depends on| n365
  n22 -->|Depends on| n10
  n22 -->|Depends on| n11
  n23 -->|Serves| n109
  n23 -->|Applied by| n22
  n23 -->|Applied by| n406
  n24 -->|Depends on| n413
  n25 -->|Serves| n109
  n25 -->|Part of| n24
  n25 -->|For| n6
  n25 -->|Depends on| n34
  n25 -->|Depends on| n391
  n25 -->|Depends on| n414
  n25 -->|Depends on| n211
  n25 -->|Depends on| n21
  n25 -->|Depends on| n356
  n25 -->|Depends on| n365
  n25 -->|Depends on| n10
  n25 -->|Depends on| n11
  n25 -->|Depends on| n8
  n26 -->|Serves| n109
  n26 -->|Part of| n24
  n26 -->|For| n6
  n26 -->|Depends on| n33
  n26 -->|Depends on| n195
  n26 -->|Depends on| n238
  n26 -->|Depends on| n21
  n26 -->|Depends on| n356
  n26 -->|Depends on| n8
  n26 -->|Depends on| n365
  n26 -->|Depends on| n10
  n26 -->|Depends on| n11
  n27 -->|Serves| n109
  n27 -->|Part of| n24
  n27 -->|For| n6
  n27 -->|Depends on| n29
  n27 -->|Depends on| n32
  n27 -->|Depends on| n52
  n27 -->|Depends on| n414
  n27 -->|Depends on| n47
  n27 -->|Depends on| n418
  n27 -->|Depends on| n21
  n27 -->|Depends on| n356
  n27 -->|Depends on| n355
  n27 -->|Depends on| n365
  n27 -->|Depends on| n10
  n27 -->|Depends on| n11
  n28 -->|Serves| n109
  n28 -->|Applied by| n27
  n28 -->|Applied by| n29
  n30 -->|Serves| n109
  n30 -->|Part of| n24
  n30 -->|For| n6
  n30 -->|Depends on| n33
  n30 -->|Depends on| n195
  n30 -->|Depends on| n238
  n30 -->|Depends on| n232
  n30 -->|Depends on| n21
  n30 -->|Depends on| n356
  n30 -->|Depends on| n8
  n30 -->|Depends on| n365
  n30 -->|Depends on| n10
  n31 -->|Serves| n109
  n31 -->|Part of| n24
  n31 -->|For| n6
  n31 -->|Depends on| n32
  n31 -->|Depends on| n391
  n31 -->|Depends on| n414
  n31 -->|Depends on| n21
  n31 -->|Depends on| n356
  n31 -->|Depends on| n9
  n31 -->|Depends on| n365
  n31 -->|Depends on| n10
  n35 -->|Serves| n110
  n36 -->|Serves| n110
  n37 -->|Serves| n110
  n38 -->|Serves| n110
  n39 -->|Serves| n110
  n40 -->|Serves| n112
  n40 -->|Applied by| n52
  n40 -->|Applied by| n49
  n40 -->|Applied by| n48
  n40 -->|Applied by| n46
  n40 -->|Applied by| n47
  n40 -->|Applied by| n43
  n40 -->|Applied by| n44
  n40 -->|Applied by| n42
  n40 -->|Applied by| n45
  n40 -->|Applied by| n50
  n41 -->|Written in| n386
  n42 -->|Serves| n112
  n42 -->|Implements| n47
  n42 -->|Implements| n44
  n42 -->|Depends on| n8
  n43 -->|Implements| n47
  n43 -->|Depends on| n41
  n46 -->|Implements| n52
  n46 -->|Depends on| n49
  n46 -->|Depends on| n41
  n48 -->|Implements| n52
  n48 -->|Depends on| n41
  n50 -->|Implements| n45
  n50 -->|Depends on| n41
  n51 -->|Serves| n110
  n53 -->|Serves| n110
  n54 -->|Serves| n110
  n55 -->|Serves| n110
  n56 -->|Serves| n110
  n57 -->|Serves| n110
  n58 -->|Defined by| n57
  n58 -->|Queries written in| n61
  n58 -->|Read by| n45
  n59 -->|Defined by| n54
  n59 -->|Queries written in| n61
  n59 -->|Read by| n45
  n60 -->|Defined by| n55
  n60 -->|Queries written in| n61
  n60 -->|Read by| n45
  n62 -->|Defined by| n35
  n62 -->|Queries written in| n61
  n62 -->|Read by| n45
  n62 -->|Watches the globals| n65
  n63 -->|Serves| n110
  n64 -->|Serves| n110
  n66 -->|Serves| n110
  n67 -->|Defined by| n66
  n67 -->|Queries written in| n61
  n67 -->|Read by| n45
  n68 -->|Serves| n110
  n69 -->|Serves| n110
  n70 -->|Written with| n75
  n70 -->|Serves| n110
  n71 -->|Serves| n110
  n73 -->|Written with| n75
  n73 -->|Serves| n110
  n74 -->|Serves| n110
  n75 -->|Written in| n72
  n76 -->|Serves| n115
  n77 -->|Serves| n115
  n78 -->|Serves| n112
  n79 -->|Serves| n115
  n80 -->|Serves| n111
  n81 -->|Serves| n111
  n82 -->|Serves| n111
  n83 -->|Serves| n111
  n84 -->|Serves| n111
  n85 -->|Serves| n111
  n86 -->|Serves| n111
  n88 -->|Implements| n101
  n88 -->|Implements| n102
  n89 -->|Implements| n87
  n89 -->|Depends on| n73
  n90 -->|Implements| n96
  n91 -->|Implements| n99
  n91 -->|Depends on| n460
  n92 -->|Implements| n100
  n93 -->|Implements| n104
  n93 -->|Depends on| n69
  n93 -->|Depends on| n463
  n94 -->|Implements| n101
  n94 -->|Depends on| n458
  n95 -->|Serves| n112
  n95 -->|Applied by| n100
  n95 -->|Applied by| n92
  n95 -->|Applied by| n98
  n95 -->|Applied by| n96
  n95 -->|Applied by| n90
  n95 -->|Applied by| n104
  n95 -->|Applied by| n93
  n95 -->|Applied by| n107
  n95 -->|Applied by| n103
  n95 -->|Applied by| n101
  n95 -->|Applied by| n94
  n95 -->|Applied by| n88
  n95 -->|Applied by| n102
  n95 -->|Applied by| n87
  n95 -->|Applied by| n89
  n95 -->|Applied by| n97
  n95 -->|Applied by| n106
  n97 -->|Implements| n87
  n97 -->|Implements| n106
  n97 -->|Depends on| n8
  n98 -->|Implements| n100
  n105 -->|Serves| n112
  n105 -->|Applied by| n99
  n105 -->|Applied by| n91
  n107 -->|Implements| n104
  n107 -->|Implements| n103
  n116 -->|Serves| n110
  n116 -->|Serves| n111
  n116 -->|Serves| n112
  n116 -->|Serves| n113
  n117 -->|Serves| n110
  n117 -->|Serves| n111
  n117 -->|Serves| n112
  n117 -->|Serves| n113
  n117 -->|Serves| n114
  n118 -->|Serves| n110
  n118 -->|Serves| n111
  n118 -->|Serves| n112
  n118 -->|Serves| n113
  n118 -->|Serves| n114
  n119 -->|Serves| n110
  n119 -->|Serves| n111
  n119 -->|Serves| n112
  n119 -->|Serves| n113
  n119 -->|Serves| n114
  n120 -->|Serves| n110
  n120 -->|Serves| n111
  n120 -->|Serves| n112
  n120 -->|Serves| n113
  n120 -->|Serves| n114
  n121 -->|Serves| n110
  n121 -->|Serves| n111
  n121 -->|Serves| n112
  n121 -->|Serves| n113
  n121 -->|Serves| n114
  n122 -->|Serves| n110
  n122 -->|Serves| n111
  n122 -->|Serves| n112
  n122 -->|Serves| n113
  n122 -->|Serves| n114
  n123 -->|Serves| n110
  n123 -->|Serves| n111
  n123 -->|Serves| n112
  n123 -->|Serves| n113
  n123 -->|Serves| n114
  n124 -->|Serves| n110
  n124 -->|Serves| n111
  n124 -->|Serves| n112
  n124 -->|Serves| n113
  n124 -->|Serves| n114
  n124 -->|Serves| n115
  n125 -->|Serves| n110
  n125 -->|Serves| n111
  n125 -->|Serves| n112
  n125 -->|Serves| n113
  n125 -->|Serves| n114
  n125 -->|Serves| n115
  n126 -->|Serves| n110
  n126 -->|Serves| n111
  n126 -->|Serves| n112
  n126 -->|Serves| n113
  n126 -->|Serves| n114
  n126 -->|Serves| n115
  n127 -->|Serves| n110
  n127 -->|Serves| n111
  n127 -->|Serves| n112
  n127 -->|Serves| n113
  n127 -->|Serves| n114
  n127 -->|Serves| n115
  n128 -->|Serves| n110
  n128 -->|Serves| n111
  n128 -->|Serves| n112
  n128 -->|Serves| n113
  n128 -->|Serves| n114
  n128 -->|Serves| n115
  n129 -->|Serves| n110
  n129 -->|Serves| n111
  n129 -->|Serves| n112
  n129 -->|Serves| n113
  n130 -->|Serves| n110
  n130 -->|Serves| n111
  n130 -->|Serves| n112
  n130 -->|Serves| n113
  n130 -->|Serves| n114
  n130 -->|Serves| n115
  n131 -->|Serves| n110
  n131 -->|Serves| n111
  n131 -->|Serves| n112
  n131 -->|Serves| n113
  n131 -->|Serves| n114
  n131 -->|Serves| n115
  n132 -->|Serves| n109
  n132 -->|Serves| n110
  n132 -->|Serves| n111
  n132 -->|Serves| n112
  n132 -->|Serves| n113
  n132 -->|Serves| n114
  n132 -->|Serves| n115
  n133 -->|Serves| n109
  n133 -->|Serves| n110
  n133 -->|Serves| n111
  n133 -->|Serves| n112
  n133 -->|Serves| n113
  n133 -->|Serves| n114
  n133 -->|Serves| n115
  n134 -->|Serves| n109
  n134 -->|Serves| n110
  n134 -->|Serves| n111
  n134 -->|Serves| n112
  n134 -->|Serves| n113
  n134 -->|Serves| n114
  n134 -->|Serves| n115
  n135 -->|Serves| n109
  n135 -->|Serves| n110
  n135 -->|Serves| n111
  n135 -->|Serves| n112
  n135 -->|Serves| n113
  n135 -->|Serves| n114
  n135 -->|Serves| n115
  n136 -->|Serves| n109
  n136 -->|Serves| n110
  n136 -->|Serves| n111
  n136 -->|Serves| n112
  n136 -->|Serves| n113
  n136 -->|Serves| n114
  n136 -->|Serves| n115
  n137 -->|Serves| n109
  n137 -->|Serves| n110
  n137 -->|Serves| n111
  n137 -->|Serves| n112
  n137 -->|Serves| n113
  n137 -->|Serves| n114
  n137 -->|Serves| n115
  n138 -->|Serves| n109
  n138 -->|Serves| n110
  n138 -->|Serves| n111
  n138 -->|Serves| n112
  n138 -->|Serves| n113
  n138 -->|Serves| n114
  n138 -->|Serves| n115
  n139 -->|Serves| n109
  n139 -->|Serves| n110
  n139 -->|Serves| n111
  n139 -->|Serves| n112
  n139 -->|Serves| n113
  n139 -->|Serves| n114
  n139 -->|Serves| n115
  n140 -->|Serves| n109
  n140 -->|Serves| n110
  n140 -->|Serves| n111
  n140 -->|Serves| n112
  n140 -->|Serves| n113
  n140 -->|Serves| n114
  n140 -->|Serves| n115
  n141 -->|Serves| n109
  n141 -->|Serves| n110
  n141 -->|Serves| n111
  n141 -->|Serves| n112
  n141 -->|Serves| n113
  n141 -->|Serves| n114
  n141 -->|Serves| n115
  n142 -->|Serves| n109
  n142 -->|Serves| n110
  n142 -->|Serves| n111
  n142 -->|Serves| n112
  n142 -->|Serves| n113
  n142 -->|Serves| n114
  n142 -->|Serves| n115
  n143 -->|Serves| n109
  n143 -->|Serves| n110
  n143 -->|Serves| n111
  n143 -->|Serves| n112
  n143 -->|Serves| n113
  n143 -->|Serves| n114
  n143 -->|Serves| n115
  n144 -->|Serves| n110
  n144 -->|Serves| n111
  n144 -->|Serves| n112
  n144 -->|Serves| n113
  n145 -->|Serves| n109
  n145 -->|Serves| n110
  n145 -->|Serves| n111
  n145 -->|Serves| n112
  n145 -->|Serves| n113
  n145 -->|Serves| n114
  n145 -->|Serves| n115
  n146 -->|Serves| n109
  n146 -->|Serves| n110
  n146 -->|Serves| n111
  n146 -->|Serves| n112
  n146 -->|Serves| n113
  n146 -->|Serves| n114
  n146 -->|Serves| n115
  n147 -->|Serves| n109
  n147 -->|Serves| n110
  n147 -->|Serves| n111
  n147 -->|Serves| n112
  n147 -->|Serves| n113
  n147 -->|Serves| n114
  n147 -->|Serves| n115
  n148 -->|Serves| n109
  n148 -->|Serves| n110
  n148 -->|Serves| n111
  n148 -->|Serves| n112
  n148 -->|Serves| n113
  n148 -->|Serves| n114
  n148 -->|Serves| n115
  n149 -->|Serves| n109
  n149 -->|Serves| n110
  n149 -->|Serves| n111
  n149 -->|Serves| n112
  n149 -->|Serves| n113
  n149 -->|Serves| n114
  n149 -->|Serves| n115
  n150 -->|Serves| n108
  n150 -->|Serves| n109
  n150 -->|Serves| n110
  n150 -->|Serves| n111
  n150 -->|Serves| n112
  n150 -->|Serves| n113
  n150 -->|Serves| n114
  n150 -->|Serves| n115
  n151 -->|Serves| n108
  n151 -->|Serves| n109
  n151 -->|Serves| n110
  n151 -->|Serves| n111
  n151 -->|Serves| n112
  n151 -->|Serves| n113
  n151 -->|Serves| n114
  n151 -->|Serves| n115
  n152 -->|Serves| n108
  n152 -->|Serves| n109
  n152 -->|Serves| n110
  n152 -->|Serves| n111
  n152 -->|Serves| n112
  n152 -->|Serves| n113
  n152 -->|Serves| n114
  n152 -->|Serves| n115
  n153 -->|Serves| n108
  n153 -->|Serves| n109
  n153 -->|Serves| n110
  n153 -->|Serves| n111
  n153 -->|Serves| n112
  n153 -->|Serves| n113
  n153 -->|Serves| n114
  n153 -->|Serves| n115
  n154 -->|Serves| n108
  n154 -->|Serves| n109
  n154 -->|Serves| n110
  n154 -->|Serves| n111
  n154 -->|Serves| n112
  n154 -->|Serves| n113
  n154 -->|Serves| n114
  n154 -->|Serves| n115
  n155 -->|Serves| n108
  n155 -->|Serves| n109
  n155 -->|Serves| n110
  n155 -->|Serves| n111
  n155 -->|Serves| n112
  n155 -->|Serves| n113
  n155 -->|Serves| n114
  n155 -->|Serves| n115
  n156 -->|Serves| n108
  n156 -->|Serves| n109
  n156 -->|Serves| n110
  n156 -->|Serves| n111
  n156 -->|Serves| n112
  n156 -->|Serves| n113
  n156 -->|Serves| n114
  n156 -->|Serves| n115
  n157 -->|Serves| n110
  n157 -->|Serves| n111
  n157 -->|Serves| n112
  n157 -->|Serves| n113
  n158 -->|Serves| n108
  n158 -->|Serves| n109
  n158 -->|Serves| n110
  n158 -->|Serves| n111
  n158 -->|Serves| n112
  n158 -->|Serves| n113
  n158 -->|Serves| n114
  n158 -->|Serves| n115
  n159 -->|Serves| n108
  n159 -->|Serves| n109
  n159 -->|Serves| n110
  n159 -->|Serves| n111
  n159 -->|Serves| n112
  n159 -->|Serves| n113
  n159 -->|Serves| n114
  n159 -->|Serves| n115
  n160 -->|Serves| n108
  n160 -->|Serves| n109
  n160 -->|Serves| n110
  n160 -->|Serves| n111
  n160 -->|Serves| n112
  n160 -->|Serves| n113
  n160 -->|Serves| n114
  n160 -->|Serves| n115
  n161 -->|Serves| n108
  n161 -->|Serves| n109
  n161 -->|Serves| n110
  n161 -->|Serves| n111
  n161 -->|Serves| n112
  n161 -->|Serves| n113
  n161 -->|Serves| n114
  n161 -->|Serves| n115
  n162 -->|Serves| n108
  n162 -->|Serves| n109
  n162 -->|Serves| n110
  n162 -->|Serves| n111
  n162 -->|Serves| n112
  n162 -->|Serves| n113
  n162 -->|Serves| n114
  n162 -->|Serves| n115
  n163 -->|Serves| n108
  n163 -->|Serves| n109
  n163 -->|Serves| n110
  n163 -->|Serves| n111
  n163 -->|Serves| n112
  n163 -->|Serves| n113
  n163 -->|Serves| n114
  n163 -->|Serves| n115
  n164 -->|Serves| n108
  n164 -->|Serves| n109
  n164 -->|Serves| n110
  n164 -->|Serves| n111
  n164 -->|Serves| n112
  n164 -->|Serves| n113
  n164 -->|Serves| n114
  n164 -->|Serves| n115
  n165 -->|Serves| n108
  n165 -->|Serves| n109
  n165 -->|Serves| n110
  n165 -->|Serves| n111
  n165 -->|Serves| n112
  n165 -->|Serves| n113
  n165 -->|Serves| n114
  n165 -->|Serves| n115
  n166 -->|Serves| n108
  n166 -->|Serves| n109
  n166 -->|Serves| n110
  n166 -->|Serves| n111
  n166 -->|Serves| n112
  n166 -->|Serves| n113
  n166 -->|Serves| n114
  n166 -->|Serves| n115
  n167 -->|Serves| n108
  n167 -->|Serves| n109
  n167 -->|Serves| n110
  n167 -->|Serves| n111
  n167 -->|Serves| n112
  n167 -->|Serves| n113
  n167 -->|Serves| n114
  n167 -->|Serves| n115
  n168 -->|Serves| n108
  n168 -->|Serves| n109
  n168 -->|Serves| n110
  n168 -->|Serves| n111
  n168 -->|Serves| n112
  n168 -->|Serves| n113
  n168 -->|Serves| n114
  n168 -->|Serves| n115
  n169 -->|Serves| n108
  n169 -->|Serves| n109
  n169 -->|Serves| n110
  n169 -->|Serves| n111
  n169 -->|Serves| n112
  n169 -->|Serves| n113
  n169 -->|Serves| n114
  n169 -->|Serves| n115
  n170 -->|Serves| n110
  n170 -->|Serves| n111
  n170 -->|Serves| n112
  n170 -->|Serves| n113
  n171 -->|Serves| n108
  n171 -->|Serves| n109
  n171 -->|Serves| n110
  n171 -->|Serves| n111
  n171 -->|Serves| n112
  n171 -->|Serves| n113
  n171 -->|Serves| n114
  n171 -->|Serves| n115
  n172 -->|Serves| n108
  n172 -->|Serves| n109
  n172 -->|Serves| n110
  n172 -->|Serves| n111
  n172 -->|Serves| n112
  n172 -->|Serves| n113
  n172 -->|Serves| n114
  n172 -->|Serves| n115
  n173 -->|Serves| n108
  n173 -->|Serves| n109
  n173 -->|Serves| n110
  n173 -->|Serves| n111
  n173 -->|Serves| n112
  n173 -->|Serves| n113
  n173 -->|Serves| n114
  n173 -->|Serves| n115
  n174 -->|Serves| n108
  n174 -->|Serves| n109
  n174 -->|Serves| n110
  n174 -->|Serves| n111
  n174 -->|Serves| n112
  n174 -->|Serves| n113
  n174 -->|Serves| n114
  n174 -->|Serves| n115
  n175 -->|Serves| n108
  n175 -->|Serves| n109
  n175 -->|Serves| n110
  n175 -->|Serves| n111
  n175 -->|Serves| n112
  n175 -->|Serves| n113
  n175 -->|Serves| n114
  n175 -->|Serves| n115
  n176 -->|Serves| n108
  n176 -->|Serves| n109
  n176 -->|Serves| n110
  n176 -->|Serves| n111
  n176 -->|Serves| n112
  n176 -->|Serves| n113
  n176 -->|Serves| n114
  n176 -->|Serves| n115
  n177 -->|Serves| n108
  n177 -->|Serves| n109
  n177 -->|Serves| n110
  n177 -->|Serves| n111
  n177 -->|Serves| n112
  n177 -->|Serves| n113
  n177 -->|Serves| n114
  n177 -->|Serves| n115
  n178 -->|Serves| n108
  n178 -->|Serves| n109
  n178 -->|Serves| n110
  n178 -->|Serves| n111
  n178 -->|Serves| n112
  n178 -->|Serves| n113
  n178 -->|Serves| n114
  n178 -->|Serves| n115
  n179 -->|Serves| n108
  n179 -->|Serves| n109
  n179 -->|Serves| n110
  n179 -->|Serves| n111
  n179 -->|Serves| n112
  n179 -->|Serves| n113
  n179 -->|Serves| n114
  n179 -->|Serves| n115
  n180 -->|Serves| n108
  n180 -->|Serves| n109
  n180 -->|Serves| n110
  n180 -->|Serves| n111
  n180 -->|Serves| n112
  n180 -->|Serves| n113
  n180 -->|Serves| n114
  n180 -->|Serves| n115
  n181 -->|Serves| n110
  n181 -->|Serves| n111
  n181 -->|Serves| n112
  n181 -->|Serves| n113
  n182 -->|Serves| n108
  n182 -->|Serves| n109
  n182 -->|Serves| n110
  n182 -->|Serves| n111
  n182 -->|Serves| n112
  n182 -->|Serves| n113
  n182 -->|Serves| n114
  n182 -->|Serves| n115
  n183 -->|Serves| n108
  n183 -->|Serves| n109
  n183 -->|Serves| n110
  n183 -->|Serves| n111
  n183 -->|Serves| n112
  n183 -->|Serves| n113
  n183 -->|Serves| n114
  n183 -->|Serves| n115
  n184 -->|Serves| n108
  n184 -->|Serves| n109
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n184 -->|Serves| n112
  n184 -->|Serves| n113
  n184 -->|Serves| n114
  n184 -->|Serves| n115
  n185 -->|Serves| n108
  n185 -->|Serves| n109
  n185 -->|Serves| n110
  n185 -->|Serves| n111
  n185 -->|Serves| n112
  n185 -->|Serves| n113
  n185 -->|Serves| n114
  n185 -->|Serves| n115
  n186 -->|Serves| n108
  n186 -->|Serves| n109
  n186 -->|Serves| n110
  n186 -->|Serves| n111
  n186 -->|Serves| n112
  n186 -->|Serves| n113
  n186 -->|Serves| n114
  n186 -->|Serves| n115
  n187 -->|Serves| n110
  n187 -->|Serves| n111
  n187 -->|Serves| n112
  n187 -->|Serves| n113
  n188 -->|Serves| n110
  n188 -->|Serves| n111
  n188 -->|Serves| n112
  n188 -->|Serves| n113
  n188 -->|Serves| n114
  n189 -->|Serves| n110
  n189 -->|Serves| n111
  n189 -->|Serves| n112
  n189 -->|Serves| n113
  n189 -->|Serves| n114
  n190 -->|Serves| n112
  n190 -->|Depends on| n252
  n190 -->|Depends on| n8
  n190 -->|Depends on| n191
  n191 -->|Written in| n386
  n193 -->|Implements| n192
  n193 -->|Depends on| n206
  n193 -->|Depends on| n213
  n193 -->|Depends on| n231
  n193 -->|Depends on| n358
  n193 -->|Depends on| n360
  n193 -->|Depends on| n356
  n194 -->|Implements| n192
  n194 -->|Depends on| n206
  n194 -->|Depends on| n213
  n194 -->|Depends on| n212
  n194 -->|Depends on| n358
  n194 -->|Depends on| n360
  n194 -->|Depends on| n356
  n194 -->|Depends on| n10
  n196 -->|Serves| n112
  n196 -->|Implements| n195
  n196 -->|Implements| n197
  n198 -->|Serves| n112
  n198 -->|Depends on| n199
  n199 -->|Serves| n112
  n201 -->|Implements| n195
  n201 -->|Depends on| n202
  n201 -->|Depends on| n358
  n201 -->|Depends on| n360
  n201 -->|Depends on| n356
  n201 -->|Depends on| n10
  n201 -->|Depends on| n380
  n202 -->|Serves| n110
  n203 -->|Implements| n217
  n203 -->|Depends on| n202
  n203 -->|Depends on| n204
  n203 -->|Depends on| n358
  n203 -->|Depends on| n359
  n204 -->|Serves| n110
  n205 -->|Implements| n220
  n205 -->|Depends on| n202
  n205 -->|Depends on| n204
  n205 -->|Depends on| n358
  n205 -->|Depends on| n356
  n206 -->|Serves| n110
  n207 -->|Implements| n238
  n207 -->|Depends on| n213
  n207 -->|Depends on| n212
  n207 -->|Depends on| n358
  n207 -->|Depends on| n360
  n207 -->|Depends on| n356
  n207 -->|Depends on| n10
  n207 -->|Depends on| n11
  n207 -->|Depends on| n192
  n208 -->|Implements| n242
  n208 -->|Depends on| n213
  n208 -->|Depends on| n243
  n208 -->|Depends on| n241
  n208 -->|Depends on| n73
  n208 -->|Depends on| n358
  n208 -->|Depends on| n360
  n208 -->|Depends on| n356
  n208 -->|Depends on| n231
  n208 -->|Depends on| n8
  n208 -->|Depends on| n10
  n208 -->|Depends on| n11
  n209 -->|Implements| n248
  n209 -->|Depends on| n215
  n209 -->|Depends on| n214
  n209 -->|Depends on| n200
  n209 -->|Depends on| n16
  n209 -->|Depends on| n358
  n209 -->|Depends on| n360
  n209 -->|Depends on| n356
  n209 -->|Depends on| n359
  n209 -->|Depends on| n10
  n210 -->|Serves| n110
  n211 -->|Serves| n110
  n212 -->|Serves| n110
  n213 -->|Serves| n110
  n214 -->|Serves| n110
  n215 -->|Serves| n110
  n216 -->|Serves| n112
  n216 -->|Applied by| n203
  n216 -->|Applied by| n218
  n216 -->|Applied by| n217
  n216 -->|Applied by| n205
  n216 -->|Applied by| n220
  n218 -->|Serves| n112
  n218 -->|Implements| n217
  n218 -->|Implements| n219
  n218 -->|Implements| n220
  n221 -->|Serves| n112
  n221 -->|Implements| n390
  n221 -->|Depends on| n234
  n221 -->|Depends on| n210
  n222 -->|Serves| n112
  n222 -->|Applied by| n390
  n222 -->|Applied by| n234
  n222 -->|Applied by| n221
  n223 -->|Serves| n112
  n224 -->|Serves| n112
  n226 -->|Serves| n112
  n226 -->|Implements| n236
  n226 -->|Implements| n227
  n226 -->|Depends on| n235
  n228 -->|Serves| n112
  n228 -->|Implements| n232
  n229 -->|Serves| n112
  n229 -->|Implements| n232
  n229 -->|Depends on| n8
  n230 -->|Serves| n112
  n230 -->|Implements| n232
  n231 -->|Serves| n110
  n233 -->|Serves| n112
  n233 -->|Applied by| n232
  n233 -->|Applied by| n228
  n233 -->|Applied by| n230
  n233 -->|Applied by| n229
  n237 -->|Serves| n110
  n239 -->|Serves| n112
  n239 -->|Implements| n238
  n239 -->|Implements| n240
  n239 -->|Depends on| n213
  n239 -->|Depends on| n212
  n239 -->|Depends on| n10
  n243 -->|Serves| n112
  n243 -->|Depends on| n246
  n244 -->|Serves| n112
  n244 -->|Implements| n242
  n244 -->|Implements| n245
  n246 -->|Serves| n112
  n247 -->|Serves| n112
  n247 -->|Applied by| n231
  n247 -->|Applied by| n246
  n247 -->|Applied by| n243
  n247 -->|Applied by| n199
  n247 -->|Applied by| n198
  n247 -->|Applied by| n223
  n247 -->|Applied by| n242
  n247 -->|Applied by| n208
  n247 -->|Applied by| n245
  n247 -->|Applied by| n244
  n249 -->|Serves| n112
  n249 -->|Applied by| n200
  n249 -->|Applied by| n248
  n249 -->|Applied by| n209
  n249 -->|Applied by| n251
  n249 -->|Applied by| n250
  n250 -->|Serves| n112
  n250 -->|Implements| n248
  n250 -->|Implements| n251
  n253 -->|Implements| n255
  n253 -->|Depends on| n254
  n253 -->|Depends on| n237
  n253 -->|Depends on| n359
  n253 -->|Depends on| n8
  n253 -->|Depends on| n191
  n254 -->|Serves| n112
  n256 -->|Serves| n112
  n256 -->|Applied by| n253
  n256 -->|Applied by| n190
  n256 -->|Applied by| n255
  n256 -->|Applied by| n225
  n256 -->|Applied by| n405
  n257 -->|Serves| n112
  n257 -->|Implements| n271
  n257 -->|Depends on| n267
  n259 -->|Serves| n112
  n259 -->|Implements| n261
  n259 -->|Implements| n260
  n262 -->|Implements| n271
  n263 -->|Implements| n272
  n264 -->|Implements| n258
  n265 -->|Serves| n112
  n265 -->|Applied by| n271
  n265 -->|Applied by| n272
  n265 -->|Applied by| n258
  n265 -->|Applied by| n261
  n265 -->|Applied by| n262
  n265 -->|Applied by| n263
  n265 -->|Applied by| n264
  n265 -->|Applied by| n270
  n265 -->|Applied by| n257
  n265 -->|Applied by| n268
  n265 -->|Applied by| n259
  n266 -->|Written in| n386
  n268 -->|Serves| n112
  n268 -->|Implements| n258
  n268 -->|Implements| n269
  n268 -->|Depends on| n360
  n268 -->|Depends on| n455
  n268 -->|Depends on| n10
  n268 -->|Depends on| n266
  n270 -->|Implements| n261
  n273 -->|Written in| n386
  n274 -->|Verifies| n190
  n274 -->|In| n329
  n274 -->|Depends on| n190
  n274 -->|Depends on| n275
  n274 -->|Depends on| n273
  n276 -->|Chooses| n228
  n276 -->|In| n304
  n276 -->|Follows| n86
  n276 -->|Serves| n112
  n277 -->|Verifies| n2
  n277 -->|In| n329
  n277 -->|Depends on| n5
  n277 -->|Depends on| n320
  n277 -->|Depends on| n318
  n278 -->|Chooses| n46
  n278 -->|In| n329
  n278 -->|Follows| n81
  n278 -->|Serves| n112
  n279 -->|Verifies| n98
  n279 -->|Verifies| n107
  n279 -->|Verifies| n88
  n279 -->|Verifies| n97
  n279 -->|In| n329
  n279 -->|Depends on| n100
  n279 -->|Depends on| n104
  n279 -->|Depends on| n103
  n279 -->|Depends on| n101
  n279 -->|Depends on| n102
  n279 -->|Depends on| n87
  n279 -->|Depends on| n106
  n279 -->|Depends on| n320
  n279 -->|Depends on| n8
  n279 -->|Depends on| n318
  n280 -->|Verifies| n15
  n280 -->|In| n329
  n280 -->|Depends on| n15
  n280 -->|Depends on| n320
  n280 -->|Depends on| n8
  n280 -->|Depends on| n318
  n281 -->|Serves| n112
  n281 -->|Applied by| n276
  n281 -->|Applied by| n334
  n282 -->|Verifies| n244
  n282 -->|Verifies| n198
  n282 -->|In| n329
  n282 -->|Depends on| n242
  n282 -->|Depends on| n245
  n282 -->|Depends on| n198
  n282 -->|Depends on| n320
  n282 -->|Depends on| n318
  n282 -->|Depends on| n8
  n283 -->|Chooses| n383
  n283 -->|In| n329
  n283 -->|Follows| n84
  n283 -->|Serves| n112
  n284 -->|Verifies| n218
  n284 -->|In| n329
  n284 -->|Depends on| n217
  n284 -->|Depends on| n219
  n284 -->|Depends on| n286
  n284 -->|Depends on| n285
  n285 -->|Written in| n386
  n287 -->|Chooses| n221
  n287 -->|In| n329
  n287 -->|Follows| n84
  n287 -->|Serves| n112
  n288 -->|Verifies| n221
  n288 -->|Verifies| n323
  n288 -->|In| n329
  n288 -->|Depends on| n390
  n288 -->|Depends on| n320
  n288 -->|Depends on| n318
  n289 -->|Serves| n112
  n289 -->|Applied by| n290
  n289 -->|Applied by| n332
  n289 -->|Applied by| n326
  n289 -->|Applied by| n313
  n289 -->|Applied by| n283
  n289 -->|Applied by| n287
  n289 -->|Applied by| n278
  n290 -->|Chooses| n98
  n290 -->|Chooses| n107
  n290 -->|Chooses| n88
  n290 -->|Chooses| n97
  n290 -->|Chooses| n392
  n290 -->|Chooses| n218
  n290 -->|Chooses| n384
  n290 -->|Chooses| n244
  n290 -->|Chooses| n196
  n290 -->|Chooses| n239
  n290 -->|Chooses| n415
  n290 -->|Chooses| n257
  n290 -->|Chooses| n268
  n290 -->|Chooses| n259
  n290 -->|Chooses| n250
  n290 -->|Chooses| n42
  n290 -->|Chooses| n2
  n290 -->|Chooses| n229
  n290 -->|Chooses| n420
  n290 -->|Chooses| n411
  n290 -->|In| n329
  n290 -->|Follows| n86
  n290 -->|Serves| n112
  n291 -->|Written in| n386
  n292 -->|Verifies| n22
  n292 -->|Verifies| n411
  n292 -->|Verifies| n420
  n292 -->|Verifies| n330
  n292 -->|Verifies| n46
  n292 -->|Verifies| n415
  n292 -->|In| n329
  n292 -->|Depends on| n22
  n292 -->|Depends on| n412
  n292 -->|Depends on| n421
  n292 -->|Depends on| n416
  n292 -->|Depends on| n293
  n292 -->|Depends on| n309
  n292 -->|Depends on| n320
  n292 -->|Depends on| n21
  n292 -->|Depends on| n291
  n292 -->|Depends on| n356
  n294 -->|Verifies| n50
  n294 -->|In| n329
  n294 -->|Depends on| n45
  n294 -->|Depends on| n60
  n294 -->|Depends on| n59
  n294 -->|Depends on| n62
  n294 -->|Depends on| n8
  n294 -->|Depends on| n320
  n294 -->|Depends on| n318
  n295 -->|Verifies| n388
  n295 -->|Verifies| n387
  n295 -->|Verifies| n383
  n295 -->|In| n329
  n295 -->|Depends on| n388
  n295 -->|Depends on| n387
  n295 -->|Depends on| n319
  n295 -->|Depends on| n379
  n295 -->|Depends on| n397
  n295 -->|Depends on| n423
  n295 -->|Depends on| n356
  n295 -->|Depends on| n396
  n295 -->|Depends on| n318
  n295 -->|Depends on| n8
  n296 -->|Verifies| n224
  n296 -->|Verifies| n226
  n296 -->|In| n329
  n296 -->|Depends on| n236
  n296 -->|Depends on| n227
  n296 -->|Depends on| n224
  n296 -->|Depends on| n299
  n296 -->|Depends on| n318
  n296 -->|Depends on| n8
  n297 -->|Chooses| n226
  n297 -->|In| n329
  n297 -->|Follows| n84
  n297 -->|Serves| n112
  n298 -->|Serves| n112
  n298 -->|Applied by| n297
  n300 -->|Verifies| n228
  n300 -->|In| n304
  n300 -->|Depends on| n232
  n300 -->|Depends on| n306
  n300 -->|Depends on| n305
  n301 -->|Verifies| n26
  n301 -->|Verifies| n30
  n301 -->|Verifies| n196
  n301 -->|Verifies| n239
  n301 -->|Verifies| n325
  n301 -->|In| n329
  n301 -->|Depends on| n30
  n301 -->|Depends on| n26
  n301 -->|Depends on| n197
  n301 -->|Depends on| n240
  n301 -->|Depends on| n238
  n301 -->|Depends on| n320
  n301 -->|Depends on| n21
  n301 -->|Depends on| n318
  n301 -->|Depends on| n8
  n301 -->|Depends on| n356
  n302 -->|Verifies| n229
  n302 -->|In| n329
  n302 -->|Depends on| n232
  n302 -->|Depends on| n306
  n302 -->|Depends on| n305
  n303 -->|Verifies| n230
  n303 -->|In| n333
  n303 -->|Depends on| n232
  n303 -->|Depends on| n306
  n303 -->|Depends on| n305
  n305 -->|Written in| n321
  n307 -->|Verifies| n388
  n307 -->|Verifies| n387
  n307 -->|In| n335
  n307 -->|Depends on| n388
  n307 -->|Depends on| n319
  n307 -->|Depends on| n356
  n307 -->|Depends on| n396
  n307 -->|Depends on| n318
  n308 -->|Verifies| n27
  n308 -->|Verifies| n322
  n308 -->|Verifies| n330
  n308 -->|Verifies| n46
  n308 -->|Verifies| n415
  n308 -->|In| n329
  n308 -->|Depends on| n27
  n308 -->|Depends on| n416
  n308 -->|Depends on| n309
  n308 -->|Depends on| n320
  n308 -->|Depends on| n21
  n308 -->|Depends on| n318
  n308 -->|Depends on| n356
  n308 -->|Depends on| n355
  n308 -->|Depends on| n365
  n308 -->|Depends on| n10
  n308 -->|Depends on| n8
  n310 -->|Verifies| n27
  n310 -->|Verifies| n420
  n310 -->|Verifies| n42
  n310 -->|Verifies| n330
  n310 -->|Verifies| n46
  n310 -->|In| n329
  n310 -->|Depends on| n27
  n310 -->|Depends on| n421
  n310 -->|Depends on| n44
  n310 -->|Depends on| n309
  n310 -->|Depends on| n21
  n310 -->|Depends on| n318
  n310 -->|Depends on| n8
  n311 -->|Verifies| n31
  n311 -->|Verifies| n415
  n311 -->|Verifies| n324
  n311 -->|In| n329
  n311 -->|Depends on| n31
  n311 -->|Depends on| n391
  n311 -->|Depends on| n416
  n311 -->|Depends on| n320
  n311 -->|Depends on| n21
  n311 -->|Depends on| n318
  n311 -->|Depends on| n8
  n311 -->|Depends on| n9
  n311 -->|Depends on| n356
  n312 -->|Verifies| n30
  n312 -->|Verifies| n196
  n312 -->|Verifies| n239
  n312 -->|Verifies| n325
  n312 -->|In| n329
  n312 -->|Depends on| n30
  n312 -->|Depends on| n197
  n312 -->|Depends on| n240
  n312 -->|Depends on| n320
  n312 -->|Depends on| n21
  n312 -->|Depends on| n318
  n312 -->|Depends on| n8
  n312 -->|Depends on| n356
  n313 -->|Chooses| n50
  n313 -->|In| n329
  n313 -->|Follows| n81
  n313 -->|Serves| n112
  n314 -->|Verifies| n244
  n314 -->|Verifies| n243
  n314 -->|In| n329
  n314 -->|Depends on| n242
  n314 -->|Depends on| n245
  n314 -->|Depends on| n243
  n314 -->|Depends on| n320
  n314 -->|Depends on| n318
  n314 -->|Depends on| n8
  n315 -->|Verifies| n257
  n315 -->|Verifies| n268
  n315 -->|Verifies| n259
  n315 -->|Verifies| n263
  n315 -->|In| n329
  n315 -->|Depends on| n271
  n315 -->|Depends on| n267
  n315 -->|Depends on| n258
  n315 -->|Depends on| n269
  n315 -->|Depends on| n272
  n315 -->|Depends on| n261
  n315 -->|Depends on| n260
  n315 -->|Depends on| n360
  n315 -->|Depends on| n10
  n315 -->|Depends on| n320
  n315 -->|Depends on| n318
  n316 -->|Verifies| n18
  n316 -->|Verifies| n250
  n316 -->|Verifies| n42
  n316 -->|Verifies| n317
  n316 -->|In| n329
  n316 -->|Depends on| n18
  n316 -->|Depends on| n251
  n316 -->|Depends on| n44
  n316 -->|Depends on| n320
  n316 -->|Depends on| n21
  n316 -->|Depends on| n318
  n316 -->|Depends on| n8
  n316 -->|Depends on| n10
  n316 -->|Depends on| n356
  n316 -->|Depends on| n365
  n317 -->|Serves| n112
  n317 -->|Implements| n19
  n317 -->|Depends on| n320
  n318 -->|Written in| n321
  n322 -->|Serves| n112
  n322 -->|Implements| n29
  n322 -->|Depends on| n309
  n323 -->|Serves| n112
  n323 -->|Implements| n234
  n323 -->|Depends on| n320
  n324 -->|Serves| n112
  n324 -->|Implements| n32
  n324 -->|Depends on| n320
  n325 -->|Serves| n112
  n325 -->|Implements| n33
  n325 -->|Depends on| n320
  n326 -->|Chooses| n325
  n326 -->|Chooses| n324
  n326 -->|Chooses| n317
  n326 -->|Chooses| n327
  n326 -->|Chooses| n323
  n326 -->|Chooses| n322
  n326 -->|Chooses| n330
  n326 -->|In| n329
  n326 -->|Follows| n86
  n326 -->|Serves| n112
  n327 -->|Serves| n112
  n327 -->|Implements| n34
  n327 -->|Depends on| n320
  n328 -->|Verifies| n25
  n328 -->|Verifies| n415
  n328 -->|Verifies| n392
  n328 -->|Verifies| n327
  n328 -->|In| n329
  n328 -->|Depends on| n25
  n328 -->|Depends on| n391
  n328 -->|Depends on| n393
  n328 -->|Depends on| n416
  n328 -->|Depends on| n320
  n328 -->|Depends on| n21
  n328 -->|Depends on| n318
  n328 -->|Depends on| n356
  n330 -->|Serves| n112
  n330 -->|Implements| n49
  n330 -->|Depends on| n309
  n331 -->|Verifies| n392
  n331 -->|Verifies| n384
  n331 -->|In| n329
  n331 -->|Depends on| n391
  n331 -->|Depends on| n393
  n331 -->|Depends on| n394
  n331 -->|Depends on| n385
  n331 -->|Depends on| n320
  n331 -->|Depends on| n318
  n331 -->|Depends on| n10
  n331 -->|Depends on| n8
  n332 -->|Chooses| n263
  n332 -->|In| n329
  n332 -->|Follows| n81
  n332 -->|Serves| n112
  n334 -->|Chooses| n230
  n334 -->|In| n333
  n334 -->|Follows| n86
  n334 -->|Serves| n112
  n336 -->|Serves| n115
  n337 -->|Serves| n115
  n338 -->|Serves| n115
  n339 -->|Serves| n115
  n340 -->|Serves| n115
  n340 -->|Applied by| n345
  n341 -->|Ships| n353
  n341 -->|Follows the policy| n354
  n343 -->|Runs elsewhere| n344
  n343 -->|Its writer's settings| n342
  n344 -->|Ships| n353
  n344 -->|Programs assembled for| n372
  n345 -->|Chooses| n229
  n345 -->|In| n372
  n345 -->|Follows| n86
  n346 -->|Serves| n115
  n348 -->|Runs elsewhere| n341
  n348 -->|Its writer's settings| n347
  n349 -->|Serves| n115
  n350 -->|Serves| n115
  n351 -->|Ships| n348
  n351 -->|Ships| n343
  n352 -->|Serves| n115
  n354 -->|Its obligations| n339
  n354 -->|Its obligations| n349
  n354 -->|Its obligations| n338
  n354 -->|Its obligations| n350
  n354 -->|Its obligations| n346
  n354 -->|Its obligations| n336
  n354 -->|Its obligations| n337
  n354 -->|Its obligations| n352
  n355 -->|Serves| n110
  n356 -->|Serves| n110
  n357 -->|Serves| n110
  n358 -->|Serves| n110
  n359 -->|Serves| n110
  n360 -->|Serves| n110
  n361 -->|Serves| n110
  n362 -->|Serves| n110
  n363 -->|Serves| n110
  n364 -->|Serves| n110
  n365 -->|Serves| n110
  n367 -->|Serves| n112
  n368 -->|Chooses| n383
  n368 -->|Chooses| n389
  n368 -->|Chooses| n48
  n368 -->|Chooses| n398
  n368 -->|Chooses| n262
  n368 -->|Chooses| n263
  n368 -->|Chooses| n264
  n368 -->|Chooses| n270
  n368 -->|Chooses| n50
  n368 -->|In| n372
  n369 -->|Serves| n112
  n370 -->|Serves| n112
  n370 -->|Applied by| n371
  n371 -->|In| n329
  n371 -->|Follows| n86
  n371 -->|Serves| n112
  n373 -->|Serves| n112
  n374 -->|Chooses| n91
  n374 -->|In| n366
  n375 -->|Chooses| n209
  n375 -->|In| n372
  n376 -->|Serves| n112
  n376 -->|Applied by| n368
  n376 -->|Applied by| n374
  n376 -->|Applied by| n375
  n377 -->|Serves| n110
  n378 -->|Serves| n110
  n380 -->|Serves| n110
  n381 -->|Serves| n110
  n383 -->|Serves| n112
  n383 -->|Implements| n382
  n383 -->|Depends on| n457
  n383 -->|Depends on| n379
  n383 -->|Depends on| n8
  n384 -->|Implements| n394
  n384 -->|Implements| n385
  n384 -->|Depends on| n8
  n387 -->|Serves| n112
  n387 -->|Depends on| n397
  n387 -->|Depends on| n423
  n387 -->|Depends on| n9
  n387 -->|Depends on| n8
  n388 -->|Serves| n112
  n388 -->|Depends on| n387
  n388 -->|Depends on| n382
  n388 -->|Depends on| n397
  n388 -->|Depends on| n423
  n388 -->|Depends on| n356
  n388 -->|Depends on| n11
  n388 -->|Depends on| n9
  n388 -->|Depends on| n396
  n389 -->|Implements| n413
  n389 -->|Depends on| n356
  n389 -->|Depends on| n388
  n392 -->|Implements| n391
  n392 -->|Implements| n393
  n392 -->|Depends on| n15
  n392 -->|Depends on| n10
  n396 -->|Written in| n386
  n397 -->|Serves| n110
  n398 -->|Implements| n391
  n398 -->|Depends on| n16
  n398 -->|Depends on| n359
  n400 -->|Implements| n413
  n400 -->|Depends on| n357
  n400 -->|Depends on| n356
  n400 -->|Depends on| n11
  n400 -->|Depends on| n388
  n401 -->|Implements| n414
  n401 -->|Depends on| n358
  n401 -->|Depends on| n360
  n401 -->|Depends on| n356
  n401 -->|Depends on| n365
  n403 -->|Serves| n112
  n407 -->|Serves| n110
  n408 -->|Implements| n394
  n408 -->|Uses| n410
  n408 -->|Depends on| n395
  n408 -->|Depends on| n407
  n408 -->|Depends on| n8
  n408 -->|Depends on| n73
  n409 -->|Implements| n399
  n409 -->|Uses| n410
  n409 -->|Depends on| n425
  n411 -->|Serves| n112
  n411 -->|Implements| n406
  n411 -->|Implements| n412
  n415 -->|Serves| n112
  n415 -->|Implements| n414
  n415 -->|Implements| n416
  n415 -->|Depends on| n356
  n415 -->|Depends on| n391
  n419 -->|Implements| n418
  n419 -->|Depends on| n426
  n419 -->|Depends on| n422
  n420 -->|Serves| n112
  n420 -->|Implements| n418
  n420 -->|Implements| n421
  n422 -->|Written in| n386
  n424 -->|Serves| n112
  n424 -->|Applied by| n413
  n424 -->|Applied by| n400
  n424 -->|Applied by| n389
  n424 -->|Applied by| n399
  n424 -->|Applied by| n409
  n424 -->|Applied by| n417
  n424 -->|Applied by| n391
  n424 -->|Applied by| n393
  n424 -->|Applied by| n398
  n424 -->|Applied by| n392
  n424 -->|Applied by| n394
  n424 -->|Applied by| n408
  n424 -->|Applied by| n385
  n424 -->|Applied by| n384
  n424 -->|Applied by| n404
  n425 -->|Written in| n386
  n427 -->|Defined by| n452
  n427 -->|Read in| n62
  n427 -->|Depends on| n452
  n428 -->|Defined by| n452
  n428 -->|Read in| n62
  n428 -->|Depends on| n452
  n429 -->|Defined by| n452
  n429 -->|Read in| n62
  n429 -->|Depends on| n452
  n430 -->|Defined by| n452
  n430 -->|Read in| n62
  n430 -->|Depends on| n452
  n431 -->|Defined by| n452
  n431 -->|Read in| n62
  n431 -->|Depends on| n452
  n432 -->|Defined by| n452
  n432 -->|Read in| n62
  n432 -->|Depends on| n452
  n433 -->|Defined by| n452
  n433 -->|Read in| n62
  n433 -->|Depends on| n452
  n434 -->|Defined by| n452
  n434 -->|Read in| n62
  n434 -->|Depends on| n452
  n434 -->|Depends on| n451
  n435 -->|Defined by| n452
  n435 -->|Read in| n62
  n435 -->|Depends on| n452
  n436 -->|Defined by| n452
  n436 -->|Read in| n62
  n436 -->|Depends on| n452
  n437 -->|Defined by| n452
  n437 -->|Read in| n62
  n437 -->|Depends on| n452
  n438 -->|Defined by| n452
  n438 -->|Read in| n62
  n438 -->|Depends on| n452
  n439 -->|Defined by| n452
  n439 -->|Read in| n62
  n439 -->|Depends on| n452
  n440 -->|Defined by| n452
  n440 -->|Read in| n62
  n440 -->|Depends on| n452
  n441 -->|Defined by| n452
  n441 -->|Read in| n62
  n441 -->|Depends on| n452
  n442 -->|Defined by| n452
  n442 -->|Read in| n62
  n442 -->|Depends on| n452
  n442 -->|Depends on| n451
  n443 -->|Defined by| n452
  n443 -->|Read in| n62
  n443 -->|Depends on| n452
  n444 -->|Defined by| n452
  n444 -->|Read in| n62
  n444 -->|Depends on| n452
  n444 -->|Depends on| n8
  n445 -->|Defined by| n452
  n445 -->|Read in| n62
  n445 -->|Depends on| n452
  n446 -->|Defined by| n452
  n446 -->|Read in| n62
  n446 -->|Depends on| n452
  n447 -->|Defined by| n452
  n447 -->|Read in| n62
  n447 -->|Depends on| n452
  n448 -->|Defined by| n452
  n448 -->|Read in| n62
  n448 -->|Depends on| n452
  n449 -->|Defined by| n452
  n449 -->|Read in| n62
  n449 -->|Depends on| n452
  n449 -->|Depends on| n451
  n450 -->|Defined by| n452
  n450 -->|Read in| n62
  n450 -->|Depends on| n452
  n451 -->|Defined by| n452
  n451 -->|Read in| n62
  n451 -->|Depends on| n452
  n453 -->|Defined by| n452
  n453 -->|Read in| n62
  n453 -->|Depends on| n452
  n454 -->|Serves| n110
  n455 -->|Serves| n110
  n456 -->|Serves| n110
  n457 -->|Serves| n110
  n458 -->|Serves| n110
  n459 -->|Serves| n110
  n460 -->|Serves| n110
  n461 -->|Serves| n110
  n462 -->|Serves| n110
  n463 -->|Serves| n110
  n51 -.->|Refines| n10
  n452 -.->|Refines| n380
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
