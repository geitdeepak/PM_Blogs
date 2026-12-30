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

  // PM Toolkit: sort the inbox. Without JavaScript the messages and answers show as a list.
  var inbox = document.querySelector('[data-inbox]');
  if (inbox) {
    var TYPES = [
      ['R', 'Risk', 'It might happen', 2, 'Ask: is it certain, or only possible?'],
      ['A', 'Assumption', 'We believe it', 4, 'Ask: has anybody checked this?'],
      ['I', 'Issue', 'It has happened', 5, 'Ask: has this already happened?'],
      ['D', 'Dependency', 'We are waiting', 1, 'Ask: who are we waiting for?']
    ];
    var mailList = inbox.querySelector('.inbox-list');
    var mails = Array.from(mailList.children);
    var make = function (tag, className, text) {
      var el = document.createElement(tag);
      if (className) el.className = className;
      if (text) el.textContent = text;
      return el;
    };
    var mail = make('div', 'mail'), mailCount = make('p', 'mail-count'), from = make('b', 'mail-from');
    var said = make('q'), sorts = make('div', 'sort-buttons'), reply = make('p', 'mail-reply'), next = make('button', 'button');
    var trays = make('div', 'trays'), trayOf = {}, at = 0, firstTry = 0, missed = false;
    said.tabIndex = -1;
    next.type = 'button';
    reply.setAttribute('role', 'status');
    TYPES.forEach(function (t) {
      var b = make('button', 'sort tone-' + t[3], t[1]);
      b.type = 'button';
      b.append(make('small', '', t[2]));
      b.addEventListener('click', function () {
        var right = mails[at].dataset.type;
        if (t[0] !== right) {
          missed = true;
          b.disabled = true;
          b.classList.add('is-out');
          reply.textContent = 'Not this one. ' + TYPES.filter(function (x) { return x[0] === right; })[0][4];
          (sorts.querySelector('.sort:not(:disabled)')).focus();
          return;
        }
        if (!missed) firstTry++;
        sorts.querySelectorAll('.sort').forEach(function (x) { x.disabled = true; });
        b.classList.add('is-right');
        reply.replaceChildren.apply(reply, Array.from(mails[at].querySelector('p').cloneNode(true).childNodes));
        trayOf[right].append(make('span', '', mails[at].dataset.short));
        next.textContent = at === mails.length - 1 ? 'See your result' : 'Next message';
        next.hidden = false;
        next.focus({ preventScroll: true });
      });
      sorts.append(b);
      var tray = make('div', 'tray tone-' + t[3]);
      tray.append(make('b', '', t[1]));
      trayOf[t[0]] = tray;
      trays.append(tray);
    });
    var showMail = function (move) {
      var over = at === mails.length;
      missed = false;
      sorts.hidden = over;
      sorts.style.display = over ? 'none' : '';
      sorts.querySelectorAll('.sort').forEach(function (x) { x.disabled = false; x.classList.remove('is-out', 'is-right'); });
      from.hidden = over;
      said.style.quotes = over ? 'none' : '';
      mailCount.textContent = over ? 'Inbox empty' : 'Message ' + (at + 1) + ' of ' + mails.length;
      from.replaceChildren();
      if (!over) from.append(mails[at].querySelector('img').cloneNode(), mails[at].querySelector('b').textContent);
      said.textContent = over ? 'You sorted ' + firstTry + ' of ' + mails.length + ' on the first try.' : mails[at].querySelector('q').textContent;
      reply.textContent = over ? 'Look at the four boxes below. That is a RAID log. You only need to add owners and dates.' : 'Choose a letter.';
      next.textContent = 'Sort them again';
      next.hidden = !over;
      if (move) said.focus({ preventScroll: true });
    };
    next.addEventListener('click', function () {
      if (at === mails.length) {
        at = firstTry = 0;
        trays.querySelectorAll('span').forEach(function (x) { x.remove(); });
      } else at++;
      showMail(true);
    });
    mail.append(mailCount, from, said, sorts, reply, next);
    mailList.hidden = true;
    inbox.append(mail, trays);
    showMail(false);
  }

  // PM Toolkit: talk to the sponsor. Without JavaScript the questions and best answers show as a list.
  var chat = document.querySelector('[data-chat]');
  if (chat) {
    var chatList = chat.querySelector('.chat-list');
    var turns = Array.from(chatList.children);
    var el = function (tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      return node;
    };
    var talk = el('div', 'talk'), label = el('p', 'answers-label'), answers = el('div', 'answers');
    var report = el('div', 'chat-report'), again = el('button', 'button', 'Talk to the sponsor again');
    var turn = 0, extra = 0;
    talk.setAttribute('role', 'log');
    label.tabIndex = -1;
    again.type = 'button';
    var speak = function (text, className, face) {
      var line = el('div', 'line' + (face === 'you' ? ' line-right' : ''));
      line.append(chat.querySelector('[data-face="' + face + '"]').cloneNode(), el('p', 'say ' + (className || ''), text));
      talk.append(line);
    };
    var ask = function () {
      var t = turns[turn];
      label.textContent = 'Your answer, ' + (turn + 1) + ' of ' + turns.length;
      answers.replaceChildren();
      t.querySelectorAll('ul li').forEach(function (option) {
        var b = el('button', 'answer', option.textContent);
        b.type = 'button';
        b.addEventListener('click', function () {
          var good = option.hasAttribute('data-ok');
          speak(option.textContent, good ? '' : 'say-poor', 'you');
          speak(option.dataset.reply, 'say-them', !good ? 'doubt' : turn === turns.length - 1 ? 'pleased' : 'sponsor');
          if (!good) {
            extra++;
            b.remove();
            label.textContent = 'Try another answer';
          } else {
            var line = el('p', 'tone-' + t.dataset.tone);
            line.append(el('b', '', t.dataset.part), option.textContent);
            report.append(line);
            turn++;
            if (turn < turns.length) ask();
            else {
              answers.replaceChildren();
              label.textContent = (extra ? 'Done. The sponsor had to ask ' + extra + ' extra question' + (extra > 1 ? 's' : '') + '.' : 'Excellent. The sponsor needed no extra questions.') + ' These four lines are your status report:';
              again.hidden = false;
            }
          }
          label.focus({ preventScroll: true });
        });
        answers.append(b);
      });
    };
    var begin = function () {
      turn = extra = 0;
      talk.replaceChildren();
      report.replaceChildren();
      again.hidden = true;
      speak(turns[0].querySelector('.say').textContent, 'say-them', 'sponsor');
      ask();
    };
    again.addEventListener('click', function () { begin(); label.focus({ preventScroll: true }); });
    chatList.hidden = true;
    chat.append(talk, label, answers, report, again);
    begin();
  }

  // PM Toolkit: guess which green report is honest, then cut the fruit open
  var fruits = document.querySelector('[data-fruits]');
  if (fruits) {
    var opened = 0, guessed = 0;
    var total = document.createElement('p');
    total.className = 'fruits-score';
    total.setAttribute('role', 'status');
    fruits.classList.add('is-ready');
    var cards = fruits.querySelectorAll('.fruit');
    cards.forEach(function (card) {
      var box = document.createElement('div'), answer = card.querySelector('.fruit-answer');
      box.className = 'fruit-buttons';
      answer.tabIndex = -1;
      [['lime', 'Lime'], ['melon', 'Watermelon']].forEach(function (f) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'guess';
        b.textContent = f[1];
        b.addEventListener('click', function () {
          var right = f[0] === card.dataset.fruit;
          opened++;
          if (right) guessed++;
          card.classList.add('is-open');
          answer.prepend(right ? 'You are right. ' : 'Look inside. ');
          box.remove();
          answer.focus({ preventScroll: true });
          total.textContent = opened < cards.length ? '' : 'You guessed ' + guessed + ' of ' + cards.length + '. ' + (guessed === cards.length ? 'Nobody can sell you a watermelon.' : 'Now you know what to look for.');
        });
        box.append(b);
      });
      card.querySelector('.fruit-text').append(box);
    });
    fruits.append(total);
  }

  // PM Toolkit: add wedding guests with a slider. Without JavaScript the key numbers show as a list.
  (function () {
    var party = document.querySelector('[data-party]');
    if (!party) return;
    var add = function (parent, tag, className, text) {
      var node = document.createElement(tag);
      if (className) node.className = className;
      if (text) node.textContent = text;
      parent.append(node);
      return node;
    };
    party.querySelector('.party-list').hidden = true;
    var label = add(party, 'label', 'party-slider'), words = add(label, 'span', '', ''), range = add(label, 'input');
    range.type = 'range';
    range.min = 0;
    range.max = 100;
    range.step = 5;
    range.value = 0;
    var seats = add(party, 'div', 'seats');
    seats.setAttribute('aria-hidden', 'true');
    for (var i = 0; i < 60; i++) add(seats, 'i');
    var key = add(party, 'p', 'seats-key'), effects = add(party, 'div', 'party-effects');
    var boxes = ['Food', 'Chairs', 'Kitchen', 'Parking'].map(function (name) {
      var box = add(effects, 'div');
      add(box, 'b', '', name);
      return { box: box, text: add(box, 'span') };
    });
    var bill = add(party, 'p', 'party-bill'), says = add(party, 'p', 'party-says');
    says.setAttribute('role', 'status');
    var money = function (n) { return '\u20b9' + n.toLocaleString('en-IN'); };
    var show = function () {
      var n = Number(range.value), guests = 200 + n, full = n > 40, late = n > 70, cars = Math.ceil(guests / 4);
      words.textContent = 'Extra guests: ' + n;
      range.setAttribute('aria-valuetext', n + ' extra guests');
      Array.from(seats.children).forEach(function (seat, k) {
        // One dot is five people. The last twelve dots are the extra guests who have no chair.
        var taken = k < guests / 5;
        seat.className = k >= 48 ? (taken ? 'seat-none tone-2' : '') : taken ? (k < 40 ? 'tone-1' : 'tone-3') : 'seat-free';
        seat.style.visibility = k >= 48 && !taken ? 'hidden' : '';
      });
      key.textContent = 'Each shape is five people. ' + (full ? 'The red squares have no chair: ' + (guests - 240) + ' people.' : 'Free chairs: ' + (240 - guests) + '.');
      var state = [
        [n ? 5 : 3, n ? money(n * 800) + ' more' : 'Already ordered'],
        [full ? 2 : 3, full ? 'Second hall: ' + money(50000) : guests + ' of 240 taken'],
        [late ? 2 : full ? 5 : 3, late ? 'The caterer says no' : full ? 'Two more cooks: ' + money(12000) : 'The same cooks can manage'],
        [cars > 65 ? 2 : 3, cars + ' cars, 65 spaces']
      ];
      state.forEach(function (s, k) {
        boxes[k].box.className = 'tone-' + s[0];
        boxes[k].text.textContent = s[1];
      });
      bill.replaceChildren();
      add(bill, 'span', '', 'Extra bill');
      add(bill, 'span', '', late ? 'Not possible' : money(n * 800 + (full ? 62000 : 0)));
      says.textContent = !n ? 'Move the slider slowly to 40. Then go one step further.'
        : n < 40 ? 'Easy. You pay for the food, and everyone has a chair.'
        : n === 40 ? 'The last free chair is taken, and the bill is still small. Now take one more step.'
        : n === 45 ? 'Only five more guests, but the bill is three times higher. You have hit a limit.'
        : n < 60 ? 'After the limit, each guest costs little again. The big jump came at 45.'
        : n === 60 ? 'This is what your uncle asked for. The food is less than half of the price.'
        : n <= 70 ? 'Now the car park is full too. One change has hit a third limit.'
        : 'More money does not help now. The caterer cannot cook for so many people in five days.';
    };
    range.addEventListener('input', show);
    show();
  })();

  // PM Toolkit: guess the price of a small change, then print the receipt
  (function () {
    var shop = document.querySelector('[data-receipt]');
    if (!shop) return;
    var receipt = shop.querySelector('.receipt'), box = document.createElement('div'), says = document.createElement('p');
    box.className = 'fruit-buttons';
    says.className = 'guess-says';
    says.textContent = 'How many days of work is it?';
    receipt.hidden = true;
    receipt.tabIndex = -1;
    [['1 day', 'Many people say one day. That pays only for the button itself.'], ['5 days', 'Closer. You saw some of the hidden work, but not all of it.'], ['11 days', 'Exactly right. You looked behind the button.']].forEach(function (g) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'guess';
      b.textContent = g[0];
      b.addEventListener('click', function () {
        box.remove();
        says.textContent = g[1];
        receipt.hidden = false;
        receipt.classList.add('is-printing');
        receipt.focus({ preventScroll: true });
      });
      box.append(b);
    });
    receipt.before(says, box);
  })();

  // PM Toolkit: choose the right letter or medicine for each card. Without JavaScript the answers show.
  document.querySelectorAll('[data-picks]').forEach(function (game) {
    var rows = Array.from(game.querySelectorAll('.pick-list > li')), done = 0, first = 0;
    var score = document.createElement('p');
    score.className = 'picks-score';
    score.setAttribute('role', 'status');
    rows.forEach(function (row) {
      var answer = row.querySelector('.pick-answer'), box = document.createElement('div'), hint = document.createElement('p'), missed = false;
      box.className = 'fruit-buttons';
      hint.className = 'pick-hint';
      hint.setAttribute('role', 'status');
      answer.hidden = true;
      answer.tabIndex = -1;
      row.dataset.options.split('|').forEach(function (name, i) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'guess';
        b.textContent = name;
        b.addEventListener('click', function () {
          if (i !== Number(row.dataset.right)) {
            missed = true;
            b.disabled = true;
            hint.textContent = 'Not this one. Look again.';
            box.querySelector('.guess:not(:disabled)').focus();
            return;
          }
          done++;
          if (!missed) first++;
          box.remove();
          hint.remove();
          answer.hidden = false;
          answer.focus({ preventScroll: true });
          if (done === rows.length) score.textContent = first + ' of ' + rows.length + ' right on the first try. ' + game.dataset.end;
        });
        box.append(b);
      });
      row.append(box, hint);
    });
    game.append(score);
  });

  // PM Toolkit: the train drives to the chosen station, and its tools appear below
  (function () {
    var line = document.querySelector('[data-rail]');
    if (!line) return;
    var links = Array.from(line.querySelectorAll('.station-go')), train = line.querySelector('.train');
    var stages = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
    var calm = window.matchMedia('(prefers-reduced-motion: reduce)'), at = 0, board = document.createElement('p'), timer;
    board.className = 'rail-board';
    board.setAttribute('role', 'status');
    line.querySelector('.stations').before(board);
    var travel = function (n, drive) {
      var from = train.getBoundingClientRect(), back = n < at;
      links[n].querySelector('.track').append(train);
      var to = train.getBoundingClientRect(), flip = back ? ' scaleX(-1)' : '';
      if (drive && n !== at && !calm.matches && train.animate) {
        // Side by side, the train drives along the line. Below each other, it arrives from the edge.
        var same = Math.abs(from.top - to.top) < 4;
        var way = same ? from.left - to.left : (back ? 1 : -1) * links[n].offsetWidth;
        train.animate([{ transform: 'translateX(' + way + 'px)' + flip }, { transform: 'translateX(0)' + flip }], { duration: same ? 700 + 350 * Math.abs(n - at) : 900, easing: 'ease-in-out' });
      }
      at = n;
      links.forEach(function (a, i) {
        if (i === n) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        stages[i].hidden = i !== n;
      });
      var says = document.createElement('span');
      says.textContent = links[n].dataset.says;
      board.replaceChildren('This stop: ' + links[n].querySelector('b').textContent + '. ', says);
    };
    links.forEach(function (a, n) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        travel(n, true);
        history.replaceState(null, '', a.hash);
        clearTimeout(timer);
        timer = setTimeout(function () {
          stages[n].querySelector('h2').focus({ preventScroll: true });
          if (stages[n].getBoundingClientRect().top > window.innerHeight * .7) stages[n].scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
        }, calm.matches ? 0 : 1300);
      });
    });
    // Begin at the station in the address, or at the first one that has a tool
    var first = links.findIndex(function (a) { return a.hash === location.hash; });
    if (first < 0) first = stages.findIndex(function (s) { return s.querySelector('.entry'); });
    travel(Math.max(first, 0), false);
  })();

  // PM Toolkit: fill in the charter ticket. The sponsor reads it only at the end, and questions the vague lines.
  (function () {
    var game = document.querySelector('[data-ticket]');
    if (!game) return;
    var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
    var list = game.querySelector('.ticket-lines'), items = Array.from(list.children);
    var sponsor = game.querySelector('.ticket-sponsor'), says = sponsor.querySelector('.say span'), happy = says.textContent, portrait = sponsor.querySelector('img'), doubt = portrait.getAttribute('src');
    var paper = make('div', 'ticket-paper'), head = make('p', 'ticket-head', 'Project charter'), rows = make('ol', 'ticket-rows');
    var stamp = make('b', 'ticket-stamp', 'APPROVED'), go = make('button', 'button ticket-go'), step = '', queue = [], tries = 0;
    head.append(make('span', '', 'New learning platform'));
    go.type = 'button';
    sponsor.tabIndex = -1;
    paper.append(head, rows, stamp);
    list.before(paper);
    game.append(go);
    items.forEach(function (item, n) {
      var name = item.querySelector('b'), texts = [item.querySelector('.ticket-good'), item.querySelector('.ticket-vague')];
      var row = make('li', item.className), text = make('span');
      row.append(item.querySelector('i').cloneNode(true), text);
      rows.append(row);
      name.tabIndex = -1;
      item.querySelectorAll('p').forEach(function (p) { p.hidden = true; });
      item.row = row;
      item.empty = function () { row.className = item.className + ' is-empty'; text.textContent = name.lastChild.textContent.trim() + ': still open'; };
      (Number(item.dataset.first) ? [1, 0] : [0, 1]).forEach(function (k) {
        var b = make('button', 'onion-choice', texts[k].textContent);
        b.type = 'button';
        b.addEventListener('click', function () {
          item.weak = k === 1;
          row.className = item.className;
          text.textContent = texts[k].textContent;
          item.hidden = true;
          queue.shift();
          next();
        });
        item.append(b);
      });
    });
    var next = function () {
      if (queue.length) {
        items[queue[0]].hidden = false;
        items[queue[0]].querySelector('b').focus({ preventScroll: true });
        return;
      }
      step = 'show';
      go.textContent = 'Show it to the sponsor';
      go.hidden = false;
      go.focus({ preventScroll: true });
    };
    var ask = function (which) {
      queue = which.slice();
      sponsor.hidden = go.hidden = stamp.hidden = true;
      which.forEach(function (n) { items[n].empty(); });
    };
    var all = items.map(function (x, n) { return n; });
    go.addEventListener('click', function () {
      if (step === 'again') { tries = 0; ask(all); next(); return; }
      var weak = all.filter(function (n) { return items[n].weak; });
      if (step === 'fix') { ask(weak); next(); return; }
      tries++;
      weak.forEach(function (n) {
        items[n].row.classList.add('is-weak');
        items[n].row.lastChild.append(make('em', '', 'Sponsor: ' + items[n].querySelector('.ticket-doubt').textContent));
      });
      stamp.hidden = weak.length > 0;
      portrait.src = weak.length ? doubt : doubt.replace('sponsor-doubt', 'sponsor-yes');
      says.textContent = weak.length ? 'I cannot sign this yet. ' + (weak.length === 1 ? 'One line raises a question.' : weak.length + ' lines raise a question.') : happy + (tries === 1 ? ' At the first try!' : '');
      sponsor.hidden = false;
      step = weak.length ? 'fix' : 'again';
      go.textContent = weak.length ? (weak.length === 1 ? 'Write this line again' : 'Write these lines again') : 'Play again';
      sponsor.focus({ preventScroll: true });
      if (paper.getBoundingClientRect().top < 60) paper.scrollIntoView({ block: 'start' });
    });
    items.forEach(function (item) { item.hidden = true; });
    ask(all);
    items[0].hidden = false;
  })();

  // PM Toolkit: peel the onion. An answer about the work takes off a layer, and blame makes it cry.
  (function () {
    var onion = document.querySelector('[data-onion]');
    if (!onion) return;
    var steps = Array.from(onion.querySelectorAll('.onion-steps li')), layers = Array.from(onion.querySelectorAll('.onion-layer'));
    var art = onion.querySelector('.onion-art'), heart = onion.querySelector('.onion-heart');
    var end = document.createElement('p'), again = document.createElement('button'), cried = 0;
    end.className = 'onion-end';
    again.type = 'button';
    again.className = 'button onion-again';
    again.textContent = 'Peel it again';
    heart.tabIndex = -1;
    heart.append(end);
    heart.after(again);
    steps.forEach(function (step, n) {
      var right = step.querySelector('.onion-right'), blame = step.querySelector('.onion-blame'), cry = step.querySelector('.onion-cry');
      step.querySelector('b').tabIndex = -1;
      cry.setAttribute('role', 'status');
      blame.hidden = true;
      var make = function (from) {
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'onion-choice';
        b.textContent = from.textContent;
        return b;
      };
      var good = make(right), bad = make(blame);
      bad.addEventListener('click', function () {
        cried++;
        bad.disabled = true;
        cry.hidden = false;
        art.classList.add('is-crying');
        good.focus({ preventScroll: true });
      });
      good.addEventListener('click', function () {
        art.classList.remove('is-crying');
        layers[n].classList.add('is-off');
        good.hidden = bad.hidden = cry.hidden = true;
        right.hidden = false;
        if (steps[n + 1]) {
          steps[n + 1].hidden = false;
          steps[n + 1].querySelector('b').focus({ preventScroll: true });
          return;
        }
        end.textContent = cried ? 'The onion cried ' + (cried === 1 ? 'once' : cried + ' times') + '. Can you peel it without tears?' : 'Not one tear. People will like your meetings.';
        heart.hidden = again.hidden = false;
        heart.focus({ preventScroll: true });
      });
      step.append.apply(step, Number(step.dataset.first) ? [bad, good, cry] : [good, bad, cry]);
      step.reset = function () {
        good.hidden = bad.hidden = bad.disabled = false;
        right.hidden = cry.hidden = true;
        step.hidden = n > 0;
      };
    });
    var start = function () {
      cried = 0;
      art.classList.remove('is-crying');
      layers.forEach(function (layer) { layer.classList.remove('is-off'); });
      steps.forEach(function (step) { step.reset(); });
      heart.hidden = again.hidden = true;
    };
    again.addEventListener('click', function () { start(); steps[0].querySelector('b').focus({ preventScroll: true }); });
    start();
  })();

  // PM Toolkit: play a comic. The speaker moves, and the browser reads the line aloud.
  document.querySelectorAll('[data-play]').forEach(function (comic) {
    var lines = Array.from(comic.querySelectorAll('.say')), speech = window.speechSynthesis, run = 0, timer;
    var bar = document.createElement('div'), button = document.createElement('button'), label = document.createElement('label'), sound = document.createElement('input');
    bar.className = 'play-bar';
    button.type = 'button';
    button.className = 'button';
    button.textContent = 'Play the comic';
    sound.type = 'checkbox';
    sound.checked = !!speech;
    label.append(sound, 'With voices');
    bar.append(button);
    if (speech) { bar.append(label); speech.getVoices(); }
    comic.querySelector('.comic').before(bar);
    var clear = function () {
      clearTimeout(timer);
      comic.querySelectorAll('.is-live, .is-talking, .is-saying').forEach(function (x) { x.classList.remove('is-live', 'is-talking', 'is-saying'); });
    };
    var stop = function () {
      run++;
      clear();
      if (speech) speech.cancel();
      comic.classList.remove('is-playing');
      button.textContent = 'Play the comic';
    };
    // Prefer a voice stored on the device, with an Indian accent if there is one. Each person keeps their own voice.
    var cast = {};
    var voiceFor = function (kind, who) {
      var names = kind === 'f' ? /female|heera|neerja|zira|hazel|susan|samantha|veena|aria|sonia|libby|jenny|karen|moira|tessa/i : /\bmale|ravi|prabhat|david|mark|george|daniel|rishi|guy|ryan|james/i;
      var rank = function (v) { return (names.test(v.name) ? 8 : 0) + (v.localService ? 4 : 0) + (/en.IN/i.test(v.lang) ? 2 : /en.GB/i.test(v.lang) ? 1 : 0); };
      if (cast[who]) return cast[who];
      var all = speech.getVoices().filter(function (v) { return /^en/i.test(v.lang); }).sort(function (a, b) { return rank(b) - rank(a); });
      var used = Object.keys(cast).map(function (k) { return cast[k]; });
      return (cast[who] = all.filter(function (v) { return names.test(v.name) && used.indexOf(v) < 0; })[0] || all[0]);
    };
    var say = function (i, mine) {
      clear();
      if (i === lines.length) { stop(); return; }
      var line = lines[i], panel = line.closest('li'), text = line.querySelector('span').textContent, part = line.dataset.voice.split(' '), over = false;
      panel.classList.add('is-live');
      line.classList.add('is-saying');
      var who = panel.querySelector('[data-who="' + line.dataset.who + '"].who');
      if (who) who.classList.add('is-talking');
      panel.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      var next = function () {
        if (over || mine !== run) return;
        over = true;
        clearTimeout(timer);
        if (who) who.classList.remove('is-talking');
        timer = setTimeout(function () { if (mine === run) say(i + 1, mine); }, 450);
      };
      var words = text.split(' ').length, quiet = 1100 + words * 330;
      if (!speech || !sound.checked) { timer = setTimeout(next, quiet); return; }
      var u = new SpeechSynthesisUtterance(text), voice = voiceFor(part[0], line.dataset.who);
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : 'en-IN';
      u.pitch = Number(part[1]);
      u.rate = .95;
      u.onend = next;
      u.onerror = function () { if (!over && mine === run) { clearTimeout(timer); timer = setTimeout(next, quiet); } };
      // Some browsers never report the end, so the comic moves on by itself
      timer = setTimeout(next, 5000 + words * 700);
      speech.speak(u);
    };
    button.addEventListener('click', function () {
      if (comic.classList.contains('is-playing')) { stop(); return; }
      document.dispatchEvent(new CustomEvent('comic-play', { detail: comic }));
      if (speech) speech.cancel();
      run++;
      comic.classList.add('is-playing');
      button.textContent = 'Stop';
      say(0, run);
    });
    sound.addEventListener('change', function () { if (comic.classList.contains('is-playing')) stop(); });
    document.addEventListener('comic-play', function (e) { if (e.detail !== comic && comic.classList.contains('is-playing')) stop(); });
    addEventListener('pagehide', stop);
  });

  // PM Toolkit: choose five things for the neighbour, then see what happens on holiday
  (function () {
    var trip = document.querySelector('[data-holiday]');
    if (!trip) return;
    var list = trip.querySelector('.holiday-list'), items = Array.from(list.children), LIMIT = 5;
    var bar = document.createElement('div'), count = document.createElement('p'), go = document.createElement('button');
    var days = document.createElement('ol'), end = document.createElement('p');
    bar.className = 'holiday-go';
    count.className = 'holiday-count';
    count.setAttribute('role', 'status');
    go.type = 'button';
    go.className = 'button';
    days.className = 'holiday-days';
    end.className = 'holiday-end';
    end.tabIndex = -1;
    var choices = items.map(function (item) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'holiday-choice';
      b.textContent = item.querySelector('b').textContent;
      b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); update(); });
      item.querySelectorAll('b, span').forEach(function (x) { x.hidden = true; x.style.display = 'none'; });
      item.append(b);
      return b;
    });
    var chosen = function () { return choices.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; }).length; };
    var update = function () {
      var n = chosen();
      count.textContent = n + ' of ' + LIMIT + ' on the page';
      choices.forEach(function (b) { b.disabled = n === LIMIT && b.getAttribute('aria-pressed') !== 'true'; });
      go.disabled = n !== LIMIT;
    };
    var pack = function () {
      choices.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      list.hidden = false;
      list.style.display = '';
      days.replaceChildren();
      end.textContent = '';
      go.textContent = 'Go on holiday';
      update();
    };
    go.addEventListener('click', function () {
      if (list.hidden) { pack(); choices[0].focus(); return; }
      var calls = 0;
      items.forEach(function (item, i) {
        if (!item.dataset.day) return;
        var ready = choices[i].getAttribute('aria-pressed') === 'true', li = document.createElement('li');
        if (!ready) calls++;
        li.className = ready ? 'tone-3' : 'tone-2';
        li.textContent = item.querySelector(ready ? '.went-well' : '.went-wrong').textContent;
        days.append(li);
      });
      list.hidden = true;
      list.style.display = 'none';
      count.textContent = '';
      go.textContent = 'Write the page again';
      end.textContent = calls ? 'Problems on your holiday: ' + calls + '. The neighbour was willing, but the page was not ready.' : 'Two quiet weeks! Everyone is happy, even the cactus.';
      end.focus({ preventScroll: true });
    });
    bar.append(count, go);
    trip.append(end, days, bar);
    pack();
  })();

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

