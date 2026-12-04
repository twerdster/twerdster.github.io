# Maintain the academic website

## WinQI generated-camera replays

Keep the CoBe page and existing WinQI Code & Data entry synchronized with
`data/research-pages/publication-media.json`, `publications.json` and the content
index. The new reconstruction and camera replay links point to the WinQI repo's
`updated/reconstruction`, `updated/camera_replay` and `docs/CAMERA_REPLAY.md`.
Retain the earlier decoder sample, original papers and upstream CoBe application.

Distinguish the decorative 30 fps RGB track labels from the separate 120 fps,
2 ms, 40-symbol/s coded-ID replay. Report observation counts and confirmed IDs
for their actual frame/view scope; unmatched labels remain unverified. Keep
compute-only timing exclusions and generated-image/physical-system limits.
The Blender room and poses are newly inferred, not geometry estimated from RGB.
The coded video plays at quarter speed. The optional room poster is a local,
unchanged copy with contain fitting so its credit remains visible. Keep video
requests deferred until Play and direct watch links usable without JavaScript.
Verify public source/guide/media paths after the WinQI repo is published and
before pushing website links. Rebuild and check the existing publication pages.

## Publication descriptions and the Deep Stereo example

Keep a factual short description in each local publication's
`short_description` record. The generated header and search metadata use the
same text. Check author names and order against the paper or its citation.
Link Aaron's author entry to the homepage Person identifier.

The Deep Stereo demo is declared in `publication-media.json`.
Refresh `assets/publications/deep-stereo-demo/comparison.json` and
`comparison.png` together from the default calibrated CLI run. Refresh the asset hash suffixes in the
demo fragment with the new files. The browser selects matching and CRF
stages from that export. Verify the listed units,
visible-pixel mask, error counts, controls, and static fallback. Keep the
paper's dataset splits, pipelines, and Table 1 values in their separate
evaluation record. Keep the code, notebook, and demo links synchronized in
the homepage, content index, and `llms.txt`.

## Search discovery

Rebuild the sitemap with `python3 scripts/build-research-pages.py` after
changing public research, thesis or demo links. Verify the deployed sitemap
and the HTTP status and indexing directives of each changed URL. Preserve the
root IndexNow verification file when publishing. For public URLs that change,
send a batch of canonical URLs for this host to `https://api.indexnow.org/indexnow`
with the root text file's key and URL. Use Search Console for Google's sitemap
and URL inspection. If the XML fetch fails, submit the generated
`/sitemap.txt` as a fallback. Both sitemap formats use the same URL list.
IndexNow and Search Console submissions request crawling.
Confirm actual inclusion separately in the engine's index.

Keep thesis landing pages under `research/theses/`. Register each page in
`theses[].academic_page` in the content index, link it from the homepage's
Theses section and update the linked entry in `llms.txt`. Use the thesis
title page and abstract for public metadata. Link the original PDFs at their
stable root URLs and verify that the site generator includes both formats.

## Official project page for the robot-free demonstrations paper

The 2026 NeurIPS workshop paper links to the official project page and GitHub
repository from its homepage publication row. The content index records these
as `project_page` and `code`. The generator builds 18 local pages for the 19
publications and leaves the external project's resource row in `index.html`.
The former local copy is removed from the generated manifest and sitemap.

## Google Search Console ownership

The root Google verification HTML file supports the HTTPS URL-prefix property
for this site. Keep the file at its original public path and preserve its
contents when deploying. The public sitemap is at `/sitemap.xml`. Use Search
Console's URL Inspection report to check Google's index status for a page.

## Patch-space Beltrami paper notebook — 2026-11-29

The SSVM 2011 publication now links the supporting Python code and
`notebooks/Patch_Space_Beltrami.ipynb` in `twerdster/beltrami-denoising`.
Descriptions focus on the filter, grayscale/RGB examples, an optional Table 3
example and result exports. The existing Code & Data card adds Colab and keeps
its iPhone app link; the content index remains at 16 software/data resources.
The distinct 2012 point-cloud code record, paper citations and figures are
unchanged. Keep detailed numerical qualifications in linked implementation
and validation notes. Claude reviewed the draft and revision; the notebook card
now names a generated sample explicitly. Publish these links after the notebook exists.

