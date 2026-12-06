# Content provenance and limits

The homepage combines maintained academic records with material recovered from
Aaron Wetzler's former Technion website. [ARCHIVE_RECOVERY_NOTES.md](../ARCHIVE_RECOVERY_NOTES.md)
and the repository-root `archive-manifest.json` describe the October 2019 Wayback recovery; later
content changes are recorded separately. `archive.html` now redirects historical
anchors, and the former page is retained in Git history rather than serving as
a second academic index.

## Publications and project materials

The current index contains 19 publications, 26 student projects, two theses,
14 software/data repositories, six research videos and nine patent groups. Conference/preprint records
are combined. Sixteen publications and two projects have BibTeX files. These
counts were checked against the tracked HTML/JSON, not inferred from a search
result count. Source URLs and figure references live in `data/site-content.json`.

The PhD thesis is *Topics in Computational Geometric Vision*, Technion,
August 2017, supervised by Ron Kimmel. `Wetzler-PhD-2017.pdf` retains the
151-page PDF recovered from Aaron's Drive. The separate undergraduate thesis
is the 2005 *Low Cost 3D Laser Scanning Unit with Application to Face Recognition*.
Papers, slides, ZIPs and third-party figures retain their native formats/terms.

The student-repository directory records historical source, pinned public
upstreams, partial recoveries and documents separately. Four updated Python
components have previously recorded unit tests/notebook executions: HeartBeat (20), Volume
Carving (16), Face Depth features (18) and CutOut Fast Marching (16). The 70 tests
refer to those specific components and were not rerun for this documentation
revision. They do not validate complete legacy
applications. GrayOwl code and its later geometry notebook were withdrawn;
only project information and public resource links remain.

Recovery excludes raw mail, credentials, signing material, unreviewed personal
data and proprietary dependencies. Per-project source manifests describe edits.
The multi-view iPhone slides have a database screenshot removed from slide 7;
older Git history still retains that screenshot. QRoom's archived PHP backend
has vulnerabilities confirmed by the earlier source audit and must not be deployed. Source availability
does not establish safe execution or permission to redistribute dependencies.

## HandNet

