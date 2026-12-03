/* Precise vs imprecise sandbox. HTML: <div id="pv"></div> and
   <script type="application/json" id="pv-data">{"root":"Car","items":{"Car":{"revs":[{"id":"A","status":"Released"}],"children":["Axle"],"precise":false,"saved":{}}, ...}}</script>
   Model (simplified, see lesson 9): precision is a flag on an assembly's BOM view. Precise = its child lines store a revision
   ("as saved"); imprecise = child lines store only the Item and the revision rule picks the revision.
   Rule used: "Working; Any Status" (newest working, else newest released), optionally with a Precise entry first. */
(function () {
  var root = document.getElementById('pv');
  var init = JSON.parse(document.getElementById('pv-data').textContent);
  var st, honor, msg;
  function reset() { st = JSON.parse(JSON.stringify(init)); honor = true; msg = 'Start: every assembly is imprecise. Try toggling Precise on Car, then create a new revision of Axle.'; }
  function pick(it) {
    var w = it.revs.filter(function (r) { return !r.status; });
    if (w.length) return w[w.length - 1].id;
    return it.revs[it.revs.length - 1].id;
  }
  function loaded(parent, child) {
    if (parent.precise && honor && parent.saved[child]) return parent.saved[child];
    return pick(st.items[child]);
  }
  function rows(name, depth, rev, out, parentName) {
    var it = st.items[name];
    out.push({ name: name, depth: depth, rev: rev, parent: parentName });
    (it.children || []).forEach(function (c) { rows(c, depth + 1, loaded(it, c), out, name); });
    return out;
  }
  function statusOf(name, id) { var r = st.items[name].revs.filter(function (x) { return x.id === id; })[0]; return r && r.status ? r.status : 'Working'; }
  function togglePrecise(name) {
    var it = st.items[name];
    if (!it.precise) {
      it.saved = {};
      (it.children || []).forEach(function (c) { it.saved[c] = loaded(it, c); });
      it.precise = true;
      msg = name + ' saved as precise: each child line now stores the revision it showed at that moment.';
    } else { it.precise = false; it.saved = {}; msg = name + ' is imprecise again: child lines store only the Item, so the rule picks.'; }
    draw();
  }
  function newRev(name) {
    var it = st.items[name], last = it.revs[it.revs.length - 1].id;
    var id = String.fromCharCode(last.charCodeAt(0) + 1);
    it.revs.push({ id: id, status: null });
    msg = 'Created ' + name + ' Rev ' + id + ' (working). Imprecise lines follow it; precise lines keep their pin.';
    draw();
  }
  function release(name) {
    var it = st.items[name], w = it.revs.filter(function (r) { return !r.status; });
    if (!w.length) return;
    w[w.length - 1].status = 'Released';
    msg = 'Released ' + name + ' Rev ' + w[w.length - 1].id + '.';
    draw();
  }
  function btn(text, fn, disabled) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = text; b.disabled = !!disabled; b.onclick = fn; return b;
  }
  function draw() {
    root.innerHTML = '';
    var bar = document.createElement('div'); bar.className = 'pv-bar';
    var lab = document.createElement('label'); lab.textContent = 'Rule: ';
    var sel = document.createElement('select');
    [['Working; Any Status (Precise entry first)', true], ['Working; Any Status, no Precise entry (hypothetical custom rule)', false]].forEach(function (o) {
      var op = document.createElement('option'); op.textContent = o[0]; op.value = o[1]; op.selected = (o[1] === honor); sel.appendChild(op);
    });
    sel.onchange = function () { honor = sel.value === 'true'; msg = honor ? 'Rule now has a Precise entry: pinned lines are honored.' : 'Rule has no Precise entry: it ignores pins and picks by its other entries.'; draw(); };
    lab.appendChild(sel); bar.appendChild(lab);
    bar.appendChild(btn('Reset', function () { reset(); draw(); }));
    root.appendChild(bar);
    var rs = rows(st.root, 0, st.items[st.root].revs[0].id, [], null);
    rs.forEach(function (r) {
      var it = st.items[r.name], d = document.createElement('div'); d.className = 'pv-row'; d.style.marginLeft = (r.depth * 1.6) + 'em';
      var top = document.createElement('div'); top.className = 'pv-main';
      var nm = document.createElement('b'); nm.textContent = r.name; top.appendChild(nm);
      var chip = document.createElement('span'); var s = statusOf(r.name, r.rev);
      chip.className = 'pv-chip ' + (s === 'Working' ? 'wrk' : 'rel'); chip.textContent = 'Rev ' + r.rev + ' · ' + s; top.appendChild(chip);
      if (r.parent) {
        var p = st.items[r.parent], tag = document.createElement('span'); tag.className = 'pv-tag';
        var pinned = p.precise && honor && p.saved[r.name];
        var rulePick = pick(it);
        if (pinned) {
          tag.textContent = 'pinned (saved Rev ' + p.saved[r.name] + ')';
          if (rulePick !== r.rev) { tag.textContent += ' · rule would show Rev ' + rulePick; tag.className += ' drift'; }
        } else if (p.precise && !honor) { tag.textContent = 'pin ignored: rule has no Precise entry'; tag.className += ' drift'; }
        else tag.textContent = 'follows rule';
        top.appendChild(tag);
      }
      d.appendChild(top);
      var ctl = document.createElement('div'); ctl.className = 'pv-ctl';
      if (it.children && it.children.length) {
        var lbl = document.createElement('label'); var cb = document.createElement('input'); cb.type = 'checkbox'; cb.checked = it.precise;
        cb.onchange = function () { togglePrecise(r.name); };
        lbl.appendChild(cb); lbl.appendChild(document.createTextNode(' BOM is precise')); ctl.appendChild(lbl);
      }
      if (r.parent) {
        ctl.appendChild(btn('+ new revision', function () { newRev(r.name); }));
        ctl.appendChild(btn('release newest working', function () { release(r.name); }, !it.revs.some(function (x) { return !x.status; })));
      }
      d.appendChild(ctl); root.appendChild(d);
    });
    var m = document.createElement('p'); m.className = 'pv-msg'; m.setAttribute('aria-live', 'polite'); m.textContent = msg; root.appendChild(m);
  }
  reset(); draw();
})();