The generator check and eight focused Chrome contexts passed: homepage and
2011 publication page at 390/1440 pixels, JavaScript on/off, decoded images,
repository/Colab links and no overflow or page errors. Other 18 publication
pages, including the 2012 point-cloud page, remain byte-identical. README
resource counts already match 16 and do not need changing.

## Photometric-stereo presentation — 2026-11-29

Aaron requested that the photometric-stereo code read as supporting code and
samples for the papers. The two publication-page cards, homepage Code & Data,
JSON index and llms now describe the Python inputs, reconstruction, examples,
plots and notebook directly. Preserve source attribution, notices and technical
qualifications in the linked code documentation. Do not lead these resource
cards with recovery, preservation or migration history. Actual Claude review
recommended consistent paper names and concrete example sizes/exports; those
wording changes were applied. URLs, layout, counts, scientific claims, paper
text and original figures are unchanged.

## Photometric-stereo Python notebook — 2026-11-29

Near Field (SIAM 2014) and Close Range (3DV 2014) now link the shared
`twerdster/near-field-photometric-stereo` source and Colab notebook on their
existing publication pages. The repository separates original research code,
Python translations and independent baseline replacements; its validation
records document archived-input parity and remaining paper/source differences.
The default notebook generates its input. No private archive or capture is
published with these website links.

Code & Data has one new shared resource, bringing its content-index count to 16.
HTML, JSON, README and llms are synchronized. Other 17 publication pages and all
original figures/papers remain unchanged. The generator check and 12 focused
Chrome contexts passed: homepage and both changed pages at 390/1440 pixels,
JavaScript on/off, image decoding, 19 publication links, repository/Colab links,
no overflow and no page errors. Grouped software cards are not repository counts.
Website checks do not establish scientific accuracy or a managed Colab run.

Keep publication-page source records in data/research-pages/publication-media.json.
Rebuild with python3 scripts/build-research-pages.py and --check, preserve source
attribution and keep these context files synchronized before committing.

## Tested RGBD-Fusion reference repository — 2026-11-27

A dedicated twerdster/rgbd-fusion repository now holds a new independent Python
CPU reference, its synthetic demo, tests and numerical validation records. The
publication media registry and generated RGBD-Fusion page link it beside the
unchanged original MATLAB ZIP. The new solver is explicitly separate from the
protected original, original benchmarks and the CVPR 2016 specular method.

Code & Data now has 15 resources, including this reference; HTML, site-content
metadata, llms and README counts are synchronized. HandNet's existing code link
is labeled original and updated code. There are ten source cards: nine GitHub
cards across eight distinct repositories and one original MATLAB download.

The installed new reference passed 48 parametrized checks; bounded synthetic
and photographic-input checks, convergence limits and exact scope live in its
code repository. Original MATLAB was not executed. Website checks are separate:
the generator check passed and eight Chrome contexts (390/1440 pixels, JavaScript
on/off, homepage and RGBD page) retain 19 publication links, both code cards,
loaded images and no overflow/runtime errors. No other publication page changed.
Keep the existing original project content and all attribution.


## Copies of existing project content — 2026-11-27

Aaron asked the three existing-project publications to show the exact top link
text "original project page here" and reproduce their original content in the
current Nerfies layout. RGBD-Fusion and Specular Depth Refinement now retain
full original abstracts, historical author/Technion/MIT credits, original wide
figures, videos, publications and citations. Abstract timing/accuracy claims
remain attributed to the original CVPR papers. RGBD-Fusion also includes its
original extended abstract and MATLAB evaluation-demo download; no MATLAB run
or new benchmark is implied. Two dead Technion project URLs on the homepage
now point to the live author pages.

