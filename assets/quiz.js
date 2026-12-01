/* Reusable quiz widget. Put questions in <script type="application/json" id="quiz-data">
   [{"q":"...","options":["a","b","c","d"],"answer":0,"why":"explanation"}]
   and an empty <div id="quiz"></div>. Immediate feedback; wrong picks stay marked so the
   learner must retry (retrieval practice). */
(function () {
  var data = JSON.parse(document.getElementById('quiz-data').textContent);
  var root = document.getElementById('quiz');
  var correctFirstTry = 0, answered = 0;
  var score = document.createElement('p');
  score.className = 'score';
  function updateScore() { score.textContent = 'First-try correct: ' + correctFirstTry + ' / ' + data.length; }
  data.forEach(function (item, qi) {
    var box = document.createElement('div'); box.className = 'q';
    var p = document.createElement('p'); p.textContent = (qi + 1) + '. ' + item.q; box.appendChild(p);
    var fb = document.createElement('div'); fb.className = 'fb';
    var missed = false, done = false;
    item.options.forEach(function (text, oi) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.onclick = function () {
        if (done) return;
        if (oi === item.answer) {
          b.className = 'right'; done = true; answered++;
          if (!missed) correctFirstTry++;
          fb.textContent = 'Correct. ' + item.why;
          Array.prototype.forEach.call(box.querySelectorAll('button'), function (x) { x.disabled = true; });
          updateScore();
        } else {
          b.className = 'wrong'; b.disabled = true; missed = true;
          fb.textContent = 'Not quite. Try again.';
        }
      };
      box.appendChild(b);
    });
    box.appendChild(fb); root.appendChild(box);
  });
  updateScore(); root.appendChild(score);
})();
