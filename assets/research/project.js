/* Progressive enhancement only; publication content and links are static. */
(() => {
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem('aaron-wetzler-theme');
    if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
  } catch (_) {}
  const theme = document.querySelector('.project-theme');
  if (theme) {
    const label = () => {
      const dark = root.dataset.theme === 'dark';
      theme.textContent = dark ? 'Light theme' : 'Dark theme';
      theme.setAttribute('aria-pressed', String(dark));
    };
    label();
    theme.hidden = false;
    theme.addEventListener('click', () => {
      root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('aaron-wetzler-theme', root.dataset.theme); } catch (_) {}
      label();
    });
  }
  const citation = document.querySelector('.citation code');
  const copy = document.querySelector('.copy-citation');
  if (citation && copy && navigator.clipboard && window.isSecureContext) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      const status = document.querySelector('.copy-status');
      try {
        await navigator.clipboard.writeText(citation.textContent);
        status.textContent = 'Citation copied.';
      } catch (_) { status.textContent = 'Copy unavailable. Select the citation or download the BibTeX file.'; }
    });
  }
  document.querySelectorAll('.video-player').forEach(player => {
    const button = player.querySelector('.load-video');
    if (!button) return;
    button.hidden = false;
    button.addEventListener('click', () => {
      let media;
      if (player.dataset.videoId) {
        media = document.createElement('iframe');
        media.src = `https://www.youtube-nocookie.com/embed/${player.dataset.videoId}?autoplay=1&rel=0`;
        media.title = player.dataset.videoTitle;
        media.allow = 'autoplay; encrypted-media; picture-in-picture';
        media.allowFullscreen = true;
        media.referrerPolicy = 'strict-origin-when-cross-origin';
      } else {
        media = document.createElement('video');
        media.controls = true;
        media.autoplay = true;
        media.playsInline = true;
        media.setAttribute('aria-label', player.dataset.videoTitle);
        const source = document.createElement('source');
        source.src = player.dataset.videoUrl;
        source.type = player.dataset.videoUrl.split('?')[0].endsWith('.webm') ? 'video/webm' : 'video/mp4';
        media.append(source);
      }
      player.replaceChildren(media);
      player.classList.add('video-loaded');
      media.tabIndex = 0;
      media.focus();
    });
  });
})();
