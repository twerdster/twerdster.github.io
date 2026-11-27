#!/usr/bin/env python3
"""Build the static publication project pages with Python 3's standard library."""
from html import escape, unescape
from html.parser import HTMLParser
from pathlib import Path
import argparse
import hashlib
import json
import re
import unicodedata
from urllib.parse import urlparse, parse_qs

ROOT = Path(__file__).resolve().parents[1]
GROUPS = {"publications": ("publications", "Publications", "publications.json")}
PUBLICATION_SLUGS = {
    "Democratizing Data-Efficient Robot Learning with Robot-Free Demonstrations": "robot-free-demonstrations",
    "CoBe: Coded Beacons for Localization, Object Tracking, and SLAM Augmentation": "cobe",
    "RGBD-Fusion: Depth Refinement for Diffuse and Specular Objects": "rgbd-fusion-diffuse-specular",
    "Learning Invariant Representations of Planar Curves": "planar-curves",
    "Deep Stereo Matching with Dense CRF Priors": "deep-stereo",
    "Real-Time Depth Refinement for Specular Objects": "specular-depth-refinement",
    "Rule of Thumb: Deep Derotation for Improved Fingertip Detection": "rule-of-thumb",
    "Freehand Laser Scanning Using a Mobile Phone": "freehand-laser-scanning",
    "RGBD-Fusion: Real-Time High Precision Depth Recovery": "rgbd-fusion",
    "Improving 3D Facial Action Unit Detection with Intrinsic Normalization": "intrinsic-face-normalization",
    "Near Field Photometric Stereo with Point Light Sources": "near-field-photometric-stereo",
    "What Can You Do with a Beam and a Reflecting Prism?": "beam-and-prism",
    "Close Range Photometric Stereo with Point Light Sources": "close-range-photometric-stereo",
    "A Differential Approach to Photometric Stereo with Perspective Viewing": "perspective-photometric-stereo",
    "Direct Shape Recovery from Photometric Stereo with Shadows": "photometric-stereo-with-shadows",
    "The Laplace-Beltrami Operator: A Ubiquitous Tool for Image and Shape Processing": "laplace-beltrami",
    "Curvature in Image and Shape Processing": "image-shape-curvature",
    "Patch-Space Beltrami Denoising of 3D Point Clouds": "point-cloud-beltrami",
    "Efficient Beltrami Flow Denoising in Patch-Space": "patch-space-beltrami",
}


def slug(text):
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def site_url(value):
    if not value:
        return ""
    if urlparse(value).scheme or value.startswith(("//", "#")):
        return value
    return "/" + value.lstrip("/")


def asset_url(path):
    revision = hashlib.sha256((ROOT / path).read_bytes()).hexdigest()[:12]
    return '/' + path + '?v=' + revision


class Cards(HTMLParser):
    """Read existing homepage credits, figures and resource labels without a dependency."""
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.cards = []
        self.card = None
        self.stack = []
        self.text_targets = []
        self.link = None
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        classes = set(attrs.get("class", "").split())
        kinds = classes & {"publication"}
        if self.card is None and kinds:
            self.card = {"kind": kinds.pop(), "id": attrs.get("id"), "title": "", "authors": "", "venue": "", "images": [], "resources": []}
            self.stack = [tag]
            return
        if self.card is None:
            return
        if tag not in {"img", "br", "hr", "input", "meta", "link", "source", "wbr"}:
            self.stack.append(tag)
        if tag == "h3":
            self.text_targets.append((len(self.stack), "title"))
        for name in ["authors", "venue"]:
            if name in classes:
                self.text_targets.append((len(self.stack), name))
        if tag == "img":
            self.card["images"].append({"src": attrs.get("src", ""), "alt": attrs.get("alt", "")})
        if tag == "a" and attrs.get("href"):
            self.link = {"url": attrs["href"], "label": "", "depth": len(self.stack)}

    def handle_data(self, text):
        if self.card is None:
            return
        for _, name in self.text_targets:
            self.card[name] += text
        if self.link:
            self.link["label"] += text

    def handle_endtag(self, tag):
        if self.card is None:
            return
        if self.link and tag == "a":
            if self.link["label"].strip():
                self.card["resources"].append({"label": self.link["label"].strip(), "url": self.link["url"]})
            self.link = None
        self.text_targets = [(depth, name) for depth, name in self.text_targets if depth < len(self.stack)]
        if self.stack and self.stack[-1] == tag:
            self.stack.pop()
        if not self.stack:
            for key in ["title", "authors", "venue"]:
                self.card[key] = " ".join(self.card[key].split())
            self.cards.append(self.card)
            self.card = None


