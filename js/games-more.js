/* More mini-games, using the shared frame from games.js. */
(function (HT) {
  const { esc, rnd, pick, shuffle } = HT, { frame, win } = HT.gameKit;
  /* Moves to the next round, or ends the game after the last one. */
  const advance = (ui, text, round, total, start, again) => {
    if (round >= total) return win(ui, text, again, 5);
    ui.say(text, true); ui.next.hidden = false; ui.next.textContent = 'Next round'; ui.next.onclick = start; ui.next.focus();
  };
  const lock = (ui) => ui.body.querySelectorAll('button').forEach((b) => { b.disabled = true; });

  /* Sort it: each set lists its boxes and what belongs in them. */
  const SORTS = [
    { title: 'A or an?', bins: { a: ['banana', 'uniform', 'dog', 'yellow hat', 'book', 'unicorn'], an: ['apple', 'egg', 'hour', 'umbrella', 'orange', 'old boat'] } },
    { title: 'Every day or right now?', bins: { 'Every day': ['He walks to school.', 'I brush my teeth.', 'They play chess.', 'She drinks milk.'], 'Right now': ['He is walking to school.', 'I am brushing my teeth.', 'They are playing chess.', 'She is drinking milk.'] } },
    { title: 'In, on or at?', bins: { in: ['December', 'summer', 'the morning'], on: ['Monday', '2nd October', 'Friday'], at: ['eight o\'clock', 'night', 'half past six'] } },
    { title: 'Can you count it?', bins: { 'Use "many"': ['apples', 'children', 'pencils', 'buses', 'mice'], 'Use "much"': ['water', 'rice', 'milk', 'bread', 'sand'] } },
    { title: 'Simile or alliteration?', bins: { Simile: ['as brave as a lion', 'quiet like a mouse', 'as light as a feather', 'swims like a fish'], Alliteration: ['busy brown beavers', 'seven silly seals', 'tiny tired turtles', 'five funny foxes'] } },
    { title: 'Who does what in nature?', bins: { 'Producer (makes food)': ['grass', 'cedar tree', 'fern', 'algae'], 'Consumer (eats food)': ['heron', 'bear', 'rabbit', 'salmon'], 'Decomposer (breaks things down)': ['mushroom', 'mould', 'bacteria'] } },
    { title: 'Is it matter?', bins: { Matter: ['air', 'juice', 'sand', 'a feather', 'ice'], 'Not matter': ['a dream', 'a shadow', 'light', 'an idea', 'a wish'] } }];
  const sort = (root) => {
    const ui = frame(root, 'Sort it', ''), sets = shuffle(SORTS).slice(0, 3); let round = 0;
    const start = () => {
      const set = sets[round++], bins = Object.keys(set.bins);
      const items = shuffle(bins.flatMap((b) => shuffle(set.bins[b]).slice(0, bins.length > 2 ? 2 : 3).map((w) => [w, b])));
      let i = 0;
      const show = () => {
        ui.how.innerHTML = `Round ${round} of 3: <b>${esc(set.title)}</b> Tap the box where it belongs.`; ui.next.hidden = true;
        ui.body.innerHTML = `<div class="stack"><div class="q" data-item>${esc(items[i][0])}</div><div class="bins">${bins.map((b) => `<button type="button" class="bin" data-bin="${esc(b)}"><b>${esc(b)}</b>${items.slice(0, i).filter((x) => x[1] === b).map((x) => `<span>${esc(x[0])}</span>`).join('')}</button>`).join('')}</div></div>`;
        ui.body.querySelectorAll('.bin').forEach((el, k) => { el.onclick = () => {
          if (bins[k] !== items[i][1]) { el.disabled = true; return ui.say('Not that box. Try another one.'); }
          i++; ui.say('Yes!', true);
          if (i < items.length) return show();
          ui.body.innerHTML = `<div class="bins">${bins.map((b) => `<div class="bin"><b>${esc(b)}</b>${items.filter((x) => x[1] === b).map((x) => `<span>${esc(x[0])}</span>`).join('')}</div>`).join('')}</div>`;
          advance(ui, 'Everything is in the right box!', round, 3, start, () => sort(root));
        }; });
      };
      ui.say(''); show();
    };
    start();
  };

  const SPELL = [['More than one child', 'children'], ['More than one mouse', 'mice'], ['More than one leaf', 'leaves'], ['More than one baby', 'babies'], ['Yesterday I ▢ a kite. (buy)', 'bought'], ['Yesterday she ▢ a letter. (write)', 'wrote'], ['Last week we ▢ in the sea. (swim)', 'swam'], ['Last night he ▢ his soup. (drink)', 'drank'], ['Not happy', 'unhappy'], ['Full of joy', 'joyful'], ['Without fear', 'fearless'], ['Write again', 'rewrite'], ['A person who teaches', 'teacher'], ['The opposite of noisy', 'quiet'], ['The day after Tuesday', 'wednesday'], ['The month after January', 'february'], ['The season when leaves fall', 'autumn'], ['A tool that keeps you dry in the rain', 'umbrella'], ['Your mother\'s or father\'s sister', 'aunt'], ['The number after seven', 'eight'], ['The place where you borrow books', 'library'], ['The meal you eat in the morning', 'breakfast'], ['A place where a river meets the sea and drops its sand', 'delta'], ['The problem in a story', 'conflict']];
  const spell = (root) => {
    const ui = frame(root, 'Spell it', ''), list = shuffle(SPELL).slice(0, 5); let round = 0;
    const start = () => {
      const [clue, word] = list[round++], cap = /day$|ary$/.test(word) && word !== 'library';
      const tiles = shuffle([...word].concat(shuffle([...'aeioustrnl'].filter((c) => !word.includes(c))).slice(0, 2)).map((c, k) => ({ c, k })));
      let made = [], tries = 0;
      ui.how.innerHTML = `Word ${round} of 5. Tap letters to spell the answer. Two letters are extra!<br><span class="q" data-clue>${esc(clue)}</span>`; ui.say('');
      const paint = () => {
        const b = (x) => `<button type="button" class="word" data-k="${x.k}">${x.c}</button>`;
        ui.body.innerHTML = `<div class="stack"><div class="words line" aria-label="Your word">${made.map(b).join('')}</div><div class="words" aria-label="Letters to use">${tiles.filter((x) => !made.includes(x)).map(b).join('')}</div></div>`;
        ui.body.querySelectorAll('.word').forEach((el) => { el.onclick = () => { const x = tiles.find((y) => y.k === Number(el.dataset.k)); made = made.includes(x) ? made.filter((y) => y !== x) : made.concat(x); paint(); }; });
        ui.next.disabled = !made.length;
      };
      ui.next.hidden = false; ui.next.textContent = 'Check'; paint();
      ui.next.onclick = () => {
        const shown = cap ? word[0].toUpperCase() + word.slice(1) : word;
        if (made.map((x) => x.c).join('') === word) { lock(ui); return advance(ui, `Yes! ${shown}.${cap ? ' Remember its capital letter when you write it.' : ''}`, round, 5, start, () => spell(root)); }
        tries++;
        ui.say(tries === 1 ? `Not yet. It has ${word.length} letters and starts with "${word[0]}".` : `Try this: ${shown}. Spell it with the letters.`);
      };
    };
    start();
  };

  const pizza = (root) => {
    const ui = frame(root, 'Fraction pizza', ''); let round = 0, last = '';
    const start = () => {
      round++; let d, n; do { d = pick([2, 3, 4, 5, 6, 8]); n = rnd(1, d - 1); } while (`${n}/${d}` === last); last = `${n}/${d}`;
      const on = new Set(), pt = (k) => { const a = 2 * Math.PI * k / d - Math.PI / 2; return `${130 + 120 * Math.cos(a)} ${130 + 120 * Math.sin(a)}`; };
      ui.how.innerHTML = `Order ${round} of 5. Tap slices to put cheese on <b style="font-size:1.5rem" data-goal>${n}/${d}</b> of the pizza.`; ui.say('');
      ui.body.innerHTML = `<svg class="pizza" viewBox="0 0 260 260" role="group" aria-label="Pizza with ${d} slices">${Array.from({ length: d }, (_, k) => `<path role="button" tabindex="0" aria-pressed="false" aria-label="Slice ${k + 1}" d="M130 130L${pt(k)}A120 120 0 0 1 ${pt(k + 1)}Z"/>`).join('')}</svg>`;
      ui.body.querySelectorAll('path').forEach((p, k) => {
        const flip = () => { if (ui.done) return; if (on.has(k)) on.delete(k); else on.add(k); p.setAttribute('aria-pressed', on.has(k)); };
        p.onclick = flip; p.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
      });
      ui.done = false; ui.next.hidden = false; ui.next.textContent = 'Serve it';
      ui.next.onclick = () => {
        if (on.size !== n) return ui.say(`You have cheese on ${on.size} out of ${d} slices. The top number tells you how many you need.`);
        ui.done = true; advance(ui, `${n} out of ${d} equal slices is ${n}/${d}. ${d - n}/${d} has no cheese.`, round, 5, start, () => pizza(root));
      };
    };
    start();
  };

  const shop = (root) => {
    const ui = frame(root, 'Market day', ''); let round = 0;
    const goods = shuffle([['🥭', 'mangoes'], ['🐟', 'fish'], ['🌽', 'corn'], ['🍓', 'berries'], ['🥬', 'bok choy'], ['🍯', 'honey'], ['🌻', 'flowers'], ['🧦', 'warm socks']]);
    const money = (c) => `$${Math.floor(c / 100)}.${String(c % 100).padStart(2, '0')}`, kinds = [2000, 1000, 500, 200, 100, 25, 10, 5];
    const start = () => {
      const [icon, name] = goods[round++], price = rnd(2, [6, 12, 25, 40, 60][round - 1]) * 100 + pick([0, 25, 50, 75, 10, 35]); let paid = [];
      ui.how.innerHTML = `Stall ${round} of 5. Pay exactly <b style="font-size:1.5rem" data-price="${price}">${money(price)}</b> for the ${name} ${icon}. Tap money to pay. Tap it again in your hand to take it back.`; ui.say('');
      const total = () => paid.reduce((a, b) => a + b, 0);
      const paint = () => {
        const b = (v, i, w) => `<button type="button" class="cash" data-${w}="${i}" aria-label="${v >= 100 ? '$' + v / 100 : v + ' cents'}">${HT.viz({ k: 'money', c: [v] })}</button>`;
        ui.body.innerHTML = `<div class="stack"><div class="hand"><b>In your hand</b><div class="row">${paid.map((v, i) => b(v, i, 'paid')).join('') || '<span class="muted">Nothing yet</span>'}</div></div><div class="row">${kinds.map((v, i) => b(v, i, 'add')).join('')}</div></div>`;
        ui.body.querySelectorAll('[data-add]').forEach((el) => { el.onclick = () => { if (paid.length < 20) { paid.push(kinds[el.dataset.add]); paid.sort((x, y) => y - x); paint(); } else ui.say('Your hand is full. Try using bigger bills or coins.'); }; });
        ui.body.querySelectorAll('[data-paid]').forEach((el) => { el.onclick = () => { paid.splice(Number(el.dataset.paid), 1); paint(); }; });
      };
      paint(); ui.next.hidden = false; ui.next.textContent = 'Pay';
      ui.next.onclick = () => {
        const t = total();
        if (t !== price) return ui.say(`You have ${money(t)}. That is ${t < price ? 'not enough' : 'too much'}. You need ${money(price)}.`);
        lock(ui); advance(ui, `${money(price)} exactly. Thank you!`, round, 5, start, () => shop(root));
      };
    };
    start();
  };

  const treasure = (root) => {
    const ui = frame(root, 'Treasure map', ''); let round = 0;
    const name = (x, y) => 'ABCDEF'[x] + (y + 1), sq = (n) => `${n} ${n === 1 ? 'square' : 'squares'}`;
    const start = () => {
      round++; const sx = rnd(0, 5), sy = rnd(0, 4); let x, y; do { x = rnd(0, 5); y = rnd(0, 4); } while (x === sx || y === sy);
      const steps = `Go ${sq(Math.abs(x - sx))} ${x > sx ? 'east' : 'west'}, then ${sq(Math.abs(y - sy))} ${y > sy ? 'south' : 'north'}.`;
      ui.how.innerHTML = `Map ${round} of 5. Start at the canoe on <b>${name(sx, sy)}</b>. <b>${steps}</b> Tap the square where the treasure is. North is up.`; ui.say(''); ui.next.hidden = true;
      ui.body.innerHTML = `<div class="tmap"><span></span>${[...'ABCDEF'].map((c) => `<b>${c}</b>`).join('')}${[0, 1, 2, 3, 4].map((r) => `<b>${r + 1}</b>` + [0, 1, 2, 3, 4, 5].map((c) => `<button type="button" data-at="${name(c, r)}" aria-label="${name(c, r)}">${c === sx && r === sy ? '🛶' : ''}</button>`).join('')).join('')}</div>`;
      ui.body.querySelector('.tmap').dataset.goal = name(x, y);
      ui.body.querySelectorAll('button').forEach((b) => { b.onclick = () => {
        if (b.dataset.at !== name(x, y)) { b.classList.add('no'); return ui.say(`That is ${b.dataset.at}. Start at the canoe and count again. East is right, and west is left.`); }
        b.textContent = '💎'; lock(ui); advance(ui, `You found it at ${name(x, y)}!`, round, 5, start, () => treasure(root));
      }; });
    };
    start();
  };

  HT.gameData = { SORTS, SPELL };
  HT.games.push(
    { id: 'spell', title: 'Spell it', icon: '🔤', what: 'Spelling and word meanings', run: spell },
    { id: 'sort', title: 'Sort it', icon: '🧺', what: 'Grammar and science', run: sort },
    { id: 'pizza', title: 'Fraction pizza', icon: '🍕', what: 'Fractions', run: pizza },
    { id: 'shop', title: 'Market day', icon: '🪙', what: 'Paying with money', run: shop },
    { id: 'treasure', title: 'Treasure map', icon: '🗺️', what: 'Map grids and directions', run: treasure });
})(window.HT);
