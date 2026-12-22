---
# Copy this file to _research/<slug>.md. The file name becomes the address: /research/<slug>/.
# Keep published: false until counsel has read the passages on named companies and the gate sheet passes.
# This repository is public, so a draft saved here is readable on GitHub even while unpublished.
published: false
title: ""
slug: ""
subject: ""            # short label shown above the title in the list, e.g. North Korea
author: Jason Ahn
published_on: 2026-01-01
updated: 2026-01-01
last_modified_at: 2026-01-01   # keep equal to updated; the sitemap uses it
cover: /assets/img/research/<slug>/cover.svg   # 16:9 picture shown on the Research list
read_min: 10           # words in the body divided by 220, rounded up
evidence_cutoff: 2026-01-01
next_check: 2026-03-01
summary: ""
note_label: "Evidence check"
note: ""
query: ""
sources:
  - tier: P            # P primary, S secondary, T tertiary
    outlet: ""
    title: ""
    url: ""
    read: full         # full, partial or summary
    retrieved: 2026-01-01
---

## The short answer

Write the body in markdown. Use ## for sections and ### for sub-sections; both appear in the contents list.

To place a chart or drawing, put an include on its own line between paragraphs:

{::nomarkdown}
{% include research/figure.html src="/assets/img/research/<slug>/name.svg" alt="What it shows" caption="One or two sentences" %}
{:/nomarkdown}