def head(title, description, canonical, image=None):
    image_tag = f'<meta property="og:image" content="https://twerdster.github.io{escape(site_url(image), quote=True)}">' if image else ""
    return f'''<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>{escape(title)} | Aaron Wetzler</title>
<meta name="description" content="{escape(description[:300], quote=True)}">
<link rel="canonical" href="https://twerdster.github.io/{escape(canonical, quote=True)}">
<meta property="og:type" content="website"><meta property="og:title" content="{escape(title, quote=True)}">
<meta property="og:description" content="{escape(description[:300], quote=True)}">{image_tag}
<link rel="stylesheet" href="/assets/research/vendor/bulma.min.css">
<link rel="stylesheet" href="/assets/research/vendor/nerfies.css">
<link rel="stylesheet" href="{asset_url('assets/research/project.css')}">
<script src="{asset_url('assets/research/project.js')}" defer></script>
</head><body>
<a class="skip-link" href="#main">Skip to content</a>
<header class="project-nav"><a href="/">Aaron Wetzler</a><nav aria-label="Project navigation"><a href="/#publications">Publications</a><button class="project-theme" type="button" hidden>Dark theme</button></nav></header>
'''


def footer():
    return '''<footer class="footer"><div class="container is-max-desktop"><p><a href="/#publications">Back to publications</a> <span aria-hidden="true">·</span> <a href="/">Academic homepage</a></p>
<p class="template-credit">Adapted from the <a href="https://github.com/ripl/nerfies-template/tree/website">RIPL Nerfies template</a> and <a href="https://nerfies.github.io/">Nerfies</a>. Adapted page layout: <a rel="license" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Papers, code, data and figures retain their respective terms. <a href="/assets/research/ATTRIBUTION.txt">Attribution</a>.</p></div></footer></body></html>'''


def resource_links(resources, class_name="resource-links"):
    return '<div class="' + class_name + '">' + ''.join(
        f'<a class="button is-rounded is-dark" href="{escape(site_url(item["url"]), quote=True)}">{escape(item["label"])}</a>'
        for item in resources) + '</div>'


def unique_links(items):
    found = set()
    result = []
    for item in items:
        if not item.get("url") or item["url"].startswith("#"):
            continue
        key = site_url(item["url"])
        if key in found:
            continue
        found.add(key)
        result.append({"url": item["url"], "label": item.get("label", "Resource")})
    return result


def figure(images, caption):
    if not images:
        return ""
    panel_class = 'figure-panels figure-panels-paired' if len(images) > 1 else 'figure-panels'
    return '<section class="hero teaser"><div class="container is-max-desktop"><figure class="project-figure"><div class="' + panel_class + '">' + ''.join(
        f'<img src="{escape(site_url(x["src"]), quote=True)}" alt="{escape(x.get("alt", caption), quote=True)}" decoding="async">'
        for x in images) + '</div><figcaption>' + escape(caption) + '</figcaption></figure></div></section>'


def media_sections(media):
    markup = ''
    if media.get('videos'):
        markup += '<section class="section video-section" id="videos"><div class="container is-max-desktop content reading-column"><h2 class="title is-3">Video</h2>'
        for video in media['videos']:
            if video.get('available') is False:
                markup += '<article class="video-unavailable"><h3>' + escape(video['title']) + '</h3><p>' + escape(video['caption']) + '</p><a href="' + escape(video['url'], quote=True) + '">Original video link</a></article>'
                continue
            url = video.get('embed_url') or video['url']
            parsed = urlparse(url)
            if parsed.scheme != 'https':
                raise ValueError('Video URLs must use HTTPS')
            video_id = ''
            if parsed.hostname in {'youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'}:
                video_id = parsed.path.strip('/') if parsed.hostname == 'youtu.be' else parse_qs(parsed.query).get('v', [''])[0]
                if not re.fullmatch(r'[A-Za-z0-9_-]{11}', video_id):
                    raise ValueError('Invalid YouTube video ID')
            elif not parsed.path.lower().endswith(('.mp4', '.webm')):
                raise ValueError('Expected a YouTube URL or direct video file')
            title = video['title']
            markup += '<figure class="inline-video"><div class="video-player" data-video-id="' + escape(video_id, quote=True) + '" data-video-url="' + escape(url, quote=True) + '" data-video-title="' + escape(title, quote=True) + '"><button class="load-video" type="button" hidden><span class="play-symbol" aria-hidden="true">▶</span><span>Play video</span></button><p class="video-name">' + escape(title) + '</p></div><figcaption>' + escape(video.get('caption', '')) + ' <a href="' + escape(video['url'], quote=True) + '">Watch video' + (' on YouTube' if video_id else '') + '</a>.</figcaption></figure>'
        markup += '</div></section>'
    if media.get('code'):
        markup += '<section class="section code-section" id="code"><div class="container is-max-desktop content reading-column"><h2 class="title is-3">Code</h2>'
        for code in media['code']:
            markup += '<article class="code-resource"><h3><a href="' + escape(code['url'], quote=True) + '">' + escape(code['label']) + '</a></h3><p>' + escape(code['description']) + '</p><a class="source-link" href="' + escape(code['url'], quote=True) + '">Open repository <span aria-hidden="true">↗</span></a></article>'
        markup += '</div></section>'
    return markup