// Profile page: turn the access card, choose projects, show who is shared
(function () {
  var pass = document.querySelector('[data-pass]');
  if (!pass) return;
  var turn = pass.querySelector('.pass-turn');
  pass.classList.add('can-turn');
  turn.hidden = false;
  turn.addEventListener('click', function () {
    turn.setAttribute('aria-pressed', pass.classList.toggle('is-turned'));
  });

  var wall = document.querySelector('[data-wall]'), buttons = Array.from(wall.querySelectorAll('.wall-filter button'));
  var jobs = Array.from(wall.querySelectorAll('.job')), count = wall.querySelector('[data-wall-count]');
  wall.querySelector('.wall-filter').hidden = false;
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      buttons.forEach(function (o) { o.setAttribute('aria-pressed', o === b); });
      jobs.forEach(function (j) { j.hidden = b.dataset.kind !== '' && j.dataset.kind !== b.dataset.kind; });
      count.textContent = jobs.filter(function (j) { return !j.hidden; }).length + ' projects shown';
    });
  });

  var team = document.querySelector('[data-team]'), who = team.querySelector('.team-button');
  team.classList.add('can-choose');
  who.hidden = false;
  who.addEventListener('click', function () {
    var on = team.classList.toggle('is-on');
    who.setAttribute('aria-pressed', on);
  });
})();

