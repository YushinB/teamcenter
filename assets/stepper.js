/* Reusable step-through diagram.
   HTML: <div class="stepper" id="stepper"><svg>...elements with class="st" data-step="N"...</svg></div>
         <script type="application/json" id="stepper-data">[{"cap":"caption for step 1"}, ...]</script>
   Elements with data-step <= current are shown (dim); data-step == current are highlighted. */
(function () {
  var root = document.getElementById('stepper');
  var steps = JSON.parse(document.getElementById('stepper-data').textContent);
  var i = 0;
  var cap = document.createElement('div'); cap.className = 'cap'; cap.setAttribute('aria-live', 'polite');
  var ctl = document.createElement('div'); ctl.className = 'ctl';
  var prev = document.createElement('button'); prev.type = 'button'; prev.textContent = '← Back';
  var next = document.createElement('button'); next.type = 'button'; next.textContent = 'Next →';
  var pos = document.createElement('span'); pos.className = 'pos';
  ctl.appendChild(prev); ctl.appendChild(next); ctl.appendChild(pos);
  root.appendChild(cap); root.appendChild(ctl);
  function render() {
    var n = i + 1;
    Array.prototype.forEach.call(root.querySelectorAll('.st'), function (el) {
      var s = +el.getAttribute('data-step');
      el.classList.toggle('on', s <= n);
      el.classList.toggle('cur', s === n);
    });
    cap.innerHTML = steps[i].cap;
    pos.textContent = 'Step ' + n + ' of ' + steps.length;
    prev.disabled = i === 0; next.disabled = i === steps.length - 1;
  }
  prev.onclick = function () { if (i > 0) { i--; render(); } };
  next.onclick = function () { if (i < steps.length - 1) { i++; render(); } };
  render();
})();