Rule of Thumb includes the existing HandNet project/dataset content: acquisition,
counts, animation, local interactive examples, coordinate/calibration and
normalization notes, downloads/previews, archive checksums, provenance and
licenses. It retains the 20-local-example/eight-pair, 96-row-preview and complete
archive distinctions. Data CC BY 4.0, viewer MIT and historical MATLAB terms
remain separate. The original HandNet portal, viewer, datasets and mathematics
are unchanged. Its existing strictly same-origin/frame-bound height handler is
reused on the publication page. Advanced notes use native disclosures; static
figures and links remain accessible without JavaScript.

Reviewed source snapshots are data/research-pages/original-depth-pages.json
and original-handnet-page.json. The generator uses them without network access.
Two source figure files were copied unchanged into
assets/publications/original-project-pages/, with source citation copies and
attribution. The other 16 publication HTML files remain byte-identical; original
homepage figures, paper files, source metadata, nonpublication sections and
withdrawn demos remain unchanged. Nine code/source cards now include eight
repository links and the newly verified MATLAB ZIP download.


Source coverage passed for both original abstracts, author/affiliation credits,
figures, citations and all source resources. HandNet's eight sections, four
tables, two figures and all 21 resource links are present. Chrome checks passed
in 12 page contexts (three pages at 390/1440 pixels, JavaScript on/off), two
standalone viewer contexts and six citation copy/download cases. The embedded
viewer loaded all 20 samples and eight pairs at both widths, retained six source
measurement rows, resized correctly and rejected invalid origin/source/type or
out-of-bounds height messages. Standalone orientation controls preserved numeric
source tables. Native disclosures and static fallbacks work. There was no
page overflow, runtime error, initial external request or large archive download.
The other 16 publication HTML files remain byte-identical, all original HandNet
files remain unchanged and source metadata is unchanged. These are page/viewer
checks, not a new scientific or physical-device validation.

## Publication project pages — current scope, 2026-11-27

Aaron requested individual Nerfies-template pages for the 19 publications.
Each homepage publication now has an explicit project page link beside its
paper/poster resources; titles remain plain text and direct resource URLs are
preserved. The separate directory was removed. Its old research/ URL is a
minimal noindex redirect to /#publications; project-page navigation and footers
return directly to that main-page section. No catalog or search UI remains.

The verified media registry is data/research-pages/publication-media.json.
Public videos use inline click-to-load players; YouTube embeds use the
privacy-enhanced domain and direct MP4 media has an explicit MIME type. No
external media request occurs before the visitor selects Play video. Direct
watch links work without JavaScript. The old Beam/prism video is private and
has an availability note and historical link, with no play control. Private
Drive video links were not restored. Source-code sections identify verified
repositories and distinguish recovered research from maintained implementations.

The 19 static pages remain under research/publications/, with their existing
figures, short verified overviews, resource links and citations. All 20 original
figure files and paper files remain unchanged. The initial source review and
two factual BibTeX corrections are retained. Theses, Code & Data, supervised
student projects, HandNet and withdrawn student demos are outside this work.

Use python3 scripts/build-research-pages.py and --check. The standard-library
generator maintains the page HTML, resource-row links, academic_page fields,
manifest, marked llms block and sitemap. The former directory has no sitemap
entry. Overview text is in data/research-pages/publications.json; the media
registry records verified video/code associations and availability. Read
docs/PUBLICATION_PAGES.md for workflow, source limits and attribution. Keep these
context files synchronized before every commit; retain publication-only scope.

Verified registry scope: eight publication records, four public videos, one
private historical video and eight repository cards across seven repositories, plus the original RGBD-Fusion
MATLAB demo download. Code sections appear on seven publication pages; the Beam scanner card is explicitly
related student work with separate credits, not the poster implementation.

