// Shared header, footer, dark mode, deep links and site-wide search.
(function () {
  const PAGES = [
    { href: 'index.html', label: 'Home', short: 'Home', icon: 'home' },
    { href: 'electives.html', label: 'Year 9 & 10 Electives', short: 'Yr 9–10', icon: 'science' },
    { href: 'hsc.html', label: 'Year 11 & 12', short: 'Yr 11–12', icon: 'school' },
    { href: 'clubs.html', label: 'Clubs & Sport', short: 'Clubs', icon: 'groups' },
    { href: 'study.html', label: 'Study Tips', short: 'Study', icon: 'auto_stories' },
    { href: 'events.html', label: 'Events', short: 'Events', icon: 'event' },
    { href: 'faq.html', label: 'FAQ', short: 'FAQ', icon: 'help' },
  ];
  const KYAN = 'https://kyangoh.wixsite.com/studylyticshub';
  const REPO = 'https://github.com/FandaGong/NBHSwiki';

  const current = (location.pathname.split('/').pop() || 'index.html');
  const icon = name => `<span class="ms" aria-hidden="true">${name}</span>`;
  const cur = p => (p.href === current ? ' aria-current="page"' : '');

  // ---------- Navigation rail, top app bar, navigation drawer ----------
  const header = document.getElementById('site-header');
  if (header) {
    header.innerHTML = `
      <nav class="nav-rail" aria-label="Main">
        <a class="rail-brand state" href="index.html" aria-label="Normanhurst Wiki home"><span class="brand-mark" aria-hidden="true">N</span></a>
        ${PAGES.map(p => `<a class="rail-item" href="${p.href}"${cur(p)}><span class="indicator state">${icon(p.icon)}</span>${p.short}</a>`).join('')}
      </nav>
      <div class="top-app-bar">
        <button class="icon-btn state menu-btn" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="nav-drawer">${icon('menu')}</button>
        <a class="title" href="index.html"><span class="brand-mark" aria-hidden="true">N</span>Normanhurst Wiki</a>
        <button class="icon-btn state theme-btn" type="button"></button>
      </div>
      <div class="scrim" data-close-drawer></div>
      <nav class="nav-drawer" id="nav-drawer" aria-label="Main" inert>
        <div class="drawer-headline">Normanhurst Wiki
          <button class="icon-btn state" type="button" aria-label="Close navigation" data-close-drawer>${icon('close')}</button>
        </div>
        ${PAGES.map(p => `<a class="drawer-item state" href="${p.href}"${cur(p)}>${icon(p.icon)}${p.label}</a>`).join('')}
      </nav>`;

    const drawer = header.querySelector('.nav-drawer');
    const scrim = header.querySelector('.scrim');
    const menuBtn = header.querySelector('.menu-btn');
    const setDrawer = open => {
      drawer.classList.toggle('open', open);
      scrim.classList.toggle('open', open);
      drawer.inert = !open;
      menuBtn.setAttribute('aria-expanded', String(open));
      if (open) drawer.querySelector('[aria-current="page"], .drawer-item')?.focus();
      else if (drawer.contains(document.activeElement) || document.activeElement === document.body) menuBtn.focus();
    };
    menuBtn.addEventListener('click', () => setDrawer(true));
    header.querySelectorAll('[data-close-drawer]').forEach(el => el.addEventListener('click', () => setDrawer(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && drawer.classList.contains('open')) setDrawer(false); });
    matchMedia('(min-width: 840px)').addEventListener?.('change', e => { if (e.matches) setDrawer(false); });

    // App bar picks up surface-container when content scrolls under it
    const bar = header.querySelector('.top-app-bar');
    const onScroll = () => bar.classList.toggle('scrolled', scrollY > 4);
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  const footer = document.getElementById('site-footer');
  if (footer) {
    footer.className = 'footer';
    footer.innerHTML = `
      <div class="wrap">
        <p>Normanhurst Wiki: 100% student-built and student-run. Not an official school website.</p>
        <a class="btn text state" href="${REPO}">${icon('edit_note')}Suggest an edit on GitHub</a>
      </div>`;
  }

  // ---------- Dark mode ----------
  const root = document.documentElement;
  const themeBtn = document.querySelector('.theme-btn');
  const isDark = () => root.dataset.theme
    ? root.dataset.theme === 'dark'
    : matchMedia('(prefers-color-scheme: dark)').matches;
  const paintThemeBtn = () => {
    if (!themeBtn) return;
    const label = isDark() ? 'Switch to light theme' : 'Switch to dark theme';
    themeBtn.innerHTML = icon(isDark() ? 'light_mode' : 'dark_mode');
    themeBtn.setAttribute('aria-label', label);
    themeBtn.title = label;
  };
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
  // Text of a node without its Material Symbols ligatures
  function textOf(node) {
    if (!node) return '';
    const c = node.cloneNode(true);
    c.querySelectorAll('.ms').forEach(i => i.remove());
    return c.textContent;
  }
  function titleOf(el) {
    return (el.dataset.title || textOf(el.querySelector('h2, h3, summary')) || '').trim();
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
            text: (titleOf(el) + ' ' + textOf(el) + ' ' + (el.dataset.keywords || '')).toLowerCase().replace(/\s+/g, ' '),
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
        ? matches.slice(0, 15).map(m => `<a class="state" href="${m.href}">${esc(m.title)}<small>${esc(m.page)}</small></a>`).join('')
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
