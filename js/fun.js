/* The playful parts: buddy, sounds, confetti and the marsh she decorates. */
(function (HT) {
  const { esc, rnd, pick } = HT, s = () => HT.state();
  const ANIMALS = [['🐸', 'Frog', 'Frogs drink through their skin.'], ['🦆', 'Mallard', 'Its feathers are waterproof.'], ['🦀', 'Shore crab', 'It can walk sideways very fast.'], ['🦭', 'Harbour seal', 'Every seal has its own pattern of spots.'], ['🦅', 'Bald eagle', 'It is not bald. Its head has white feathers.'], ['🐝', 'Bumblebee', 'It shakes flowers to get the pollen out.'], ['🦉', 'Barn owl', 'Its face is shaped like a heart.'], ['🐟', 'Sockeye salmon', 'It turns red when it swims home.'], ['🦫', 'Beaver', 'Its front teeth never stop growing.'], ['🐌', 'Snail', 'It glides on a trail of slime.'], ['🦋', 'Butterfly', 'It tastes with its feet.'], ['🦦', 'River otter', 'It can close its ears underwater.'], ['🐋', 'Humpback whale', 'It sings long songs.'], ['🦇', 'Little brown bat', 'It finds insects using sound.'], ['🐙', 'Giant Pacific octopus', 'It has three hearts.'], ['🦌', 'Black-tailed deer', 'It can run soon after it is born.'], ['🐞', 'Ladybug', 'It eats tiny garden pests.'], ['🦝', 'Raccoon', 'Its front paws are very good at feeling.'], ['🐻', 'Black bear', 'Some black bears have white fur.'], ['🪼', 'Moon jelly', 'It has no brain and no bones.']];
  HT.ANIMALS = ANIMALS;
  const DECOR = [['🌼', 'Daisy', 5], ['🍄', 'Mushroom', 5], ['🪨', 'Rock', 5], ['🌷', 'Tulip', 8], ['🌾', 'Tall grass', 8], ['🪵', 'Log', 10], ['🌻', 'Sunflower', 10], ['🌲', 'Fir tree', 15], ['🍁', 'Maple leaf', 15], ['🎈', 'Balloon', 15], ['🪁', 'Kite', 20], ['🏮', 'Lantern', 20], ['🛶', 'Canoe', 25], ['⛺', 'Tent', 30], ['⛵', 'Sailboat', 35], ['🏡', 'Cottage', 40], ['🌈', 'Rainbow', 50], ['🎡', 'Ferris wheel', 60]];
  HT.DECOR = DECOR;
  const HERON = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 64c-2-14 2-20 4-28" stroke="#5D8799" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M36 21l26 6-26 6z" fill="#E3A72F"/><circle cx="30" cy="26" r="15" fill="#F6FAFB"/><path d="M36 14C24 5 10 8 0 15c13 0 24 2 34 5z" fill="#17313D"/><circle cx="35" cy="25" r="3.4" fill="#17313D"/><circle cx="36.2" cy="23.8" r="1.1" fill="#fff"/><circle cx="28" cy="32" r="3" fill="#F3B6A6"/></svg>';

  HT.starsLeft = () => Math.max(0, s().stars - s().spent);
  HT.buddyKey = () => (s().buddy === null ? 'heron' : 'a' + s().buddy);
  HT.buddyName = () => s().names[HT.buddyKey()] || (s().buddy === null ? 'Heron' : ANIMALS[s().buddy][1]);
  HT.buddy = () => `<span class="buddy" aria-hidden="true">${s().buddy === null ? HERON : ANIMALS[s().buddy][0]}</span>`;

  /* Short tones made by the browser, so there are no sound files. */
  const TUNES = { good: [[660, 0], [880, .09]], hint: [[440, 0], [392, .12]], pop: [[720, 0]], win: [[523, 0], [659, .11], [784, .22], [1047, .33]] };
  let audio;
  HT.sound = (name) => {
    if (!s().sound) return;
    try {
      audio = audio || new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state === 'suspended') audio.resume();
      TUNES[name].forEach(([hz, at]) => {
        const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + at;
        o.type = 'triangle'; o.frequency.value = hz; g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .22);
        o.connect(g); g.connect(audio.destination); o.start(t); o.stop(t + .24);
      });
    } catch (e) { /* no sound here: carry on quietly */ }
  };
  HT.confetti = (n) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const box = document.createElement('div'); box.className = 'confetti'; box.setAttribute('aria-hidden', 'true');
    box.innerHTML = Array.from({ length: n || 45 }, () => `<i style="left:${rnd(0, 100)}%;background:${pick(['#E3A72F', '#CC4125', '#2C6E49', '#7A4A86', '#3E8FB0'])};animation-delay:${rnd(0, 50) / 100}s;--x:${rnd(-90, 90)}px"></i>`).join('');
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  };
  HT.praise = (run) => (run >= 3 && run % 2 ? `${run} in a row! Wow!` : pick(['Yes!', 'You got it!', 'Brilliant!', 'High five!', 'Woo-hoo!', 'Super thinking!', 'Splash! Right again!'].slice(0, run > 1 ? 7 : 6)));

  /* The path at the top of a quiz. The buddy walks one step for each question. */
  HT.trail = (i, n, prize) => `<div class="trail" role="img" aria-label="Question ${i + 1} of ${n}"><div class="path">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? 'on' : ''}"></i>`).join('')}</div><div class="walker" style="left:${i / n * 100}%">${HT.buddy()}</div><span class="prize">${prize}</span></div>`;
  HT.step = (root, i, n) => {
    const w = root.querySelector('.walker'); if (!w) return;
    w.style.left = i / n * 100 + '%'; root.querySelectorAll('.path i').forEach((d, k) => d.classList.toggle('on', k < i));
  };

  /* After the daily trail: three taps on the reeds show the new animal. */
  HT.reeds = (root, a) => {
    const box = root.querySelector('[data-reeds]'); if (!box) return; let taps = 0;
    const b = box.querySelector('button');
    b.onclick = () => {
      taps++; HT.sound('pop'); b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake');
      const p = box.querySelector('p');
      if (taps === 1) p.textContent = 'Rustle, rustle… tap again!';
      else if (taps === 2) p.textContent = 'You can almost see it! One more tap!';
      else { box.innerHTML = `<div class="big hop">${a[0]}</div><p>You found a <b>${a[1]}</b>! ${a[2]} It lives in your marsh now.</p>`; HT.sound('win'); HT.confetti(); }
    };
  };

  const SCENE = '<svg class="scene" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true"><rect width="400" height="300" fill="#BFE6F5"/><circle cx="345" cy="45" r="24" fill="#F6C445"/><g fill="#fff"><ellipse cx="80" cy="45" rx="34" ry="11"/><ellipse cx="98" cy="36" rx="20" ry="11"/><ellipse cx="225" cy="62" rx="30" ry="9"/></g><path d="M0 130l55-60 45 38 60-72 70 74 50-38 60 46 60-30v60H0z" fill="#9CC3D3"/><path d="M0 125c80-22 150 8 230-4s120-12 170 2v177H0z" fill="#8CCB7E"/><path d="M0 205c70-26 130 6 210-8s130-22 190-4v107H0z" fill="#62B4D0"/><path d="M40 240h60M180 225h80M290 262h70M120 275h50" stroke="#A9DDEE" stroke-width="4" stroke-linecap="round"/></svg>';
  HT.marsh = (root) => {
    const st = s(), found = Math.min(st.animals, ANIMALS.length);
    const spot = (key, i) => st.spots[key] || [10 + (i * 37) % 80, 50 + (i * 23) % 42];
    const items = [...Array(found).keys()].map((i) => ({ key: 'a' + i, i, e: ANIMALS[i][0], name: ANIMALS[i][1], at: spot('a' + i, i) }))
      .concat(st.decor.map((d) => ({ key: 'd' + d.id, d, e: DECOR[d.k][0], name: DECOR[d.k][1], at: spot('d' + d.id, d.id * 5 + 2) })));
    root.innerHTML = `<div class="row spread"><h1>My marsh</h1><span class="purse">⭐ <b>${HT.starsLeft()}</b> to spend</span></div>
      <div class="marsh">${SCENE}${items.map((x, n) => `<button type="button" class="thing" data-n="${n}" aria-label="${esc(x.name)}. Use the arrow keys to move it.">${x.e}</button>`).join('')}</div>
      <div class="card" data-info role="status"><p>${items.length ? 'Drag things to move them. Tap one to say hello!' : 'Your marsh is quiet. Finish a trail to find an animal, or buy something with your stars!'}</p></div>
      <section class="stack"><h2>Star shop</h2><div class="shop">${DECOR.map((d, k) => `<button type="button" data-buy="${k}" ${HT.starsLeft() < d[2] ? 'disabled' : ''}><span>${d[0]}</span><b>${d[1]}</b><small>⭐ ${d[2]}</small></button>`).join('')}</div></section>
      <section class="stack"><h2>Animals to find: ${found} of ${ANIMALS.length}</h2><p>Finish a daily trail to find the next one. Can you guess who is hiding?</p><div class="friends">${ANIMALS.map((a, i) => `<div class="${i < found ? '' : 'hidden-friend'}" ${i < found ? '' : 'role="img" aria-label="Not found yet"'}><span>${a[0]}</span><b>${i < found ? a[1] : '???'}</b></div>`).join('')}</div></section>`;
    const land = root.querySelector('.marsh'), info = root.querySelector('[data-info]');
    const place = (el, x) => { el.style.left = x.at[0] + '%'; el.style.top = x.at[1] + '%'; el.style.zIndex = Math.round(x.at[1]); el.style.setProperty('--s', (.7 + x.at[1] / 160).toFixed(2)); };
    const move = (el, x, px, py) => { x.at = [Math.min(95, Math.max(5, px)), Math.min(93, Math.max(8, py))]; place(el, x); };
    const keep = (x) => { st.spots[x.key] = x.at.map((v) => Math.round(v * 10) / 10); HT.save(); };
    const hello = (el, x) => {
      el.classList.remove('hop'); void el.offsetWidth; el.classList.add('hop'); HT.sound('pop');
      if (x.d) {
        info.innerHTML = `<div class="row"><span class="big">${x.e}</span><p><b>${esc(x.name)}</b></p><button type="button" class="btn quiet" data-away>Put it away and get ${DECOR[x.d.k][2]} stars back</button></div>`;
        info.querySelector('[data-away]').onclick = () => { st.decor = st.decor.filter((d) => d !== x.d); st.spent -= DECOR[x.d.k][2]; delete st.spots[x.key]; HT.save(); HT.marsh(root); };
      } else friend(x);
    };
    const friend = (x) => {
      const mine = st.buddy === x.i;
      info.innerHTML = `<div class="row"><span class="big">${x.e}</span><p><b>${esc(st.names[x.key] || x.name)}</b> says hello! ${ANIMALS[x.i][2]}</p></div>
        <form class="row"><label>Name: <input class="name" maxlength="14" autocomplete="off" value="${esc(st.names[x.key] || '')}"></label><button class="btn quiet">Save name</button><button type="button" class="btn" data-pick ${mine ? 'disabled' : ''}>${mine ? 'This is your buddy' : 'Make this my buddy'}</button></form>`;
      info.querySelector('form').onsubmit = (e) => { e.preventDefault(); const v = info.querySelector('.name').value.trim(); if (v) st.names[x.key] = v; else delete st.names[x.key]; HT.save(); friend(x); };
      info.querySelector('[data-pick]').onclick = () => { st.buddy = x.i; HT.save(); HT.sound('good'); friend(x); };
    };
    land.querySelectorAll('.thing').forEach((el) => {
      const x = items[el.dataset.n]; let from = null, dragged = false; place(el, x);
      el.onpointerdown = (e) => { from = [e.clientX, e.clientY]; dragged = false; try { el.setPointerCapture(e.pointerId); } catch (err) { /* pointer already gone */ } };
      el.onpointermove = (e) => {
        if (!from) return; if (Math.hypot(e.clientX - from[0], e.clientY - from[1]) > 6) dragged = true;
        if (dragged) { const r = land.getBoundingClientRect(); move(el, x, (e.clientX - r.left) / r.width * 100, (e.clientY - r.top) / r.height * 100); }
      };
      el.onpointerup = el.onpointercancel = () => { from = null; if (dragged) keep(x); };
      el.onclick = () => { if (dragged) { dragged = false; return; } hello(el, x); };
      el.onkeydown = (e) => { const d = { ArrowLeft: [-3, 0], ArrowRight: [3, 0], ArrowUp: [0, -3], ArrowDown: [0, 3] }[e.key]; if (d) { e.preventDefault(); move(el, x, x.at[0] + d[0], x.at[1] + d[1]); keep(x); } };
    });
    root.querySelectorAll('[data-buy]').forEach((b) => { b.onclick = () => {
      const k = Number(b.dataset.buy); if (HT.starsLeft() < DECOR[k][2]) return;
      if (st.decor.length >= 40) { info.innerHTML = '<p>Your marsh is full! Put something away first.</p>'; info.scrollIntoView({ block: 'center' }); return; }
      const id = HT.newId();
      st.decor.push({ id, k }); st.spent += DECOR[k][2]; st.spots['d' + id] = [rnd(15, 85), rnd(50, 88)]; HT.save(); HT.sound('good'); HT.marsh(root);
      const el = [...root.querySelectorAll('.thing')].pop(); el.classList.add('hop'); root.querySelector('.marsh').scrollIntoView({ block: 'center' });
      root.querySelector('[data-info]').innerHTML = `<p>Your new <b>${DECOR[k][1].toLowerCase()}</b> is here! Drag it where you like.</p>`;
    }; });
  };
})(window.HT);
