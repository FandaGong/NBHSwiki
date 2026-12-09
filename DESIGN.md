---
name: Normanhurst Wiki
description: A student-made guide to Normanhurst Boys High, built as a Material 3 app in red and black.
colors:
  primary: "#91000a"
  on-primary: "#ffffff"
  primary-container: "#b71c1c"
  on-primary-container: "#ffcac4"
  secondary: "#685b5a"
  on-secondary: "#ffffff"
  secondary-container: "#f1dedc"
  on-secondary-container: "#231918"
  tertiary: "#00487d"
  on-tertiary: "#ffffff"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  surface: "#fff8f7"
  on-surface: "#1e1b1a"
  on-surface-variant: "#4e4443"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#faf2f0"
  surface-container: "#f4eceb"
  surface-container-high: "#efe6e5"
  surface-container-highest: "#e9e1df"
  outline: "#807473"
  outline-variant: "#d2c3c1"
  inverse-surface: "#332f2f"
  inverse-on-surface: "#f7efee"
  inverse-primary: "#ffb4ab"
  scrim: "#000000"
  success: "#426900"
  success-container: "#c2f280"
  on-success-container: "#112000"
  warning: "#914c00"
  warning-container: "#ffdcc3"
  on-warning-container: "#2f1500"
typography:
  display-large:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "3.5625rem"
    fontWeight: 400
    lineHeight: "4rem"
    letterSpacing: "-0.015625rem"
    fontFeature: "lnum, tnum"
  display-small:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(2.25rem, 1.6rem + 2.2vw, 2.8125rem)"
    fontWeight: 400
    lineHeight: 1.18
    letterSpacing: "0"
  headline-medium:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 400
    lineHeight: "2.25rem"
  headline-small:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: "2rem"
  title-large:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 400
    lineHeight: "1.75rem"
    letterSpacing: "0"
  title-medium:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: "1.5rem"
    letterSpacing: "0.009375rem"
  body-large:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: "1.5rem"
    letterSpacing: "0.03125rem"
  body-medium:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: "1.25rem"
    letterSpacing: "0.015625rem"
  label-large:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: "1.25rem"
    letterSpacing: "0.00625rem"
  label-medium:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: "1rem"
    letterSpacing: "0.03125rem"
  label-small:
    fontFamily: "Roboto Flex, Roboto, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: "1rem"
    letterSpacing: "0.03125rem"
  icon:
    fontFamily: "Material Symbols Rounded"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1
    fontVariation: "'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24"
  icon-active:
    fontFamily: "Material Symbols Rounded"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: 1
    fontVariation: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24"
rounded:
  xs: "4px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "28px"
  full: "999px"
spacing:
  "4": "4px"
  "8": "8px"
  "12": "12px"
  "16": "16px"
  "20": "20px"
  "24": "24px"
  "32": "32px"
  "40": "40px"
  "48": "48px"
