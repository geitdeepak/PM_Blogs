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

  // Visitor counter: each browser is counted once, then the number refreshes every minute.
  // The service is sometimes slow or down, so the last number is kept and it tries again.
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
    var retries = [5000, 15000], haveCount = false;
    var showSaved = function () {
      var saved = null;
      try { saved = localStorage.getItem('visitors'); } catch (e) {}
      if (/^\d+$/.test(saved || '')) { haveCount = true; showCount(saved); }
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
        try { localStorage.setItem('visitors', data.value); } catch (e) {}
        haveCount = true;
        showCount(data.value);
      }).catch(function () {
        if (!haveCount) {
          counter.querySelector('.visitors-digits').textContent = 'Updating\u2026';
          counter.querySelector('[data-counter-text]').textContent = 'Updating';
          counter.hidden = false;
        }
        if (retries.length) setTimeout(loadCount, retries.shift());
      });
    };
    showSaved();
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

  // Learning progress: kept only in this browser, shown on the home page board
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem('progress')) || {}; } catch (e) {}
  function saveProgress(key, state, score, total) {
    var was = saved[key] || {};
    var next = { state: was.state === 'done' ? 'done' : state };
    if (total) { next.score = Math.max(score, was.score || 0); next.total = total; }
    else if (was.total) { next.score = was.score; next.total = was.total; }
    saved[key] = next;
    try { localStorage.setItem('progress', JSON.stringify(saved)); } catch (e) {}
  }

  var lesson = document.body.dataset.lesson;
  if (lesson) {
    saveProgress(lesson, 'doing');
    // Reaching the end of the article text counts as reading it
    var finish = function () {
      if (document.querySelector('article').getBoundingClientRect().bottom > window.innerHeight * 1.3) return;
      saveProgress(lesson, 'done');
      window.removeEventListener('scroll', finish);
    };
    window.addEventListener('scroll', finish, { passive: true });
  }

  var board = document.querySelector('[data-board]');
  if (board) {
    var notes = Array.from(board.querySelectorAll('.note'));
    var clear = board.querySelector('[data-board-clear]');
    var go = document.querySelector('[data-continue]');
    var newest = document.querySelector('[data-latest]');
    var start = { href: go.href, text: go.textContent };
    var drawBoard = function () {
      var used = false;
      notes.forEach(function (note) {
        var p = saved[note.dataset.key] || {};
        var state = p.state === 'done' || p.state === 'doing' ? p.state : 'todo';
        if (state !== 'todo') used = true;
        board.querySelector('[data-column="' + state + '"] ul').append(note);
        var score = note.querySelector('.note-score');
        score.hidden = !p.total;
        score.textContent = p.total ? p.score + ' out of ' + p.total : '';
      });
      board.querySelectorAll('.column').forEach(function (column) {
        var count = column.querySelectorAll('.note').length;
        var more = column.querySelector('.column-more');
        column.querySelector('.column-empty').hidden = count > 0;
        more.hidden = count <= 3; // the stylesheet shows three notes in a column
        more.textContent = 'and ' + (count - 3) + ' more';
      });
      clear.hidden = !used;
      var done = board.querySelectorAll('[data-column="done"] .note').length;
      document.querySelector('[data-done]').textContent = done;
      document.querySelector('[data-total]').textContent = notes.length;
      document.querySelector('[data-done-bar]').style.width = 100 * done / notes.length + '%';
      document.querySelectorAll('[data-floor]').forEach(function (floor) {
        var state = (saved[floor.dataset.floor] || {}).state;
        floor.classList.toggle('is-doing', state === 'doing');
        floor.classList.toggle('is-done', state === 'done');
        floor.querySelector('[data-floor-state]').textContent = state === 'done' ? ', read' : state === 'doing' ? ', started' : '';
      });
      var next = board.querySelector('[data-column="doing"] .note a') || board.querySelector('[data-column="todo"] .note a');
      go.href = used && next ? next.href : start.href;
      go.textContent = used && next ? 'Continue with ' + next.querySelector('.note-kind').textContent : start.text;
      if (newest) newest.hidden = newest.href === go.href;
    };
    clear.addEventListener('click', function () {
      saved = {};
      try { localStorage.removeItem('progress'); } catch (e) {}
      var order = board.querySelector('[data-column="todo"] ul');
      notes.forEach(function (note) { order.append(note); });
      drawBoard();
      board.querySelector('.note a').focus({ preventScroll: true });
    });
    drawBoard();
    // Coming back with the browser's Back button can show a stored copy of this page
    window.addEventListener('pageshow', function (e) {
      if (!e.persisted) return;
      try { saved = JSON.parse(localStorage.getItem('progress')) || {}; } catch (err) {}
      drawBoard();
    });
  }

  // Home page questions: a different one each day, and a button for the next
  var deck = document.querySelector('[data-deck]');
  if (deck) {
    var cards = Array.from(deck.querySelectorAll('.question'));
    var now = new Date();
    var shown = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5) % cards.length;
    var showCard = function () { cards.forEach(function (c, i) { c.hidden = i !== shown; }); };
    var another = deck.querySelector('[data-next-question]');
    showCard();
    another.hidden = cards.length < 2;
    another.addEventListener('click', function () {
      shown = (shown + 1) % cards.length;
      showCard();
      cards[shown].querySelector('h3').focus({ preventScroll: true });
      if (deck.getBoundingClientRect().top < 0) deck.scrollIntoView();
    });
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
        if (document.body.dataset.quiz) {
          if (answered === questions.length) saveProgress(document.body.dataset.quiz, 'done', correct, questions.length);
          else saveProgress(document.body.dataset.quiz, 'doing');
        }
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
