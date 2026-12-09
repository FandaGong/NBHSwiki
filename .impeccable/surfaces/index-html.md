---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["electives.html","hsc.html","clubs.html","study.html","events.html","faq.html"]
---

# Normanhurst Wiki (all pages)

Scope: every page (index, electives, hsc, clubs, study, events, faq) plus shared header/footer in assets/site.js. Visitor mode: Read (guide pages), Operate (HSC calculator, club filters, bell times).

Audience and job: current NBHS students looking something up on a phone between classes or planning on a laptop. Success: answer found fast, and trusted. Must stay visibly unofficial (no crest, no school branding).

## Direction contract

THESIS: The wiki is a Material 3 app, built to the spec rather than in its spirit: every atom is a named M3 component (navigation rail/drawer, top app bar, search bar, filter chips, segmented buttons, outlined cards, lists, buttons, state layers). It refuses the old navy-gradient hero-and-card-grid site.

OWN-WORLD: M3 scheme generated with material-color-utilities from Material Red 900 (#B71C1C), fidelity primary; secondary and neutrals pulled to near-black (chroma 6 / 2) so the scheme reads red and black. Harmonised custom success and warning roles. Roboto Flex on the M3 type scale, Material Symbols Rounded (fill on active), M3 shape scale (4/8/12/16/28/full), tonal elevation, 8/10/10% state layers, emphasized easing.

STORY: A student lands, sees where they are in the rail or app bar, searches or picks a destination, filters or ticks what applies to them, and reads the answer in sentence-case M3 type.

FIRST VIEWPORT: Home: navigation rail at left on expanded widths (modal drawer from the top app bar's menu button on compact), a display-small headline, body-large supporting line, then a full-width M3 search bar (56px pill, surface-container-high) as the primary action, followed by a two-line list of the six destinations.

FORM: seed: none (pinned). User's words: "make the entire website follow material design guideliens"; answers: "Material 3", colours "red and black that represent the school, although it should be selected from material theme colours", icons "Material Symbols", font "Roboto Flex".

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
