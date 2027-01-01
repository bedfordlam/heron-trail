/* Screens and routing (the part of the address after #). */
(function (HT) {
  const { esc } = HT, root = document.getElementById('app');
  const SUBJECTS = [['math', 'Math'], ['hkmath', 'Hong Kong math'], ['english', 'English'], ['hk', 'Hong Kong English'], ['science', 'Science'], ['social', 'Social studies']];
  const ANIMALS = HT.ANIMALS;
  const heron = `<svg viewBox="0 0 340 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><circle cx="58" cy="52" r="26" fill="#E3A72F"/><path d="M0 150l60-52 44 34 58-66 66 62 50-34 62 56v40H0z" fill="#A9C4CF"/><rect y="180" width="340" height="80" fill="#7FA6B6"/><path d="M20 206h70M210 222h90M90 240h60" stroke="#D5E4EA" stroke-width="4" stroke-linecap="round"/><path d="M158 176v52M176 174v54" stroke="#17313D" stroke-width="5" stroke-linecap="round"/><path d="M106 176c22-44 74-52 104-24-14 30-60 44-104 24z" fill="#2F5D73"/><path d="M98 182c26-10 52-18 84-20-22 18-50 26-84 20z" fill="#17313D"/><path d="M200 162c30-20-14-44 8-72" fill="none" stroke="#5D8799" stroke-width="13" stroke-linecap="round"/><path d="M216 80l52 9-50 9z" fill="#E3A72F"/><circle cx="211" cy="88" r="13" fill="#F6FAFB"/><path d="M216 78c-14-8-30-4-42 4 14-1 24 2 34 4z" fill="#17313D"/><circle cx="215" cy="87" r="2.6" fill="#17313D"/><path d="M30 260c0-34-6-52-14-70M42 260c0-40 4-54 12-74M54 260c2-24 10-36 20-44M300 260c0-34 4-50 14-68M288 260c0-26-6-40-14-50" fill="none" stroke="#2C6E49" stroke-width="5" stroke-linecap="round"/></svg>`;
  const LEVELS = ['Not started', 'Started', 'Getting there', 'Strong'];
  const meter = (id) => { const l = HT.level(id); return l ? `<span class="hatch" role="img" aria-label="${LEVELS[l]}">${['', '🥚', '🐣', '🐥'][l]}</span>` : '<span class="new">New</span>'; };

  HT.done = (el, title, right, total, href, label, extra) => {
    el.innerHTML = `<section class="card" style="align-items:flex-start"><h1>${esc(title)}</h1>${extra || ''}<div class="talk">${HT.buddy()}<p>You got <b>${right} of ${total}</b> on the first try${right < total ? '. The tricky ones will come back another day, so we can beat them together.' : '. Every single one!'}</p></div><a class="btn" href="${href}">${esc(label)}</a></section>`;
    HT.sound('win'); HT.confetti(right === total ? 70 : 35);
  };

  const home = () => {
    const s = HT.state(), today = HT.day(), finished = s.days.includes(today), going = !finished && s.daily && s.daily.date === today && s.daily.i > 0;
    root.innerHTML = `<section class="hero"><div class="stack"><h1>${finished ? 'You did it! Today\'s trail is done!' : going ? 'Welcome back' : 'Ready for an adventure?'}</h1>
      <div class="talk">${HT.buddy()}<p><b>${esc(HT.buddyName())}:</b> ${finished ? 'That was fun! Want to play, or decorate your marsh?' : going ? `We are on step ${s.daily.i + 1} of ${s.daily.qs.length}. Let's keep walking!` : s.animals >= ANIMALS.length ? 'You found every animal! Let\'s earn more stars.' : 'Somebody is hiding at the end of the trail. Let\'s go and see who!'}</p></div>
      <div class="row"><a class="btn big-btn" href="${finished ? '#/games' : '#/daily'}">${finished ? 'Play a game' : going ? 'Keep going' : 'Let\'s go!'}</a>${finished ? '<a class="btn quiet" href="#/guide">Go to my marsh</a>' : ''}</div></div>${heron}</section>
      <div class="counts"><a href="#/guide">⭐ <b>${HT.starsLeft()}</b> ${HT.starsLeft() === 1 ? 'star' : 'stars'} to spend</a><span>👣 <b>${s.days.length}</b> ${s.days.length === 1 ? 'trail' : 'trails'} walked</span><a href="#/guide">🐾 <b>${s.animals}</b> ${s.animals === 1 ? 'animal' : 'animals'} found</a></div>
      <section class="stack"><h2>Where do you want to explore?</h2><div class="grid">${SUBJECTS.map(([id, name]) => { const ts = HT.topics.filter((t) => t.subject === id), n = ts.filter((t) => HT.level(t.id) === 3).length; return `<a class="tile world" style="--c:var(--${id})" href="#/learn/${id}"><span class="ic">${ts[0].icon}</span><h3>${name}</h3><span class="small">${n ? `🐥 ${n} of ${ts.length} hatched` : `${ts.length} eggs to hatch`}</span></a>`; }).join('')}</div></section>`;
  };

  const daily = () => {
    const s = HT.state(), today = HT.day();
    if (s.days.includes(today)) { location.hash = '#/'; return; }
    if (!s.daily || s.daily.date !== today || s.daily.i >= s.daily.qs.length) { s.daily = { date: today, qs: HT.buildDaily(), i: 0, right: 0 }; HT.save(); }
    const d = s.daily;
    HT.runQuiz(root, d.qs, {
      title: 'Today\'s trail', prize: s.animals < ANIMALS.length ? '🌾' : '🏁', start: d.i, right: d.right,
      onStep: (i, right) => { d.i = i; d.right = right; if (i >= d.qs.length) d.isNew = HT.finishDay(); HT.save(); },
      onDone: (r, n) => {
        const a = ANIMALS[s.animals - 1];
        HT.done(root, 'You finished the trail!', r, n, '#/guide', 'Go to my marsh', a ? '<div class="found" data-reeds><button type="button" class="reeds" aria-label="Look in the reeds">🌾🌾🌾</button><p>Something is hiding in the reeds! Tap to look.</p></div>' : '<p>You have already found every animal. Amazing!</p>');
        if (a) HT.reeds(root, a);
      }
    });
  };

  const learn = (only) => {
    const list = SUBJECTS.filter(([id]) => !only || id === only);
    root.innerHTML = `<h1>${only ? esc((list[0] || ['', 'Learn'])[1]) : 'What shall we learn?'}</h1><p>Every topic is an egg. Practise to hatch it! 🥚 Started, 🐣 Getting there, 🐥 Strong</p>` + list.map(([id, name]) => `<section class="subject" style="--c:var(--${id})">${only ? '' : `<h2>${name}</h2>`}<div class="grid">${HT.topics.filter((t) => t.subject === id).map((t) => `<a class="tile" href="#/topic/${t.id}"><span class="ic">${t.icon}</span><h3>${esc(t.title)}</h3><span class="meterline">${meter(t.id)}${t.grade ? `<span class="tag">Primary ${t.grade}</span>` : ''}</span></a>`).join('')}</div></section>`).join('') + (only ? '<a href="#/learn">See all subjects</a>' : '');
  };

  const topic = (id) => {
    const t = HT.byId(id); if (!t) return learn(); let i = 0;
    const quiz = () => HT.runQuiz(root, HT.questions(t, t.quizSize || 8), { title: t.title, onDone: (r, n) => HT.done(root, r / n >= .8 ? 'Great work!' : 'Good practice!', r, n, '#/learn/' + t.subject, 'Choose another topic') });
    const show = () => {
      const c = t.lesson[i], last = i === t.lesson.length - 1;
      root.innerHTML = `<section class="stack"><div class="row spread"><h1>${t.icon} ${esc(t.title)}</h1><button type="button" class="btn quiet" data-skip>Skip to questions</button></div>
        <div class="card lesson"><h2>${esc(c.h)}</h2><p>${esc(c.p)}</p>${HT.viz(c.viz)}<div class="dots" aria-hidden="true">${t.lesson.map((_, k) => `<i class="${k <= i ? 'on' : ''}"></i>`).join('')}</div>
        <div class="row">${i ? '<button type="button" class="btn quiet" data-back>Back</button>' : ''}<button type="button" class="btn" data-next>${last ? 'Try the questions' : 'Next'}</button>${HT.speakBtn}</div></div></section>`;
      const on = (a, f) => { const el = root.querySelector(`[data-${a}]`); if (el) el.onclick = f; };
      on('skip', quiz); on('back', () => { i--; show(); }); on('next', () => { if (last) quiz(); else { i++; show(); } }); on('speak', () => HT.speak(c.h + '. ' + c.p));
    };
    show();
  };

  const games = (id) => {
    const g = HT.games.find((x) => x.id === id); if (g) return g.run(root);
    root.innerHTML = `<h1>Games</h1><div class="grid">${HT.games.map((x) => `<a class="tile" href="#/games/${x.id}"><span class="ic">${x.icon}</span><h3>${x.title}</h3><span class="small">${x.what}</span></a>`).join('')}</div>`;
  };

  const guide = () => HT.marsh(root);

  const grownups = () => {
    const s = HT.state();
    const rows = SUBJECTS.map(([id, name]) => HT.topics.filter((t) => t.subject === id).map((t) => { const r = s.topics[t.id]; return `<tr><td>${name}</td><td>${esc(t.title)}${t.grade ? ` (P${t.grade})` : ''}</td><td>${r ? `${r.right} of ${r.seen}` : '–'}</td><td>${LEVELS[HT.level(t.id)]}</td></tr>`; }).join('')).join('');
    root.innerHTML = `<div class="stack"><h1>For grown-ups</h1><p>${s.days.length} daily ${s.days.length === 1 ? 'trail' : 'trails'} finished. ${s.review.length} missed ${s.review.length === 1 ? 'question is' : 'questions are'} waiting to be reviewed.</p></div>
      <section class="stack"><h2>Progress</h2><div class="scroll"><table><thead><tr><th>Subject</th><th>Topic</th><th>Right first try</th><th>Level</th></tr></thead><tbody>${rows}</tbody></table></div><p class="small muted">"Strong" means at least 80% right on the first try over the last 8 to 10 questions.</p></section>
      <section class="stack"><h2>Where the topics come from</h2><p>Math, English, science and social studies follow topics in the BC Grade 3 curriculum, which Richmond public schools use. The questions were written for this app and are not official.</p><p>Hong Kong math follows the Education Bureau's 2017 primary math content: Primary 2 as a bridge, Primary 3 as the core and Primary 4 as a stretch. In the daily trail, each year joins in once every topic from the years before it is at least "Getting there". Every topic is always open in Learn.</p><p>Hong Kong English uses language items from the Education Bureau's 2025 guide. That guide sets one list for Primary 1 to 3, so the choice of what suits Primary 2 was made for this app.</p></section>
      <section class="stack"><h2>Voice</h2><p>Used by the "Read to me" buttons.</p><div class="voice" data-voice-box></div></section>
      <section class="stack"><h2>Same progress on every device</h2><div class="sync" data-sync-box></div></section>
      <section class="stack"><h2>Saved progress</h2><p>Without syncing, progress is saved only in this browser on this device, and clearing the browser's data erases it.</p><div><button type="button" class="btn quiet" data-reset>Erase all progress</button></div></section>`;
    HT.sync.panel(root.querySelector('[data-sync-box]')); HT.voice.picker(root.querySelector('[data-voice-box]'), 'btn quiet');
    root.querySelector('[data-reset]').onclick = () => { if (confirm(`Erase all stars, animals, the marsh and progress on ${HT.sync.on() ? 'every synced device' : 'this device'}? This cannot be undone.`)) { HT.sync.forget(); HT.reset(); grownups(); } };
  };

  const route = () => {
    if (window.speechSynthesis) speechSynthesis.cancel();
    const [page, arg] = location.hash.replace(/^#\/?/, '').split('/');
    ({ daily, learn, topic, games, guide, grownups }[page] || home)(arg);
    const nav = { '': 'home', daily: 'home', learn: 'learn', topic: 'learn', games: 'games', guide: 'guide' }[page];
    document.querySelectorAll('[data-nav]').forEach((a) => { if (a.dataset.nav === nav) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    window.scrollTo(0, 0);
  };
  const mute = document.getElementById('mute');
  const showMute = () => { const on = HT.state().sound; mute.textContent = on ? '🔔' : '🔕'; mute.setAttribute('aria-label', on ? 'Turn sounds off' : 'Turn sounds on'); };
  mute.onclick = () => { HT.state().sound = !HT.state().sound; HT.save(); showMute(); HT.sound('good'); };
  showMute();
  HT.sync = GistSync({
    name: 'Heron Trail', file: 'heron-trail-progress.json', store: 'heron-trail-v1', button: 'btn quiet', holds: 'scores, dates played, the marsh and any names given to animals',
    types: { stars: 'add', spent: 'add', days: 'set', topics: 'topics', review: 'list', daily: 'daily', decor: 'list', spots: 'map', names: 'map', buddy: 'pick' },
    get: HT.state, set: HT.replace, clean: HT.clean, fresh: HT.fresh, used: (s) => s.stars > 0 || s.days.length > 0 || Object.keys(s.topics).length > 0,
    idle: () => /^#?\/?(learn(\/\w+)?|games|grownups)?\/?$/.test(location.hash),
    refresh: () => { const y = window.scrollY; route(); window.scrollTo(0, y); }
  });
  window.addEventListener('hashchange', route); route();
})(window.HT);
