/* Revision-rule entry-order widget ("build a rule").
   HTML: <div id="ro"></div> + <script type="application/json" id="ro-data">{...}</script>
   Data: {"scenarios":[{"name":"Bracket","precise":true,"saved":"A","revs":[{"id":"A","status":null},{"id":"B","status":"Released"}]}],
          "presets":[{"name":"Any Status; Working","entries":["precise","status","working"]}]}
   revs ordered oldest -> newest by CREATION. status null = working.
   Entry types: precise | working | status | latest. First entry that matches wins.
   SIMPLIFIED MODEL for learning; real Teamcenter has more entry types. */
(function () {
  var LABEL = { precise: 'Precise', working: 'Working', status: 'Status: Any', latest: 'Latest (by creation)' };
  var HELP = {
    precise: 'If the line is precise, use the saved revision. Otherwise no match: go to the next entry.',
    working: 'Take the newest revision that has no release status. None? No match.',
    status: 'Take the newest revision that has any release status. None? No match.',
    latest: 'Take the newest revision, whatever its status. Always matches.'
  };
  function resolve(entries, sc, precise) {
    var r = sc.revs;
    for (var i = 0; i < entries.length; i++) {
      var e = entries[i], hit = null, j;
      if (e === 'precise') { if (precise) hit = sc.saved; }
      else if (e === 'working') { for (j = r.length - 1; j >= 0; j--) if (r[j].status === null) { hit = r[j].id; break; } }
      else if (e === 'status') { for (j = r.length - 1; j >= 0; j--) if (r[j].status !== null) { hit = r[j].id; break; } }
      else if (e === 'latest') hit = r[r.length - 1].id;
      if (hit !== null) return { rev: hit, entry: e, index: i };
    }
    return { rev: null, entry: null, index: -1 };
  }
  if (typeof module !== 'undefined') module.exports = { resolve: resolve };
  if (typeof document === 'undefined') return;

  var root = document.getElementById('ro');
  var cfg = JSON.parse(document.getElementById('ro-data').textContent);
  var entries = cfg.presets[0].entries.slice(), si = 0, precise = {};
  cfg.scenarios.forEach(function (s) { precise[s.name] = !!s.precise; });
  function el(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; }
  function btn(txt, fn, cls) { var b = el('button', cls || '', txt); b.type = 'button'; b.onclick = fn; return b; }

  function render() {
    root.innerHTML = '';
    var sc = cfg.scenarios[si];
    var pre = el('div', 'ro-bar'); pre.appendChild(el('span', 'ro-lab', 'Start from:'));
    cfg.presets.forEach(function (p) { pre.appendChild(btn(p.name, function () { entries = p.entries.slice(); render(); })); });
    root.appendChild(pre);

    var list = el('ol', 'ro-list');
    var res = resolve(entries, sc, precise[sc.name]);
    entries.forEach(function (e, i) {
      var li = el('li', 'ro-entry' + (res.index === i ? ' win' : (res.index >= 0 && i > res.index ? ' skipped' : '')));
      li.appendChild(el('b', '', LABEL[e])); li.appendChild(el('span', 'ro-help', ' ' + HELP[e]));
      var ctl = el('span', 'ro-ctl');
      var up = btn('▲', function () { if (i > 0) { var t = entries[i - 1]; entries[i - 1] = e; entries[i] = t; render(); } }); up.setAttribute('aria-label', 'Move up');
      var dn = btn('▼', function () { if (i < entries.length - 1) { var t = entries[i + 1]; entries[i + 1] = e; entries[i] = t; render(); } }); dn.setAttribute('aria-label', 'Move down');
      var rm = btn('✕', function () { entries.splice(i, 1); render(); }); rm.setAttribute('aria-label', 'Remove');
      ctl.appendChild(up); ctl.appendChild(dn); ctl.appendChild(rm); li.appendChild(ctl);
      if (res.index === i) li.appendChild(el('div', 'ro-tag', 'first match: stops here'));
      list.appendChild(li);
    });
    root.appendChild(list);
    var add = el('div', 'ro-bar'); add.appendChild(el('span', 'ro-lab', 'Add entry:'));
    Object.keys(LABEL).forEach(function (k) { if (entries.indexOf(k) < 0) add.appendChild(btn('+ ' + LABEL[k], function () { entries.push(k); render(); })); });
    root.appendChild(add);

    var tabs = el('div', 'ro-bar'); tabs.appendChild(el('span', 'ro-lab', 'Item:'));
    cfg.scenarios.forEach(function (s, k) { tabs.appendChild(btn(s.name, function () { si = k; render(); }, k === si ? 'on' : '')); });
    root.appendChild(tabs);

    var chips = el('div', 'ro-chips');
    sc.revs.forEach(function (rv) {
      chips.appendChild(el('span', 'chip ' + (rv.status ? 'rel' : 'wrk') + (res.rev === rv.id ? ' pick' : ''), 'Rev ' + rv.id + ' · ' + (rv.status || 'working')));
    });
    root.appendChild(chips);
    var pl = el('label', 'ro-prec'); var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = precise[sc.name];
    cb.onchange = function () { precise[sc.name] = cb.checked; render(); };
    pl.appendChild(cb); pl.appendChild(document.createTextNode(' BOM line is precise, saved at Rev ' + sc.saved + ' (revisions listed oldest to newest by creation)'));
    root.appendChild(pl);
    root.appendChild(el('p', 'ro-out', res.rev === null ? 'Result: nothing loads (no entry matched).' : 'Result: Rev ' + res.rev + ' loads, chosen by the ' + LABEL[res.entry] + ' entry.'));
  }
  render();
})();
