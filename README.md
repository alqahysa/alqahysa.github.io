# alqahysa.github.io

Personal portfolio of **Sarah A. AlQahtani**, Data Engineer | Financial Data & Cloud Architecture. Plain HTML, CSS and JavaScript, no build step, hosted on GitHub Pages. Design system: **Desert Rose · Architectural Intelligence** (see `DESIGN.md` and `styleguide.html`).

Live site: https://alqahysa.github.io

```
index.html       home: hero (owl emblem + reference architecture), highlights, projects, skills, about, contact
case.html        case-study template, one page for every project: case.html?p=<id>
case.js/.css     renders cases/<id>.json (or a shorter case study from projects.json)
cases/           one long-form case study per project (optional)
guide.html       step-by-step implementation guide: guide.html?p=<id>
guide.js/.css    renders guides/<id>.json
guides/          one JSON file per guide
diagram.js/.css  the shared architecture-diagram renderer (guides, case studies, style guide)
tokens.css       design tokens: colours (light + dark), fonts, type scale, spacing, radii, shadows
styles.css       site components (header, hero, cards, skills, timeline, footer)
app.js           home page: theme, English/Arabic, renders projects.json
projects.json    ALL project card content lives here
admin.html       optional form UI that edits projects.json through the GitHub API
styleguide.html  logos, palette, type, components, diagram system (noindex)
assets/          brand/ (owl SVGs), fonts/ (self-hosted, OFL), logos/, favicon.svg, og-image.png, cv.pdf
.nojekyll        tells GitHub Pages to serve files as-is
```

---

## Managing projects

Every project card comes from `projects.json`, a JSON **array** `[ ... ]` with one `{ ... }` object per project. You never need to touch the HTML or JavaScript.

Cards are sorted with **featured projects first**, then by `order` (lowest first). The grid adapts to any number of projects (0 to 10+): with none it shows a "new case studies are on the way" message, and if the file is missing or invalid it shows an error with a link to GitHub. The page is never blank.

### Add a project

1. Open `projects.json` (on GitHub: open the file → pencil icon ✏️), or use `admin.html`.
2. Put a comma after the closing `}` of the last project.
3. Paste the template below after that comma, before the final `]`, and fill it in.
4. Give it a **unique `id`** and an `order` number.
5. Validate the JSON (see below), then commit.

### Update a project

Edit the values inside that project's `{ ... }` block. To reorder, change `order`. To pin to the top, set `"featured": true`.

### Delete a project

Remove the project's whole `{ ... }` block **and the comma that separated it** from its neighbour. The last project must **not** have a comma after its `}`. Delete `cases/<id>.json` and `guides/<id>.json` too if they exist.

### Copy-paste template

```json
{
  "id": "my-new-project",
  "type": "portfolio",
  "title": "Project title",
  "category": "Data Engineering",
  "objective": "One sentence: what the project sets out to do.",
  "tagline": "One sentence that says what it does for the business.",
  "problem": "Two or three sentences describing the business problem.",
  "challenges": [
    "Key engineering challenge 1",
    "Key engineering challenge 2",
    "Key engineering challenge 3"
  ],
  "metrics": [
    { "value": "8 / 30", "label": "events re-delinquent within 30 days (26.67%)" },
    { "value": "12", "label": "data-quality checks per run" }
  ],
  "architecture": {
    "stages": [
      { "label": "Sources", "sub": "files + API", "kind": "source" },
      { "label": "Bronze", "sub": "raw Delta", "tier": "bronze" },
      { "label": "Silver", "sub": "validated", "tier": "silver" },
      { "label": "Gold", "sub": "star schema", "tier": "gold" },
      { "label": "Power BI", "sub": "Direct Lake", "kind": "serve" }
    ],
    "lanes": [
      { "label": "Unity Catalog · my_catalog", "from": 1, "to": 3, "kind": "boundary" },
      { "label": "Orchestration · daily · alert on failure", "from": 0, "to": 4 }
    ]
  },
  "highlights": ["Approach point 1", "Approach point 2"],
  "result": "One sentence with a number.",
  "result_note": "Optional: how the result is measured (numerator ÷ denominator, any limits).",
  "evidence": { "image": "assets/evidence/my-new-project.jpg", "caption": "What this screenshot proves", "alt": "Describe the screenshot" },
  "fictional": true,
  "stack": ["Microsoft Fabric", "PySpark", "Delta Lake", "Power BI"],
  "repo_url": "https://github.com/alqahysa/my-new-project",
  "guide_url": "guide.html?p=my-new-project",
  "featured": false,
  "order": 3
}
```

