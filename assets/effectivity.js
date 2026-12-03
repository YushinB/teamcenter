/* Revision effectivity timeline. HTML: <div id="ef"></div> and
   <script type="application/json" id="ef-data">{"scenarios":[...]}</script>
   Scenario: {"name","axis":{"kind":"date"|"unit","min":0,"max":17,"base":[2026,1]},"endItems":["Car-X",...]|null,
              "revs":[{"id":"A","status":"Released"|null,"from":0,"to":5|null,"endItem":"Car-X"}]}
   "to": null means open-ended (UP for units, no end date for dates). status null = working, has no effectivity.
   Model (simplified, lesson 10): rule "Released; Config by Date/Unit" loads a released revision whose range contains the target
   (and, for units, whose End Item equals the chosen End Item). Rule "Working; Any Status" ignores effectivity. */
(function () {
  var root = document.getElementById('ef');
  var cfg = JSON.parse(document.getElementById('ef-data').textContent);
  var si = 0, rule = 'eff', target, endItem, refocus = false;
  function sc() { return cfg.scenarios[si]; }
  function fmt(ax, v) {
    if (ax.kind === 'unit') return 'unit ' + v;
    var m = ax.base[1] - 1 + v, y = ax.base[0] + Math.floor(m / 12);
    return y + '-' + ('0' + ((m % 12) + 1)).slice(-2);
  }
  function setup() { var s = sc(); target = s.axis.min; endItem = s.endItems ? s.endItems[0] : null; }
  function matches(s) {
    return s.revs.filter(function (r) {
      return r.status && r.from <= target && (r.to === null || target <= r.to) && (!s.endItems || r.endItem === endItem);
    });
  }
  function workingPick(s) {
    var w = s.revs.filter(function (r) { return !r.status; });
    if (w.length) return w[w.length - 1];
    var rel = s.revs.filter(function (r) { return r.status; });
    return rel[rel.length - 1];
  }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; }
  function draw() {
    var s = sc(), ax = s.axis, span = ax.max - ax.min;
    root.innerHTML = '';
    var bar = el('div', 'ef-bar');
    var sel = el('select'); cfg.scenarios.forEach(function (x, i) { var o = el('option', null, x.name); o.value = i; o.selected = i === si; sel.appendChild(o); });
    sel.onchange = function () { si = +sel.value; setup(); draw(); }; bar.appendChild(sel);
    var rs = el('select');
    [['eff', 'Rule: Released; Config by ' + (ax.kind === 'unit' ? 'Unit' : 'Date')], ['work', 'Rule: Working; Any Status (ignores effectivity)']].forEach(function (o) {
      var op = el('option', null, o[1]); op.value = o[0]; op.selected = rule === o[0]; rs.appendChild(op);
    });
    rs.onchange = function () { rule = rs.value; draw(); }; bar.appendChild(rs);
    if (s.endItems) {
      var es = el('select'); s.endItems.forEach(function (e) { var o = el('option', null, 'End Item: ' + e); o.value = e; o.selected = e === endItem; es.appendChild(o); });
      es.onchange = function () { endItem = es.value; draw(); }; bar.appendChild(es);
    }
    root.appendChild(bar);
    var m = matches(s);
    var chart = el('div', 'ef-chart');
    s.revs.forEach(function (r) {
      var row = el('div', 'ef-row');
      var inRange = r.status && r.from <= target && (r.to === null || target <= r.to) && (!s.endItems || r.endItem === endItem);
      var win = rule === 'eff' ? (m.length === 1 && m[0] === r) : workingPick(s) === r;
      row.appendChild(el('div', 'ef-lab', 'Rev ' + r.id + (r.status ? '' : ' (working)')));
      var track = el('div', 'ef-track');
      if (r.status) {
        var b = el('div', 'ef-range' + (inRange ? ' in' : '') + (win ? ' win' : '') + (r.to === null ? ' open' : ''));
        b.style.left = ((r.from - ax.min) / span * 100) + '%';
        b.style.width = (((r.to === null ? ax.max : r.to) - r.from) / span * 100) + '%';
        b.textContent = fmt(ax, r.from) + ' → ' + (r.to === null ? (ax.kind === 'unit' ? 'UP (open)' : 'open') : fmt(ax, r.to)) + (r.endItem ? ' · ' + r.endItem : '');
        track.appendChild(b);
      } else { var n = el('div', 'ef-none' + (win ? ' win' : ''), 'no release status, so no effectivity range'); track.appendChild(n); }
      var mk = el('div', 'ef-mark'); mk.style.left = ((target - ax.min) / span * 100) + '%'; track.appendChild(mk);
      row.appendChild(track); chart.appendChild(row);
    });
    root.appendChild(chart);
    var sl = el('input'); sl.type = 'range'; sl.min = ax.min; sl.max = ax.max; sl.value = target; sl.setAttribute('aria-label', 'Target ' + ax.kind);
    sl.oninput = function () { target = +sl.value; refocus = true; draw(); };
    var sw = el('label', 'ef-sl', (ax.kind === 'unit' ? 'Target unit: ' : 'Target date: ')); sw.appendChild(sl);
    sw.appendChild(el('b', null, ' ' + fmt(ax, target) + (s.endItems ? ' on ' + endItem : '')));
    root.appendChild(sw);
    if (refocus) { sl.focus(); refocus = false; }
    var out = el('p', 'ef-out'); out.setAttribute('aria-live', 'polite');
    if (rule === 'work') { var w = workingPick(s); out.textContent = 'Loads Rev ' + w.id + ' (' + (w.status ? w.status : 'working') + '). This rule never looks at effectivity ranges.'; }
    else if (m.length === 1) out.textContent = 'Loads Rev ' + m[0].id + ': it is released and its range contains ' + fmt(ax, target) + '.';
    else if (m.length === 0) out.textContent = 'Nothing loads: no released revision is effective at ' + fmt(ax, target) + (s.endItems ? ' for ' + endItem : '') + '.';
    else out.textContent = 'More than one revision matches. Which wins is not covered by my sources; check your instance.';
    root.appendChild(out);
  }
  setup(); draw();
})();
