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
    n184["Version 0.64.0<br/><small>Release</small>"]:::neutral
    n185["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n186["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n187["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n188["A person's access judged<br/><small>Function</small>"]:::held
    n189["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n190["The automatic merge<br/><small>Port</small>"]:::neutral
    n191["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n192["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n193["The branches<br/><small>Port</small>"]:::neutral
    n194["Branches kept in memory<br/><small>Function</small>"]:::held
    n195["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n196["An environment compared with its settings<br/><small>Function</small>"]:::held
    n197["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n198["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n199["Git's branches<br/><small>Implementation</small>"]:::neutral
    n200["Git's command line<br/><small>Standard</small>"]:::neutral
    n201["Git's configuration of the workspace<br/><small>Implementation</small>"]:::neutral
    n202["Git's configuration, read<br/><small>Standard</small>"]:::neutral
    n203["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n204["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n205["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n206["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n207["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n208["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n209["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n210["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n211["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n212["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n213["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n214["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n215["Git's settings in memory<br/><small>Function</small>"]:::held
    n216["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n217["A project's history on GitHub<br/><small>Function</small>"]:::held
    n218["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n219["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n220["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n221["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n222["Members kept in memory<br/><small>Function</small>"]:::held
    n223["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n224["Merged by a person<br/><small>Function</small>"]:::held
    n225["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n226["Merged when it holds<br/><small>Function</small>"]:::held
    n227["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n228["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n229["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n230["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n231["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n232["The members of a platform<br/><small>Port</small>"]:::neutral
    n233["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n234["Pull requests<br/><small>Port</small>"]:::neutral
    n235["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n236["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n237["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n238["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n239["A repository compared with its settings<br/><small>Function</small>"]:::held
    n240["A repository kept in memory<br/><small>Function</small>"]:::held
    n241["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n242["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n243["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n244["The runs of a repository<br/><small>Port</small>"]:::neutral
    n245["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n246["Runs kept in memory<br/><small>Function</small>"]:::held
    n247["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n248["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n249["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n250["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n251["Where a token lives<br/><small>Port</small>"]:::neutral
    n252["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n253["A clock stopped<br/><small>Function</small>"]:::held
    n254["Serving HTTP<br/><small>Port</small>"]:::neutral
    n255["Lines kept<br/><small>Function</small>"]:::held
    n256["The lines printed<br/><small>Port</small>"]:::neutral
    n257["Printing as it goes<br/><small>Port</small>"]:::neutral
    n258["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n259["The machine's timers<br/><small>Implementation</small>"]:::held
    n260["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n261["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n262["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n263["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n264["A server in memory<br/><small>Function</small>"]:::held
    n265["The server asked<br/><small>Port</small>"]:::neutral
    n266["The standard output<br/><small>Implementation</small>"]:::neutral
    n267["The clock<br/><small>Port</small>"]:::neutral
    n268["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n269["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n270["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n271["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n272["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n273["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n274["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n275["The device, in memory<br/><small>Scenario</small>"]:::held
    n276["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n277["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n278["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n279["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n280["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n281["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n282["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n283["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n284["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n285["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n286["In memory<br/><small>Technical choice</small>"]:::held
    n287["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n288["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n289["Members given as decided<br/><small>Scenario</small>"]:::held
    n290["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n291["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n292["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n293["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n294["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n295["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n296["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n297["Merged by a person<br/><small>Environment</small>"]:::neutral
    n298["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n299["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n300["Documents without a format<br/><small>Scenario</small>"]:::held
    n301["Onboarded by role<br/><small>Scenario</small>"]:::held
    n302["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n303["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n304["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n305["A pull request opened<br/><small>Scenario</small>"]:::held
    n306["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n307["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n308["Running, in memory<br/><small>Scenario</small>"]:::held
    n309["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n310["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n311["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n312["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n313["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n314["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n315["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n316["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n317["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n318["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n319["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n320["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n321["A site made from its projects<br/><small>Scenario</small>"]:::held
    n322["Test<br/><small>Environment</small>"]:::neutral
    n323["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n324["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n325["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n326["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n327["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n328["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n329["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n330["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n331["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n332["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n333["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n334["The next version<br/><small>Shipment</small>"]:::held
    n335["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n336["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n337["On npm<br/><small>Shipment</small>"]:::held
    n338["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n339["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n340["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n341["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n342["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n343["Its rules held<br/><small>Obligation</small>"]:::neutral
    n344["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n345["What it states, published<br/><small>Obligation</small>"]:::neutral
    n346["The standard library<br/><small>Artefact</small>"]:::held
    n347["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n348["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n349["Exit status<br/><small>Standard</small>"]:::neutral
    n350["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n351["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n352["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n353["Node.js events<br/><small>Standard</small>"]:::neutral
    n354["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n355["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n356["npm's command line<br/><small>Standard</small>"]:::neutral
    n357["npm's manifest<br/><small>Standard</small>"]:::neutral
    n358["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n359["Browser<br/><small>Environment</small>"]:::neutral
    n360["commands<br/><small>Package</small>"]:::neutral
    n361["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n362["documents<br/><small>Package</small>"]:::neutral
    n363["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n364["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n365["Local<br/><small>Environment</small>"]:::neutral
    n366["npm<br/><small>Package</small>"]:::neutral
    n367["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n368["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n369["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n370["Positions in a file<br/><small>Standard</small>"]:::neutral
    n371["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n372["JSON formatting<br/><small>Decision</small>"]:::neutral
    n373["Text file<br/><small>Standard</small>"]:::neutral
    n374["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n375["Formats of an answer<br/><small>Port</small>"]:::neutral
    n376["Documents in JSON<br/><small>Function</small>"]:::held
    n377["A browser kept in memory<br/><small>Function</small>"]:::held
    n378["Browser script<br/><small>Port</small>"]:::neutral
    n379["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n380["A command's line, read<br/><small>Function</small>"]:::held
    n381["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n382["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n383["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n384["Project files<br/><small>Port</small>"]:::neutral
    n385["Files kept in memory<br/><small>Function</small>"]:::held
    n386["Files written<br/><small>Port</small>"]:::neutral
    n387["Headless browser<br/><small>Port</small>"]:::neutral
    n388["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n389["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n390["Long options<br/><small>Standard</small>"]:::neutral
    n391["The machine's files<br/><small>Implementation</small>"]:::neutral
    n392["What the machine must also have<br/><small>Port</small>"]:::neutral
    n393["Node's command line<br/><small>Implementation</small>"]:::neutral
    n394["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n395["The sources of each origin<br/><small>Port</small>"]:::neutral
    n396["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n397["Where a package comes from<br/><small>Port</small>"]:::neutral
    n398["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n399["Playwright's API<br/><small>Standard</small>"]:::neutral
    n400["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n401["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n402["Playwright<br/><small>Package</small>"]:::held
    n403["Commands of a program<br/><small>Port</small>"]:::neutral
    n404["Programs run<br/><small>Port</small>"]:::neutral
    n405["Programs run in memory<br/><small>Function</small>"]:::held
    n406["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n407["What repairs a project<br/><small>Port</small>"]:::neutral
    n408["Questions asked<br/><small>Port</small>"]:::neutral
    n409["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n410["Questions asked in memory<br/><small>Function</small>"]:::held
    n411["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n412["What a question says<br/><small>Message catalog</small>"]:::neutral
    n413["The options of every command<br/><small>Decision</small>"]:::neutral
    n414["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n415["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n416["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n417["List on several lines<br/><small>Syntax element</small>"]:::held
    n418["Type assertion<br/><small>Syntax element</small>"]:::held
    n419["Assignment<br/><small>Syntax element</small>"]:::held
    n420["Async function of a block<br/><small>Syntax element</small>"]:::held
    n421["Waiting<br/><small>Syntax element</small>"]:::held
    n422["Call<br/><small>Syntax element</small>"]:::held
    n423["Constant<br/><small>Syntax element</small>"]:::held
    n424["Default import<br/><small>Syntax element</small>"]:::held
    n425["Documentation comment<br/><small>Syntax element</small>"]:::held
    n426["Export<br/><small>Syntax element</small>"]:::held
    n427["Condition<br/><small>Syntax element</small>"]:::held
    n428["List on one line<br/><small>Syntax element</small>"]:::held
    n429["Comment<br/><small>Syntax element</small>"]:::held
    n430["Property access<br/><small>Syntax element</small>"]:::held
    n431["Title of a module<br/><small>Syntax element</small>"]:::held
    n432["Import of names<br/><small>Syntax element</small>"]:::held
    n433["Object on several lines<br/><small>Syntax element</small>"]:::held
    n434["Object<br/><small>Syntax element</small>"]:::held
    n435["Object type<br/><small>Syntax element</small>"]:::held
    n436["Optional property access<br/><small>Syntax element</small>"]:::held
    n437["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n438["Group<br/><small>Syntax element</small>"]:::held
    n439["Property<br/><small>Syntax element</small>"]:::held
    n440["Strict inequality<br/><small>Syntax element</small>"]:::held
    n441["Text<br/><small>Syntax element</small>"]:::held
    n442["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n443["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n444["CSSOM View<br/><small>Standard</small>"]:::neutral
    n445["HTTP<br/><small>Standard</small>"]:::neutral
    n446["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n447["Media types<br/><small>Standard</small>"]:::neutral
    n448["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n449["Server-sent events<br/><small>Standard</small>"]:::neutral
    n450["UI events<br/><small>Standard</small>"]:::neutral
    n451["URI<br/><small>Standard</small>"]:::neutral
    n452["Web Audio API<br/><small>Standard</small>"]:::neutral
    n453["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n408
  n17 -->|Applied by| n45
  n18 -->|Serves| n107
  n18 -->|Part of| n22
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n244
  n18 -->|Depends on| n45
  n18 -->|Depends on| n21
  n18 -->|Depends on| n349
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n358
  n20 -->|Serves| n107
  n20 -->|Applied by| n22
  n20 -->|Applied by| n28
  n20 -->|Applied by| n24
  n20 -->|Applied by| n29
  n20 -->|Applied by| n81
  n21 -->|Written in| n379
  n22 -->|Depends on| n403
  n23 -->|Serves| n107
  n23 -->|Part of| n22
  n23 -->|For| n6
  n23 -->|Depends on| n32
  n23 -->|Depends on| n384
  n23 -->|Depends on| n404
  n23 -->|Depends on| n208
  n23 -->|Depends on| n21
  n23 -->|Depends on| n349
  n23 -->|Depends on| n358
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n23 -->|Depends on| n8
  n24 -->|Serves| n107
  n24 -->|Part of| n22
  n24 -->|For| n6
  n24 -->|Depends on| n31
  n24 -->|Depends on| n193
  n24 -->|Depends on| n234
  n24 -->|Depends on| n21
  n24 -->|Depends on| n349
  n24 -->|Depends on| n8
  n24 -->|Depends on| n358
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n107
  n25 -->|Part of| n22
  n25 -->|For| n6
  n25 -->|Depends on| n27
  n25 -->|Depends on| n30
  n25 -->|Depends on| n50
  n25 -->|Depends on| n404
  n25 -->|Depends on| n45
  n25 -->|Depends on| n408
  n25 -->|Depends on| n21
  n25 -->|Depends on| n349
  n25 -->|Depends on| n348
  n25 -->|Depends on| n358
  n25 -->|Depends on| n10
  n25 -->|Depends on| n11
  n26 -->|Serves| n107
  n26 -->|Applied by| n25
  n26 -->|Applied by| n27
  n28 -->|Serves| n107
  n28 -->|Part of| n22
  n28 -->|For| n6
  n28 -->|Depends on| n31
  n28 -->|Depends on| n193
  n28 -->|Depends on| n234
  n28 -->|Depends on| n228
  n28 -->|Depends on| n21
  n28 -->|Depends on| n349
  n28 -->|Depends on| n8
  n28 -->|Depends on| n358
  n28 -->|Depends on| n10
  n29 -->|Serves| n107
  n29 -->|Part of| n22
  n29 -->|For| n6
  n29 -->|Depends on| n30
  n29 -->|Depends on| n384
  n29 -->|Depends on| n404
  n29 -->|Depends on| n21
  n29 -->|Depends on| n349
  n29 -->|Depends on| n9
  n29 -->|Depends on| n358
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
  n39 -->|Written in| n379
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
  n89 -->|Depends on| n450
  n90 -->|Implements| n98
  n91 -->|Implements| n102
  n91 -->|Depends on| n67
  n91 -->|Depends on| n453
  n92 -->|Implements| n99
  n92 -->|Depends on| n448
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
  n184 -->|Serves| n106
  n184 -->|Serves| n107
  n184 -->|Serves| n108
  n184 -->|Serves| n109
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n184 -->|Serves| n112
  n184 -->|Serves| n113
  n185 -->|Serves| n108
  n185 -->|Serves| n109
  n185 -->|Serves| n110
  n185 -->|Serves| n111
  n186 -->|Serves| n108
  n186 -->|Serves| n109
  n186 -->|Serves| n110
  n186 -->|Serves| n111
  n186 -->|Serves| n112
  n187 -->|Serves| n108
  n187 -->|Serves| n109
  n187 -->|Serves| n110
  n187 -->|Serves| n111
  n187 -->|Serves| n112
  n188 -->|Serves| n110
  n188 -->|Depends on| n248
  n188 -->|Depends on| n8
  n188 -->|Depends on| n189
  n189 -->|Written in| n379
  n191 -->|Implements| n190
  n191 -->|Depends on| n203
  n191 -->|Depends on| n210
  n191 -->|Depends on| n227
  n191 -->|Depends on| n351
  n191 -->|Depends on| n353
  n191 -->|Depends on| n349
  n192 -->|Implements| n190
  n192 -->|Depends on| n203
  n192 -->|Depends on| n210
  n192 -->|Depends on| n209
  n192 -->|Depends on| n351
  n192 -->|Depends on| n353
  n192 -->|Depends on| n349
  n192 -->|Depends on| n10
  n194 -->|Serves| n110
  n194 -->|Implements| n193
  n194 -->|Implements| n195
  n196 -->|Serves| n110
  n196 -->|Depends on| n197
  n197 -->|Serves| n110
  n199 -->|Implements| n193
  n199 -->|Depends on| n200
  n199 -->|Depends on| n351
  n199 -->|Depends on| n353
  n199 -->|Depends on| n349
  n199 -->|Depends on| n10
  n199 -->|Depends on| n373
  n200 -->|Serves| n108
  n201 -->|Implements| n214
  n201 -->|Depends on| n200
  n201 -->|Depends on| n202
  n201 -->|Depends on| n351
  n201 -->|Depends on| n352
  n202 -->|Serves| n108
  n203 -->|Serves| n108
  n204 -->|Implements| n234
  n204 -->|Depends on| n210
  n204 -->|Depends on| n209
  n204 -->|Depends on| n351
  n204 -->|Depends on| n353
  n204 -->|Depends on| n349
  n204 -->|Depends on| n10
  n204 -->|Depends on| n11
  n204 -->|Depends on| n190
  n205 -->|Implements| n238
  n205 -->|Depends on| n210
  n205 -->|Depends on| n239
  n205 -->|Depends on| n237
  n205 -->|Depends on| n71
  n205 -->|Depends on| n351
  n205 -->|Depends on| n353
  n205 -->|Depends on| n349
  n205 -->|Depends on| n227
  n205 -->|Depends on| n8
  n205 -->|Depends on| n10
  n205 -->|Depends on| n11
  n206 -->|Implements| n244
  n206 -->|Depends on| n212
  n206 -->|Depends on| n211
  n206 -->|Depends on| n198
  n206 -->|Depends on| n16
  n206 -->|Depends on| n351
  n206 -->|Depends on| n353
  n206 -->|Depends on| n349
  n206 -->|Depends on| n352
  n206 -->|Depends on| n10
  n207 -->|Serves| n108
  n208 -->|Serves| n108
  n209 -->|Serves| n108
  n210 -->|Serves| n108
  n211 -->|Serves| n108
  n212 -->|Serves| n108
  n213 -->|Serves| n110
  n213 -->|Applied by| n201
  n213 -->|Applied by| n215
  n213 -->|Applied by| n214
  n215 -->|Serves| n110
  n215 -->|Implements| n214
  n215 -->|Implements| n216
  n217 -->|Serves| n110
  n217 -->|Implements| n383
  n217 -->|Depends on| n230
  n217 -->|Depends on| n207
  n218 -->|Serves| n110
  n218 -->|Applied by| n383
  n218 -->|Applied by| n230
  n218 -->|Applied by| n217
  n219 -->|Serves| n110
  n220 -->|Serves| n110
  n222 -->|Serves| n110
  n222 -->|Implements| n232
  n222 -->|Implements| n223
  n222 -->|Depends on| n231
  n224 -->|Serves| n110
  n224 -->|Implements| n228
  n225 -->|Serves| n110
  n225 -->|Implements| n228
  n225 -->|Depends on| n8
  n226 -->|Serves| n110
  n226 -->|Implements| n228
  n227 -->|Serves| n108
  n229 -->|Serves| n110
  n229 -->|Applied by| n228
  n229 -->|Applied by| n224
  n229 -->|Applied by| n226
  n229 -->|Applied by| n225
  n233 -->|Serves| n108
  n235 -->|Serves| n110
  n235 -->|Implements| n234
  n235 -->|Implements| n236
  n235 -->|Depends on| n210
  n235 -->|Depends on| n209
  n235 -->|Depends on| n10
  n239 -->|Serves| n110
  n239 -->|Depends on| n242
  n240 -->|Serves| n110
  n240 -->|Implements| n238
  n240 -->|Implements| n241
  n242 -->|Serves| n110
  n243 -->|Serves| n110
  n243 -->|Applied by| n227
  n243 -->|Applied by| n242
  n243 -->|Applied by| n239
  n243 -->|Applied by| n197
  n243 -->|Applied by| n196
  n243 -->|Applied by| n219
  n243 -->|Applied by| n238
  n243 -->|Applied by| n205
  n243 -->|Applied by| n241
  n243 -->|Applied by| n240
  n245 -->|Serves| n110
  n245 -->|Applied by| n198
  n245 -->|Applied by| n244
  n245 -->|Applied by| n206
  n245 -->|Applied by| n247
  n245 -->|Applied by| n246
  n246 -->|Serves| n110
  n246 -->|Implements| n244
  n246 -->|Implements| n247
  n249 -->|Implements| n251
  n249 -->|Depends on| n250
  n249 -->|Depends on| n233
  n249 -->|Depends on| n352
  n249 -->|Depends on| n8
  n249 -->|Depends on| n189
  n250 -->|Serves| n110
  n252 -->|Serves| n110
  n252 -->|Applied by| n249
  n252 -->|Applied by| n188
  n252 -->|Applied by| n251
  n252 -->|Applied by| n221
  n252 -->|Applied by| n398
  n253 -->|Serves| n110
  n253 -->|Implements| n267
  n253 -->|Depends on| n263
  n255 -->|Serves| n110
  n255 -->|Implements| n257
  n255 -->|Implements| n256
  n258 -->|Implements| n267
  n259 -->|Implements| n268
  n260 -->|Implements| n254
  n261 -->|Serves| n110
  n261 -->|Applied by| n267
  n261 -->|Applied by| n268
  n261 -->|Applied by| n254
  n261 -->|Applied by| n257
  n261 -->|Applied by| n258
  n261 -->|Applied by| n259
  n261 -->|Applied by| n260
  n261 -->|Applied by| n266
  n261 -->|Applied by| n253
  n261 -->|Applied by| n264
  n261 -->|Applied by| n255
  n262 -->|Written in| n379
  n264 -->|Serves| n110
  n264 -->|Implements| n254
  n264 -->|Implements| n265
  n264 -->|Depends on| n353
  n264 -->|Depends on| n445
  n264 -->|Depends on| n10
  n264 -->|Depends on| n262
  n266 -->|Implements| n257
  n269 -->|Written in| n379
  n270 -->|Verifies| n188
  n270 -->|In| n322
  n270 -->|Depends on| n188
  n270 -->|Depends on| n271
  n270 -->|Depends on| n269
  n272 -->|Chooses| n224
  n272 -->|In| n297
  n272 -->|Follows| n84
  n272 -->|Serves| n110
  n273 -->|Verifies| n2
  n273 -->|In| n322
  n273 -->|Depends on| n5
  n273 -->|Depends on| n313
  n273 -->|Depends on| n311
  n274 -->|Chooses| n44
  n274 -->|In| n322
  n274 -->|Follows| n79
  n274 -->|Serves| n110
  n275 -->|Verifies| n96
  n275 -->|Verifies| n105
  n275 -->|Verifies| n86
  n275 -->|Verifies| n95
  n275 -->|In| n322
  n275 -->|Depends on| n98
  n275 -->|Depends on| n102
  n275 -->|Depends on| n101
  n275 -->|Depends on| n99
  n275 -->|Depends on| n100
  n275 -->|Depends on| n85
  n275 -->|Depends on| n104
  n275 -->|Depends on| n313
  n275 -->|Depends on| n8
  n275 -->|Depends on| n311
  n276 -->|Verifies| n15
  n276 -->|In| n322
  n276 -->|Depends on| n15
  n276 -->|Depends on| n313
  n276 -->|Depends on| n8
  n276 -->|Depends on| n311
  n277 -->|Serves| n110
  n277 -->|Applied by| n272
  n277 -->|Applied by| n327
  n278 -->|Verifies| n240
  n278 -->|Verifies| n196
  n278 -->|In| n322
  n278 -->|Depends on| n238
  n278 -->|Depends on| n241
  n278 -->|Depends on| n196
  n278 -->|Depends on| n313
  n278 -->|Depends on| n311
  n278 -->|Depends on| n8
  n279 -->|Chooses| n376
  n279 -->|In| n322
  n279 -->|Follows| n82
  n279 -->|Serves| n110
  n280 -->|Verifies| n215
  n280 -->|In| n322
  n280 -->|Depends on| n214
  n280 -->|Depends on| n216
  n280 -->|Depends on| n282
  n280 -->|Depends on| n281
  n281 -->|Written in| n379
  n283 -->|Chooses| n217
  n283 -->|In| n322
  n283 -->|Follows| n82
  n283 -->|Serves| n110
  n284 -->|Verifies| n217
  n284 -->|Verifies| n316
  n284 -->|In| n322
  n284 -->|Depends on| n383
  n284 -->|Depends on| n313
  n284 -->|Depends on| n311
  n285 -->|Serves| n110
  n285 -->|Applied by| n286
  n285 -->|Applied by| n325
  n285 -->|Applied by| n319
  n285 -->|Applied by| n306
  n285 -->|Applied by| n279
  n285 -->|Applied by| n283
  n285 -->|Applied by| n274
  n286 -->|Chooses| n96
  n286 -->|Chooses| n105
  n286 -->|Chooses| n86
  n286 -->|Chooses| n95
  n286 -->|Chooses| n385
  n286 -->|Chooses| n215
  n286 -->|Chooses| n377
  n286 -->|Chooses| n240
  n286 -->|Chooses| n194
  n286 -->|Chooses| n235
  n286 -->|Chooses| n405
  n286 -->|Chooses| n253
  n286 -->|Chooses| n264
  n286 -->|Chooses| n255
  n286 -->|Chooses| n246
  n286 -->|Chooses| n40
  n286 -->|Chooses| n2
  n286 -->|Chooses| n225
  n286 -->|Chooses| n410
  n286 -->|In| n322
  n286 -->|Follows| n84
  n286 -->|Serves| n110
  n287 -->|Verifies| n48
  n287 -->|In| n322
  n287 -->|Depends on| n43
  n287 -->|Depends on| n58
  n287 -->|Depends on| n57
  n287 -->|Depends on| n60
  n287 -->|Depends on| n8
  n287 -->|Depends on| n313
  n287 -->|Depends on| n311
  n288 -->|Verifies| n381
  n288 -->|Verifies| n380
  n288 -->|Verifies| n376
  n288 -->|In| n322
  n288 -->|Depends on| n381
  n288 -->|Depends on| n380
  n288 -->|Depends on| n312
  n288 -->|Depends on| n372
  n288 -->|Depends on| n390
  n288 -->|Depends on| n413
  n288 -->|Depends on| n349
  n288 -->|Depends on| n389
  n288 -->|Depends on| n311
  n288 -->|Depends on| n8
  n289 -->|Verifies| n220
  n289 -->|Verifies| n222
  n289 -->|In| n322
  n289 -->|Depends on| n232
  n289 -->|Depends on| n223
  n289 -->|Depends on| n220
  n289 -->|Depends on| n292
  n289 -->|Depends on| n311
  n289 -->|Depends on| n8
  n290 -->|Chooses| n222
  n290 -->|In| n322
  n290 -->|Follows| n82
  n290 -->|Serves| n110
  n291 -->|Serves| n110
  n291 -->|Applied by| n290
  n293 -->|Verifies| n224
  n293 -->|In| n297
  n293 -->|Depends on| n228
  n293 -->|Depends on| n299
  n293 -->|Depends on| n298
  n294 -->|Verifies| n24
  n294 -->|Verifies| n28
  n294 -->|Verifies| n194
  n294 -->|Verifies| n235
  n294 -->|Verifies| n318
  n294 -->|In| n322
  n294 -->|Depends on| n28
  n294 -->|Depends on| n24
  n294 -->|Depends on| n195
  n294 -->|Depends on| n236
  n294 -->|Depends on| n234
  n294 -->|Depends on| n313
  n294 -->|Depends on| n21
  n294 -->|Depends on| n311
  n294 -->|Depends on| n8
  n294 -->|Depends on| n349
  n295 -->|Verifies| n225
  n295 -->|In| n322
  n295 -->|Depends on| n228
  n295 -->|Depends on| n299
  n295 -->|Depends on| n298
  n296 -->|Verifies| n226
  n296 -->|In| n326
  n296 -->|Depends on| n228
  n296 -->|Depends on| n299
  n296 -->|Depends on| n298
  n298 -->|Written in| n314
  n300 -->|Verifies| n381
  n300 -->|Verifies| n380
  n300 -->|In| n328
  n300 -->|Depends on| n381
  n300 -->|Depends on| n312
  n300 -->|Depends on| n349
  n300 -->|Depends on| n389
  n300 -->|Depends on| n311
  n301 -->|Verifies| n25
  n301 -->|Verifies| n315
  n301 -->|Verifies| n323
  n301 -->|Verifies| n44
  n301 -->|Verifies| n405
  n301 -->|In| n322
  n301 -->|Depends on| n25
  n301 -->|Depends on| n406
  n301 -->|Depends on| n302
  n301 -->|Depends on| n313
  n301 -->|Depends on| n21
  n301 -->|Depends on| n311
  n301 -->|Depends on| n349
  n301 -->|Depends on| n348
  n301 -->|Depends on| n358
  n301 -->|Depends on| n10
  n301 -->|Depends on| n8
  n303 -->|Verifies| n25
  n303 -->|Verifies| n410
  n303 -->|Verifies| n40
  n303 -->|Verifies| n323
  n303 -->|Verifies| n44
  n303 -->|In| n322
  n303 -->|Depends on| n25
  n303 -->|Depends on| n411
  n303 -->|Depends on| n42
  n303 -->|Depends on| n302
  n303 -->|Depends on| n21
  n303 -->|Depends on| n311
  n303 -->|Depends on| n8
  n304 -->|Verifies| n29
  n304 -->|Verifies| n405
  n304 -->|Verifies| n317
  n304 -->|In| n322
  n304 -->|Depends on| n29
  n304 -->|Depends on| n384
  n304 -->|Depends on| n406
  n304 -->|Depends on| n313
  n304 -->|Depends on| n21
  n304 -->|Depends on| n311
  n304 -->|Depends on| n8
  n304 -->|Depends on| n9
  n304 -->|Depends on| n349
  n305 -->|Verifies| n28
  n305 -->|Verifies| n194
  n305 -->|Verifies| n235
  n305 -->|Verifies| n318
  n305 -->|In| n322
  n305 -->|Depends on| n28
  n305 -->|Depends on| n195
  n305 -->|Depends on| n236
  n305 -->|Depends on| n313
  n305 -->|Depends on| n21
  n305 -->|Depends on| n311
  n305 -->|Depends on| n8
  n305 -->|Depends on| n349
  n306 -->|Chooses| n48
  n306 -->|In| n322
  n306 -->|Follows| n79
  n306 -->|Serves| n110
  n307 -->|Verifies| n240
  n307 -->|Verifies| n239
  n307 -->|In| n322
  n307 -->|Depends on| n238
  n307 -->|Depends on| n241
  n307 -->|Depends on| n239
  n307 -->|Depends on| n313
  n307 -->|Depends on| n311
  n307 -->|Depends on| n8
  n308 -->|Verifies| n253
  n308 -->|Verifies| n264
  n308 -->|Verifies| n255
  n308 -->|Verifies| n259
  n308 -->|In| n322
  n308 -->|Depends on| n267
  n308 -->|Depends on| n263
  n308 -->|Depends on| n254
  n308 -->|Depends on| n265
  n308 -->|Depends on| n268
  n308 -->|Depends on| n257
  n308 -->|Depends on| n256
  n308 -->|Depends on| n353
  n308 -->|Depends on| n10
  n308 -->|Depends on| n313
  n308 -->|Depends on| n311
  n309 -->|Verifies| n18
  n309 -->|Verifies| n246
  n309 -->|Verifies| n40
  n309 -->|Verifies| n310
  n309 -->|In| n322
  n309 -->|Depends on| n18
  n309 -->|Depends on| n247
  n309 -->|Depends on| n42
  n309 -->|Depends on| n313
  n309 -->|Depends on| n21
  n309 -->|Depends on| n311
  n309 -->|Depends on| n8
  n309 -->|Depends on| n10
  n309 -->|Depends on| n349
  n309 -->|Depends on| n358
  n310 -->|Serves| n110
  n310 -->|Implements| n19
  n310 -->|Depends on| n313
  n311 -->|Written in| n314
  n315 -->|Serves| n110
  n315 -->|Implements| n27
  n315 -->|Depends on| n302
  n316 -->|Serves| n110
  n316 -->|Implements| n230
  n316 -->|Depends on| n313
  n317 -->|Serves| n110
  n317 -->|Implements| n30
  n317 -->|Depends on| n313
  n318 -->|Serves| n110
  n318 -->|Implements| n31
  n318 -->|Depends on| n313
  n319 -->|Chooses| n318
  n319 -->|Chooses| n317
  n319 -->|Chooses| n310
  n319 -->|Chooses| n320
  n319 -->|Chooses| n316
  n319 -->|Chooses| n315
  n319 -->|Chooses| n323
  n319 -->|In| n322
  n319 -->|Follows| n84
  n319 -->|Serves| n110
  n320 -->|Serves| n110
  n320 -->|Implements| n32
  n320 -->|Depends on| n313
  n321 -->|Verifies| n23
  n321 -->|Verifies| n405
  n321 -->|Verifies| n385
  n321 -->|Verifies| n320
  n321 -->|In| n322
  n321 -->|Depends on| n23
  n321 -->|Depends on| n384
  n321 -->|Depends on| n386
  n321 -->|Depends on| n406
  n321 -->|Depends on| n313
  n321 -->|Depends on| n21
  n321 -->|Depends on| n311
  n321 -->|Depends on| n349
  n323 -->|Serves| n110
  n323 -->|Implements| n47
  n323 -->|Depends on| n302
  n324 -->|Verifies| n385
  n324 -->|Verifies| n377
  n324 -->|In| n322
  n324 -->|Depends on| n384
  n324 -->|Depends on| n386
  n324 -->|Depends on| n387
  n324 -->|Depends on| n378
  n324 -->|Depends on| n313
  n324 -->|Depends on| n311
  n324 -->|Depends on| n10
  n324 -->|Depends on| n8
  n325 -->|Chooses| n259
  n325 -->|In| n322
  n325 -->|Follows| n79
  n325 -->|Serves| n110
  n327 -->|Chooses| n226
  n327 -->|In| n326
  n327 -->|Follows| n84
  n327 -->|Serves| n110
  n329 -->|Serves| n113
  n330 -->|Serves| n113
  n331 -->|Serves| n113
  n332 -->|Serves| n113
  n333 -->|Serves| n113
  n333 -->|Applied by| n338
  n334 -->|Ships| n346
  n334 -->|Follows the policy| n347
  n336 -->|Runs elsewhere| n337
  n336 -->|Its writer's settings| n335
  n337 -->|Ships| n346
  n337 -->|Programs assembled for| n365
  n338 -->|Chooses| n225
  n338 -->|In| n365
  n338 -->|Follows| n84
  n339 -->|Serves| n113
  n341 -->|Runs elsewhere| n334
  n341 -->|Its writer's settings| n340
  n342 -->|Serves| n113
  n343 -->|Serves| n113
  n344 -->|Ships| n341
  n344 -->|Ships| n336
  n345 -->|Serves| n113
  n347 -->|Its obligations| n332
  n347 -->|Its obligations| n342
  n347 -->|Its obligations| n331
  n347 -->|Its obligations| n343
  n347 -->|Its obligations| n339
  n347 -->|Its obligations| n329
  n347 -->|Its obligations| n330
  n347 -->|Its obligations| n345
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
  n358 -->|Serves| n108
  n360 -->|Serves| n110
  n361 -->|Chooses| n376
  n361 -->|Chooses| n382
  n361 -->|Chooses| n46
  n361 -->|Chooses| n391
  n361 -->|Chooses| n258
  n361 -->|Chooses| n259
  n361 -->|Chooses| n260
  n361 -->|Chooses| n266
  n361 -->|Chooses| n48
  n361 -->|In| n365
  n362 -->|Serves| n110
  n363 -->|Serves| n110
  n363 -->|Applied by| n364
  n364 -->|In| n322
  n364 -->|Follows| n84
  n364 -->|Serves| n110
  n366 -->|Serves| n110
  n367 -->|Chooses| n89
  n367 -->|In| n359
  n368 -->|Chooses| n206
  n368 -->|In| n365
  n369 -->|Serves| n110
  n369 -->|Applied by| n361
  n369 -->|Applied by| n367
  n369 -->|Applied by| n368
  n370 -->|Serves| n108
  n371 -->|Serves| n108
  n373 -->|Serves| n108
  n374 -->|Serves| n108
  n376 -->|Serves| n110
  n376 -->|Implements| n375
  n376 -->|Depends on| n447
  n376 -->|Depends on| n372
  n376 -->|Depends on| n8
  n377 -->|Implements| n387
  n377 -->|Implements| n378
  n377 -->|Depends on| n8
  n380 -->|Serves| n110
  n380 -->|Depends on| n390
  n380 -->|Depends on| n413
  n380 -->|Depends on| n9
  n380 -->|Depends on| n8
  n381 -->|Serves| n110
  n381 -->|Depends on| n380
  n381 -->|Depends on| n375
  n381 -->|Depends on| n390
  n381 -->|Depends on| n413
  n381 -->|Depends on| n349
  n381 -->|Depends on| n11
  n381 -->|Depends on| n9
  n381 -->|Depends on| n389
  n382 -->|Implements| n403
  n382 -->|Depends on| n349
  n382 -->|Depends on| n381
  n385 -->|Implements| n384
  n385 -->|Implements| n386
  n385 -->|Depends on| n15
  n385 -->|Depends on| n10
  n389 -->|Written in| n379
  n390 -->|Serves| n108
  n391 -->|Implements| n384
  n391 -->|Depends on| n16
  n391 -->|Depends on| n352
  n393 -->|Implements| n403
  n393 -->|Depends on| n350
  n393 -->|Depends on| n349
  n393 -->|Depends on| n11
  n393 -->|Depends on| n381
  n394 -->|Implements| n404
  n394 -->|Depends on| n351
  n394 -->|Depends on| n353
  n394 -->|Depends on| n349
  n394 -->|Depends on| n358
  n396 -->|Serves| n110
  n399 -->|Serves| n108
  n400 -->|Implements| n387
  n400 -->|Uses| n402
  n400 -->|Depends on| n388
  n400 -->|Depends on| n399
  n400 -->|Depends on| n8
  n400 -->|Depends on| n71
  n401 -->|Implements| n392
  n401 -->|Uses| n402
  n401 -->|Depends on| n415
  n405 -->|Serves| n110
  n405 -->|Implements| n404
  n405 -->|Implements| n406
  n405 -->|Depends on| n349
  n405 -->|Depends on| n384
  n409 -->|Implements| n408
  n409 -->|Depends on| n416
  n409 -->|Depends on| n412
  n410 -->|Serves| n110
  n410 -->|Implements| n408
  n410 -->|Implements| n411
  n412 -->|Written in| n379
  n414 -->|Serves| n110
  n414 -->|Applied by| n403
  n414 -->|Applied by| n393
  n414 -->|Applied by| n382
  n414 -->|Applied by| n392
  n414 -->|Applied by| n401
  n414 -->|Applied by| n407
  n414 -->|Applied by| n384
  n414 -->|Applied by| n386
  n414 -->|Applied by| n391
  n414 -->|Applied by| n385
  n414 -->|Applied by| n387
  n414 -->|Applied by| n400
  n414 -->|Applied by| n378
  n414 -->|Applied by| n377
  n414 -->|Applied by| n397
  n415 -->|Written in| n379
  n417 -->|Defined by| n442
  n417 -->|Read in| n60
  n417 -->|Depends on| n442
  n418 -->|Defined by| n442
  n418 -->|Read in| n60
  n418 -->|Depends on| n442
  n419 -->|Defined by| n442
  n419 -->|Read in| n60
  n419 -->|Depends on| n442
  n420 -->|Defined by| n442
  n420 -->|Read in| n60
  n420 -->|Depends on| n442
  n421 -->|Defined by| n442
  n421 -->|Read in| n60
  n421 -->|Depends on| n442
  n422 -->|Defined by| n442
  n422 -->|Read in| n60
  n422 -->|Depends on| n442
  n423 -->|Defined by| n442
  n423 -->|Read in| n60
  n423 -->|Depends on| n442
  n424 -->|Defined by| n442
  n424 -->|Read in| n60
  n424 -->|Depends on| n442
  n424 -->|Depends on| n441
  n425 -->|Defined by| n442
  n425 -->|Read in| n60
  n425 -->|Depends on| n442
  n426 -->|Defined by| n442
  n426 -->|Read in| n60
  n426 -->|Depends on| n442
  n427 -->|Defined by| n442
  n427 -->|Read in| n60
  n427 -->|Depends on| n442
  n428 -->|Defined by| n442
  n428 -->|Read in| n60
  n428 -->|Depends on| n442
  n429 -->|Defined by| n442
  n429 -->|Read in| n60
  n429 -->|Depends on| n442
  n430 -->|Defined by| n442
  n430 -->|Read in| n60
  n430 -->|Depends on| n442
  n431 -->|Defined by| n442
  n431 -->|Read in| n60
  n431 -->|Depends on| n442
  n432 -->|Defined by| n442
  n432 -->|Read in| n60
  n432 -->|Depends on| n442
  n432 -->|Depends on| n441
  n433 -->|Defined by| n442
  n433 -->|Read in| n60
  n433 -->|Depends on| n442
  n434 -->|Defined by| n442
  n434 -->|Read in| n60
  n434 -->|Depends on| n442
  n434 -->|Depends on| n8
  n435 -->|Defined by| n442
  n435 -->|Read in| n60
  n435 -->|Depends on| n442
  n436 -->|Defined by| n442
  n436 -->|Read in| n60
  n436 -->|Depends on| n442
  n437 -->|Defined by| n442
  n437 -->|Read in| n60
  n437 -->|Depends on| n442
  n438 -->|Defined by| n442
  n438 -->|Read in| n60
  n438 -->|Depends on| n442
  n439 -->|Defined by| n442
  n439 -->|Read in| n60
  n439 -->|Depends on| n442
  n439 -->|Depends on| n441
  n440 -->|Defined by| n442
  n440 -->|Read in| n60
  n440 -->|Depends on| n442
  n441 -->|Defined by| n442
  n441 -->|Read in| n60
  n441 -->|Depends on| n442
  n443 -->|Defined by| n442
  n443 -->|Read in| n60
  n443 -->|Depends on| n442
  n444 -->|Serves| n108
  n445 -->|Serves| n108
  n446 -->|Serves| n108
  n447 -->|Serves| n108
  n448 -->|Serves| n108
  n449 -->|Serves| n108
  n450 -->|Serves| n108
  n451 -->|Serves| n108
  n452 -->|Serves| n108
  n453 -->|Serves| n108
  n49 -.->|Refines| n10
  n442 -.->|Refines| n373
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
