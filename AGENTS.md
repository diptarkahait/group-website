# Agent & Contributor Guide — Hait Group Website

This repository is the **Hait Group** website (Prof. Diptarka Hait, Department of Chemistry, Columbia University), built as a customized user site on top of `al-folio` v1.x (`al_folio_core`).

## Architecture at a Glance

- **Single source of truth (`_data/`):**
  - `_data/site.yml` — group identity, Columbia address, contact email, external links, CV PDF path, and `/team/#join` recruiting copy.
  - `_data/people.yml` — group roster (PI + role categories + photo credits).
  - `_data/publications.yml` — 9 publication topic categories (`slug` + `label`) driving both `/publications/` filter buttons and paper topic pills.
  - `_data/cv.yml` — executive CV summary rendered on `/cv/`.
- **Content collections:**
  - `_bibliography/papers.bib` — all publications (`jekyll-scholar`, rendered via `_layouts/bib.liquid` + `assets/js/pub_filter.js`).
  - `_research/*.md` — 3 core research areas rendered on Home, `/research/`, dedicated `/research/<slug>/` pages, and the Research navbar dropdown.
  - `_news/*.md` — post-launch group announcements (July 2025 onward).
  - `_teachings/` & `_posts/` — intentionally preserved for future courses and paper highlight posts.
  - `_plugins/cache_bust_local_sass.rb` — ensures `bust_css_cache` hashes local `_sass/**/*` + `assets/css/*.scss` so CSS edits never serve stale cached stylesheets.
  - `cv/cv.tex` — standalone `revtex4-2` LaTeX CV (excluded from `_site/`; auto-compiled to `assets/pdf/diptarka_hait_cv.pdf` by `.github/workflows/build-cv.yml` or `./bin/build-cv`).
- **Styling (`_sass/`):**
  - Theme overrides: `_sass/_variables.scss` (Columbia palette + design tokens/mixins), `_sass/_themes.scss` (Columbia Blue light & Midnight Navy dark variables), `_sass/_typography.scss` (Avenir Next / Avenir hierarchy + Columbia Gold hover links).
  - Group partials (`_sass/group/`): `_primitives.scss`, `_home.scss`, `_research.scss`, `_team.scss`, `_publications.scss`, `_cv_news.scss`. Keep custom styles under `_sass/group/` so they never accidentally shadow `al_folio_core` gem partials.

## Local Build & Verification

```bash
# Live local preview (auto-detects Homebrew Ruby 3.3, disables ImageMagick via _config_dev.yml)
./bin/serve

# One-shot build check
/opt/homebrew/opt/ruby@3.3/bin/bundle exec jekyll build --config _config.yml,_config_dev.yml

# Keep al-folio override tracking clean after editing _layouts/, _includes/, or theme _sass/
/opt/homebrew/opt/ruby@3.3/bin/bundle exec al-folio upgrade overrides accept --all
/opt/homebrew/opt/ruby@3.3/bin/bundle exec al-folio upgrade audit

# Optional Prettier formatting
npm run format
```

## Key Conventions

- **No pure black/white:** Always use Columbia Blue neutral tokens (`--global-bg-color`, `--global-card-bg-color`, `--global-heading-color`, `--global-text-color`) from `_sass/_themes.scss`.
- **Columbia Gold hover:** Links and interactive accents use `--global-gold-color` on hover.
- **Publications hash safety:** `al-folio`'s `bibsearch.js` treats any `#hash` change as a search query; keep year-jump controls as `<button>` elements using `scrollIntoView` in `assets/js/pub_filter.js`.
- **Branding:** Present the group as the Hait Group in the Department of Chemistry at Columbia University; mention Flatiron Institute ICC on the PI's profile, CV, and postdoc recruiting card.
