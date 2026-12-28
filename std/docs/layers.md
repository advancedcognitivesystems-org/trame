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
    n200["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n201["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n202["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n203["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n204["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n205["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n206["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n207["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n208["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n209["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n210["A project's history on GitHub<br/><small>Function</small>"]:::held
    n211["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n212["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n213["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n214["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n215["Members kept in memory<br/><small>Function</small>"]:::held
    n216["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n217["Merged by a person<br/><small>Function</small>"]:::held
    n218["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n219["Merged when it holds<br/><small>Function</small>"]:::held
    n220["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n221["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n222["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n223["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n224["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n225["The members of a platform<br/><small>Port</small>"]:::neutral
    n226["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n227["Pull requests<br/><small>Port</small>"]:::neutral
    n228["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n229["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n230["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n231["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n232["A repository compared with its settings<br/><small>Function</small>"]:::held
    n233["A repository kept in memory<br/><small>Function</small>"]:::held
    n234["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n235["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n236["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n237["The runs of a repository<br/><small>Port</small>"]:::neutral
    n238["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n239["Runs kept in memory<br/><small>Function</small>"]:::held
    n240["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n241["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n242["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n243["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n244["Where a token lives<br/><small>Port</small>"]:::neutral
    n245["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n246["A clock stopped<br/><small>Function</small>"]:::held
    n247["Serving HTTP<br/><small>Port</small>"]:::neutral
    n248["Lines kept<br/><small>Function</small>"]:::held
    n249["The lines printed<br/><small>Port</small>"]:::neutral
    n250["Printing as it goes<br/><small>Port</small>"]:::neutral
    n251["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n252["The machine's timers<br/><small>Implementation</small>"]:::held
    n253["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n254["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n255["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n256["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n257["A server in memory<br/><small>Function</small>"]:::held
    n258["The server asked<br/><small>Port</small>"]:::neutral
    n259["The standard output<br/><small>Implementation</small>"]:::neutral
    n260["The clock<br/><small>Port</small>"]:::neutral
    n261["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n262["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n263["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n264["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n265["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n266["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n267["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n268["The device, in memory<br/><small>Scenario</small>"]:::held
    n269["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n270["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n271["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n272["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n273["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n274["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n275["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n276["In memory<br/><small>Technical choice</small>"]:::held
    n277["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n278["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n279["Members given as decided<br/><small>Scenario</small>"]:::held
    n280["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n281["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n282["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n283["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n284["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n285["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n286["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n287["Merged by a person<br/><small>Environment</small>"]:::neutral
    n288["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n289["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n290["Documents without a format<br/><small>Scenario</small>"]:::held
    n291["Onboarded by role<br/><small>Scenario</small>"]:::held
    n292["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n293["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n294["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n295["A pull request opened<br/><small>Scenario</small>"]:::held
    n296["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n297["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n298["Running, in memory<br/><small>Scenario</small>"]:::held
    n299["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n300["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n301["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n302["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n303["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n304["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n305["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n306["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n307["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n308["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n309["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n310["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n311["A site made from its projects<br/><small>Scenario</small>"]:::held
    n312["Test<br/><small>Environment</small>"]:::neutral
    n313["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n314["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n315["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n316["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n317["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n318["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n319["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n320["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n321["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n322["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n323["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n324["The next version<br/><small>Shipment</small>"]:::held
    n325["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n326["The npm workflow<br/><small>Artefact</small>"]:::held
    n327["On npm<br/><small>Shipment</small>"]:::held
    n328["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n329["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n330["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n331["The pull requests' workflow<br/><small>Artefact</small>"]:::held
    n332["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n333["Its rules held<br/><small>Obligation</small>"]:::neutral
    n334["The files that run it elsewhere<br/><small>Shipment</small>"]:::held
    n335["What it states, published<br/><small>Obligation</small>"]:::neutral
    n336["The standard library<br/><small>Artefact</small>"]:::held
    n337["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n338["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n339["Exit status<br/><small>Standard</small>"]:::neutral
    n340["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n341["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n342["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n343["Node.js events<br/><small>Standard</small>"]:::neutral
    n344["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n345["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n346["npm's command line<br/><small>Standard</small>"]:::neutral
    n347["npm's manifest<br/><small>Standard</small>"]:::neutral
    n348["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n349["Browser<br/><small>Environment</small>"]:::neutral
    n350["commands<br/><small>Package</small>"]:::neutral
    n351["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n352["documents<br/><small>Package</small>"]:::neutral
    n353["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n354["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n355["Local<br/><small>Environment</small>"]:::neutral
    n356["npm<br/><small>Package</small>"]:::neutral
    n357["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n358["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n359["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n360["Positions in a file<br/><small>Standard</small>"]:::neutral
    n361["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n362["JSON formatting<br/><small>Decision</small>"]:::neutral
    n363["Text file<br/><small>Standard</small>"]:::neutral
    n364["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n365["Formats of an answer<br/><small>Port</small>"]:::neutral
    n366["Documents in JSON<br/><small>Function</small>"]:::held
    n367["A browser kept in memory<br/><small>Function</small>"]:::held
    n368["Browser script<br/><small>Port</small>"]:::neutral
    n369["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n370["A command's line, read<br/><small>Function</small>"]:::held
    n371["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n372["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n373["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n374["Project files<br/><small>Port</small>"]:::neutral
    n375["Files kept in memory<br/><small>Function</small>"]:::held
    n376["Files written<br/><small>Port</small>"]:::neutral
    n377["Headless browser<br/><small>Port</small>"]:::neutral
    n378["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n379["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n380["Long options<br/><small>Standard</small>"]:::neutral
    n381["The machine's files<br/><small>Implementation</small>"]:::neutral
    n382["What the machine must also have<br/><small>Port</small>"]:::neutral
    n383["Node's command line<br/><small>Implementation</small>"]:::neutral
    n384["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n385["The sources of each origin<br/><small>Port</small>"]:::neutral
    n386["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n387["Where a package comes from<br/><small>Port</small>"]:::neutral
    n388["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n389["Playwright's API<br/><small>Standard</small>"]:::neutral
    n390["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n391["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n392["Playwright<br/><small>Package</small>"]:::held
    n393["Commands of a program<br/><small>Port</small>"]:::neutral
    n394["Programs run<br/><small>Port</small>"]:::neutral
    n395["Programs run in memory<br/><small>Function</small>"]:::held
    n396["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n397["What repairs a project<br/><small>Port</small>"]:::neutral
    n398["Questions asked<br/><small>Port</small>"]:::neutral
    n399["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n400["Questions asked in memory<br/><small>Function</small>"]:::held
    n401["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n402["What a question says<br/><small>Message catalog</small>"]:::neutral
    n403["The options of every command<br/><small>Decision</small>"]:::neutral
    n404["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n405["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n406["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n407["List on several lines<br/><small>Syntax element</small>"]:::held
    n408["Type assertion<br/><small>Syntax element</small>"]:::held
    n409["Assignment<br/><small>Syntax element</small>"]:::held
    n410["Async function of a block<br/><small>Syntax element</small>"]:::held
    n411["Waiting<br/><small>Syntax element</small>"]:::held
    n412["Call<br/><small>Syntax element</small>"]:::held
    n413["Constant<br/><small>Syntax element</small>"]:::held
    n414["Default import<br/><small>Syntax element</small>"]:::held
    n415["Documentation comment<br/><small>Syntax element</small>"]:::held
    n416["Export<br/><small>Syntax element</small>"]:::held
    n417["Condition<br/><small>Syntax element</small>"]:::held
    n418["List on one line<br/><small>Syntax element</small>"]:::held
    n419["Comment<br/><small>Syntax element</small>"]:::held
    n420["Property access<br/><small>Syntax element</small>"]:::held
    n421["Title of a module<br/><small>Syntax element</small>"]:::held
    n422["Import of names<br/><small>Syntax element</small>"]:::held
    n423["Object on several lines<br/><small>Syntax element</small>"]:::held
    n424["Object<br/><small>Syntax element</small>"]:::held
    n425["Object type<br/><small>Syntax element</small>"]:::held
    n426["Optional property access<br/><small>Syntax element</small>"]:::held
    n427["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n428["Group<br/><small>Syntax element</small>"]:::held
    n429["Property<br/><small>Syntax element</small>"]:::held
    n430["Strict inequality<br/><small>Syntax element</small>"]:::held
    n431["Text<br/><small>Syntax element</small>"]:::held
    n432["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n433["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n434["CSSOM View<br/><small>Standard</small>"]:::neutral
    n435["HTTP<br/><small>Standard</small>"]:::neutral
    n436["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n437["Media types<br/><small>Standard</small>"]:::neutral
    n438["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n439["Server-sent events<br/><small>Standard</small>"]:::neutral
    n440["UI events<br/><small>Standard</small>"]:::neutral
    n441["URI<br/><small>Standard</small>"]:::neutral
    n442["Web Audio API<br/><small>Standard</small>"]:::neutral
    n443["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n398
  n17 -->|Applied by| n45
  n18 -->|Serves| n107
  n18 -->|Part of| n22
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n237
  n18 -->|Depends on| n45
  n18 -->|Depends on| n21
  n18 -->|Depends on| n339
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n348
  n20 -->|Serves| n107
  n20 -->|Applied by| n22
  n20 -->|Applied by| n28
  n20 -->|Applied by| n24
  n20 -->|Applied by| n29
  n20 -->|Applied by| n81
  n21 -->|Written in| n369
  n22 -->|Depends on| n393
  n23 -->|Serves| n107
  n23 -->|Part of| n22
  n23 -->|For| n6
  n23 -->|Depends on| n32
  n23 -->|Depends on| n374
  n23 -->|Depends on| n394
  n23 -->|Depends on| n205
  n23 -->|Depends on| n21
  n23 -->|Depends on| n339
  n23 -->|Depends on| n348
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n23 -->|Depends on| n8
  n24 -->|Serves| n107
  n24 -->|Part of| n22
  n24 -->|For| n6
  n24 -->|Depends on| n31
  n24 -->|Depends on| n192
  n24 -->|Depends on| n227
  n24 -->|Depends on| n21
  n24 -->|Depends on| n339
  n24 -->|Depends on| n8
  n24 -->|Depends on| n348
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n107
  n25 -->|Part of| n22
  n25 -->|For| n6
  n25 -->|Depends on| n27
  n25 -->|Depends on| n30
  n25 -->|Depends on| n50
  n25 -->|Depends on| n394
  n25 -->|Depends on| n45
  n25 -->|Depends on| n398
  n25 -->|Depends on| n21
  n25 -->|Depends on| n339
  n25 -->|Depends on| n338
  n25 -->|Depends on| n348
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
  n28 -->|Depends on| n227
  n28 -->|Depends on| n221
  n28 -->|Depends on| n21
  n28 -->|Depends on| n339
  n28 -->|Depends on| n8
  n28 -->|Depends on| n348
  n28 -->|Depends on| n10
  n29 -->|Serves| n107
  n29 -->|Part of| n22
  n29 -->|For| n6
  n29 -->|Depends on| n30
  n29 -->|Depends on| n374
  n29 -->|Depends on| n394
  n29 -->|Depends on| n21
  n29 -->|Depends on| n339
  n29 -->|Depends on| n9
  n29 -->|Depends on| n348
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
  n39 -->|Written in| n369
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
  n89 -->|Depends on| n440
  n90 -->|Implements| n98
  n91 -->|Implements| n102
  n91 -->|Depends on| n67
  n91 -->|Depends on| n443
  n92 -->|Implements| n99
  n92 -->|Depends on| n438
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
  n187 -->|Depends on| n241
  n187 -->|Depends on| n8
  n187 -->|Depends on| n188
  n188 -->|Written in| n369
  n190 -->|Implements| n189
  n190 -->|Depends on| n200
  n190 -->|Depends on| n207
  n190 -->|Depends on| n220
  n190 -->|Depends on| n341
  n190 -->|Depends on| n343
  n190 -->|Depends on| n339
  n191 -->|Implements| n189
  n191 -->|Depends on| n200
  n191 -->|Depends on| n207
  n191 -->|Depends on| n206
  n191 -->|Depends on| n341
  n191 -->|Depends on| n343
  n191 -->|Depends on| n339
  n191 -->|Depends on| n10
  n193 -->|Serves| n110
  n193 -->|Implements| n192
  n193 -->|Implements| n194
  n195 -->|Serves| n110
  n195 -->|Depends on| n196
  n196 -->|Serves| n110
  n198 -->|Implements| n192
  n198 -->|Depends on| n199
  n198 -->|Depends on| n341
  n198 -->|Depends on| n343
  n198 -->|Depends on| n339
  n198 -->|Depends on| n10
  n198 -->|Depends on| n363
  n199 -->|Serves| n108
  n200 -->|Serves| n108
  n201 -->|Implements| n227
  n201 -->|Depends on| n207
  n201 -->|Depends on| n206
  n201 -->|Depends on| n341
  n201 -->|Depends on| n343
  n201 -->|Depends on| n339
  n201 -->|Depends on| n10
  n201 -->|Depends on| n11
  n201 -->|Depends on| n189
  n202 -->|Implements| n231
  n202 -->|Depends on| n207
  n202 -->|Depends on| n232
  n202 -->|Depends on| n230
  n202 -->|Depends on| n71
  n202 -->|Depends on| n341
  n202 -->|Depends on| n343
  n202 -->|Depends on| n339
  n202 -->|Depends on| n220
  n202 -->|Depends on| n8
  n202 -->|Depends on| n10
  n202 -->|Depends on| n11
  n203 -->|Implements| n237
  n203 -->|Depends on| n209
  n203 -->|Depends on| n208
  n203 -->|Depends on| n197
  n203 -->|Depends on| n16
  n203 -->|Depends on| n341
  n203 -->|Depends on| n343
  n203 -->|Depends on| n339
  n203 -->|Depends on| n342
  n203 -->|Depends on| n10
  n204 -->|Serves| n108
  n205 -->|Serves| n108
  n206 -->|Serves| n108
  n207 -->|Serves| n108
  n208 -->|Serves| n108
  n209 -->|Serves| n108
  n210 -->|Serves| n110
  n210 -->|Implements| n373
  n210 -->|Depends on| n223
  n210 -->|Depends on| n204
  n211 -->|Serves| n110
  n211 -->|Applied by| n373
  n211 -->|Applied by| n223
  n211 -->|Applied by| n210
  n212 -->|Serves| n110
  n213 -->|Serves| n110
  n215 -->|Serves| n110
  n215 -->|Implements| n225
  n215 -->|Implements| n216
  n215 -->|Depends on| n224
  n217 -->|Serves| n110
  n217 -->|Implements| n221
  n218 -->|Serves| n110
  n218 -->|Implements| n221
  n218 -->|Depends on| n8
  n219 -->|Serves| n110
  n219 -->|Implements| n221
  n220 -->|Serves| n108
  n222 -->|Serves| n110
  n222 -->|Applied by| n221
  n222 -->|Applied by| n217
  n222 -->|Applied by| n219
  n222 -->|Applied by| n218
  n226 -->|Serves| n108
  n228 -->|Serves| n110
  n228 -->|Implements| n227
  n228 -->|Implements| n229
  n228 -->|Depends on| n207
  n228 -->|Depends on| n206
  n228 -->|Depends on| n10
  n232 -->|Serves| n110
  n232 -->|Depends on| n235
  n233 -->|Serves| n110
  n233 -->|Implements| n231
  n233 -->|Implements| n234
  n235 -->|Serves| n110
  n236 -->|Serves| n110
  n236 -->|Applied by| n220
  n236 -->|Applied by| n235
  n236 -->|Applied by| n232
  n236 -->|Applied by| n196
  n236 -->|Applied by| n195
  n236 -->|Applied by| n212
  n236 -->|Applied by| n231
  n236 -->|Applied by| n202
  n236 -->|Applied by| n234
  n236 -->|Applied by| n233
  n238 -->|Serves| n110
  n238 -->|Applied by| n197
  n238 -->|Applied by| n237
  n238 -->|Applied by| n203
  n238 -->|Applied by| n240
  n238 -->|Applied by| n239
  n239 -->|Serves| n110
  n239 -->|Implements| n237
  n239 -->|Implements| n240
  n242 -->|Implements| n244
  n242 -->|Depends on| n243
  n242 -->|Depends on| n226
  n242 -->|Depends on| n342
  n242 -->|Depends on| n8
  n242 -->|Depends on| n188
  n243 -->|Serves| n110
  n245 -->|Serves| n110
  n245 -->|Applied by| n242
  n245 -->|Applied by| n187
  n245 -->|Applied by| n244
  n245 -->|Applied by| n214
  n245 -->|Applied by| n388
  n246 -->|Serves| n110
  n246 -->|Implements| n260
  n246 -->|Depends on| n256
  n248 -->|Serves| n110
  n248 -->|Implements| n250
  n248 -->|Implements| n249
  n251 -->|Implements| n260
  n252 -->|Implements| n261
  n253 -->|Implements| n247
  n254 -->|Serves| n110
  n254 -->|Applied by| n260
  n254 -->|Applied by| n261
  n254 -->|Applied by| n247
  n254 -->|Applied by| n250
  n254 -->|Applied by| n251
  n254 -->|Applied by| n252
  n254 -->|Applied by| n253
  n254 -->|Applied by| n259
  n254 -->|Applied by| n246
  n254 -->|Applied by| n257
  n254 -->|Applied by| n248
  n255 -->|Written in| n369
  n257 -->|Serves| n110
  n257 -->|Implements| n247
  n257 -->|Implements| n258
  n257 -->|Depends on| n343
  n257 -->|Depends on| n435
  n257 -->|Depends on| n10
  n257 -->|Depends on| n255
  n259 -->|Implements| n250
  n262 -->|Written in| n369
  n263 -->|Verifies| n187
  n263 -->|In| n312
  n263 -->|Depends on| n187
  n263 -->|Depends on| n264
  n263 -->|Depends on| n262
  n265 -->|Chooses| n217
  n265 -->|In| n287
  n265 -->|Follows| n84
  n265 -->|Serves| n110
  n266 -->|Verifies| n2
  n266 -->|In| n312
  n266 -->|Depends on| n5
  n266 -->|Depends on| n303
  n266 -->|Depends on| n301
  n267 -->|Chooses| n44
  n267 -->|In| n312
  n267 -->|Follows| n79
  n267 -->|Serves| n110
  n268 -->|Verifies| n96
  n268 -->|Verifies| n105
  n268 -->|Verifies| n86
  n268 -->|Verifies| n95
  n268 -->|In| n312
  n268 -->|Depends on| n98
  n268 -->|Depends on| n102
  n268 -->|Depends on| n101
  n268 -->|Depends on| n99
  n268 -->|Depends on| n100
  n268 -->|Depends on| n85
  n268 -->|Depends on| n104
  n268 -->|Depends on| n303
  n268 -->|Depends on| n8
  n268 -->|Depends on| n301
  n269 -->|Verifies| n15
  n269 -->|In| n312
  n269 -->|Depends on| n15
  n269 -->|Depends on| n303
  n269 -->|Depends on| n8
  n269 -->|Depends on| n301
  n270 -->|Serves| n110
  n270 -->|Applied by| n265
  n270 -->|Applied by| n317
  n271 -->|Verifies| n233
  n271 -->|Verifies| n195
  n271 -->|In| n312
  n271 -->|Depends on| n231
  n271 -->|Depends on| n234
  n271 -->|Depends on| n195
  n271 -->|Depends on| n303
  n271 -->|Depends on| n301
  n271 -->|Depends on| n8
  n272 -->|Chooses| n366
  n272 -->|In| n312
  n272 -->|Follows| n82
  n272 -->|Serves| n110
  n273 -->|Chooses| n210
  n273 -->|In| n312
  n273 -->|Follows| n82
  n273 -->|Serves| n110
  n274 -->|Verifies| n210
  n274 -->|Verifies| n306
  n274 -->|In| n312
  n274 -->|Depends on| n373
  n274 -->|Depends on| n303
  n274 -->|Depends on| n301
  n275 -->|Serves| n110
  n275 -->|Applied by| n276
  n275 -->|Applied by| n315
  n275 -->|Applied by| n309
  n275 -->|Applied by| n296
  n275 -->|Applied by| n272
  n275 -->|Applied by| n273
  n275 -->|Applied by| n267
  n276 -->|Chooses| n96
  n276 -->|Chooses| n105
  n276 -->|Chooses| n86
  n276 -->|Chooses| n95
  n276 -->|Chooses| n375
  n276 -->|Chooses| n367
  n276 -->|Chooses| n233
  n276 -->|Chooses| n193
  n276 -->|Chooses| n228
  n276 -->|Chooses| n395
  n276 -->|Chooses| n246
  n276 -->|Chooses| n257
  n276 -->|Chooses| n248
  n276 -->|Chooses| n239
  n276 -->|Chooses| n40
  n276 -->|Chooses| n2
  n276 -->|Chooses| n218
  n276 -->|Chooses| n400
  n276 -->|In| n312
  n276 -->|Follows| n84
  n276 -->|Serves| n110
  n277 -->|Verifies| n48
  n277 -->|In| n312
  n277 -->|Depends on| n43
  n277 -->|Depends on| n58
  n277 -->|Depends on| n57
  n277 -->|Depends on| n60
  n277 -->|Depends on| n8
  n277 -->|Depends on| n303
  n277 -->|Depends on| n301
  n278 -->|Verifies| n371
  n278 -->|Verifies| n370
  n278 -->|Verifies| n366
  n278 -->|In| n312
  n278 -->|Depends on| n371
  n278 -->|Depends on| n370
  n278 -->|Depends on| n302
  n278 -->|Depends on| n362
  n278 -->|Depends on| n380
  n278 -->|Depends on| n403
  n278 -->|Depends on| n339
  n278 -->|Depends on| n379
  n278 -->|Depends on| n301
  n278 -->|Depends on| n8
  n279 -->|Verifies| n213
  n279 -->|Verifies| n215
  n279 -->|In| n312
  n279 -->|Depends on| n225
  n279 -->|Depends on| n216
  n279 -->|Depends on| n213
  n279 -->|Depends on| n282
  n279 -->|Depends on| n301
  n279 -->|Depends on| n8
  n280 -->|Chooses| n215
  n280 -->|In| n312
  n280 -->|Follows| n82
  n280 -->|Serves| n110
  n281 -->|Serves| n110
  n281 -->|Applied by| n280
  n283 -->|Verifies| n217
  n283 -->|In| n287
  n283 -->|Depends on| n221
  n283 -->|Depends on| n289
  n283 -->|Depends on| n288
  n284 -->|Verifies| n24
  n284 -->|Verifies| n28
  n284 -->|Verifies| n193
  n284 -->|Verifies| n228
  n284 -->|Verifies| n308
  n284 -->|In| n312
  n284 -->|Depends on| n28
  n284 -->|Depends on| n24
  n284 -->|Depends on| n194
  n284 -->|Depends on| n229
  n284 -->|Depends on| n227
  n284 -->|Depends on| n303
  n284 -->|Depends on| n21
  n284 -->|Depends on| n301
  n284 -->|Depends on| n8
  n284 -->|Depends on| n339
  n285 -->|Verifies| n218
  n285 -->|In| n312
  n285 -->|Depends on| n221
  n285 -->|Depends on| n289
  n285 -->|Depends on| n288
  n286 -->|Verifies| n219
  n286 -->|In| n316
  n286 -->|Depends on| n221
  n286 -->|Depends on| n289
  n286 -->|Depends on| n288
  n288 -->|Written in| n304
  n290 -->|Verifies| n371
  n290 -->|Verifies| n370
  n290 -->|In| n318
  n290 -->|Depends on| n371
  n290 -->|Depends on| n302
  n290 -->|Depends on| n339
  n290 -->|Depends on| n379
  n290 -->|Depends on| n301
  n291 -->|Verifies| n25
  n291 -->|Verifies| n305
  n291 -->|Verifies| n313
  n291 -->|Verifies| n44
  n291 -->|Verifies| n395
  n291 -->|In| n312
  n291 -->|Depends on| n25
  n291 -->|Depends on| n396
  n291 -->|Depends on| n292
  n291 -->|Depends on| n303
  n291 -->|Depends on| n21
  n291 -->|Depends on| n301
  n291 -->|Depends on| n339
  n291 -->|Depends on| n338
  n291 -->|Depends on| n348
  n291 -->|Depends on| n10
  n291 -->|Depends on| n8
  n293 -->|Verifies| n25
  n293 -->|Verifies| n400
  n293 -->|Verifies| n40
  n293 -->|Verifies| n313
  n293 -->|Verifies| n44
  n293 -->|In| n312
  n293 -->|Depends on| n25
  n293 -->|Depends on| n401
  n293 -->|Depends on| n42
  n293 -->|Depends on| n292
  n293 -->|Depends on| n21
  n293 -->|Depends on| n301
  n293 -->|Depends on| n8
  n294 -->|Verifies| n29
  n294 -->|Verifies| n395
  n294 -->|Verifies| n307
  n294 -->|In| n312
  n294 -->|Depends on| n29
  n294 -->|Depends on| n374
  n294 -->|Depends on| n396
  n294 -->|Depends on| n303
  n294 -->|Depends on| n21
  n294 -->|Depends on| n301
  n294 -->|Depends on| n8
  n294 -->|Depends on| n9
  n294 -->|Depends on| n339
  n295 -->|Verifies| n28
  n295 -->|Verifies| n193
  n295 -->|Verifies| n228
  n295 -->|Verifies| n308
  n295 -->|In| n312
  n295 -->|Depends on| n28
  n295 -->|Depends on| n194
  n295 -->|Depends on| n229
  n295 -->|Depends on| n303
  n295 -->|Depends on| n21
  n295 -->|Depends on| n301
  n295 -->|Depends on| n8
  n295 -->|Depends on| n339
  n296 -->|Chooses| n48
  n296 -->|In| n312
  n296 -->|Follows| n79
  n296 -->|Serves| n110
  n297 -->|Verifies| n233
  n297 -->|Verifies| n232
  n297 -->|In| n312
  n297 -->|Depends on| n231
  n297 -->|Depends on| n234
  n297 -->|Depends on| n232
  n297 -->|Depends on| n303
  n297 -->|Depends on| n301
  n297 -->|Depends on| n8
  n298 -->|Verifies| n246
  n298 -->|Verifies| n257
  n298 -->|Verifies| n248
  n298 -->|Verifies| n252
  n298 -->|In| n312
  n298 -->|Depends on| n260
  n298 -->|Depends on| n256
  n298 -->|Depends on| n247
  n298 -->|Depends on| n258
  n298 -->|Depends on| n261
  n298 -->|Depends on| n250
  n298 -->|Depends on| n249
  n298 -->|Depends on| n343
  n298 -->|Depends on| n10
  n298 -->|Depends on| n303
  n298 -->|Depends on| n301
  n299 -->|Verifies| n18
  n299 -->|Verifies| n239
  n299 -->|Verifies| n40
  n299 -->|Verifies| n300
  n299 -->|In| n312
  n299 -->|Depends on| n18
  n299 -->|Depends on| n240
  n299 -->|Depends on| n42
  n299 -->|Depends on| n303
  n299 -->|Depends on| n21
  n299 -->|Depends on| n301
  n299 -->|Depends on| n8
  n299 -->|Depends on| n10
  n299 -->|Depends on| n339
  n299 -->|Depends on| n348
  n300 -->|Serves| n110
  n300 -->|Implements| n19
  n300 -->|Depends on| n303
  n301 -->|Written in| n304
  n305 -->|Serves| n110
  n305 -->|Implements| n27
  n305 -->|Depends on| n292
  n306 -->|Serves| n110
  n306 -->|Implements| n223
  n306 -->|Depends on| n303
  n307 -->|Serves| n110
  n307 -->|Implements| n30
  n307 -->|Depends on| n303
  n308 -->|Serves| n110
  n308 -->|Implements| n31
  n308 -->|Depends on| n303
  n309 -->|Chooses| n308
  n309 -->|Chooses| n307
  n309 -->|Chooses| n300
  n309 -->|Chooses| n310
  n309 -->|Chooses| n306
  n309 -->|Chooses| n305
  n309 -->|Chooses| n313
  n309 -->|In| n312
  n309 -->|Follows| n84
  n309 -->|Serves| n110
  n310 -->|Serves| n110
  n310 -->|Implements| n32
  n310 -->|Depends on| n303
  n311 -->|Verifies| n23
  n311 -->|Verifies| n395
  n311 -->|Verifies| n375
  n311 -->|Verifies| n310
  n311 -->|In| n312
  n311 -->|Depends on| n23
  n311 -->|Depends on| n374
  n311 -->|Depends on| n376
  n311 -->|Depends on| n396
  n311 -->|Depends on| n303
  n311 -->|Depends on| n21
  n311 -->|Depends on| n301
  n311 -->|Depends on| n339
  n313 -->|Serves| n110
  n313 -->|Implements| n47
  n313 -->|Depends on| n292
  n314 -->|Verifies| n375
  n314 -->|Verifies| n367
  n314 -->|In| n312
  n314 -->|Depends on| n374
  n314 -->|Depends on| n376
  n314 -->|Depends on| n377
  n314 -->|Depends on| n368
  n314 -->|Depends on| n303
  n314 -->|Depends on| n301
  n314 -->|Depends on| n10
  n314 -->|Depends on| n8
  n315 -->|Chooses| n252
  n315 -->|In| n312
  n315 -->|Follows| n79
  n315 -->|Serves| n110
  n317 -->|Chooses| n219
  n317 -->|In| n316
  n317 -->|Follows| n84
  n317 -->|Serves| n110
  n319 -->|Serves| n113
  n320 -->|Serves| n113
  n321 -->|Serves| n113
  n322 -->|Serves| n113
  n323 -->|Serves| n113
  n323 -->|Applied by| n328
  n324 -->|Ships| n336
  n324 -->|Follows the policy| n337
  n326 -->|Runs elsewhere| n327
  n326 -->|Its writer's settings| n325
  n327 -->|Ships| n336
  n327 -->|Programs assembled for| n355
  n328 -->|Chooses| n218
  n328 -->|In| n355
  n328 -->|Follows| n84
  n329 -->|Serves| n113
  n331 -->|Runs elsewhere| n324
  n331 -->|Its writer's settings| n330
  n332 -->|Serves| n113
  n333 -->|Serves| n113
  n334 -->|Ships| n331
  n334 -->|Ships| n326
  n335 -->|Serves| n113
  n337 -->|Its obligations| n322
  n337 -->|Its obligations| n332
  n337 -->|Its obligations| n321
  n337 -->|Its obligations| n333
  n337 -->|Its obligations| n329
  n337 -->|Its obligations| n319
  n337 -->|Its obligations| n320
  n337 -->|Its obligations| n335
  n338 -->|Serves| n108
  n339 -->|Serves| n108
  n340 -->|Serves| n108
  n341 -->|Serves| n108
  n342 -->|Serves| n108
  n343 -->|Serves| n108
  n344 -->|Serves| n108
  n345 -->|Serves| n108
  n346 -->|Serves| n108
  n347 -->|Serves| n108
  n348 -->|Serves| n108
  n350 -->|Serves| n110
  n351 -->|Chooses| n366
  n351 -->|Chooses| n372
  n351 -->|Chooses| n46
  n351 -->|Chooses| n381
  n351 -->|Chooses| n251
  n351 -->|Chooses| n252
  n351 -->|Chooses| n253
  n351 -->|Chooses| n259
  n351 -->|Chooses| n48
  n351 -->|In| n355
  n352 -->|Serves| n110
  n353 -->|Serves| n110
  n353 -->|Applied by| n354
  n354 -->|In| n312
  n354 -->|Follows| n84
  n354 -->|Serves| n110
  n356 -->|Serves| n110
  n357 -->|Chooses| n89
  n357 -->|In| n349
  n358 -->|Chooses| n203
  n358 -->|In| n355
  n359 -->|Serves| n110
  n359 -->|Applied by| n351
  n359 -->|Applied by| n357
  n359 -->|Applied by| n358
  n360 -->|Serves| n108
  n361 -->|Serves| n108
  n363 -->|Serves| n108
  n364 -->|Serves| n108
  n366 -->|Serves| n110
  n366 -->|Implements| n365
  n366 -->|Depends on| n437
  n366 -->|Depends on| n362
  n366 -->|Depends on| n8
  n367 -->|Implements| n377
  n367 -->|Implements| n368
  n367 -->|Depends on| n8
  n370 -->|Serves| n110
  n370 -->|Depends on| n380
  n370 -->|Depends on| n403
  n370 -->|Depends on| n9
  n370 -->|Depends on| n8
  n371 -->|Serves| n110
  n371 -->|Depends on| n370
  n371 -->|Depends on| n365
  n371 -->|Depends on| n380
  n371 -->|Depends on| n403
  n371 -->|Depends on| n339
  n371 -->|Depends on| n11
  n371 -->|Depends on| n9
  n371 -->|Depends on| n379
  n372 -->|Implements| n393
  n372 -->|Depends on| n339
  n372 -->|Depends on| n371
  n375 -->|Implements| n374
  n375 -->|Implements| n376
  n375 -->|Depends on| n15
  n375 -->|Depends on| n10
  n379 -->|Written in| n369
  n380 -->|Serves| n108
  n381 -->|Implements| n374
  n381 -->|Depends on| n16
  n381 -->|Depends on| n342
  n383 -->|Implements| n393
  n383 -->|Depends on| n340
  n383 -->|Depends on| n339
  n383 -->|Depends on| n11
  n383 -->|Depends on| n371
  n384 -->|Implements| n394
  n384 -->|Depends on| n341
  n384 -->|Depends on| n343
  n384 -->|Depends on| n339
  n384 -->|Depends on| n348
  n386 -->|Serves| n110
  n389 -->|Serves| n108
  n390 -->|Implements| n377
  n390 -->|Uses| n392
  n390 -->|Depends on| n378
  n390 -->|Depends on| n389
  n390 -->|Depends on| n8
  n390 -->|Depends on| n71
  n391 -->|Implements| n382
  n391 -->|Uses| n392
  n391 -->|Depends on| n405
  n395 -->|Serves| n110
  n395 -->|Implements| n394
  n395 -->|Implements| n396
  n395 -->|Depends on| n339
  n395 -->|Depends on| n374
  n399 -->|Implements| n398
  n399 -->|Depends on| n406
  n399 -->|Depends on| n402
  n400 -->|Serves| n110
  n400 -->|Implements| n398
  n400 -->|Implements| n401
  n402 -->|Written in| n369
  n404 -->|Serves| n110
  n404 -->|Applied by| n393
  n404 -->|Applied by| n383
  n404 -->|Applied by| n372
  n404 -->|Applied by| n382
  n404 -->|Applied by| n391
  n404 -->|Applied by| n397
  n404 -->|Applied by| n374
  n404 -->|Applied by| n376
  n404 -->|Applied by| n381
  n404 -->|Applied by| n375
  n404 -->|Applied by| n377
  n404 -->|Applied by| n390
  n404 -->|Applied by| n368
  n404 -->|Applied by| n367
  n404 -->|Applied by| n387
  n405 -->|Written in| n369
  n407 -->|Defined by| n432
  n407 -->|Read in| n60
  n407 -->|Depends on| n432
  n408 -->|Defined by| n432
  n408 -->|Read in| n60
  n408 -->|Depends on| n432
  n409 -->|Defined by| n432
  n409 -->|Read in| n60
  n409 -->|Depends on| n432
  n410 -->|Defined by| n432
  n410 -->|Read in| n60
  n410 -->|Depends on| n432
  n411 -->|Defined by| n432
  n411 -->|Read in| n60
  n411 -->|Depends on| n432
  n412 -->|Defined by| n432
  n412 -->|Read in| n60
  n412 -->|Depends on| n432
  n413 -->|Defined by| n432
  n413 -->|Read in| n60
  n413 -->|Depends on| n432
  n414 -->|Defined by| n432
  n414 -->|Read in| n60
  n414 -->|Depends on| n432
  n414 -->|Depends on| n431
  n415 -->|Defined by| n432
  n415 -->|Read in| n60
  n415 -->|Depends on| n432
  n416 -->|Defined by| n432
  n416 -->|Read in| n60
  n416 -->|Depends on| n432
  n417 -->|Defined by| n432
  n417 -->|Read in| n60
  n417 -->|Depends on| n432
  n418 -->|Defined by| n432
  n418 -->|Read in| n60
  n418 -->|Depends on| n432
  n419 -->|Defined by| n432
  n419 -->|Read in| n60
  n419 -->|Depends on| n432
  n420 -->|Defined by| n432
  n420 -->|Read in| n60
  n420 -->|Depends on| n432
  n421 -->|Defined by| n432
  n421 -->|Read in| n60
  n421 -->|Depends on| n432
  n422 -->|Defined by| n432
  n422 -->|Read in| n60
  n422 -->|Depends on| n432
  n422 -->|Depends on| n431
  n423 -->|Defined by| n432
  n423 -->|Read in| n60
  n423 -->|Depends on| n432
  n424 -->|Defined by| n432
  n424 -->|Read in| n60
  n424 -->|Depends on| n432
  n424 -->|Depends on| n8
  n425 -->|Defined by| n432
  n425 -->|Read in| n60
  n425 -->|Depends on| n432
  n426 -->|Defined by| n432
  n426 -->|Read in| n60
  n426 -->|Depends on| n432
  n427 -->|Defined by| n432
  n427 -->|Read in| n60
  n427 -->|Depends on| n432
  n428 -->|Defined by| n432
  n428 -->|Read in| n60
  n428 -->|Depends on| n432
  n429 -->|Defined by| n432
  n429 -->|Read in| n60
  n429 -->|Depends on| n432
  n429 -->|Depends on| n431
  n430 -->|Defined by| n432
  n430 -->|Read in| n60
  n430 -->|Depends on| n432
  n431 -->|Defined by| n432
  n431 -->|Read in| n60
  n431 -->|Depends on| n432
  n433 -->|Defined by| n432
  n433 -->|Read in| n60
  n433 -->|Depends on| n432
  n434 -->|Serves| n108
  n435 -->|Serves| n108
  n436 -->|Serves| n108
  n437 -->|Serves| n108
  n438 -->|Serves| n108
  n439 -->|Serves| n108
  n440 -->|Serves| n108
  n441 -->|Serves| n108
  n442 -->|Serves| n108
  n443 -->|Serves| n108
  n49 -.->|Refines| n10
  n432 -.->|Refines| n363
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
