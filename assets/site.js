(function () {
  var root = document.documentElement;

  // Dark and light mode. The choice is remembered on this device.
  var themeButton = document.querySelector('.theme-button');
  function labelTheme() {
    themeButton.setAttribute('aria-label', root.dataset.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  themeButton.addEventListener('click', function () {
    root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('theme', root.dataset.theme); } catch (e) {}
    labelTheme();
  });
  labelTheme();

  // Visitor counter: each browser is counted once, then the number refreshes every minute
  var counter = document.querySelector('[data-counter]');
  if (counter && window.fetch && !navigator.globalPrivacyControl) {
    var showCount = function (value) {
      var text = Number(value).toLocaleString('en-IN');
      var digits = counter.querySelector('.visitors-digits');
      digits.replaceChildren();
      text.split('').forEach(function (ch) {
        var tile = document.createElement('span');
        tile.className = /\d/.test(ch) ? 'digit' : 'comma';
        tile.textContent = ch;
        digits.append(tile);
      });
      counter.querySelector('[data-counter-text]').textContent = text + ' ';
      counter.querySelector('[data-counter-label]').textContent = Number(value) === 1 ? 'visitor so far' : 'visitors so far';
      counter.hidden = false;
    };
    var loadCount = function () {
      var counted = true;
      // If the browser cannot remember the visit, only read the number
      try { counted = location.protocol !== 'https:' || localStorage.getItem('counted') === 'yes'; } catch (e) {}
      return fetch('https://abacus.jasoncameron.dev/' + (counted ? 'get' : 'hit') + '/' + counter.dataset.counter + '/visitors', {
        credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store'
      }).then(function (r) {
        if (!r.ok) throw new Error('counter unavailable');
        return r.json();
      }).then(function (data) {
        if (!counted) { try { localStorage.setItem('counted', 'yes'); } catch (e) {} }
        showCount(data.value);
      }).catch(function () { /* the counter stays hidden or keeps its last number */ });
    };
    loadCount();
    setInterval(function () { if (!document.hidden) loadCount(); }, 60000);
  }

  // Phone menu
  var menuButton = document.querySelector('.menu-button');
  var menu = document.getElementById('site-menu');
  function setMenu(open) {
    menuButton.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('open', open);
  }
  menuButton.addEventListener('click', function () {
    setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuButton.focus(); }
  });

  // Reading progress
  var fill = document.getElementById('progress-fill');
  if (fill) {
    var update = function () {
      var max = root.scrollHeight - window.innerHeight;
      fill.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 1) + ')';
    };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  // Practice questions: turns a markdown checklist into clickable answers
  var answered = 0, correct = 0, resets = [];
  var questions = document.querySelectorAll('.question');
  var score = document.querySelector('[data-score]');

  questions.forEach(function (question) {
    var box = question.querySelector('li input[type="checkbox"]');
    if (!box) return;
    var list = box.closest('ul');
    var why = question.querySelector('blockquote');
    var options = [];
    var done = false;

    var feedback = document.createElement('div');
    feedback.className = 'feedback';
    feedback.setAttribute('role', 'status');
    list.after(feedback);
    if (why) why.remove();

    Array.from(list.children).forEach(function (item, i) {
      var isCorrect = item.querySelector('input').hasAttribute('checked');
      var letter = String.fromCharCode(65 + i);
      var option = document.createElement('button');
      option.type = 'button';
      option.className = 'option';
      var mark = document.createElement('span');
      mark.className = 'option-letter';
      mark.textContent = letter;
      var text = document.createElement('span');
      text.textContent = item.textContent.trim();
      var note = document.createElement('span');
      note.className = 'option-note';
      option.append(mark, ' ', text, ' ', note);
      item.replaceChildren(option);
      options.push({ el: option, note: note, isCorrect: isCorrect, letter: letter });

      option.addEventListener('click', function () {
        if (done) return;
        done = true;
        answered++;
        if (isCorrect) correct++;
        options.forEach(function (o) {
          o.el.setAttribute('aria-disabled', 'true');
          if (o.isCorrect) { o.el.classList.add('is-correct'); o.note.textContent = 'Correct answer'; }
        });
        if (!isCorrect) { option.classList.add('is-wrong'); note.textContent = 'Your answer'; }

        var right = options.find(function (o) { return o.isCorrect; });
        var result = document.createElement('p');
        result.className = 'result';
        result.textContent = isCorrect ? 'Correct.' : 'Not quite. The answer is ' + right.letter + '.';
        feedback.append(result);
        if (why) Array.from(why.children).forEach(function (p) { feedback.append(p.cloneNode(true)); });

        if (score && answered === questions.length) {
          score.querySelector('[data-score-text]').textContent = 'You got ' + correct + ' out of ' + questions.length + ' right.';
          score.querySelector('[data-score-note]').textContent = correct === questions.length
            ? 'You know this topic well.'
            : 'Read the explanations for the ones you missed, then try again.';
          score.hidden = false;
        }
      });
    });

    list.classList.add('options');
    resets.push(function () {
      done = false;
      feedback.replaceChildren();
      options.forEach(function (o) {
        o.el.removeAttribute('aria-disabled');
        o.el.classList.remove('is-correct', 'is-wrong');
        o.note.textContent = '';
      });
    });
  });

  if (score) {
    score.querySelector('[data-retry]').addEventListener('click', function () {
      answered = correct = 0;
      resets.forEach(function (reset) { reset(); });
      score.hidden = true;
      document.querySelector('.option').focus({ preventScroll: true });
      questions[0].scrollIntoView();
    });
  }
})();