Focused Chrome checks passed at 390/1440 pixels: four homepage contexts with
JavaScript enabled/disabled, 16 changed media/code page contexts, and static
navigation/resource checks for all 19 pages. Exactly 19 project-page links are
second in their resource rows; titles are plain and all existing resource URLs
remain. Nonpublication homepage bytes and all site-content metadata are
unchanged. Public YouTube buttons create the correct privacy-enhanced iframe
only after activation. The pinned Winqi MP4 loaded 1600x900/12-second metadata
and played from a single click at both widths; its HTTP Content-Type is
octet-stream and its declared media type is video/mp4. The private Beam record
has no player. Themes and citation controls passed focused checks. There was
no initial external request, overflow, page error or missing local asset.
Static checks resolved 327 local destinations and preserved all 20 figure files.
These checks do not establish physical-device or scientific-software behavior.

Template website pin c5399bf2fb40135fbe80d7d0a337aa0eff264e3a, local Bulma 0.9.1,
Nerfies CSS and font notices remain. CC BY-SA layout, MIT/OFL dependencies and
original academic-material terms stay separate. Website/player checks do not
establish scientific reproduction, model accuracy or physical-device coverage.

## Hand tracking original-materials scope — 2026-11-20

Removed Hand tracking’s separately authored browser-demo link and updated-demo
metadata from the homepage, content index and resource guides. Sa’ar Zehavi’s
historical card, description, image, recovered original source, report, draft
slides, video and repository links remain unchanged. The current directory has
23 student demo links among 26 projects; historical source counts and all other
project records are unchanged. Earlier dated 24/25-demo records describe older
snapshots. README setup/counts, site runtime, styles and figures need no change.

Keep Hand tracking’s recovered original source and historical materials; do
not restore its updated browser implementation or demo links without a new
request.

Focused Chrome checks at 390/1440-pixel widths passed with JavaScript enabled
and disabled: Hand tracking’s credits, description, 184×115 thumbnail and five
historical/repository links remain; only the new browser-demo link is gone.
All other content-index values match the previous revision, and there are 23
updated-demo records. The four changed Markdown guides render with GitHub GFM
and their relative links resolve. No runtime, style, application or original
source changes are part of this website update.

## Hebrew Speech historical-only scope — 2026-11-20

Hebrew Speech Recognition on iPad now retains only its historical description,
Nadav Merlis and Liora Neeman’s credits, original thumbnail and repository link.
Removed the browser-demo link and updated-demo metadata from HTML, JSON and
resource guides to match removal of that implementation from the project
repository. Original application source remains unrecovered. There are 24
student demo links among 26 projects; other category counts are unchanged.
Earlier dated 25-demo checks below describe the previous snapshot. Runtime,
styles, figures and unrelated project entries are unchanged.

Keep Hebrew Speech historical-only: do not restore updated code, browser-demo
resources or claims of original application recovery without a new request.

Targeted Chrome checks at 390/1440-pixel widths passed with JavaScript on/off:
all 26 project cards remain, the historical Hebrew Speech card has only its
repository link, all homepage images decode and there is no overflow, page
error, missing asset or external request. Theme, publication filter, citation
fetch/copy/download, archive fallback and unchanged standalone/embedded HandNet
checks passed. Non-Hebrew content-index values match the previous revision.
The four changed Markdown guides render with GitHub GFM and their relative
links resolve. README setup/counts were reviewed and need no change. These
are website checks; no application or speech-recognition test was performed.

## Current student-project update — 2026-11-17

Current index: 26 student projects, 16 repositories with historical source or pinned public upstream, 19 publications and 14 Code & Data entries. Earlier dated counts below describe earlier snapshots. TermiNet adds Itai Caspi's Spring 2016 work (GIP listing 2017), an unchanged public source subset and fixed original upstream, plus a new browser policy lab and historical playback. It does not run the legacy model. Original GIP animation bytes match the private final-submission image; private archive/report/slides stay private. The site retains generic content and unchanged navigation/runtime. Student demo resource links will be verified before publication and distinguish illustrations, saved-output viewers and algorithm execution. GrayOwl stays source-free with no runnable-demo addition.