The maintained dataset page links seven native distribution archives on Hugging
Face. The tracked `HandNet/explorer/data/archive-manifest.json` records 214,971
original frames and 25,475,576,842 archive bytes; the original-frame count excludes
transformed variants. Archive hashes and sizes are in the
[dataset manifest](https://huggingface.co/datasets/twerdster/HandNet/resolve/main/manifest.json).
The Wayback recovery alone did not supply the full dataset.

The local viewer uses 20 precomputed rows, including eight matched pairs. The
separate research Space/Parquet preview has 96 rows. Display images, point
clouds, sensor labels and transformations demonstrate recorded annotations;
they are not a new trained detector, full raw-depth export or benchmark split.
The ground-truth normalization demonstration is distinct from learned inference.

Data are CC BY 4.0 with attribution, license link and change indication; please
also cite Wetzler, Slossberg and Kimmel's BMVC 2015 paper. Viewer source is MIT,
Three.js has its own MIT notice, and the historical MATLAB repository keeps
its original source terms. No new blanket license is applied to the site,
student code, papers or external assets.

## Author-supplied project resources, 2026-11-13

Smartphone Game now links [Idan Banani's source repository](https://github.com/IdanBanani/iOS-4-2D-game-for-iPad). Inspection at commit 270b45c found historical source and resources but no Xcode project/workspace; it has not been built and is not imported into this website or its archival repository.

[CamPong](https://github.com/twerdster/campong) adds the original poster, project overview and 15-slide presentation (with an embedded historical recording) supplied by Nofar Carmeli. Her supplied report matches the previously archived report byte for byte. The repository records the hashes and document/media inspection scope. Nofar's supplied public video and preferred website are linked; application source is still unavailable.

[Full positional tracking for Oculus Rift (RiftFusion)](https://github.com/twerdster/oculus-positional-tracking) now includes the original 13-slide presentation supplied by Dor Goldbaum and the authors' supplied public profile links. The presentation describes KinectFusion/Vicon alternatives and an API; the application source remains unavailable and no new headset/runtime test is claimed. Individual author replies do not add a blanket license or replace third-party terms. Raw correspondence and private access links remain outside the public repositories.

CamPong's homepage video link now uses the public YouTube URL supplied by Nofar; its title metadata identifies the Technion Pong project, but this update did not review its contents. The earlier Dropbox video URL remains in the CamPong README and original documents. Linking the Smartphone Game source does not assign reuse terms to the application or extend the bundled libraries' licenses to other material.

[CutOut](https://github.com/twerdster/cutout-android) now includes the original Android source supplied by Elad Richardson on 2026-11-13. The [Android source snapshot](https://github.com/twerdster/cutout-android/tree/main/source/original/android-app) contains the Java interface, JNI C++ code, resources and historical build metadata. [Source/build notes](https://github.com/twerdster/cutout-android/blob/main/docs/original-android.md) distinguish preserved original files from missing dependencies and unverified build/runtime behavior. The earlier three-file MATLAB/C++ prototype remains separate, with unverified authorship. The 16 Python component tests apply only to the new Fast Marching exercise; neither the recovery nor those tests validate the historical Android interface. Existing third-party notices remain in place, and Elad Richardson’s permission to host recovered project code is his permission only; it does not speak for other contributors, assign a blanket software license or authorize a new manuscript.

## Updated CutOut execution, 2026-11-13

The [native port](https://github.com/twerdster/cutout-android/blob/main/updated/native/README.md) adapts the recovered Android C++ segmentation operators to OpenCV 4: Lab color density through FIGTree or histograms, pixel-grid Dijkstra or MegaWave FLST followed by tree Dijkstra, and optional boundary-alpha refinement. The [desktop drawing interface](https://github.com/twerdster/cutout-android/blob/main/updated/desktop/README.md) and [new Android Java/JNI runner](https://github.com/twerdster/cutout-android/blob/main/updated/android/README.md) call that updated core. Fixes and wrapper behavior are documented separately; all 319 recovered Android files remain unchanged, and the historical Eclipse interface remains unbuilt.

The [native validation record](https://github.com/twerdster/cutout-android/blob/main/updated/validation/VALIDATION.json) reports 31 named ASan/UBSan checks on macOS arm64, repeated in a separate `-funsigned-char` build, 25 CLI cases (15 successful, including eight operator combinations on one photograph, and 10 expected errors), and six selected original-body fail/updated-pass comparisons. The sanitizer scope includes the port and bundled ANN/FIGTree/MegaWave sources, not separate OpenCV/system libraries. Separate interface records cover eight browser-to-native photograph operator choices at 390/1440 widths and 14 actual segmentation runs in an Android 14 ARM64 emulator. Counts describe specific execution/regression cases, not benchmark photographs or general correctness.

The single coffee photograph has no independent reference segmentation; no photographic accuracy value is reported. The same updated debug APK subsequently passed the 14 Activity/JNI segmentation cases on one physical Pixel 2 with Android 10/API 29 arm64-v8a: eight procedural ellipse operator combinations, four coffee cases at the 400-pixel working limit and two at full 600×400 input. All 14 supplied-seed mask/alpha checks and six hard/refined binary-mask pairs passed. This physical-device record remains separate from the Android 14 emulator record. Those Android checks do not establish other device/API combinations or cross-device bitwise equivalence. Linux and iOS results are recorded separately below. The new wrappers do not recreate the original camera/compositing/editing interface or establish numerical equivalence to its results. The earlier Python Fast Marching exercise retains its independent 16-test record. Attribution, hosting-permission scope and mixed third-party terms remain unchanged.

## CutOut platform interfaces

The updated core also supports an [iOS UIKit/Objective-C++ interface](https://github.com/twerdster/cutout-android/blob/main/updated/ios/README.md) and a [native desktop CLI](https://github.com/twerdster/cutout-android/blob/main/updated/native/README.md) with macOS and Linux build instructions. These are separately maintained updated implementations; they do not change the original Android snapshot or resolve the older prototype's authorship.

The [Linux validation record](https://github.com/twerdster/cutout-android/blob/main/updated/validation/LINUX_VALIDATION.json) records completed CI run 43465063049 on Ubuntu 24.04 with Clang 18.1.3 and OpenCV 4.6.0. It reports 31 native checks, repeated with unsigned char under ASan/UBSan, 25 CLI cases (15 successful including eight operator combinations on one photograph, 10 expected errors) and six isolated original-body fail/updated-pass comparisons. The sanitizer flags cover the port and bundled ANN/FIGTree/MegaWave sources; the separately installed OpenCV 4.6.0 package and system libraries are not instrumented, and leak checking is not claimed. This is native/CLI execution evidence, not a Linux drawing-interface or general segmentation-quality benchmark.

The iOS implementation has a recorded 14-case physical-device fixture batch: eight ellipse operator combinations, four coffee cases at a 400-pixel working limit and two full-input coffee cases. Its [platform record](https://github.com/twerdster/cutout-android/blob/main/updated/ios/VALIDATION.json) documents fixture execution separately from interaction tests. The declared iOS 16 minimum, simulator instructions and another platform's results are not additional runtime tests. The coffee photograph has no independent reference mask, and no cross-platform bitwise-equivalence claim is made.

The final [iOS device record](https://github.com/twerdster/cutout-android/blob/490992bbe3466577f0bc808ea500fc3901508efd/updated/ios/VALIDATION.json) pins the 2026-11-13 source/build snapshot: 14 saved runs, 70 PNGs and 98 files passed independent consistency checks. The current UI-test target builds, but its recorded attempt stopped at automation initialization before any test case started. The actual phone layout was inspected; that is separate from touch, picker and share interaction coverage.

## Later student replies, 2026-11-13

[Hand tracking's draft slides](https://github.com/twerdster/hand-tracking-pmd/blob/main/docs/real-time-hand-tracking-draft-2013.pptx) are the unchanged 59-slide presentation supplied by Sa'ar Zehavi. The draft was shared in April 2013, before the June report, and retains placeholder illustrations and a first-order approximation step that the author said he had already removed. It is historical design material, with no new tracking, accuracy or current-platform validation. The nine recovered source files and the June report stay unchanged. The [project provenance record](https://github.com/twerdster/hand-tracking-pmd/blob/main/PROVENANCE.md) records the exact original hash and distinguishes the draft from the June report and recovered source.

Sa'ar approved website inclusion on 2026-11-12 and supplied the slides in response to the public-archive request. This contribution adds no standard reuse license; the embedded third-party illustrations retain their original rights.

Amit Bekerman's response approves keeping RobotRun on Aaron's website with Amit credited by name; it supplies no Unity code or execution evidence. The two authors' individual replies retain their individual scope in the project README. Vlad Ostrovski's response confirms the already-linked RiftFusion historical video; it does not recover application source or establish a current working build. These replies add no blanket license. Raw messages and personal contact addresses remain private.

## RobotRun browser implementation, 2026-11-13

[RobotRun](https://github.com/twerdster/robotrun-game) now links a [playable browser implementation](https://twerdster.github.io/robotrun-game/), with [source](https://github.com/twerdster/robotrun-game/tree/main/updated/browser), [setup](https://github.com/twerdster/robotrun-game/blob/main/updated/browser/README.md) and [recorded checks](https://github.com/twerdster/robotrun-game/blob/main/updated/browser/docs/VALIDATION.md). This new TypeScript implementation generates its obstacle layouts and meshes; Three.js renders the scene and MediaPipe supplies hand landmarks. It follows the documented three-lane running-game design. No Unity project, C# source, original assets or camera integration was recovered. The privately inspected historical report and slides contain student identifiers and are not redistributed. The archived screenshot remains unchanged and illustrates the original game.

The new course ends at 1,000 metres, awards ten points per coin and reverses controls for ten seconds after contact with fire. The chosen course length and added ducking, overhead barriers and keyboard/touch controls are documented separately from the historical record. Chrome 157 production-preview checks include Hand Landmarker with its GPU delegate processing a prerecorded Google hand test photo, spatially shifted across video frames. They cover game interaction, desktop layout and 390-pixel Chrome mobile emulation. Camera lifecycle/error checks used an emulated stream, with synthetic camera-ended and visibility events. They do not establish live-person tracking accuracy, physical-camera or mobile-device performance, or equivalence to the historical Unity/Intel-camera implementation. The Content Security Policy blocked the SDK's external metrics reporter through connect-src; recorded Chrome sessions made no external requests. No Safari/Firefox, recognition-accuracy, frame-rate or cross-browser benchmark is claimed.

Hadar Reuveny and Amit Bekerman retain credit for the original project; Aaron Wetzler, with coding-agent assistance, is credited for the new implementation. Existing individual author replies retain their stated scope. New code under updated/browser/ is MIT-licensed; MediaPipe runtime/model files, other dependencies and historical material retain separate terms. The fifteen repositories with historical source/pins remain fifteen: RobotRun moves from the introductory category to a browser-reimplementation category without historical source; introductory repositories drop from three to two. README.md was checked and its site setup/runtime description needs no change.

## Beam and Freehand Laser source recovery, 2026-11-14

[Beam Android scanner](https://github.com/twerdster/android-3d-scanner) expands the canonical historical Eclipse snapshot with recovered pattern/icon resources and retains separate earlier Eclipse and Android Studio imports under `versions/`. The original 27 text files remain unchanged. Provenance distinguishes authored source, projected-pattern assets, version differences and a separately identified iOS renderer; SDK/build outputs, private machine settings and raw recovery archives are excluded. Historical application builds and physical projector/camera capture remain unverified.

[Freehand Laser Scanning](https://github.com/twerdster/freehand-laser-scanning) accompanies the BMVC 2015 paper by Ron Slossberg, Aaron Wetzler and Ron Kimmel. It publishes recovered MATLAB experiments and the modified MIT-licensed iOS sample. The separately licensed PointCloud SDK is excluded. Existing third-party notices remain scoped to their files. Publication copies remove application-key/signing/private path material; the repository records original/published hashes and transformations without raw mail, private storage paths or credentials. Static source/parser and integrity checks do not establish a successful historical iOS build, device capture or reconstruction accuracy. Freehand Voxel Carving is a separate student project and is unchanged.

## Specular depth refinement supporting code

The [specular depth refinement publication page](../research/publications/specular-depth-refinement/)
links the original resources and a NumPy/SciPy example. The Armadillo and
Dragon comparison uses the [Stanford Computer Graphics Laboratory meshes](https://graphics.stanford.edu/data/3Dscanrep/)
with new Cycles illumination, projection and reference depth. The paper's
source archive provides the original figures in publication form.

The earlier control uses procedural Blender meshes with optical-axis depth,
analytical point-projector illumination and 1.5 mm quantization. Common weights were selected on the
wave scene and then used on the ring and ribbed scenes. The results include
an initial bilateral-filter control and a matched diffuse-only fit.
Separate records show an alternate diffuse preset, a Cycles appearance
check and a stronger synthetic highlight. None of the original paper's
scene data or code is needed for these new fixtures.

## Planar Curves supporting code and replay

The [Planar Curves publication page](../research/publications/planar-curves/)
retains the original paper figure and links a new implementation of the model
shown in Figure 3. The browser model uses the exported weights from the
40-epoch PyTorch run. The interactive inputs are generated contours.

The recorded noise comparison uses 350 held-out MPEG-7 silhouettes and
compares standardized profiles at corresponding samples after a rotation and
Gaussian perturbation. The independent split keeps exact prepared duplicates
in one partition. The download includes the implementation, weights,
source dataset link and split manifest. [ICLR paper](https://arxiv.org/abs/1611.07807v2)

## CoBe experiments and WinQI replay links, 2026-12-04

The [CoBe project page](../research/publications/cobe/) covers the 2020 paper
and its experiments. Examples come from Section VI of the paper and its
companion video. The page links the original implementation and the cyclic
code tables pinned to the upstream source revision. The Figure 2 vehicle
photograph remains the page image. [CoBe paper](https://arxiv.org/abs/1708.05625v3)
· [CoBe implementation](https://github.com/baklawe/CoBe)

The WinQI Code & Data entry links the separately published reconstruction,
detector and decoder replays, with credit to Dani Epstein for the 2016
visual reference. The WinQI guide documents the generated RGB images,
measurements, and runnable source. [WinQI replay guide](https://github.com/twerdster/winqi/blob/main/docs/CAMERA_REPLAY.md)

## CoBe publication code link, 2026-11-14

The November 14 CoBe publication update linked [WinQI research and updated code](https://github.com/twerdster/winqi). This repository separates recovered MATLAB coded-beacon research and saved tables from a new Python binary-observation decoder. Its source manifest preserves historical hashes and scoped third-party notices. The separately published [CoBe application](https://github.com/baklawe/CoBe) remains linked upstream; the new repository is not a wholesale copy or a validated reproduction of that camera/tracking/localization application.

Binary-observation checks and procedural demonstrations have a limited model with supplied track association. They do not establish camera acquisition, blob association, intensity/background rejection, pose, SLAM, or historical Android application behavior. Repository validation and media records define their actual executed scope. This website edit adds only the publication's code resource; software/data and other section counts remain unchanged, and the original CoBe car figure is preserved.

## Winqi Code & Data resource, 2026-11-14

Aaron's subsequent request adds Winqi to Code & Data, in addition to its existing CoBe publication link. The new entry links the [repository and guide](https://github.com/twerdster/winqi), [procedural video](https://github.com/twerdster/winqi/blob/main/media/winqi-demo.mp4), [generated Blender scene](https://github.com/twerdster/winqi/blob/main/media/winqi-demo.blend), [original Winqi paper, v1 (2017)](https://arxiv.org/abs/1708.05625v1), and [later CoBe paper, v3 (2020)](https://arxiv.org/abs/1708.05625v3). These papers are versions of the same arXiv record. The repository's README supplies the research context and separates published hardware results from its own binary-stream tests and synthetic scene.

The new entry increases software/data repositories from 13 to 14. Publication/student counts, existing publication links, approved figures, runtime files and other resources are preserved. No media or historical source is copied into this website; its linked demonstration remains a model with supplied observations/tracks and geometry, rather than camera or pose evaluation.

## Scanner simulation and native replay resources, 2026-11-15

The existing Beam student row links its [simulation guide](https://github.com/twerdster/android-3d-scanner/blob/main/updated/README.md) and [Android replay guide](https://github.com/twerdster/android-3d-scanner/blob/main/updated/android-replay/README.md). The independent generator forward-projects camera/projector geometry into Gray-code observations; separately executed recovered numerical methods and explicit corrections reconstruct those intensities. The new Android app has an emulator build/runtime record and per-pixel comparisons using supplied calibration. The original full Android application remains dependency-blocked, and calibration estimation, hardware synchronization and physical scanner accuracy are outside this experiment.

The existing Freehand Laser Code & Data row links its [simulation/iOS guide](https://github.com/twerdster/freehand-laser-scanning/blob/main/updated/README.md) and [synthetic metrics](https://github.com/twerdster/freehand-laser-scanning/blob/main/updated/artifacts/metrics.json). New Python and native Accelerate adapters extract laser ridges, fit the camera-attached plane from generated calibration PNGs, and reconstruct scan PNGs with supplied camera poses. The iOS simulator app compiles the same native core; its exact build/runtime scope belongs in the linked repository. Rebuilt kernels, thresholds and safety guards are explicit adaptations, separately licensed from the preserved historical source. The original app failed its unsigned build on missing resources and retains excluded proprietary dependencies. Synthetic errors, occlusion/distractor failures and pose assumptions do not establish physical-device accuracy or reproduce the paper benchmark.

These additions change existing resources and descriptions only. Publication/project/software counts, original figures, runtime assets, Winqi/CoBe records and Freehand Voxel Carving are unchanged. Publish the reviewed source updates before publishing website links to their new paths.

## Award records and two missing projects, 2026-11-15

The [2014 ceremony announcement](https://www.cs.technion.ac.il/news/view-new.php?nwid=673) identifies OpenFusion's students, Vered Cohen and Nurit Schwevsky (Schwabsky in the existing project record), under “Real Time 3D Surface Reconstruction.” It describes the 2013 Amdocs contest and a March 2014 ceremony. The repo preserves the announcement's supervisor credits separately from its other historical credits. CutOut links the [July 2015 Amdocs ceremony](https://www.cs.technion.ac.il/news/view-new.php?nwid=783) and the separate [November 2015 Intel Challenge award](https://www.cs.technion.ac.il/news/view-new.php?nwid=813). Repeated news coverage is not counted as another project or an additional independent award.

[Planar Marionettes (Puppify)](https://github.com/twerdster/planar-marionettes) is the 2016 project by Gil Ben-Shachar and Elad Richardson, supervised by Anastasia Dubrovina and Aaron Wetzler. Its [GIP description](https://gip.cs.technion.ac.il/lab-projects.php?id=6), original pipeline figure and [historical video](https://www.youtube.com/watch?v=RPFcZ8bozjM) establish the project context; the [2016 ceremony](https://www.cs.technion.ac.il/news/view-new.php?nwid=866) credits the students and supervisors. The homepage preserves the original figure bytes at Projects/PlanarMarionettes/projImg.png; its source URL/hash and recovery limits are recorded in the project repository. No historical application code was recovered; the separately labeled new browser implementation below does not change that status.

[Snake3D](https://github.com/twerdster/snake3d), by Sapir Eltanani and Simona Gluzman under Aaron Wetzler, is the [2016 GIP VR game](https://gip.cs.technion.ac.il/last-projects-2016-6.html) using Oculus Rift and Leap Motion. The homepage's Projects/Snake3D/projImg.png preserves the original project artwork, rather than a new screenshot. The [2017 ceremony article](https://www.cs.technion.ac.il/news/view-new.php?nwid=944) names Snake3D's special citation and separately repeats the same Marionettes project. Historical application source remains unrecovered; a current VR build has not been validated. Figure hashes and reviewed archival materials belong in the project repository's provenance record.

These two additions bring the Student Projects index to 25, with fifteen historical source-bearing/pinned repositories unchanged. They do not add publications or Code & Data entries. The rest of the website records, approved figures and runtime are preserved.

Snake3D’s [original six-page report](https://github.com/twerdster/snake3d/blob/main/docs/report.pdf) was recovered unchanged from the Internet Archive’s 2017-09-19 capture of the original GIP document, after its current URL returned 404. Repository review covered all six rasterized pages, text, metadata and embedded objects before publication. It documents the historical Unity/C# game; it is not source recovery or a new execution record. The original figure URL is https://gip.cs.technion.ac.il/img/3DSnake/Capture.png.

Puppify’s [original ten-page report](https://github.com/twerdster/planar-marionettes/blob/main/docs/report.pdf) was recovered unchanged from the Internet Archive. Its creation metadata is November 18, 2015; the official GIP listing and award are from 2016. Independent review covered all ten rendered pages, extracted text, metadata and PDF objects; no redaction was identified. The archived presentation URL returned an unrelated 2012 recruitment notice, which is excluded. The report and figure retain their existing terms and original attribution; the report establishes neither source recovery nor current application execution.

## Puppify browser implementation, 2026-11-15

The existing Puppify card now links a [browser application](https://twerdster.github.io/planar-marionettes/), [new source](https://github.com/twerdster/planar-marionettes/tree/main/updated/browser), [guide](https://github.com/twerdster/planar-marionettes/blob/main/updated/README.md) and [browser validation](https://github.com/twerdster/planar-marionettes/blob/main/updated/browser/docs/VALIDATION.md). Aaron Wetzler authored this new TypeScript/Canvas 2D work from the report's planar-cutout workflow. The browser uses a self-hosted MediaPipe pose model and whole-person mask, geometric body-part partition and fixed reference-photo textures. Joint editing and video-driven posing are new implementation features. The original Caffe/FashionPose model, scribble/segmentation code and D3 simulation are not recovered, compiled or wrapped. No model was trained for this update.

Thirteen geometry/data tests check rig mathematics, confidence handling, mask sampling, raised-hand assignment, conservative fragment cleanup and symmetric/asymmetric motion mirroring. They do not measure pose/segmentation accuracy or reproduce the report's benchmark. Crossed limbs, occlusion, fixed layer order, rigid torso and unseen texture remain limits. New source has its scoped MIT license; vendored inference assets and the CC BY-SA example photograph/video retain separate terms. The historical report and website figure retain their previous bytes, rights and credits. No New! website badge or Code & Data row is added. There remain 25 student projects, 14 software/data repositories and fifteen historical source-bearing/pinned repositories; four document-only repositories and two new browser implementations without historical source are separate categories.

The browser record contains 16 passing cases: eight user flows, each run in Chrome 157 at desktop and 390-pixel phone/touch-emulated viewports on macOS with CPU inference. Real prerecorded photo/video from one subject/scene and procedural negative controls passed through the actual model; no fake landmark or mask results were supplied. The flows include handling an injected model-asset HTTP 503 and successfully retrying actual inference without reloading the page. Zero external requests or uncaught errors were observed in those contexts. This is not physical-phone, Safari/Firefox, GPU-execution or accuracy validation.

The linked browser application was published at commit [`e8b939774cb65b4625e2e82d4daf92f556a9239d`](https://github.com/twerdster/planar-marionettes/commit/e8b939774cb65b4625e2e82d4daf92f556a9239d). Its [GitHub Actions run](https://github.com/twerdster/planar-marionettes/actions/runs/43748126885) passed 13 geometry/data checks and 16 bundled-Chromium browser cases on Ubuntu 24.04.5 with Node.js 24.22.2. Those cases repeat the same eight flows at two viewports on another platform; they are not additional independent people/scenes. The app deployment and public app/source/guide/validation paths were verified before publishing the website links.

## Individual author follow-up, 2026-11-15

CamPong now links [Rom Herschkovitz’s supplied LinkedIn profile](https://www.linkedin.com/in/romherskovitz/). His publication approval is recorded separately from Nofar Carmeli’s earlier response. A supplied candidate archive was inspected privately and contains structured-light scanner code, not verified CamPong application source. It was not published or executed, and its relationship and authorship remain unconfirmed. The original documents and figure are unchanged; application source remains unrecovered. Private correspondence and shared-folder access keys are excluded.

The linked Smartphone Game, Android QR and iPhone Volume Carving repositories record the individual responses of Liav Sitruk, Tamir Buchris and Sergey Kucher. These records add no collective license or runtime validation.

See [CamPong’s source-recovery notes](https://github.com/twerdster/campong/blob/main/docs/SOURCE-RECOVERY.md) for the inspected candidate’s scope and the missing-source status.

## CutOut browser port, 2026-11-16

The [browser app](https://twerdster.github.io/cutout-android/) compiles the shared updated recovered C++ core to WebAssembly using Emscripten 4.0.20 and OpenCV 4.12.0. Aaron Wetzler added the local JavaScript/Canvas image/scribble interface, Worker bridge and PNG exports. Its Worker calls the shared Lab FIGTree/histogram density, pixel-grid or MegaWave FLST/tree Dijkstra, and hard/refined alpha operators. It does not substitute the independent Python Fast Marching exercise or restore the historical Android interface. Image pixels are processed locally.

The [browser validation record](https://github.com/twerdster/cutout-android/blob/main/updated/browser/VALIDATION.json) records sixteen native/WebAssembly comparisons: eight operator combinations each on a procedural ellipse and one coffee photograph, with matching binary-mask and alpha bytes against the native CutOut core linked with OpenCV 4.12.0. These are two input cases with multiple operator choices, not sixteen independent photographs or an accuracy benchmark. Original source, credits and third-party terms remain unchanged. Browser interaction and deployment records remain separate from those numerical comparisons.

Chrome 157 on macOS 15.1.1 completed eight coffee-image operator combinations and checks for local image upload, pointer strokes, undo/clear, stale-result handling, cancellation recovery and both PNG downloads. Layouts at 390/1440 pixels had no overflow, external requests or uncaught page errors. A separate Chrome UI-driven interaction check observed one FIGTree/pixel/hard result. These checks do not validate physical Android/iOS browsers or Safari/Firefox.

For the sixteen core comparisons, WebAssembly ran in Node.js 23.11.0 on macOS 15.1.1 arm64, outside the browser’s image decoder and Canvas stroke rasterizer. Six expected invalid-input cases were also checked. Aaron Wetzler added the browser interface and Worker bridge around the shared updated core.

The browser app source is published at [`6edd6e6`](https://github.com/twerdster/cutout-android/commit/6edd6e61fddaa76a0901e61cebcd8fc0ec20e5a1). [GitHub Actions run 43768661137](https://github.com/twerdster/cutout-android/actions/runs/43768661137) rebuilt the package, passed its native/WebAssembly and browser checks, and deployed GitHub Pages. The CI comparison uses native OpenCV 4.6.0 and WebAssembly OpenCV 4.12.0; it is separate from the same-version local byte comparison. Generated build-path diagnostics are normalized, and packaging rejects recorded private path prefixes before deployment.

The deployed app returned HTTP 200 and completed a Chrome UI-driven FIGTree/tree/refined run at the 400-pixel working limit, with actual cutout/mask results and PNG links. This is one public-deployment smoke check, separate from local/CI operator comparisons and browser checks.

## TermiNet recovery and demo directory — 2026-11-17

The official GIP record explicitly names Itai Caspi and supervisor Aaron Wetzler. The report cover dates the work to Spring 2016; GIP catalogs it under 2017. The final-submission project page links the public agent implementation, confirming the association with `itaicaspi/keras-dqn-doom`, pinned at `4241a994a49a39b88bfe5261b37d5abe6e0459a4`. The new archival repository preserves fifteen original files unchanged (two Python modules, four configurations, the upstream README, eight referenced figures), links the six original checkpoints and records SHA-256 hashes. It makes no claim that the legacy environment has been restored.

The displayed GIF is copied unchanged from https://gip.cs.technion.ac.il/img-projects/1488090770_545.9_pict_1.gif and matches `img/robots.gif` in the final submission. The private submission documents, archive and correspondence are not published. The browser page plays historical clips converted from OGV to MP4 and supplies new softmax/ε-greedy calculations from synthetic Q values; it performs no neural-network inference, Doom execution or training. Upstream terms remain unspecified rather than being assigned a new license. This raises current student projects to 26 and historical source-bearing/pinned repositories to 16; other category counts stay unchanged.

The current directory links 23 interactive resources, excluding GrayOwl, Hebrew Speech Recognition on iPad and Hand tracking. Hand tracking’s separately authored browser illustration and updated section were removed on 2026-11-20; its nine recovered source files, historical video, reports, slides, figure and attribution remain. The Hebrew Speech project retains historical context, Nadav Merlis and Liora Neeman’s credits, the original image and repository link; its separately authored browser demo and updated code were removed on 2026-11-20. Saved-output viewers expose recorded geometry/signals/frames rather than rerunning reconstruction. New synthetic or illustrative implementations are separately labeled, and existing CutOut, RobotRun and Puppify applications retain their prior scope and terms. These resources do not add recovered historical source for missing-code projects, grant collective author permission, or establish physical Android/iOS/VR testing. Browser and numerical checks remain in per-project validation guides. The site's navigation/runtime and all previously approved images remain unchanged.
