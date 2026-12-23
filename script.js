// 1. Paste your Google Apps Script web app URL between the quotes (see README.md)
const SHEET_URL = '';
const WHATSAPP = '919966660698';   // your number with country code, digits only

const $ = s => document.querySelector(s);
const modal = $('dialog'), form = $('#lead'), statusText = $('#status');

document.querySelectorAll('[data-wa]').forEach(a => {
  a.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hi, I am interested in Golden Meadows.')}`;
  a.target = '_blank';
  a.rel = 'noopener';
});

document.addEventListener('click', e => {
  const ask = e.target.closest('[data-enquire]');
  if (ask) {
    form.reset();
    statusText.textContent = '';
    form.elements.interest.value = ask.dataset.enquire;
    modal.showModal();
  }
  if (e.target.closest('.close')) modal.close();
  $('nav').classList.toggle('open', !!e.target.closest('.menu') && !$('nav').classList.contains('open'));
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!SHEET_URL) { statusText.textContent = 'Not saved: the form is not connected yet. Please call or WhatsApp us.'; return; }
  const button = form.querySelector('.gold');
  button.disabled = true;
  statusText.textContent = 'Sending…';
  try {
    const res = await fetch(SHEET_URL, { method: 'POST', body: new URLSearchParams(new FormData(form)) });
    if (!(await res.json()).ok) throw new Error();
    form.reset();
    statusText.textContent = 'Thank you. We will contact you soon.';
  } catch {
    statusText.textContent = 'Could not send. Please try again, or call or WhatsApp us.';
  }
  button.disabled = false;
});

const el = (tag, text, cls) => Object.assign(document.createElement(tag), { textContent: text || '', className: cls || '' });
const keys = Object.keys(PROJECTS);
const isHome = !!$('.hero');
let key = new URLSearchParams(location.search).get('p');
if (!keys.includes(key)) key = 'golden';

if (isHome) {
  // Slider: each slide is one project; clicking it opens that project
  let current = 0;
  const show = step => {
    current = (current + step + keys.length) % keys.length;
    const p = PROJECTS[keys[current]];
    $('#line1').textContent = p.name;
    $('#line2').textContent = 'View plots.';
    $('.sub').textContent = p.place;
    $('.pin').textContent = '📍 ' + p.place;
    $('#explore').textContent = `Explore ${p.name} →`;
    $('#explore').href = `project.html?p=${keys[current]}`;
    $('.hero').style.setProperty('--bg', `url("${new URL(p.image, location.href)}")`);
  };
  $('.prev').onclick = () => show(-1);
  $('.next').onclick = () => show(1);
  $('.hero').addEventListener('click', e => { if (!e.target.closest('a,button')) location.href = $('#explore').href; });
  show(0);
  keys.forEach(k => {
    const p = PROJECTS[k], a = el('a');
    a.href = `project.html?p=${k}`;
    const img = el('img'); img.src = p.image; img.alt = p.name;
    a.append(img, el('h3', p.name), el('p', p.place));
    $('#cards').append(a);
  });
} else {
  const p = PROJECTS[key];
  document.title = `${p.name} | Capital Nests`;
  $('#pname').textContent = p.name;
  $('#pplace').textContent = '📍 ' + p.place;
  $('#pabout').textContent = p.about;
  $('.banner').style.setProperty('--bg', `url("${new URL(p.image, location.href)}")`);
  $('#whytitle').textContent = `Why choose ${p.name}?`;
  p.why.forEach(w => $('#why').append(el('h3', w, 'plot')));
  form.querySelector('h3').textContent = `Enquire about ${p.name}`;
  $('#visit').dataset.enquire = `${p.name}: site visit`;
}

// Plots from plots.csv (quoted values may contain commas)
const cells = line => line.match(/("([^"]|"")*"|[^,]*)(,|$)/g)
  .map(c => c.replace(/,$/, '').trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
const box = isHome ? $('#plots') : $('#list');

fetch('plots.csv').then(r => { if (!r.ok) throw new Error(); return r.text(); }).then(text => {
  const [head, ...rows] = text.replace(/^\uFEFF/, '').trim().split(/\r?\n/).map(cells);
  const plots = rows.map(row => Object.fromEntries(head.map((h, i) => [h, row[i] || ''])))
    .filter(p => p.project === key);
  plots.forEach(p => {
    const sold = p.status.toLowerCase() === 'sold';
    const b = el('button', isHome ? p.plot_id : sold ? 'Sold' : 'Enquire Now', isHome ? '' : 'btn navy');
    b.disabled = sold;
    if (!sold) b.dataset.enquire = `${PROJECTS[key].name}: plot ${p.plot_id}`;
    if (isHome) return box.append(b);
    const card = el('article', '', 'plot');
    card.append(el('h3', `${p.plot_id} · ${p.title}`), el('p', `${p.size_sqft} sq. ft. (${p.dimensions})`),
      el('p', `${p.facing} facing`), el('p', `${p.price} · ${p.status}`), b);
    box.append(card);
  });
  if (!plots.length) box.textContent = 'Plot details coming soon.';
}).catch(() => box.textContent = 'Run through a local server to load plots.');