### Field reference

Every card has the same structure: category and type badges, title, objective, a small **architecture diagram** drawn from `architecture`, up to 3 **key engineering challenges**, **outcome metrics**, technologies with logos, and the **View Case Study** / **GitHub** / **Implementation guide** links. Details belong on the case-study page.

| Field | Required | Notes |
|---|---|---|
| `id` | yes | Unique. Lowercase letters, numbers, hyphens (`retail-forecast-v2`). Also names `cases/<id>.json` and `guides/<id>.json`. |
| `title` | yes | A project without a title is skipped. |
| `type` | recommended | `portfolio` (independent project) or `professional` (work for an employer or client). Shown as a badge. |
| `category` | yes | For example `Data Engineering`. Filter buttons appear once there are 2+ categories. |
| `objective` | recommended | One sentence under the title. Falls back to `tagline`. |
| `challenges` | recommended | Up to 3 short lines. Falls back to `highlights`. |
| `metrics` | recommended | Up to 4 `{ "value", "label", "label_ar" }`. Real numbers only, with their base (8 / 30, not just a percentage). Without metrics the card shows `result`. |
| `architecture` | recommended | `stages`: 2–6 boxes left to right, each `{ "label", "sub", "tier": bronze/silver/gold, "kind": source/serve }`. Keep labels under ~16 characters. `lanes` (optional, up to 3): `{ "label", "from", "to", "kind" }` where from/to are stage positions starting at **0**; `kind: "boundary"` draws a dashed box around those stages (one per diagram), `"control"` a copper bar, nothing a dashed bar below. |
| `case_url` | optional | Defaults to `case.html?p=<id>`. |
| `problem`, `highlights`, `result`, `result_note` | optional | Used by the case-study page when there is no `cases/<id>.json`; `result_note` also shows under the metrics. |
| `evidence` | recommended | One screenshot that proves the result: `{ "image", "caption", "alt" }`. Upload it from the admin page (saved as `assets/evidence/<id>.jpg`). |
| `fictional` | optional | `true` shows a *Fictional client · synthetic data* badge. |
| `stack` | recommended | Technologies, shown as badges with logos from `assets/logos/` when known. |
| `repo_url` | recommended | Must start with `https://`. |
| `guide_url` | recommended | `guide.html?p=<id>` or any `https://` link. |
| `guide_label` | optional | Custom text for the guide link (default “Implementation guide”). |
| `demo_url` | optional | Adds a "Live demo" link. |
| `featured` / `order` | optional | Sorting. |

**Arabic (optional):** add `_ar` versions (`title_ar`, `category_ar`, `objective_ar`, `challenges_ar`, `tagline_ar`, `problem_ar`, `highlights_ar`, `result_ar`, `result_note_ar`, `guide_label_ar`, and `label_ar` inside metrics and stages). Missing Arabic falls back to English.

### Case studies

`case.html?p=<id>` shows the long-form case study. It reads `cases/<id>.json` if it exists; otherwise it builds a shorter one from the project's fields in `projects.json`.

```json
{
  "id": "my-new-project",
  "updated": "2026-12",
  "facts": [ { "k": "Type", "v": "Independent portfolio project" }, { "k": "Platform", "v": "…" } ],
  "sections": [
    { "key": "summary", "blocks": [ { "type": "p", "text": "…" }, { "type": "metrics" } ] },
    { "key": "decisions", "blocks": [ { "type": "table", "head": ["Decision", "Why", "Trade-off"], "rows": [["…", "…", "…"]] } ] }
  ]
}
```

Section `key`s get a standard heading (English and Arabic): `summary, context, problem, requirements, sources, architecture, modeling, grain, approach, decisions, tradeoffs, quality, security, incremental, orchestration, monitoring, testing, cicd, performance, cost, results, lessons, future`. Use only the sections the project really covers; give a section a `title` to override its heading. Block types: `p`, `ul`, `ol`, `table`, `callout` (`kind`: note, limit, decision), `metrics` (from projects.json) and `diagram` (same format as guide diagrams). Every text field accepts an `_ar` twin. The stack and the repository/guide links are added automatically.

