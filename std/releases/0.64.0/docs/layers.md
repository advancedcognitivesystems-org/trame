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
    n182["Version 0.62.0<br/><small>Release</small>"]:::neutral
    n183["Version 0.63.0<br/><small>Release</small>"]:::neutral
    n184["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n185["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n186["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n187["A person's access judged<br/><small>Function</small>"]:::held
    n188["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n189["The automatic merge<br/><small>Port</small>"]:::neutral
    n190["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n191["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n192["The branches<br/><small>Port</small>"]:::neutral
    n193["Branches kept in memory<br/><small>Function</small>"]:::held
    n194["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n195["An environment compared with its settings<br/><small>Function</small>"]:::held
    n196["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n197["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n198["Git's branches<br/><small>Implementation</small>"]:::neutral
    n199["Git's command line<br/><small>Standard</small>"]:::neutral
    n200["Git's configuration of the workspace<br/><small>Implementation</small>"]:::neutral
    n201["Git's configuration, read<br/><small>Standard</small>"]:::neutral
    n202["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n203["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n204["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n205["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n206["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n207["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n208["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n209["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n210["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n211["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n212["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n213["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n214["Git's settings in memory<br/><small>Function</small>"]:::held
    n215["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n216["A project's history on GitHub<br/><small>Function</small>"]:::held
    n217["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n218["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n219["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n220["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n221["Members kept in memory<br/><small>Function</small>"]:::held
    n222["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n223["Merged by a person<br/><small>Function</small>"]:::held
    n224["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n225["Merged when it holds<br/><small>Function</small>"]:::held
    n226["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n227["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n228["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n229["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n230["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n231["The members of a platform<br/><small>Port</small>"]:::neutral
    n232["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n233["Pull requests<br/><small>Port</small>"]:::neutral
    n234["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n235["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n236["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n237["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n238["A repository compared with its settings<br/><small>Function</small>"]:::held
    n239["A repository kept in memory<br/><small>Function</small>"]:::held
    n240["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n241["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n242["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n243["The runs of a repository<br/><small>Port</small>"]:::neutral
    n244["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n245["Runs kept in memory<br/><small>Function</small>"]:::held
    n246["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n247["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n248["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n249["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n250["Where a token lives<br/><small>Port</small>"]:::neutral
    n251["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n252["A clock stopped<br/><small>Function</small>"]:::held
    n253["Serving HTTP<br/><small>Port</small>"]:::neutral
    n254["Lines kept<br/><small>Function</small>"]:::held
    n255["The lines printed<br/><small>Port</small>"]:::neutral
    n256["Printing as it goes<br/><small>Port</small>"]:::neutral
    n257["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n258["The machine's timers<br/><small>Implementation</small>"]:::held
    n259["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n260["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n261["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n262["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n263["A server in memory<br/><small>Function</small>"]:::held
    n264["The server asked<br/><small>Port</small>"]:::neutral
    n265["The standard output<br/><small>Implementation</small>"]:::neutral
    n266["The clock<br/><small>Port</small>"]:::neutral
    n267["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n268["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n269["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n270["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n271["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n272["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n273["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n274["The device, in memory<br/><small>Scenario</small>"]:::held
    n275["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n276["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n277["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n278["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n279["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n280["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n281["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n282["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n283["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n284["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n285["In memory<br/><small>Technical choice</small>"]:::held
    n286["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n287["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n288["Members given as decided<br/><small>Scenario</small>"]:::held
    n289["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n290["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n291["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n292["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n293["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n294["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n295["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n296["Merged by a person<br/><small>Environment</small>"]:::neutral
    n297["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n298["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n299["Documents without a format<br/><small>Scenario</small>"]:::held
    n300["Onboarded by role<br/><small>Scenario</small>"]:::held
    n301["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n302["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n303["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n304["A pull request opened<br/><small>Scenario</small>"]:::held
    n305["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n306["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n307["Running, in memory<br/><small>Scenario</small>"]:::held
    n308["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n309["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n310["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n311["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n312["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n313["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n314["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n315["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n316["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n317["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n318["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n319["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n320["A site made from its projects<br/><small>Scenario</small>"]:::held
    n321["Test<br/><small>Environment</small>"]:::neutral
    n322["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n323["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n324["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n325["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n326["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n327["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n328["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n329["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n330["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n331["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n332["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n333["The next version<br/><small>Shipment</small>"]:::unknown
    n334["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n335["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n336["On npm<br/><small>Shipment</small>"]:::unknown
    n337["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n338["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n339["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n340["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n341["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n342["Its rules held<br/><small>Obligation</small>"]:::neutral
    n343["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n344["What it states, published<br/><small>Obligation</small>"]:::neutral
    n345["The standard library<br/><small>Artefact</small>"]:::unknown
    n346["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n347["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n348["Exit status<br/><small>Standard</small>"]:::neutral
    n349["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n350["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n351["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n352["Node.js events<br/><small>Standard</small>"]:::neutral
    n353["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n354["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n355["npm's command line<br/><small>Standard</small>"]:::neutral
    n356["npm's manifest<br/><small>Standard</small>"]:::neutral
    n357["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n358["Browser<br/><small>Environment</small>"]:::neutral
    n359["commands<br/><small>Package</small>"]:::neutral
    n360["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n361["documents<br/><small>Package</small>"]:::neutral
    n362["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n363["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n364["Local<br/><small>Environment</small>"]:::neutral
    n365["npm<br/><small>Package</small>"]:::neutral
    n366["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n367["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n368["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n369["Positions in a file<br/><small>Standard</small>"]:::neutral
    n370["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n371["JSON formatting<br/><small>Decision</small>"]:::neutral
    n372["Text file<br/><small>Standard</small>"]:::neutral
    n373["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n374["Formats of an answer<br/><small>Port</small>"]:::neutral
    n375["Documents in JSON<br/><small>Function</small>"]:::held
    n376["A browser kept in memory<br/><small>Function</small>"]:::held
    n377["Browser script<br/><small>Port</small>"]:::neutral
    n378["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n379["A command's line, read<br/><small>Function</small>"]:::held
    n380["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n381["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n382["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n383["Project files<br/><small>Port</small>"]:::neutral
    n384["Files kept in memory<br/><small>Function</small>"]:::held
    n385["Files written<br/><small>Port</small>"]:::neutral
    n386["Headless browser<br/><small>Port</small>"]:::neutral
    n387["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n388["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n389["Long options<br/><small>Standard</small>"]:::neutral
    n390["The machine's files<br/><small>Implementation</small>"]:::neutral
    n391["What the machine must also have<br/><small>Port</small>"]:::neutral
    n392["Node's command line<br/><small>Implementation</small>"]:::neutral
    n393["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n394["The sources of each origin<br/><small>Port</small>"]:::neutral
    n395["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n396["Where a package comes from<br/><small>Port</small>"]:::neutral
    n397["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n398["Playwright's API<br/><small>Standard</small>"]:::neutral
    n399["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n400["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n401["Playwright<br/><small>Package</small>"]:::held
    n402["Commands of a program<br/><small>Port</small>"]:::neutral
    n403["Programs run<br/><small>Port</small>"]:::neutral
    n404["Programs run in memory<br/><small>Function</small>"]:::held
    n405["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n406["What repairs a project<br/><small>Port</small>"]:::neutral
    n407["Questions asked<br/><small>Port</small>"]:::neutral
    n408["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n409["Questions asked in memory<br/><small>Function</small>"]:::held
    n410["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n411["What a question says<br/><small>Message catalog</small>"]:::neutral
    n412["The options of every command<br/><small>Decision</small>"]:::neutral
    n413["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n414["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n415["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n416["List on several lines<br/><small>Syntax element</small>"]:::held
    n417["Type assertion<br/><small>Syntax element</small>"]:::held
    n418["Assignment<br/><small>Syntax element</small>"]:::held
    n419["Async function of a block<br/><small>Syntax element</small>"]:::held
    n420["Waiting<br/><small>Syntax element</small>"]:::held
    n421["Call<br/><small>Syntax element</small>"]:::held
    n422["Constant<br/><small>Syntax element</small>"]:::held
    n423["Default import<br/><small>Syntax element</small>"]:::held
    n424["Documentation comment<br/><small>Syntax element</small>"]:::held
    n425["Export<br/><small>Syntax element</small>"]:::held
    n426["Condition<br/><small>Syntax element</small>"]:::held
    n427["List on one line<br/><small>Syntax element</small>"]:::held
    n428["Comment<br/><small>Syntax element</small>"]:::held
    n429["Property access<br/><small>Syntax element</small>"]:::held
    n430["Title of a module<br/><small>Syntax element</small>"]:::held
    n431["Import of names<br/><small>Syntax element</small>"]:::held
    n432["Object on several lines<br/><small>Syntax element</small>"]:::held
    n433["Object<br/><small>Syntax element</small>"]:::held
    n434["Object type<br/><small>Syntax element</small>"]:::held
    n435["Optional property access<br/><small>Syntax element</small>"]:::held
    n436["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n437["Group<br/><small>Syntax element</small>"]:::held
    n438["Property<br/><small>Syntax element</small>"]:::held
    n439["Strict inequality<br/><small>Syntax element</small>"]:::held
    n440["Text<br/><small>Syntax element</small>"]:::held
    n441["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n442["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n443["CSSOM View<br/><small>Standard</small>"]:::neutral
    n444["HTTP<br/><small>Standard</small>"]:::neutral
    n445["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n446["Media types<br/><small>Standard</small>"]:::neutral
    n447["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n448["Server-sent events<br/><small>Standard</small>"]:::neutral
    n449["UI events<br/><small>Standard</small>"]:::neutral
    n450["URI<br/><small>Standard</small>"]:::neutral
    n451["Web Audio API<br/><small>Standard</small>"]:::neutral
    n452["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n407
  n17 -->|Applied by| n45
  n18 -->|Serves| n107
  n18 -->|Part of| n22
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n243
  n18 -->|Depends on| n45
  n18 -->|Depends on| n21
  n18 -->|Depends on| n348
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n357
  n20 -->|Serves| n107
  n20 -->|Applied by| n22
  n20 -->|Applied by| n28
  n20 -->|Applied by| n24
  n20 -->|Applied by| n29
  n20 -->|Applied by| n81
  n21 -->|Written in| n378
  n22 -->|Depends on| n402
  n23 -->|Serves| n107
  n23 -->|Part of| n22
  n23 -->|For| n6
  n23 -->|Depends on| n32
  n23 -->|Depends on| n383
  n23 -->|Depends on| n403
  n23 -->|Depends on| n207
  n23 -->|Depends on| n21
  n23 -->|Depends on| n348
  n23 -->|Depends on| n357
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n23 -->|Depends on| n8
  n24 -->|Serves| n107
  n24 -->|Part of| n22
  n24 -->|For| n6
  n24 -->|Depends on| n31
  n24 -->|Depends on| n192
  n24 -->|Depends on| n233
  n24 -->|Depends on| n21
  n24 -->|Depends on| n348
  n24 -->|Depends on| n8
  n24 -->|Depends on| n357
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n107
  n25 -->|Part of| n22
  n25 -->|For| n6
  n25 -->|Depends on| n27
  n25 -->|Depends on| n30
  n25 -->|Depends on| n50
  n25 -->|Depends on| n403
  n25 -->|Depends on| n45
  n25 -->|Depends on| n407
  n25 -->|Depends on| n21
  n25 -->|Depends on| n348
  n25 -->|Depends on| n347
  n25 -->|Depends on| n357
  n25 -->|Depends on| n10
  n25 -->|Depends on| n11
  n26 -->|Serves| n107
  n26 -->|Applied by| n25
  n26 -->|Applied by| n27
  n28 -->|Serves| n107
  n28 -->|Part of| n22
  n28 -->|For| n6
  n28 -->|Depends on| n31
  n28 -->|Depends on| n192
  n28 -->|Depends on| n233
  n28 -->|Depends on| n227
  n28 -->|Depends on| n21
  n28 -->|Depends on| n348
  n28 -->|Depends on| n8
  n28 -->|Depends on| n357
  n28 -->|Depends on| n10
  n29 -->|Serves| n107
  n29 -->|Part of| n22
  n29 -->|For| n6
  n29 -->|Depends on| n30
  n29 -->|Depends on| n383
  n29 -->|Depends on| n403
  n29 -->|Depends on| n21
  n29 -->|Depends on| n348
  n29 -->|Depends on| n9
  n29 -->|Depends on| n357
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
  n39 -->|Written in| n378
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
  n89 -->|Depends on| n449
  n90 -->|Implements| n98
  n91 -->|Implements| n102
  n91 -->|Depends on| n67
  n91 -->|Depends on| n452
  n92 -->|Implements| n99
  n92 -->|Depends on| n447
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
  n182 -->|Serves| n106
  n182 -->|Serves| n107
  n182 -->|Serves| n108
  n182 -->|Serves| n109
  n182 -->|Serves| n110
  n182 -->|Serves| n111
  n182 -->|Serves| n112
  n182 -->|Serves| n113
  n183 -->|Serves| n106
  n183 -->|Serves| n107
  n183 -->|Serves| n108
  n183 -->|Serves| n109
  n183 -->|Serves| n110
  n183 -->|Serves| n111
  n183 -->|Serves| n112
  n183 -->|Serves| n113
  n184 -->|Serves| n108
  n184 -->|Serves| n109
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n185 -->|Serves| n108
  n185 -->|Serves| n109
  n185 -->|Serves| n110
  n185 -->|Serves| n111
  n185 -->|Serves| n112
  n186 -->|Serves| n108
  n186 -->|Serves| n109
  n186 -->|Serves| n110
  n186 -->|Serves| n111
  n186 -->|Serves| n112
  n187 -->|Serves| n110
  n187 -->|Depends on| n247
  n187 -->|Depends on| n8
  n187 -->|Depends on| n188
  n188 -->|Written in| n378
  n190 -->|Implements| n189
  n190 -->|Depends on| n202
  n190 -->|Depends on| n209
  n190 -->|Depends on| n226
  n190 -->|Depends on| n350
  n190 -->|Depends on| n352
  n190 -->|Depends on| n348
  n191 -->|Implements| n189
  n191 -->|Depends on| n202
  n191 -->|Depends on| n209
  n191 -->|Depends on| n208
  n191 -->|Depends on| n350
  n191 -->|Depends on| n352
  n191 -->|Depends on| n348
  n191 -->|Depends on| n10
  n193 -->|Serves| n110
  n193 -->|Implements| n192
  n193 -->|Implements| n194
  n195 -->|Serves| n110
  n195 -->|Depends on| n196
  n196 -->|Serves| n110
  n198 -->|Implements| n192
  n198 -->|Depends on| n199
  n198 -->|Depends on| n350
  n198 -->|Depends on| n352
  n198 -->|Depends on| n348
  n198 -->|Depends on| n10
  n198 -->|Depends on| n372
  n199 -->|Serves| n108
  n200 -->|Implements| n213
  n200 -->|Depends on| n199
  n200 -->|Depends on| n201
  n200 -->|Depends on| n350
  n200 -->|Depends on| n351
  n201 -->|Serves| n108
  n202 -->|Serves| n108
  n203 -->|Implements| n233
  n203 -->|Depends on| n209
  n203 -->|Depends on| n208
  n203 -->|Depends on| n350
  n203 -->|Depends on| n352
  n203 -->|Depends on| n348
  n203 -->|Depends on| n10
  n203 -->|Depends on| n11
  n203 -->|Depends on| n189
  n204 -->|Implements| n237
  n204 -->|Depends on| n209
  n204 -->|Depends on| n238
  n204 -->|Depends on| n236
  n204 -->|Depends on| n71
  n204 -->|Depends on| n350
  n204 -->|Depends on| n352
  n204 -->|Depends on| n348
  n204 -->|Depends on| n226
  n204 -->|Depends on| n8
  n204 -->|Depends on| n10
  n204 -->|Depends on| n11
  n205 -->|Implements| n243
  n205 -->|Depends on| n211
  n205 -->|Depends on| n210
  n205 -->|Depends on| n197
  n205 -->|Depends on| n16
  n205 -->|Depends on| n350
  n205 -->|Depends on| n352
  n205 -->|Depends on| n348
  n205 -->|Depends on| n351
  n205 -->|Depends on| n10
  n206 -->|Serves| n108
  n207 -->|Serves| n108
  n208 -->|Serves| n108
  n209 -->|Serves| n108
  n210 -->|Serves| n108
  n211 -->|Serves| n108
  n212 -->|Serves| n110
  n212 -->|Applied by| n200
  n212 -->|Applied by| n214
  n212 -->|Applied by| n213
  n214 -->|Serves| n110
  n214 -->|Implements| n213
  n214 -->|Implements| n215
  n216 -->|Serves| n110
  n216 -->|Implements| n382
  n216 -->|Depends on| n229
  n216 -->|Depends on| n206
  n217 -->|Serves| n110
  n217 -->|Applied by| n382
  n217 -->|Applied by| n229
  n217 -->|Applied by| n216
  n218 -->|Serves| n110
  n219 -->|Serves| n110
  n221 -->|Serves| n110
  n221 -->|Implements| n231
  n221 -->|Implements| n222
  n221 -->|Depends on| n230
  n223 -->|Serves| n110
  n223 -->|Implements| n227
  n224 -->|Serves| n110
  n224 -->|Implements| n227
  n224 -->|Depends on| n8
  n225 -->|Serves| n110
  n225 -->|Implements| n227
  n226 -->|Serves| n108
  n228 -->|Serves| n110
  n228 -->|Applied by| n227
  n228 -->|Applied by| n223
  n228 -->|Applied by| n225
  n228 -->|Applied by| n224
  n232 -->|Serves| n108
  n234 -->|Serves| n110
  n234 -->|Implements| n233
  n234 -->|Implements| n235
  n234 -->|Depends on| n209
  n234 -->|Depends on| n208
  n234 -->|Depends on| n10
  n238 -->|Serves| n110
  n238 -->|Depends on| n241
  n239 -->|Serves| n110
  n239 -->|Implements| n237
  n239 -->|Implements| n240
  n241 -->|Serves| n110
  n242 -->|Serves| n110
  n242 -->|Applied by| n226
  n242 -->|Applied by| n241
  n242 -->|Applied by| n238
  n242 -->|Applied by| n196
  n242 -->|Applied by| n195
  n242 -->|Applied by| n218
  n242 -->|Applied by| n237
  n242 -->|Applied by| n204
  n242 -->|Applied by| n240
  n242 -->|Applied by| n239
  n244 -->|Serves| n110
  n244 -->|Applied by| n197
  n244 -->|Applied by| n243
  n244 -->|Applied by| n205
  n244 -->|Applied by| n246
  n244 -->|Applied by| n245
  n245 -->|Serves| n110
  n245 -->|Implements| n243
  n245 -->|Implements| n246
  n248 -->|Implements| n250
  n248 -->|Depends on| n249
  n248 -->|Depends on| n232
  n248 -->|Depends on| n351
  n248 -->|Depends on| n8
  n248 -->|Depends on| n188
  n249 -->|Serves| n110
  n251 -->|Serves| n110
  n251 -->|Applied by| n248
  n251 -->|Applied by| n187
  n251 -->|Applied by| n250
  n251 -->|Applied by| n220
  n251 -->|Applied by| n397
  n252 -->|Serves| n110
  n252 -->|Implements| n266
  n252 -->|Depends on| n262
  n254 -->|Serves| n110
  n254 -->|Implements| n256
  n254 -->|Implements| n255
  n257 -->|Implements| n266
  n258 -->|Implements| n267
  n259 -->|Implements| n253
  n260 -->|Serves| n110
  n260 -->|Applied by| n266
  n260 -->|Applied by| n267
  n260 -->|Applied by| n253
  n260 -->|Applied by| n256
  n260 -->|Applied by| n257
  n260 -->|Applied by| n258
  n260 -->|Applied by| n259
  n260 -->|Applied by| n265
  n260 -->|Applied by| n252
  n260 -->|Applied by| n263
  n260 -->|Applied by| n254
  n261 -->|Written in| n378
  n263 -->|Serves| n110
  n263 -->|Implements| n253
  n263 -->|Implements| n264
  n263 -->|Depends on| n352
  n263 -->|Depends on| n444
  n263 -->|Depends on| n10
  n263 -->|Depends on| n261
  n265 -->|Implements| n256
  n268 -->|Written in| n378
  n269 -->|Verifies| n187
  n269 -->|In| n321
  n269 -->|Depends on| n187
  n269 -->|Depends on| n270
  n269 -->|Depends on| n268
  n271 -->|Chooses| n223
  n271 -->|In| n296
  n271 -->|Follows| n84
  n271 -->|Serves| n110
  n272 -->|Verifies| n2
  n272 -->|In| n321
  n272 -->|Depends on| n5
  n272 -->|Depends on| n312
  n272 -->|Depends on| n310
  n273 -->|Chooses| n44
  n273 -->|In| n321
  n273 -->|Follows| n79
  n273 -->|Serves| n110
  n274 -->|Verifies| n96
  n274 -->|Verifies| n105
  n274 -->|Verifies| n86
  n274 -->|Verifies| n95
  n274 -->|In| n321
  n274 -->|Depends on| n98
  n274 -->|Depends on| n102
  n274 -->|Depends on| n101
  n274 -->|Depends on| n99
  n274 -->|Depends on| n100
  n274 -->|Depends on| n85
  n274 -->|Depends on| n104
  n274 -->|Depends on| n312
  n274 -->|Depends on| n8
  n274 -->|Depends on| n310
  n275 -->|Verifies| n15
  n275 -->|In| n321
  n275 -->|Depends on| n15
  n275 -->|Depends on| n312
  n275 -->|Depends on| n8
  n275 -->|Depends on| n310
  n276 -->|Serves| n110
  n276 -->|Applied by| n271
  n276 -->|Applied by| n326
  n277 -->|Verifies| n239
  n277 -->|Verifies| n195
  n277 -->|In| n321
  n277 -->|Depends on| n237
  n277 -->|Depends on| n240
  n277 -->|Depends on| n195
  n277 -->|Depends on| n312
  n277 -->|Depends on| n310
  n277 -->|Depends on| n8
  n278 -->|Chooses| n375
  n278 -->|In| n321
  n278 -->|Follows| n82
  n278 -->|Serves| n110
  n279 -->|Verifies| n214
  n279 -->|In| n321
  n279 -->|Depends on| n213
  n279 -->|Depends on| n215
  n279 -->|Depends on| n281
  n279 -->|Depends on| n280
  n280 -->|Written in| n378
  n282 -->|Chooses| n216
  n282 -->|In| n321
  n282 -->|Follows| n82
  n282 -->|Serves| n110
  n283 -->|Verifies| n216
  n283 -->|Verifies| n315
  n283 -->|In| n321
  n283 -->|Depends on| n382
  n283 -->|Depends on| n312
  n283 -->|Depends on| n310
  n284 -->|Serves| n110
  n284 -->|Applied by| n285
  n284 -->|Applied by| n324
  n284 -->|Applied by| n318
  n284 -->|Applied by| n305
  n284 -->|Applied by| n278
  n284 -->|Applied by| n282
  n284 -->|Applied by| n273
  n285 -->|Chooses| n96
  n285 -->|Chooses| n105
  n285 -->|Chooses| n86
  n285 -->|Chooses| n95
  n285 -->|Chooses| n384
  n285 -->|Chooses| n214
  n285 -->|Chooses| n376
  n285 -->|Chooses| n239
  n285 -->|Chooses| n193
  n285 -->|Chooses| n234
  n285 -->|Chooses| n404
  n285 -->|Chooses| n252
  n285 -->|Chooses| n263
  n285 -->|Chooses| n254
  n285 -->|Chooses| n245
  n285 -->|Chooses| n40
  n285 -->|Chooses| n2
  n285 -->|Chooses| n224
  n285 -->|Chooses| n409
  n285 -->|In| n321
  n285 -->|Follows| n84
  n285 -->|Serves| n110
  n286 -->|Verifies| n48
  n286 -->|In| n321
  n286 -->|Depends on| n43
  n286 -->|Depends on| n58
  n286 -->|Depends on| n57
  n286 -->|Depends on| n60
  n286 -->|Depends on| n8
  n286 -->|Depends on| n312
  n286 -->|Depends on| n310
  n287 -->|Verifies| n380
  n287 -->|Verifies| n379
  n287 -->|Verifies| n375
  n287 -->|In| n321
  n287 -->|Depends on| n380
  n287 -->|Depends on| n379
  n287 -->|Depends on| n311
  n287 -->|Depends on| n371
  n287 -->|Depends on| n389
  n287 -->|Depends on| n412
  n287 -->|Depends on| n348
  n287 -->|Depends on| n388
  n287 -->|Depends on| n310
  n287 -->|Depends on| n8
  n288 -->|Verifies| n219
  n288 -->|Verifies| n221
  n288 -->|In| n321
  n288 -->|Depends on| n231
  n288 -->|Depends on| n222
  n288 -->|Depends on| n219
  n288 -->|Depends on| n291
  n288 -->|Depends on| n310
  n288 -->|Depends on| n8
  n289 -->|Chooses| n221
  n289 -->|In| n321
  n289 -->|Follows| n82
  n289 -->|Serves| n110
  n290 -->|Serves| n110
  n290 -->|Applied by| n289
  n292 -->|Verifies| n223
  n292 -->|In| n296
  n292 -->|Depends on| n227
  n292 -->|Depends on| n298
  n292 -->|Depends on| n297
  n293 -->|Verifies| n24
  n293 -->|Verifies| n28
  n293 -->|Verifies| n193
  n293 -->|Verifies| n234
  n293 -->|Verifies| n317
  n293 -->|In| n321
  n293 -->|Depends on| n28
  n293 -->|Depends on| n24
  n293 -->|Depends on| n194
  n293 -->|Depends on| n235
  n293 -->|Depends on| n233
  n293 -->|Depends on| n312
  n293 -->|Depends on| n21
  n293 -->|Depends on| n310
  n293 -->|Depends on| n8
  n293 -->|Depends on| n348
  n294 -->|Verifies| n224
  n294 -->|In| n321
  n294 -->|Depends on| n227
  n294 -->|Depends on| n298
  n294 -->|Depends on| n297
  n295 -->|Verifies| n225
  n295 -->|In| n325
  n295 -->|Depends on| n227
  n295 -->|Depends on| n298
  n295 -->|Depends on| n297
  n297 -->|Written in| n313
  n299 -->|Verifies| n380
  n299 -->|Verifies| n379
  n299 -->|In| n327
  n299 -->|Depends on| n380
  n299 -->|Depends on| n311
  n299 -->|Depends on| n348
  n299 -->|Depends on| n388
  n299 -->|Depends on| n310
  n300 -->|Verifies| n25
  n300 -->|Verifies| n314
  n300 -->|Verifies| n322
  n300 -->|Verifies| n44
  n300 -->|Verifies| n404
  n300 -->|In| n321
  n300 -->|Depends on| n25
  n300 -->|Depends on| n405
  n300 -->|Depends on| n301
  n300 -->|Depends on| n312
  n300 -->|Depends on| n21
  n300 -->|Depends on| n310
  n300 -->|Depends on| n348
  n300 -->|Depends on| n347
  n300 -->|Depends on| n357
  n300 -->|Depends on| n10
  n300 -->|Depends on| n8
  n302 -->|Verifies| n25
  n302 -->|Verifies| n409
  n302 -->|Verifies| n40
  n302 -->|Verifies| n322
  n302 -->|Verifies| n44
  n302 -->|In| n321
  n302 -->|Depends on| n25
  n302 -->|Depends on| n410
  n302 -->|Depends on| n42
  n302 -->|Depends on| n301
  n302 -->|Depends on| n21
  n302 -->|Depends on| n310
  n302 -->|Depends on| n8
  n303 -->|Verifies| n29
  n303 -->|Verifies| n404
  n303 -->|Verifies| n316
  n303 -->|In| n321
  n303 -->|Depends on| n29
  n303 -->|Depends on| n383
  n303 -->|Depends on| n405
  n303 -->|Depends on| n312
  n303 -->|Depends on| n21
  n303 -->|Depends on| n310
  n303 -->|Depends on| n8
  n303 -->|Depends on| n9
  n303 -->|Depends on| n348
  n304 -->|Verifies| n28
  n304 -->|Verifies| n193
  n304 -->|Verifies| n234
  n304 -->|Verifies| n317
  n304 -->|In| n321
  n304 -->|Depends on| n28
  n304 -->|Depends on| n194
  n304 -->|Depends on| n235
  n304 -->|Depends on| n312
  n304 -->|Depends on| n21
  n304 -->|Depends on| n310
  n304 -->|Depends on| n8
  n304 -->|Depends on| n348
  n305 -->|Chooses| n48
  n305 -->|In| n321
  n305 -->|Follows| n79
  n305 -->|Serves| n110
  n306 -->|Verifies| n239
  n306 -->|Verifies| n238
  n306 -->|In| n321
  n306 -->|Depends on| n237
  n306 -->|Depends on| n240
  n306 -->|Depends on| n238
  n306 -->|Depends on| n312
  n306 -->|Depends on| n310
  n306 -->|Depends on| n8
  n307 -->|Verifies| n252
  n307 -->|Verifies| n263
  n307 -->|Verifies| n254
  n307 -->|Verifies| n258
  n307 -->|In| n321
  n307 -->|Depends on| n266
  n307 -->|Depends on| n262
  n307 -->|Depends on| n253
  n307 -->|Depends on| n264
  n307 -->|Depends on| n267
  n307 -->|Depends on| n256
  n307 -->|Depends on| n255
  n307 -->|Depends on| n352
  n307 -->|Depends on| n10
  n307 -->|Depends on| n312
  n307 -->|Depends on| n310
  n308 -->|Verifies| n18
  n308 -->|Verifies| n245
  n308 -->|Verifies| n40
  n308 -->|Verifies| n309
  n308 -->|In| n321
  n308 -->|Depends on| n18
  n308 -->|Depends on| n246
  n308 -->|Depends on| n42
  n308 -->|Depends on| n312
  n308 -->|Depends on| n21
  n308 -->|Depends on| n310
  n308 -->|Depends on| n8
  n308 -->|Depends on| n10
  n308 -->|Depends on| n348
  n308 -->|Depends on| n357
  n309 -->|Serves| n110
  n309 -->|Implements| n19
  n309 -->|Depends on| n312
  n310 -->|Written in| n313
  n314 -->|Serves| n110
  n314 -->|Implements| n27
  n314 -->|Depends on| n301
  n315 -->|Serves| n110
  n315 -->|Implements| n229
  n315 -->|Depends on| n312
  n316 -->|Serves| n110
  n316 -->|Implements| n30
  n316 -->|Depends on| n312
  n317 -->|Serves| n110
  n317 -->|Implements| n31
  n317 -->|Depends on| n312
  n318 -->|Chooses| n317
  n318 -->|Chooses| n316
  n318 -->|Chooses| n309
  n318 -->|Chooses| n319
  n318 -->|Chooses| n315
  n318 -->|Chooses| n314
  n318 -->|Chooses| n322
  n318 -->|In| n321
  n318 -->|Follows| n84
  n318 -->|Serves| n110
  n319 -->|Serves| n110
  n319 -->|Implements| n32
  n319 -->|Depends on| n312
  n320 -->|Verifies| n23
  n320 -->|Verifies| n404
  n320 -->|Verifies| n384
  n320 -->|Verifies| n319
  n320 -->|In| n321
  n320 -->|Depends on| n23
  n320 -->|Depends on| n383
  n320 -->|Depends on| n385
  n320 -->|Depends on| n405
  n320 -->|Depends on| n312
  n320 -->|Depends on| n21
  n320 -->|Depends on| n310
  n320 -->|Depends on| n348
  n322 -->|Serves| n110
  n322 -->|Implements| n47
  n322 -->|Depends on| n301
  n323 -->|Verifies| n384
  n323 -->|Verifies| n376
  n323 -->|In| n321
  n323 -->|Depends on| n383
  n323 -->|Depends on| n385
  n323 -->|Depends on| n386
  n323 -->|Depends on| n377
  n323 -->|Depends on| n312
  n323 -->|Depends on| n310
  n323 -->|Depends on| n10
  n323 -->|Depends on| n8
  n324 -->|Chooses| n258
  n324 -->|In| n321
  n324 -->|Follows| n79
  n324 -->|Serves| n110
  n326 -->|Chooses| n225
  n326 -->|In| n325
  n326 -->|Follows| n84
  n326 -->|Serves| n110
  n328 -->|Serves| n113
  n329 -->|Serves| n113
  n330 -->|Serves| n113
  n331 -->|Serves| n113
  n332 -->|Serves| n113
  n332 -->|Applied by| n337
  n333 -->|Ships| n345
  n333 -->|Follows the policy| n346
  n335 -->|Runs elsewhere| n336
  n335 -->|Its writer's settings| n334
  n336 -->|Ships| n345
  n336 -->|Programs assembled for| n364
  n337 -->|Chooses| n224
  n337 -->|In| n364
  n337 -->|Follows| n84
  n338 -->|Serves| n113
  n340 -->|Runs elsewhere| n333
  n340 -->|Its writer's settings| n339
  n341 -->|Serves| n113
  n342 -->|Serves| n113
  n343 -->|Ships| n340
  n343 -->|Ships| n335
  n344 -->|Serves| n113
  n346 -->|Its obligations| n331
  n346 -->|Its obligations| n341
  n346 -->|Its obligations| n330
  n346 -->|Its obligations| n342
  n346 -->|Its obligations| n338
  n346 -->|Its obligations| n328
  n346 -->|Its obligations| n329
  n346 -->|Its obligations| n344
  n347 -->|Serves| n108
  n348 -->|Serves| n108
  n349 -->|Serves| n108
  n350 -->|Serves| n108
  n351 -->|Serves| n108
  n352 -->|Serves| n108
  n353 -->|Serves| n108
  n354 -->|Serves| n108
  n355 -->|Serves| n108
  n356 -->|Serves| n108
  n357 -->|Serves| n108
  n359 -->|Serves| n110
  n360 -->|Chooses| n375
  n360 -->|Chooses| n381
  n360 -->|Chooses| n46
  n360 -->|Chooses| n390
  n360 -->|Chooses| n257
  n360 -->|Chooses| n258
  n360 -->|Chooses| n259
  n360 -->|Chooses| n265
  n360 -->|Chooses| n48
  n360 -->|In| n364
  n361 -->|Serves| n110
  n362 -->|Serves| n110
  n362 -->|Applied by| n363
  n363 -->|In| n321
  n363 -->|Follows| n84
  n363 -->|Serves| n110
  n365 -->|Serves| n110
  n366 -->|Chooses| n89
  n366 -->|In| n358
  n367 -->|Chooses| n205
  n367 -->|In| n364
  n368 -->|Serves| n110
  n368 -->|Applied by| n360
  n368 -->|Applied by| n366
  n368 -->|Applied by| n367
  n369 -->|Serves| n108
  n370 -->|Serves| n108
  n372 -->|Serves| n108
  n373 -->|Serves| n108
  n375 -->|Serves| n110
  n375 -->|Implements| n374
  n375 -->|Depends on| n446
  n375 -->|Depends on| n371
  n375 -->|Depends on| n8
  n376 -->|Implements| n386
  n376 -->|Implements| n377
  n376 -->|Depends on| n8
  n379 -->|Serves| n110
  n379 -->|Depends on| n389
  n379 -->|Depends on| n412
  n379 -->|Depends on| n9
  n379 -->|Depends on| n8
  n380 -->|Serves| n110
  n380 -->|Depends on| n379
  n380 -->|Depends on| n374
  n380 -->|Depends on| n389
  n380 -->|Depends on| n412
  n380 -->|Depends on| n348
  n380 -->|Depends on| n11
  n380 -->|Depends on| n9
  n380 -->|Depends on| n388
  n381 -->|Implements| n402
  n381 -->|Depends on| n348
  n381 -->|Depends on| n380
  n384 -->|Implements| n383
  n384 -->|Implements| n385
  n384 -->|Depends on| n15
  n384 -->|Depends on| n10
  n388 -->|Written in| n378
  n389 -->|Serves| n108
  n390 -->|Implements| n383
  n390 -->|Depends on| n16
  n390 -->|Depends on| n351
  n392 -->|Implements| n402
  n392 -->|Depends on| n349
  n392 -->|Depends on| n348
  n392 -->|Depends on| n11
  n392 -->|Depends on| n380
  n393 -->|Implements| n403
  n393 -->|Depends on| n350
  n393 -->|Depends on| n352
  n393 -->|Depends on| n348
  n393 -->|Depends on| n357
  n395 -->|Serves| n110
  n398 -->|Serves| n108
  n399 -->|Implements| n386
  n399 -->|Uses| n401
  n399 -->|Depends on| n387
  n399 -->|Depends on| n398
  n399 -->|Depends on| n8
  n399 -->|Depends on| n71
  n400 -->|Implements| n391
  n400 -->|Uses| n401
  n400 -->|Depends on| n414
  n404 -->|Serves| n110
  n404 -->|Implements| n403
  n404 -->|Implements| n405
  n404 -->|Depends on| n348
  n404 -->|Depends on| n383
  n408 -->|Implements| n407
  n408 -->|Depends on| n415
  n408 -->|Depends on| n411
  n409 -->|Serves| n110
  n409 -->|Implements| n407
  n409 -->|Implements| n410
  n411 -->|Written in| n378
  n413 -->|Serves| n110
  n413 -->|Applied by| n402
  n413 -->|Applied by| n392
  n413 -->|Applied by| n381
  n413 -->|Applied by| n391
  n413 -->|Applied by| n400
  n413 -->|Applied by| n406
  n413 -->|Applied by| n383
  n413 -->|Applied by| n385
  n413 -->|Applied by| n390
  n413 -->|Applied by| n384
  n413 -->|Applied by| n386
  n413 -->|Applied by| n399
  n413 -->|Applied by| n377
  n413 -->|Applied by| n376
  n413 -->|Applied by| n396
  n414 -->|Written in| n378
  n416 -->|Defined by| n441
  n416 -->|Read in| n60
  n416 -->|Depends on| n441
  n417 -->|Defined by| n441
  n417 -->|Read in| n60
  n417 -->|Depends on| n441
  n418 -->|Defined by| n441
  n418 -->|Read in| n60
  n418 -->|Depends on| n441
  n419 -->|Defined by| n441
  n419 -->|Read in| n60
  n419 -->|Depends on| n441
  n420 -->|Defined by| n441
  n420 -->|Read in| n60
  n420 -->|Depends on| n441
  n421 -->|Defined by| n441
  n421 -->|Read in| n60
  n421 -->|Depends on| n441
  n422 -->|Defined by| n441
  n422 -->|Read in| n60
  n422 -->|Depends on| n441
  n423 -->|Defined by| n441
  n423 -->|Read in| n60
  n423 -->|Depends on| n441
  n423 -->|Depends on| n440
  n424 -->|Defined by| n441
  n424 -->|Read in| n60
  n424 -->|Depends on| n441
  n425 -->|Defined by| n441
  n425 -->|Read in| n60
  n425 -->|Depends on| n441
  n426 -->|Defined by| n441
  n426 -->|Read in| n60
  n426 -->|Depends on| n441
  n427 -->|Defined by| n441
  n427 -->|Read in| n60
  n427 -->|Depends on| n441
  n428 -->|Defined by| n441
  n428 -->|Read in| n60
  n428 -->|Depends on| n441
  n429 -->|Defined by| n441
  n429 -->|Read in| n60
  n429 -->|Depends on| n441
  n430 -->|Defined by| n441
  n430 -->|Read in| n60
  n430 -->|Depends on| n441
  n431 -->|Defined by| n441
  n431 -->|Read in| n60
  n431 -->|Depends on| n441
  n431 -->|Depends on| n440
  n432 -->|Defined by| n441
  n432 -->|Read in| n60
  n432 -->|Depends on| n441
  n433 -->|Defined by| n441
  n433 -->|Read in| n60
  n433 -->|Depends on| n441
  n433 -->|Depends on| n8
  n434 -->|Defined by| n441
  n434 -->|Read in| n60
  n434 -->|Depends on| n441
  n435 -->|Defined by| n441
  n435 -->|Read in| n60
  n435 -->|Depends on| n441
  n436 -->|Defined by| n441
  n436 -->|Read in| n60
  n436 -->|Depends on| n441
  n437 -->|Defined by| n441
  n437 -->|Read in| n60
  n437 -->|Depends on| n441
  n438 -->|Defined by| n441
  n438 -->|Read in| n60
  n438 -->|Depends on| n441
  n438 -->|Depends on| n440
  n439 -->|Defined by| n441
  n439 -->|Read in| n60
  n439 -->|Depends on| n441
  n440 -->|Defined by| n441
  n440 -->|Read in| n60
  n440 -->|Depends on| n441
  n442 -->|Defined by| n441
  n442 -->|Read in| n60
  n442 -->|Depends on| n441
  n443 -->|Serves| n108
  n444 -->|Serves| n108
  n445 -->|Serves| n108
  n446 -->|Serves| n108
  n447 -->|Serves| n108
  n448 -->|Serves| n108
  n449 -->|Serves| n108
  n450 -->|Serves| n108
  n451 -->|Serves| n108
  n452 -->|Serves| n108
  n49 -.->|Refines| n10
  n441 -.->|Refines| n372
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
