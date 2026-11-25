// Paste the two public URLs here; every prototype and case-study link on the page updates.
const LINKS = { figma: 'https://www.figma.com/proto/1a8jXkhGYoBfuAB9cUsvlf/SaveCue?node-id=58-477&p=f&t=l6f5VS3Iqh9mIGyT-1&scaling=scale-down&content-scaling=fixed&page-id=10%3A161&starting-point-node-id=58%3A477', behance: 'https://www.behance.net/gallery/259013565/SaveCue' };
document.querySelectorAll('[data-link]').forEach((a) => { const u = LINKS[a.dataset.link]; if (u) { a.href = u; a.target = '_blank'; a.rel = 'noopener'; } });
if (LINKS.figma && LINKS.behance) document.querySelectorAll('[data-pending]').forEach((n) => n.remove());

// Language: Vietnamese is the default and the no-script state; English swaps in by attribute.
(function () {
  const root = document.documentElement, KEY = 'savecue-lang';
  const buttons = [...document.querySelectorAll('.lang button')];
  function setLang(l) {
    root.setAttribute('data-lang', l); root.lang = l;
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.set === l)));
    document.querySelectorAll('[data-alt-en]').forEach((i) => { i.alt = l === 'en' ? i.dataset.altEn : i.dataset.altVi; });
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  buttons.forEach((b) => b.addEventListener('click', () => setLang(b.dataset.set)));
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved === 'en') setLang('en');
})();

// Features: one moment open at a time, its screen beside it. Without script, all of them stay visible.
document.querySelectorAll('[data-moments]').forEach((root) => {
  const items = [...root.querySelectorAll('.moment')];
  const screens = [...document.querySelectorAll('[data-screen]')];
  const buttons = items.map((it) => it.querySelector('button'));
  const show = (i) => {
    items.forEach((it, j) => {
      const on = i === j;
      it.classList.toggle('is-on', on);
      buttons[j].setAttribute('aria-expanded', String(on));
      it.querySelector('.moment__panel').hidden = !on;
    });
    screens.forEach((s, j) => { s.hidden = j !== i; });
  };
  buttons.forEach((b, i) => b.addEventListener('click', () => show(i)));
  root.addEventListener('keydown', (e) => {
    const i = buttons.indexOf(document.activeElement);
    if (i < 0 || (e.key !== 'ArrowDown' && e.key !== 'ArrowUp')) return;
    e.preventDefault();
    buttons[(i + (e.key === 'ArrowDown' ? 1 : buttons.length - 1)) % buttons.length].focus();
  });
  show(0);
});