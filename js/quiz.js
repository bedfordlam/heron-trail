/* Runs a list of questions. First miss gives a hint, second miss shows the answer. */
(function (HT) {
  const { esc } = HT;
  HT.speak = (t) => {
    if (!window.speechSynthesis) return;
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(t.replace(/▢/g, ' blank ').replace(/→/g, ', then ').replace(/−/g, ' minus ').replace(/×/g, ' times ').replace(/÷/g, ' divided by '));
    u.lang = 'en-CA'; u.rate = .9; speechSynthesis.speak(u);
  };
  HT.speakBtn = window.speechSynthesis ? '<button type="button" class="speak" data-speak>🔊 Read to me</button>' : '';

  /* opts: {title, prize, start, right, onStep(i, right), onDone(right, total)} */
  HT.runQuiz = (root, qs, opts) => {
    let i = opts.start || 0, right = opts.right || 0, run = 0;
    const next = () => {
      if (i >= qs.length) return opts.onDone(right, qs.length);
      const q = qs[i]; let misses = 0, placed = [];
      const topic = HT.byId(q.topic);
      const words = q.t === 'order' ? HT.shuffle(q.words.map((w, k) => ({ w, k }))) : [];
      root.innerHTML = `<section class="stack">
        <div class="row spread"><h1 class="small" style="font-size:1.05rem">${esc(opts.title)}</h1><span class="small muted">${esc(topic ? topic.title : '')}</span></div>
        ${HT.trail(i, qs.length, opts.prize || '🏁')}
        <div class="card">
          ${q.pass ? `<div class="pass">${esc(q.pass)}</div>` : ''}
          <div class="q">${esc(q.q)}</div>${HT.viz(q.viz)}
          <div data-answer></div>
          <div class="say" data-say role="status" hidden></div>
          <div class="row"><button type="button" class="btn" data-go hidden></button>${HT.speakBtn}</div>
        </div></section>`;
      const $ = (sel) => root.querySelector(sel), area = $('[data-answer]'), say = $('[data-say]'), go = $('[data-go]');
      const sp = $('[data-speak]'); if (sp) sp.onclick = () => HT.speak([q.pass, q.q, q.t === 'choice' ? q.opts.join(', ') : ''].filter(Boolean).join('. '));
      const tell = (cls, html) => { say.hidden = false; say.className = 'say ' + cls; say.innerHTML = HT.buddy() + '<div>' + html + '</div>'; };
      const finish = (ok) => {
        const first = ok && misses === 0; if (first) { right++; run++; } else run = 0;
        HT.sound(ok ? 'good' : 'hint'); if (first && run >= 3 && run % 2) HT.confetti(18);
        HT.record(q, first); i++; if (opts.onStep) opts.onStep(i, right); HT.step(root, i, qs.length);
        const ans = q.t === 'order' ? q.a[0] : Array.isArray(q.a) ? q.a.map((v, k) => (q.labels[0] === ':' && k ? String(v).padStart(2, '0') : v) + (q.labels[k] === ':' ? ':' : ' ' + q.labels[k] + ' ')).join('').trim() : q.a + (q.unit ? ' ' + q.unit : '');
        tell(ok ? 'good' : 'show', `<b>${ok ? (first ? HT.praise(run) + ' ⭐' : 'You kept trying and worked it out!') : 'The answer is: ' + esc(ans)}</b> ${esc(q.why || '')}`);
        area.querySelectorAll('button,input').forEach((b) => { b.disabled = true; });
        go.hidden = false; go.disabled = false; go.textContent = i < qs.length ? 'Next' : 'Finish'; go.onclick = next; go.focus();
      };
      const miss = () => { misses++; if (misses > 1) finish(false); else { HT.sound('hint'); tell('', `<b>Ooh, close! Here is a hint:</b> ${esc(q.hint || 'Take your time and try again.')}`); } };

      if (q.t === 'choice') {
        area.innerHTML = `<div class="opts">${q.opts.map((o) => `<button type="button" class="opt">${esc(o)}</button>`).join('')}</div>`;
        area.querySelectorAll('button').forEach((b, k) => {
          b.onclick = () => {
            if (q.opts[k] === q.a) { b.classList.add('right'); return finish(true); }
            b.classList.add('wrong'); b.disabled = true; miss();
            if (misses > 1) area.querySelectorAll('button')[q.opts.indexOf(q.a)].classList.add('right');
          };
        });
      } else if (q.t === 'num') {
        const want = [].concat(q.a), labels = q.labels || [q.unit || ''];
        area.innerHTML = `<form class="ans">${want.map((_, k) => `<input class="num" inputmode="decimal" autocomplete="off" maxlength="8" aria-label="Your answer${want.length > 1 ? ', part ' + (k + 1) : ''}"><b>${esc(labels[k] || '')}</b>`).join('')}<button class="btn quiet">Check</button></form>`;
        const boxes = [...area.querySelectorAll('input')]; boxes[0].focus();
        area.querySelector('form').onsubmit = (e) => {
          e.preventDefault(); const got = boxes.map((b) => b.value.replace(/[\s,$]/g, ''));
          const gap = got.findIndex((v) => !/^(\d+\.?\d*|\.\d+)$/.test(v));
          if (gap >= 0) { boxes[gap].focus(); return tell('', want.length > 1 ? 'Type a number in each box, then press Check.' : 'Type a number, then press Check.'); }
          if (got.every((v, k) => Number(v) === want[k])) finish(true); else { miss(); if (misses < 2) boxes[0].select(); }
        };
      } else {
        const paint = () => {
          const b = (x) => `<button type="button" class="word" data-k="${x.k}">${esc(x.w)}</button>`;
          area.innerHTML = `<div class="stack"><div class="words line" aria-label="Your sentence">${placed.map(b).join('')}</div><div class="words" aria-label="Words to use">${words.filter((x) => !placed.includes(x)).map(b).join('')}</div></div>`;
          area.querySelectorAll('.word').forEach((el) => { el.onclick = () => {
            const x = words.find((y) => y.k === Number(el.dataset.k));
            placed = placed.includes(x) ? placed.filter((y) => y !== x) : placed.concat(x); paint();
          }; });
          go.disabled = placed.length !== words.length;
        };
        go.hidden = false; go.textContent = 'Check'; paint();
        go.onclick = () => { if (q.a.includes(placed.map((x) => x.w).join(' '))) finish(true); else miss(); };
      }
    };
    next();
  };
})(window.HT);
