# NBHSwiki
A wiki for Normanhurst Boys High School — live at https://fandagong.github.io/NBHSwiki/

## Editing the site
Plain HTML/CSS/JS, no build step. Each page is its own file:

| Page | File |
| --- | --- |
| Home (overview, bell times) | `index.html` |
| Year 9 & 10 electives | `electives.html` |
| Year 11 & 12 + unit calculator | `hsc.html` (logic in `assets/calculator.js`) |
| Clubs & sport (with filters) | `clubs.html` |
| Study tips | `study.html` |
| Events | `events.html` |
| FAQ | `faq.html` |

- The header, footer, dark mode and site search live in `assets/site.js`; styles in `assets/style.css`.
- Any element with a `data-search` attribute shows up in the home page search.
- Club cards use `data-when` and `data-vibe` (comma-separated) to power the filters.
- Push to `main` and GitHub Pages redeploys automatically.
