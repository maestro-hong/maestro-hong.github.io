// Research pages: builds the contents list from the headings and drives the chart tooltips.
(function () {
  'use strict';

  // ---- contents
  var body = document.querySelector('.research__body');
  var toc = document.getElementById('toc');
  if (body && toc) {
    var list = toc.querySelector('.toc__list');
    var heads = [].slice.call(body.querySelectorAll('h2, h3')).filter(function (h) {
      return !h.closest('.fig, .rfig');
    });
    var used = {};
    function slug(s) { return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'section'; }
    var current = null, sub = null;
    heads.forEach(function (h) {
      if (!h.id) {
        var base = slug(h.textContent), id = base, n = 2;
        while (used[id] || document.getElementById(id)) { id = base + '-' + n++; }
        h.id = id;
      }
      used[h.id] = true;
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#' + h.id; a.textContent = h.textContent;
      li.appendChild(a);
      if (h.tagName === 'H2') { list.appendChild(li); current = li; sub = null; }
      else if (current) {
        if (!sub) { sub = document.createElement('ul'); current.appendChild(sub); }
        sub.appendChild(li);
      }
    });
    var src = document.getElementById('sources');
    if (src) {
      var sli = document.createElement('li'), sa = document.createElement('a');
      sa.href = '#sources'; sa.textContent = src.textContent; sli.appendChild(sa); list.appendChild(sli);
    }
    if (list.children.length > 1) toc.hidden = false;
  }

  // ---- chart tooltips (hover, focus or tap on any element with data-tip)
  var tip = document.createElement('div');
  tip.id = 'tip'; tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  var cur = null;
  function place(x, y) {
    var w = tip.offsetWidth, h = tip.offsetHeight, vw = window.innerWidth, vh = window.innerHeight;
    var l = Math.min(Math.max(8, x + 14), vw - w - 8), t = y + 18;
    if (t + h > vh - 8) t = y - h - 14;
    tip.style.left = l + 'px'; tip.style.top = Math.max(8, t) + 'px';
  }
  function show(el, x, y) { if (cur && cur !== el) cur.removeAttribute('aria-describedby'); cur = el; el.setAttribute('aria-describedby', 'tip'); tip.textContent = el.getAttribute('data-tip'); tip.classList.add('on'); place(x, y); }
  function hide() { if (cur) cur.removeAttribute('aria-describedby'); cur = null; tip.classList.remove('on'); }
  function target(e) { return e.target.closest && e.target.closest('[data-tip]'); }
  document.addEventListener('mouseover', function (e) { var t = target(e); if (t) show(t, e.clientX, e.clientY); });
  document.addEventListener('mousemove', function (e) { if (cur) place(e.clientX, e.clientY); });
  document.addEventListener('mouseout', function (e) { var t = target(e); if (t && !t.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', function (e) { var t = target(e); if (t) { var r = t.getBoundingClientRect(); show(t, r.left + r.width / 2, r.bottom); } });
  document.addEventListener('focusout', hide);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  document.addEventListener('click', function (e) { var t = target(e); if (!t) { hide(); return; } show(t, e.clientX, e.clientY); });
})();
