/* Revision-rule practice widget.
   HTML: <div id="rr"></div> + <script type="application/json" id="rr-data">{...}</script>
   Data: {"components":[{"name":"Axle","saved":"A","revs":[{"id":"A","status":"Released"},{"id":"B","status":null}]}],
          "rules":[{"key":"LW","name":"Latest Working","desc":"..."}]}
   revs are ordered oldest -> newest; status null = working (no status).
   Modes: "Show me" (pick a rule, answers highlighted) and "Quiz me" (predict, then Check). */
(function () {
  function pick(key, c) {
    var r = c.revs, rel = r.filter(function (x) { return x.status === 'Released'; });
    if (key === 'LW') return r[r.length - 1].id;
    if (key === 'LR') return rel.length ? rel[rel.length - 1].id : null;
    if (key === 'RW') return rel.length ? rel[rel.length - 1].id : r[r.length - 1].id;
    if (key === 'PR') return c.saved;
    return null;
  }
  if (typeof module !== 'undefined') module.exports = { pick: pick };
  if (typeof document === 'undefined') return;

  var root = document.getElementById('rr');
  var cfg = JSON.parse(document.getElementById('rr-data').textContent);
  var mode = 'show', ruleIdx = 0, checked = false, firstTry = 0, rounds = 0, guesses = {};
  var order = cfg.rules.map(function (_, k) { return k; });

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt) e.textContent = txt; return e; }

  function render() {
    root.innerHTML = '';
    var rule = cfg.rules[order[ruleIdx]];
    var bar = el('div', 'rr-bar');
    var mShow = el('button', mode === 'show' ? 'on' : '', 'Show me'); mShow.type = 'button';
    var mQuiz = el('button', mode === 'quiz' ? 'on' : '', 'Quiz me'); mQuiz.type = 'button';
    mShow.onclick = function () { mode = 'show'; checked = false; guesses = {}; render(); };
    mQuiz.onclick = function () { mode = 'quiz'; checked = false; guesses = {}; render(); };
    bar.appendChild(mShow); bar.appendChild(mQuiz); root.appendChild(bar);

    var rules = el('div', 'rr-rules');
    cfg.rules.forEach(function (r, k) {
      var b = el('button', order[ruleIdx] === k ? 'on' : '', r.name); b.type = 'button';
      b.onclick = function () { ruleIdx = order.indexOf(k); checked = false; guesses = {}; render(); };
      rules.appendChild(b);
    });
    root.appendChild(rules);
    var d = el('p', 'rr-desc'); d.innerHTML = '<b>' + rule.name + ':</b> ' + rule.desc; root.appendChild(d);

    var grid = el('div', 'rr-grid');
    cfg.components.forEach(function (c) {
      var ans = pick(rule.key, c);
      var row = el('div', 'rr-row'); row.appendChild(el('div', 'rr-name', c.name));
      var chips = el('div', 'rr-chips');
      c.revs.concat([{ id: null, status: 'none' }]).forEach(function (rv) {
        var label = rv.id === null ? 'not shown' : 'Rev ' + rv.id + (rv.status === 'Released' ? ' · Released' : ' · working');
        var b = el('button', 'chip ' + (rv.id === null ? 'none' : (rv.status === 'Released' ? 'rel' : 'wrk')), label); b.type = 'button';
        var isAns = rv.id === ans;
        if (mode === 'show' && isAns) b.classList.add('pick');
        if (mode === 'quiz') {
          if (guesses[c.name] === rv.id && guesses[c.name] !== undefined) b.classList.add('sel');
          if (checked) { b.disabled = true; if (isAns) b.classList.add('right'); else if (guesses[c.name] === rv.id) b.classList.add('wrong'); }
          b.onclick = function () { if (checked) return; guesses[c.name] = rv.id; render(); };
        } else { b.disabled = true; }
        chips.appendChild(b);
      });
      row.appendChild(chips); grid.appendChild(row);
    });
    root.appendChild(grid);

    var foot = el('div', 'rr-foot');
    if (mode === 'quiz') {
      var fb = el('p', 'rr-fb');
      if (!checked) {
        var go = el('button', 'go', 'Check my answer'); go.type = 'button';
        go.disabled = Object.keys(guesses).length < cfg.components.length;
        go.onclick = function () {
          var all = cfg.components.every(function (c) { return guesses[c.name] === pick(rule.key, c); });
          checked = true; rounds++; if (all) firstTry++;
          render();
        };
        foot.appendChild(go); fb.textContent = 'Pick one chip per component (or "not shown"), then check.';
      } else {
        var all = cfg.components.every(function (c) { return guesses[c.name] === pick(rule.key, c); });
        fb.textContent = (all ? 'All correct. ' : 'Some differ; green is the right answer. ') + rule.why;
        var nx = el('button', 'go', 'Next rule →'); nx.type = 'button';
        nx.onclick = function () { ruleIdx = (ruleIdx + 1) % order.length; checked = false; guesses = {}; render(); };
        foot.appendChild(nx);
      }
      foot.appendChild(fb);
      foot.appendChild(el('p', 'rr-score', 'Rules fully correct: ' + firstTry + ' / ' + rounds + ' attempted'));
    } else {
      foot.appendChild(el('p', 'rr-fb', rule.why));
    }
    root.appendChild(foot);
  }
  render();
})();
