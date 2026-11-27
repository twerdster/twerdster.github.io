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
  const input = document.getElementById('research-search');
  if (input) {
    document.querySelector('.catalog-search').hidden = false;
    const cards = [...document.querySelectorAll('.research-card')];
    input.addEventListener('input', () => {
      const query = input.value.trim().toLocaleLowerCase();
      let count = 0;
      cards.forEach(card => { card.hidden = !card.dataset.search.includes(query); if (!card.hidden) count++; });
      document.getElementById('search-status').textContent = `${count} publication${count === 1 ? '' : 's'} found.`;
    });
  }
})();
