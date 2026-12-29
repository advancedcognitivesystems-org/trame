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
    n192["Version 0.68.0<br/><small>Release</small>"]:::neutral
    n193["Version 0.68.1<br/><small>Release</small>"]:::neutral
    n194["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n195["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n196["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n197["A person's access judged<br/><small>Function</small>"]:::held
    n198["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n199["The automatic merge<br/><small>Port</small>"]:::neutral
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
    n217["GitHubAutoMerge, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n218["GitHubCommitsOfAPath, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n219["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n220["GitHubPullRequestsApi, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n221["GitHubRepositoryApi, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n222["GitHubRunsAgain, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n223["GitHubRunsCli, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n224["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n225["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n226["Git's settings in memory<br/><small>Function</small>"]:::held
    n227["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n228["Git's settings, given where the person works<br/><small>Port</small>"]:::neutral
    n229["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n230["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n231["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n232["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n233["Members kept in memory<br/><small>Function</small>"]:::held
    n234["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n235["Merged by a person<br/><small>Function</small>"]:::held
    n236["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n237["Merged when it holds<br/><small>Function</small>"]:::held
    n238["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n239["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n240["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n241["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n242["The members of a platform<br/><small>Port</small>"]:::neutral
    n243["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n244["The modes of a person's own files<br/><small>Standard</small>"]:::neutral
    n245["Pull requests<br/><small>Port</small>"]:::neutral
    n246["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n247["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n248["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n249["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n250["A repository compared with its settings<br/><small>Function</small>"]:::held
    n251["A repository kept in memory<br/><small>Function</small>"]:::held
    n252["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n253["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n254["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n255["The runs of a repository<br/><small>Port</small>"]:::neutral
    n256["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n257["Runs kept in memory<br/><small>Function</small>"]:::held
    n258["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n259["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n260["The files tokens live in, on the machine<br/><small>Implementation</small>"]:::neutral
    n261["A token's file, prepared<br/><small>Function</small>"]:::held
    n262["The files tokens live in<br/><small>Port</small>"]:::neutral
    n263["The files tokens live in, in memory<br/><small>Function</small>"]:::held
    n264["The token files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n265["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n266["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n267["Where a token lives<br/><small>Port</small>"]:::neutral
    n268["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
    n269["A token typed where it lives<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n270["A clock stopped<br/><small>Function</small>"]:::held
    n271["Serving HTTP<br/><small>Port</small>"]:::neutral
    n272["Lines kept<br/><small>Function</small>"]:::held
    n273["The lines printed<br/><small>Port</small>"]:::neutral
    n274["Printing as it goes<br/><small>Port</small>"]:::neutral
    n275["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n276["The machine's timers<br/><small>Implementation</small>"]:::held
    n277["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n278["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n279["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n280["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n281["A server in memory<br/><small>Function</small>"]:::held
    n282["The server asked<br/><small>Port</small>"]:::neutral
    n283["The standard output<br/><small>Implementation</small>"]:::neutral
    n284["The clock<br/><small>Port</small>"]:::neutral
    n285["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n286["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n287["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n288["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n289["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n290["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n291["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n292["The device, in memory<br/><small>Scenario</small>"]:::held
    n293["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n294["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n295["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n296["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n297["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n298["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n299["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n300["The scenarios' history<br/><small>Technical choice</small>"]:::held
    n301["A project's history, where it decides<br/><small>Scenario</small>"]:::held
    n302["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n303["In memory<br/><small>Technical choice</small>"]:::held
    n304["What the scenario of join checks<br/><small>Message catalog</small>"]:::neutral
    n305["Joined act by act<br/><small>Scenario</small>"]:::held
    n306["Who joins, and what they lack<br/><small>Decision</small>"]:::neutral
    n307["How the scenarios join a person<br/><small>Decision</small>"]:::neutral
    n308["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n309["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n310["Members given as decided<br/><small>Scenario</small>"]:::held
    n311["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n312["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n313["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n314["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n315["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n316["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n317["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n318["Merged by a person<br/><small>Environment</small>"]:::neutral
    n319["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n320["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n321["Documents without a format<br/><small>Scenario</small>"]:::held
    n322["Onboarded by role<br/><small>Scenario</small>"]:::held
    n323["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n324["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n325["What join prepares, in the scenarios<br/><small>Technical choice</small>"]:::held
    n326["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n327["A pull request opened<br/><small>Scenario</small>"]:::held
    n328["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n329["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n330["Running, in memory<br/><small>Scenario</small>"]:::held
    n331["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n332["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n333["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n334["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n335["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n336["Where the scenarios' project decides its history is<br/><small>Function</small>"]:::held
    n337["The joining of the scenarios<br/><small>Function</small>"]:::held
    n338["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n339["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n340["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n341["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n342["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n343["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n344["A site made from its projects<br/><small>Scenario</small>"]:::held
    n345["Test<br/><small>Environment</small>"]:::neutral
    n346["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n347["What the scenario of a token's file checks<br/><small>Message catalog</small>"]:::neutral
    n348["A person's tokens, on a new machine<br/><small>Decision</small>"]:::neutral
    n349["A token typed where it lives<br/><small>Scenario</small>"]:::held
    n350["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n351["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n352["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n353["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n354["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n355["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n356["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n357["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n358["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n359["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n360["The next version<br/><small>Shipment</small>"]:::unknown
    n361["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n362["The npm workflow<br/><small>Artefact</small>"]:::held
    n363["On npm<br/><small>Shipment</small>"]:::unknown
    n364["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n365["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n366["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n367["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n368["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n369["Its rules held<br/><small>Obligation</small>"]:::neutral
    n370["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n371["What it states, published<br/><small>Obligation</small>"]:::neutral
    n372["The standard library<br/><small>Artefact</small>"]:::unknown
    n373["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n374["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n375["Exit status<br/><small>Standard</small>"]:::neutral
    n376["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n377["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n378["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n379["Node.js events<br/><small>Standard</small>"]:::neutral
    n380["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n381["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n382["npm's command line<br/><small>Standard</small>"]:::neutral
    n383["npm's manifest<br/><small>Standard</small>"]:::neutral
    n384["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n385["Browser<br/><small>Environment</small>"]:::neutral
    n386["commands<br/><small>Package</small>"]:::neutral
    n387["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n388["documents<br/><small>Package</small>"]:::neutral
    n389["github<br/><small>Package</small>"]:::neutral
    n390["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n391["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n392["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n393["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n394["Local<br/><small>Environment</small>"]:::neutral
    n395["npm<br/><small>Package</small>"]:::neutral
    n396["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n397["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n398["signatures<br/><small>Package</small>"]:::neutral
    n399["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n400["Positions in a file<br/><small>Standard</small>"]:::neutral
    n401["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n402["JSON formatting<br/><small>Decision</small>"]:::neutral
    n403["Text file<br/><small>Standard</small>"]:::neutral
    n404["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n405["Formats of an answer<br/><small>Port</small>"]:::neutral
    n406["Documents in JSON<br/><small>Function</small>"]:::held
    n407["A browser kept in memory<br/><small>Function</small>"]:::held
    n408["Browser script<br/><small>Port</small>"]:::neutral
    n409["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n410["A command's line, read<br/><small>Function</small>"]:::held
    n411["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n412["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n413["A place of earlier versions, decided<br/><small>Port</small>"]:::neutral
    n414["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n415["Earlier versions where the project decides<br/><small>Function</small>"]:::held
    n416["Project files<br/><small>Port</small>"]:::neutral
    n417["Files kept in memory<br/><small>Function</small>"]:::held
    n418["Files written<br/><small>Port</small>"]:::neutral
    n419["Headless browser<br/><small>Port</small>"]:::neutral
    n420["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n421["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n422["Long options<br/><small>Standard</small>"]:::neutral
    n423["The machine's files<br/><small>Implementation</small>"]:::neutral
    n424["What the machine must also have<br/><small>Port</small>"]:::neutral
    n425["Node's command line<br/><small>Implementation</small>"]:::neutral
    n426["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n427["The sources of each origin<br/><small>Port</small>"]:::neutral
    n428["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n429["Where a package comes from<br/><small>Port</small>"]:::neutral
    n430["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n431["What prepares a person's workspace<br/><small>Port</small>"]:::neutral
    n432["Playwright's API<br/><small>Standard</small>"]:::neutral
    n433["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n434["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n435["Playwright<br/><small>Package</small>"]:::held
    n436["Preparations kept in memory<br/><small>Function</small>"]:::held
    n437["The preparations a scenario keeps.<br/><small>Port</small>"]:::neutral
    n438["Commands of a program<br/><small>Port</small>"]:::neutral
    n439["Programs run<br/><small>Port</small>"]:::neutral
    n440["Programs run in memory<br/><small>Function</small>"]:::held
    n441["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n442["What repairs a project<br/><small>Port</small>"]:::neutral
    n443["Questions asked<br/><small>Port</small>"]:::neutral
    n444["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n445["Questions asked in memory<br/><small>Function</small>"]:::held
    n446["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n447["What a question says<br/><small>Message catalog</small>"]:::neutral
    n448["The options of every command<br/><small>Decision</small>"]:::neutral
    n449["What a terminal sends as keys are typed<br/><small>Standard</small>"]:::neutral
    n450["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n451["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n452["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n453["List on several lines<br/><small>Syntax element</small>"]:::held
    n454["Type assertion<br/><small>Syntax element</small>"]:::held
    n455["Assignment<br/><small>Syntax element</small>"]:::held
    n456["Async function of a block<br/><small>Syntax element</small>"]:::held
    n457["Waiting<br/><small>Syntax element</small>"]:::held
    n458["Call<br/><small>Syntax element</small>"]:::held
    n459["Constant<br/><small>Syntax element</small>"]:::held
    n460["Default import<br/><small>Syntax element</small>"]:::held
    n461["Documentation comment<br/><small>Syntax element</small>"]:::held
    n462["Export<br/><small>Syntax element</small>"]:::held
    n463["Condition<br/><small>Syntax element</small>"]:::held
    n464["List on one line<br/><small>Syntax element</small>"]:::held
    n465["Comment<br/><small>Syntax element</small>"]:::held
    n466["Property access<br/><small>Syntax element</small>"]:::held
    n467["Title of a module<br/><small>Syntax element</small>"]:::held
    n468["Import of names<br/><small>Syntax element</small>"]:::held
    n469["Object on several lines<br/><small>Syntax element</small>"]:::held
    n470["Object<br/><small>Syntax element</small>"]:::held
    n471["Object type<br/><small>Syntax element</small>"]:::held
    n472["Optional property access<br/><small>Syntax element</small>"]:::held
    n473["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n474["Group<br/><small>Syntax element</small>"]:::held
    n475["Property<br/><small>Syntax element</small>"]:::held
    n476["Strict inequality<br/><small>Syntax element</small>"]:::held
    n477["Text<br/><small>Syntax element</small>"]:::held
    n478["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n479["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n480["CSSOM View<br/><small>Standard</small>"]:::neutral
    n481["HTTP<br/><small>Standard</small>"]:::neutral
    n482["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n483["Media types<br/><small>Standard</small>"]:::neutral
    n484["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n485["Server-sent events<br/><small>Standard</small>"]:::neutral
    n486["UI events<br/><small>Standard</small>"]:::neutral
    n487["URI<br/><small>Standard</small>"]:::neutral
    n488["Web Audio API<br/><small>Standard</small>"]:::neutral
    n489["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n443
  n17 -->|Applied by| n49
  n18 -->|Serves| n111
  n18 -->|Part of| n26
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n255
  n18 -->|Depends on| n49
  n18 -->|Depends on| n21
  n18 -->|Depends on| n375
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n384
  n20 -->|Serves| n111
  n20 -->|Applied by| n26
  n20 -->|Applied by| n32
  n20 -->|Applied by| n28
  n20 -->|Applied by| n33
  n20 -->|Applied by| n85
  n21 -->|Written in| n409
  n22 -->|Serves| n111
  n23 -->|Serves| n111
  n23 -->|Part of| n26
  n23 -->|For| n6
  n23 -->|Depends on| n31
  n23 -->|Depends on| n25
  n23 -->|Depends on| n34
  n23 -->|Depends on| n54
  n23 -->|Depends on| n431
  n23 -->|Depends on| n439
  n23 -->|Depends on| n443
  n23 -->|Depends on| n203
  n23 -->|Depends on| n53
  n23 -->|Depends on| n22
  n23 -->|Depends on| n21
  n23 -->|Depends on| n375
  n23 -->|Depends on| n384
  n23 -->|Depends on| n10
  n23 -->|Depends on| n8
  n23 -->|Depends on| n11
  n24 -->|Serves| n111
  n24 -->|Applied by| n23
  n24 -->|Applied by| n431
  n26 -->|Depends on| n438
  n27 -->|Serves| n111
  n27 -->|Part of| n26
  n27 -->|For| n6
  n27 -->|Depends on| n36
  n27 -->|Depends on| n416
  n27 -->|Depends on| n439
  n27 -->|Depends on| n219
  n27 -->|Depends on| n21
  n27 -->|Depends on| n375
  n27 -->|Depends on| n384
  n27 -->|Depends on| n10
  n27 -->|Depends on| n11
  n27 -->|Depends on| n8
  n28 -->|Serves| n111
  n28 -->|Part of| n26
  n28 -->|For| n6
  n28 -->|Depends on| n35
  n28 -->|Depends on| n200
  n28 -->|Depends on| n245
  n28 -->|Depends on| n21
  n28 -->|Depends on| n375
  n28 -->|Depends on| n8
  n28 -->|Depends on| n384
  n28 -->|Depends on| n10
  n28 -->|Depends on| n11
  n29 -->|Serves| n111
  n29 -->|Part of| n26
  n29 -->|For| n6
  n29 -->|Depends on| n31
  n29 -->|Depends on| n34
  n29 -->|Depends on| n54
  n29 -->|Depends on| n439
  n29 -->|Depends on| n49
  n29 -->|Depends on| n443
  n29 -->|Depends on| n21
  n29 -->|Depends on| n375
  n29 -->|Depends on| n374
  n29 -->|Depends on| n384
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
  n32 -->|Depends on| n245
  n32 -->|Depends on| n239
  n32 -->|Depends on| n21
  n32 -->|Depends on| n375
  n32 -->|Depends on| n8
  n32 -->|Depends on| n384
  n32 -->|Depends on| n10
  n33 -->|Serves| n111
  n33 -->|Part of| n26
  n33 -->|For| n6
  n33 -->|Depends on| n34
  n33 -->|Depends on| n416
  n33 -->|Depends on| n439
  n33 -->|Depends on| n21
  n33 -->|Depends on| n375
  n33 -->|Depends on| n9
  n33 -->|Depends on| n384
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
  n43 -->|Written in| n409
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
  n93 -->|Depends on| n486
  n94 -->|Implements| n102
  n95 -->|Implements| n106
  n95 -->|Depends on| n71
  n95 -->|Depends on| n489
  n96 -->|Implements| n103
  n96 -->|Depends on| n484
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
  n192 -->|Serves| n110
  n192 -->|Serves| n111
  n192 -->|Serves| n112
  n192 -->|Serves| n113
  n192 -->|Serves| n114
  n192 -->|Serves| n115
  n192 -->|Serves| n116
  n192 -->|Serves| n117
  n193 -->|Serves| n110
  n193 -->|Serves| n111
  n193 -->|Serves| n112
  n193 -->|Serves| n113
  n193 -->|Serves| n114
  n193 -->|Serves| n115
  n193 -->|Serves| n116
  n193 -->|Serves| n117
  n194 -->|Serves| n112
  n194 -->|Serves| n113
  n194 -->|Serves| n114
  n194 -->|Serves| n115
  n195 -->|Serves| n112
  n195 -->|Serves| n113
  n195 -->|Serves| n114
  n195 -->|Serves| n115
  n195 -->|Serves| n116
  n196 -->|Serves| n112
  n196 -->|Serves| n113
  n196 -->|Serves| n114
  n196 -->|Serves| n115
  n196 -->|Serves| n116
  n197 -->|Serves| n114
  n197 -->|Depends on| n259
  n197 -->|Depends on| n8
  n197 -->|Depends on| n198
  n198 -->|Written in| n409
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
  n210 -->|Depends on| n377
  n210 -->|Depends on| n379
  n210 -->|Depends on| n375
  n210 -->|Depends on| n10
  n210 -->|Depends on| n403
  n211 -->|Implements| n203
  n211 -->|Depends on| n212
  n211 -->|Depends on| n213
  n211 -->|Depends on| n377
  n211 -->|Depends on| n375
  n212 -->|Serves| n112
  n213 -->|Serves| n112
  n214 -->|Implements| n225
  n214 -->|Depends on| n212
  n214 -->|Depends on| n215
  n214 -->|Depends on| n377
  n214 -->|Depends on| n378
  n215 -->|Serves| n112
  n216 -->|Implements| n228
  n216 -->|Depends on| n212
  n216 -->|Depends on| n215
  n216 -->|Depends on| n377
  n216 -->|Depends on| n375
  n219 -->|Serves| n112
  n224 -->|Serves| n114
  n224 -->|Applied by| n214
  n224 -->|Applied by| n226
  n224 -->|Applied by| n225
  n224 -->|Applied by| n216
  n224 -->|Applied by| n228
  n226 -->|Serves| n114
  n226 -->|Implements| n225
  n226 -->|Implements| n227
  n226 -->|Implements| n228
  n229 -->|Serves| n114
  n229 -->|Applied by| n414
  n229 -->|Applied by| n415
  n229 -->|Applied by| n413
  n230 -->|Serves| n114
  n231 -->|Serves| n114
  n233 -->|Serves| n114
  n233 -->|Implements| n242
  n233 -->|Implements| n234
  n233 -->|Depends on| n241
  n235 -->|Serves| n114
  n235 -->|Implements| n239
  n236 -->|Serves| n114
  n236 -->|Implements| n239
  n236 -->|Depends on| n8
  n237 -->|Serves| n114
  n237 -->|Implements| n239
  n238 -->|Serves| n112
  n240 -->|Serves| n114
  n240 -->|Applied by| n239
  n240 -->|Applied by| n235
  n240 -->|Applied by| n237
  n240 -->|Applied by| n236
  n243 -->|Serves| n112
  n244 -->|Serves| n112
  n246 -->|Serves| n114
  n246 -->|Implements| n245
  n246 -->|Implements| n247
  n246 -->|Depends on| n384
  n246 -->|Depends on| n10
  n250 -->|Serves| n114
  n250 -->|Depends on| n253
  n251 -->|Serves| n114
  n251 -->|Implements| n249
  n251 -->|Implements| n252
  n253 -->|Serves| n114
  n254 -->|Serves| n114
  n254 -->|Applied by| n238
  n254 -->|Applied by| n253
  n254 -->|Applied by| n250
  n254 -->|Applied by| n208
  n254 -->|Applied by| n207
  n254 -->|Applied by| n230
  n254 -->|Applied by| n249
  n254 -->|Applied by| n252
  n254 -->|Applied by| n251
  n256 -->|Serves| n114
  n256 -->|Applied by| n209
  n256 -->|Applied by| n255
  n256 -->|Applied by| n258
  n256 -->|Applied by| n257
  n257 -->|Serves| n114
  n257 -->|Implements| n255
  n257 -->|Implements| n258
  n260 -->|Implements| n262
  n260 -->|Depends on| n244
  n261 -->|Serves| n114
  n261 -->|Implements| n431
  n261 -->|Depends on| n262
  n261 -->|Depends on| n266
  n261 -->|Depends on| n443
  n261 -->|Depends on| n198
  n263 -->|Serves| n114
  n263 -->|Implements| n262
  n263 -->|Implements| n264
  n265 -->|Implements| n267
  n265 -->|Depends on| n266
  n265 -->|Depends on| n243
  n265 -->|Depends on| n378
  n265 -->|Depends on| n8
  n265 -->|Depends on| n198
  n266 -->|Serves| n114
  n268 -->|Serves| n114
  n268 -->|Applied by| n265
  n268 -->|Applied by| n197
  n268 -->|Applied by| n267
  n268 -->|Applied by| n232
  n268 -->|Applied by| n430
  n269 -->|Serves| n114
  n269 -->|Applied by| n261
  n269 -->|Applied by| n260
  n270 -->|Serves| n114
  n270 -->|Implements| n284
  n270 -->|Depends on| n280
  n272 -->|Serves| n114
  n272 -->|Implements| n274
  n272 -->|Implements| n273
  n275 -->|Implements| n284
  n276 -->|Implements| n285
  n277 -->|Implements| n271
  n278 -->|Serves| n114
  n278 -->|Applied by| n284
  n278 -->|Applied by| n285
  n278 -->|Applied by| n271
  n278 -->|Applied by| n274
  n278 -->|Applied by| n275
  n278 -->|Applied by| n276
  n278 -->|Applied by| n277
  n278 -->|Applied by| n283
  n278 -->|Applied by| n270
  n278 -->|Applied by| n281
  n278 -->|Applied by| n272
  n279 -->|Written in| n409
  n281 -->|Serves| n114
  n281 -->|Implements| n271
  n281 -->|Implements| n282
  n281 -->|Depends on| n379
  n281 -->|Depends on| n481
  n281 -->|Depends on| n10
  n281 -->|Depends on| n279
  n283 -->|Implements| n274
  n286 -->|Written in| n409
  n287 -->|Verifies| n197
  n287 -->|In| n345
  n287 -->|Depends on| n197
  n287 -->|Depends on| n288
  n287 -->|Depends on| n286
  n289 -->|Chooses| n235
  n289 -->|In| n318
  n289 -->|Follows| n88
  n289 -->|Serves| n114
  n290 -->|Verifies| n2
  n290 -->|In| n345
  n290 -->|Depends on| n5
  n290 -->|Depends on| n335
  n290 -->|Depends on| n333
  n291 -->|Chooses| n48
  n291 -->|In| n345
  n291 -->|Follows| n83
  n291 -->|Serves| n114
  n292 -->|Verifies| n100
  n292 -->|Verifies| n109
  n292 -->|Verifies| n90
  n292 -->|Verifies| n99
  n292 -->|In| n345
  n292 -->|Depends on| n102
  n292 -->|Depends on| n106
  n292 -->|Depends on| n105
  n292 -->|Depends on| n103
  n292 -->|Depends on| n104
  n292 -->|Depends on| n89
  n292 -->|Depends on| n108
  n292 -->|Depends on| n335
  n292 -->|Depends on| n8
  n292 -->|Depends on| n333
  n293 -->|Verifies| n15
  n293 -->|In| n345
  n293 -->|Depends on| n15
  n293 -->|Depends on| n335
  n293 -->|Depends on| n8
  n293 -->|Depends on| n333
  n294 -->|Serves| n114
  n294 -->|Applied by| n289
  n294 -->|Applied by| n353
  n295 -->|Verifies| n251
  n295 -->|Verifies| n207
  n295 -->|In| n345
  n295 -->|Depends on| n249
  n295 -->|Depends on| n252
  n295 -->|Depends on| n207
  n295 -->|Depends on| n335
  n295 -->|Depends on| n333
  n295 -->|Depends on| n8
  n296 -->|Chooses| n406
  n296 -->|In| n345
  n296 -->|Follows| n86
  n296 -->|Serves| n114
  n297 -->|Verifies| n226
  n297 -->|In| n345
  n297 -->|Depends on| n225
  n297 -->|Depends on| n227
  n297 -->|Depends on| n299
  n297 -->|Depends on| n298
  n298 -->|Written in| n409
  n300 -->|Chooses| n415
  n300 -->|In| n345
  n300 -->|Follows| n86
  n300 -->|Serves| n114
  n301 -->|Verifies| n415
  n301 -->|Verifies| n336
  n301 -->|In| n345
  n301 -->|Depends on| n414
  n301 -->|Depends on| n335
  n301 -->|Depends on| n333
  n302 -->|Serves| n114
  n302 -->|Applied by| n303
  n302 -->|Applied by| n351
  n302 -->|Applied by| n342
  n302 -->|Applied by| n328
  n302 -->|Applied by| n296
  n302 -->|Applied by| n300
  n302 -->|Applied by| n291
  n302 -->|Applied by| n325
  n303 -->|Chooses| n100
  n303 -->|Chooses| n109
  n303 -->|Chooses| n90
  n303 -->|Chooses| n99
  n303 -->|Chooses| n417
  n303 -->|Chooses| n226
  n303 -->|Chooses| n407
  n303 -->|Chooses| n251
  n303 -->|Chooses| n201
  n303 -->|Chooses| n246
  n303 -->|Chooses| n440
  n303 -->|Chooses| n270
  n303 -->|Chooses| n281
  n303 -->|Chooses| n272
  n303 -->|Chooses| n257
  n303 -->|Chooses| n44
  n303 -->|Chooses| n2
  n303 -->|Chooses| n236
  n303 -->|Chooses| n445
  n303 -->|Chooses| n204
  n303 -->|Chooses| n263
  n303 -->|In| n345
  n303 -->|Follows| n88
  n303 -->|Serves| n114
  n304 -->|Written in| n409
  n305 -->|Verifies| n23
  n305 -->|Verifies| n436
  n305 -->|Verifies| n445
  n305 -->|Verifies| n346
  n305 -->|Verifies| n48
  n305 -->|Verifies| n440
  n305 -->|Verifies| n204
  n305 -->|Verifies| n337
  n305 -->|In| n345
  n305 -->|Depends on| n23
  n305 -->|Depends on| n437
  n305 -->|Depends on| n446
  n305 -->|Depends on| n441
  n305 -->|Depends on| n205
  n305 -->|Depends on| n306
  n305 -->|Depends on| n323
  n305 -->|Depends on| n307
  n305 -->|Depends on| n335
  n305 -->|Depends on| n21
  n305 -->|Depends on| n304
  n305 -->|Depends on| n375
  n308 -->|Verifies| n52
  n308 -->|In| n345
  n308 -->|Depends on| n47
  n308 -->|Depends on| n62
  n308 -->|Depends on| n61
  n308 -->|Depends on| n64
  n308 -->|Depends on| n8
  n308 -->|Depends on| n335
  n308 -->|Depends on| n333
  n309 -->|Verifies| n411
  n309 -->|Verifies| n410
  n309 -->|Verifies| n406
  n309 -->|In| n345
  n309 -->|Depends on| n411
  n309 -->|Depends on| n410
  n309 -->|Depends on| n334
  n309 -->|Depends on| n402
  n309 -->|Depends on| n422
  n309 -->|Depends on| n448
  n309 -->|Depends on| n375
  n309 -->|Depends on| n421
  n309 -->|Depends on| n333
  n309 -->|Depends on| n8
  n310 -->|Verifies| n231
  n310 -->|Verifies| n233
  n310 -->|In| n345
  n310 -->|Depends on| n242
  n310 -->|Depends on| n234
  n310 -->|Depends on| n231
  n310 -->|Depends on| n313
  n310 -->|Depends on| n333
  n310 -->|Depends on| n8
  n311 -->|Chooses| n233
  n311 -->|In| n345
  n311 -->|Follows| n86
  n311 -->|Serves| n114
  n312 -->|Serves| n114
  n312 -->|Applied by| n311
  n314 -->|Verifies| n235
  n314 -->|In| n318
  n314 -->|Depends on| n239
  n314 -->|Depends on| n320
  n314 -->|Depends on| n319
  n315 -->|Verifies| n28
  n315 -->|Verifies| n32
  n315 -->|Verifies| n201
  n315 -->|Verifies| n246
  n315 -->|Verifies| n341
  n315 -->|In| n345
  n315 -->|Depends on| n32
  n315 -->|Depends on| n28
  n315 -->|Depends on| n202
  n315 -->|Depends on| n247
  n315 -->|Depends on| n245
  n315 -->|Depends on| n335
  n315 -->|Depends on| n21
  n315 -->|Depends on| n333
  n315 -->|Depends on| n8
  n315 -->|Depends on| n375
  n316 -->|Verifies| n236
  n316 -->|In| n345
  n316 -->|Depends on| n239
  n316 -->|Depends on| n320
  n316 -->|Depends on| n319
  n317 -->|Verifies| n237
  n317 -->|In| n352
  n317 -->|Depends on| n239
  n317 -->|Depends on| n320
  n317 -->|Depends on| n319
  n319 -->|Written in| n338
  n321 -->|Verifies| n411
  n321 -->|Verifies| n410
  n321 -->|In| n354
  n321 -->|Depends on| n411
  n321 -->|Depends on| n334
  n321 -->|Depends on| n375
  n321 -->|Depends on| n421
  n321 -->|Depends on| n333
  n322 -->|Verifies| n29
  n322 -->|Verifies| n339
  n322 -->|Verifies| n346
  n322 -->|Verifies| n48
  n322 -->|Verifies| n440
  n322 -->|In| n345
  n322 -->|Depends on| n29
  n322 -->|Depends on| n441
  n322 -->|Depends on| n323
  n322 -->|Depends on| n335
  n322 -->|Depends on| n21
  n322 -->|Depends on| n333
  n322 -->|Depends on| n375
  n322 -->|Depends on| n374
  n322 -->|Depends on| n384
  n322 -->|Depends on| n10
  n322 -->|Depends on| n8
  n324 -->|Verifies| n29
  n324 -->|Verifies| n445
  n324 -->|Verifies| n44
  n324 -->|Verifies| n346
  n324 -->|Verifies| n48
  n324 -->|In| n345
  n324 -->|Depends on| n29
  n324 -->|Depends on| n446
  n324 -->|Depends on| n46
  n324 -->|Depends on| n323
  n324 -->|Depends on| n21
  n324 -->|Depends on| n333
  n324 -->|Depends on| n8
  n325 -->|Chooses| n436
  n325 -->|Chooses| n261
  n325 -->|In| n345
  n325 -->|Follows| n86
  n325 -->|Serves| n114
  n326 -->|Verifies| n33
  n326 -->|Verifies| n440
  n326 -->|Verifies| n340
  n326 -->|In| n345
  n326 -->|Depends on| n33
  n326 -->|Depends on| n416
  n326 -->|Depends on| n441
  n326 -->|Depends on| n335
  n326 -->|Depends on| n21
  n326 -->|Depends on| n333
  n326 -->|Depends on| n8
  n326 -->|Depends on| n9
  n326 -->|Depends on| n375
  n327 -->|Verifies| n32
  n327 -->|Verifies| n201
  n327 -->|Verifies| n246
  n327 -->|Verifies| n341
  n327 -->|In| n345
  n327 -->|Depends on| n32
  n327 -->|Depends on| n202
  n327 -->|Depends on| n247
  n327 -->|Depends on| n335
  n327 -->|Depends on| n21
  n327 -->|Depends on| n333
  n327 -->|Depends on| n8
  n327 -->|Depends on| n375
  n328 -->|Chooses| n52
  n328 -->|In| n345
  n328 -->|Follows| n83
  n328 -->|Serves| n114
  n329 -->|Verifies| n251
  n329 -->|Verifies| n250
  n329 -->|In| n345
  n329 -->|Depends on| n249
  n329 -->|Depends on| n252
  n329 -->|Depends on| n250
  n329 -->|Depends on| n335
  n329 -->|Depends on| n333
  n329 -->|Depends on| n8
  n330 -->|Verifies| n270
  n330 -->|Verifies| n281
  n330 -->|Verifies| n272
  n330 -->|Verifies| n276
  n330 -->|In| n345
  n330 -->|Depends on| n284
  n330 -->|Depends on| n280
  n330 -->|Depends on| n271
  n330 -->|Depends on| n282
  n330 -->|Depends on| n285
  n330 -->|Depends on| n274
  n330 -->|Depends on| n273
  n330 -->|Depends on| n379
  n330 -->|Depends on| n10
  n330 -->|Depends on| n335
  n330 -->|Depends on| n333
  n331 -->|Verifies| n18
  n331 -->|Verifies| n257
  n331 -->|Verifies| n44
  n331 -->|Verifies| n332
  n331 -->|In| n345
  n331 -->|Depends on| n18
  n331 -->|Depends on| n258
  n331 -->|Depends on| n46
  n331 -->|Depends on| n335
  n331 -->|Depends on| n21
  n331 -->|Depends on| n333
  n331 -->|Depends on| n8
  n331 -->|Depends on| n10
  n331 -->|Depends on| n375
  n331 -->|Depends on| n384
  n332 -->|Serves| n114
  n332 -->|Implements| n19
  n332 -->|Depends on| n335
  n333 -->|Written in| n338
  n336 -->|Serves| n114
  n336 -->|Implements| n413
  n336 -->|Depends on| n335
  n337 -->|Serves| n114
  n337 -->|Implements| n25
  n337 -->|Depends on| n307
  n339 -->|Serves| n114
  n339 -->|Implements| n31
  n339 -->|Depends on| n323
  n340 -->|Serves| n114
  n340 -->|Implements| n34
  n340 -->|Depends on| n335
  n341 -->|Serves| n114
  n341 -->|Implements| n35
  n341 -->|Depends on| n335
  n342 -->|Chooses| n341
  n342 -->|Chooses| n340
  n342 -->|Chooses| n332
  n342 -->|Chooses| n343
  n342 -->|Chooses| n336
  n342 -->|Chooses| n339
  n342 -->|Chooses| n337
  n342 -->|Chooses| n346
  n342 -->|In| n345
  n342 -->|Follows| n88
  n342 -->|Serves| n114
  n343 -->|Serves| n114
  n343 -->|Implements| n36
  n343 -->|Depends on| n335
  n344 -->|Verifies| n27
  n344 -->|Verifies| n440
  n344 -->|Verifies| n417
  n344 -->|Verifies| n343
  n344 -->|In| n345
  n344 -->|Depends on| n27
  n344 -->|Depends on| n416
  n344 -->|Depends on| n418
  n344 -->|Depends on| n441
  n344 -->|Depends on| n335
  n344 -->|Depends on| n21
  n344 -->|Depends on| n333
  n344 -->|Depends on| n375
  n346 -->|Serves| n114
  n346 -->|Implements| n51
  n346 -->|Depends on| n323
  n347 -->|Written in| n409
  n349 -->|Verifies| n261
  n349 -->|Verifies| n263
  n349 -->|Verifies| n445
  n349 -->|In| n345
  n349 -->|Depends on| n431
  n349 -->|Depends on| n446
  n349 -->|Depends on| n264
  n349 -->|Depends on| n348
  n349 -->|Depends on| n347
  n350 -->|Verifies| n417
  n350 -->|Verifies| n407
  n350 -->|In| n345
  n350 -->|Depends on| n416
  n350 -->|Depends on| n418
  n350 -->|Depends on| n419
  n350 -->|Depends on| n408
  n350 -->|Depends on| n335
  n350 -->|Depends on| n333
  n350 -->|Depends on| n10
  n350 -->|Depends on| n8
  n351 -->|Chooses| n276
  n351 -->|In| n345
  n351 -->|Follows| n83
  n351 -->|Serves| n114
  n353 -->|Chooses| n237
  n353 -->|In| n352
  n353 -->|Follows| n88
  n353 -->|Serves| n114
  n355 -->|Serves| n117
  n356 -->|Serves| n117
  n357 -->|Serves| n117
  n358 -->|Serves| n117
  n359 -->|Serves| n117
  n359 -->|Applied by| n364
  n360 -->|Ships| n372
  n360 -->|Follows the policy| n373
  n362 -->|Runs elsewhere| n363
  n362 -->|Its writer's settings| n361
  n363 -->|Ships| n372
  n363 -->|Programs assembled for| n394
  n364 -->|Chooses| n236
  n364 -->|In| n394
  n364 -->|Follows| n88
  n365 -->|Serves| n117
  n367 -->|Runs elsewhere| n360
  n367 -->|Its writer's settings| n366
  n368 -->|Serves| n117
  n369 -->|Serves| n117
  n370 -->|Ships| n367
  n370 -->|Ships| n362
  n371 -->|Serves| n117
  n373 -->|Its obligations| n358
  n373 -->|Its obligations| n368
  n373 -->|Its obligations| n357
  n373 -->|Its obligations| n369
  n373 -->|Its obligations| n365
  n373 -->|Its obligations| n355
  n373 -->|Its obligations| n356
  n373 -->|Its obligations| n371
  n374 -->|Serves| n112
  n375 -->|Serves| n112
  n376 -->|Serves| n112
  n377 -->|Serves| n112
  n378 -->|Serves| n112
  n379 -->|Serves| n112
  n380 -->|Serves| n112
  n381 -->|Serves| n112
  n382 -->|Serves| n112
  n383 -->|Serves| n112
  n384 -->|Serves| n112
  n386 -->|Serves| n114
  n387 -->|Chooses| n406
  n387 -->|Chooses| n412
  n387 -->|Chooses| n50
  n387 -->|Chooses| n423
  n387 -->|Chooses| n275
  n387 -->|Chooses| n276
  n387 -->|Chooses| n277
  n387 -->|Chooses| n283
  n387 -->|Chooses| n52
  n387 -->|In| n394
  n388 -->|Serves| n114
  n389 -->|Serves| n114
  n390 -->|In| n394
  n391 -->|Serves| n114
  n391 -->|Applied by| n390
  n392 -->|Serves| n114
  n392 -->|Applied by| n393
  n393 -->|In| n345
  n393 -->|Follows| n88
  n393 -->|Serves| n114
  n395 -->|Serves| n114
  n396 -->|Chooses| n93
  n396 -->|In| n385
  n397 -->|In| n394
  n398 -->|Serves| n114
  n399 -->|Serves| n114
  n399 -->|Applied by| n387
  n399 -->|Applied by| n396
  n399 -->|Applied by| n397
  n400 -->|Serves| n112
  n401 -->|Serves| n112
  n403 -->|Serves| n112
  n404 -->|Serves| n112
  n406 -->|Serves| n114
  n406 -->|Implements| n405
  n406 -->|Depends on| n483
  n406 -->|Depends on| n402
  n406 -->|Depends on| n8
  n407 -->|Implements| n419
  n407 -->|Implements| n408
  n407 -->|Depends on| n8
  n410 -->|Serves| n114
  n410 -->|Depends on| n422
  n410 -->|Depends on| n448
  n410 -->|Depends on| n9
  n410 -->|Depends on| n8
  n411 -->|Serves| n114
  n411 -->|Depends on| n410
  n411 -->|Depends on| n405
  n411 -->|Depends on| n422
  n411 -->|Depends on| n448
  n411 -->|Depends on| n375
  n411 -->|Depends on| n11
  n411 -->|Depends on| n9
  n411 -->|Depends on| n421
  n412 -->|Implements| n438
  n412 -->|Depends on| n375
  n412 -->|Depends on| n411
  n415 -->|Serves| n114
  n415 -->|Implements| n414
  n415 -->|Depends on| n413
  n417 -->|Implements| n416
  n417 -->|Implements| n418
  n417 -->|Depends on| n15
  n417 -->|Depends on| n10
  n421 -->|Written in| n409
  n422 -->|Serves| n112
  n423 -->|Implements| n416
  n423 -->|Depends on| n16
  n423 -->|Depends on| n378
  n425 -->|Implements| n438
  n425 -->|Depends on| n376
  n425 -->|Depends on| n375
  n425 -->|Depends on| n11
  n425 -->|Depends on| n411
  n426 -->|Implements| n439
  n426 -->|Depends on| n377
  n426 -->|Depends on| n379
  n426 -->|Depends on| n375
  n426 -->|Depends on| n384
  n428 -->|Serves| n114
  n432 -->|Serves| n112
  n433 -->|Implements| n419
  n433 -->|Uses| n435
  n433 -->|Depends on| n420
  n433 -->|Depends on| n432
  n433 -->|Depends on| n8
  n433 -->|Depends on| n75
  n434 -->|Implements| n424
  n434 -->|Uses| n435
  n434 -->|Depends on| n451
  n436 -->|Serves| n114
  n436 -->|Implements| n431
  n436 -->|Implements| n437
  n440 -->|Serves| n114
  n440 -->|Implements| n439
  n440 -->|Implements| n441
  n440 -->|Depends on| n375
  n440 -->|Depends on| n416
  n444 -->|Implements| n443
  n444 -->|Depends on| n452
  n444 -->|Depends on| n449
  n444 -->|Depends on| n379
  n444 -->|Depends on| n378
  n444 -->|Depends on| n10
  n444 -->|Depends on| n8
  n444 -->|Depends on| n447
  n445 -->|Serves| n114
  n445 -->|Implements| n443
  n445 -->|Implements| n446
  n447 -->|Written in| n409
  n449 -->|Serves| n112
  n450 -->|Serves| n114
  n450 -->|Applied by| n438
  n450 -->|Applied by| n425
  n450 -->|Applied by| n412
  n450 -->|Applied by| n424
  n450 -->|Applied by| n434
  n450 -->|Applied by| n442
  n450 -->|Applied by| n416
  n450 -->|Applied by| n418
  n450 -->|Applied by| n423
  n450 -->|Applied by| n417
  n450 -->|Applied by| n419
  n450 -->|Applied by| n433
  n450 -->|Applied by| n408
  n450 -->|Applied by| n407
  n450 -->|Applied by| n429
  n451 -->|Written in| n409
  n453 -->|Defined by| n478
  n453 -->|Read in| n64
  n453 -->|Depends on| n478
  n454 -->|Defined by| n478
  n454 -->|Read in| n64
  n454 -->|Depends on| n478
  n455 -->|Defined by| n478
  n455 -->|Read in| n64
  n455 -->|Depends on| n478
  n456 -->|Defined by| n478
  n456 -->|Read in| n64
  n456 -->|Depends on| n478
  n457 -->|Defined by| n478
  n457 -->|Read in| n64
  n457 -->|Depends on| n478
  n458 -->|Defined by| n478
  n458 -->|Read in| n64
  n458 -->|Depends on| n478
  n459 -->|Defined by| n478
  n459 -->|Read in| n64
  n459 -->|Depends on| n478
  n460 -->|Defined by| n478
  n460 -->|Read in| n64
  n460 -->|Depends on| n478
  n460 -->|Depends on| n477
  n461 -->|Defined by| n478
  n461 -->|Read in| n64
  n461 -->|Depends on| n478
  n462 -->|Defined by| n478
  n462 -->|Read in| n64
  n462 -->|Depends on| n478
  n463 -->|Defined by| n478
  n463 -->|Read in| n64
  n463 -->|Depends on| n478
  n464 -->|Defined by| n478
  n464 -->|Read in| n64
  n464 -->|Depends on| n478
  n465 -->|Defined by| n478
  n465 -->|Read in| n64
  n465 -->|Depends on| n478
  n466 -->|Defined by| n478
  n466 -->|Read in| n64
  n466 -->|Depends on| n478
  n467 -->|Defined by| n478
  n467 -->|Read in| n64
  n467 -->|Depends on| n478
  n468 -->|Defined by| n478
  n468 -->|Read in| n64
  n468 -->|Depends on| n478
  n468 -->|Depends on| n477
  n469 -->|Defined by| n478
  n469 -->|Read in| n64
  n469 -->|Depends on| n478
  n470 -->|Defined by| n478
  n470 -->|Read in| n64
  n470 -->|Depends on| n478
  n470 -->|Depends on| n8
  n471 -->|Defined by| n478
  n471 -->|Read in| n64
  n471 -->|Depends on| n478
  n472 -->|Defined by| n478
  n472 -->|Read in| n64
  n472 -->|Depends on| n478
  n473 -->|Defined by| n478
  n473 -->|Read in| n64
  n473 -->|Depends on| n478
  n474 -->|Defined by| n478
  n474 -->|Read in| n64
  n474 -->|Depends on| n478
  n475 -->|Defined by| n478
  n475 -->|Read in| n64
  n475 -->|Depends on| n478
  n475 -->|Depends on| n477
  n476 -->|Defined by| n478
  n476 -->|Read in| n64
  n476 -->|Depends on| n478
  n477 -->|Defined by| n478
  n477 -->|Read in| n64
  n477 -->|Depends on| n478
  n479 -->|Defined by| n478
  n479 -->|Read in| n64
  n479 -->|Depends on| n478
  n480 -->|Serves| n112
  n481 -->|Serves| n112
  n482 -->|Serves| n112
  n483 -->|Serves| n112
  n484 -->|Serves| n112
  n485 -->|Serves| n112
  n486 -->|Serves| n112
  n487 -->|Serves| n112
  n488 -->|Serves| n112
  n489 -->|Serves| n112
  n53 -.->|Refines| n10
  n478 -.->|Refines| n403
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1,n217,n218,n220,n221,n222,n223 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