Read SUMMARY.md first, then this file, AGENTS.md/README.md and the relevant HTML, content
index, source/provenance and validation records. Keep SUMMARY.md and this file
accurate before every commit. New commits use Aaron Wetzler with
409920+twerdster@users.noreply.github.com; preserve historical authors/revisions.

## Content and documentation

Use direct academic/technical prose. Explain inputs, operations, outputs and
limitations; distinguish maintained content, historical recovery, source
inspection and executed validation. Label schematics, procedural data and
untrained examples. Do not turn file/test counts into correctness or model
performance claims. Keep essential local requirements in README, longer
maintenance/provenance material in the linked guides, and original citations,
credits and license boundaries intact.

Update index.html, data/site-content.json and llms.txt together when academic
resources change. For documentation-only revisions, explicitly check that
runtime/content/index/llms updates are unnecessary. Publications, student
projects, theses and code/data stay separate; combine duplicate conference and
preprint records. Preserve archive redirects, no-JavaScript links and BibTeX.
Verify new factual publication metadata against primary sources. The current role is CTO of an unnamed early-stage company building toward a
future enabled by Physical AI. Preserve the approved biography opening and do
not add an employer name or link without a new request.
Use `Current` as the current-role label in the Experience list.
Add Camerai/Apple material only with approved public text/media.
Keep the opening profile header to the name, portrait and social links.
Role/history prose belongs in About Me and Experience, without repeated
role or previous-employer lines beneath the name.

Preserve the homepage order About Me, Publications, Theses, Code & Data,
Student Projects, Experience & Education, Research Videos and Patents. Each
section uses its own native details/summary control, expanded by default with
no persisted collapse state. Retain section/heading IDs and legacy aliases;
do not make this an exclusive accordion. Same-page links reopen their target
section with JavaScript, including repeated current-hash clicks. Native
heading controls must remain usable without JavaScript. Print all sections
and restore their previous states afterward. The shared script and stylesheet
also serve HandNet, so keep homepage-specific behavior optional there.

## Source, data and figures

Preserve the exact approved figures and provenance. All publication,
student-project and undergraduate-thesis frames remain 184 by 115 pixels on
phone/desktop. Keep the supplied NeurIPS JPEG in full and source-panel alignment
for CoBe/Deep Stereo. CSS fitting/brightness is display-only, not scientific
processing. Do not invent unavailable figures or detector output.

Keep the HandNet 20-row/eight-pair local viewer distinct from the 96-row research
preview and full archives. Preserve sensor units, source IDs, camera conventions,
raw-table invariance during display rotation and ground-truth normalization
labels. Local runtime needs same-origin assets, not a CDN/Hugging Face iframe.
The parent accepts height messages only from the same origin and viewer frame;
retain stable intrinsic sizing. Data CC BY 4.0, viewer/Three.js MIT and historical
MATLAB terms remain separate.

Keep student source_status, repository/source/notebook links and provenance
truthful. Original source snapshots and public submodule pins belong in their
project repos; reviewed ports remain separately labeled updated work.
GrayOwl stays documentation-only: no source, updated code, notebook/Colab link
or source-bearing history may be restored without a new explicit request.
Keep CutOut's author-supplied original Android source under its explicit
android-app link, separate from the related prototype of unverified authorship
and the updated Python exercise. The historical Eclipse interface remains
unbuilt. Keep separately recorded updated/native, updated/desktop and
updated/android, updated/ios and updated/browser execution distinct from original-app validation
and the earlier 16 Python tests. Native macOS and Ubuntu Linux records have
separate dependency environments. Linux checks cover the native CLI, not the
drawing interface; external system OpenCV is not sanitizer-instrumented. Link
the durable Linux validation JSON and retain the run URL as metadata. Keep each
mobile 14-case fixture record
separate from actual interface tests; generic build instructions and declared
minimum versions are not additional runtime evidence. A UI runner that builds but stops
before executing test cases must remain recorded as unexecuted, not as an
interface pass. Do not infer general
OS/device compatibility, photographic accuracy, cross-device bitwise identity
or historical APK equivalence. Link platform guides and completed validation
records using generic instructions; keep signing/device identifiers private.
Retain missing dependencies and third-party terms in the project repo.

