/* Mini-games. No timers: she can think as long as she likes. */
(function (HT) {
  const { esc, rnd, pick, shuffle } = HT;
  const frame = (root, title, how, body) => {
    root.innerHTML = `<section class="stack"><div class="row spread"><h1>${title}</h1><a class="btn quiet" href="#/games">All games</a></div><div class="card"><p data-how>${how}</p><div data-body>${body || ''}</div><div class="say" data-say role="status" hidden></div><div><button type="button" class="btn" data-next hidden>Next</button></div></div></section>`;
    const $ = (s) => root.querySelector(s);
    return { how: $('[data-how]'), body: $('[data-body]'), next: $('[data-next]'), say: (t, good) => { const s = $('[data-say]'); s.hidden = !t; s.innerHTML = t ? HT.buddy() + `<div>${esc(t)}</div>` : ''; if (good) HT.sound('good'); s.className = 'say' + (good ? ' good' : ''); } };
  };
  const win = (ui, text, again, stars) => {
    HT.state().stars += stars; HT.save();
    ui.say(`${text} You earned ${stars} stars. ⭐`, true); HT.sound('win'); HT.confetti(); ui.next.hidden = false; ui.next.textContent = 'Play again'; ui.next.onclick = again; ui.next.focus();
  };

  const bubbles = (root) => {
    const ui = frame(root, 'Bubble pop', ''); let round = 0;
    const expr = (n) => { const k = rnd(0, 2);
      if (k === 0) { const a = rnd(1, n - 1); return `${a} + ${n - a}`; }
      if (k === 1) { const b = rnd(1, 20 - n > 0 ? Math.min(9, 20 - n) : 1); return `${n + b} − ${b}`; }
      const f = [2, 3, 4, 5].filter((x) => n % x === 0 && n / x > 1); if (!f.length) return `${n - 1} + 1`; const x = pick(f); return `${x} × ${n / x}`; };
    const start = () => {
      round++; const target = rnd(6, 18), good = new Set(), bad = new Map();
      while (good.size < 4) good.add(expr(target));
      while (bad.size < 4) { const n = target + pick([-3, -2, -1, 1, 2]); bad.set(expr(n), n); }
      const all = shuffle([...good].map((e) => [e, target]).concat([...bad]));
      ui.how.innerHTML = `Round ${round} of 5. Pop the 4 bubbles that make <b style="font-size:1.7rem">${target}</b>.`; ui.say(''); ui.next.hidden = true; let left = 4;
      ui.body.innerHTML = `<div class="bubbles">${all.map(([e]) => `<button type="button" class="bubble">${e}</button>`).join('')}</div>`;
      ui.body.querySelectorAll('button').forEach((b, i) => { b.onclick = () => {
        b.disabled = true;
        if (all[i][1] !== target) { b.classList.add('no'); b.textContent = `${all[i][0]} = ${all[i][1]}`; return; }
        b.classList.add('pop'); HT.sound('pop'); if (--left) return;
        ui.body.querySelectorAll('button').forEach((x) => { x.disabled = true; });
        if (round >= 5) return win(ui, 'You popped them all!', () => bubbles(root), 5);
        ui.say(`All four make ${target}!`, true); ui.next.hidden = false; ui.next.textContent = 'Next round'; ui.next.onclick = start; ui.next.focus();
      }; });
    };
    start();
  };

  const garden = (root) => {
    const ui = frame(root, 'Array garden', ''); let round = 0;
    const totals = shuffle([6, 8, 10, 12, 15, 16, 18, 20, 24]);
    const start = () => {
      const goal = totals[round++]; let r = 0, c = 0;
      ui.how.innerHTML = `Garden ${round} of 5. Plant exactly <b style="font-size:1.5rem">${goal}</b> flowers in equal rows. Tap a square, and flowers fill from the top left corner to there.`;
      ui.say(''); ui.next.hidden = false; ui.next.textContent = 'Check my garden';
      ui.body.innerHTML = `<div class="garden">${Array.from({ length: 48 }, (_, i) => `<button type="button" aria-label="Row ${Math.floor(i / 8) + 1}, column ${i % 8 + 1}"></button>`).join('')}</div>`;
      const cells = ui.body.querySelectorAll('button');
      cells.forEach((b, i) => { b.onclick = () => { r = Math.floor(i / 8) + 1; c = i % 8 + 1; ui.say(`${r} ${r === 1 ? 'row' : 'rows'} of ${c}`); cells.forEach((x, k) => { const on = Math.floor(k / 8) < r && k % 8 < c; x.classList.toggle('on', on); x.textContent = on ? '🌼' : ''; }); }; });
      ui.next.onclick = () => {
        if (!r) return ui.say('Tap a square to start planting.');
        if (r * c !== goal) return ui.say(`${r} × ${c} = ${r * c}. You need ${goal}, so try ${r * c < goal ? 'a bigger' : 'a smaller'} garden.`);
        cells.forEach((x) => { x.disabled = true; });
        const fact = `${r} × ${c} = ${goal}. That is ${Array(r).fill(c).join(' + ')}.`;
        if (round >= 5) return win(ui, fact + ' Your gardens are full!', () => garden(root), 5);
        ui.say(fact, true); ui.next.textContent = 'Next garden'; ui.next.onclick = start; ui.next.focus();
      };
    };
    start();
  };

  const decks = {
    'Now and yesterday': [['go', 'went'], ['eat', 'ate'], ['see', 'saw'], ['buy', 'bought'], ['run', 'ran'], ['make', 'made'], ['have', 'had'], ['write', 'wrote'], ['swim', 'swam'], ['give', 'gave'], ['take', 'took'], ['drink', 'drank']],
    'One and many': [['child', 'children'], ['foot', 'feet'], ['mouse', 'mice'], ['tooth', 'teeth'], ['baby', 'babies'], ['box', 'boxes'], ['leaf', 'leaves'], ['man', 'men'], ['bus', 'buses'], ['goose', 'geese']],
    'Contractions': [['do not', 'don\'t'], ['will not', 'won\'t'], ['they are', 'they\'re'], ['it is', 'it\'s'], ['I am', 'I\'m'], ['we have', 'we\'ve'], ['cannot', 'can\'t'], ['she will', 'she\'ll']],
    'Opposites': [['heavy', 'light'], ['early', 'late'], ['noisy', 'quiet'], ['brave', 'afraid'], ['wide', 'narrow'], ['smooth', 'rough'], ['ancient', 'modern'], ['arrive', 'leave']]
  };
  const memory = (root) => {
    const name = pick(Object.keys(decks)), pairs = shuffle(decks[name]).slice(0, 6);
    const ui = frame(root, 'Word pairs', `<b>${name}.</b> Turn over two cards. Find the words that go together, like <b>${esc(pairs[0][0])}</b> and <b>${esc(pairs[0][1])}</b>.`);
    const cards = shuffle(pairs.flatMap((p, i) => p.map((w) => ({ w, i })))); let open = [], left = 6;
    ui.body.innerHTML = `<div class="memory">${cards.map(() => '<button type="button" aria-label="Hidden card">?</button>').join('')}</div>`;
    const els = [...ui.body.querySelectorAll('button')];
    const hide = () => { open.forEach((k) => { els[k].className = ''; els[k].textContent = '?'; els[k].setAttribute('aria-label', 'Hidden card'); }); open = []; };
    els.forEach((b, k) => { b.onclick = () => {
      if (open.length === 2) hide(); if (b.className) return;
      b.className = 'up'; b.textContent = cards[k].w; b.removeAttribute('aria-label'); open.push(k);
      if (open.length < 2) return;
      if (cards[open[0]].i === cards[open[1]].i) { open.forEach((x) => { els[x].className = 'done'; }); HT.sound('good'); open = []; if (!--left) win(ui, 'You found every pair!', () => memory(root), 3); }
    }; });
  };

  const train = (root) => {
    const from = ['h-sent', 'e-sent'].flatMap((id) => HT.questions(HT.byId(id), 20)).filter((q) => q.t === 'order');
    HT.runQuiz(root, shuffle(from).slice(0, 6), { title: 'Sentence train', onDone: (r, n) => HT.done(root, 'The train is ready to go!', r, n, '#/games', 'All games') });
  };
  HT.gameKit = { frame, win };
  HT.games = [
    { id: 'bubbles', title: 'Bubble pop', icon: '🫧', what: 'Math facts', run: bubbles },
    { id: 'garden', title: 'Array garden', icon: '🌼', what: 'Multiplication', run: garden },
    { id: 'memory', title: 'Word pairs', icon: '🃏', what: 'English words', run: memory },
    { id: 'train', title: 'Sentence train', icon: '🚂', what: 'Building sentences', run: train }];
})(window.HT);