components:
  button-filled:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label-large}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 24px"
  button-tonal:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.label-large}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 24px"
  button-outlined:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-large}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 24px"
  button-text:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.label-large}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 12px"
  icon-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface-variant}"
    rounded: "{rounded.full}"
    size: "48px"
  card-outlined:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: "16px"
  card-outlined-on-alt:
    backgroundColor: "{colors.surface-container-lowest}"
  note:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface}"
    typography: "{typography.body-medium}"
    rounded: "{rounded.md}"
    padding: "16px"
  feature-card:
    backgroundColor: "{colors.surface-container-highest}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.xl}"
    padding: "24px"
  chip-filter:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-large}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 16px"
  chip-filter-selected:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    padding: "0 16px 0 8px"
  chip-assist:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-large}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 16px"
  chip-label-tonal:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.label-large}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 16px"
  chip-label-primary:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    typography: "{typography.label-large}"
    rounded: "{rounded.sm}"
    height: "32px"
    padding: "0 16px 0 8px"
  segmented-button:
    backgroundColor: "transparent"
    textColor: "{colors.on-surface}"
    typography: "{typography.label-large}"
    rounded: "{rounded.full}"
    height: "40px"
    padding: "0 16px"
  segmented-button-selected:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
  search-bar:
    backgroundColor: "{colors.surface-container-high}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-large}"
    rounded: "{rounded.xl}"
    height: "56px"
    padding: "0 16px"
  search-results:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "8px 0"
  top-app-bar:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.title-large}"
    height: "64px"
  top-app-bar-scrolled:
    backgroundColor: "{colors.surface-container}"
  nav-rail:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.label-medium}"
    width: "80px"
  nav-rail-indicator-active:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    rounded: "{rounded.full}"
    width: "56px"
    height: "32px"
  nav-drawer:
    backgroundColor: "{colors.surface-container-low}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.lg}"
    padding: "12px"
    width: "min(360px, 86vw)"
  nav-drawer-item-active:
    backgroundColor: "{colors.secondary-container}"
    textColor: "{colors.on-secondary-container}"
    typography: "{typography.label-large}"
    rounded: "{rounded.full}"
    height: "56px"
    padding: "0 24px 0 16px"
  list-item-two-line:
    textColor: "{colors.on-surface}"
    typography: "{typography.body-large}"
    rounded: "{rounded.md}"
    height: "72px"
    padding: "12px 24px 12px 16px"
  list-leading-avatar:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    rounded: "{rounded.full}"
    size: "40px"
  expansion-panel:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    typography: "{typography.title-medium}"
    rounded: "{rounded.md}"
    padding: "12px 16px"
  expansion-panel-open:
    backgroundColor: "{colors.surface-container-low}"
  linear-progress:
    backgroundColor: "{colors.secondary-container}"
    rounded: "{rounded.full}"
    height: "4px"
  brand-mark:
    backgroundColor: "{colors.primary-container}"
    textColor: "{colors.on-primary-container}"
    rounded: "{rounded.md}"
    size: "40px"
  footer:
    backgroundColor: "{colors.surface-container}"
    textColor: "{colors.on-surface-variant}"
    typography: "{typography.body-medium}"
    padding: "16px 0"
---

# Design System: Normanhurst Wiki

## Overview

**Creative North Star: "The Spec-True App"**

The wiki is a Material 3 app built to the letter of the spec, not in its spirit. Every atom on every page is a named M3 component: navigation rail and modal drawer, top app bar, search bar, two-line list, outlined and filled cards, filter, assist and label chips, segmented buttons, the four button emphases, expansion panels, linear progress. A new surface is assembled from these components with their M3 measurements; it does not invent its own containers or decorations. The point of following the spec closely is trust: the site reads as a well-made app a student can scan in seconds on a phone between classes, not as a marketing site.

Colour comes from one seed, Material Red 900, run through material-color-utilities so that every role is a generated tone rather than a picked hex. The secondary and neutral palettes are pulled down to near-zero chroma, so the whole scheme reads red and black: red is the voice of action and identity, warm near-greys and near-blacks carry everything else. Depth is tonal: surfaces are separated by stepping through the surface-container family, and shadows appear only on floating or hovered things. Density is moderate and list-first; the home page leads with a headline, one search bar and a list of destinations, never a hero banner or card grid.

The system replaced an older navy-gradient, hero-and-card-grid look. It must stay clearly student-made: the brand mark is a plain "N" monogram in a primary-container tile, never a crest or official school mark.

**Key Characteristics:**
- Material 3 components at spec measurements; no bespoke containers.
- Scheme generated from seed #B71C1C; red and near-black, light and dark.
- Roboto Flex on the M3 type scale, sentence case throughout.
- Material Symbols Rounded, outlined at rest and filled when active.
- Tonal elevation first; shadows only for floating surfaces and filled-button hover.
- State layers on every interactive element (8% hover, 10% focus and pressed).

## Colors

A generated Material 3 scheme from one red seed, with neutrals drained to warm near-black so red is the only real hue on the page.