Never stage raw mail/archive evidence, private endpoints/identifiers,
credentials, signing material, proprietary SDK binaries or unreviewed personal
data. Scan/OCR/render recovered documents, including raster screenshots and
embedded objects, before publication. Existing multi-view database-screenshot/history
and QRoom deployment warnings remain. Retain per-file sanitization manifests
and review custom SDK/vendor terms even when generic scanners pass. Source
publication alone does not establish licensing or safe execution.

## Verify and publish

Serve via Python 3 / npm run dev; use a task-specific loopback port if the existing
server is running. Do not modify installed LaunchAgent/Tailscale services for a
documentation check; docs/MAINTENANCE.md records their historical setup.

For page/resource changes, validate desktop/phone layouts, images, filters,
citation fetch/copy/download, theme state, no-JavaScript links and archive
redirects. Check standalone/embedded HandNet controls with external requests
blocked. Distinguish current checks from previous recorded results. When archive
mapping/filesystem code changes, run its existing six offline regressions and
check captured-manifest compatibility; no full recovery download is needed.
For disclosure changes, check all eight controls by pointer/Enter/Space,
fragment and legacy-alias reopening, same-hash clicks, active navigation,
filter/citation state across toggles and print-state restoration.

Inspect newly staged files as well as tracked edits. Run git diff --cached
--check, verify Markdown rendering, repository-relative links, images and source
scope, then reread/synchronize both context files. Request real Claude editorial
review when directed; verify factual suggestions against code/records and
review substantial revisions again. Never claim a review/run that did not finish.

Push normally to existing main. History rewrites require an explicit request;
the 2026-11-13 cleanup was authorized separately. Use a fresh clone after that
cleanup, or rebase reviewed unpublished changes onto the new main. Do not merge
or push pre-cleanup history back. Preserve historical authors and dates when
cleaning content. Verify the Pages build and actual public changed URLs, not
merely the push. A static site build or browser check is not scientific-model
or legacy-app validation.

Author follow-ups must preserve the distinction between externally linked source
and imported/pinned code. Smartphone Game's source is linked, not imported;
CamPong and RiftFusion documents do not imply recovered application code.
Preserve preferred author-supplied public profiles and original document hashes.
Keep private correspondence and shared-folder access keys outside this site.

Hand tracking's newly linked April 2013 presentation is an unfinished historical
draft, with a first-order approximation step the author had already removed. Preserve its
original bytes and draft label; it does not supersede the June report or add
code/runtime validation. Keep individual author permissions scoped to their
actual replies and avoid adding duplicate resources when an author confirms
an existing link.

RobotRun’s browser implementation is new work under updated/browser/, not
recovered or compiled Unity source. Keep its play/code/setup/validation links
synchronized across index.html, data/site-content.json, llms.txt,
STUDENT_PROJECTS.md and docs/PROVENANCE.md. Preserve original
source_files=0, the historical screenshot and student attribution. Do not add it
to the fifteen historical source-bearing/pinned repositories or duplicate it
in Code & Data. Distinguish actual MediaPipe inference from prerecorded input,
unit tests with synthetic control inputs and live-person/device tests. The
new implementation’s chosen 1,000-metre course, ten-point coins and ten-second
fire reversal apply to this new implementation; no equivalence to the
historical game is claimed.

## GitHub README update scope

Aaron clarified on 2026-11-14 that New! badges and the exact Updated and ported
for modern hardware link belong in individual GitHub project READMEs, with
brief changes and further details in their updated sections. Do not add those
callouts, catalog navigation fields or an extra update guide to this website
for that repository task. Preserve the website's existing project/resource
links, HandNet viewer and approved content/layout. GitHub README work does not
require website changes.

## Recovered scanner sources