### ⚠️ Validate before you commit

One missing comma breaks the whole file. Before committing, paste the full contents of `projects.json` into **https://jsonlint.com** and click *Validate JSON*. The most common mistakes are:

- a trailing comma after the last item in a list or object: `"order": 3,}` ❌
- a missing comma between two projects: `} {` ❌ should be `}, {`
- "smart" quotes (`“ ”`) instead of straight quotes (`"`)
- unescaped `"` inside text. Write `\"` instead.

If the site ever shows "The projects could not be loaded right now", the file is invalid. Fix it with jsonlint and commit again.

### Using the admin page (optional)

`admin.html` (https://alqahysa.github.io/admin.html, hidden from search engines) lets you add, edit and delete projects with a form, then commits `projects.json` for you. It also validates every field before saving.

1. Create a **fine-grained** personal access token: GitHub → *Settings* → *Developer settings* → *Personal access tokens* → *Fine-grained tokens* → *Generate new token*.
   - **Repository access:** *Only select repositories* → `alqahysa.github.io`
   - **Permissions → Repository permissions → Contents:** *Read and write* (leave everything else as is)
   - **Expiration:** short, for example 7–30 days
2. Open `admin.html`, paste the token, and click **Load projects.json from GitHub**.
3. Add, edit or delete projects, then click **Save to GitHub**. The site updates in about 1–2 minutes.

The token is kept **only in `sessionStorage`** for that browser tab. It is never stored in the code or in the repository, and it disappears when you close the tab or press *Forget token*. Never paste the token into any file. If you'd rather not use a token, click **Load the published file**, make your edits, then **Download JSON** and upload the file to the repo yourself.

If you don't want the admin page at all, just delete `admin.html`. Nothing else depends on it.

---

## Step-by-step guide pages

Every guide uses the same page, `guide.html`, which reads its content from `guides/<id>.json`. For example, `guide.html?p=fabric-saudi-retail-analytics` opens `guides/fabric-saudi-retail-analytics.json`. The page gives every guide the same Desert Rose design automatically:

- **Hero with a progress ring.** Visitors tick **Mark step as done** and the ring fills. Progress is saved in the visitor's own browser.
- **Interactive architecture map.** Boxes with a gold *Step N* tag jump to that step when clicked.
- **Step list.** It highlights where you are, shows ✓ for finished steps, and has *Expand all / Collapse all*.
- **Step cards.** Each has a tip, copy buttons on every code block, long code folded behind *Show all*, scrollable tables, and *Previous / Next* buttons.
- **Diagrams and a run player.** These come from the guide JSON.

### Upload a guide from the admin page (easiest)

You can write a guide in Word or Markdown and let the admin page turn it into a guide page in the same style:

1. Write the guide with **one heading per step**, for example *Step 1: Set up the workspace* as Heading 2 (Heading 1 also works). Anything before the first step becomes the introduction, and a heading called *Troubleshooting* or *FAQ* becomes the help section.
2. Optional touches the converter recognises:
   - A step that starts with *Purpose:* uses that line as its goal. Otherwise the goal is the step's first sentence.
   - Lines starting with **Check**, **Pitfall**, **Commit**, **Why** or **Prove** become coloured callouts.
   - Lines starting with **Cell 1:**, **Cell 2:** and so on become notebook-cell labels.
   - Code blocks get copy buttons, and folder trees (├──) become file-tree drawings. Tables and links are kept.
3. In **admin.html**, open the project with **Edit** (or **+ Add project**) and fill in its id. Under **Upload the step-by-step guide**, choose your `.docx`, `.md` or `.html` file.
4. Check the table of steps. You can change each step's stage (it sets the icon and colour), its goal, and add a tip. *Guide details* adds the story card, platform and time chips, and the "What you'll build" list.
5. Click **Preview the guide page**, then **Save guide to GitHub**. This writes `guides/<id>.json`.
6. Click **Apply changes**, then **Save to GitHub**, so the card's **Implementation guide** link points to the guide.

No token? Use **Download guide JSON**, put the file in `guides/` and commit it.

The converter adds a clickable map of the steps automatically. Hand-drawn diagrams like the ones in the two first guides can be added afterwards by editing the JSON (see below).

### Add a guide for a new project

1. Create `guides/<project-id>.json`, using the template below. The file name must match the `p=` value: lowercase letters, numbers and hyphens.
2. In `projects.json`, set that project's `"guide_url": "guide.html?p=<project-id>"`.
3. Validate the JSON on jsonlint.com, commit and push.

```json
{
  "id": "my-project",
  "project_id": "my-project",
  "title": "Guide title",
  "subtitle": "One sentence: what the reader will build.",
  "platform": "Main platform (optional)",
  "duration": "1–2 weeks (optional)",
  "repo_url": "https://github.com/alqahysa/my-project",
  "outcomes": ["What they'll have at the end", "Another outcome"],
  "architecture": null,
  "intro": [
    { "type": "p", "segs": [{ "t": "Intro paragraph. " }, { "t": "Bold part", "b": 1 }] }
  ],
  "steps": [
    {
      "id": "step-1", "num": "1", "title": "First step", "layer": "setup",
      "tip": "One practical tip.",
      "blocks": [
        { "type": "p", "segs": [{ "t": "Explain the step. Use " }, { "t": "inline code", "c": 1 }, { "t": " like this." }] },
        { "type": "ol", "items": [[{ "type": "p", "segs": [{ "t": "Do this first" }] }], [{ "type": "p", "segs": [{ "t": "Then this" }] }]] },
        { "type": "code", "lang": "python", "text": "print('hello')" },
        { "type": "h", "level": 3, "text": "A sub-heading" },
        { "type": "table", "head": [[{ "t": "Column" }], [{ "t": "Meaning" }]], "rows": [[[{ "t": "a" }], [{ "t": "b" }]]] }
      ]
    }
  ]
}
```

- **Block types:** `p` (text segments; `b` = bold, `i` = italic, `c` = code), `h`, `ul` / `ol`, `code`, `table`, `quote`, and `diagram`.
- **Layers:** a step's `layer` sets its coloured label. Use one of `setup`, `data`, `bronze`, `silver`, `gold`, `incremental`, `orchestration`, `bi`, `quality`, `cicd`, `ship`, `business`, `modeling`, `architecture`, `governance`, `testing`, `ai` or `help`.
- **Optional Arabic:** `title_ar`, `subtitle_ar`, `duration_ar`, `outcomes_ar` and each step's `tip_ar`. The step details stay in English, the same language as the tools.

**Diagrams** are small JSON drawings: boxes on a grid joined by arrows. Copy one from an existing guide file and edit it. Each box has `col` and `row`, and optionally `sub`, `step` (adds a clickable *Step N* tag), `tone` (`bronze`/`silver`/`gold`), `main`, `alert`, `span` or `shape: "diamond"`. Edges join two boxes, with an optional `label`. Set `kind` to `ok`, `fail` or `line` (a line without an arrowhead). Set `route` to `around` to send the arrow round the outside. `groups` draws a labelled frame around some of the boxes. A `datastory` diagram becomes the **Play the run** player: a list of `stages`, each with `title`, `text`, `head`, `rows` and `hl` (the rows to highlight).

---

## Publishing on GitHub Pages

1. **Create the repository.** On GitHub click **New repository** and name it exactly **`alqahysa.github.io`**. Set it to **Public** and don't add a README (this folder already has one).
2. **Push the files.** From this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/alqahysa/alqahysa.github.io.git
   git push -u origin main
   ```
   *(No Git? On the empty repo page, click **uploading an existing file** and drag in every file plus the `assets` folder. The hidden `.nojekyll` file is optional.)*
3. **Enable Pages.** In the repo go to **Settings → Pages**. Under *Build and deployment*, set **Source: Deploy from a branch** and **Branch: `main` / `(root)`**, then click **Save**.
4. **Wait 1–2 minutes**, then open **https://alqahysa.github.io**. You can follow the deployment under the repo's **Actions** tab.
5. **Add your CV:** upload it as `assets/cv.pdf`. The CV button stays hidden until that file exists.

### Preview locally

`fetch()` doesn't work when you open `index.html` straight from disk (`file://`), so start a tiny local server first:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

### Social preview

`assets/og-image.png` (1200×630) is the image shown when the link is shared on LinkedIn, WhatsApp or X. Replace it with your own image of the same size if you like. LinkedIn caches previews; use the LinkedIn Post Inspector to refresh it.
