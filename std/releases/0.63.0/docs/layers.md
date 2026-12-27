# Layers

*The graph in force on 27 December 2026, ordered by distance to the goals.*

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
    n183["Version 0.7.0<br/><small>Release</small>"]:::neutral
    n184["Version 0.8.0<br/><small>Release</small>"]:::neutral
    n185["Version 0.9.0<br/><small>Release</small>"]:::neutral
  end
  subgraph repository["Standard library · Repositories on GitHub"]
    n186["A person's access judged<br/><small>Function</small>"]:::held
    n187["What std says of a person's tokens<br/><small>Message catalog</small>"]:::neutral
    n188["The automatic merge<br/><small>Port</small>"]:::neutral
    n189["The automatic merge, by GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n190["The automatic merge, in a session of Claude Code<br/><small>Implementation</small>"]:::neutral
    n191["The branches<br/><small>Port</small>"]:::neutral
    n192["Branches kept in memory<br/><small>Function</small>"]:::held
    n193["The branches a scenario keeps<br/><small>Port</small>"]:::neutral
    n194["An environment compared with its settings<br/><small>Function</small>"]:::held
    n195["The parts of an environment<br/><small>Vocabulary</small>"]:::neutral
    n196["The artefact that keeps a shipment's evidence<br/><small>Decision</small>"]:::neutral
    n197["Git's branches<br/><small>Implementation</small>"]:::neutral
    n198["Git's command line<br/><small>Standard</small>"]:::neutral
    n199["GitHub's ways of asking a merge once it holds<br/><small>Standard</small>"]:::neutral
    n200["GitHub's pull requests, by its command line<br/><small>Implementation</small>"]:::neutral
    n201["GitHub's command line<br/><small>Implementation</small>"]:::neutral
    n202["GitHub's command line, for runs<br/><small>Implementation</small>"]:::neutral
    n203["GitHub's history of a path<br/><small>Standard</small>"]:::neutral
    n204["A site on GitHub Pages<br/><small>Standard</small>"]:::neutral
    n205["GitHub's API for pull requests<br/><small>Standard</small>"]:::neutral
    n206["GitHub's API for a repository<br/><small>Standard</small>"]:::neutral
    n207["GitHub's runs, listed and run again<br/><small>Standard</small>"]:::neutral
    n208["GitHub's runs and attestations<br/><small>Standard</small>"]:::neutral
    n209["A project's history on GitHub<br/><small>Function</small>"]:::held
    n210["A page carries its day; its history is where the repository keeps it<br/><small>Architecture decision</small>"]:::held
    n211["Where an identity is kept<br/><small>Vocabulary</small>"]:::neutral
    n212["Members compared with what the roles give<br/><small>Function</small>"]:::held
    n213["The rights a project's roles give<br/><small>Port</small>"]:::neutral
    n214["Members kept in memory<br/><small>Function</small>"]:::held
    n215["The members a scenario keeps<br/><small>Port</small>"]:::neutral
    n216["Merged by a person<br/><small>Function</small>"]:::held
    n217["Merged once it holds, unless people decided<br/><small>Function</small>"]:::held
    n218["Merged when it holds<br/><small>Function</small>"]:::held
    n219["How GitHub merges a pull request<br/><small>Vocabulary</small>"]:::neutral
    n220["How a pull request is merged<br/><small>Port</small>"]:::neutral
    n221["How a pull request merges is a strategy<br/><small>Architecture decision</small>"]:::held
    n222["Where a project is on GitHub<br/><small>Port</small>"]:::neutral
    n223["The platform of the members kept in memory<br/><small>Decision</small>"]:::neutral
    n224["The members of a platform<br/><small>Port</small>"]:::neutral
    n225["A file only its owner reads<br/><small>Standard</small>"]:::neutral
    n226["Pull requests<br/><small>Port</small>"]:::neutral
    n227["Pull requests kept in memory<br/><small>Function</small>"]:::held
    n228["The pull requests a scenario keeps<br/><small>Port</small>"]:::neutral
    n229["How long a repository is read back<br/><small>Decision</small>"]:::neutral
    n230["A repository on GitHub<br/><small>Port</small>"]:::neutral
    n231["A repository compared with its settings<br/><small>Function</small>"]:::held
    n232["A repository kept in memory<br/><small>Function</small>"]:::held
    n233["The repositories a scenario keeps<br/><small>Port</small>"]:::neutral
    n234["The parts of a repository's settings<br/><small>Vocabulary</small>"]:::neutral
    n235["A repository is set by its project's graph<br/><small>Architecture decision</small>"]:::held
    n236["The runs of a repository<br/><small>Port</small>"]:::neutral
    n237["What a run kept comes back by a pull request<br/><small>Architecture decision</small>"]:::held
    n238["Runs kept in memory<br/><small>Function</small>"]:::held
    n239["The runs a scenario keeps<br/><small>Port</small>"]:::neutral
    n240["When a token's end is near<br/><small>Decision</small>"]:::neutral
    n241["A token a file holds<br/><small>Implementation</small>"]:::neutral
    n242["Where std reads a token<br/><small>Vocabulary</small>"]:::neutral
    n243["Where a token lives<br/><small>Port</small>"]:::neutral
    n244["A person's tokens, declared and checked<br/><small>Architecture decision</small>"]:::held
  end
  subgraph running["Standard library · Running"]
    n245["A clock stopped<br/><small>Function</small>"]:::held
    n246["Serving HTTP<br/><small>Port</small>"]:::neutral
    n247["Lines kept<br/><small>Function</small>"]:::held
    n248["The lines printed<br/><small>Port</small>"]:::neutral
    n249["Printing as it goes<br/><small>Port</small>"]:::neutral
    n250["The machine's clock<br/><small>Implementation</small>"]:::neutral
    n251["The machine's timers<br/><small>Implementation</small>"]:::held
    n252["A server of Node.js<br/><small>Implementation</small>"]:::neutral
    n253["A command that keeps running asks the machine through ports<br/><small>Architecture decision</small>"]:::held
    n254["What a realization of this module says<br/><small>Message catalog</small>"]:::neutral
    n255["The instant of the scenarios<br/><small>Decision</small>"]:::neutral
    n256["A server in memory<br/><small>Function</small>"]:::held
    n257["The server asked<br/><small>Port</small>"]:::neutral
    n258["The standard output<br/><small>Implementation</small>"]:::neutral
    n259["The clock<br/><small>Port</small>"]:::neutral
    n260["Timers<br/><small>Port</small>"]:::neutral
  end
  subgraph scenarios["Standard library · Scenarios"]
    n261["What the judgement of a token is checked by<br/><small>Message catalog</small>"]:::neutral
    n262["A person's tokens judged as decided<br/><small>Scenario</small>"]:::held
    n263["Tokens as a platform answers for them<br/><small>Decision</small>"]:::neutral
    n264["Each way of merging where it is played<br/><small>Technical choice</small>"]:::held
    n265["Who calls, kept in memory<br/><small>Scenario</small>"]:::held
    n266["The project of the onboarding's scenario, compiled by the engine that plays it<br/><small>Technical choice</small>"]:::held
    n267["The device, in memory<br/><small>Scenario</small>"]:::held
    n268["Seeded draws keep their promise<br/><small>Scenario</small>"]:::held
    n269["Every way of merging is played<br/><small>Architecture decision</small>"]:::held
    n270["An environment kept in memory<br/><small>Scenario</small>"]:::held
    n271["The formats of the scenarios<br/><small>Technical choice</small>"]:::held
    n272["The scenarios' history, on GitHub<br/><small>Technical choice</small>"]:::held
    n273["A project's history on GitHub<br/><small>Scenario</small>"]:::held
    n274["How the library's scenarios run<br/><small>Architecture decision</small>"]:::held
    n275["In memory<br/><small>Technical choice</small>"]:::held
    n276["The languages read by the engine<br/><small>Scenario</small>"]:::held
    n277["A command's line read, its answer written<br/><small>Scenario</small>"]:::held
    n278["Members given as decided<br/><small>Scenario</small>"]:::held
    n279["The members of the scenarios<br/><small>Technical choice</small>"]:::held
    n280["Members kept in memory, in the scenarios<br/><small>Architecture decision</small>"]:::held
    n281["What the members' scenario decides<br/><small>Decision</small>"]:::neutral
    n282["Merged by a person, played<br/><small>Scenario</small>"]:::held
    n283["A pull request merged once it holds<br/><small>Scenario</small>"]:::held
    n284["Merged unless people decided, played<br/><small>Scenario</small>"]:::held
    n285["Merged when it holds, played<br/><small>Scenario</small>"]:::held
    n286["Merged by a person<br/><small>Environment</small>"]:::neutral
    n287["What the scenarios of merging check<br/><small>Message catalog</small>"]:::neutral
    n288["Ways of merging, played<br/><small>Decision</small>"]:::neutral
    n289["Documents without a format<br/><small>Scenario</small>"]:::held
    n290["Onboarded by role<br/><small>Scenario</small>"]:::held
    n291["What the onboarding's scenario decides<br/><small>Decision</small>"]:::neutral
    n292["What awaits the owner's act, asked<br/><small>Scenario</small>"]:::held
    n293["A version carried across the projects<br/><small>Scenario</small>"]:::held
    n294["A pull request opened<br/><small>Scenario</small>"]:::held
    n295["Read by the engine that builds<br/><small>Technical choice</small>"]:::held
    n296["A repository kept in memory<br/><small>Scenario</small>"]:::held
    n297["Running, in memory<br/><small>Scenario</small>"]:::held
    n298["A run brought back only when GitHub attests it<br/><small>Scenario</small>"]:::held
    n299["Where the scenarios' runs are brought back from<br/><small>Function</small>"]:::held
    n300["What the library's scenarios check<br/><small>Message catalog</small>"]:::neutral
    n301["A command's line, in the scenarios<br/><small>Decision</small>"]:::neutral
    n302["What the library's scenarios are given<br/><small>Decision</small>"]:::neutral
    n303["The language of the library's scenarios<br/><small>Decision</small>"]:::neutral
    n304["The onboarding of the scenarios<br/><small>Function</small>"]:::held
    n305["Where the scenarios' project is on GitHub<br/><small>Function</small>"]:::held
    n306["How the scenarios' versions are carried<br/><small>Function</small>"]:::held
    n307["How the scenarios' pull requests are opened<br/><small>Function</small>"]:::held
    n308["The scenarios' settings<br/><small>Technical choice</small>"]:::held
    n309["How the scenarios' site is made<br/><small>Function</small>"]:::held
    n310["A site made from its projects<br/><small>Scenario</small>"]:::held
    n311["Test<br/><small>Environment</small>"]:::neutral
    n312["The project the onboarding's scenario compiles<br/><small>Function</small>"]:::held
    n313["The tooling, in memory<br/><small>Scenario</small>"]:::held
    n314["Waiting on the machine<br/><small>Technical choice</small>"]:::held
    n315["Merged when it holds<br/><small>Environment</small>"]:::neutral
    n316["Merged when it holds, where it is played<br/><small>Technical choice</small>"]:::held
    n317["Without formats<br/><small>Environment</small>"]:::neutral
  end
  subgraph sdlc["Standard library · SDLC"]
    n318["Its callers identified<br/><small>Obligation</small>"]:::neutral
    n319["Its data reviewed<br/><small>Obligation</small>"]:::neutral
    n320["Its decisions applied<br/><small>Obligation</small>"]:::neutral
    n321["Its functions verified<br/><small>Obligation</small>"]:::neutral
    n322["What people decided is merged by a person<br/><small>Architecture decision</small>"]:::held
    n323["The next version<br/><small>Shipment</small>"]:::unknown
    n324["How a version is published on npm<br/><small>Decision</small>"]:::neutral
    n325["The npm workflow<br/><small>Artefact</small>"]:::unknown
    n326["On npm<br/><small>Shipment</small>"]:::unknown
    n327["Merged once it holds, unless people decided<br/><small>Technical choice</small>"]:::held
    n328["Its packages safe<br/><small>Obligation</small>"]:::neutral
    n329["How a pull request is checked on GitHub<br/><small>Decision</small>"]:::neutral
    n330["The pull requests' workflow<br/><small>Artefact</small>"]:::unknown
    n331["Its requirements held<br/><small>Obligation</small>"]:::neutral
    n332["Its rules held<br/><small>Obligation</small>"]:::neutral
    n333["The files that run it elsewhere<br/><small>Shipment</small>"]:::unknown
    n334["What it states, published<br/><small>Obligation</small>"]:::neutral
    n335["The standard library<br/><small>Artefact</small>"]:::unknown
    n336["How a version is made<br/><small>Policy</small>"]:::neutral
  end
  subgraph system["Standard library · System"]
    n337["Exit statuses that say a change waits<br/><small>Standard</small>"]:::neutral
    n338["Exit status<br/><small>Standard</small>"]:::neutral
    n339["Node.js process arguments<br/><small>Standard</small>"]:::neutral
    n340["Node.js command line and child processes<br/><small>Standard</small>"]:::neutral
    n341["Node.js character encodings<br/><small>Standard</small>"]:::neutral
    n342["Node.js events<br/><small>Standard</small>"]:::neutral
    n343["Node.js module specifiers<br/><small>Standard</small>"]:::neutral
    n344["Node.js process and console<br/><small>Standard</small>"]:::neutral
    n345["npm's command line<br/><small>Standard</small>"]:::neutral
    n346["npm's manifest<br/><small>Standard</small>"]:::neutral
    n347["POSIX signals and errors<br/><small>Standard</small>"]:::neutral
  end
  subgraph taken["Standard library · What it takes"]
    n348["Browser<br/><small>Environment</small>"]:::neutral
    n349["commands<br/><small>Package</small>"]:::neutral
    n350["What the libraries offer, taken: CommandsOnAMachine<br/><small>Technical choice</small>"]:::held
    n351["documents<br/><small>Package</small>"]:::neutral
    n352["The library judges its own build<br/><small>Architecture decision</small>"]:::held
    n353["Judged as the language says<br/><small>Technical choice</small>"]:::held
    n354["Local<br/><small>Environment</small>"]:::neutral
    n355["npm<br/><small>Package</small>"]:::neutral
    n356["What the libraries offer, taken: ThePageInABrowser<br/><small>Technical choice</small>"]:::held
    n357["What libs/npm offers, taken: PublishedFromAMachine<br/><small>Technical choice</small>"]:::unknown
    n358["Taken from the libraries<br/><small>Architecture decision</small>"]:::unknown
  end
  subgraph text["Standard library · Text"]
    n359["Positions in a file<br/><small>Standard</small>"]:::neutral
    n360["Characters that do not show<br/><small>Standard</small>"]:::neutral
    n361["JSON formatting<br/><small>Decision</small>"]:::neutral
    n362["Text file<br/><small>Standard</small>"]:::neutral
    n363["Unified differences<br/><small>Standard</small>"]:::neutral
  end
  subgraph tooling["Standard library · Tooling"]
    n364["Formats of an answer<br/><small>Port</small>"]:::neutral
    n365["Documents in JSON<br/><small>Function</small>"]:::held
    n366["A browser kept in memory<br/><small>Function</small>"]:::held
    n367["Browser script<br/><small>Port</small>"]:::neutral
    n368["The language the library's commands and tools speak in.<br/><small>Decision</small>"]:::neutral
    n369["A command's line, read<br/><small>Function</small>"]:::held
    n370["Commands, their lines read and their answers written<br/><small>Function</small>"]:::held
    n371["Commands run in the engine<br/><small>Implementation</small>"]:::neutral
    n372["Where the earlier versions are read<br/><small>Port</small>"]:::neutral
    n373["Project files<br/><small>Port</small>"]:::neutral
    n374["Files kept in memory<br/><small>Function</small>"]:::held
    n375["Files written<br/><small>Port</small>"]:::neutral
    n376["Headless browser<br/><small>Port</small>"]:::neutral
    n377["Chromium without a screen<br/><small>Decision</small>"]:::neutral
    n378["What std's exposures say of a line<br/><small>Message catalog</small>"]:::neutral
    n379["Long options<br/><small>Standard</small>"]:::neutral
    n380["The machine's files<br/><small>Implementation</small>"]:::neutral
    n381["What the machine must also have<br/><small>Port</small>"]:::neutral
    n382["Node's command line<br/><small>Implementation</small>"]:::neutral
    n383["Programs run by Node<br/><small>Implementation</small>"]:::neutral
    n384["The sources of each origin<br/><small>Port</small>"]:::neutral
    n385["Where a package comes from<br/><small>Vocabulary</small>"]:::neutral
    n386["Where a package comes from<br/><small>Port</small>"]:::neutral
    n387["What a person needs on the machine<br/><small>Port</small>"]:::neutral
    n388["Playwright's API<br/><small>Standard</small>"]:::neutral
    n389["Chromium, driven by Playwright<br/><small>Implementation</small>"]:::neutral
    n390["Playwright's browser, installed<br/><small>Implementation</small>"]:::neutral
    n391["Playwright<br/><small>Package</small>"]:::held
    n392["Commands of a program<br/><small>Port</small>"]:::neutral
    n393["Programs run<br/><small>Port</small>"]:::neutral
    n394["Programs run in memory<br/><small>Function</small>"]:::held
    n395["The programs a scenario keeps: the file it says a program writes is written when that program runs.<br/><small>Port</small>"]:::neutral
    n396["What repairs a project<br/><small>Port</small>"]:::neutral
    n397["Questions asked<br/><small>Port</small>"]:::neutral
    n398["Questions at the terminal<br/><small>Implementation</small>"]:::neutral
    n399["Questions asked in memory<br/><small>Function</small>"]:::held
    n400["The questions a scenario keeps.<br/><small>Port</small>"]:::neutral
    n401["What a question says<br/><small>Message catalog</small>"]:::neutral
    n402["The options of every command<br/><small>Decision</small>"]:::neutral
    n403["The SDLC's tooling is realized once<br/><small>Architecture decision</small>"]:::held
    n404["What the library's tools say<br/><small>Message catalog</small>"]:::neutral
    n405["The answers that say yes<br/><small>Decision</small>"]:::neutral
  end
  subgraph typescript["Standard library · TypeScript"]
    n406["List on several lines<br/><small>Syntax element</small>"]:::held
    n407["Type assertion<br/><small>Syntax element</small>"]:::held
    n408["Assignment<br/><small>Syntax element</small>"]:::held
    n409["Async function of a block<br/><small>Syntax element</small>"]:::held
    n410["Waiting<br/><small>Syntax element</small>"]:::held
    n411["Call<br/><small>Syntax element</small>"]:::held
    n412["Constant<br/><small>Syntax element</small>"]:::held
    n413["Default import<br/><small>Syntax element</small>"]:::held
    n414["Documentation comment<br/><small>Syntax element</small>"]:::held
    n415["Export<br/><small>Syntax element</small>"]:::held
    n416["Condition<br/><small>Syntax element</small>"]:::held
    n417["List on one line<br/><small>Syntax element</small>"]:::held
    n418["Comment<br/><small>Syntax element</small>"]:::held
    n419["Property access<br/><small>Syntax element</small>"]:::held
    n420["Title of a module<br/><small>Syntax element</small>"]:::held
    n421["Import of names<br/><small>Syntax element</small>"]:::held
    n422["Object on several lines<br/><small>Syntax element</small>"]:::held
    n423["Object<br/><small>Syntax element</small>"]:::held
    n424["Object type<br/><small>Syntax element</small>"]:::held
    n425["Optional property access<br/><small>Syntax element</small>"]:::held
    n426["Optional property of a type<br/><small>Syntax element</small>"]:::held
    n427["Group<br/><small>Syntax element</small>"]:::held
    n428["Property<br/><small>Syntax element</small>"]:::held
    n429["Strict inequality<br/><small>Syntax element</small>"]:::held
    n430["Text<br/><small>Syntax element</small>"]:::held
    n431["The syntax of the programs written in TypeScript<br/><small>Standard</small>"]:::neutral
    n432["Union type<br/><small>Syntax element</small>"]:::held
  end
  subgraph web["Standard library · Web"]
    n433["CSSOM View<br/><small>Standard</small>"]:::neutral
    n434["HTTP<br/><small>Standard</small>"]:::neutral
    n435["Media Queries Level 5<br/><small>Standard</small>"]:::neutral
    n436["Media types<br/><small>Standard</small>"]:::neutral
    n437["Screen Wake Lock API<br/><small>Standard</small>"]:::neutral
    n438["Server-sent events<br/><small>Standard</small>"]:::neutral
    n439["UI events<br/><small>Standard</small>"]:::neutral
    n440["URI<br/><small>Standard</small>"]:::neutral
    n441["Web Audio API<br/><small>Standard</small>"]:::neutral
    n442["Web Speech API<br/><small>Standard</small>"]:::neutral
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
  n17 -->|Applied by| n397
  n17 -->|Applied by| n45
  n18 -->|Serves| n107
  n18 -->|Part of| n22
  n18 -->|For| n6
  n18 -->|Depends on| n19
  n18 -->|Depends on| n236
  n18 -->|Depends on| n45
  n18 -->|Depends on| n21
  n18 -->|Depends on| n338
  n18 -->|Depends on| n8
  n18 -->|Depends on| n10
  n18 -->|Depends on| n347
  n20 -->|Serves| n107
  n20 -->|Applied by| n22
  n20 -->|Applied by| n28
  n20 -->|Applied by| n24
  n20 -->|Applied by| n29
  n20 -->|Applied by| n81
  n21 -->|Written in| n368
  n22 -->|Depends on| n392
  n23 -->|Serves| n107
  n23 -->|Part of| n22
  n23 -->|For| n6
  n23 -->|Depends on| n32
  n23 -->|Depends on| n373
  n23 -->|Depends on| n393
  n23 -->|Depends on| n204
  n23 -->|Depends on| n21
  n23 -->|Depends on| n338
  n23 -->|Depends on| n347
  n23 -->|Depends on| n10
  n23 -->|Depends on| n11
  n23 -->|Depends on| n8
  n24 -->|Serves| n107
  n24 -->|Part of| n22
  n24 -->|For| n6
  n24 -->|Depends on| n31
  n24 -->|Depends on| n191
  n24 -->|Depends on| n226
  n24 -->|Depends on| n21
  n24 -->|Depends on| n338
  n24 -->|Depends on| n8
  n24 -->|Depends on| n347
  n24 -->|Depends on| n10
  n24 -->|Depends on| n11
  n25 -->|Serves| n107
  n25 -->|Part of| n22
  n25 -->|For| n6
  n25 -->|Depends on| n27
  n25 -->|Depends on| n30
  n25 -->|Depends on| n50
  n25 -->|Depends on| n393
  n25 -->|Depends on| n45
  n25 -->|Depends on| n397
  n25 -->|Depends on| n21
  n25 -->|Depends on| n338
  n25 -->|Depends on| n337
  n25 -->|Depends on| n347
  n25 -->|Depends on| n10
  n25 -->|Depends on| n11
  n26 -->|Serves| n107
  n26 -->|Applied by| n25
  n26 -->|Applied by| n27
  n28 -->|Serves| n107
  n28 -->|Part of| n22
  n28 -->|For| n6
  n28 -->|Depends on| n31
  n28 -->|Depends on| n191
  n28 -->|Depends on| n226
  n28 -->|Depends on| n220
  n28 -->|Depends on| n21
  n28 -->|Depends on| n338
  n28 -->|Depends on| n8
  n28 -->|Depends on| n347
  n28 -->|Depends on| n10
  n29 -->|Serves| n107
  n29 -->|Part of| n22
  n29 -->|For| n6
  n29 -->|Depends on| n30
  n29 -->|Depends on| n373
  n29 -->|Depends on| n393
  n29 -->|Depends on| n21
  n29 -->|Depends on| n338
  n29 -->|Depends on| n9
  n29 -->|Depends on| n347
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
  n39 -->|Written in| n368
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
  n89 -->|Depends on| n439
  n90 -->|Implements| n98
  n91 -->|Implements| n102
  n91 -->|Depends on| n67
  n91 -->|Depends on| n442
  n92 -->|Implements| n99
  n92 -->|Depends on| n437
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
  n183 -->|Serves| n108
  n183 -->|Serves| n109
  n183 -->|Serves| n110
  n183 -->|Serves| n111
  n184 -->|Serves| n108
  n184 -->|Serves| n109
  n184 -->|Serves| n110
  n184 -->|Serves| n111
  n184 -->|Serves| n112
  n185 -->|Serves| n108
  n185 -->|Serves| n109
  n185 -->|Serves| n110
  n185 -->|Serves| n111
  n185 -->|Serves| n112
  n186 -->|Serves| n110
  n186 -->|Depends on| n240
  n186 -->|Depends on| n8
  n186 -->|Depends on| n187
  n187 -->|Written in| n368
  n189 -->|Implements| n188
  n189 -->|Depends on| n199
  n189 -->|Depends on| n206
  n189 -->|Depends on| n219
  n189 -->|Depends on| n340
  n189 -->|Depends on| n342
  n189 -->|Depends on| n338
  n190 -->|Implements| n188
  n190 -->|Depends on| n199
  n190 -->|Depends on| n206
  n190 -->|Depends on| n205
  n190 -->|Depends on| n340
  n190 -->|Depends on| n342
  n190 -->|Depends on| n338
  n190 -->|Depends on| n10
  n192 -->|Serves| n110
  n192 -->|Implements| n191
  n192 -->|Implements| n193
  n194 -->|Serves| n110
  n194 -->|Depends on| n195
  n195 -->|Serves| n110
  n197 -->|Implements| n191
  n197 -->|Depends on| n198
  n197 -->|Depends on| n340
  n197 -->|Depends on| n342
  n197 -->|Depends on| n338
  n197 -->|Depends on| n10
  n197 -->|Depends on| n362
  n198 -->|Serves| n108
  n199 -->|Serves| n108
  n200 -->|Implements| n226
  n200 -->|Depends on| n206
  n200 -->|Depends on| n205
  n200 -->|Depends on| n340
  n200 -->|Depends on| n342
  n200 -->|Depends on| n338
  n200 -->|Depends on| n10
  n200 -->|Depends on| n11
  n200 -->|Depends on| n188
  n201 -->|Implements| n230
  n201 -->|Depends on| n206
  n201 -->|Depends on| n231
  n201 -->|Depends on| n229
  n201 -->|Depends on| n71
  n201 -->|Depends on| n340
  n201 -->|Depends on| n342
  n201 -->|Depends on| n338
  n201 -->|Depends on| n219
  n201 -->|Depends on| n8
  n201 -->|Depends on| n10
  n201 -->|Depends on| n11
  n202 -->|Implements| n236
  n202 -->|Depends on| n208
  n202 -->|Depends on| n207
  n202 -->|Depends on| n196
  n202 -->|Depends on| n16
  n202 -->|Depends on| n340
  n202 -->|Depends on| n342
  n202 -->|Depends on| n338
  n202 -->|Depends on| n341
  n202 -->|Depends on| n10
  n203 -->|Serves| n108
  n204 -->|Serves| n108
  n205 -->|Serves| n108
  n206 -->|Serves| n108
  n207 -->|Serves| n108
  n208 -->|Serves| n108
  n209 -->|Serves| n110
  n209 -->|Implements| n372
  n209 -->|Depends on| n222
  n209 -->|Depends on| n203
  n210 -->|Serves| n110
  n210 -->|Applied by| n372
  n210 -->|Applied by| n222
  n210 -->|Applied by| n209
  n211 -->|Serves| n110
  n212 -->|Serves| n110
  n214 -->|Serves| n110
  n214 -->|Implements| n224
  n214 -->|Implements| n215
  n214 -->|Depends on| n223
  n216 -->|Serves| n110
  n216 -->|Implements| n220
  n217 -->|Serves| n110
  n217 -->|Implements| n220
  n217 -->|Depends on| n8
  n218 -->|Serves| n110
  n218 -->|Implements| n220
  n219 -->|Serves| n108
  n221 -->|Serves| n110
  n221 -->|Applied by| n220
  n221 -->|Applied by| n216
  n221 -->|Applied by| n218
  n221 -->|Applied by| n217
  n225 -->|Serves| n108
  n227 -->|Serves| n110
  n227 -->|Implements| n226
  n227 -->|Implements| n228
  n227 -->|Depends on| n206
  n227 -->|Depends on| n205
  n227 -->|Depends on| n10
  n231 -->|Serves| n110
  n231 -->|Depends on| n234
  n232 -->|Serves| n110
  n232 -->|Implements| n230
  n232 -->|Implements| n233
  n234 -->|Serves| n110
  n235 -->|Serves| n110
  n235 -->|Applied by| n219
  n235 -->|Applied by| n234
  n235 -->|Applied by| n231
  n235 -->|Applied by| n195
  n235 -->|Applied by| n194
  n235 -->|Applied by| n211
  n235 -->|Applied by| n230
  n235 -->|Applied by| n201
  n235 -->|Applied by| n233
  n235 -->|Applied by| n232
  n237 -->|Serves| n110
  n237 -->|Applied by| n196
  n237 -->|Applied by| n236
  n237 -->|Applied by| n202
  n237 -->|Applied by| n239
  n237 -->|Applied by| n238
  n238 -->|Serves| n110
  n238 -->|Implements| n236
  n238 -->|Implements| n239
  n241 -->|Implements| n243
  n241 -->|Depends on| n242
  n241 -->|Depends on| n225
  n241 -->|Depends on| n341
  n241 -->|Depends on| n8
  n241 -->|Depends on| n187
  n242 -->|Serves| n110
  n244 -->|Serves| n110
  n244 -->|Applied by| n241
  n244 -->|Applied by| n186
  n244 -->|Applied by| n243
  n244 -->|Applied by| n213
  n244 -->|Applied by| n387
  n245 -->|Serves| n110
  n245 -->|Implements| n259
  n245 -->|Depends on| n255
  n247 -->|Serves| n110
  n247 -->|Implements| n249
  n247 -->|Implements| n248
  n250 -->|Implements| n259
  n251 -->|Implements| n260
  n252 -->|Implements| n246
  n253 -->|Serves| n110
  n253 -->|Applied by| n259
  n253 -->|Applied by| n260
  n253 -->|Applied by| n246
  n253 -->|Applied by| n249
  n253 -->|Applied by| n250
  n253 -->|Applied by| n251
  n253 -->|Applied by| n252
  n253 -->|Applied by| n258
  n253 -->|Applied by| n245
  n253 -->|Applied by| n256
  n253 -->|Applied by| n247
  n254 -->|Written in| n368
  n256 -->|Serves| n110
  n256 -->|Implements| n246
  n256 -->|Implements| n257
  n256 -->|Depends on| n342
  n256 -->|Depends on| n434
  n256 -->|Depends on| n10
  n256 -->|Depends on| n254
  n258 -->|Implements| n249
  n261 -->|Written in| n368
  n262 -->|Verifies| n186
  n262 -->|In| n311
  n262 -->|Depends on| n186
  n262 -->|Depends on| n263
  n262 -->|Depends on| n261
  n264 -->|Chooses| n216
  n264 -->|In| n286
  n264 -->|Follows| n84
  n264 -->|Serves| n110
  n265 -->|Verifies| n2
  n265 -->|In| n311
  n265 -->|Depends on| n5
  n265 -->|Depends on| n302
  n265 -->|Depends on| n300
  n266 -->|Chooses| n44
  n266 -->|In| n311
  n266 -->|Follows| n79
  n266 -->|Serves| n110
  n267 -->|Verifies| n96
  n267 -->|Verifies| n105
  n267 -->|Verifies| n86
  n267 -->|Verifies| n95
  n267 -->|In| n311
  n267 -->|Depends on| n98
  n267 -->|Depends on| n102
  n267 -->|Depends on| n101
  n267 -->|Depends on| n99
  n267 -->|Depends on| n100
  n267 -->|Depends on| n85
  n267 -->|Depends on| n104
  n267 -->|Depends on| n302
  n267 -->|Depends on| n8
  n267 -->|Depends on| n300
  n268 -->|Verifies| n15
  n268 -->|In| n311
  n268 -->|Depends on| n15
  n268 -->|Depends on| n302
  n268 -->|Depends on| n8
  n268 -->|Depends on| n300
  n269 -->|Serves| n110
  n269 -->|Applied by| n264
  n269 -->|Applied by| n316
  n270 -->|Verifies| n232
  n270 -->|Verifies| n194
  n270 -->|In| n311
  n270 -->|Depends on| n230
  n270 -->|Depends on| n233
  n270 -->|Depends on| n194
  n270 -->|Depends on| n302
  n270 -->|Depends on| n300
  n270 -->|Depends on| n8
  n271 -->|Chooses| n365
  n271 -->|In| n311
  n271 -->|Follows| n82
  n271 -->|Serves| n110
  n272 -->|Chooses| n209
  n272 -->|In| n311
  n272 -->|Follows| n82
  n272 -->|Serves| n110
  n273 -->|Verifies| n209
  n273 -->|Verifies| n305
  n273 -->|In| n311
  n273 -->|Depends on| n372
  n273 -->|Depends on| n302
  n273 -->|Depends on| n300
  n274 -->|Serves| n110
  n274 -->|Applied by| n275
  n274 -->|Applied by| n314
  n274 -->|Applied by| n308
  n274 -->|Applied by| n295
  n274 -->|Applied by| n271
  n274 -->|Applied by| n272
  n274 -->|Applied by| n266
  n275 -->|Chooses| n96
  n275 -->|Chooses| n105
  n275 -->|Chooses| n86
  n275 -->|Chooses| n95
  n275 -->|Chooses| n374
  n275 -->|Chooses| n366
  n275 -->|Chooses| n232
  n275 -->|Chooses| n192
  n275 -->|Chooses| n227
  n275 -->|Chooses| n394
  n275 -->|Chooses| n245
  n275 -->|Chooses| n256
  n275 -->|Chooses| n247
  n275 -->|Chooses| n238
  n275 -->|Chooses| n40
  n275 -->|Chooses| n2
  n275 -->|Chooses| n217
  n275 -->|Chooses| n399
  n275 -->|In| n311
  n275 -->|Follows| n84
  n275 -->|Serves| n110
  n276 -->|Verifies| n48
  n276 -->|In| n311
  n276 -->|Depends on| n43
  n276 -->|Depends on| n58
  n276 -->|Depends on| n57
  n276 -->|Depends on| n60
  n276 -->|Depends on| n8
  n276 -->|Depends on| n302
  n276 -->|Depends on| n300
  n277 -->|Verifies| n370
  n277 -->|Verifies| n369
  n277 -->|Verifies| n365
  n277 -->|In| n311
  n277 -->|Depends on| n370
  n277 -->|Depends on| n369
  n277 -->|Depends on| n301
  n277 -->|Depends on| n361
  n277 -->|Depends on| n379
  n277 -->|Depends on| n402
  n277 -->|Depends on| n338
  n277 -->|Depends on| n378
  n277 -->|Depends on| n300
  n277 -->|Depends on| n8
  n278 -->|Verifies| n212
  n278 -->|Verifies| n214
  n278 -->|In| n311
  n278 -->|Depends on| n224
  n278 -->|Depends on| n215
  n278 -->|Depends on| n212
  n278 -->|Depends on| n281
  n278 -->|Depends on| n300
  n278 -->|Depends on| n8
  n279 -->|Chooses| n214
  n279 -->|In| n311
  n279 -->|Follows| n82
  n279 -->|Serves| n110
  n280 -->|Serves| n110
  n280 -->|Applied by| n279
  n282 -->|Verifies| n216
  n282 -->|In| n286
  n282 -->|Depends on| n220
  n282 -->|Depends on| n288
  n282 -->|Depends on| n287
  n283 -->|Verifies| n24
  n283 -->|Verifies| n28
  n283 -->|Verifies| n192
  n283 -->|Verifies| n227
  n283 -->|Verifies| n307
  n283 -->|In| n311
  n283 -->|Depends on| n28
  n283 -->|Depends on| n24
  n283 -->|Depends on| n193
  n283 -->|Depends on| n228
  n283 -->|Depends on| n226
  n283 -->|Depends on| n302
  n283 -->|Depends on| n21
  n283 -->|Depends on| n300
  n283 -->|Depends on| n8
  n283 -->|Depends on| n338
  n284 -->|Verifies| n217
  n284 -->|In| n311
  n284 -->|Depends on| n220
  n284 -->|Depends on| n288
  n284 -->|Depends on| n287
  n285 -->|Verifies| n218
  n285 -->|In| n315
  n285 -->|Depends on| n220
  n285 -->|Depends on| n288
  n285 -->|Depends on| n287
  n287 -->|Written in| n303
  n289 -->|Verifies| n370
  n289 -->|Verifies| n369
  n289 -->|In| n317
  n289 -->|Depends on| n370
  n289 -->|Depends on| n301
  n289 -->|Depends on| n338
  n289 -->|Depends on| n378
  n289 -->|Depends on| n300
  n290 -->|Verifies| n25
  n290 -->|Verifies| n304
  n290 -->|Verifies| n312
  n290 -->|Verifies| n44
  n290 -->|Verifies| n394
  n290 -->|In| n311
  n290 -->|Depends on| n25
  n290 -->|Depends on| n395
  n290 -->|Depends on| n291
  n290 -->|Depends on| n302
  n290 -->|Depends on| n21
  n290 -->|Depends on| n300
  n290 -->|Depends on| n338
  n290 -->|Depends on| n337
  n290 -->|Depends on| n347
  n290 -->|Depends on| n10
  n290 -->|Depends on| n8
  n292 -->|Verifies| n25
  n292 -->|Verifies| n399
  n292 -->|Verifies| n40
  n292 -->|Verifies| n312
  n292 -->|Verifies| n44
  n292 -->|In| n311
  n292 -->|Depends on| n25
  n292 -->|Depends on| n400
  n292 -->|Depends on| n42
  n292 -->|Depends on| n291
  n292 -->|Depends on| n21
  n292 -->|Depends on| n300
  n292 -->|Depends on| n8
  n293 -->|Verifies| n29
  n293 -->|Verifies| n394
  n293 -->|Verifies| n306
  n293 -->|In| n311
  n293 -->|Depends on| n29
  n293 -->|Depends on| n373
  n293 -->|Depends on| n395
  n293 -->|Depends on| n302
  n293 -->|Depends on| n21
  n293 -->|Depends on| n300
  n293 -->|Depends on| n8
  n293 -->|Depends on| n9
  n293 -->|Depends on| n338
  n294 -->|Verifies| n28
  n294 -->|Verifies| n192
  n294 -->|Verifies| n227
  n294 -->|Verifies| n307
  n294 -->|In| n311
  n294 -->|Depends on| n28
  n294 -->|Depends on| n193
  n294 -->|Depends on| n228
  n294 -->|Depends on| n302
  n294 -->|Depends on| n21
  n294 -->|Depends on| n300
  n294 -->|Depends on| n8
  n294 -->|Depends on| n338
  n295 -->|Chooses| n48
  n295 -->|In| n311
  n295 -->|Follows| n79
  n295 -->|Serves| n110
  n296 -->|Verifies| n232
  n296 -->|Verifies| n231
  n296 -->|In| n311
  n296 -->|Depends on| n230
  n296 -->|Depends on| n233
  n296 -->|Depends on| n231
  n296 -->|Depends on| n302
  n296 -->|Depends on| n300
  n296 -->|Depends on| n8
  n297 -->|Verifies| n245
  n297 -->|Verifies| n256
  n297 -->|Verifies| n247
  n297 -->|Verifies| n251
  n297 -->|In| n311
  n297 -->|Depends on| n259
  n297 -->|Depends on| n255
  n297 -->|Depends on| n246
  n297 -->|Depends on| n257
  n297 -->|Depends on| n260
  n297 -->|Depends on| n249
  n297 -->|Depends on| n248
  n297 -->|Depends on| n342
  n297 -->|Depends on| n10
  n297 -->|Depends on| n302
  n297 -->|Depends on| n300
  n298 -->|Verifies| n18
  n298 -->|Verifies| n238
  n298 -->|Verifies| n40
  n298 -->|Verifies| n299
  n298 -->|In| n311
  n298 -->|Depends on| n18
  n298 -->|Depends on| n239
  n298 -->|Depends on| n42
  n298 -->|Depends on| n302
  n298 -->|Depends on| n21
  n298 -->|Depends on| n300
  n298 -->|Depends on| n8
  n298 -->|Depends on| n10
  n298 -->|Depends on| n338
  n298 -->|Depends on| n347
  n299 -->|Serves| n110
  n299 -->|Implements| n19
  n299 -->|Depends on| n302
  n300 -->|Written in| n303
  n304 -->|Serves| n110
  n304 -->|Implements| n27
  n304 -->|Depends on| n291
  n305 -->|Serves| n110
  n305 -->|Implements| n222
  n305 -->|Depends on| n302
  n306 -->|Serves| n110
  n306 -->|Implements| n30
  n306 -->|Depends on| n302
  n307 -->|Serves| n110
  n307 -->|Implements| n31
  n307 -->|Depends on| n302
  n308 -->|Chooses| n307
  n308 -->|Chooses| n306
  n308 -->|Chooses| n299
  n308 -->|Chooses| n309
  n308 -->|Chooses| n305
  n308 -->|Chooses| n304
  n308 -->|Chooses| n312
  n308 -->|In| n311
  n308 -->|Follows| n84
  n308 -->|Serves| n110
  n309 -->|Serves| n110
  n309 -->|Implements| n32
  n309 -->|Depends on| n302
  n310 -->|Verifies| n23
  n310 -->|Verifies| n394
  n310 -->|Verifies| n374
  n310 -->|Verifies| n309
  n310 -->|In| n311
  n310 -->|Depends on| n23
  n310 -->|Depends on| n373
  n310 -->|Depends on| n375
  n310 -->|Depends on| n395
  n310 -->|Depends on| n302
  n310 -->|Depends on| n21
  n310 -->|Depends on| n300
  n310 -->|Depends on| n338
  n312 -->|Serves| n110
  n312 -->|Implements| n47
  n312 -->|Depends on| n291
  n313 -->|Verifies| n374
  n313 -->|Verifies| n366
  n313 -->|In| n311
  n313 -->|Depends on| n373
  n313 -->|Depends on| n375
  n313 -->|Depends on| n376
  n313 -->|Depends on| n367
  n313 -->|Depends on| n302
  n313 -->|Depends on| n300
  n313 -->|Depends on| n10
  n313 -->|Depends on| n8
  n314 -->|Chooses| n251
  n314 -->|In| n311
  n314 -->|Follows| n79
  n314 -->|Serves| n110
  n316 -->|Chooses| n218
  n316 -->|In| n315
  n316 -->|Follows| n84
  n316 -->|Serves| n110
  n318 -->|Serves| n113
  n319 -->|Serves| n113
  n320 -->|Serves| n113
  n321 -->|Serves| n113
  n322 -->|Serves| n113
  n322 -->|Applied by| n327
  n323 -->|Ships| n335
  n323 -->|Follows the policy| n336
  n325 -->|Runs elsewhere| n326
  n325 -->|Its writer's settings| n324
  n326 -->|Ships| n335
  n326 -->|Programs assembled for| n354
  n327 -->|Chooses| n217
  n327 -->|In| n354
  n327 -->|Follows| n84
  n328 -->|Serves| n113
  n330 -->|Runs elsewhere| n323
  n330 -->|Its writer's settings| n329
  n331 -->|Serves| n113
  n332 -->|Serves| n113
  n333 -->|Ships| n330
  n333 -->|Ships| n325
  n334 -->|Serves| n113
  n336 -->|Its obligations| n321
  n336 -->|Its obligations| n331
  n336 -->|Its obligations| n320
  n336 -->|Its obligations| n332
  n336 -->|Its obligations| n328
  n336 -->|Its obligations| n318
  n336 -->|Its obligations| n319
  n336 -->|Its obligations| n334
  n337 -->|Serves| n108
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
  n349 -->|Serves| n110
  n350 -->|Chooses| n365
  n350 -->|Chooses| n371
  n350 -->|Chooses| n46
  n350 -->|Chooses| n380
  n350 -->|Chooses| n250
  n350 -->|Chooses| n251
  n350 -->|Chooses| n252
  n350 -->|Chooses| n258
  n350 -->|Chooses| n48
  n350 -->|In| n354
  n351 -->|Serves| n110
  n352 -->|Serves| n110
  n352 -->|Applied by| n353
  n353 -->|In| n311
  n353 -->|Follows| n84
  n353 -->|Serves| n110
  n355 -->|Serves| n110
  n356 -->|Chooses| n89
  n356 -->|In| n348
  n357 -->|Chooses| n202
  n357 -->|In| n354
  n358 -->|Serves| n110
  n358 -->|Applied by| n350
  n358 -->|Applied by| n356
  n358 -->|Applied by| n357
  n359 -->|Serves| n108
  n360 -->|Serves| n108
  n362 -->|Serves| n108
  n363 -->|Serves| n108
  n365 -->|Serves| n110
  n365 -->|Implements| n364
  n365 -->|Depends on| n436
  n365 -->|Depends on| n361
  n365 -->|Depends on| n8
  n366 -->|Implements| n376
  n366 -->|Implements| n367
  n366 -->|Depends on| n8
  n369 -->|Serves| n110
  n369 -->|Depends on| n379
  n369 -->|Depends on| n402
  n369 -->|Depends on| n9
  n369 -->|Depends on| n8
  n370 -->|Serves| n110
  n370 -->|Depends on| n369
  n370 -->|Depends on| n364
  n370 -->|Depends on| n379
  n370 -->|Depends on| n402
  n370 -->|Depends on| n338
  n370 -->|Depends on| n11
  n370 -->|Depends on| n9
  n370 -->|Depends on| n378
  n371 -->|Implements| n392
  n371 -->|Depends on| n338
  n371 -->|Depends on| n370
  n374 -->|Implements| n373
  n374 -->|Implements| n375
  n374 -->|Depends on| n15
  n374 -->|Depends on| n10
  n378 -->|Written in| n368
  n379 -->|Serves| n108
  n380 -->|Implements| n373
  n380 -->|Depends on| n16
  n380 -->|Depends on| n341
  n382 -->|Implements| n392
  n382 -->|Depends on| n339
  n382 -->|Depends on| n338
  n382 -->|Depends on| n11
  n382 -->|Depends on| n370
  n383 -->|Implements| n393
  n383 -->|Depends on| n340
  n383 -->|Depends on| n342
  n383 -->|Depends on| n338
  n383 -->|Depends on| n347
  n385 -->|Serves| n110
  n388 -->|Serves| n108
  n389 -->|Implements| n376
  n389 -->|Uses| n391
  n389 -->|Depends on| n377
  n389 -->|Depends on| n388
  n389 -->|Depends on| n8
  n389 -->|Depends on| n71
  n390 -->|Implements| n381
  n390 -->|Uses| n391
  n390 -->|Depends on| n404
  n394 -->|Serves| n110
  n394 -->|Implements| n393
  n394 -->|Implements| n395
  n394 -->|Depends on| n338
  n394 -->|Depends on| n373
  n398 -->|Implements| n397
  n398 -->|Depends on| n405
  n398 -->|Depends on| n401
  n399 -->|Serves| n110
  n399 -->|Implements| n397
  n399 -->|Implements| n400
  n401 -->|Written in| n368
  n403 -->|Serves| n110
  n403 -->|Applied by| n392
  n403 -->|Applied by| n382
  n403 -->|Applied by| n371
  n403 -->|Applied by| n381
  n403 -->|Applied by| n390
  n403 -->|Applied by| n396
  n403 -->|Applied by| n373
  n403 -->|Applied by| n375
  n403 -->|Applied by| n380
  n403 -->|Applied by| n374
  n403 -->|Applied by| n376
  n403 -->|Applied by| n389
  n403 -->|Applied by| n367
  n403 -->|Applied by| n366
  n403 -->|Applied by| n386
  n404 -->|Written in| n368
  n406 -->|Defined by| n431
  n406 -->|Read in| n60
  n406 -->|Depends on| n431
  n407 -->|Defined by| n431
  n407 -->|Read in| n60
  n407 -->|Depends on| n431
  n408 -->|Defined by| n431
  n408 -->|Read in| n60
  n408 -->|Depends on| n431
  n409 -->|Defined by| n431
  n409 -->|Read in| n60
  n409 -->|Depends on| n431
  n410 -->|Defined by| n431
  n410 -->|Read in| n60
  n410 -->|Depends on| n431
  n411 -->|Defined by| n431
  n411 -->|Read in| n60
  n411 -->|Depends on| n431
  n412 -->|Defined by| n431
  n412 -->|Read in| n60
  n412 -->|Depends on| n431
  n413 -->|Defined by| n431
  n413 -->|Read in| n60
  n413 -->|Depends on| n431
  n413 -->|Depends on| n430
  n414 -->|Defined by| n431
  n414 -->|Read in| n60
  n414 -->|Depends on| n431
  n415 -->|Defined by| n431
  n415 -->|Read in| n60
  n415 -->|Depends on| n431
  n416 -->|Defined by| n431
  n416 -->|Read in| n60
  n416 -->|Depends on| n431
  n417 -->|Defined by| n431
  n417 -->|Read in| n60
  n417 -->|Depends on| n431
  n418 -->|Defined by| n431
  n418 -->|Read in| n60
  n418 -->|Depends on| n431
  n419 -->|Defined by| n431
  n419 -->|Read in| n60
  n419 -->|Depends on| n431
  n420 -->|Defined by| n431
  n420 -->|Read in| n60
  n420 -->|Depends on| n431
  n421 -->|Defined by| n431
  n421 -->|Read in| n60
  n421 -->|Depends on| n431
  n421 -->|Depends on| n430
  n422 -->|Defined by| n431
  n422 -->|Read in| n60
  n422 -->|Depends on| n431
  n423 -->|Defined by| n431
  n423 -->|Read in| n60
  n423 -->|Depends on| n431
  n423 -->|Depends on| n8
  n424 -->|Defined by| n431
  n424 -->|Read in| n60
  n424 -->|Depends on| n431
  n425 -->|Defined by| n431
  n425 -->|Read in| n60
  n425 -->|Depends on| n431
  n426 -->|Defined by| n431
  n426 -->|Read in| n60
  n426 -->|Depends on| n431
  n427 -->|Defined by| n431
  n427 -->|Read in| n60
  n427 -->|Depends on| n431
  n428 -->|Defined by| n431
  n428 -->|Read in| n60
  n428 -->|Depends on| n431
  n428 -->|Depends on| n430
  n429 -->|Defined by| n431
  n429 -->|Read in| n60
  n429 -->|Depends on| n431
  n430 -->|Defined by| n431
  n430 -->|Read in| n60
  n430 -->|Depends on| n431
  n432 -->|Defined by| n431
  n432 -->|Read in| n60
  n432 -->|Depends on| n431
  n433 -->|Serves| n108
  n434 -->|Serves| n108
  n435 -->|Serves| n108
  n436 -->|Serves| n108
  n437 -->|Serves| n108
  n438 -->|Serves| n108
  n439 -->|Serves| n108
  n440 -->|Serves| n108
  n441 -->|Serves| n108
  n442 -->|Serves| n108
  n49 -.->|Refines| n10
  n431 -.->|Refines| n362
  classDef held fill:#e1f1e7,stroke:#26734a,color:#17202a
  classDef blocked fill:#fbf0d9,stroke:#9a6200,color:#17202a
  classDef violated fill:#f9e3e1,stroke:#ad2a22,color:#17202a
  classDef unknown fill:#e9edf0,stroke:#65707c,color:#17202a
  classDef neutral fill:#ffffff,stroke:#5a6672,color:#17202a
  style n1 stroke-dasharray:4 3
```

*Each rank is one edge further from a goal than the rank above it. The nodes connected to no goal are at the very bottom.*