Beam’s current Eclipse tree, earlier Eclipse snapshot and Android Studio import retain separate version/provenance records; do not overwrite the original 27 source/config files or imply hardware/build validation from source recovery. Freehand Laser is the Slossberg/Wetzler/Kimmel research project, distinct from Freehand Voxel Carving. Link its repository from the publication and Code & Data; preserve the scoped MIT sample and third-party notices while excluding proprietary PointCloud SDK binaries/headers and private key/signing data. Source publication checks are separate from application execution. The current resource index has fourteen software/data repositories; historical records above may retain their earlier counts. Record reviewed source commit IDs in SUMMARY.md, verify public repository trees before publishing website links, and distinguish excluded private dependencies from claims that those dependencies are unavailable.

Keep the separately requested scanner simulation/replay links in the existing
Beam student row and Freehand Laser Code & Data row. Beam's new Android replay
processes generated Gray captures with supplied calibration; Freehand's native
iOS simulator replay processes generated PNGs and supplied poses/metric board.
Original full applications remain dependency-blocked. Link stable updated guides
and explicit synthetic results, preserve documented algorithm changes, and do
not infer physical camera/projector/laser accuracy, recovered tracking, live
capture or paper reproduction. These resource updates do not add cards, change
counts, alter Winqi/CoBe, or authorize the previously excluded New! badges. Verify
new source paths are published before publishing website links.

## CoBe / WinQI resource scope

The CoBe publication's `code` resource targets `twerdster/winqi`: archived WinQI MATLAB research and a separate updated binary-observation decoder. Keep its original research, new code and procedural demonstrations distinct from the upstream `baklawe/CoBe` camera/tracking application. Link validation/media records for their actual tested scope; do not infer camera, association, background rejection, pose, SLAM or historical Android execution. Aaron subsequently requested a separate Winqi Code & Data entry. Preserve that entry and its source, sample video, generated Blender scene, original Winqi v1 and later CoBe v3 paper links in synchronized HTML/JSON/llms records; the current software/data repository count is fourteen. Winqi and CoBe are versions of the same arXiv record, with separate authorship by version. Preserve the original CoBe car figure. Verify the reviewed public source tree, sample media and actual CI results before publishing the website link; a passing binary-model test suite or rendered replay does not validate the upstream camera/localization application.

## Award records and additional archival projects

Keep OpenFusion's 2013 Amdocs contest / March 2014 ceremony link distinct from
modern execution. CutOut's Amdocs and Intel Challenge records describe separate
2015 events. Preserve source-specific historical credits rather than replacing
them with a news story's credits.

Planar Marionettes/Puppify and Snake3D are separate student projects with original
lab images and public archival repositories. Preserve their authors, supervisors,
2016 project context and the 2016/2017 award distinctions. The 2017 ceremony's
repeated Marionettes entry is not a third project. Neither archival repository
has recovered historical application code. Puppify now has a separately labeled
new browser implementation; Snake3D has no verified current VR runtime. Do not
infer recovered code or source-bearing counts from either documentation or new
implementations. Keep
reviewed report links, figure provenance and code availability synchronized
across the HTML, JSON, llms, project directory and repository records. Current
student count is 25; software/data count remains 14 and historical source-bearing
or pinned project count remains fifteen.

## Puppify browser resources

Keep Puppify's browser app, new source, guide and validation links synchronized
across HTML, JSON, llms.txt, STUDENT_PROJECTS.md and provenance. The new
MediaPipe/Canvas 2D implementation uses a whole-person mask and geometric
body-part assignment; it does not run the unavailable Caffe/FashionPose,
Dijkstra/FIGTree or D3 implementation. Preserve source_status documentation_recovered,
original source_files=0, the historical pipeline figure and student/supervisor
attribution. New source is credited to Aaron Wetzler. Fixed photo cutouts,
joint correction and video-driven posing are separate from the original
photograph workflow and historical benchmark. Keep geometry tests, browser
workflow checks, phone viewport emulation and physical-device validation
distinct. No accuracy or original-runtime equivalence is established.

