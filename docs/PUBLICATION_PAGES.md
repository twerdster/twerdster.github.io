# Publication project pages

The [homepage publication list](../index.html#publications) links project pages
beside the paper and poster resources for all 19 publications. It links 18
static project pages under `research/publications/` and the official project
page and code for the robot-free demonstrations paper. Publication titles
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

The generator writes the 18 local page files and manifest, a compatibility redirect
for the former directory, publication `academic_page` paths, homepage resource-row
project links, the marked publication
block in `llms.txt`, and sitemap entries. It preserves unrelated metadata and
existing document/viewer sitemap entries. `--check` reports stale output without
writing. Unlisted page files in `research/publications/` require review before
generation; they are not silently deleted. Stable publication slugs are recorded
in the generator. Add an explicit mapping when shortening a new title's URL.
For a publication hosted elsewhere, set `project_page` and any `code` link in
the content index and update its homepage resource row. The generator skips
these entries when building local pages, the manifest and the sitemap.

The generator does not download papers, create figures or run research code.
Page summaries describe the cited work rather than asserting reproduction of
its results. Some records have a formatted reference rather than a new,
inferred BibTeX entry. Existing BibTeX is embedded and downloadable where present.

## Local review

### Copies of existing project pages

RGBD-Fusion (CVPR 2015), Specular Depth Refinement (CVPR 2016), and Rule of Thumb
(BMVC 2015 / HandNet) reproduce the substantive contents of their existing
project pages in this site's layout. Each begins with the exact link text
`original project page here`. Their source URLs and structured content are in
[`original-depth-pages.json`](../data/research-pages/original-depth-pages.json)
and [`original-handnet-page.json`](../data/research-pages/original-handnet-page.json).
These are reviewed snapshots; regeneration does not fetch or rewrite sources.

The two depth pages retain their original abstracts, author/institution credits,
source figures, videos, publications and citations. Timing/accuracy claims in
the original abstracts describe the published research. RGBD-Fusion also links
its original extended abstract and author-provided MATLAB evaluation demo. The
demo remains a source download; no current execution is implied. Original figure
and citation copies have their source URLs recorded; original homepage figures
and paper files remain unchanged.

The Rule of Thumb page includes HandNet's dataset description, animation,
interactive examples, archive/preview links, split counts, calibration,
provenance and license distinctions. It embeds the unchanged local viewer at
`/HandNet/explorer/index.html?embed=1`. The existing `HandNet/handnet-page.js`
accepts height messages only from that exact same-origin frame, with finite
bounds. It does not change viewer assets, sensor data or normalization math.
Advanced coordinate/provenance notes and checksums use native disclosures.
Without JavaScript, static text, figures and download links remain available.
Never download the complete archives merely to test these page links.

Retain CC BY 4.0 data attribution, MIT viewer terms and the historical MATLAB
code's separate terms. The template license does not relicense paper content,
source figures, MATLAB code or datasets. See the original-page
[asset attribution](../assets/publications/original-project-pages/ATTRIBUTION.txt).

### Page checks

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

## Updated RGBD-Fusion code

The RGBD-Fusion media record also links the dedicated `twerdster/rgbd-fusion`
repository. Label it an independent Python CPU reference, separate from the
protected MATLAB solver and its paper benchmarks. Keep the original download
and source attribution. The new reference also has a homepage Code & Data
entry, synchronized in `data/site-content.json` and `llms.txt`. Do not label it
as the Specular Depth Refinement implementation. Numerical validation belongs
in the code repository; website checks validate links and presentation.

## Photometric-stereo code and examples

Near Field (SIAM 2014) and Close Range (3DV 2014) share the supporting Python
code and notebook at `twerdster/near-field-photometric-stereo`. Each media record
links the code and Colab notebook. The notebook generates sample inputs,
reconstructs surface depth, plots results and exports geometry. Keep the visible
text focused on the papers and how to use the examples; implementation history
and detailed validation belong in the linked repository guides. The shared
Code & Data card is one resource.

## Patch-space Beltrami paper notebook

The SSVM 2011 publication links the supporting code and
`notebooks/Patch_Space_Beltrami.ipynb` in `twerdster/beltrami-denoising`.
Its examples generate noisy inputs, run the image filter, compare results and
export arrays/metrics. A selected Table 3 example is available separately.
The existing homepage Code & Data card also links the notebook and retains
its iPhone app link. This remains one software resource. Preserve the distinct
2012 point-cloud publication's code description; the image notebook belongs
to the 2011 paper. Keep implementation and validation details in the linked
code repository.