// Profile page: walk through the career. One number (0 to 1000) moves the road, the year and the line on the Gantt chart.
(function () {
  var walk = document.querySelector('[data-walk]');
  if (!walk) return;
  var view = walk.querySelector('.walk-window'), world = walk.querySelector('.walk-world'), hills = walk.querySelector('.walk-hills');
  var walker = walk.querySelector('.walker'), yearBox = walk.querySelector('.walk-year'), text = walk.querySelector('.walk-text');
  var slider = walk.querySelector('input'), play = walk.querySelector('.walk-play'), bag = Array.from(walk.querySelectorAll('.walk-bag li'));
  var gantt = document.querySelector('.gantt'), calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Interesting years get more road than quiet ones
  var years = [2001, 2007, 2008.6, 2012, 2021.9, 2022.85, 2026.1, 2026.95], road = [250, 880, 1030, 1700, 2500, 3420, 4200, 4520];
  var start = 2001, span = 26, at = 0, frame, target, lastStep, rest, shown;

  var rows = Array.from(gantt.querySelectorAll('.gantt-row')).map(function (d) {
    var row = document.createElement('div'), go = document.createElement('button'), line = document.createElement('u');
    row.className = d.className;
    go.className = 'gantt-go';
    go.type = 'button';
    go.append.apply(go, Array.from(d.querySelector('summary').childNodes));
    go.querySelector('.gantt-track').append(line);
    row.append(go);
    d.replaceWith(row);
    var item = { row: row, line: line, from: +d.dataset.from, to: +d.dataset.to, name: go.querySelector('b').textContent, tone: d.className.match(/tone-\d/)[0], text: d.querySelector('.gantt-text') };
    go.addEventListener('click', function () {
      // On small screens the road is above the chart, so bring it back into view
      if (view.getBoundingClientRect().bottom < 260) walk.scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth' });
      stop();
      travel(toValue(Math.min(item.from + Math.min(.4, (item.to - item.from) / 2), item.to)), 1800);
    });
    return item;
  });

  function between(x, a, b) {
    for (var i = 1; i < a.length - 1 && x > a[i]; i++);
    return b[i - 1] + (Math.min(Math.max(x, a[0]), a[a.length - 1]) - a[i - 1]) / (a[i] - a[i - 1]) * (b[i] - b[i - 1]);
  }
  function toValue(year) { return (between(year, years, road) - road[0]) / (road[road.length - 1] - road[0]) * 1000; }

  function draw(value, first) {
    var x = road[0] + value / 1000 * (road[road.length - 1] - road[0]), year = between(x, road, years), back = value < at;
    if (!first && Math.abs(value - at) > .01) {
      walker.classList.toggle('is-back', back);
      walker.classList.add('is-walking');
      clearTimeout(rest);
      rest = setTimeout(function () { walker.classList.remove('is-walking', 'is-back'); }, 180);
    }
    at = value;
    slider.value = value;
    world.style.transform = 'translateX(' + (view.clientWidth * .34 - x - 400) + 'px)';
    hills.style.transform = 'translateX(' + (-x * .22) + 'px)';
    yearBox.textContent = Math.floor(year);
    view.dataset.era = year < 2008 ? 'student' : year < 2021.9 ? 'trainer' : year < 2022.85 ? 'cloud' : 'manager';
    bag.forEach(function (li) {
      var ahead = year < +li.dataset.from;
      li.classList.toggle('is-new', !first && !ahead && li.classList.contains('is-ahead') || li.classList.contains('is-new') && !ahead);
      li.classList.toggle('is-ahead', ahead);
    });
    view.classList.toggle('has-medal', year >= 2012);
    var current = rows[0];
    rows.forEach(function (r) {
      var active = year >= r.from && year <= r.to;
      r.row.classList.toggle('is-active', active);
      r.line.style.left = (year - start) / span * 100 + '%';
      if (year >= r.from && (active || current.to < r.from) && (active || r.to > current.to)) current = r;
    });
    slider.setAttribute('aria-valuetext', Math.floor(year) + ', ' + current.name);
    if (current !== shown) {
      shown = current;
      var name = document.createElement('p');
      name.className = 'walk-name';
      name.textContent = current.name;
      text.className = 'walk-text ' + current.tone;
      text.replaceChildren(name);
      Array.from(current.text.children).forEach(function (p) { text.append(p.cloneNode(true)); });
    }
  }

  function stop() {
    cancelAnimationFrame(frame);
    target = null;
    play.textContent = at > 999 ? 'Walk again' : 'Walk with me';
  }
  function travel(to, time) {
    if (calm.matches) { draw(to); return; }
    var from = at, began;
    frame = requestAnimationFrame(function tick(now) {
      began = began || now;
      var t = Math.min((now - began) / time, 1);
      draw(from + (to - from) * (t < .5 ? 2 * t * t : 1 - Math.pow(2 - 2 * t, 2) / 2));
      if (t < 1) frame = requestAnimationFrame(tick); else stop();
    });
  }
  play.addEventListener('click', function () {
    if (target) { stop(); return; }
    cancelAnimationFrame(frame);
    if (at > 999) draw(0, true);
    if (calm.matches) {
      // Without motion, each press goes to the next stop
      var next = rows.map(function (r) { return toValue(r.from + .05); }).sort(function (a, b) { return a - b; }).find(function (v) { return v > at + 1; });
      draw(next === undefined ? 1000 : next);
      stop();
      return;
    }
    target = 1000;
    play.textContent = 'Stop';
    lastStep = 0;
    frame = requestAnimationFrame(function tick(now) {
      var gone = lastStep ? Math.min(now - lastStep, 50) : 0;
      lastStep = now;
      draw(Math.min(at + gone / 26, 1000));
      if (at < 1000) frame = requestAnimationFrame(tick); else stop();
    });
  });
  slider.addEventListener('input', function () { var v = +slider.value; stop(); draw(v); stop(); });
  window.addEventListener('resize', function () { draw(at, true); });

  view.style.overflow = 'hidden';
  walk.querySelector('.walk-controls').hidden = text.hidden = false;
  gantt.classList.add('can-walk');
  // Open at today. "Walk with me" then starts at the beginning
  draw(1000, true);
})();

// Profile page: go-live night. Three evenings, one decision each.
(function () {
  var game = document.querySelector('[data-night]');
  if (!game) return;
  var nights = Array.from(game.querySelectorAll('.nights > li')), buttons = game.querySelector('.night-buttons');
  var reply = game.querySelector('.night-reply'), next = game.querySelector('.night-next'), n = 0, right = 0;
  function show() {
    nights.forEach(function (li, i) { li.hidden = i !== n; });
    buttons.hidden = false;
    next.hidden = true;
    reply.textContent = '';
    game.classList.remove('is-live');
  }
  buttons.addEventListener('click', function (e) {
    var say = e.target.dataset.say;
    if (!say) return;
    var good = say === nights[n].dataset.answer, last = n === nights.length - 1;
    if (good) right++;
    reply.replaceChildren();
    reply.append(good ? 'Good decision. ' : 'Careful. ');
    Array.from(nights[n].querySelector('.night-answer').childNodes).forEach(function (c) { reply.append(c.cloneNode(true)); });
    if (last) {
      game.classList.add('is-live');
      reply.append(' Good morning! The system is in the cloud, and nobody had to stop working. You decided well on ' + right + ' of 3 nights.');
    }
    buttons.hidden = true;
    next.hidden = false;
    next.textContent = last ? 'Play again' : 'Next night';
    next.focus({ preventScroll: true });
  });
  next.addEventListener('click', function () {
    n = (n + 1) % nights.length;
    if (!n) right = 0;
    show();
    buttons.querySelector('button').focus({ preventScroll: true });
  });
  game.classList.add('can-play');
  show();
})();

