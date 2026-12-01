/* Animated request-flow widget.
   HTML: <div class="flow" id="flow"><svg viewBox="...">... <g class="node" data-node="id"> ...</g></svg></div>
         <script type="application/json" id="flow-data">{"nodes":{"id":[x,y]},"steps":[...]}</script>
   Step: {"label":"short","title":"...","cap":"html","hl":["id"],"bad":["id"],"path":["id","id"],
          "t":{"net":20,"proc":null,"db":null,"file":null},"slow":["proc"]}
   t values are illustrative milliseconds. null = not reached yet. slow = cells shown red.
   Packet moves along path; Play auto-advances; honours prefers-reduced-motion. */
(function () {
  var root = document.getElementById('flow');
  var cfg = JSON.parse(document.getElementById('flow-data').textContent);
  var svg = root.querySelector('svg'), NS = 'http://www.w3.org/2000/svg';
  var steps = cfg.steps, nodes = cfg.nodes, i = 0, playing = false, raf = 0, timer = 0;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var pkt = document.createElementNS(NS, 'circle');
  pkt.setAttribute('r', 8); pkt.setAttribute('class', 'pkt'); svg.appendChild(pkt);
  function put(id) { pkt.setAttribute('cx', nodes[id][0]); pkt.setAttribute('cy', nodes[id][1]); }

  var cells = {};
  var times = document.createElement('div'); times.className = 'times';
  [['net', 'Network'], ['proc', 'Server process'], ['db', 'Database'], ['file', 'File fetch'], ['tot', 'Total']].forEach(function (c) {
    var d = document.createElement('div'); d.className = 'tm' + (c[0] === 'tot' ? ' tot' : '');
    d.innerHTML = '<b>' + c[1] + '</b><span>—</span>'; times.appendChild(d); cells[c[0]] = d;
  });
  root.insertBefore(times, svg);

  var narr = document.createElement('div'); narr.className = 'narr'; narr.setAttribute('aria-live', 'polite');
  var ctl = document.createElement('div'); ctl.className = 'ctl';
  function btn(t, cls) { var b = document.createElement('button'); b.type = 'button'; b.textContent = t; if (cls) b.className = cls; ctl.appendChild(b); return b; }
  var bPlay = btn('Play', 'primary'), bBack = btn('← Back'), bNext = btn('Next →'), bReplay = btn('Replay');
  var pos = document.createElement('span'); pos.className = 'pos'; ctl.appendChild(pos);
  var dots = document.createElement('div'); dots.className = 'dots';
  steps.forEach(function (s, k) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = (k + 1) + ' ' + s.label;
    b.onclick = function () { stop(); show(k, true); }; dots.appendChild(b);
  });
  root.appendChild(narr); root.appendChild(ctl); root.appendChild(dots);

  function stop() { playing = false; cancelAnimationFrame(raf); clearTimeout(timer); bPlay.textContent = 'Play'; }

  function fmt(v) { return v === null || v === undefined ? '—' : v + ' ms'; }
  function show(n, animate) {
    cancelAnimationFrame(raf); clearTimeout(timer);
    i = n; var s = steps[n], t = s.t || {}, sum = 0, any = false;
    ['net', 'proc', 'db', 'file'].forEach(function (k) {
      var v = t[k]; cells[k].querySelector('span').textContent = fmt(v);
      cells[k].classList.toggle('bad', (s.slow || []).indexOf(k) >= 0);
      if (typeof v === 'number') { sum += v; any = true; }
    });
    cells.tot.querySelector('span').textContent = any ? sum + ' ms' : '—';
    cells.tot.classList.toggle('bad', (s.slow || []).length > 0);
    Array.prototype.forEach.call(svg.querySelectorAll('.node'), function (g) {
      var id = g.getAttribute('data-node');
      g.classList.toggle('hl', (s.hl || []).indexOf(id) >= 0 && (s.bad || []).indexOf(id) < 0);
      g.classList.toggle('bad', (s.bad || []).indexOf(id) >= 0);
    });
    pkt.setAttribute('class', 'pkt' + ((s.slow || []).length ? ' bad' : ''));
    narr.innerHTML = '<h3><span class="tag' + ((s.slow || []).length ? ' bad' : '') + '">Step ' + (n + 1) + '</span>' + s.title + '</h3>' + s.cap;
    pos.textContent = 'Step ' + (n + 1) + ' of ' + steps.length;
    bBack.disabled = n === 0; bNext.disabled = n === steps.length - 1;
    Array.prototype.forEach.call(dots.children, function (b, k) { b.className = k === n ? 'cur' : (k < n ? 'done' : ''); });
    var p = s.path && s.path.length ? s.path : null;
    if (!p) return finish();
    put(p[0]);
    if (reduce || !animate || p.length < 2) { put(p[p.length - 1]); return finish(); }
    var seg = 0, from = nodes[p[0]], to = nodes[p[1]], t0 = null;
    function tick(ts) {
      if (t0 === null) t0 = ts;
      var d = Math.hypot(to[0] - from[0], to[1] - from[1]), dur = Math.max(250, d / 0.45);
      var f = Math.min(1, (ts - t0) / dur);
      pkt.setAttribute('cx', from[0] + (to[0] - from[0]) * f); pkt.setAttribute('cy', from[1] + (to[1] - from[1]) * f);
      if (f < 1) { raf = requestAnimationFrame(tick); return; }
      seg++; if (seg >= p.length - 1) return finish();
      from = nodes[p[seg]]; to = nodes[p[seg + 1]]; t0 = null; raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
  }
  function finish() {
    if (!playing) return;
    if (i >= steps.length - 1) { stop(); return; }
    timer = setTimeout(function () { show(i + 1, true); }, 1800);
  }
  bPlay.onclick = function () {
    if (playing) { stop(); return; }
    playing = true; bPlay.textContent = 'Pause';
    if (i >= steps.length - 1) i = 0;
    show(i, true);
  };
  bNext.onclick = function () { stop(); show(i + 1, true); };
  bBack.onclick = function () { stop(); show(i - 1, true); };
  bReplay.onclick = function () { stop(); playing = true; bPlay.textContent = 'Pause'; show(0, true); };
  show(0, false);
})();