def render(record):
    source, extra, card = record["source"], record["extra"], record["card"]
    title, group, path = record["title"], record["group"], record["path"]
    overview = extra.get("overview") or [source.get("description", title)]
    images = record["images"]
    author_names = extra.get("authors") or source.get("authors")
    authors = ', '.join(author_names) if author_names else card.get("authors", "")
    author_line = f'<div class="is-size-5 publication-authors">{escape(authors)}</div>' if authors else ""
    venue = source.get("venue") or source.get("institution") or card.get("venue", "")
    year = source.get("year")
    if year and str(year) not in venue:
        venue = f'{venue} · {year}' if venue else str(year)
    resources = record["resources"]
    media = record.get('media', {})
    inline_links = ([{'label': 'Video', 'url': '#videos'}] if media.get('videos') else []) + ([{'label': 'Code', 'url': '#code'}] if media.get('code') else [])
    inline_targets = {v['url'] for v in media.get('videos', [])} | {c['url'] for c in media.get('code', [])}
    hero_resources = [r for r in resources if r['url'] not in inline_targets]
    main_links = hero_resources[:1] + inline_links + hero_resources[1:6-len(inline_links)]
    if len(hero_resources) + len(inline_links) > 6:
        main_links += [{"label": "All resources", "url": "#resources"}]
    markup = head(title, overview[0], path, images[0]["src"] if images else None)
    scholarly = [('citation_title', title), ('citation_publication_date', str(year))] if year else [('citation_title', title)]
    scholarly += [('citation_author', name) for name in (author_names or [])]
    paper = source.get('paper', '')
    if paper.lower().endswith('.pdf') or 'openreview.net/pdf?' in paper:
        scholarly.append(('citation_pdf_url', site_url(paper) if urlparse(paper).scheme else 'https://twerdster.github.io' + site_url(paper)))
    markup = markup.replace('</head>', ''.join(f'<meta name="{name}" content="{escape(value, quote=True)}">' for name, value in scholarly) + '</head>')
    markup += f'''<main id="main"><section class="hero publication-header"><div class="hero-body"><div class="container is-max-desktop has-text-centered">
<p class="project-kind"><a href="/#publications">{escape(record['label'])}</a></p>
<h1 class="title is-1 publication-title">{escape(title)}</h1>{author_line}
<p class="publication-venue">{escape(venue)}</p>{resource_links(main_links, 'publication-links')}
</div></div></section>'''
    markup += figure(images, extra.get("image_caption") or (images[0].get("caption") if images else "") or source.get("image_note") or source.get("image_figure") or 'Project figure from the existing academic archive.')
    markup += '<section class="section overview"><div class="container is-max-desktop content reading-column"><h2 class="title is-3">Overview</h2>'
    markup += ''.join('<p>' + escape(p) + '</p>' for p in overview)
    if extra.get("title_note"):
        markup += '<p class="source-note">' + escape(extra["title_note"]) + '</p>'
    markup += '</div></section>'
    for detail in extra.get("details", []):
        if not detail.get("paragraphs"):
            continue
        markup += '<section class="section detail-section"><div class="container is-max-desktop content reading-column"><h2 class="title is-3">' + escape(detail["heading"]) + '</h2>'
        markup += ''.join('<p>' + escape(p) + '</p>' for p in detail["paragraphs"])
        markup += '</div></section>'
    markup += media_sections(media)
    if resources:
        markup += '<section class="section resources-section" id="resources"><div class="container is-max-desktop content reading-column"><h2 class="title is-3">Resources</h2><ul class="resource-list">'
        markup += ''.join(f'<li><a href="{escape(site_url(x["url"]), quote=True)}">{escape(x["label"])}</a></li>' for x in resources)
        markup += '</ul></div></section>'
    bib = source.get("bibtex")
    if bib and not urlparse(bib).scheme and (ROOT / bib).is_file():
        citation = (ROOT / bib).read_text().strip()
        escaped_citation = escape(citation).replace(' \n', '&#32;\n').replace('\t\n', '&#9;\n')
        markup += '<section class="section" id="citation"><div class="container is-max-desktop content reading-column"><div class="citation-heading"><h2 class="title is-3">BibTeX</h2><button class="copy-citation button is-small" type="button" hidden>Copy citation</button></div><pre class="citation"><code>' + escaped_citation + '</code></pre><p><a href="' + escape(site_url(bib), quote=True) + '" download>Download BibTeX</a> <span class="copy-status" role="status" aria-live="polite"></span></p></div></section>'
    elif group == "publications":
        markup += '<section class="section" id="citation"><div class="container is-max-desktop content reading-column"><h2 class="title is-3">Reference</h2><p>' + escape((authors + '. ' if authors else '') + title + '. ' + venue + '.') + '</p></div></section>'
    markup += '</main>' + footer()
    return markup


