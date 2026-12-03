# Desert Rose · Architectural Intelligence

Design decisions behind the portfolio, and the rules to keep it consistent. The live reference is `styleguide.html`.

## Positioning

The site should read like the work of an independent data-architecture practice. Every design choice serves one idea: **trusted, traceable data**. That's why the visual language borrows from architecture drawings (thin lines, labelled nodes, blueprint grids) rather than from marketing pages. Claims are understated and verifiable: metrics always show their base, synthetic data is labelled, and professional work is kept separate from portfolio projects.

## Owl system

The owl stays as the personal symbol. It was redrawn as a geometric emblem:

- an angular head with two eye **nodes** (copper pupils with a thin ring);
- three stacked chevrons for the **data layers**, coloured rose, deep rose and copper, so they read as bronze → silver → gold without being literal;
- a thin pipeline line with end nodes as its perch.

| Variant | File | Use |
|---|---|---|
| Primary emblem | `assets/brand/owl-emblem.svg` | Hero (inline), OG image. Once per page at most. |
| Navigation mark | `assets/brand/owl-mark.svg` | Header, footer, notices, guide tips. |
| Monochrome | `owl-emblem-mono.svg`, `owl-mark-mono.svg` | One-colour print, embossing, watermarks (`currentColor`). |
| Favicon | `assets/favicon.svg` | Ivory mark on a burgundy tile. |
| Abstract mark | `owl-abstract.svg` | Eyes + chevron only, for very small or decorative use. |

On the site the owl is drawn inline with `--owl-head`, `--owl-a`, `--owl-b`, `--owl-c`, so in dark mode the head turns rose instead of disappearing into the background. There are no owl animations, no eye-tracking and no owl illustrations on project cards.

## Colour

| Token | Light | Dark | Role |
|---|---|---|---|
| `--bg` | #FAF8F5 Warm Ivory | #1C1719 | page |
| `--bg-alt` | #EDE7E0 Sandstone | #211B1E | alternate sections |
| `--ink` | #252328 Graphite | #F1EBE6 | text (15:1 in dark) |
| `--muted` | #706B68 Muted Stone | #B2A9A4 | secondary text |
| `--accent` | #482330 Deep Burgundy | #D293A0 | primary buttons, key lines |
| `--rose` / `--rose-text` | #A65D6A / #8E4A57 | | accents / accent text |
| `--copper` / `--copper-text` | #B58150 / #8A5A2E | #D3A06E | connectors, metrics |

Contrast checks (WCAG 2.1):

- Desert Rose on ivory is 4.51:1, only just AA, so text uses `--rose-text` (6.06:1).
- Copper on ivory is 3.18:1, so it's decorative only; copper text uses `--copper-text` (5.53:1).
- Muted Stone on Sandstone is 4.29:1, so muted text on alt sections uses #5F5A57.
- In dark mode the primary button is light rose with dark text.

The tier colours (bronze, silver, gold) are desaturated so they label layers without competing with the brand.

## Type

- **Libre Baskerville** for headings and the hero statement: editorial and calm. Sizes are capped (h1 ≤ 2.75rem).
- **Inter** for body and UI.
- **IBM Plex Mono** for labels, metrics, diagram text and code: the "technical voice".
- **IBM Plex Sans Arabic** for all Arabic. Mono labels switch to it and drop the uppercase.

All fonts are self-hosted from Fontsource under the SIL Open Font License (`assets/fonts/LICENSE.md`), so there are no third-party requests.

## Layout and components

- Editorial grid with a 72rem max width, generous spacing, radii of 4, 8 and 12px, and near-flat shadows.
- **Hero:** two columns. On the left: name, role, statement, experience and calls to action. On the right: the owl wired into a five-stage reference architecture (Source Systems → Ingestion → Validation → Transformation → Serving). The owl connects to *Validation*, the brand's core value. In Arabic the labels align right while the flow stays top to bottom.
- **Highlights strip:** five verified facts only.
- **Project card:**
  - The header carries category, type and fictional-data badges, the title and the objective.
  - Then come a compact architecture diagram, three challenges and outcome tiles.
  - Below those are the technologies.
  - The footer holds View Case Study, GitHub and Implementation guide.
  - Cards in a row share a height, and the footer always sits at the bottom.
- **Skills by capability:** each item is tagged with its evidence (work, project, or study/cert). There are no skill bars or percentages. A tools table separates tools used at work from tools used in portfolio projects.
- **About:** a career timeline from analyst work through the AlRashed AR warehouse and Deloitte Forensic to today, with education and certifications.
- **Micro-interactions:** border and colour transitions (180ms) and a one-time fade-in of cards and timeline items. All motion is off under `prefers-reduced-motion`.

## Diagram system

One renderer (`diagram.js` + `diagram.css`) draws every architecture diagram in case studies, guides and the style guide. The card diagram is a compact horizontal form drawn by `app.js` from `projects.json → architecture`.

| Element | Rule |
|---|---|
| Connectors | 1.2px copper, small solid arrowheads. Failure paths are rose and dashed. |
| Nodes | Surface fill, 1.2px border, 6px radius. The key output has a rose border. Simulated sources are dashed. |
| Labels | IBM Plex Mono: label 13px, caption 11px. |
| Tiers | A thin bronze, silver or gold strip on the node's edge (a small square on cards). |
| Scopes | Governance boundaries are dashed rose boxes. Orchestration groups are dotted neutral boxes. |
| Background | A faint dot grid (blueprint), never a heavy container. |

Diagrams describe what was actually built. Anything simulated is labelled as such.

## Case-study template

`case.html?p=<id>` follows the template order:

- summary, context, problem and requirements;
- data sources, architecture, data modeling and grain;
- decisions and trade-offs, data quality, security and governance;
- incremental strategy, orchestration, monitoring, testing and reconciliation;
- CI/CD, performance and cost;
- results and limitations, lessons learned and future improvements;
- stack, repository and guide.

A project includes only the sections it really covers. For the two current projects, cost and lessons learned are left out because no verified content exists for them. Future improvements are labelled as proposals.

## Accessibility and internationalisation

- Semantic landmarks, a skip link and visible focus rings (rose, 2px offset).
- Every SVG has a title or label; decorative ones are `aria-hidden`.
- Scrollable diagrams and tables can be focused with the keyboard.
- English and Arabic use the same markup. Logical CSS properties handle RTL, and the diagram canvas stays left to right (data flow) with Arabic text set right to left inside it.
- Light and dark themes follow the system setting, with a manual toggle that is remembered.
- There's no flash on load, because the theme is set before first paint.

## Maintenance rules

1. Add colours as tokens in `tokens.css`, never inline.
2. Write new numbers on cards as `value + base` and describe what they measure.
3. Keep labels on card diagrams under about 16 characters, and use at most one boundary lane.
4. Use the mark for small brand moments. Use the full emblem only in the hero and on social images.