// Profile page: swing the access card by hand
(function () {
  var pass = document.querySelector('[data-pass]');
  if (!pass || !window.PointerEvent || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var card = pass.querySelector('.pass-card'), angle = 0, speed = 0, from, held = false, frame;
  var set = function () { pass.style.transform = 'rotate(' + angle + 'deg)'; };
  pass.classList.add('can-swing');
  card.addEventListener('pointerdown', function (e) {
    held = true;
    from = e.clientX - angle * -5;
    speed = 0;
    cancelAnimationFrame(frame);
    pass.style.animation = 'none';
    set();
    pass.classList.add('is-held');
    card.setPointerCapture(e.pointerId);
  });
  card.addEventListener('pointermove', function (e) {
    if (!held) return;
    var to = Math.max(-28, Math.min(28, (e.clientX - from) / -5));
    speed = (to - angle) * .6;
    angle = to;
    set();
  });
  var drop = function () {
    if (!held) return;
    held = false;
    pass.classList.remove('is-held');
    frame = requestAnimationFrame(function swing() {
      speed = (speed - angle * .02) * .975;
      angle += speed;
      set();
      if (Math.abs(angle) > .1 || Math.abs(speed) > .02) frame = requestAnimationFrame(swing);
      else { angle = 0; set(); }
    });
  };
  card.addEventListener('pointerup', drop);
  card.addEventListener('pointercancel', drop);
})();

// Profile page: the email link is put together here, so simple robots do not find the address in the page
document.querySelectorAll('[data-mail]').forEach(function (s) {
  var a = document.createElement('a'), address = s.dataset.mail + '@' + s.dataset.at;
  a.href = 'mailto:' + address;
  a.textContent = address;
  s.replaceWith(a);
});

// PM Toolkit, Start 02: seat each stakeholder at the right table of the power and interest grid
(function () {
  var game = document.querySelector('[data-seat]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var list = game.querySelector('.seat-guests'), guests = Array.from(list.children), tables = Array.from(game.querySelectorAll('.seat-tables > li'));
  var stage = make('div', 'seat-stage'), count = make('p', 'seat-count'), card = make('div', 'seat-card'), hint = make('p', 'seat-hint'), next = make('button', 'button');
  var end = make('p', 'seat-end'), now = 0, missed = false, first = 0;
  hint.setAttribute('role', 'status');
  end.setAttribute('role', 'status');
  next.type = 'button';
  stage.append(count, card, hint, end, next);
  list.before(stage);
  list.hidden = true;
  tables.forEach(function (t) {
    var pick = make('button', 'seat-pick'), chairs = make('div', 'seat-chairs');
    pick.type = 'button';
    while (t.firstChild) pick.append(t.firstChild);
    t.append(pick, chairs);
    t.pick = pick;
    t.chairs = chairs;
    pick.addEventListener('click', function () { choose(t); });
  });
  var lock = function (on) { tables.forEach(function (t) { t.pick.disabled = on; }); };
  var show = function () {
    var g = guests[now];
    missed = false;
    count.textContent = 'Card ' + (now + 1) + ' of ' + guests.length;
    card.innerHTML = '';
    card.append(g.querySelector('.face').cloneNode(), g.querySelector('div').cloneNode(true));
    card.querySelector('.seat-why').hidden = true;
    card.querySelector('b').tabIndex = -1;
    hint.textContent = '';
    next.hidden = true;
    lock(false);
  };
  var choose = function (t) {
    var g = guests[now], right = tables.filter(function (x) { return x.dataset.t === g.dataset.right; })[0];
    if (t !== right) {
      missed = true;
      t.classList.remove('is-wrong');
      void t.offsetWidth;
      t.classList.add('is-wrong');
      hint.textContent = t.dataset.p !== right.dataset.p
        ? (right.dataset.p === '1' ? 'Look again at the power. This person can change or stop the project.' : 'Look again at the power. This person cannot change the project much alone.')
        : (right.dataset.i === '1' ? 'Look again at the interest. This person cares a lot about the project.' : 'Look again at the interest. This person does not follow the project closely.');
      return;
    }
    if (!missed) first++;
    if (g.dataset.move) {
      var old = game.querySelector('.seat-chip[data-who="' + g.dataset.move + '"]');
      if (old) old.classList.add('is-gone');
    }
    var chip = make('span', 'seat-chip'), pic = g.querySelector('.face').cloneNode();
    pic.className = '';
    chip.append(pic, document.createTextNode(g.dataset.short));
    if (g.dataset.who) chip.dataset.who = g.dataset.who;
    t.chairs.append(chip);
    lock(true);
    hint.textContent = '';
    var why = card.querySelector('.seat-why');
    why.hidden = false;
    why.insertBefore(document.createTextNode('Right: '), why.firstChild);
    now++;
    next.textContent = now < guests.length ? 'Next card' : 'See the result';
    next.hidden = false;
    next.focus({ preventScroll: true });
  };
  next.addEventListener('click', function () {
    if (next.dataset.again) {
      delete next.dataset.again;
      now = first = 0;
      end.textContent = '';
      game.querySelectorAll('.seat-chip').forEach(function (c) { c.remove(); });
      show();
      card.querySelector('b').focus({ preventScroll: true });
      return;
    }
    if (now < guests.length) { show(); card.querySelector('b').focus({ preventScroll: true }); return; }
    card.innerHTML = '';
    count.textContent = '';
    end.textContent = first + ' of ' + guests.length + ' at the right table on the first try. Look at the grey CFO: people change tables, so draw the map again when something changes.';
    next.textContent = 'Play again';
    next.dataset.again = '1';
  });
  show();
})();

// PM Toolkit, Start 03: answer the TRIP questions, and the dial moves towards the train, the taxi or both
(function () {
  var game = document.querySelector('[data-dial]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var list = game.querySelector('.dial-projects'), projects = Array.from(list.children);
  var stage = make('div', 'dial-stage'), count = make('p', 'dial-count'), card = make('div'), box = make('div', 'dial-box'), dial = make('div', 'dial'), needle = make('i', 'dial-needle'), labels = make('p', 'dial-labels');
  var ask = make('div', 'dial-ask'), q = make('b', 'dial-q'), buttons = make('div', 'fruit-buttons'), hint = make('p', 'dial-hint'), done = make('ul', 'dial-done'), out = make('div'), next = make('button', 'button');
  var p = 0, k = 0, total = 0, first = 0, all = 0, missed = false;
  ['Train', 'Both', 'Taxi'].forEach(function (t) { labels.append(make('span', '', t)); });
  labels.setAttribute('aria-hidden', 'true');
  dial.append(needle);
  box.append(dial, labels);
  box.setAttribute('role', 'img');
  hint.setAttribute('role', 'status');
  out.setAttribute('role', 'status');
  q.tabIndex = -1;
  next.type = 'button';
  ask.append(q, buttons, hint);
  stage.append(count, card, box, done, ask, out, next);
  list.before(stage);
  list.hidden = true;
  var point = function () {
    needle.style.setProperty('--a', (total * 20) + 'deg');
    box.setAttribute('aria-label', 'The dial points to ' + (total <= -2 ? 'the train.' : total >= 2 ? 'the taxi.' : 'both.'));
  };
  var question = function () {
    var li = projects[p].querySelectorAll('.dial-qs > li')[k], title = li.querySelector('b').textContent;
    missed = false;
    q.textContent = title;
    buttons.innerHTML = '';
    hint.textContent = '';
    li.dataset.options.split('|').forEach(function (name, i) {
      var b = make('button', 'guess', name);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (i !== Number(li.dataset.right)) {
          missed = true;
          b.disabled = true;
          hint.textContent = li.dataset.hint;
          return;
        }
        all++;
        if (!missed) first++;
        total += i ? 1 : -1;
        point();
        var row = make('li', i ? 'tone-5' : 'tone-1');
        row.append(make('b', '', title.split(':')[0]), li.querySelector('.dial-why').cloneNode(true));
        done.append(row);
        k++;
        if (k < 4) { question(); q.focus({ preventScroll: true }); return; }
        ask.hidden = true;
        out.innerHTML = '';
        out.append(projects[p].querySelector('.dial-result').cloneNode(true));
        p++;
        next.textContent = p < projects.length ? 'Next project' : 'See your score';
        next.hidden = false;
        next.focus({ preventScroll: true });
      });
      buttons.append(b);
    });
  };
  var project = function () {
    k = total = 0;
    point();
    done.innerHTML = out.innerHTML = card.innerHTML = '';
    var c = projects[p].querySelector('.dial-card').cloneNode(true);
    c.querySelector('b').tabIndex = -1;
    card.append(c);
    count.textContent = 'Project ' + (p + 1) + ' of ' + projects.length;
    ask.hidden = box.hidden = false;
    next.hidden = true;
    question();
  };
  next.addEventListener('click', function () {
    if (next.dataset.again) { delete next.dataset.again; p = first = all = 0; }
    if (p < projects.length) { project(); card.querySelector('b').focus({ preventScroll: true }); return; }
    done.innerHTML = card.innerHTML = out.innerHTML = count.textContent = '';
    box.hidden = true;
    out.append(make('p', 'dial-end', first + ' of ' + all + ' answers right on the first try. Remember the third project: one clear goal, and still two rides.'));
    next.textContent = 'Play again';
    next.dataset.again = '1';
    next.focus({ preventScroll: true });
  });
  project();
})();

// PM Toolkit, Plan 02: find the mistakes in a draft WBS, then name the missing box
(function () {
  var game = document.querySelector('[data-wbs]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var boxes = Array.from(game.querySelectorAll('.wbs-l3 > li')), level2 = game.querySelector('.wbs-l2');
  var keys = boxes.filter(function (b) { return b.dataset.bad; }).length;
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), say = make('p', 'wbs-say'), ask = make('div'), again = make('button', 'button', 'Play again');
  var found = 0, misses = 0, added = null;
  game.querySelector('.wbs-answers').hidden = true;
  say.setAttribute('role', 'status');
  again.type = 'button';
  panel.append(count, say, ask, again);
  game.append(panel);
  var update = function () { count.textContent = 'Mistakes found: ' + found + ' of ' + keys; };
  var missing = function () {
    var q = make('p', 'wbs-q', 'Well found. One more problem: the charter promises a platform that real people use from 1 April. Which box is missing?');
    var row = make('div', 'fruit-buttons'), hint = make('p', 'wbs-say');
    hint.setAttribute('role', 'status');
    game.dataset.missing.split('|').forEach(function (name, i) {
      var b = make('button', 'guess', name);
      b.type = 'button';
      b.addEventListener('click', function () {
        if (i !== Number(game.dataset.missingRight)) {
          misses++;
          b.disabled = true;
          hint.textContent = 'Not this one. Think of the last busy weeks, before and after 1 April.';
          return;
        }
        row.remove();
        hint.remove();
        q.remove();
        added = make('li', 'tone-1 is-new');
        added.append(make('p', 'wbs-head'));
        added.firstChild.append(make('span', '', '1.6'), document.createTextNode(name));
        level2.append(added);
        say.innerHTML = game.dataset.missingWhy;
        ask.append(make('p', 'wbs-end', 'All six problems found' + (misses ? ', with ' + misses + (misses === 1 ? ' wrong tap.' : ' wrong taps.') : ', without a single wrong tap!') + ' This is what a review with the team does.'));
        again.hidden = false;
        again.focus({ preventScroll: true });
      });
      row.append(b);
    });
    ask.append(q, row, hint);
  };
  boxes.forEach(function (li) {
    var b = make('button', 'wbs-pick');
    b.type = 'button';
    while (li.firstChild) b.append(li.firstChild);
    li.append(b);
    b.addEventListener('click', function () {
      if (li.classList.contains('is-found') || found === keys) return;
      if (li.dataset.bad) {
        li.classList.add('is-found');
        found++;
        say.innerHTML = li.dataset.why;
        update();
        if (found === keys) missing();
        return;
      }
      misses++;
      li.classList.add('is-ok');
      say.textContent = li.dataset.ok || 'This box is fine: a clear result, small enough to estimate, with one owner.';
    });
  });
  again.addEventListener('click', function () {
    found = misses = 0;
    boxes.forEach(function (li) { li.classList.remove('is-found', 'is-ok'); });
    if (added) added.remove();
    ask.innerHTML = say.innerHTML = '';
    again.hidden = true;
    update();
    boxes[0].querySelector('button').focus({ preventScroll: true });
  });
  again.hidden = true;
  update();
})();

// PM Toolkit, Plan 03: a three-point calculator. Change the three numbers and see the averages, the spread and the range
(function () {
  var calc = document.querySelector('[data-pert]');
  if (!calc) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var inputs = {}, out = {};
  calc.querySelectorAll('input[data-k]').forEach(function (i) { i.readOnly = false; inputs[i.dataset.k] = i; });
  calc.querySelectorAll('[data-out]').forEach(function (e) { out[e.dataset.out] = e; });
  out.say.setAttribute('role', 'status');
  var line = make('div', 'est-line');
  line.setAttribute('aria-hidden', 'true');
  calc.querySelector('.est-out').before(line);
  var n = function (v) { var r = Math.round(v * 10) / 10; return String(r); };
  var draw = function () {
    var o = parseFloat(inputs.o.value), m = parseFloat(inputs.m.value), p = parseFloat(inputs.p.value);
    if (![o, m, p].every(isFinite) || o < 0 || !(o <= m && m <= p)) {
      ['tri', 'pert', 'sd'].forEach(function (k) { out[k].textContent = '\u2013'; });
      out.say.textContent = 'Check the numbers: the best case must be the smallest, and the worst case the biggest.';
      out.say.classList.add('is-bad');
      line.hidden = true;
      return;
    }
    var tri = (o + m + p) / 3, pert = (o + 4 * m + p) / 6, sd = (p - o) / 6;
    out.tri.textContent = n(tri) + ' hours';
    out.pert.textContent = n(pert) + ' hours';
    out.sd.textContent = sd === 0 ? '0 hours' : 'about ' + (sd >= 10 ? Math.round(sd) : n(sd)) + ' hours';
    out.trihow.textContent = '(' + o + ' + ' + m + ' + ' + p + ') \u00f7 3';
    out.perthow.textContent = '(' + o + ' + 4 \u00d7 ' + m + ' + ' + p + ') \u00f7 6';
    out.sdhow.textContent = '(' + p + ' \u2212 ' + o + ') \u00f7 6';
    var r = function (v) { return v >= 20 ? String(Math.round(v)) : n(v); };
    var say = 'Tell the sponsor: about ' + r(pert) + ' hours';
    if (o === p) say += '. All three numbers are the same. Is this work really that certain? Give a range.';
    else {
      say += ', most likely between ' + r(pert - sd) + ' and ' + r(pert + sd) + '.';
      if (p - m > 2 * (m - o)) say += ' The worst case is far from the likely case, so ask what could go wrong.';
      else if (p - o <= 0.2 * m) say += ' A narrow range: this work is well known.';
    }
    out.say.textContent = say;
    out.say.classList.remove('is-bad');
    var lo = o - (p - o) * 0.08 - 1, hi = p + (p - o) * 0.08 + 1, at = function (v) { return ((v - lo) / (hi - lo) * 100).toFixed(2) + '%'; };
    line.hidden = false;
    line.innerHTML = '';
    var band = make('span', 'est-band');
    band.style.left = at(pert - sd);
    band.style.width = ((2 * sd) / (hi - lo) * 100).toFixed(2) + '%';
    line.append(band);
    [['tone-3', o], ['tone-1', m], ['tone-2', p]].forEach(function (x) { var k = make('span', 'est-mark ' + x[0], String(x[1])); k.style.left = at(x[1]); line.append(k); });
    var pm = make('span', 'est-mark is-pert', 'PERT ' + r(pert));
    pm.style.left = at(pert);
    line.append(pm);
  };
  Object.keys(inputs).forEach(function (k) { inputs[k].addEventListener('input', draw); });
  draw();
})();

// PM Toolkit, Plan 03: the cone game. Four times the sponsor asks "how long?", and the honest range gets narrower
(function () {
  var game = document.querySelector('[data-cone]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var tones = ['tone-1', 'tone-4', 'tone-5', 'tone-3'];
  var rounds = Array.from(game.querySelectorAll('.cone-rounds > li'));
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), chart = make('div', 'cone-chart'), axis = make('p', 'cone-axis'), end = make('p', 'wbs-end'), next = make('button', 'button', 'Next question'), again = make('button', 'button', 'Play again');
  var now = 0, misses = 0;
  ['0', '3', '6', '9', '12 months'].forEach(function (t) { axis.append(make('span', '', t)); });
  next.type = again.type = 'button';
  panel.append(count, chart, axis, end, next, again);
  game.append(panel);
  var bar = function (lo, hi) {
    var track = make('span', 'cone-track');
    if (lo !== '') { var b = make('span', 'cone-bar'); b.style.setProperty('--lo', lo); b.style.setProperty('--hi', hi); track.append(b); }
    return track;
  };
  var show = function (i) {
    now = i;
    rounds.forEach(function (r, j) { r.hidden = j !== i; });
    count.textContent = 'Question ' + (i + 1) + ' of ' + rounds.length;
    next.hidden = true;
  };
  rounds.forEach(function (round, i) {
    var right = Number(round.dataset.right), list = round.querySelector('.cone-opts'), say = make('p', 'wbs-say');
    round.querySelector('.cone-why').hidden = true;
    say.setAttribute('role', 'status');
    list.classList.add('is-live');
    list.after(say);
    var buttons = Array.from(list.children).map(function (li, k) {
      var b = make('button', 'cone-opt');
      b.type = 'button';
      b.append(make('span', '', li.textContent), bar(li.dataset.lo, li.dataset.hi));
      li.textContent = '';
      li.append(b);
      b.addEventListener('click', function () {
        say.innerHTML = li.dataset.why;
        if (k !== right) { misses++; b.classList.add('is-wrong'); b.disabled = true; return; }
        b.classList.add('is-right');
        buttons.forEach(function (x) { x.disabled = true; });
        var row = make('div', 'cone-row ' + tones[i]);
        row.append(make('span', '', round.querySelector('.cone-stage b').textContent.split(',')[0]), bar(li.dataset.lo, li.dataset.hi));
        chart.append(row);
        if (i < rounds.length - 1) { next.hidden = false; return; }
        count.textContent = 'All four questions answered';
        end.textContent = (misses ? 'Done, with ' + misses + (misses === 1 ? ' wrong pick. ' : ' wrong picks. ') : 'All four right on the first try! ') + 'Look at the bars: wide when you knew little, narrow when you knew a lot. This shape is the cone of uncertainty.';
        again.hidden = false;
        again.focus({ preventScroll: true });
      });
      return b;
    });
    round._reset = function () {
      say.innerHTML = '';
      buttons.forEach(function (b) { b.disabled = false; b.classList.remove('is-right', 'is-wrong'); });
    };
  });
  next.addEventListener('click', function () {
    show(now + 1);
    rounds[now].querySelector('.cone-opt').focus({ preventScroll: true });
  });
  again.addEventListener('click', function () {
    misses = 0;
    rounds.forEach(function (r) { r._reset(); });
    chart.innerHTML = end.textContent = '';
    again.hidden = true;
    show(0);
    rounds[0].querySelector('.cone-opt').focus({ preventScroll: true });
  });
  again.hidden = true;
  show(0);
})();

// PM Toolkit, Plan 04: fit the release. Give each request M, S, C or W, and see whether the plan fits the capacity
(function () {
  var game = document.querySelector('[data-fit]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var cap = Number(game.dataset.cap) || 100;
  var letters = [['M', 'Must have', 'tone-2'], ['S', 'Should have', 'tone-5'], ['C', 'Could have', 'tone-1'], ['W', 'Won\u2019t have this time', 'tone-4']];
  var rows = Array.from(game.querySelectorAll('.fit-list > li'));
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), meter = make('div', 'fit-meter'), key = make('p', 'fit-key'), say = make('p', 'wbs-say'), check = make('button', 'button', 'Check my plan'), again = make('button', 'button', 'Start again');
  var bars = { M: make('i', 'm'), S: make('i', 's'), C: make('i', 'c') }, capLine = make('span', 'cap'), sixty = make('span', 'sixty');
  meter.append(bars.M, bars.S, bars.C, capLine, sixty);
  meter.setAttribute('aria-hidden', 'true');
  [['#d42345', 'Must'], ['#b34a00', 'Should'], ['#2f5bff', 'Could']].forEach(function (k) { var s = make('span'), b = make('b'); b.style.background = k[0]; s.append(b, k[1]); key.append(s); });
  key.append(make('span', '', 'Solid line: capacity. Dashed line: 60%.'));
  say.setAttribute('role', 'status');
  check.type = again.type = 'button';
  panel.append(count, meter, key, say, check, again);
  game.querySelector('.fit-list').after(panel);
  var best = game.querySelector('.fit-best');
  if (best) panel.after(best);
  rows.forEach(function (li) {
    var name = li.querySelector('b').textContent, group = make('div', 'fit-pick');
    group.setAttribute('role', 'group');
    group.setAttribute('aria-label', 'Priority for ' + name);
    letters.forEach(function (l) {
      var b = make('button', l[2], l[0]);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', l[1]);
      b.title = l[1];
      b.addEventListener('click', function () {
        li.dataset.pick = l[0];
        group.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        say.textContent = '';
        update();
      });
      group.append(b);
    });
    li.append(group);
  });
  var sum = function () {
    var t = { M: 0, S: 0, C: 0, W: 0, open: 0 };
    rows.forEach(function (li) { var d = Number(li.dataset.days); if (li.dataset.pick) t[li.dataset.pick] += d; else t.open++; });
    t.plan = t.M + t.S + t.C;
    return t;
  };
  var pct = function (d) { return Math.round(d / cap * 100) + '%'; };
  var update = function () {
    var t = sum(), scale = Math.max(cap, t.plan);
    ['M', 'S', 'C'].forEach(function (k) { bars[k].style.width = (t[k] / scale * 100) + '%'; });
    capLine.style.left = 'calc(' + (cap / scale * 100) + '% - 3px)';
    sixty.style.left = (cap * .6 / scale * 100) + '%';
    meter.classList.toggle('is-over', t.plan > cap);
    count.textContent = 'Must ' + t.M + ' \u00b7 Should ' + t.S + ' \u00b7 Could ' + t.C + ' \u00b7 Planned ' + t.plan + ' of ' + cap + ' days' + (t.open ? ' \u00b7 ' + t.open + ' still open' : '');
  };
  check.addEventListener('click', function () {
    var t = sum(), miss = rows.filter(function (li) { return li.dataset.why && li.dataset.pick && li.dataset.pick !== 'M'; })[0];
    if (t.open) { say.textContent = 'Give every request a letter first. ' + t.open + (t.open === 1 ? ' is' : ' are') + ' still open.'; return; }
    if (miss) { say.textContent = miss.querySelector('b').textContent + ': ' + miss.dataset.why; return; }
    if (t.M > cap * .6) { say.textContent = 'Your Musts use ' + t.M + ' days, ' + pct(t.M) + ' of the capacity. If one Must runs late, there is almost nothing to drop. Aim for about 60%: which of them has a workaround?'; return; }
    if (t.plan > cap) { say.textContent = 'You planned ' + t.plan + ' days, but the team has ' + cap + '. Move something to Won\u2019t have (this time), or the sponsor must agree more time or people.'; return; }
    if (t.C < cap * .1) { say.textContent = 'It fits, but only ' + t.C + ' days are Could haves. If anything goes wrong, a Must or a Should will fail. Keep about 20% as Could haves.'; return; }
    var later = rows.filter(function (li) { return li.dataset.pick === 'W'; }).map(function (li) { return li.querySelector('b').textContent; });
    say.textContent = 'Your plan works. Musts ' + pct(t.M) + ', and ' + t.C + ' days of Could haves to drop if needed. ' + (later.length ? 'Written down for later: ' + later.join(', ') + '. ' : '') + 'In a real project, the sponsor or product owner makes these calls. You prepare the facts and lead the conversation.';
    again.hidden = false;
  });
  again.addEventListener('click', function () {
    rows.forEach(function (li) { delete li.dataset.pick; li.querySelectorAll('.fit-pick button').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); });
    say.textContent = '';
    again.hidden = true;
    update();
    rows[0].querySelector('.fit-pick button').focus({ preventScroll: true });
  });
  again.hidden = true;
  update();
})();