def collect(source, cards):
    records = []
    media_path = ROOT / 'data/research-pages/publication-media.json'
    media_records = json.loads(media_path.read_text()) if media_path.exists() else []
    media = {x['source_ref']: x for x in media_records}
    if len(media) != len(media_records) or not set(media) <= {x['title'] for x in source['publications']}:
        raise ValueError('Publication media records have duplicate or unknown titles')
    for group, (category, label, filename) in GROUPS.items():
        content_path = ROOT / 'data/research-pages' / filename
        content = json.loads(content_path.read_text())
        extras = {x['source_ref']: x for x in content}
        expected = {x['title'] for x in source[group]}
        if set(extras) != expected or len(content) != len(expected):
            raise ValueError(f'{filename}: content records do not match {group}')
        for i, item in enumerate(source[group]):
            title = item.get('title', item.get('name'))
            ref = title
            card = next((x for x in cards if x['title'] == title), {})
            segment = PUBLICATION_SLUGS.get(title, slug(title))
            path = f'research/{category}/{segment}/'
            extra = extras[ref]
            images = card.get('images', [])
            if not images and item.get('image'):
                images = [{'src': item['image'], 'alt': item.get('image_note') or item.get('image_figure') or title}]
            if extra.get('image'):
                images = [extra['image']]
            resources = list(card.get('resources', []))
            for field, name in [('paper', 'Paper'), ('file', 'Thesis PDF'), ('repository', 'Repository'), ('code', 'Code'), ('arxiv', 'arXiv'), ('doi', 'DOI'), ('openreview', 'OpenReview'), ('video', 'Video'), ('poster', 'Poster'), ('slides', 'Slides'), ('bibtex', 'BibTeX'), ('related_paper', 'Related paper'), ('blender_scene', 'Blender scene')]:
                if isinstance(item.get(field), str):
                    resources.append({'label': name, 'url': item[field]})
            resources += item.get('resources', []) + extra.get('evidence', [])
            current_media = media.get(title, {})
            resources += [{'label': v['title'], 'url': v['url']} for v in current_media.get('videos', [])]
            resources += [{'label': c['label'], 'url': c['url']} for c in current_media.get('code', [])]
            private_urls = {v['url'] for v in current_media.get('videos', []) if v.get('available') is False}
            resources = [{'label': 'video (private)' if r['url'] in private_urls else ('original project' if r['label'] == 'project page' else r['label']), 'url': r['url']} for r in resources]
            resources = [r for r in unique_links(resources) if r['label'] != title and site_url(r['url']) != site_url(path)]
            item['academic_page'] = path
            records.append({'group': group, 'category': category, 'label': label, 'source': item, 'title': title, 'path': path, 'card': card, 'extra': extra, 'resources': resources, 'images': images, 'media': current_media})
    paths = [r['path'] for r in records]
    if len(paths) != len(set(paths)):
        raise ValueError('Duplicate generated page path')
    return records


