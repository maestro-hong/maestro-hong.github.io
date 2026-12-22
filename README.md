# maestro-hong.github.io

Source for [unio-analytics.com](https://unio-analytics.com), built by GitHub Pages (Jekyll).

## Monthly email signup

The signup form above the footer links on every page comes from `_includes/subscribe.html` and posts to Buttondown. The Buttondown username is set once, as `buttondown` in `_config.yml`. Each signup is tagged `site-en` or `site-ko` by the language of the page, so the subscriber list shows English and Korean readers separately. Form text lives in `_data/i18n.yml` (the `subscribe_*` keys).

## Tracking fields

Five front-matter fields on each entry are for tracking. The site does not show them yet.

| Field | What it records | Values |
|---|---|---|
| `ai_claim_basis` | What the claim that AI was involved rests on | `court`, `described`, `statement`, `media`, `none` (defined in `_data/claim_bases.yml`) |
| `detection_path` | How the case first reached investigators or the public | `provider`, `referral`, `victim`, `business`, `disclosure`, `outside`, `police`, `unknown` (defined in `_data/detection_paths.yml`) |
| `safeguard` | The protection the conduct had to get past | `identity-check`, `voice-video-check`, `payment-control`, `platform-detection`, `staff-procedure`, `account-security`, `system-isolation`, `due-diligence`, `provider-safeguards`, `unknown` (defined in `_data/safeguards.yml`) |
| `safeguard_outcome` | Whether that protection held | `bypassed`, `caught`, `unknown` (defined in `_data/safeguard_outcomes.yml`) |
| `next_check` | When to look at the case again | A date (see below) |

**Setting `next_check`**: the next known court or agency date plus one day. With no known date, 30 days out for a case that is still active and 90 days when nothing is pending. Leave it empty when the case is closed. A date in the past means the check is overdue.

Code the other four from what the sources say, not from what seems likely. When no source says, use `unknown`. Record the safeguard even when AI's role is unproven; `ai_claim_basis` lets you filter those cases out when counting.

Korean translations in `_entries_ko/` leave these fields out. The English file holds the values.

## Korean edition

English pages keep their addresses. Korean pages mirror them under `/ko/`.

| English | Korean |
|---|---|
| `/` | `/ko/` |
| `/entry/<file-name>/` | `/ko/entry/<file-name>/` |
| `/category/<slug>/` | `/ko/category/<slug>/` |
| `/stats/` | `/ko/stats/` |
| `/methodology/`, `/about/` | `/ko/methodology/`, `/ko/about/` (not written yet; the Korean menu links to the English pages until they exist) |

**Adding a Korean entry**

1. Copy `_entries_ko/template.md`.
2. If it translates an English entry, give it exactly the same file name as the English file (for example `_entries/AI-walmart-fraud.md` → `_entries_ko/AI-walmart-fraud.md`). Addresses come from the file name, not the `slug` field.
3. Set `published: true`.

**The EN / KR switch** sits at the right edge of the screen (in the header on phones) on every page. It goes to the same page in the other language when one exists, and otherwise to the other language's front page.

**Korean lists** (front page, categories, stats) show every entry: the Korean version where one exists, and the English entry, marked 영문, until it does.

**Where Korean text lives**

- Menu, labels and footer: `_data/i18n.yml`
- Category and status names: the `*_ko` fields in `_data/categories.yml` and `_data/statuses.yml`
- Front page and stats page text: `ko/index.html`, `ko/stats.html`

**Feeds**: `/feed.xml` (English) and `/ko/feed.xml` (Korean).

## Research (long analyses)

The **Research** page (`/research/`) lists longer pieces, one subject each. They are separate from the entries: an entry is one case, a research piece is an analysis across cases.

**Add a piece**

1. Copy `_research/template.md` to `_research/<slug>.md`. The file name becomes the address (`/research/<slug>/`), not the `slug` field.
2. Fill in the front matter. `subject` is the short label shown above the title in the list. `published_on` is the date shown to readers; use it instead of `date`, because Jekyll hides any document with a future `date`.
3. Write the body in markdown. `##` and `###` headings build the contents list automatically (`assets/js/research.js`).
4. Charts and drawings go in as includes on their own line between paragraphs. `_includes/research/figure.html` places a drawing with a caption. Drawings live in `assets/img/research/<slug>/`.
5. Set `published: true` only after counsel has read the passages on named companies and the gate sheet passes. This repository is public, so an unpublished file is still readable on GitHub: do not push the piece, its `_includes/research/` files or its images until release day, and add them in the same commit that sets `published: true`.

**Files**: `research.html` (the list), `_layouts/research.html` (a piece), `_includes/research-row.html` (one row), `assets/css/research-figures.css` and `assets/js/research.js` (loaded on piece pages only), research block at the end of `assets/css/style.css`.

**Korean**: the nav shows "연구" on Korean pages and links to the English list for now. Research pieces have no Korean twin yet.

The Research link in the menu and footer appears only once at least one piece is published, so nothing points to an empty page.
