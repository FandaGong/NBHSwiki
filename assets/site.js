// Shared header, footer, dark mode, deep links and site-wide search.
(function () {
  const PAGES = [
    { href: 'index.html', desc: 'The wiki’s front page', label: 'Home', short: 'Home', icon: 'home' },
    { href: 'electives.html', desc: '16 electives explained in detail', label: 'Year 9 & 10 electives', short: 'Yr 9–10', icon: 'science' },
    { href: 'hsc.html', desc: 'HSC courses + unit calculator', label: 'Year 11 & 12', short: 'Yr 11–12', icon: 'school' },
    { href: 'clubs.html', desc: 'Find a club that fits your vibe', label: 'Clubs & sport', short: 'Clubs', icon: 'groups' },
    { href: 'study.html', desc: '7 pillars of studying smarter', label: 'Study tips', short: 'Study', icon: 'auto_stories' },
    { href: 'events.html', desc: 'What’s on, term by term', label: 'Events', short: 'Events', icon: 'event' },
    { href: 'faq.html', desc: 'Answers to common questions', label: 'FAQ', short: 'FAQ', icon: 'help' },
  ];
  const KYAN = 'https://kyangoh.wixsite.com/studylyticshub';
  const REPO = 'https://github.com/FandaGong/NBHSwiki';

  // GitHub Pages also serves pages without the .html extension (/clubs)
  const last = location.pathname.split('/').pop();
  const current = !last ? 'index.html' : /\.html?$/.test(last) ? last : last + '.html';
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
      if (open) (drawer.querySelector('[aria-current="page"]') || drawer.querySelector('.drawer-item')).focus();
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
    let failed = false;
    const status = document.getElementById('search-status');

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
        } catch (e) { return null; }
      }));
      failed = all.every(a => a === null);
      index = all.filter(Boolean).flat();
    }

    const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    const search = input.closest('.search');
    const clearBtn = search.querySelector('.search-clear');
    const backBtn = search.querySelector('.search-back');
    const pageIcon = Object.fromEntries(PAGES.map(p => [p.label, p.icon]));
    const row = (href, iconName, title, sub) =>
      `<a class="state" href="${href}">${icon(iconName)}<span><span class="r-title">${esc(title)}</span><small>${esc(sub)}</small></span></a>`;

    // M3 search view: docked under the bar on wider screens, full screen on phones
    const setOpen = open => {
      search.classList.toggle('open', open);
      document.documentElement.classList.toggle('search-view-open', open && matchMedia('(max-width: 599px)').matches);
      input.setAttribute('aria-expanded', String(open));
      results.hidden = !open;
      if (!open && status) status.textContent = '';
    };

    async function render() {
      const raw = input.value.trim();
      const q = raw.toLowerCase();
      clearBtn.hidden = !raw;
      if (!q) {
        results.innerHTML = '<p class="results-label">Jump to a page</p>' +
          PAGES.filter(p => p.href !== 'index.html').map(p => row(p.href, p.icon, p.label, p.desc)).join('');
        if (status) status.textContent = '';
        return;
      }
      if (!index) {
        results.innerHTML = '<div class="empty">Searching…</div>';
        await (loading ||= buildIndex());
        if (input.value.trim().toLowerCase() !== q) return; // the query changed while loading
      }
      if (failed) {
        results.innerHTML = '<div class="empty">Search couldn’t load the wiki pages. Check your connection and refresh.</div>';
        if (status) status.textContent = 'Search unavailable';
        return;
      }
      const words = q.split(/\s+/);
      const matches = index
        .filter(i => words.every(w => i.text.includes(w)))
        .sort((a, b) => (b.title.toLowerCase().includes(q)) - (a.title.toLowerCase().includes(q)));
      results.innerHTML = matches.length
        ? matches.slice(0, 15).map(m => row(m.href, pageIcon[m.page] || 'search', m.title, m.page)).join('')
        : `<div class="empty">No results for “${esc(raw)}”</div>`;
      if (status) status.textContent = matches.length ? `${Math.min(matches.length, 15)} result${matches.length === 1 ? '' : 's'}` : 'No results';
    }

    const open = () => { if (!search.classList.contains('open')) { setOpen(true); render(); } };
    const close = (refocus) => { setOpen(false); if (refocus) input.focus({ preventScroll: true }); else input.blur(); };

    input.addEventListener('focus', () => { loading ||= buildIndex(); open(); });
    input.addEventListener('click', open);
    input.addEventListener('input', () => { open(); render(); });
    clearBtn.addEventListener('click', () => { input.value = ''; render(); input.focus(); });
    backBtn.addEventListener('click', () => close(false));

    // Keyboard: arrows move through the list, Enter opens, Escape clears then closes
    search.addEventListener('keydown', e => {
      const links = [...results.querySelectorAll('a')];
      const i = links.indexOf(document.activeElement);
      if (e.key === 'ArrowDown' && links.length) { e.preventDefault(); links[Math.min(i + 1, links.length - 1)].focus(); }
      else if (e.key === 'ArrowUp' && links.length) { e.preventDefault(); i <= 0 ? input.focus() : links[i - 1].focus(); }
      else if (e.key === 'Enter' && document.activeElement === input) { e.preventDefault(); links[0]?.click(); }
      else if (e.key === 'Escape') {
        e.preventDefault();
        if (input.value) { input.value = ''; render(); input.focus(); }
        else close(false);
      }
    });
    document.addEventListener('pointerdown', e => { if (!e.target.closest('.search')) setOpen(false); });
    search.addEventListener('focusout', e => { if (!search.contains(e.relatedTarget) && e.relatedTarget) setOpen(false); });
  }

  // ---------- Ripple (M3 press feedback) ----------
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  function ripple(el, x, y) {
    if (calm.matches || !el) return;
    const r = el.getBoundingClientRect();
    const size = Math.hypot(Math.max(x - r.left, r.right - x), Math.max(y - r.top, r.bottom - y)) * 2;
    const dot = document.createElement('span');
    dot.className = 'ripple';
    dot.style.cssText = `width:${size}px;height:${size}px;left:${x - r.left - size / 2}px;top:${y - r.top - size / 2}px`;
    el.prepend(dot);
    const done = () => { dot.classList.add('out'); setTimeout(() => dot.remove(), 400); };
    const release = () => { removeEventListener('pointerup', release); removeEventListener('pointercancel', release); setTimeout(done, 120); };
    addEventListener('pointerup', release); addEventListener('pointercancel', release);
    if (x === r.left + r.width / 2 && y === r.top + r.height / 2) release(); // keyboard press
  }
  const rippleHost = t => {
    const rail = t.closest('.rail-item');
    if (rail) return rail.querySelector('.indicator');
    return t.closest('.state');
  };
  document.addEventListener('pointerdown', e => {
    if (e.button !== 0) return;
    ripple(rippleHost(e.target), e.clientX, e.clientY);
  });
  document.addEventListener('keydown', e => {
    if (e.repeat || (e.key !== 'Enter' && e.key !== ' ')) return;
    const t = document.activeElement;
    if (!t || t === input || !t.matches('a.state, button.state, summary.state, .rail-item, a.chip-btn')) return;
    if (e.key === ' ' && t.tagName === 'A') return;
    const host = rippleHost(t);
    if (!host) return;
    const r = host.getBoundingClientRect();
    ripple(host, r.left + r.width / 2, r.top + r.height / 2);
  });

  // ---------- Bell times: highlight the current period (Sydney time) ----------
  const bellTables = { regular: document.getElementById('bells-regular'), wed: document.getElementById('bells-wed') };
  if (bellTables.regular) {
    const status = document.getElementById('bell-status');
    const tabs = [...document.querySelectorAll('[data-bells]')];
    const show = key => {
      tabs.forEach(t => t.setAttribute('aria-pressed', String(t.dataset.bells === key)));
      Object.entries(bellTables).forEach(([k, t]) => { t.hidden = k !== key; });
      const wedNote = document.getElementById('bell-wed-note');
      if (wedNote) wedNote.hidden = key !== 'wed';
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