def update_homepage(source_html, records):
    source_html = re.sub(r'\s*<p class="academic-directory-link">.*?</p>', '', source_html)
    for record in records:
        title = record['title']
        headings = list(re.finditer(r'(<h3\b[^>]*>)(.*?)(</h3>)', source_html, re.S))
        heading = next((m for m in headings if unescape(re.sub('<[^>]+>', '', m[2])).strip() == title), None)
        if heading is None:
            raise ValueError('Homepage publication heading missing: ' + title)
        start = source_html.rfind('<li class="publication"', 0, heading.start())
        end = source_html.index('</li>', heading.end()) + len('</li>')
        block = source_html[start:end]
        block = re.sub(r'(<h3\b[^>]*>)<a class="academic-page-link"[^>]*>(.*?)</a>(</h3>)', r'\1\2\3', block, flags=re.S)
        row = re.search(r'(<p class="item-links">)(.*?)(</p>)', block, re.S)
        if row is None:
            raise ValueError('Publication resource row missing: ' + title)
        links = []
        for match in re.finditer(r'<a\b[^>]*href="([^"]+)"[^>]*>(.*?)</a>', row[2], re.S):
            url = unescape(match[1])
            label = unescape(re.sub('<[^>]+>', '', match[2]))
            if site_url(url) == site_url(record['path']):
                continue
            if label == 'project page':
                label = 'original project'
            if any(v.get('available') is False and v['url'] == url for v in record.get('media', {}).get('videos', [])):
                label = 'video (private)'
            links.append({'url': url, 'label': label})
        links.insert(1, {'url': '/' + record['path'], 'label': 'project page', 'project': True})
        rendered = '<span>|</span>'.join('<a' + (' class="academic-page-link"' if x.get('project') else '') + ' href="' + escape(x['url'], quote=True) + '">' + escape(x['label']) + '</a>' for x in links)
        block = block[:row.start()] + row[1] + rendered + row[3] + block[row.end():]
        source_html = source_html[:start] + block + source_html[end:]
    return source_html


def directory_redirect():
    return '''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><link rel="canonical" href="https://twerdster.github.io/"><meta http-equiv="refresh" content="0; url=/#publications"><title>Publications | Aaron Wetzler</title></head><body><p><a href="/#publications">View publications on the academic homepage</a>.</p></body></html>
'''


def build(check=False):
    content_path = ROOT / 'data/site-content.json'
    source = json.loads(content_path.read_text())
    home = (ROOT / 'index.html').read_text()
    records = collect(source, Cards(home).cards)
    outputs = {ROOT / r['path'] / 'index.html': render(r) for r in records}
    outputs[ROOT / 'research/index.html'] = directory_redirect()
    outputs[ROOT / 'index.html'] = update_homepage(home, records)
    outputs[content_path] = json.dumps(source, ensure_ascii=False, separators=(',', ':')) + '\n'
    outputs[ROOT / 'data/research-pages/manifest.json'] = json.dumps([{'title': r['title'], 'category': r['category'], 'path': r['path']} for r in records], ensure_ascii=False, indent=2) + '\n'
    start, end = '<!-- PUBLICATION-PAGES:START -->', '<!-- PUBLICATION-PAGES:END -->'
    page_index = start + f'\n## Publication project pages\n\n{len(records)} publication pages use the Nerfies layout, with original figures, verified summaries, direct resources and citations. Project-page links appear beside paper and poster resources on https://twerdster.github.io/#publications\n\n' + ''.join('- ' + r['title'] + ': https://twerdster.github.io/' + r['path'] + '\n' for r in records) + end
    llms = (ROOT / 'llms.txt').read_text()
    if start in llms and end in llms:
        llms = llms[:llms.index(start)] + page_index + llms[llms.index(end) + len(end):]
    else:
        llms = llms.rstrip() + '\n\n' + page_index + '\n'
    outputs[ROOT / 'llms.txt'] = llms
    unlisted = set((ROOT / 'research/publications').glob('*/index.html')) - set(outputs)
    if unlisted:
        raise SystemExit('Unlisted publication pages need review before generation: ' + ', '.join(str(p.relative_to(ROOT)) for p in sorted(unlisted)))
    # Keep existing document/viewer sitemap entries and their dates intact.
    existing = (ROOT / 'sitemap.xml').read_text()
    blocks = re.findall(r'<url>.*?</url>', existing, re.S)
    blocks = [b for b in blocks if '<loc>https://twerdster.github.io/research/' not in b]
    urls = ['https://twerdster.github.io/' + r['path'] for r in records]
    outputs[ROOT / 'sitemap.xml'] = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join('  ' + b + '\n' for b in blocks) + ''.join('  <url><loc>' + escape(u) + '</loc></url>\n' for u in urls) + '</urlset>\n'
    changed = [str(p.relative_to(ROOT)) for p, text in outputs.items() if not p.exists() or p.read_text() != text]
    if check:
        if changed:
            raise SystemExit('Generated files are stale: ' + ', '.join(changed))
        print(f'{len(records)} publication project pages and homepage resource links are current.')
        return
    for path, text in outputs.items():
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text)
    print(f'Built {len(records)} publication project pages and homepage resource links; updated {len(changed)} files.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true', help='Check generated files without writing them.')
    build(parser.parse_args().check)
