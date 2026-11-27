# Publication project pages

The 19 publications each have a static project page under
`research/publications/`. The directory at [`research/`](../research/index.html)
links every page and offers optional client-side search. Homepage publication
titles link to these pages; the original paper, code, data, video and citation
resource links remain available.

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
Use the exact publication title as each content record's `source_ref`. Correct
any bibliographic record against the paper or publisher rather than inferring
missing information.

Rebuild with Python 3; no package installation is required:

```sh
python3 scripts/build-research-pages.py
python3 scripts/build-research-pages.py --check
```

The generator writes the 19 page files, publication directory and manifest,
publication `academic_page` paths, homepage title links, the marked publication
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
publication directory and each new page at phone and desktop widths, with and
without JavaScript. Figures must load without cropping approved source panels;
paired stereo images share a display width while retaining their original
bytes and aspect ratios. Verify paper/resource links, author order, citation
copy/download and long-text wrapping. Search and theme controls are optional;
all publication content and resource links remain in the static HTML.

The layout styles, Bulma, fonts and optional script are local. The pages load no
analytics, external font service, iframe or CDN dependency. Citation copying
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
