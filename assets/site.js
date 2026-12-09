// Shared header, footer, dark mode, deep links and site-wide search.
(function () {
  const PAGES = [
    { href: 'index.html', label: 'Home' },
    { href: 'electives.html', label: 'Year 9 & 10' },
    { href: 'hsc.html', label: 'Year 11 & 12' },
    { href: 'clubs.html', label: 'Clubs & Sport' },
    { href: 'study.html', label: 'Study' },
    { href: 'events.html', label: 'Events' },
    { href: 'faq.html', label: 'FAQ' },
  ];
  const KYAN = 'https://kyangoh.wixsite.com/studylyticshub';
  const REPO = 'https://github.com/FandaGong/NBHSwiki';

  const current = (location.pathname.split('/').pop() || 'index.html');

  // ---------- Header & footer ----------
  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      <div class="topbar-inner">
        <a href="index.html" class="brand"><span class="brand-mark">N</span> Normanhurst Wiki</a>
        <nav id="nav" class="nav" aria-label="Main">
          ${PAGES.map(p => `<a href="${p.href}"${p.href === current ? ' aria-current="page"' : ''}>${p.label}</a>`).join('')}
        </nav>
        <button class="icon-btn theme-btn" type="button" aria-label="Toggle dark mode" title="Toggle dark mode"></button>
        <button class="icon-btn menu-btn" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="nav">☰</button>
      </div>`;
    const nav = header.querySelector('.nav');
    const menuBtn = header.querySelector('.menu-btn');
    menuBtn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      menuBtn.textContent = open ? '✕' : '☰';
    });
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'footer';
    footer.innerHTML = `
      <div class="wrap">
        <p>Normanhurst Wiki: 100% student-built and student-run. Not an official school website.</p>
        <p><a href="${REPO}">Suggest an edit on GitHub</a></p>
      </div>`;
  }

  // ---------- Dark mode ----------
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-btn');
  const isDark = () => root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  const paintThemeBtn = () => { if (themeBtn) themeBtn.textContent = isDark() ? '☀️' : '🌙'; };
  paintThemeBtn();
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const next = isDark() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
    paintThemeBtn();
  });
  matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', paintThemeBtn);

  // Fill in Kyan's link wherever it's referenced
  document.querySelectorAll('[data-kyan]').forEach(a => { a.href = KYAN; a.target = '_blank'; a.rel = 'noopener'; });

  // ---------- Stable ids for searchable items ----------
  function titleOf(el) {
    return (el.dataset.title || el.querySelector('h2, h3, summary')?.textContent || '').trim();
  }
  function slugify(s) {
    return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'item';
  }
  function assignIds(doc) {
    const seen = {};
    doc.querySelectorAll('[data-search]').forEach(el => {
      if (el.id) return;
      let id = slugify(titleOf(el));
      if (seen[id]) id += '-' + (++seen[id]); else seen[id] = 1;
      el.id = id;
    });
  }
  assignIds(document);

  // Jump to #hash target: open accordions and flash it
  function reveal(hash) {
    if (!hash || hash.length < 2) return;
    const el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    if (el.tagName === 'DETAILS') el.open = true;
    if (el.hidden) el.hidden = false;
    el.scrollIntoView({ block: 'start' });
    el.classList.remove('highlight'); void el.offsetWidth; el.classList.add('highlight');
  }
  window.addEventListener('hashchange', () => reveal(location.hash));
  if (location.hash) requestAnimationFrame(() => reveal(location.hash));

  // Old single-page links (e.g. /#year9) → new pages
  if (current === 'index.html') {
    const legacy = { '#year9': 'electives.html', '#senior': 'hsc.html', '#clubs': 'clubs.html', '#study': 'study.html', '#events': 'events.html' };
    if (legacy[location.hash]) location.replace(legacy[location.hash]);
  }

  // ---------- Site-wide search (home page) ----------
  const input = document.getElementById('search');
  const results = document.getElementById('search-results');
  if (input && results) {
    let index = null;
    let loading = null;

    async function buildIndex() {
      const parser = new DOMParser();
      const all = await Promise.all(PAGES.map(async p => {
        try {
          const html = await (await fetch(p.href)).text();
          const doc = parser.parseFromString(html, 'text/html');
          assignIds(doc);
          return [...doc.querySelectorAll('[data-search]')].map(el => ({
            title: titleOf(el),
            page: p.label,
            href: p.href + '#' + el.id,
            text: (titleOf(el) + ' ' + el.textContent + ' ' + (el.dataset.keywords || '')).toLowerCase().replace(/\s+/g, ' '),
          }));
        } catch (e) { return []; }
      }));
      index = all.flat();
    }

    const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    async function render() {
      const q = input.value.trim().toLowerCase();
      if (!q) { results.hidden = true; return; }
      if (!index) {
        results.innerHTML = '<div class="empty">Searching…</div>'; results.hidden = false;
        await (loading ||= buildIndex());
      }
      const words = q.split(/\s+/);
      const matches = index
        .filter(i => words.every(w => i.text.includes(w)))
        .sort((a, b) => (b.title.toLowerCase().includes(q)) - (a.title.toLowerCase().includes(q)));
      results.innerHTML = matches.length
        ? matches.slice(0, 15).map(m => `<a href="${m.href}">${esc(m.title)}<small>${esc(m.page)}</small></a>`).join('')
        : '<div class="empty">No results found</div>';
      results.hidden = false;
    }

    input.addEventListener('focus', () => { loading ||= buildIndex(); });
    input.addEventListener('input', render);
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') results.querySelector('a')?.click();
      if (e.key === 'Escape') { input.value = ''; results.hidden = true; }
    });
    document.addEventListener('click', e => { if (!e.target.closest('.search')) results.hidden = true; });
  }

  // ---------- Bell times: highlight the current period (Sydney time) ----------
  const bellTables = { regular: document.getElementById('bells-regular'), wed: document.getElementById('bells-wed') };
  if (bellTables.regular) {
    const status = document.getElementById('bell-status');
    const tabs = [...document.querySelectorAll('[data-bells]')];
    const show = key => {
      tabs.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.bells === key)));
      Object.entries(bellTables).forEach(([k, t]) => { t.hidden = k !== key; });
    };
    tabs.forEach(t => t.addEventListener('click', () => show(t.dataset.bells)));

    const now = () => new Intl.DateTimeFormat('en-AU', { timeZone: 'Australia/Sydney', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).reduce((o, p) => (o[p.type] = p.value, o), {});
    function tick() {
      const parts = now();
      const mins = (+parts.hour) * 60 + (+parts.minute);
      const day = parts.weekday;
      document.querySelectorAll('.bells tr.now').forEach(r => r.classList.remove('now'));
      if (day === 'Sat' || day === 'Sun') { status.textContent = 'It’s the weekend. Enjoy the break!'; return; }
      const rows = [...bellTables[day === 'Wed' ? 'wed' : 'regular'].querySelectorAll('tbody tr')];
      const row = rows.find(r => mins >= +r.dataset.start && mins < +r.dataset.end);
      if (row) {
        row.classList.add('now');
        status.textContent = row.dataset.note || `${row.cells[0].textContent} ends in ${+row.dataset.end - mins} min.`;
      } else {
        status.textContent = mins < +rows[0].dataset.start ? 'School hasn’t started yet today.' : 'School’s finished for today.';
      }
    }
    show(now().weekday === 'Wed' ? 'wed' : 'regular');
    tick();
    setInterval(tick, 30000);
  }
})();
