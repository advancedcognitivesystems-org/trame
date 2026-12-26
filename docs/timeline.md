# Timeline

*What comes into force, stops or reaches its deadline, around 26 December 2026.*

```mermaid
gantt
  dateFormat YYYY-MM-DD
  axisFormat %d.%m
  title Around 26 December 2026
  section D2, decided on 4 and 5 December  the repository's site is published on GitHub Pages by its workflow (SiteWorkflow)
    In force : 2026-12-05, 2027-01-25
  section C7  libs/access is a project of the repository, carried after the libraries it imports
    In force : 2026-12-07, 2027-01-25
  section C7  libs/access is a project of the repository, whose graph the site exports
    In force : 2026-12-07, 2027-01-25
  section C7  libs/access is a project of the repository; its check is required on each pull request
    In force : 2026-12-07, 2027-01-25
  section C4  libs/signatures is a project of the repository, carried after the libraries it imports
    In force : 2026-12-10, 2027-01-25
  section C4  libs/signatures is a project of the repository, whose graph the site exports
    In force : 2026-12-10, 2027-01-25
  section C4  libs/signatures is a project of the repository; its check is required on each pull request
    In force : 2026-12-10, 2027-01-25
  section Trame in public  libs/npm is a project of the repository, carried after the libraries it imports
    In force : 2026-12-16, 2027-01-25
  section The pull requests' workflow installs nothing besides
    In force : 2026-12-18, 2027-01-25
  section The workflow that publishes on npm installs nothing besides
    In force : 2026-12-18, 2027-01-25
  section Trame reads Poselia  its scenarios compile it
    In force : 2026-12-18, 2027-01-25
  section Trame reads the application of its scenarios, its own
    In force : 2026-12-18, 2027-01-25
  section libs/npm's check required
    In force : 2026-12-19, 2027-01-25
  section Poselia's check no longer required
    In force : 2026-12-19, 2027-01-25
  section The site's workflow installs nothing of Poselia's
    In force : 2026-12-19, 2027-01-25
  section Trame moved to an organization
    In force : 2026-12-19, 2027-01-25
  section libs/github joins the repository's projects
    In force : 2026-12-26, 2027-01-25
  section libs/github's check, required
    In force : 2026-12-26, 2027-01-25
  section The workflows' shipments, named as nodes
    In force : 2026-12-26, 2027-01-25
  section Date of the graph
    26 December 2026 : milestone, 2026-12-26, 0d
```

*The bars are the periods of validity, and the marks are the deadlines and reviews. The line marks the date of the graph.*
