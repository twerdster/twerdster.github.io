# Publication project pages

The 19 publications each have a static project page under
`research/publications/`. Each is linked beside its paper/poster resources in
the [homepage publication list](../index.html#publications). Publication titles
remain plain text. The original paper, code, data, video and citation URLs remain
available. There is no separate publication directory; its old URL redirects to
the homepage publication section for existing bookmarks.

These pages adapt the website branch of the
[RIPL Nerfies template](https://github.com/ripl/nerfies-template/tree/c5399bf2fb40135fbe80d7d0a337aa0eff264e3a).
They use its centered title, author and resource header, figure area, research
description and citation sections. Only publication pages are included. Theses,
Code & Data, supervised student projects and their application hosting retain
their existing pages and links.

## Edit and rebuild

Read `SUMMARY.md`, then `SKILL.md` and `AGENTS.md` first. Publication titles,
years, venues, original resource links and approved figures remain in
[`data/site-content.json`](../data/site-content.json) and the homepage. Verified
overview text, method notes, figure captions and supplementary source links are
in [`data/research-pages/publications.json`](../data/research-pages/publications.json).
Verified video and code associations are recorded separately in
[`data/research-pages/publication-media.json`](../data/research-pages/publication-media.json).
Use the exact publication title as each content record's `source_ref`. Correct
any bibliographic record against the paper or publisher rather than inferring
missing information.

Rebuild with Python 3; no package installation is required:

```sh
python3 scripts/build-research-pages.py
python3 scripts/build-research-pages.py --check
```

The generator writes the 19 page files and manifest, a compatibility redirect
for the former directory, publication `academic_page` paths, homepage resource-row
project links, the marked publication
block in `llms.txt`, and sitemap entries. It preserves unrelated metadata and
existing document/viewer sitemap entries. `--check` reports stale output without
writing. Unlisted page files in `research/publications/` require review before
generation; they are not silently deleted. Stable publication slugs are recorded
in the generator; add an explicit mapping when shortening a new title's URL.

The generator does not download papers, create figures or run research code.
Page summaries describe the cited work rather than asserting reproduction of
its results. The robot-free demonstrations page uses the confirmed workshop
record and supplied hardware figure; no unverified abstract or evaluation
results were added. Some records have a formatted reference rather than a new,
inferred BibTeX entry. Existing BibTeX is embedded and downloadable where present.

## Local review

Serve the repository root using the command in the main README. Check the
homepage publication rows and each project page at phone and desktop widths, with and
without JavaScript. Figures must load without cropping approved source panels;
paired stereo images share a display width while retaining their original
bytes and aspect ratios. Verify paper/resource links, author order, citation
copy/download and long-text wrapping. Theme and video-player controls are optional;
all publication content and resource links remain in the static HTML.

The layout styles, Bulma, fonts and optional script are local. No analytics,
external font service or CDN dependency is added. Public videos have inline
players that load only after the visitor selects Play video. YouTube uses its
privacy-enhanced embed domain; direct MP4 media uses the verified pinned source
URL and an explicit video MIME type. Direct watch links remain usable without
JavaScript. A video marked `available: false` is shown as a historical link and
availability note, with no player. The Beam/prism video is currently private; do
not infer public playback or restore private Drive links.

Code sections link the verified repositories and explain original/recovered
source versus maintained implementations. Repository association must be
supported by its own documentation or the paper, not inferred from a shared
topic. Code links and videos do not add new execution, reproduction or accuracy
claims. Verify initial pages make no external requests, player activation occurs
inside the page, direct video playback works where tested, and unavailable video
records offer no play control. Citation copying
uses the clipboard API when available; direct selection and BibTeX downloads
remain usable without it. Current browser checks establish website behavior,
not scientific accuracy, legacy software execution or physical-device coverage.

## Attribution and publication

Template revisions and terms are recorded in
[`assets/research/ATTRIBUTION.txt`](../assets/research/ATTRIBUTION.txt).
The adapted layout retains the upstream Nerfies CC BY-SA 4.0 terms; vendored
Bulma 0.9.1 retains its MIT notice. Existing Inter and JetBrains Mono fonts retain
their OFL notices. Paper content, figures, data and software keep their own terms;
the template license does not relicense those materials.

Review generated files, links, source claims and staged changes; synchronize
`SUMMARY.md` and `SKILL.md` before committing. Push through the existing GitHub
Pages workflow and verify the deployment and actual public page URLs. No
separate repository, application server or production build service is needed.
