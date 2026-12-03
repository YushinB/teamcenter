/* Three assemblies use parts; pick a mechanism and see where B is accepted for A.
   HTML: <div id="ps"></div>. Teaching model only. */
(function () {
  var root = document.getElementById('ps'); root.className = 'ps';
  var asms = [['Cart', 'A'], ['Trolley', 'A'], ['Rack', 'B']];
  var modes = [
    ['No change', 'Each line shows its own part. Nothing is interchangeable.'],
    ['B = global alternate of A', 'The structures still show their own parts, but wherever A is used, B is accepted. One-way: the Rack line (B) does NOT accept A.'],
    ['B = substitute on Cart line', 'Only this one line in Cart accepts B. Trolley is unaffected, although it uses the same part A.'],
    ['Replace A with B in Cart', 'The structure itself changes: the Cart line is now B. A is no longer on that line. Trolley still has A.']
  ];
  var bar = document.createElement('div'); bar.className = 'modes';
  var grid = document.createElement('div'); grid.className = 'asm';
  var say = document.createElement('p'); say.className = 'say'; say.setAttribute('aria-live', 'polite');
  function render(m) {
    grid.innerHTML = asms.map(function (a, i) {
      var part = a[1], note = 'accepts only ' + part, hit = false;
      if (m === 1 && part === 'A') { note = 'accepts A or B (global)'; hit = true; }
      if (m === 2 && i === 0) { note = 'accepts A or B (this line)'; hit = true; }
      if (m === 3 && i === 0) { part = 'B'; note = 'accepts only B'; hit = true; }
      return '<div class="box"><b>' + a[0] + '</b><div class="line' + (hit ? ' hit' : '') + '">line: Part ' + part + '</div><div class="alt">' + note + '</div></div>';
    }).join('');
    say.textContent = modes[m][1];
    Array.prototype.forEach.call(bar.children, function (b, i) { b.setAttribute('aria-pressed', i === m); });
  }
  modes.forEach(function (mode, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = mode[0];
    b.onclick = function () { render(i); }; bar.appendChild(b);
  });
  root.appendChild(bar); root.appendChild(grid); root.appendChild(say); render(0);
})();
