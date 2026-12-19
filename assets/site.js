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