All roles are produced by `@material/material-color-utilities` 0.3.0 from seed #B71C1C using SchemeFidelity for primary and tertiary. The secondary palette is overridden to the seed hue at chroma 6, neutral to chroma 2 and neutral-variant to chroma 5. on-secondary-container is overridden to tone 10 (light) and tone 90 (dark) for contrast on the selected-state containers. Values in the frontmatter are the light scheme; the dark scheme is in the sidecar (`.impeccable/design.json`) and in `assets/style.css`. Regenerate with the same settings rather than hand-tuning any tone. The light surface (#fff8f7) is the generated tone for this seed, not a chosen cream; `.impeccable/config.json` suppresses the detector's cream-palette rule on `*.html` for that reason.

### Primary
- **Normanhurst Red** (primary): text links, text and outlined button labels, filled button fill, leading icons in cards, notes, expansion headers and status lines, the linear progress fill, the timeline dots, the "Now" pill in the bell table. In dark it becomes a light salmon tone.
- **Red 900 Container** (primary-container): the seed itself, used in both schemes. Fills the brand mark, list leading avatars, the feature card's lead tile, the "Unique to NBHS" label chip and the text-selection highlight. Always paired with on-primary-container.

### Secondary
- **Warm Ash** (secondary): the 3px focus ring on every focusable element.
- **Blush Grey Container** (secondary-container): every selected state: active rail indicator, active drawer item, selected filter chip, selected segmented button, ticked HSC subject, the current bell-period row, tonal buttons, the linear progress track. Paired with on-secondary-container (tone 10 / 90).

### Tertiary
- **Deep Harbour Blue** (tertiary): generated by SchemeFidelity and present in the token layer, but not applied to any surface in the current build. Do not introduce it decoratively.