// PM Toolkit, Plan 05: what if it is late? Make an activity two days late and see whether go-live moves
(function () {
  var game = document.querySelector('[data-slip]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var rows = Array.from(game.querySelectorAll('.gantt > li'));
  var acts = rows.map(function (li) { return { li: li, id: li.dataset.id, base: Number(li.dataset.d), late: 0, pre: li.dataset.pre ? li.dataset.pre.split(' ') : [], name: li.querySelector('.g-name').childNodes[1].textContent.trim() }; });
  var byId = {}; acts.forEach(function (a) { byId[a.id] = a; });
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), say = make('p', 'wbs-say'), again = make('button', 'button', 'Start again');
  var tries = 0, first;
  say.setAttribute('role', 'status');
  again.type = 'button';
  panel.append(count, say, again);
  game.querySelector('.g-key').after(panel);
  var plan = function () {
    var end = 0;
    acts.forEach(function (a) { a.d = a.base + a.late; a.es = Math.max.apply(null, [0].concat(a.pre.map(function (p) { return byId[p].ef; }))); a.ef = a.es + a.d; end = Math.max(end, a.ef); });
    acts.slice().reverse().forEach(function (a) {
      var next = acts.filter(function (b) { return b.pre.indexOf(a.id) >= 0; });
      a.lf = next.length ? Math.min.apply(null, next.map(function (b) { return b.lf - b.d; })) : end;
      a.fl = a.lf - a.ef;
    });
    return end;
  };
  var draw = function () {
    var end = plan(), n = Math.max(45, end);
    game.querySelector('.gantt').style.setProperty('--n', n);
    acts.forEach(function (a) {
      var bar = a.li.querySelector('.g-bar'), fl = a.li.querySelector('.g-float');
      bar.style.setProperty('--s', a.es); bar.style.setProperty('--d', a.d);
      fl.style.setProperty('--s', a.ef); fl.style.setProperty('--d', a.fl); fl.hidden = !a.fl;
      a.li.classList.toggle('is-crit', a.fl === 0);
      a.li.querySelector('small').textContent = a.d + ' days' + (a.late ? ' (' + a.late + ' late)' : '') + ' \u00b7 ' + (a.fl ? 'float ' + a.fl : 'critical');
    });
    count.textContent = 'Go-live: end of day ' + end + (end > first ? ', ' + (end - first) + (end - first === 1 ? ' day' : ' days') + ' later than planned' : ', as planned');
    return end;
  };
  first = plan();
  acts.forEach(function (a) {
    var b = make('button', 'guess g-late', '+2 days');
    b.type = 'button';
    b.setAttribute('aria-label', 'Make ' + a.name + ' two days late');
    b.addEventListener('click', function () {
      var before = plan(), floatBefore = a.fl;
      a.late += 2; tries++;
      var after = draw();
      var moved = after - before, days = moved === 1 ? '1 day' : moved + ' days';
      if (after > before && floatBefore > 0) say.textContent = a.name + ' had only ' + floatBefore + (floatBefore === 1 ? ' day' : ' days') + ' of float left. The rest of the delay moves go-live by ' + days + ', and this activity is now critical.';
      else if (after > before) say.textContent = a.name + ' is on the critical path. Two days late here means go-live moves by ' + days + '.';
      else if (a.fl === 0) say.textContent = a.name + ' had ' + floatBefore + ' days of float, and now it has none. Go-live did not move, but this activity is now critical: one more day late, and go-live moves.';
      else say.textContent = a.name + ' had ' + floatBefore + ' days of float. Go-live did not move. Float left: ' + a.fl + ' days.';
      again.hidden = false;
    });
    a.li.append(b);
  });
  again.addEventListener('click', function () {
    acts.forEach(function (a) { a.late = 0; });
    tries = 0; say.textContent = '';
    again.hidden = true;
    draw();
    acts[0].li.querySelector('.g-late').focus({ preventScroll: true });
  });
  again.hidden = true;
  draw();
})();

