(function () {
  // hero animation pause
  var story = document.getElementById('story'), btn = document.getElementById('storyBtn');
  if (story && btn) btn.addEventListener('click', function () {
    var p = story.classList.toggle('qpaused');
    btn.querySelector('.ic-play').hidden = !p; btn.querySelector('.ic-pause').hidden = p;
    btn.querySelector('.lbl').textContent = p ? 'Play' : 'Pause';
    btn.setAttribute('aria-label', p ? 'Play animation' : 'Pause animation');
  });
  // contact glow
  var box = document.querySelector('.cbox');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href$="#contact"]');
    if (a && box) { box.classList.remove('glow'); void box.offsetWidth; box.classList.add('glow'); }
  });
  // generic tabs (research areas, activity years)
  function tabs(sel, attr, panelSel, onShow) {
    var bs = document.querySelectorAll(sel); if (!bs.length) return null;
    function show(v, scroll) {
      bs.forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute(attr) === v ? 'true' : 'false'); });
      document.querySelectorAll(panelSel).forEach(function (p) { p.hidden = (p.id || p.getAttribute(attr)) !== v; });
      if (onShow) onShow(v, scroll);
    }
    bs.forEach(function (b) { b.addEventListener('click', function () { show(b.getAttribute(attr)); }); });
    return show;
  }
  var showArea = tabs('.tab[data-tab]', 'data-tab', '.panel', function (v, scroll) {
    if (history.replaceState) history.replaceState(null, '', '#' + v);
    if (scroll) { var t = document.getElementById('areas'); if (t) t.scrollIntoView({ behavior: 'smooth' }); }
  });
  if (showArea) {
    var h = location.hash.slice(1);
    if (['semiconductor', 'process', 'energy'].indexOf(h) >= 0) { showArea(h); setTimeout(function () { var t = document.getElementById('areas'); if (t) t.scrollIntoView(); }, 50); }
    document.querySelectorAll('a[data-tab-link]').forEach(function (a) {
      a.addEventListener('click', function (e) { e.preventDefault(); showArea(a.getAttribute('href').slice(1), true); });
    });
  }
  tabs('.ytab', 'data-year', '.year[data-year]');
  // activity carousels
  document.querySelectorAll('.carousel').forEach(function (c) {
    var imgs = c.querySelectorAll('.actph img'), dots = c.querySelectorAll('.dot'), i = 0;
    if (imgs.length < 2) return;
    function go(k) { i = (k + imgs.length) % imgs.length; imgs.forEach(function (im, j) { im.hidden = j !== i; }); dots.forEach(function (d, j) { d.classList.toggle('on', j === i); }); }
    c.querySelector('.prev').addEventListener('click', function () { go(i - 1); });
    c.querySelector('.next').addEventListener('click', function () { go(i + 1); });
  });
  // pagination
  document.querySelectorAll('[data-paginate]').forEach(function (box) {
    var per = +box.getAttribute('data-paginate'), items = box.querySelectorAll('.pg-item'), pages = Math.ceil(items.length / per);
    if (pages < 2) return;
    var nav = document.createElement('nav'); nav.className = 'pager'; nav.setAttribute('aria-label', 'Pages');
    box.appendChild(nav);
    function render(p) {
      items.forEach(function (it, j) { it.hidden = Math.floor(j / per) !== p; });
      nav.innerHTML = '';
      function b(label, page, cur, dis) { var x = document.createElement('button'); x.type = 'button'; x.textContent = label; if (cur) x.setAttribute('aria-current', 'page'); x.disabled = !!dis; x.addEventListener('click', function () { render(page); var a = document.getElementById(box.getAttribute('data-anchor')); if (a) a.scrollIntoView({ behavior: 'smooth' }); }); nav.appendChild(x); }
      b('← Prev', p - 1, false, p === 0);
      for (var k = 0; k < pages; k++) b(String(k + 1), k, k === p);
      b('Next →', p + 1, false, p === pages - 1);
    }
    render(0);
  });
})();