### Neutral
- **Warm Paper** (surface): page background and outlined cards, rail and resting top app bar. In dark, a near-black (#161312).
- **Surface container ladder** (lowest, low, container, high, highest): lowest is the card fill inside an alt section; low is the alt section band, the drawer, the destination list, the open expansion panel and the HSC summary; container is the scrolled app bar, the search results menu and the footer; high is the search bar and notes; highest is the feature card and info checks.
- **Ink** (on-surface) and **Muted Ink** (on-surface-variant): primary text and all secondary text, ledes, inactive nav labels and icons.
- **Outline** / **Outline Variant**: outline borders segmented buttons and outlined buttons; outline-variant borders cards, chips, table rows, fact rows and the timeline line.

### Custom roles
- **Success** and **Warning** (plus containers): custom colours harmonised to the seed with material-color-utilities. Used only for the HSC calculator's requirement checks (ok, warn), alongside error-container for failures.

### Named Rules
**The Generated-Tone Rule.** Every colour on the site is a scheme role referenced through a `--md-sys-color-*` or `--md-ext-color-*` custom property. No literal hex in component CSS; a new colour need becomes a new harmonised custom role.

**The Selected-Is-Secondary Rule.** Selection and "you are here" are always secondary-container with on-secondary-container. Primary-container is identity (brand mark, avatars), not selection.

## Typography

**Display Font:** Roboto Flex (with Roboto, system-ui, -apple-system, Segoe UI, sans-serif)
**Body Font:** Roboto Flex
**Icon Font:** Material Symbols Rounded

**Character:** One variable family across every role, self-hosted (`assets/fonts/roboto-flex-latin.woff2` and `-latin-ext.woff2`, weight axis 100 to 1000). Hierarchy comes from the M3 scale's size and line-height steps, with weight held at 400 for display, headline and title and 500 for labels. Roboto Flex was the user's explicit choice for the Material 3 redesign, so `.impeccable/config.json` suppresses the detector's overused-font rule for "roboto". The same config suppresses cramped-padding on `index.html` and `study.html`: the 40 to 48px icon containers and the 56px search bar centre their content with grid or flex alignment rather than padding, so those hits are false positives.

### Hierarchy
- **Display large** (400, 3.5625rem / 4rem, tabular lining numerals): the HSC unit count only.
- **Display small** (400, clamp 2.25rem to 2.8125rem, line-height 1.18): the one h1 per page, max 22 to 24ch, balanced wrap.
- **Headline medium** (400, 1.75rem / 2.25rem): section h2.
- **Headline small** (400, 1.5rem / 2rem): FAQ group and club group titles.
- **Title large** (400, 1.375rem / 1.75rem): card titles, the top app bar title, feature card title.
- **Title medium** (500, 1rem / 1.5rem): expansion panel headers and sub-heads.
- **Body large** (400, 1rem / 1.5rem, 0.5px): body copy and ledes (ledes max 60ch, section ledes 68ch, expansion bodies 75ch).
- **Body medium** (400, 0.875rem / 1.25rem): notes, supporting list text, tables, footer.
- **Label large** (500, 0.875rem / 1.25rem): buttons, chips, drawer items, in-card field labels.
- **Label medium** (500, 0.75rem / 1rem): navigation rail labels.
- **Label small** (500, 0.6875rem / 1rem): unit counts on subject chips, the "Now" pill.

Icons are Material Symbols Rounded at 24px (18px inside chips and buttons, 20px in notes and status lines), `FILL 0` at rest and `FILL 1` on the active rail and drawer destination. The font file is a subset containing only the icons the site uses: adding an icon means re-fetching the subset from Google Fonts with the new name added to `icon_names`, or it renders as its ligature text.

### Named Rules
**The Sentence Case Rule.** Every heading, label, button and chip is in sentence case. No uppercase transforms, no letter-spaced caps.

**The Scale-Only Rule.** Type sizes come from the M3 scale above. No in-between sizes, no bold headings: headings are weight 400 and hierarchy is carried by size.

## Layout

Window size classes follow M3. Compact (below 600px) uses 16px page gutters; medium (600 to 839px) uses 24px gutters; expanded (840px and up) swaps the modal drawer for a fixed 80px navigation rail and offsets the body by the rail width. Content sits in a centred column capped at 1120px.

Structure is single column with a top app bar (64px, sticky). Card collections use auto-fill grids with 16px gaps (minimum 280px for summary cards, 340px for detail cards). The home quick-reference block is two columns (1.1fr / 1fr) from 840px; the HSC calculator is content plus a 340px sticky summary from 1024px and stacks below that. The destination list becomes two columns at 840px.

Spacing runs on a 4px grid: 8 and 12 inside components, 16 between cards and as default card padding, 20 to 24 for roomier cards, 40 to 48 between sections. Alternate sections sit on a surface-container-low band with a 28px top radius (16px on compact).

On coarse pointers, filter and subject chips grow to 40px and segmented buttons to 48px so every tap row reaches 48px with the 8px gap.

## Elevation & Depth

Depth is tonal. Resting surfaces are flat and separated by the surface-container ladder: page on surface, a band on container-low, cards on container-lowest inside it, notes on container-high, feature cards on container-highest. The top app bar has no shadow; when the page scrolls past 4px it tints to surface-container.

### Shadow Vocabulary
- **Level 1** (`0 1px 2px rgba(0,0,0,.3), 0 1px 3px 1px rgba(0,0,0,.15)`): the open navigation drawer, the focused search bar, filled-button hover.
- **Level 2** (`0 1px 2px rgba(0,0,0,.3), 0 2px 6px 2px rgba(0,0,0,.15)`): defined; unused today.
- **Level 3** (`0 1px 3px rgba(0,0,0,.3), 0 4px 8px 3px rgba(0,0,0,.15)`): the open docked search view (bar and results as one surface, the seam clipped).

### Named Rules
**The Tonal-First Rule.** A surface earns a shadow only by floating over content (drawer, menu) or by hover on a filled button. Everything else is separated by tone or a 1px outline-variant border.

**The State Layer Rule.** Every interactive element carries a state layer: an overlay of its own content colour at 8% on hover, 10% on focus and 10% when pressed, transitioning over 200ms on the emphasized curve. Focus also draws a 3px secondary outline at 2px offset. Pressing adds a ripple (12% content colour, growing from the press point over 450ms on emphasized-decelerate, fading over 375ms on release; centred for Enter/Space). `site.js` prepends the ripple element, so code that reads an element's text must skip it; `.state` clips it with `overflow: hidden`.

**The Fade-Through Rule.** Page-to-page navigation uses the M3 fade through via cross-document view transitions: outgoing content fades out over 90ms (emphasized-accelerate), incoming fades in from 92% scale over 210ms after a 90ms delay (emphasized-decelerate). The navigation rail and top app bar carry their own `view-transition-name` and do not animate. Browsers without view transitions navigate normally; reduced motion turns transitions and ripples off.

## Shapes

The M3 shape scale, applied by component role: extra-small 4px (defined, rarely used), small 8px for chips, medium 12px for cards, notes, expansion panels and the brand mark, large 16px for the drawer's open edge, menus, the destination list and the HSC summary, extra-large 28px for the search bar, the feature card and the top corners of alternate sections, and full for buttons, icon buttons, nav indicators, drawer items, the segmented button group, list avatars and progress.

Borders are 1px and only ever outline-variant (cards, chips, tables, fact rows) or outline (outlined and segmented buttons). Year-12-only subjects use a dashed chip border. Borders are always full perimeters or full-width row dividers.

## Components

### Buttons
Pill-shaped and quiet; emphasis is chosen from the four M3 levels, never invented.
- **Shape:** fully rounded, 40px tall, label large.
- **Filled:** primary fill, on-primary label, 24px horizontal padding (16px on the trailing side when the icon trails). Lifts to level 1 on hover.
- **Tonal:** secondary-container fill with on-secondary-container label.
- **Outlined:** transparent with a 1px outline border and a primary label.
- **Text:** transparent with a primary label and 12px padding; used for card links (pulled 12px left to align with the text edge) and footer links.
- **Icon button:** 48px circle, on-surface-variant icon, transparent.
- All buttons carry the state layer; 18px icons with an 8px gap.

### Segmented buttons
An outlined pill group (1px outline) with 1px outline dividers between segments, 40px tall, minimum 96px per segment. The selected segment fills secondary-container and gains a leading check icon. Full width on compact. Used for Year 11/12 and bell-day choice.

### Chips
- **Filter chip:** 32px, 8px corners, 1px outline-variant border, on-surface-variant label, optional 18px primary leading icon. Selected: secondary-container fill, border removed, the leading icon replaced by a check. Used for club filters and HSC subject selection (subjects add a label-small unit pill that turns primary when ticked).
- **Assist chip:** the same outlined shape, non-interactive, for tags on cards.
- **Label chip (tonal):** borderless secondary-container chip for term labels on events; a primary-container variant with a leading icon marks "Unique to NBHS".

### Cards / Containers
- **Outlined card:** surface fill (container-lowest inside an alt band), 1px outline-variant border, 12px corners, 16px padding (20px for detail and event cards, 24px in the quick-reference block). Titles are title large with an optional primary leading icon. In-card field labels are label large in primary, set as run-in labels before their paragraph, never above a heading.
- **Feature card:** filled surface-container-highest, 28px corners (16px on compact), 24px padding, a 48px primary-container lead tile, title-large heading and a trailing action.
- **Note:** filled surface-container-high, 12px corners, 16px padding, a 20px primary leading icon and body-medium text.
- **Shadow strategy:** none at rest (see Elevation & Depth).

### Inputs / Fields
- **Search bar:** 56px, 28px corners, surface-container-high fill, leading search icon, body-large input, placeholder in on-surface-variant. Focus lifts to level 1 with the secondary focus outline.
- **Search view:** focusing or tapping the bar opens it. Wider than 600px it is docked: the bar's bottom corners square off and the results attach below as one surface-container-high panel at level 3 with 28px bottom corners and an outline-variant divider. Below 600px it is full screen: a 72px bar with a back arrow in place of the search icon, results filling the screen, page scroll locked. With an empty query it lists the six pages under "Jump to a page"; with a query, up to 15 matches, each a 56px row with its page's icon, the title and the page name. A trailing clear button appears once there is text. Keys: arrow down/up move through results, Enter opens the first, Escape clears then closes. A failed index load says so instead of claiming no results; a polite live region announces the count.

### Navigation
- **Navigation rail (840px and up):** 80px fixed column on surface. A 56px "N" brand mark heads it, then destinations as a 56 by 32px pill indicator over a label-medium label. Active: secondary-container indicator, filled icon, on-surface bold label.
- **Top app bar:** 64px sticky, surface, tinting to surface-container once scrolled. Holds the menu button and the 40px brand mark (compact and medium only), the title-large site name and the theme toggle icon button.
- **Navigation drawer (below 840px):** modal, surface-container-low, 16px trailing corners, level 1, over a 32% scrim. Enters on the emphasized-decelerate curve over 500ms and leaves on emphasized-accelerate over 200ms. Items are 56px full-pill rows with label large; active is secondary-container with a filled icon.
- **Theme toggle:** follows the system scheme by default; choosing light or dark sets `data-theme` on `<html>` and stores it in localStorage.

### Lists
- **Two-line destination list:** a surface-container-low panel with 16px corners; 72px rows with a 40px primary-container circular leading icon, body-large title, body-medium supporting text and a trailing chevron. Two columns from 840px.
- **Expansion list:** outlined 12px panels with title-medium summary rows (56px minimum, optional primary leading icon) and an expand_more chevron that rotates 180 degrees over 300ms. Open panels fill surface-container-low and drop the border.

### Data displays
- **Facts:** a two-column definition list (body-medium term in on-surface-variant, value in on-surface), divided by full-width outline-variant rules, no inner containers.
- **Bell table:** 48px rows (40px header) with outline-variant row dividers, tabular times right-aligned. The current period row fills secondary-container and carries a primary "Now" pill.
- **Linear progress:** 4px full-rounded track in secondary-container with a primary fill that animates width over 500ms.
- **Requirement checks:** 12px tonal rows using success, warning, error and surface-container-highest containers with a leading 20px icon.
- **Timeline:** a 2px outline-variant spine with 12px primary dots haloed by a 4px surface ring, each event an outlined card.

### Footer
A surface-container band with body-medium on-surface-variant text and text buttons.

## Do's and Don'ts

### Do:
- **Do** build every new surface from the M3 components above at their stated sizes (40px buttons, 32px chips, 56px search bar and drawer items, 72px two-line rows, 48px icon buttons).
- **Do** reference colours only through the `--md-sys-color-*` and `--md-ext-color-*` roles, and regenerate the scheme from seed #B71C1C with the documented overrides if it ever changes.
- **Do** put the state layer (8% hover, 10% focus and pressed) and the 3px secondary focus outline on every interactive element.
- **Do** use secondary-container with on-secondary-container for every selected or current state, and fill the icon (`FILL 1`) on the active destination.
- **Do** use tonal surface steps for depth; reserve shadows for the drawer, menus, the focused search bar and filled-button hover.
- **Do** write all headings, labels and buttons in sentence case.
- **Do** re-fetch the Material Symbols subset with the new name in `icon_names` whenever an icon is added.
- **Do** keep both light and dark schemes in step and test new components in both.

### Don't:
- **Don't** put kicker or eyebrow labels above headings.
- **Don't** use one-sided accent borders (a coloured left or top stripe on a card, note or list item); borders are full perimeters or full-width dividers.
- **Don't** use emoji as icons; every icon is a Material Symbols Rounded glyph.
- **Don't** add hero banners, gradient backgrounds or a card grid as the page opener; pages open with a display-small headline, a lede and the primary action.
- **Don't** use uppercase or letter-spaced caps, or bold headings.
- **Don't** introduce hand-picked hex values, the tertiary blue as decoration, or colours outside the generated scheme.
- **Don't** use a school crest, official logo or official school wording; the brand mark stays a plain "N" monogram.