There are four document-only repositories, two introductory repositories and
two new browser implementations (RobotRun and Puppify) without recovered
historical source. Historical source-bearing/pinned repositories remain
fifteen, total student projects 25 and software/data repositories 14. No
website New! badge or duplicate Code & Data entry is needed. Publish and
verify the actual browser app and linked repository paths before publishing
the website resource update.

Puppify's sixteen browser cases are eight user flows repeated at two Chrome
viewports, not sixteen independent scenes or a photographic benchmark. The
recorded CPU delegate, single prerecorded subject/scene, procedural negative
controls and absence of physical-phone/Safari/Firefox/GPU checks remain scoped.

Puppify's thirteen geometry/data checks include mirroring asymmetric motion and
leaving a symmetric rig in its rest pose. Mirrored motion flips horizontal
coordinates and exchanges left/right anatomical labels; a coordinate flip alone
would send limb directions across fixed shoulder/hip attachments. Keep those
regressions separate from real-media browser flows and model accuracy.

Keep Puppify's local macOS/Chrome CPU record distinct from its successful Linux
GitHub Actions/Chromium repeat. Published app commit and CI run belong in JSON,
provenance and SUMMARY.md; repeated platform runs do not increase the number of
independent input scenes or establish untested device/browser compatibility.

## Student follow-ups and CutOut browser scope

Preserve CamPong's supplied author profile and linked source-recovery note while
historical application source remains unrecovered. Do not import a differently
identified scanner archive as CamPong or infer its authorship from delivery.
Individual author responses in linked repositories do not add a collective
license or runtime coverage. Keep correspondence and shared-folder keys private.

CutOut's browser interface compiles the same updated recovered C++ segmentation
core to WebAssembly; it is separate from the independent Python Fast Marching
exercise and unbuilt historical Android interface. Keep app/source/guide/checks
links synchronized across HTML, JSON, llms and provenance. Describe local pixel
processing, Worker execution and PNG outputs factually. Sixteen mask/alpha byte
comparisons are eight operator combinations on two inputs, not a photograph benchmark
or general equivalence claim. Keep interaction, viewport emulation, physical
device, browser family and deployment evidence separate. Original source files,
figures, attribution and mixed third-party terms remain preserved. Verify the
app and linked records are public before publishing website links; no new card,
Code & Data row or source-bearing count is warranted.

## Student demo resource checks — 2026-11-17

All 26 student project READMEs received actual Claude review. Every project except intentionally source-withdrawn GrayOwl now has a project-specific browser demo. Website resources link all 25 demos and identify recorded-output viewers, new illustrations, existing updated applications and synthetic feature calculations in machine-readable scope metadata; source availability remains separately recorded. TermiNet adds one historical source-bearing/pinned repository (16 total), not a recovered modern runtime. Long conversion and validation details stay in linked project guides.

Local website Chrome checks passed at 390/1440px with JavaScript on/off: all 26 cards/resources match JSON, images decode, 25 demo links are present, no overflow/page errors/external requests. Themes, filters and citation fetch smoke checks pass. These are site checks, not application or accuracy validation. The added TermiNet image is unchanged; other figures, navigation, styles and scripts are unchanged. Actual Claude review of the new TermiNet wording completed and factual suggestions were checked.

Independent final review checked 26 concise READMEs, 167 linked Markdown files, all 25 public demo URLs and source/updated boundaries. Generic path cleanup in the linked repositories preserves original source and keeps exact operator logs private. Current documentation revisions are bound in updated_browser_demo.documentation_commit; deployments and application checks remain separately scoped in each repository.

The optional macOS LaunchAgent example is now ops/org.example.academic-site.plist, with generic interpreter/checkout placeholders and log names. Removed personal checkout/hostname values from its active maintenance guide; exact prior records remain private. The plist parses successfully; no service was installed, changed or restarted. README and maintenance links are synchronized.
