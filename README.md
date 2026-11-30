# Hait Group Website

Official website for the **Hait Group** in the [Department of Chemistry at Columbia University](https://www.chem.columbia.edu/), led by Prof. Diptarka Hait. Built with [Jekyll](https://jekyllrb.com/) and [al-folio](https://github.com/alshedivat/al-folio) v1.x.

---

## Quick Start (Local Preview)

```bash
./bin/serve
```

Then open **http://127.0.0.1:4000/group-website/** in your browser (auto-reloads on file edits; local CSS, JS, and publication thumbnails are automatically cache-busted).

> **Note when editing `_bibliography/papers.bib`:** `jekyll-scholar` caches the parsed bibliography in memory while `./bin/serve` is running. After editing `papers.bib`, press `Ctrl-C` and re-run `./bin/serve` to preview bibliography changes locally.

- **Docker backup:** If you don't have Ruby installed locally, run `docker compose up` and visit `http://127.0.0.1:8080/group-website/`.
- **Optional formatting check:** `npm run format` (formats Liquid, Sass, YAML, and Markdown via Prettier).

---

## Where Everything Lives

| What you want to edit | File(s) |
| --- | --- |
| Group contact info, links, recruiting cards | `_data/site.yml` |
| Team roster (PI summary, postdocs, students, alumni) | `_data/people.yml` + photos in `assets/img/people/` |
| Dedicated PI page (`/team/pi/`) & Grad Students page (`/team/graduate-students/`) | `_pages/team_pi.md` (standalone editable) and `_pages/team_grad.md` |
| Publications list & TOC figures | `_bibliography/papers.bib` + images in `assets/img/publication_preview/` |
| Publication filter categories (9 topics) | `_data/publications.yml` |
| News announcements | `_news/YYYY-MM-DD-short-title.md` |
| Research areas (overview + dedicated `/research/<slug>/` pages + navbar dropdown) | `_research/*.md` + figures in `assets/img/research/` |
| CV web summary & LaTeX source | `_data/cv.yml` and `cv/cv.tex` (auto-compiles to `assets/pdf/diptarka_hait_cv.pdf`) |
| Future courses & paper highlight posts | `_teachings/` and `_posts/` |
| Columbia palette & modular styles | `_sass/_variables.scss`, `_sass/_themes.scss`, `_sass/_typography.scss`, `_sass/group/*.scss` |
| Local Sass cache-busting plugin | `_plugins/cache_bust_local_sass.rb` |
| Site-wide Jekyll / al-folio settings | `_config.yml` |

---

## Day-to-Day Editing Cookbook

### 1. Add a Publication

1. Add a BibTeX entry at the top of `_bibliography/papers.bib`:

```bibtex
@article{smith2027example,
  title         = {Example Paper Title},
  author        = {Smith*, J. and Doe*, A. and Hait, D.},
  corresponding = {Hait},
  journal       = {Journal of Chemical Theory and Computation},
  abbr          = {JCTC},
  volume        = {23},
  pages         = {1234--1245},
  year          = {2027},
  doi           = {10.1021/acs.jctc.xxxxxxx},
  arxiv         = {2701.00001},
  preview       = {publication_preview/smith2027example.png},
  keywords      = {wavefunction-theory, excited-states},
  selected      = {false},
  award         = {},
  note          = {}
}
```

2. **Field conventions:**
   - **Co-first authors:** Append `*` to each co-first author's last name (`Smith*, J. and Doe*, A.`).
   - **Corresponding authors:** Comma-separated last names in `corresponding = {Hait, Berkelbach}` (renders a gold envelope icon).
   - **TOC graphic:** Place a ~16:9 PNG/JPG in `assets/img/publication_preview/<key>.png` and set `preview = {publication_preview/<key>.png}`. Omit `preview` to show a clean venue/year placeholder card.
   - **Categories:** Use slugs from `_data/publications.yml` (`wavefunction-theory`, `dft`, `excited-states`, `xray-spectroscopy`, `quantum-dynamics`, `catalysis`, `machine-learning`, `quantum-algorithms`, `software`). To add or rename a category, edit `_data/publications.yml` once — both the left-rail filter buttons and paper tags update automatically.
   - **Preprints / open access:** Use `arxiv = {YYMM.NNNNN}`, `chemrxiv = {https://...}`, and/or `open_access = {https://...}` (`PMC`, `eScholarship`, `MIT DSpace`, `NSF PAR`, and `OSTI` labels are auto-detected).
   - **Selected papers on Home:** Set `selected = {true}` (restricted to papers where Dip is (co-)first or corresponding author).
   - **Preview locally:** Restart `./bin/serve` after editing `papers.bib`.

### 2. Add a Group Member or Edit the PI Page

- **New member:** Drop a portrait photo (4:5 aspect ratio works best) into `assets/img/people/jane_doe.jpg` and append an entry under `members:` in `_data/people.yml`:

```yaml
  - id: jane-doe
    name: Jane Doe
    role: phd # postdoc | phd | masters | undergrad | visitor
    title: Ph.D. Student, Columbia Chemistry
    photo: jane_doe.jpg # omit to show an automatic initials avatar
    photo_credit: ""
    blurb: Developing orbital-optimized DFT methods for excited-state dynamics.
    research: [excited-states]
    links:
      email: jane.doe@columbia.edu
      scholar: ""
      github: janedoe
```

  Members with `role: phd` or `role: masters` automatically appear on both `/team/` and `/team/graduate-students/`.
- **PI page (`/team/pi/`):** Edit `_pages/team_pi.md` directly — it is intentionally decoupled from the Home and `/team/` overview cards so you can add an extended biography or extra sections freely.

### 3. Post a News Announcement

Create a new file `_news/YYYY-MM-DD-short-slug.md`:

```markdown
---
layout: post
date: 2027-01-15 09:00:00-0500
inline: true
---

Our paper on **[topic](https://doi.org/10.1021/...)** has been accepted in *J. Chem. Theory Comput.*!
```

The latest 4 announcements appear automatically on the Home page; all announcements appear on `/news/`.

### 4. Edit and Compile the CV

- **Full PDF CV (`cv/cv.tex`):** Edit `cv/cv.tex` locally or directly in GitHub's web editor and push to `main`. The **Build LaTeX CV** workflow (`.github/workflows/build-cv.yml`) automatically compiles `cv/cv.tex` with TeX Live, commits the updated `assets/pdf/diptarka_hait_cv.pdf`, and triggers a fresh site deploy.
- **Local CV build:** If you have MacTeX/BasicTeX or Docker installed, run `./bin/build-cv`.
- **Web CV summary:** Edit `_data/cv.yml` (Appointments, Education, Honors & Awards, Teaching).

### 5. Edit Research Areas, Contact Info, or Recruiting Copy

- **Research areas:** Edit `_research/excited-states.md`, `_research/photocatalysis.md`, or `_research/nonlocal-correlation.md` (and their figures in `assets/img/research/`). Each file automatically generates a card on Home, a section on `/research/`, its own dedicated `/research/<slug>/` page, and an entry in the **Research ▾** navbar dropdown. Adding a new `.md` file to `_research/` wires up all four automatically.
- **Address, email, links, recruiting cards:** Edit `_data/site.yml` — updates Home, Team, Publications, CV, and Footer in one place.

### 6. Enable Teaching or Paper Highlight Posts (Future)

- **Teaching (`_teachings/`):** Add course markdown files in `_teachings/`, set `output: true` under `collections.teachings` in `_config.yml`, and add a `_pages/teaching.md` page with `nav: true`.
- **Posts (`_posts/`):** Add dated posts `_posts/YYYY-MM-DD-title.md` and a `_pages/blog.md` index page (`blog` and `teachings` styles and plugins are kept intact).

---

## Switching to Custom Domain (`haitgroup.com`)

When ready to move from `https://diptarkahait.github.io/group-website` to `https://haitgroup.com`:

1. In `_config.yml`, set:
   ```yaml
   url: https://haitgroup.com
   baseurl: ""
   ```
2. Add a file named `CNAME` at the repository root containing `haitgroup.com`.
3. In GitHub **Settings → Pages**, confirm Source is `gh-pages` (`/ (root)`) and set the custom domain to `haitgroup.com` (with Enforce HTTPS enabled).

---

## Maintenance & Reference Docs

- `docs/` retains `al-folio`'s user guides (`CUSTOMIZE.md`, `FAQ.md`, `INSTALL.md`, `TROUBLESHOOTING.md`) for offline reference.
- After editing any overridden `al-folio` layout/include/theme Sass file, run:
  ```bash
  bundle exec al-folio upgrade overrides accept --all
  bundle exec al-folio upgrade audit
  ```
