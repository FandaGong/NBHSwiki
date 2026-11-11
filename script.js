// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
  }
});

// Highlight current section in nav
const links = [...nav.querySelectorAll('a')];
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main > section').forEach(s => observer.observe(s));

// Search
const input = document.getElementById('search');
const results = document.getElementById('search-results');
const sectionTitles = {};
document.querySelectorAll('main > section').forEach(s => {
  const h = s.querySelector('h2');
  sectionTitles[s.id] = h ? h.textContent : '';
});

const index = [...document.querySelectorAll('[data-search]')].map((el, i) => {
  el.id = el.id || 'item-' + i;
  const title = (el.querySelector('h3, summary')?.textContent || '').trim();
  return {
    el,
    title,
    section: sectionTitles[el.closest('section').id],
    text: el.textContent.toLowerCase().replace(/\s+/g, ' '),
  };
});

function render(query) {
  const q = query.trim().toLowerCase();
  if (!q) { results.hidden = true; results.innerHTML = ''; return; }
  const matches = index.filter(item => q.split(/\s+/).every(w => item.text.includes(w)));
  results.innerHTML = matches.length
    ? matches.slice(0, 12).map(m =>
        `<a href="#${m.el.id}">${escapeHtml(m.title)}<small>${escapeHtml(m.section)}</small></a>`
      ).join('')
    : '<div class="empty">No results found</div>';
  results.hidden = false;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

input.addEventListener('input', () => render(input.value));
input.addEventListener('keydown', e => {
  if (e.key === 'Enter') results.querySelector('a')?.click();
  if (e.key === 'Escape') { input.value = ''; render(''); }
});
results.addEventListener('click', e => {
  const a = e.target.closest('a');
  if (!a) return;
  const target = document.querySelector(a.getAttribute('href'));
  if (target.tagName === 'DETAILS') target.open = true;
  target.classList.remove('highlight');
  void target.offsetWidth;
  target.classList.add('highlight');
  results.hidden = true;
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search')) results.hidden = true;
});
