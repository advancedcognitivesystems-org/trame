# Layers

*The graph in force on 30 December 2026, ordered by distance to the goals.*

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
    n194["Version 0.69.0<br/><small>Release</small>"]:::neutral
    n195["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n196["Version 0.70.0<br/><small>Release</small>"]:::neutral
    n197["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n198["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n199["A person's access judged<br/><small>Function</small>"]:::held
    n200["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n201["The automatic merge<br/><small>Port</small>"]:::neutral
    n202["The branches<br/><small>Port</small>"]:::neutral
    n203["Branches kept in memory<br/><small>Function</small>"]:::held
    n204["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n205["The commits<br/><small>Port</small>"]:::neutral
    n206["Commits kept in memory<br/><small>Function</small>"]:::held
    n207["The commits a scenario keeps.<br/><small>Port</small>"]:::neutral
    n208["What a person declares, committed<br/><small>Architecture decision</small>"]:::held
    n209["An environment compared with its settings<br/><small>Function</small>"]:::held
    n210["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n211["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n212["Git's branches<br/><small>Implementation</small>"]:::neutral
    n213["Commits by git's command line<br/><small>Implementation</small>"]:::neutral
    n214["Git's command line<br/><small>Standard</small>"]:::neutral
    n215["Git's commits<br/><small>Standard</small>"]:::neutral
    n216["Git's configuration of the workspace<br/><small>Implementation</small>"]:::neutral
    n217["Git's configuration, read<br/><small>Standard</small>"]:::neutral
    n218["Git's configuration written in the repository<br/><small>Implementation</small>"]:::neutral
    n219["GitHubAutoMerge, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n220["GitHubCommitsOfAPath, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n221["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n222["GitHubPullRequestsApi, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n223["GitHubRepositoryApi, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n224["GitHubRunsAgain, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n225["GitHubRunsCli, moved to libs/github<br/><small>Repeal</small>"]:::neutral
    n226["Git's settings, read where the person works<br/><small>Architecture decision</small>"]:::held
    n227["Git's settings where the person works<br/><small>Port</small>"]:::neutral
    n228["Git's settings in memory<br/><small>Function</small>"]:::held
    n229["Git's settings a scenario sets<br/><small>Port</small>"]:::neutral
    n230["Git's settings, given where the person works<br/><small>Port</small>"]:::neutral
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
    n243["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n244["The members of a platform<br/><small>Port</small>"]:::neutral
    n245["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n246["The modes of a person's own files<br/><small>Standard</small>"]:::neutral
    n247["Pull requests<br/><small>Port</small>"]:::neutral
    n248["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n249["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n250["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n251["A token its place renews<br/><small>Architecture decision</small>"]:::held
    n252["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n253["A repository compared with its settings<br/><small>Function</small>"]:::held
    n254["A repository kept in memory<br/><small>Function</small>"]:::held
    n255["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n256["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n257["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n258["The runs of a repository<br/><small>Port</small>"]:::neutral
    n259["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n260["Runs kept in memory<br/><small>Function</small>"]:::held
    n261["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n262["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n263["The files tokens live in, on the machine<br/><small>Implementation</small>"]:::neutral
    n264["A token's file, prepared<br/><small>Function</small>"]:::held
    n265["The files tokens live in<br/><small>Port</small>"]:::neutral
    n266["The files tokens live in, in memory<br/><small>Function</small>"]:::held
    n267["The token files a scenario keeps.<br/><small>Port</small>"]:::neutral
    n268["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n269["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n270["Where a token lives<br/><small>Port</small>"]:::neutral
    n271["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
    n272["A token typed where it lives<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n273["A clock stopped<br/><small>Function</small>"]:::held
    n274["Serving HTTP<br/><small>Port</small>"]:::neutral
    n275["Lines kept<br/><small>Function</small>"]:::held
    n276["The lines printed<br/><small>Port</small>"]:::neutral
    n277["Printing as it goes<br/><small>Port</small>"]:::neutral
    n278["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n279["The machine's timers<br/><small>Implementation</small>"]:::held
    n280["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n281["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n282["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n283["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n284["A server in memory<br/><small>Function</small>"]:::held
    n285["The server asked<br/><small>Port</small>"]:::neutral
    n286["The standard output<br/><small>Implementation</small>"]:::neutral
    n287["The clock<br/><small>Port</small>"]:::neutral
    n288["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n289["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n290["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n291["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n292["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n293["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n294["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n295["The device, in memory<br/><small>Scenario</small>"]:::held
    n296["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n297["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n298["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n299["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n300["Git's settings kept in memory<br/><small>Scenario</small>"]:::held
    n301["What the scenario of git's settings checks<br/><small>Message catalog</small>"]:::neutral
    n302["A variable of git's configuration, as a scenario sets it<br/><small>Decision</small>"]:::neutral
    n303["The scenarios' history<br/><small>Technical choice</small>"]:::held
    n304["A project's history, where it decides<br/><small>Scenario</small>"]:::held
    n305["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n306["In memory<br/><small>Technical choice</small>"]:::held
    n307["What the scenario of join checks<br/><small>Message catalog</small>"]:::neutral
    n308["Joined act by act<br/><small>Scenario</small>"]:::held
    n309["Who joins, and what they lack<br/><small>Decision</small>"]:::neutral
    n310["How the scenarios join a person<br/><small>Decision</small>"]:::neutral
    n311["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n312["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n313["Members given as decided<br/><small>Scenario</small>"]:::held
    n314["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n315["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n316["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n317["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n318["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n319["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n320["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n321["Merged by a person<br/><small>Environment</small>"]:::neutral
    n322["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n323["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n324["Documents without a format<br/><small>Scenario</small>"]:::held
    n325["Onboarded by role<br/><small>Scenario</small>"]:::held
    n326["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n327["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n328["What join prepares, in the scenarios<br/><small>Technical choice</small>"]:::held
    n329["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n330["A pull request opened<br/><small>Scenario</small>"]:::held
    n331["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n332["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n333["Running, in memory<br/><small>Scenario</small>"]:::held
    n334["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n335["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n336["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n337["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n338["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n339["Where the scenarios' project decides its history is<br/><small>Function</small>"]:::held
    n340["The joining of the scenarios<br/><small>Function</small>"]:::held
    n341["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n342["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n343["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n344["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n345["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n346["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n347["A site made from its projects<br/><small>Scenario</small>"]:::held
    n348["Test<br/><small>Environment</small>"]:::neutral
    n349["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n350["What the scenario of a token's file checks<br/><small>Message catalog</small>"]:::neutral
    n351["A person's tokens, on a new machine<br/><small>Decision</small>"]:::neutral
    n352["A token typed where it lives<br/><small>Scenario</small>"]:::held
    n353["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n354["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n355["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n356["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n357["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n358["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n359["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n360["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n361["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n362["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n363["The next version<br/><small>Shipment</small>"]:::held
    n364["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n365["The npm workflow<br/><small>Artefact</small>"]:::held
    n366["On npm<br/><small>Shipment</small>"]:::held
    n367["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n368["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n369["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n370["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n371["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n372["Its rules held<br/><small>Obligation</small>"]:::neutral
    n373["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n374["What it states, published<br/><small>Obligation</small>"]:::neutral
    n375["The standard library<br/><small>Artefact</small>"]:::held
    n376["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n377["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n378["Exit status<br/><small>Standard</small>"]:::neutral
    n379["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n380["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n381["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n382["Node.js events<br/><small>Standard</small>"]:::neutral
    n383["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n384["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n385["npm's command line<br/><small>Standard</small>"]:::neutral
    n386["npm's manifest<br/><small>Standard</small>"]:::neutral
    n387["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n388["Browser<br/><small>Environment</small>"]:::neutral
    n389["commands<br/><small>Package</small>"]:::neutral
    n390["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n391["documents<br/><small>Package</small>"]:::neutral
    n392["github<br/><small>Package</small>"]:::neutral
    n393["What libs/github offers, taken: GitHubFromAMachine<br/><small>Technical choice</small>"]:::neutral
    n394["GitHub taken from its library<br/><small>Architecture decision</small>"]:::neutral
    n395["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n396["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n397["Local<br/><small>Environment</small>"]:::neutral
    n398["npm<br/><small>Package</small>"]:::neutral
    n399["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n400["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n401["signatures<br/><small>Package</small>"]:::neutral
    n402["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n403["Positions in a file<br/><small>Standard</small>"]:::neutral
    n404["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n405["JSON formatting<br/><small>Decision</small>"]:::neutral
    n406["Text file<br/><small>Standard</small>"]:::neutral
    n407["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n408["Formats of an answer<br/><small>Port</small>"]:::neutral
    n409["Documents in JSON<br/><small>Function</small>"]:::held
    n410["A browser kept in memory<br/><small>Function</small>"]:::held
    n411["Browser script<br/><small>Port</small>"]:::neutral
    n412["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n413["A command's line, read<br/><small>Function</small>"]:::held
    n414["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n415["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n416["A place of earlier versions, decided<br/><small>Port</small>"]:::neutral
    n417["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n418["Earlier versions where the project decides<br/><small>Function</small>"]:::held
    n419["Project files<br/><small>Port</small>"]:::neutral
    n420["Files kept in memory<br/><small>Function</small>"]:::held
    n421["Files written<br/><small>Port</small>"]:::neutral
    n422["Headless browser<br/><small>Port</small>"]:::neutral
    n423["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n424["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n425["Long options<br/><small>Standard</small>"]:::neutral
    n426["The machine's files<br/><small>Implementation</small>"]:::neutral
    n427["What the machine must also have<br/><small>Port</small>"]:::neutral
    n428["Node's command line<br/><small>Implementation</small>"]:::neutral
    n429["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n430["The sources of each origin<br/><small>Port</small>"]:::neutral
    n431["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n432["Where a package comes from<br/><small>Port</small>"]:::neutral
    n433["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n434["What prepares a person's workspace<br/><small>Port</small>"]:::neutral
    n435["Playwright's API<br/><small>Standard</small>"]:::neutral
    n436["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n437["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n438["Playwright<br/><small>Package</small>"]:::held
    n439["Preparations kept in memory<br/><small>Function</small>"]:::held
    n440["The preparations a scenario keeps.<br/><small>Port</small>"]:::neutral
    n441["Commands of a program<br/><small>Port</small>"]:::neutral
    n442["Programs run<br/><small>Port</small>"]:::neutral
    n443["Programs run in memory<br/><small>Function</small>"]:::held
    n444["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n445["What repairs a project<br/><small>Port</small>"]:::neutral
    n446["Questions asked<br/><small>Port</small>"]:::neutral
    n447["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n448["Questions asked in memory<br/><small>Function</small>"]:::held
    n449["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n450["What a question says<br/><small>Message catalog</small>"]:::neutral
    n451["The options of every command<br/><small>Decision</small>"]:::neutral
    n452["What a terminal sends as keys are typed<br/><small>Standard</small>"]:::neutral
    n453["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n454["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n455["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n456["List on several lines<br/><small>Syntax element</small>"]:::held
    n457["Type assertion<br/><small>Syntax element</small>"]:::held
    n458["Assignment<br/><small>Syntax element</small>"]:::held
    n459["Async function of a block<br/><small>Syntax element</small>"]:::held
    n460["Waiting<br/><small>Syntax element</small>"]:::held
    n461["Call<br/><small>Syntax element</small>"]:::held
    n462["Constant<br/><small>Syntax element</small>"]:::held
    n463["Default import<br/><small>Syntax element</small>"]:::held
    n464["Documentation comment<br/><small>Syntax element</small>"]:::held
    n465["Export<br/><small>Syntax element</small>"]:::held
    n466["Condition<br/><small>Syntax element</small>"]:::held
    n467["List on one line<br/><small>Syntax element</small>"]:::held
    n468["Comment<br/><small>Syntax element</small>"]:::held
    n469["Property access<br/><small>Syntax element</small>"]:::held
    n470["Title of a module<br/><small>Syntax element</small>"]:::held
    n471["Import of names<br/><small>Syntax element</small>"]:::held
    n472["Object on several lines<br/><small>Syntax element</small>"]:::held
    n473["Object<br/><small>Syntax element</small>"]:::held
    n474["Object type<br/><small>Syntax element</small>"]:::held
    n475["Optional property access<br/><small>Syntax element</small>"]:::held
    n476["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n477["Group<br/><small>Syntax element</small>"]:::held
    n478["Property<br/><small>Syntax element</small>"]:::held
    n479["Strict inequality<br/><small>Syntax element</small>"]:::held
    n480["Text<br/><small>Syntax element</small>"]:::held
    n481["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n482["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n483["CSSOM View<br/><small>Standard</small>"]:::neutral
    n484["HTTP<br/><small>Standard</small>"]:::neutral
    n485["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n486["Media types<br/><small>Standard</small>"]:::neutral
    n487["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n488["Server-sent events<br/><small>Standard</small>"]:::neutral
    n489["UI events<br/><small>Standard</small>"]:::neutral
    n490["URI<br/><small>Standard</small>"]:::neutral
    n491["Web Audio API<br/><small>Standard</small>"]:::neutral
    n492["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n446
  n17 -->|Applied by| n49
  n18 -->|Serves| n111
  n18 -->|Part of| n26
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n258
  n18 -->|Depends on| n49
  n18 -->|Depends on| n21
  n18 -->|Depends on| n378
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n387
  n20 -->|Serves| n111
  n20 -->|Applied by| n26
  n20 -->|Applied by| n32
  n20 -->|Applied by| n28
  n20 -->|Applied by| n33
  n20 -->|Applied by| n85
  n21 -->|Written in| n412
  n22 -->|Serves| n111
  n23 -->|Serves| n111
  n23 -->|Part of| n26
  n23 -->|For| n6
  n23 -->|Depends on| n31
  n23 -->|Depends on| n25
  n23 -->|Depends on| n34
  n23 -->|Depends on| n54
  n23 -->|Depends on| n434
  n23 -->|Depends on| n442
  n23 -->|Depends on| n446
  n23 -->|Depends on| n205
  n23 -->|Depends on| n53
  n23 -->|Depends on| n22
  n23 -->|Depends on| n21
  n23 -->|Depends on| n378
  n23 -->|Depends on| n387
  n23 -->|Depends on| n10
  n23 -->|Depends on| n8
  n23 -->|Depends on| n11
  n24 -->|Serves| n111
  n24 -->|Applied by| n23
  n24 -->|Applied by| n434
  n26 -->|Depends on| n441
  n27 -->|Serves| n111
  n27 -->|Part of| n26
  n27 -->|For| n6
  n27 -->|Depends on| n36
  n27 -->|Depends on| n419
  n27 -->|Depends on| n442
  n27 -->|Depends on| n221
  n27 -->|Depends on| n21
  n27 -->|Depends on| n378
  n27 -->|Depends on| n387
  n27 -->|Depends on| n10
  n27 -->|Depends on| n11
  n27 -->|Depends on| n8
  n28 -->|Serves| n111
  n28 -->|Part of| n26
  n28 -->|For| n6
  n28 -->|Depends on| n35
  n28 -->|Depends on| n202
  n28 -->|Depends on| n247
  n28 -->|Depends on| n21
  n28 -->|Depends on| n378
  n28 -->|Depends on| n8
  n28 -->|Depends on| n387
  n28 -->|Depends on| n10
  n28 -->|Depends on| n11
  n29 -->|Serves| n111
  n29 -->|Part of| n26
  n29 -->|For| n6
  n29 -->|Depends on| n31
  n29 -->|Depends on| n34
  n29 -->|Depends on| n54
  n29 -->|Depends on| n442
  n29 -->|Depends on| n49
  n29 -->|Depends on| n446
  n29 -->|Depends on| n21
  n29 -->|Depends on| n378
  n29 -->|Depends on| n377
  n29 -->|Depends on| n387
  n29 -->|Depends on| n10
  n29 -->|Depends on| n11
  n30 -->|Serves| n111
  n30 -->|Applied by| n29
  n30 -->|Applied by| n31
  n32 -->|Serves| n111
  n32 -->|Part of| n26
  n32 -->|For| n6
  n32 -->|Depends on| n35
  n32 -->|Depends on| n202
  n32 -->|Depends on| n247
  n32 -->|Depends on| n241
  n32 -->|Depends on| n21
  n32 -->|Depends on| n378
  n32 -->|Depends on| n8
  n32 -->|Depends on| n387
  n32 -->|Depends on| n10
  n33 -->|Serves| n111
  n33 -->|Part of| n26
  n33 -->|For| n6
  n33 -->|Depends on| n34
  n33 -->|Depends on| n419
  n33 -->|Depends on| n442
  n33 -->|Depends on| n21
  n33 -->|Depends on| n378
  n33 -->|Depends on| n9
  n33 -->|Depends on| n387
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
  n43 -->|Written in| n412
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
  n93 -->|Depends on| n489
  n94 -->|Implements| n102
  n95 -->|Implements| n106
  n95 -->|Depends on| n71
  n95 -->|Depends on| n492
  n96 -->|Implements| n103
  n96 -->|Depends on| n487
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
  n194 -->|Serves| n110
  n194 -->|Serves| n111
  n194 -->|Serves| n112
  n194 -->|Serves| n113
  n194 -->|Serves| n114
  n194 -->|Serves| n115
  n194 -->|Serves| n116
  n194 -->|Serves| n117
  n195 -->|Serves| n112
  n195 -->|Serves| n113
  n195 -->|Serves| n114
  n195 -->|Serves| n115
  n196 -->|Serves| n110
  n196 -->|Serves| n111
  n196 -->|Serves| n112
  n196 -->|Serves| n113
  n196 -->|Serves| n114
  n196 -->|Serves| n115
  n196 -->|Serves| n116
  n196 -->|Serves| n117
  n197 -->|Serves| n112
  n197 -->|Serves| n113
  n197 -->|Serves| n114
  n197 -->|Serves| n115
  n197 -->|Serves| n116
  n198 -->|Serves| n112
  n198 -->|Serves| n113
  n198 -->|Serves| n114
  n198 -->|Serves| n115
  n198 -->|Serves| n116
  n199 -->|Serves| n114
  n199 -->|Depends on| n262
  n199 -->|Depends on| n8
  n199 -->|Depends on| n200
  n200 -->|Written in| n412
  n203 -->|Serves| n114
  n203 -->|Implements| n202
  n203 -->|Implements| n204
  n206 -->|Serves| n114
  n206 -->|Implements| n205
  n206 -->|Implements| n207
  n208 -->|Serves| n114
  n208 -->|Applied by| n213
  n208 -->|Applied by| n206
  n208 -->|Applied by| n205
  n209 -->|Serves| n114
  n209 -->|Depends on| n210
  n210 -->|Serves| n114
  n212 -->|Implements| n202
  n212 -->|Depends on| n214
  n212 -->|Depends on| n380
  n212 -->|Depends on| n382
  n212 -->|Depends on| n378
  n212 -->|Depends on| n10
  n212 -->|Depends on| n406
  n213 -->|Implements| n205
  n213 -->|Depends on| n214
  n213 -->|Depends on| n215
  n213 -->|Depends on| n380
  n213 -->|Depends on| n378
  n214 -->|Serves| n112
  n215 -->|Serves| n112
  n216 -->|Implements| n227
  n216 -->|Depends on| n214
  n216 -->|Depends on| n217
  n216 -->|Depends on| n380
  n216 -->|Depends on| n381
  n217 -->|Serves| n112
  n218 -->|Implements| n230
  n218 -->|Depends on| n214
  n218 -->|Depends on| n217
  n218 -->|Depends on| n380
  n218 -->|Depends on| n378
  n221 -->|Serves| n112
  n226 -->|Serves| n114
  n226 -->|Applied by| n216
  n226 -->|Applied by| n228
  n226 -->|Applied by| n227
  n226 -->|Applied by| n218
  n226 -->|Applied by| n230
  n228 -->|Serves| n114
  n228 -->|Implements| n227
  n228 -->|Implements| n229
  n228 -->|Implements| n230
  n231 -->|Serves| n114
  n231 -->|Applied by| n417
  n231 -->|Applied by| n418
  n231 -->|Applied by| n416
  n232 -->|Serves| n114
  n233 -->|Serves| n114
  n235 -->|Serves| n114
  n235 -->|Implements| n244
  n235 -->|Implements| n236
  n235 -->|Depends on| n243
  n237 -->|Serves| n114
  n237 -->|Implements| n241
  n238 -->|Serves| n114
  n238 -->|Implements| n241
  n238 -->|Depends on| n8
  n239 -->|Serves| n114
  n239 -->|Implements| n241
  n240 -->|Serves| n112
  n242 -->|Serves| n114
  n242 -->|Applied by| n241
  n242 -->|Applied by| n237
  n242 -->|Applied by| n239
  n242 -->|Applied by| n238
  n245 -->|Serves| n112
  n246 -->|Serves| n112
  n248 -->|Serves| n114
  n248 -->|Implements| n247
  n248 -->|Implements| n249
  n248 -->|Depends on| n387
  n248 -->|Depends on| n10
  n251 -->|Serves| n114
  n251 -->|Applied by| n199
  n251 -->|Applied by| n268
  n253 -->|Serves| n114
  n253 -->|Depends on| n256
  n254 -->|Serves| n114
  n254 -->|Implements| n252
  n254 -->|Implements| n255
  n256 -->|Serves| n114
  n257 -->|Serves| n114
  n257 -->|Applied by| n240
  n257 -->|Applied by| n256
  n257 -->|Applied by| n253
  n257 -->|Applied by| n210
  n257 -->|Applied by| n209
  n257 -->|Applied by| n232
  n257 -->|Applied by| n252
  n257 -->|Applied by| n255
  n257 -->|Applied by| n254
  n259 -->|Serves| n114
  n259 -->|Applied by| n211
  n259 -->|Applied by| n258
  n259 -->|Applied by| n261
  n259 -->|Applied by| n260
  n260 -->|Serves| n114
  n260 -->|Implements| n258
  n260 -->|Implements| n261
  n263 -->|Implements| n265
  n263 -->|Depends on| n246
  n264 -->|Serves| n114
  n264 -->|Implements| n434
  n264 -->|Depends on| n265
  n264 -->|Depends on| n269
  n264 -->|Depends on| n446
  n264 -->|Depends on| n200
  n266 -->|Serves| n114
  n266 -->|Implements| n265
  n266 -->|Implements| n267
  n268 -->|Implements| n270
  n268 -->|Depends on| n269
  n268 -->|Depends on| n245
  n268 -->|Depends on| n381
  n268 -->|Depends on| n8
  n268 -->|Depends on| n200
  n269 -->|Serves| n114
  n271 -->|Serves| n114
  n271 -->|Applied by| n268
  n271 -->|Applied by| n199
  n271 -->|Applied by| n270
  n271 -->|Applied by| n234
  n271 -->|Applied by| n433
  n272 -->|Serves| n114
  n272 -->|Applied by| n264
  n272 -->|Applied by| n263
  n273 -->|Serves| n114
  n273 -->|Implements| n287
  n273 -->|Depends on| n283
  n275 -->|Serves| n114
  n275 -->|Implements| n277
  n275 -->|Implements| n276
  n278 -->|Implements| n287
  n279 -->|Implements| n288
  n280 -->|Implements| n274
  n281 -->|Serves| n114
  n281 -->|Applied by| n287
  n281 -->|Applied by| n288
  n281 -->|Applied by| n274
  n281 -->|Applied by| n277
  n281 -->|Applied by| n278
  n281 -->|Applied by| n279
  n281 -->|Applied by| n280
  n281 -->|Applied by| n286
  n281 -->|Applied by| n273
  n281 -->|Applied by| n284
  n281 -->|Applied by| n275
  n282 -->|Written in| n412
  n284 -->|Serves| n114
  n284 -->|Implements| n274
  n284 -->|Implements| n285
  n284 -->|Depends on| n382
  n284 -->|Depends on| n484
  n284 -->|Depends on| n10
  n284 -->|Depends on| n282
  n286 -->|Implements| n277
  n289 -->|Written in| n412
  n290 -->|Verifies| n199
  n290 -->|In| n348
  n290 -->|Depends on| n199
  n290 -->|Depends on| n291
  n290 -->|Depends on| n289
  n292 -->|Chooses| n237
  n292 -->|In| n321
  n292 -->|Follows| n88
  n292 -->|Serves| n114
  n293 -->|Verifies| n2
  n293 -->|In| n348
  n293 -->|Depends on| n5
  n293 -->|Depends on| n338
  n293 -->|Depends on| n336
  n294 -->|Chooses| n48
  n294 -->|In| n348
  n294 -->|Follows| n83
  n294 -->|Serves| n114
  n295 -->|Verifies| n100
  n295 -->|Verifies| n109
  n295 -->|Verifies| n90
  n295 -->|Verifies| n99
  n295 -->|In| n348
  n295 -->|Depends on| n102
  n295 -->|Depends on| n106
  n295 -->|Depends on| n105
  n295 -->|Depends on| n103
  n295 -->|Depends on| n104
  n295 -->|Depends on| n89
  n295 -->|Depends on| n108
  n295 -->|Depends on| n338
  n295 -->|Depends on| n8
  n295 -->|Depends on| n336
  n296 -->|Verifies| n15
  n296 -->|In| n348
  n296 -->|Depends on| n15
  n296 -->|Depends on| n338
  n296 -->|Depends on| n8
  n296 -->|Depends on| n336
  n297 -->|Serves| n114
  n297 -->|Applied by| n292
  n297 -->|Applied by| n356
  n298 -->|Verifies| n254
  n298 -->|Verifies| n209
  n298 -->|In| n348
  n298 -->|Depends on| n252
  n298 -->|Depends on| n255
  n298 -->|Depends on| n209
  n298 -->|Depends on| n338
  n298 -->|Depends on| n336
  n298 -->|Depends on| n8
  n299 -->|Chooses| n409
  n299 -->|In| n348
  n299 -->|Follows| n86
  n299 -->|Serves| n114
  n300 -->|Verifies| n228
  n300 -->|In| n348
  n300 -->|Depends on| n227
  n300 -->|Depends on| n229
  n300 -->|Depends on| n302
  n300 -->|Depends on| n301
  n301 -->|Written in| n412
  n303 -->|Chooses| n418
  n303 -->|In| n348
  n303 -->|Follows| n86
  n303 -->|Serves| n114
  n304 -->|Verifies| n418
  n304 -->|Verifies| n339
  n304 -->|In| n348
  n304 -->|Depends on| n417
  n304 -->|Depends on| n338
  n304 -->|Depends on| n336
  n305 -->|Serves| n114
  n305 -->|Applied by| n306
  n305 -->|Applied by| n354
  n305 -->|Applied by| n345
  n305 -->|Applied by| n331
  n305 -->|Applied by| n299
  n305 -->|Applied by| n303
  n305 -->|Applied by| n294
  n305 -->|Applied by| n328
  n306 -->|Chooses| n100
  n306 -->|Chooses| n109
  n306 -->|Chooses| n90
  n306 -->|Chooses| n99
  n306 -->|Chooses| n420
  n306 -->|Chooses| n228
  n306 -->|Chooses| n410
  n306 -->|Chooses| n254
  n306 -->|Chooses| n203
  n306 -->|Chooses| n248
  n306 -->|Chooses| n443
  n306 -->|Chooses| n273
  n306 -->|Chooses| n284
  n306 -->|Chooses| n275
  n306 -->|Chooses| n260
  n306 -->|Chooses| n44
  n306 -->|Chooses| n2
  n306 -->|Chooses| n238
  n306 -->|Chooses| n448
  n306 -->|Chooses| n206
  n306 -->|Chooses| n266
  n306 -->|In| n348
  n306 -->|Follows| n88
  n306 -->|Serves| n114
  n307 -->|Written in| n412
  n308 -->|Verifies| n23
  n308 -->|Verifies| n439
  n308 -->|Verifies| n448
  n308 -->|Verifies| n349
  n308 -->|Verifies| n48
  n308 -->|Verifies| n443
  n308 -->|Verifies| n206
  n308 -->|Verifies| n340
  n308 -->|In| n348
  n308 -->|Depends on| n23
  n308 -->|Depends on| n440
  n308 -->|Depends on| n449
  n308 -->|Depends on| n444
  n308 -->|Depends on| n207
  n308 -->|Depends on| n309
  n308 -->|Depends on| n326
  n308 -->|Depends on| n310
  n308 -->|Depends on| n338
  n308 -->|Depends on| n21
  n308 -->|Depends on| n307
  n308 -->|Depends on| n378
  n311 -->|Verifies| n52
  n311 -->|In| n348
  n311 -->|Depends on| n47
  n311 -->|Depends on| n62
  n311 -->|Depends on| n61
  n311 -->|Depends on| n64
  n311 -->|Depends on| n8
  n311 -->|Depends on| n338
  n311 -->|Depends on| n336
  n312 -->|Verifies| n414
  n312 -->|Verifies| n413
  n312 -->|Verifies| n409
  n312 -->|In| n348
  n312 -->|Depends on| n414
  n312 -->|Depends on| n413
  n312 -->|Depends on| n337
  n312 -->|Depends on| n405
  n312 -->|Depends on| n425
  n312 -->|Depends on| n451
  n312 -->|Depends on| n378
  n312 -->|Depends on| n424
  n312 -->|Depends on| n336
  n312 -->|Depends on| n8
  n313 -->|Verifies| n233
  n313 -->|Verifies| n235
  n313 -->|In| n348
  n313 -->|Depends on| n244
  n313 -->|Depends on| n236
  n313 -->|Depends on| n233
  n313 -->|Depends on| n316
  n313 -->|Depends on| n336
  n313 -->|Depends on| n8
  n314 -->|Chooses| n235
  n314 -->|In| n348
  n314 -->|Follows| n86
  n314 -->|Serves| n114
  n315 -->|Serves| n114
  n315 -->|Applied by| n314
  n317 -->|Verifies| n237
  n317 -->|In| n321
  n317 -->|Depends on| n241
  n317 -->|Depends on| n323
  n317 -->|Depends on| n322
  n318 -->|Verifies| n28
  n318 -->|Verifies| n32
  n318 -->|Verifies| n203
  n318 -->|Verifies| n248
  n318 -->|Verifies| n344
  n318 -->|In| n348
  n318 -->|Depends on| n32
  n318 -->|Depends on| n28
  n318 -->|Depends on| n204
  n318 -->|Depends on| n249
  n318 -->|Depends on| n247
  n318 -->|Depends on| n338
  n318 -->|Depends on| n21
  n318 -->|Depends on| n336
  n318 -->|Depends on| n8
  n318 -->|Depends on| n378
  n319 -->|Verifies| n238
  n319 -->|In| n348
  n319 -->|Depends on| n241
  n319 -->|Depends on| n323
  n319 -->|Depends on| n322
  n320 -->|Verifies| n239
  n320 -->|In| n355
  n320 -->|Depends on| n241
  n320 -->|Depends on| n323
  n320 -->|Depends on| n322
  n322 -->|Written in| n341
  n324 -->|Verifies| n414
  n324 -->|Verifies| n413
  n324 -->|In| n357
  n324 -->|Depends on| n414
  n324 -->|Depends on| n337
  n324 -->|Depends on| n378
  n324 -->|Depends on| n424
  n324 -->|Depends on| n336
  n325 -->|Verifies| n29
  n325 -->|Verifies| n342
  n325 -->|Verifies| n349
  n325 -->|Verifies| n48
  n325 -->|Verifies| n443
  n325 -->|In| n348
  n325 -->|Depends on| n29
  n325 -->|Depends on| n444
  n325 -->|Depends on| n326
  n325 -->|Depends on| n338
  n325 -->|Depends on| n21
  n325 -->|Depends on| n336
  n325 -->|Depends on| n378
  n325 -->|Depends on| n377
  n325 -->|Depends on| n387
  n325 -->|Depends on| n10
  n325 -->|Depends on| n8
  n327 -->|Verifies| n29
  n327 -->|Verifies| n448
  n327 -->|Verifies| n44
  n327 -->|Verifies| n349
  n327 -->|Verifies| n48
  n327 -->|In| n348
  n327 -->|Depends on| n29
  n327 -->|Depends on| n449
  n327 -->|Depends on| n46
  n327 -->|Depends on| n326
  n327 -->|Depends on| n21
  n327 -->|Depends on| n336
  n327 -->|Depends on| n8
  n328 -->|Chooses| n439
  n328 -->|Chooses| n264
  n328 -->|In| n348
  n328 -->|Follows| n86
  n328 -->|Serves| n114
  n329 -->|Verifies| n33
  n329 -->|Verifies| n443
  n329 -->|Verifies| n343
  n329 -->|In| n348
  n329 -->|Depends on| n33
  n329 -->|Depends on| n419
  n329 -->|Depends on| n444
  n329 -->|Depends on| n338
  n329 -->|Depends on| n21
  n329 -->|Depends on| n336
  n329 -->|Depends on| n8
  n329 -->|Depends on| n9
  n329 -->|Depends on| n378
  n330 -->|Verifies| n32
  n330 -->|Verifies| n203
  n330 -->|Verifies| n248
  n330 -->|Verifies| n344
  n330 -->|In| n348
  n330 -->|Depends on| n32
  n330 -->|Depends on| n204
  n330 -->|Depends on| n249
  n330 -->|Depends on| n338
  n330 -->|Depends on| n21
  n330 -->|Depends on| n336
  n330 -->|Depends on| n8
  n330 -->|Depends on| n378
  n331 -->|Chooses| n52
  n331 -->|In| n348
  n331 -->|Follows| n83
  n331 -->|Serves| n114
  n332 -->|Verifies| n254
  n332 -->|Verifies| n253
  n332 -->|In| n348
  n332 -->|Depends on| n252
  n332 -->|Depends on| n255
  n332 -->|Depends on| n253
  n332 -->|Depends on| n338
  n332 -->|Depends on| n336
  n332 -->|Depends on| n8
  n333 -->|Verifies| n273
  n333 -->|Verifies| n284
  n333 -->|Verifies| n275
  n333 -->|Verifies| n279
  n333 -->|In| n348
  n333 -->|Depends on| n287
  n333 -->|Depends on| n283
  n333 -->|Depends on| n274
  n333 -->|Depends on| n285
  n333 -->|Depends on| n288
  n333 -->|Depends on| n277
  n333 -->|Depends on| n276
  n333 -->|Depends on| n382
  n333 -->|Depends on| n10
  n333 -->|Depends on| n338
  n333 -->|Depends on| n336
  n334 -->|Verifies| n18
  n334 -->|Verifies| n260
  n334 -->|Verifies| n44
  n334 -->|Verifies| n335
  n334 -->|In| n348
  n334 -->|Depends on| n18
  n334 -->|Depends on| n261
  n334 -->|Depends on| n46
  n334 -->|Depends on| n338
  n334 -->|Depends on| n21
  n334 -->|Depends on| n336
  n334 -->|Depends on| n8
  n334 -->|Depends on| n10
  n334 -->|Depends on| n378
  n334 -->|Depends on| n387
  n335 -->|Serves| n114
  n335 -->|Implements| n19
  n335 -->|Depends on| n338
  n336 -->|Written in| n341
  n339 -->|Serves| n114
  n339 -->|Implements| n416
  n339 -->|Depends on| n338
  n340 -->|Serves| n114
  n340 -->|Implements| n25
  n340 -->|Depends on| n310
  n342 -->|Serves| n114
  n342 -->|Implements| n31
  n342 -->|Depends on| n326
  n343 -->|Serves| n114
  n343 -->|Implements| n34
  n343 -->|Depends on| n338
  n344 -->|Serves| n114
  n344 -->|Implements| n35
  n344 -->|Depends on| n338
  n345 -->|Chooses| n344
  n345 -->|Chooses| n343
  n345 -->|Chooses| n335
  n345 -->|Chooses| n346
  n345 -->|Chooses| n339
  n345 -->|Chooses| n342
  n345 -->|Chooses| n340
  n345 -->|Chooses| n349
  n345 -->|In| n348
  n345 -->|Follows| n88
  n345 -->|Serves| n114
  n346 -->|Serves| n114
  n346 -->|Implements| n36
  n346 -->|Depends on| n338
  n347 -->|Verifies| n27
  n347 -->|Verifies| n443
  n347 -->|Verifies| n420
  n347 -->|Verifies| n346
  n347 -->|In| n348
  n347 -->|Depends on| n27
  n347 -->|Depends on| n419
  n347 -->|Depends on| n421
  n347 -->|Depends on| n444
  n347 -->|Depends on| n338
  n347 -->|Depends on| n21
  n347 -->|Depends on| n336
  n347 -->|Depends on| n378
  n349 -->|Serves| n114
  n349 -->|Implements| n51
  n349 -->|Depends on| n326
  n350 -->|Written in| n412
  n352 -->|Verifies| n264
  n352 -->|Verifies| n266
  n352 -->|Verifies| n448
  n352 -->|In| n348
  n352 -->|Depends on| n434
  n352 -->|Depends on| n449
  n352 -->|Depends on| n267
  n352 -->|Depends on| n351
  n352 -->|Depends on| n350
  n353 -->|Verifies| n420
  n353 -->|Verifies| n410
  n353 -->|In| n348
  n353 -->|Depends on| n419
  n353 -->|Depends on| n421
  n353 -->|Depends on| n422
  n353 -->|Depends on| n411
  n353 -->|Depends on| n338
  n353 -->|Depends on| n336
  n353 -->|Depends on| n10
  n353 -->|Depends on| n8
  n354 -->|Chooses| n279
  n354 -->|In| n348
  n354 -->|Follows| n83
  n354 -->|Serves| n114
  n356 -->|Chooses| n239
  n356 -->|In| n355
  n356 -->|Follows| n88
  n356 -->|Serves| n114
  n358 -->|Serves| n117
  n359 -->|Serves| n117
  n360 -->|Serves| n117
  n361 -->|Serves| n117
  n362 -->|Serves| n117
  n362 -->|Applied by| n367
  n363 -->|Ships| n375
  n363 -->|Follows the policy| n376
  n365 -->|Runs elsewhere| n366
  n365 -->|Its writer's settings| n364
  n366 -->|Ships| n375
  n366 -->|Programs assembled for| n397
  n367 -->|Chooses| n238
  n367 -->|In| n397
  n367 -->|Follows| n88
  n368 -->|Serves| n117
  n370 -->|Runs elsewhere| n363
  n370 -->|Its writer's settings| n369
  n371 -->|Serves| n117
  n372 -->|Serves| n117
  n373 -->|Ships| n370
  n373 -->|Ships| n365
  n374 -->|Serves| n117
  n376 -->|Its obligations| n361
  n376 -->|Its obligations| n371
  n376 -->|Its obligations| n360
  n376 -->|Its obligations| n372
  n376 -->|Its obligations| n368
  n376 -->|Its obligations| n358
  n376 -->|Its obligations| n359
  n376 -->|Its obligations| n374
  n377 -->|Serves| n112
  n378 -->|Serves| n112
  n379 -->|Serves| n112
  n380 -->|Serves| n112
  n381 -->|Serves| n112
  n382 -->|Serves| n112
  n383 -->|Serves| n112
  n384 -->|Serves| n112
  n385 -->|Serves| n112
  n386 -->|Serves| n112
  n387 -->|Serves| n112
  n389 -->|Serves| n114
  n390 -->|Chooses| n409
  n390 -->|Chooses| n415
  n390 -->|Chooses| n50
  n390 -->|Chooses| n426
  n390 -->|Chooses| n278
  n390 -->|Chooses| n279
  n390 -->|Chooses| n280
  n390 -->|Chooses| n286
  n390 -->|Chooses| n52
  n390 -->|In| n397
  n391 -->|Serves| n114
  n392 -->|Serves| n114
  n393 -->|In| n397
  n394 -->|Serves| n114
  n394 -->|Applied by| n393
  n395 -->|Serves| n114
  n395 -->|Applied by| n396
  n396 -->|In| n348
  n396 -->|Follows| n88
  n396 -->|Serves| n114
  n398 -->|Serves| n114
  n399 -->|Chooses| n93
  n399 -->|In| n388
  n400 -->|In| n397
  n401 -->|Serves| n114
  n402 -->|Serves| n114
  n402 -->|Applied by| n390
  n402 -->|Applied by| n399
  n402 -->|Applied by| n400
  n403 -->|Serves| n112
  n404 -->|Serves| n112
  n406 -->|Serves| n112
  n407 -->|Serves| n112
  n409 -->|Serves| n114
  n409 -->|Implements| n408
  n409 -->|Depends on| n486
  n409 -->|Depends on| n405
  n409 -->|Depends on| n8
  n410 -->|Implements| n422
  n410 -->|Implements| n411
  n410 -->|Depends on| n8
  n413 -->|Serves| n114
  n413 -->|Depends on| n425
  n413 -->|Depends on| n451
  n413 -->|Depends on| n9
  n413 -->|Depends on| n8
  n414 -->|Serves| n114
  n414 -->|Depends on| n413
  n414 -->|Depends on| n408
  n414 -->|Depends on| n425
  n414 -->|Depends on| n451
  n414 -->|Depends on| n378
  n414 -->|Depends on| n11
  n414 -->|Depends on| n9
  n414 -->|Depends on| n424
  n415 -->|Implements| n441
  n415 -->|Depends on| n378
  n415 -->|Depends on| n414
  n418 -->|Serves| n114
  n418 -->|Implements| n417
  n418 -->|Depends on| n416
  n420 -->|Implements| n419
  n420 -->|Implements| n421
  n420 -->|Depends on| n15
  n420 -->|Depends on| n10
  n424 -->|Written in| n412
  n425 -->|Serves| n112
  n426 -->|Implements| n419
  n426 -->|Depends on| n16
  n426 -->|Depends on| n381
  n428 -->|Implements| n441
  n428 -->|Depends on| n379
  n428 -->|Depends on| n378
  n428 -->|Depends on| n11
  n428 -->|Depends on| n414
  n429 -->|Implements| n442
  n429 -->|Depends on| n380
  n429 -->|Depends on| n382
  n429 -->|Depends on| n378
  n429 -->|Depends on| n387
  n431 -->|Serves| n114
  n435 -->|Serves| n112
  n436 -->|Implements| n422
  n436 -->|Uses| n438
  n436 -->|Depends on| n423
  n436 -->|Depends on| n435
  n436 -->|Depends on| n8
  n436 -->|Depends on| n75
  n437 -->|Implements| n427
  n437 -->|Uses| n438
  n437 -->|Depends on| n454
  n439 -->|Serves| n114
  n439 -->|Implements| n434
  n439 -->|Implements| n440
  n443 -->|Serves| n114
  n443 -->|Implements| n442
  n443 -->|Implements| n444
  n443 -->|Depends on| n378
  n443 -->|Depends on| n419
  n447 -->|Implements| n446
  n447 -->|Depends on| n455
  n447 -->|Depends on| n452
  n447 -->|Depends on| n382
  n447 -->|Depends on| n381
  n447 -->|Depends on| n10
  n447 -->|Depends on| n8
  n447 -->|Depends on| n450
  n448 -->|Serves| n114
  n448 -->|Implements| n446
  n448 -->|Implements| n449
  n450 -->|Written in| n412
  n452 -->|Serves| n112
  n453 -->|Serves| n114
  n453 -->|Applied by| n441
  n453 -->|Applied by| n428
  n453 -->|Applied by| n415
  n453 -->|Applied by| n427
  n453 -->|Applied by| n437
  n453 -->|Applied by| n445
  n453 -->|Applied by| n419
  n453 -->|Applied by| n421
  n453 -->|Applied by| n426
  n453 -->|Applied by| n420
  n453 -->|Applied by| n422
  n453 -->|Applied by| n436
  n453 -->|Applied by| n411
  n453 -->|Applied by| n410
  n453 -->|Applied by| n432
  n454 -->|Written in| n412
  n456 -->|Defined by| n481
  n456 -->|Read in| n64
  n456 -->|Depends on| n481
  n457 -->|Defined by| n481
  n457 -->|Read in| n64
  n457 -->|Depends on| n481
  n458 -->|Defined by| n481
  n458 -->|Read in| n64
  n458 -->|Depends on| n481
  n459 -->|Defined by| n481
  n459 -->|Read in| n64
  n459 -->|Depends on| n481
  n460 -->|Defined by| n481
  n460 -->|Read in| n64
  n460 -->|Depends on| n481
  n461 -->|Defined by| n481
  n461 -->|Read in| n64
  n461 -->|Depends on| n481
  n462 -->|Defined by| n481
  n462 -->|Read in| n64
  n462 -->|Depends on| n481
  n463 -->|Defined by| n481
  n463 -->|Read in| n64
  n463 -->|Depends on| n481
  n463 -->|Depends on| n480
  n464 -->|Defined by| n481
  n464 -->|Read in| n64
  n464 -->|Depends on| n481
  n465 -->|Defined by| n481
  n465 -->|Read in| n64
  n465 -->|Depends on| n481
  n466 -->|Defined by| n481
  n466 -->|Read in| n64
  n466 -->|Depends on| n481
  n467 -->|Defined by| n481
  n467 -->|Read in| n64
  n467 -->|Depends on| n481
  n468 -->|Defined by| n481
  n468 -->|Read in| n64
  n468 -->|Depends on| n481
  n469 -->|Defined by| n481
  n469 -->|Read in| n64
  n469 -->|Depends on| n481
  n470 -->|Defined by| n481
  n470 -->|Read in| n64
  n470 -->|Depends on| n481
  n471 -->|Defined by| n481
  n471 -->|Read in| n64
  n471 -->|Depends on| n481
  n471 -->|Depends on| n480
  n472 -->|Defined by| n481
  n472 -->|Read in| n64
  n472 -->|Depends on| n481
  n473 -->|Defined by| n481
  n473 -->|Read in| n64
  n473 -->|Depends on| n481
  n473 -->|Depends on| n8
  n474 -->|Defined by| n481
  n474 -->|Read in| n64
  n474 -->|Depends on| n481
  n475 -->|Defined by| n481
  n475 -->|Read in| n64
  n475 -->|Depends on| n481
  n476 -->|Defined by| n481
  n476 -->|Read in| n64
  n476 -->|Depends on| n481
  n477 -->|Defined by| n481
  n477 -->|Read in| n64
  n477 -->|Depends on| n481
  n478 -->|Defined by| n481
  n478 -->|Read in| n64
  n478 -->|Depends on| n481
  n478 -->|Depends on| n480
  n479 -->|Defined by| n481
  n479 -->|Read in| n64
  n479 -->|Depends on| n481
  n480 -->|Defined by| n481
  n480 -->|Read in| n64
  n480 -->|Depends on| n481
  n482 -->|Defined by| n481
  n482 -->|Read in| n64
  n482 -->|Depends on| n481
  n483 -->|Serves| n112
  n484 -->|Serves| n112
  n485 -->|Serves| n112
  n486 -->|Serves| n112
  n487 -->|Serves| n112
  n488 -->|Serves| n112
  n489 -->|Serves| n112
  n490 -->|Serves| n112
  n491 -->|Serves| n112
  n492 -->|Serves| n112
  n53 -.->|Refines| n10
  n481 -.->|Refines| n406
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1,n219,n220,n222,n223,n224,n225 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
