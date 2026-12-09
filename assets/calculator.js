// HSC unit calculator: adds up units and checks pattern-of-study rules.
(function () {
  const boxes = [...document.querySelectorAll('#faculties input[type=checkbox]')];
  const modeBtns = [...document.querySelectorAll('.calc-mode button')];
  const $ = id => document.getElementById(id);
  // The label's own text node (ignores the unit badge and any ripple element)
  const name = b => [...b.nextElementSibling.childNodes].find(n => n.nodeType === 3 && n.textContent.trim()).textContent.trim();
  let mode = 11;

  try {
    const saved = JSON.parse(localStorage.getItem('hsc-calc') || '{}');
    if (saved.mode) mode = saved.mode;
    (saved.picked || []).forEach(id => { const b = $(id); if (b) b.checked = true; });
  } catch (e) {}

  function save() {
    try { localStorage.setItem('hsc-calc', JSON.stringify({ mode, picked: boxes.filter(b => b.checked).map(b => b.id) })); } catch (e) {}
  }

  function update() {
    modeBtns.forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.mode === mode)));
    const picked = boxes.filter(b => b.checked);
    const units = picked.reduce((s, b) => s + +b.dataset.units, 0);
    const target = mode === 11 ? 12 : 10;
    const checks = [];
    const ICON = { ok: 'check_circle', warn: 'warning', bad: 'error', info: 'info' };
    const add = (cls, text) => checks.push(`<li class="${cls}"><span class="ms" aria-hidden="true">${ICON[cls]}</span><span>${text}</span></li>`);

    // English
    const english = picked.filter(b => 'english' in b.dataset);
    if (english.length === 1) add('ok', `English included (${name(english[0])})`);
    else if (english.length === 0) add('bad', 'English is compulsory. Pick one English course');
    else add('bad', 'Pick only one of English Advanced, Standard or EAL/D');

    // Units
    if (units >= target) add('ok', `${units} units, meets the ${target}-unit minimum`);
    else add('warn', `Need ${target - units} more unit${target - units === 1 ? '' : 's'} (minimum ${target})`);
    if (mode === 11 && units > 14) add('warn', 'That’s a heavy load. Most students take 12–13 units in Year 11');

    // Mutually exclusive courses
    const groups = {};
    picked.forEach(b => { if (b.dataset.excl) (groups[b.dataset.excl] ||= []).push(b); });
    if ((groups.maths || []).length > 1) add('bad', 'Choose only one of Maths Standard 1, Standard 2 or Advanced');
    if ((groups.music || []).length > 1) add('bad', 'Music 1 and Music 2 can’t be taken together');
    if ((groups.french || []).length > 1) add('bad', 'Choose either French Beginners or French Continuers, not both');
    if ((groups.japanese || []).length > 1) add('bad', 'Choose either Japanese Beginners or Japanese Continuers, not both');

    // Prerequisites and Year 12-only courses
    picked.forEach(b => {
      if (mode === 11 && 'y12' in b.dataset) add('bad', `${name(b)} is only offered in Year 12`);
      if (b.dataset.req) {
        const reqs = b.dataset.req.split('|');
        if (!reqs.some(id => $(id).checked)) add('bad', `${name(b)} needs ${reqs.map(id => name($(id))).join(' or ')}`);
      }
    });

    // ATAR eligibility (Year 12)
    if (mode === 12) {
      const atarUnits = picked.filter(b => !('noatar' in b.dataset)).reduce((s, b) => s + +b.dataset.units, 0);
      if (atarUnits >= 10 && english.length === 1) add('ok', `${atarUnits} ATAR units, ATAR-eligible pattern`);
      else add('warn', `${atarUnits} ATAR units. You need 10+ (including English) for an ATAR`);
      if (picked.some(b => 'noatar' in b.dataset)) add('info', 'PDM is a Content Endorsed Course, so it doesn’t count towards your ATAR');
    }

    $('units').textContent = units;
    $('target').textContent = target;
    $('meter').style.width = Math.min(100, units / target * 100) + '%';
    $('checks').innerHTML = checks.join('');
    $('picked').textContent = picked.length ? 'Selected: ' + picked.map(name).join(', ') : 'No subjects selected yet.';
    save();
  }

  boxes.forEach(b => b.addEventListener('change', update));
  modeBtns.forEach(b => b.addEventListener('click', () => { mode = +b.dataset.mode; update(); }));
  $('reset').addEventListener('click', () => { boxes.forEach(b => (b.checked = false)); update(); });
  update();
})();
