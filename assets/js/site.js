// Two "tabs": Overview (#home or any section anchor) and Publications (#publications).
const home = document.getElementById('view-home');
const banner = document.querySelector('.banner');
const views = { home, pubs: document.getElementById('view-pubs') };
const pages = { publications: 'pubs' };
const links = [...document.querySelectorAll('.side nav a')];
const tabs = [...document.querySelectorAll('[data-view]')];
const questions = ['foraging', 'dopamine', 'social'];

function setActive(id) {
  links.forEach(a => a.classList.remove('active'));
  const a = links.find(l => l.getAttribute('href') === '#' + id);
  if (a && !a.classList.contains('tab')) a.classList.add('active');
  if (questions.includes(id)) links.find(l => l.getAttribute('href') === '#research').classList.add('active');
}
function route() {
  const id = location.hash.slice(1);
  const view = pages[id] || 'home';
  Object.entries(views).forEach(([k, el]) => { el.hidden = k !== view; });
  banner.hidden = view !== 'home';
  tabs.forEach(t => t.classList.toggle('on', t.dataset.view === view));
  if (view !== 'home' || !id || id === 'home') { window.scrollTo(0, 0); setActive(''); }
  else { document.getElementById(id)?.scrollIntoView(); }
}
window.addEventListener('hashchange', route);
route();

// Highlight the section crossing the upper-middle band of the window. The last section (Path) is
// too short to reach that band, so it takes the highlight once the page is scrolled to the bottom.
let bandId = '', atBottom = false;
const lastId = [...document.querySelectorAll('#view-home section')].pop()?.id;
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting && !home.hidden) { bandId = e.target.id; if (!atBottom) setActive(bandId); }
}), { rootMargin: '-30% 0px -60% 0px' });
window.addEventListener('scroll', () => {
  if (home.hidden) return;
  const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
  if (bottom === atBottom) return;
  atBottom = bottom;
  setActive(bottom ? lastId : bandId);
}, { passive: true });
document.querySelectorAll('#view-home section, .qcard').forEach(t => io.observe(t));

// Size each image figure so its height matches the text beside it (side-by-side layout only).
// Narrowing the figure widens the text column, so iterate until the two agree.
function fitFigure(qi) {
  const desc = qi.querySelector('.desc'), fig = qi.querySelector('.fig-img'), img = fig.querySelector('img');
  qi.style.gridTemplateColumns = '';
  if (getComputedStyle(qi).gridTemplateColumns.split(' ').length < 2 || !desc.offsetHeight) return;
  const ratio = img.getAttribute('width') / img.getAttribute('height');
  for (let i = 0; i < 6; i++) {
    const frameH = fig.offsetHeight - img.offsetHeight, frameW = fig.offsetWidth - img.offsetWidth;
    const w = Math.min(360, Math.max(180, (desc.offsetHeight - frameH) * ratio + frameW));
    if (Math.abs(w - fig.offsetWidth) < 1) break;
    qi.style.gridTemplateColumns = `minmax(0, 1fr) ${w.toFixed(1)}px`;
  }
}
// The figure marked data-fit sets the size; other image figures copy its width so the figure columns line up.
const figRows = [...document.querySelectorAll('.qintro')].filter(qi => qi.querySelector('.fig-img'));
const fitRow = figRows.find(qi => qi.querySelector('.fig-img[data-fit]'));
function fitAll() {
  if (!fitRow) return;
  fitFigure(fitRow);
  const twoCol = getComputedStyle(fitRow).gridTemplateColumns.split(' ').length >= 2;
  const w = twoCol ? fitRow.querySelector('.fig-img').offsetWidth : 0;
  figRows.filter(qi => qi !== fitRow).forEach(qi => {
    qi.style.gridTemplateColumns = w ? `minmax(0, 1fr) ${w}px` : '';
  });
}
let lastW = -1;
new ResizeObserver(es => {
  const w = Math.round(es[0].contentRect.width);
  if (w !== lastW) { lastW = w; fitAll(); }
}).observe(fitRow || document.body);
document.fonts?.ready.then(fitAll);