// PM Toolkit, Run 04: bring the forecast back
(function () {
  var game = document.querySelector('[data-cost]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var start = Number(game.dataset.start), work = Number(game.dataset.work), cont = Number(game.dataset.cont), mr = Number(game.dataset.mr);
  var max = work + cont + mr + 2;
  var fmt = function (n) { return '\u20b9' + String(Math.round(n * 10) / 10) + ' lakh'; };
  var best = game.querySelector('.fit-best');
  var acts = Array.from(game.querySelectorAll('.cost-list > li')).map(function (li) {
    return { li: li, save: Number(li.dataset.save), ok: li.dataset.ok === '1', change: !!li.dataset.change, why: li.dataset.why, name: li.querySelector('b').textContent, on: false };
  });
  var meter = make('div', 'cost-meter'), fill = make('i', 'fill');
  meter.style.setProperty('--max', max);
  meter.setAttribute('aria-hidden', 'true');
  meter.append(fill);
  [[work, ''], [work + cont, 'dash'], [work + cont + mr, '']].forEach(function (m) { var k = make('i', 'mark ' + m[1]); k.style.setProperty('--x', m[0]); meter.append(k); });
  var key = make('p', 'cost-key', 'Lines: the work budget ' + fmt(work) + ', with the contingency reserve ' + fmt(work + cont) + ', with the management reserve ' + fmt(work + cont + mr) + '.');
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), say = make('p', 'wbs-say'), check = make('button', 'button', 'Check my plan'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status');
  check.type = again.type = 'button';
  panel.append(count, say, check, again);
  game.querySelector('.cost-list').after(meter, key, panel);
  if (best) best.hidden = true;
  var forecast = function () { return acts.reduce(function (f, a) { return a.on ? f - a.save : f; }, start); };
  var draw = function () {
    var f = forecast();
    fill.style.setProperty('--f', f);
    meter.classList.toggle('is-ok', f <= work);
    meter.classList.toggle('is-cont', f > work && f <= work + cont);
    count.textContent = 'Forecast at completion: ' + fmt(f) + ' (budget for the work: ' + fmt(work) + ')';
  };
  acts.forEach(function (a) {
    var b = make('button', 'cost-do', 'Do it');
    b.type = 'button';
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', 'Do it: ' + a.name);
    b.addEventListener('click', function () {
      a.on = !a.on;
      b.setAttribute('aria-pressed', String(a.on));
      b.textContent = a.on ? 'Chosen' : 'Do it';
      a.li.classList.toggle('is-on', a.on);
      draw();
      say.textContent = a.on ? a.why : 'Taken out: ' + a.name + '.';
      again.hidden = false;
    });
    a.li.append(b);
  });
  check.addEventListener('click', function () {
    var on = acts.filter(function (a) { return a.on; }), bad = on.filter(function (a) { return !a.ok; }), f = forecast();
    again.hidden = false;
    if (!on.length) { say.textContent = 'Choose at least one action first.'; return; }
    if (bad.length) {
      say.textContent = fmt(f) + ' on paper, but ' + (bad.length === 1 ? 'this is not a real saving: ' : 'these are not real savings: ') + bad.map(function (a) { return a.name.toLowerCase(); }).join('; ') + '. Take ' + (bad.length === 1 ? 'it' : 'them') + ' out, and look for honest savings.';
      return;
    }
    var change = on.some(function (a) { return a.change; }) ? ' Moving the forum and badges changes the scope, so it goes through a change request.' : '';
    if (f <= work) say.textContent = fmt(f) + ': back within the budget for the work, and every saving is real.' + change;
    else if (f <= work + cont) say.textContent = fmt(f) + ', and every saving is real. The rest of the gap, ' + fmt(f - work) + ', fits the contingency reserve that was kept for the data risk. Now take it to the sponsor: the cause, what you changed, and the new forecast.' + change;
    else if (f <= work + cont + mr) say.textContent = fmt(f) + '. Every saving is real, but the gap is more than the contingency reserve. You would need ' + fmt(f - work - cont) + ' of the sponsor\u2019s management reserve. Look for one more honest saving, or bring a clear request with the cause and the fix.' + change;
    else say.textContent = fmt(f) + '. The gap is more than both reserves. Talk to the sponsor now about scope, time or money.';
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    acts.forEach(function (a) { a.on = false; a.li.classList.remove('is-on'); var b = a.li.querySelector('.cost-do'); b.setAttribute('aria-pressed', 'false'); b.textContent = 'Do it'; });
    say.textContent = '';
    again.hidden = true;
    if (best) best.hidden = true;
    draw();
    acts[0].li.querySelector('.cost-do').focus({ preventScroll: true });
  });
  again.hidden = true;
  draw();
})();

// PM Toolkit, Run 05: catch the decisions and actions
(function () {
  var game = document.querySelector('[data-catch]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var kinds = [['d', 'Decision'], ['a', 'Action'], ['n', 'Neither']];
  var best = game.querySelector('.fit-best');
  var items = Array.from(game.querySelectorAll('.catch-list > li')).map(function (li, i) {
    var d = li.dataset, quote = li.querySelector('p').childNodes[1].textContent.replace(/^\u201c|\u201d$/g, '');
    return { li: li, n: i + 1, kind: d.kind, why: d.why, who: li.querySelector('p b').textContent, quote: quote, owner: d.owner, what: d.what, when: d.when, pick: null };
  });
  var notes = make('div', 'catch-notes'), decs = make('ol'), acts = make('ul');
  notes.setAttribute('aria-live', 'polite');
  notes.append(make('p', 'cn-title', 'Your notes'), make('p', 'cn-sub', 'Decisions'), decs, make('p', 'cn-sub', 'Actions'), acts);
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), say = make('p', 'wbs-say'), check = make('button', 'button', 'Check my notes'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status');
  check.type = again.type = 'button';
  panel.append(count, say, check, again);
  game.querySelector('.catch-list').after(notes, panel);
  if (best) best.hidden = true;
  var part = function (text, q) { var s = make('span', q ? 'cn-q' : '', text); return s; };
  var clear = function (it) { it.li.classList.remove('is-right', 'is-wrong'); var w = it.li.querySelector('.catch-why'); if (w) w.remove(); };
  var draw = function () {
    decs.textContent = ''; acts.textContent = '';
    items.forEach(function (it) {
      if (it.pick === 'd') { var li = make('li'); li.append((it.kind === 'd' ? it.what : it.quote) + ' (' + (it.kind === 'd' ? it.owner : it.who) + ')'); decs.append(li); }
      if (it.pick === 'a') {
        var owner = it.owner || '?', when = it.when || '?', a = make('li');
        a.append(part(owner, owner === '?'), ': ' + (it.what || it.quote) + '. By ', part(when, when === '?'), '.');
        acts.append(a);
      }
    });
    [decs, acts].forEach(function (l) { if (!l.children.length) l.append(make('li', 'cn-empty', 'Nothing yet.')); });
    var done = items.filter(function (it) { return it.pick; }).length;
    count.textContent = 'Marked ' + done + ' of ' + items.length;
  };
  items.forEach(function (it) {
    var box = make('div', 'catch-pick');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Line ' + it.n);
    kinds.forEach(function (k) {
      var b = make('button', '', k[1]);
      b.type = 'button';
      b.dataset.k = k[0];
      b.setAttribute('aria-pressed', 'false');
      b.setAttribute('aria-label', k[1] + ': line ' + it.n);
      b.addEventListener('click', function () {
        it.pick = k[0];
        box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        clear(it);
        draw();
        again.hidden = false;
      });
      box.append(b);
    });
    it.li.append(box);
  });
  check.addEventListener('click', function () {
    var left = items.filter(function (it) { return !it.pick; }).length;
    again.hidden = false;
    if (left) { say.textContent = 'Mark all ten lines first: ' + left + ' to go.'; return; }
    var right = 0;
    items.forEach(function (it) {
      clear(it);
      var ok = it.pick === it.kind;
      if (ok) right++;
      it.li.classList.add(ok ? 'is-right' : 'is-wrong');
      if (!ok) it.li.append(make('p', 'catch-why', it.why));
    });
    var vague = items.some(function (it) { return it.pick === 'a' && it.when === '?'; });
    say.textContent = right === items.length ? '10 of 10. These are the notes the Project Manager sent: two decisions and three actions, each with one owner and a date.'
      : right + ' of 10 right. Read the notes under the lines marked in red.' + (vague ? ' And look at your actions: one has a question mark instead of an owner and a date.' : '');
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    items.forEach(function (it) { it.pick = null; clear(it); it.li.querySelectorAll('.catch-pick button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); });
    say.textContent = '';
    again.hidden = true;
    if (best) best.hidden = true;
    draw();
    items[0].li.querySelector('.catch-pick button').focus({ preventScroll: true });
  });
  again.hidden = true;
  draw();
})();

// PM Toolkit, Finish 03: go or no-go?
(function () {
  var game = document.querySelector('[data-gonogo]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var choices = [['go', 'Go'], ['cond', 'Go with conditions'], ['no', 'No-go']];
  var best = game.querySelector('.fit-best');
  var rounds = Array.from(game.querySelectorAll('.gng-rounds > li')).map(function (li) { return { li: li, right: li.dataset.right, why: li.dataset.why, first: null }; });
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), say = make('p', 'wbs-say'), next = make('button', 'button', 'Next result'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status');
  next.type = again.type = 'button';
  panel.append(count, say, next, again);
  game.querySelector('.gng-rounds').after(panel);
  if (best) best.hidden = true;
  var at = 0;
  var show = function () {
    rounds.forEach(function (r, i) { r.li.hidden = i !== at; });
    count.textContent = 'Result ' + (at + 1) + ' of ' + rounds.length;
    next.hidden = true;
  };
  rounds.forEach(function (r, i) {
    var box = make('div', 'gng-pick'), why = make('p', 'gng-why');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', 'Your recommendation for result ' + String.fromCharCode(65 + i));
    why.hidden = true;
    choices.forEach(function (c) {
      var b = make('button', '', c[1]);
      b.type = 'button';
      b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () {
        var ok = c[0] === r.right;
        if (r.first === null) r.first = ok;
        box.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        r.li.classList.toggle('is-right', ok);
        r.li.classList.toggle('is-wrong', !ok);
        why.textContent = ok ? r.why : 'Not quite. Look again at the severity of the open defects, not only the pass rate, and try another answer.';
        why.hidden = false;
        again.hidden = false;
        if (!ok) { say.textContent = ''; next.hidden = true; return; }
        if (i < rounds.length - 1) { say.textContent = ''; next.hidden = false; }
        else {
          var n = rounds.filter(function (x) { return x.first; }).length;
          say.textContent = n + ' of ' + rounds.length + ' right on the first try. Results B and C had the same pass rate. The severity of the open defects made the difference.';
          if (best) best.hidden = false;
        }
      });
      box.append(b);
    });
    r.li.append(box, why);
  });
  next.addEventListener('click', function () { at++; show(); rounds[at].li.querySelector('.gng-pick button').focus({ preventScroll: true }); });
  again.addEventListener('click', function () {
    rounds.forEach(function (r) { r.first = null; r.li.classList.remove('is-right', 'is-wrong'); r.li.querySelectorAll('.gng-pick button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); }); r.li.querySelector('.gng-why').hidden = true; });
    at = 0; say.textContent = ''; again.hidden = true;
    if (best) best.hidden = true;
    show();
    rounds[0].li.querySelector('.gng-pick button').focus({ preventScroll: true });
  });
  again.hidden = true;
  show();
})();

// Everyday 01: fill the sprint
(function () {
  var game = document.querySelector('[data-sprint]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var cap = Number(game.dataset.cap);
  var best = game.querySelector('.fit-best');
  var items = Array.from(game.querySelectorAll('.spr-list > li')).map(function (li) {
    var b = make('button', 'spr-add', 'Add to sprint');
    b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('aria-label', 'Add story ' + li.dataset.id + ' to the sprint');
    li.append(b);
    return { li: li, b: b, id: li.dataset.id, pts: Number(li.dataset.pts), goal: li.dataset.goal === '1', needs: li.dataset.needs, name: li.dataset.name, on: false };
  });
  var byId = {}; items.forEach(function (x) { byId[x.id] = x; });
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), meter = make('div', 'spr-meter'), bar = make('i'), say = make('div', 'wbs-say'), check = make('button', 'button', 'Check my sprint'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status'); check.type = again.type = 'button'; meter.setAttribute('aria-hidden', 'true');
  meter.append(bar); panel.append(count, meter, say, check, again);
  game.querySelector('.spr-list').after(panel);
  if (best) best.hidden = true;
  var total = function () { return items.reduce(function (n, x) { return n + (x.on ? x.pts : 0); }, 0); };
  var show = function () {
    var t = total();
    count.textContent = t + ' of ' + cap + ' points chosen';
    bar.style.width = Math.min(100, t / cap * 100) + '%';
    meter.classList.toggle('is-over', t > cap);
  };
  var clear = function () { say.textContent = ''; items.forEach(function (x) { x.li.classList.remove('is-missing', 'is-blocked'); }); };
  var list = function (head, lines) { say.textContent = ''; var p = make('p', '', head); say.append(p); if (lines.length) { var ul = make('ul'); lines.forEach(function (l) { ul.append(make('li', '', l)); }); say.append(ul); } };
  items.forEach(function (x) {
    x.b.addEventListener('click', function () {
      x.on = !x.on; x.b.setAttribute('aria-pressed', String(x.on)); x.b.textContent = x.on ? 'In the sprint' : 'Add to sprint';
      x.li.classList.toggle('is-in', x.on); clear(); show();
    });
  });
  check.addEventListener('click', function () {
    clear();
    var t = total(), on = items.filter(function (x) { return x.on; });
    if (!on.length) { list('Choose some stories first. Start with the ones the sprint goal needs.', []); return; }
    var blocked = on.filter(function (x) { return x.needs && !byId[x.needs].on; });
    var missing = items.filter(function (x) { return x.goal && !x.on; });
    blocked.forEach(function (x) { x.li.classList.add('is-blocked'); });
    missing.forEach(function (x) { x.li.classList.add('is-missing'); });
    if (blocked.length) { list('Some stories cannot start, because the story they need is not in the sprint:', blocked.map(function (x) { return 'Story ' + x.id + ' needs story ' + x.needs + '.'; })); return; }
    if (t > cap) { list(t + ' points is more than the ' + cap + ' the team can do. Something will not be finished. Take out the stories that do least for the sprint goal.', []); return; }
    if (missing.length) { list('It fits, but the sprint goal cannot be met without:', missing.map(function (x) { return 'Story ' + x.id + ': ' + x.name + '.'; })); return; }
    var free = cap - t;
    list(t + ' of ' + cap + ' points, and every story the goal needs is in. ' + (free >= 6 ? 'There are still ' + free + ' points free. Add the most valuable story that fits, or keep a few points for surprises.' : 'The ' + free + (free === 1 ? ' point' : ' points') + ' left are a small buffer for surprises. A good sprint.'), []);
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    items.forEach(function (x) { x.on = false; x.b.setAttribute('aria-pressed', 'false'); x.b.textContent = 'Add to sprint'; x.li.classList.remove('is-in'); });
    clear(); if (best) best.hidden = true; show(); items[0].b.focus({ preventScroll: true });
  });
  show();
})();

// Everyday 02: unblock the board
(function () {
  var game = document.querySelector('[data-kanban]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var best = game.querySelector('.fit-best');
  var cols = Array.from(game.querySelectorAll('.kb-col')).map(function (c) {
    return { el: c, list: c.querySelector('.kb-list'), name: c.querySelector('.kb-head b').textContent, limit: Number(c.dataset.limit) || 0, tag: c.querySelector('.kb-head span') };
  });
  var cards = [];
  cols.forEach(function (c, i) {
    Array.from(c.list.children).forEach(function (li) {
      var b = make('button', 'kb-move'); b.type = 'button'; li.append(b);
      cards.push({ li: li, b: b, id: li.dataset.id, home: i, col: i, urgent: li.dataset.urgent === '1', block: li.querySelector('.kb-blocked'), blocked: li.dataset.blocked === '1' });
    });
  });
  var panel = make('div', 'wbs-panel'), count = make('p', 'wbs-count'), say = make('div', 'wbs-say'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status'); again.type = 'button';
  panel.append(count, say, again);
  game.querySelector('.kb-board').after(panel);
  if (best) best.hidden = true;
  var moves = 0, won = false, freed = false, jumped = false;
  var inCol = function (i) { return cards.filter(function (x) { return x.col === i; }).length; };
  var urgentCard = cards.filter(function (x) { return x.urgent; })[0];
  var list = function (lines) { say.textContent = ''; say.append(make('p', '', lines[0])); if (lines.length > 1) { var ul = make('ul'); lines.slice(1).forEach(function (l) { ul.append(make('li', '', l)); }); say.append(ul); } };
  var show = function () {
    cols.forEach(function (c, i) {
      var n = inCol(i);
      c.tag.textContent = c.limit ? 'WIP ' + n + ' of ' + c.limit : n + (n === 1 ? ' card' : ' cards');
      c.el.classList.toggle('is-full', !!c.limit && n >= c.limit);
    });
    cards.forEach(function (x) {
      var last = x.col === cols.length - 1;
      x.b.hidden = last;
      x.b.classList.toggle('is-help', x.blocked);
      x.b.textContent = x.blocked ? 'Help unblock' : last ? '' : 'Move to ' + cols[x.col + 1].name;
      x.b.setAttribute('aria-label', x.blocked ? 'Help unblock card ' + x.id : last ? '' : 'Move card ' + x.id + ' to ' + cols[x.col + 1].name);
    });
    count.textContent = moves + (moves === 1 ? ' move' : ' moves');
  };
  var flash = function (c) { c.el.classList.add('is-stuck'); setTimeout(function () { c.el.classList.remove('is-stuck'); }, 1400); };
  cards.forEach(function (x) {
    x.b.addEventListener('click', function () {
      if (x.blocked) {
        x.blocked = false; freed = true; moves++; x.li.removeAttribute('data-blocked'); if (x.block) x.block.remove();
        list([x.id + ' is no longer blocked. You and the tester called the HR lead together, and HR checked the translation this morning. That is swarming: the team helps the stuck card instead of starting new work.']);
        show(); x.b.focus({ preventScroll: true }); return;
      }
      var from = cols[x.col], to = cols[x.col + 1], n = inCol(x.col + 1);
      if (to.limit && n >= to.limit) {
        flash(to);
        list([to.name + ' is full: ' + n + ' of ' + to.limit + '. Moving ' + x.id + ' there would break the WIP limit. Look further to the right: which card can leave ' + to.name + ' first?']);
        return;
      }
      to.list.append(x.li); x.col++; moves++;
      var msg;
      if (x.urgent && x.col === 1 && !won) {
        won = true;
        var lines = [x.id + ' is in progress after ' + moves + ' moves, and no WIP limit was broken.' + (moves === 3 ? ' That is the shortest way.' : '')];
        lines.push('You finished work before you started new work, reading the board from the right: Done, then Testing, then In progress. That is how a pull system works.');
        lines.push(freed ? 'You also helped unblock D. A blocked card that is left alone only gets older.' : 'One thing is left: D is still blocked. Use Help unblock to swarm on it.');
        if (jumped) lines.push('Next time, pull the urgent card before G or H. Urgent cards go first.');
        list(lines); if (best) best.hidden = false; show(); x.b.focus({ preventScroll: true }); return;
      }
      if (x.col === 1 && !x.urgent && urgentCard.col === 0) {
        jumped = true;
        msg = x.id + ' is now in progress, but ' + urgentCard.id + ' is still waiting, and ' + urgentCard.id + ' is urgent: plant staff cannot take their safety quiz. Urgent cards are pulled first.';
      } else {
        var room = from.limit && inCol(x.col - 1) < from.limit;
        msg = x.id + ' moves to ' + to.name + '.' + (room ? ' Now ' + from.name + ' has room for one more card.' : '');
      }
      list([msg]); show(); x.b.focus({ preventScroll: true });
    });
  });
  again.addEventListener('click', function () {
    cards.forEach(function (x) { x.col = x.home; cols[x.home].list.append(x.li); });
    cards.forEach(function (x) { if (x.block) { x.blocked = true; x.li.setAttribute('data-blocked', '1'); x.li.insertBefore(x.block, x.b); } });
    moves = 0; won = freed = jumped = false; say.textContent = ''; cols.forEach(function (c) { c.el.classList.remove('is-stuck'); }); if (best) best.hidden = true;
    show(); cards[0].b.focus({ preventScroll: true });
  });
  show();
})();

// Everyday 03: balance the team
(function () {
  var game = document.querySelector('[data-balance]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var best = game.querySelector('.fit-best');
  var people = Array.from(game.querySelectorAll('.bal-people > li')).map(function (li) {
    var load = make('span', 'bal-load'), meter = make('span', 'bal-meter'), bar = make('i');
    meter.setAttribute('aria-hidden', 'true'); meter.append(bar); li.append(load, meter);
    return { li: li, key: li.dataset.person, cap: Number(li.dataset.cap), name: li.querySelector('b').textContent, load: load, bar: bar };
  });
  var byKey = {}; people.forEach(function (x) { byKey[x.key] = x; });
  var tasks = Array.from(game.querySelectorAll('.bal-list > li')).map(function (li) {
    var t = { li: li, id: li.dataset.id, hours: Number(li.dataset.hours), crit: li.dataset.crit === '1', name: li.dataset.name, home: li.dataset.now, at: li.dataset.now, picks: [] };
    var now = li.querySelector('.bal-now'); if (now) now.hidden = true;
    var row = make('div', 'bal-choices'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Who does task ' + t.id);
    li.dataset.can.split(' ').concat('later').forEach(function (k) {
      var b = make('button', 'bal-pick', k === 'later' ? 'Week after' : byKey[k].name); b.type = 'button'; b.dataset.k = k;
      b.addEventListener('click', function () { t.at = k; clear(); show(); });
      t.picks.push(b); row.append(b);
    });
    li.append(row);
    return t;
  });
  var panel = make('div', 'wbs-panel'), say = make('div', 'wbs-say'), check = make('button', 'button', 'Check my plan'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status'); check.type = again.type = 'button';
  panel.append(say, check, again);
  game.querySelector('.bal-list').after(panel);
  if (best) best.hidden = true;
  var loadOf = function (k) { return tasks.reduce(function (n, t) { return n + (t.at === k ? t.hours : 0); }, 0); };
  var show = function () {
    people.forEach(function (x) {
      var n = loadOf(x.key);
      x.load.textContent = n + ' of ' + x.cap + ' hours planned';
      x.bar.style.width = Math.min(100, n / x.cap * 100) + '%';
      x.li.classList.toggle('is-over', n > x.cap); x.li.classList.toggle('is-full', n === x.cap);
    });
    tasks.forEach(function (t) { t.picks.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.k === t.at)); }); });
  };
  var clear = function () { say.textContent = ''; tasks.forEach(function (t) { t.li.classList.remove('is-over', 'is-late'); }); };
  var list = function (head, lines) { say.textContent = ''; say.append(make('p', '', head)); if (lines.length) { var ul = make('ul'); lines.forEach(function (l) { ul.append(make('li', '', l)); }); say.append(ul); } };
  var join = function (a) { return a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]; };
  check.addEventListener('click', function () {
    clear();
    var over = people.filter(function (x) { return loadOf(x.key) > x.cap; });
    if (over.length) {
      tasks.forEach(function (t) { if (over.some(function (x) { return x.key === t.at; })) t.li.classList.add('is-over'); });
      list('Someone is over capacity. Something will slip, or they will work late every day:', over.map(function (x) { return x.name + ': ' + loadOf(x.key) + ' of ' + x.cap + ' hours.'; }).concat('Look for a person with the same skill and free hours, or a task that can wait.'));
      return;
    }
    var late = tasks.filter(function (t) { return t.crit && t.at === 'later'; });
    if (late.length) {
      late.forEach(function (t) { t.li.classList.add('is-late'); });
      list('Nobody is over capacity, but go-live moves. These tasks are on the critical path, so moving them moves the end date:', late.map(function (t) { return 'Task ' + t.id + ': ' + t.name + '.'; }).concat('That is resource leveling. Do it only if the sponsor agrees. Is there another person with the same skill?'));
      return;
    }
    var lines = [], moved = tasks.filter(function (t) { return t.at === 'later'; });
    var full = people.filter(function (x) { return loadOf(x.key) === x.cap; }).map(function (x) { return x.name; });
    if (moved.length) lines.push('You moved ' + (moved.length === 1 ? 'one task' : moved.length + ' tasks') + ' that can wait to the week after, inside the float. That is resource smoothing: the end date does not move.');
    if (full.length) lines.push(join(full) + (full.length === 1 ? ' is' : ' are') + ' at 100%. There is no room for surprises: watch them closely, and keep a small task ready to move.');
    list('Everyone is within capacity, and go-live holds.', lines);
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    tasks.forEach(function (t) { t.at = t.home; }); clear(); if (best) best.hidden = true; show(); tasks[0].picks[0].focus({ preventScroll: true });
  });
  show();
})();

// Everyday 04: watch, chase or escalate
(function () {
  var game = document.querySelector('[data-triage]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var names = { watch: 'Watch', chase: 'Chase now', escalate: 'Escalate' };
  var best = game.querySelector('.fit-best');
  var items = Array.from(game.querySelectorAll('.tri-list > li')).map(function (li) {
    var x = { li: li, id: li.dataset.id, answer: li.dataset.answer, why: li.dataset.why, pick: '', picks: [], note: make('p', 'tri-why') };
    var row = make('div', 'tri-choices'); row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Action for dependency ' + x.id);
    Object.keys(names).forEach(function (k) {
      var b = make('button', 'tri-pick', names[k]); b.type = 'button'; b.dataset.k = k; b.setAttribute('aria-pressed', 'false');
      b.addEventListener('click', function () { x.pick = k; x.picks.forEach(function (p) { p.setAttribute('aria-pressed', String(p.dataset.k === k)); }); x.li.classList.remove('is-right', 'is-wrong'); x.note.remove(); say.textContent = ''; });
      x.picks.push(b); row.append(b);
    });
    li.append(row);
    return x;
  });
  var panel = make('div', 'wbs-panel'), say = make('div', 'wbs-say'), check = make('button', 'button', 'Check my calls'), again = make('button', 'button', 'Start again');
  say.setAttribute('role', 'status'); check.type = again.type = 'button';
  panel.append(say, check, again);
  game.querySelector('.tri-list').after(panel);
  if (best) best.hidden = true;
  check.addEventListener('click', function () {
    var open = items.filter(function (x) { return !x.pick; });
    if (open.length) { say.textContent = ''; say.append(make('p', '', 'Choose an action for every dependency first. Still open: ' + open.map(function (x) { return x.id; }).join(', ') + '.')); return; }
    var right = 0;
    items.forEach(function (x) {
      var ok = x.pick === x.answer; if (ok) right++;
      x.li.classList.toggle('is-right', ok); x.li.classList.toggle('is-wrong', !ok);
      x.note.textContent = ''; x.note.append(make('b', '', ok ? 'Right: ' + names[x.answer] + '.' : 'Better: ' + names[x.answer] + '.'), document.createTextNode(x.why));
      x.li.append(x.note);
    });
    var over = items.filter(function (x) { return x.pick === 'escalate' && x.answer !== 'escalate'; }).length;
    var under = items.filter(function (x) { return x.answer === 'escalate' && x.pick !== 'escalate'; }).length;
    var lines = [right + ' of ' + items.length + ' right.'];
    if (right === items.length) lines.push('Every call is right. You spent your energy where the launch was at risk, and left the confirmed ones alone.');
    if (under) lines.push('Escalating late is the costlier mistake: by the time everyone agrees it is a problem, the date has gone.');
    if (over) lines.push('Escalating what is confirmed and on track uses up goodwill. Keep escalation for what you cannot solve yourself in time.');
    say.textContent = ''; lines.forEach(function (l) { say.append(make('p', '', l)); });
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    items.forEach(function (x) { x.pick = ''; x.picks.forEach(function (p) { p.setAttribute('aria-pressed', 'false'); }); x.li.classList.remove('is-right', 'is-wrong'); x.note.remove(); });
    say.textContent = ''; if (best) best.hidden = true; items[0].picks[0].focus({ preventScroll: true });
  });
})();
// Everyday 05: build the escalation email
(function () {
  var game = document.querySelector('[data-escmail]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var best = game.querySelector('.fit-best');
  var slots = Array.from(game.querySelectorAll('.esc-slots > li')).map(function (li, n) {
    var x = { li: li, name: li.dataset.slot, pick: null, opts: [], note: make('p', 'tri-why') };
    var ul = li.querySelector('.esc-opts'); ul.classList.add('is-live'); ul.setAttribute('role', 'group'); ul.setAttribute('aria-label', 'Choose the ' + x.name.toLowerCase());
    Array.from(ul.children).forEach(function (o) {
      var b = make('button', 'esc-opt'); b.type = 'button'; b.textContent = o.textContent; b.setAttribute('aria-pressed', 'false');
      var opt = { b: b, kind: o.dataset.kind, why: o.dataset.why, text: o.textContent };
      b.addEventListener('click', function () { x.pick = opt; x.opts.forEach(function (p) { p.b.setAttribute('aria-pressed', String(p === opt)); }); x.li.classList.remove('is-right', 'is-wrong'); x.note.remove(); say.textContent = ''; preview.hidden = true; });
      o.textContent = ''; o.append(b); x.opts.push(opt);
    });
    x.good = x.opts.filter(function (p) { return p.kind === 'good'; })[0];
    return x;
  });
  var panel = make('div', 'wbs-panel'), say = make('div', 'wbs-say'), check = make('button', 'button', 'Check my email'), again = make('button', 'button', 'Start again');
  var preview = make('div', 'esc-preview'); preview.hidden = true; preview.setAttribute('aria-label', 'Your email');
  say.setAttribute('role', 'status'); check.type = again.type = 'button';
  panel.append(say, check, again);
  game.querySelector('.esc-slots').after(panel, preview);
  if (best) best.hidden = true;
  check.addEventListener('click', function () {
    var open = slots.filter(function (x) { return !x.pick; });
    if (open.length) { say.textContent = ''; preview.hidden = true; say.append(make('p', '', 'Choose a sentence for every part first. Still open: ' + open.map(function (x) { return x.name.toLowerCase(); }).join(', ') + '.')); return; }
    var right = 0;
    slots.forEach(function (x) {
      var ok = x.pick.kind === 'good'; if (ok) right++;
      x.li.classList.toggle('is-right', ok); x.li.classList.toggle('is-wrong', !ok);
      x.note.textContent = '';
      if (ok) x.note.append(make('b', '', 'Right.'), document.createTextNode(x.pick.why));
      else x.note.append(make('b', '', 'Better: \u201c' + x.good.text + '\u201d'), document.createTextNode(x.pick.why));
      x.li.append(x.note);
    });
    preview.textContent = '';
    preview.append(make('p', 'esc-pv-head', 'To: Vendor delivery head'), make('p', 'esc-pv-head', 'Subject: ' + slots[0].pick.text));
    slots.slice(1).forEach(function (x) { preview.append(make('p', x.pick.kind === 'good' ? '' : 'is-weak', x.pick.text)); });
    preview.append(make('p', '', 'Project Manager, ERP move to the cloud'));
    preview.hidden = false;
    var vague = slots.filter(function (x) { return x.pick.kind === 'vague'; }).length, blame = slots.filter(function (x) { return x.pick.kind === 'blame'; }).length;
    var lines = [right + ' of ' + slots.length + ' parts are strong. Your email is shown below, with the weak sentences marked.'];
    if (right === slots.length) lines.push('A clear ask, a date, the impact, the facts and a next step. The delivery head can act after one read.');
    if (vague) lines.push(vague === 1 ? 'One sentence is vague. Vague emails are polite, but they wait at the bottom of the inbox.' : vague + ' sentences are vague. Vague emails are polite, but they wait at the bottom of the inbox.');
    if (blame) lines.push(blame === 1 ? 'One sentence blames or threatens. It makes the reader defend their team instead of solving your problem.' : blame + ' sentences blame or threaten. They make the reader defend their team instead of solving your problem.');
    say.textContent = ''; lines.forEach(function (l) { say.append(make('p', '', l)); });
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    slots.forEach(function (x) { x.pick = null; x.opts.forEach(function (p) { p.b.setAttribute('aria-pressed', 'false'); }); x.li.classList.remove('is-right', 'is-wrong'); x.note.remove(); });
    say.textContent = ''; preview.hidden = true; if (best) best.hidden = true; slots[0].opts[0].b.focus({ preventScroll: true });
  });
})();
// Everyday 06: fit it on one page
(function () {
  var game = document.querySelector('[data-onepage]');
  if (!game) return;
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var slots = Number(game.dataset.slots) || 6, best = game.querySelector('.fit-best'), list = game.querySelector('.dash-items');
  list.classList.add('is-live');
  var items = Array.from(list.children).map(function (li) {
    var x = { li: li, good: li.dataset.kind === 'good', why: li.dataset.why, on: false, note: make('p', 'tri-why') };
    x.b = make('button', 'dash-pick'); x.b.type = 'button'; x.b.textContent = li.textContent; x.b.setAttribute('aria-pressed', 'false');
    li.textContent = ''; li.append(x.b);
    x.b.addEventListener('click', function () {
      if (!x.on && used() >= slots) { say.textContent = ''; say.append(make('p', '', 'The page is full. Remove one item before you add another.')); return; }
      x.on = !x.on; x.b.setAttribute('aria-pressed', String(x.on)); clear(); count();
    });
    return x;
  });
  var used = function () { return items.filter(function (x) { return x.on; }).length; };
  var panel = make('div', 'wbs-panel'), counter = make('p', 'dash-count'), say = make('div', 'wbs-say'), check = make('button', 'button', 'Check my page'), again = make('button', 'button', 'Start again');
  counter.setAttribute('aria-live', 'polite'); say.setAttribute('role', 'status'); check.type = again.type = 'button';
  panel.append(counter, say, check, again); list.after(panel);
  var count = function () { counter.textContent = used() + ' of ' + slots + ' places on the page used.'; };
  var clear = function () { say.textContent = ''; items.forEach(function (x) { x.li.classList.remove('is-right', 'is-wrong', 'is-missed'); x.note.textContent = ''; x.note.remove(); }); };
  count(); if (best) best.hidden = true;
  check.addEventListener('click', function () {
    clear();
    if (used() < slots) { say.append(make('p', '', 'Choose ' + slots + ' items first. You have chosen ' + used() + '.')); return; }
    var right = 0;
    items.forEach(function (x) {
      if (x.on && x.good) { right++; x.li.classList.add('is-right'); x.note.append(make('b', '', 'Belongs. '), document.createTextNode(x.why)); }
      else if (x.on) { x.li.classList.add('is-wrong'); x.note.append(make('b', '', 'Leave it off. '), document.createTextNode(x.why)); }
      else if (x.good) { x.li.classList.add('is-missed'); x.note.append(make('b', '', 'Missed. '), document.createTextNode(x.why)); }
      else return;
      x.li.append(x.note);
    });
    var lines = [right + ' of ' + slots + ' of your choices belong on the page.'];
    lines.push(right === slots ? 'A page the committee can read in one minute: the headline, the five measures, milestones, money, the top risks and the decision.' : 'Each item you leave off makes room for one that helps the committee decide. Detail is not wrong: it just lives in the plan, the tracker or the RAID log.');
    lines.forEach(function (l) { say.append(make('p', '', l)); });
    if (best) best.hidden = false;
  });
  again.addEventListener('click', function () {
    items.forEach(function (x) { x.on = false; x.b.setAttribute('aria-pressed', 'false'); }); clear(); count(); if (best) best.hidden = true; items[0].b.focus({ preventScroll: true });
  });
})();

// AI and Automation 01: build the prompt, and copy a prompt
(function () {
  var make = function (tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  var copyText = function (text, button) {
    var done = function () { var old = button.textContent; button.textContent = 'Copied'; setTimeout(function () { button.textContent = old; }, 1600); };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, function () { button.textContent = 'Select the text and copy it'; }); return; }
    var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'absolute'; t.style.left = '-9999px'; document.body.append(t); t.select();
    try { document.execCommand('copy'); done(); } catch (e) { button.textContent = 'Select the text and copy it'; } t.remove();
  };
  document.querySelectorAll('pre[data-copy]').forEach(function (pre) {
    var b = make('button', 'button ai-copy', 'Copy prompt'); b.type = 'button';
    b.addEventListener('click', function () { copyText(pre.textContent, b); });
    pre.after(b);
  });
  var game = document.querySelector('[data-aiprompt]');
  if (!game) return;
  var list = game.querySelector('.ai-parts'), best = game.querySelector('.fit-best'), start = game.querySelector('.ai-start q');
  var base = start ? start.textContent : 'Write a status report.';
  list.classList.add('is-live');
  var parts = Array.from(list.children).map(function (li) {
    var x = { li: li, name: li.querySelector('b').textContent, text: li.querySelector('span').textContent, on: false };
    x.b = make('button', 'ai-pick', '+ ' + x.name); x.b.type = 'button'; x.b.setAttribute('aria-pressed', 'false');
    li.textContent = ''; li.append(x.b);
    x.b.addEventListener('click', function () { x.on = !x.on; x.b.setAttribute('aria-pressed', String(x.on)); x.b.textContent = (x.on ? '\u2713 ' : '+ ') + x.name; show(); });
    return x;
  });
  var screen = make('div', 'ai-screen'), label = make('p', 'ai-screen-label', 'What the AI is told'), text = make('p', 'ai-screen-text');
  var meter = make('div', 'ai-meter'), say = make('p', 'ai-meter-say'), panel = make('div', 'wbs-panel');
  parts.forEach(function () { meter.append(make('span')); });
  say.setAttribute('aria-live', 'polite');
  var copy = make('button', 'button', 'Copy this prompt'), again = make('button', 'button', 'Start again'); copy.type = again.type = 'button';
  screen.append(label, text); panel.append(meter, say, copy, again); list.after(screen, panel);
  var lines = ['Vague. The AI will guess the project, the reader and the facts.', 'Better, but the AI is still guessing most of it.', 'Better, but the AI is still guessing most of it.', 'Good. Add the rest, so it stops guessing.', 'Almost. One part is still missing.', 'Ready. The AI knows who it helps, the facts, the job, the shape and what not to do.'];
  var show = function () {
    var on = parts.filter(function (x) { return x.on; });
    text.textContent = '';
    if (!on.length) { text.textContent = base; }
    on.forEach(function (x, i) { if (i) text.append(' '); var m = make('mark', '', x.text); m.title = x.name; text.append(m); });
    Array.from(meter.children).forEach(function (s, i) { s.classList.toggle('on', i < on.length); });
    say.textContent = on.length + ' of 5 parts. ' + lines[on.length];
    copy.hidden = on.length < 5; if (best) best.hidden = on.length < 5;
  };
  copy.addEventListener('click', function () { copyText(text.textContent, copy); });
  again.addEventListener('click', function () { parts.forEach(function (x) { x.on = false; x.b.setAttribute('aria-pressed', 'false'); x.b.textContent = '+ ' + x.name; }); show(); parts[0].b.focus({ preventScroll: true }); });
  show();
})();

// AI and Automation 02: spot the mistakes in an AI-made action list
(function () {
  document.querySelectorAll('[data-ai2spot]').forEach(function (box) {
    var items = Array.prototype.slice.call(box.querySelectorAll('.ai2-rows > li'));
    var total = items.filter(function (li) { return li.hasAttribute('data-wrong'); }).length;
    box.classList.add('is-live');
    var buttons = items.map(function (li) {
      var row = li.querySelector('.ai2-row');
      var b = document.createElement('button'); b.type = 'button'; b.className = 'ai2-row-btn'; b.setAttribute('aria-pressed', 'false');
      b.innerHTML = row.innerHTML; row.replaceWith(b);
      b.addEventListener('click', function () { if (box.classList.contains('is-done')) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); });
      return b;
    });
    var bar = document.createElement('div'); bar.className = 'ai2-bar';
    var check = document.createElement('button'); check.type = 'button'; check.className = 'button'; check.textContent = 'Check my answer';
    var again = document.createElement('button'); again.type = 'button'; again.className = 'button'; again.textContent = 'Start again'; again.hidden = true;
    var score = document.createElement('p'); score.className = 'ai2-score'; score.setAttribute('aria-live', 'polite');
    bar.append(check, again, score);
    box.querySelector('.ai2-rows').after(bar);
    check.addEventListener('click', function () {
      var caught = 0, falses = 0;
      items.forEach(function (li, i) {
        var wrong = li.hasAttribute('data-wrong'), picked = buttons[i].getAttribute('aria-pressed') === 'true';
        var m = document.createElement('span'); m.className = 'ai2-mark';
        if (wrong && picked) { caught++; m.classList.add('ai2-caught'); m.textContent = 'Caught'; }
        else if (wrong) { m.classList.add('ai2-missed'); m.textContent = 'Missed'; }
        else if (picked) { falses++; m.classList.add('ai2-false'); m.textContent = 'This one is fine'; }
        else { m.classList.add('ai2-ok'); m.textContent = 'Fine'; }
        buttons[i].append(m);
      });
      box.classList.add('is-done');
      score.textContent = 'You caught ' + caught + ' of ' + total + ' mistakes' + (falses ? ', and marked ' + falses + ' correct line' + (falses > 1 ? 's' : '') + ' as wrong.' : '.') + (caught === total && !falses ? ' Well checked.' : ' Read the reasons below each line.');
      check.hidden = true; again.hidden = false; again.focus();
    });
    again.addEventListener('click', function () {
      box.classList.remove('is-done');
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); var m = b.querySelector('.ai2-mark'); if (m) m.remove(); });
      score.textContent = ''; again.hidden = true; check.hidden = false; buttons[0].focus();
    });
  });
  // Videos: the thumbnail is a link to YouTube. On the website, a click plays the video in the page instead.
  document.querySelectorAll('[data-yt]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (location.protocol === 'file:') return;
      e.preventDefault();
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + a.dataset.yt + '?autoplay=1&rel=0';
      f.title = a.dataset.title;
      f.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      var box = document.createElement('div');
      box.className = 'video-frame';
      box.appendChild(f);
      a.replaceWith(box);
      f.focus();
    });
  });
})();
