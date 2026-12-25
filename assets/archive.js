(function () {
  var $ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };
  var norm = function (s) { return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); };
  var q = document.getElementById('q'), year = document.getElementById('year'), form = document.getElementById('tools');
  var summary = document.getElementById('summary'), clear = document.getElementById('clear'), empty = document.getElementById('empty');
  var types = $('.types button'), type = '';

  var years = $('.year').map(function (el, i) {
    var o = document.createElement('option');
    o.value = el.dataset.to; o.textContent = el.dataset.label; year.appendChild(o);
    return { el: el, from: +el.dataset.from, to: +el.dataset.to, open: i === 0, toggle: el.querySelector('.toggle'),
      entries: $('.entry', el).map(function (li) {
        return { el: li, type: li.dataset.type, text: norm($('.what, .authors', li).map(function (n) { return n.textContent; }).join(' ')) };
      }) };
  });

  function pickYear(value) { // 2010 selects the block that holds 2010
    var hit = years.filter(function (y) { return +value >= y.from && +value <= y.to; })[0];
    year.value = hit ? String(hit.to) : '';
  }
  function matchesType(t) { return !type || t === type || (type === 'talk' && t === 'article'); }

  function render() {
    var words = norm(q.value).split(/\s+/).filter(Boolean);
    var filtered = !!(type || year.value || words.length), total = 0;
    years.forEach(function (y) {
      var n = 0, wanted = !year.value || year.value === String(y.to);
      y.entries.forEach(function (e) {
        var ok = wanted && matchesType(e.type) && words.every(function (w) { return e.text.indexOf(w) >= 0; });
        e.el.hidden = !ok; if (ok) n++;
      });
      total += n;
      var open = filtered || y.open;
      y.el.hidden = !n;
      y.el.classList.toggle('open', open);
      y.el.classList.toggle('plain', filtered && !year.value);
      y.toggle.hidden = filtered;
      y.toggle.textContent = open ? 'Close' : 'See the entries';
      y.toggle.setAttribute('aria-expanded', open);
      y.toggle.setAttribute('aria-label', (open ? 'Close ' : 'See the entries for ') + y.toggle.dataset.label);
    });
    types.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.type === type); });
    var parts = [];
    if (type) parts.push(types.filter(function (b) { return b.dataset.type === type; })[0].textContent);
    if (year.value) parts.push(year.options[year.selectedIndex].textContent);
    if (words.length) parts.push('“' + q.value.trim() + '”');
    summary.textContent = parts.join(', ') || 'Year by year';
    clear.hidden = !filtered;
    clear.textContent = year.value && !type && !words.length ? 'See all years' : 'Clear filters';
    empty.hidden = total > 0;
  }
  function changed() {
    render();
    var p = new URLSearchParams();
    if (year.value) p.set('year', year.value);
    if (type) p.set('type', type);
    if (q.value.trim()) p.set('q', q.value.trim());
    var s = p.toString();
    history.replaceState(null, '', location.pathname + (s ? '?' + s : ''));
  }
  function read() {
    var p = new URLSearchParams(location.search), t = p.get('type') || '';
    q.value = p.get('q') || '';
    type = types.some(function (b) { return b.dataset.type === t; }) ? t : '';
    pickYear(p.get('year') || '');
    render();
  }

  form.addEventListener('submit', function (e) { e.preventDefault(); });
  q.addEventListener('input', changed);
  year.addEventListener('change', changed);
  types.forEach(function (b) { b.addEventListener('click', function () { type = b.dataset.type; changed(); }); });
  clear.addEventListener('click', function () { q.value = ''; year.value = ''; type = ''; changed(); q.focus({ preventScroll: true }); });
  years.forEach(function (y) { y.toggle.addEventListener('click', function () { y.open = !y.open; render(); }); });
  $('.entry').forEach(function (li) {
    var opener = li.querySelector('.thumb, .more'), close = li.querySelector('.close');
    if (!opener) return;
    var set = function (open) {
      li.classList.toggle('expanded', open);
      opener.setAttribute('aria-expanded', open);
      if (opener.classList.contains('more')) opener.textContent = open ? 'Close' : 'Details';
    };
    opener.addEventListener('click', function () { set(!li.classList.contains('expanded')); });
    if (close) close.addEventListener('click', function () { set(false); opener.focus(); });
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) read(); });
  read();
})();
