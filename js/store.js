/* Progress lives in this browser's localStorage only. Nothing is sent anywhere. */
(function (HT) {
  const KEY = 'heron-trail-v1';
  const fresh = () => ({ stars: 0, days: [], topics: {}, review: [], animals: 0, daily: null, spent: 0, decor: [], spots: {}, names: {}, buddy: null, sound: true });
  let s;
  try { s = Object.assign(fresh(), JSON.parse(localStorage.getItem(KEY))); } catch (e) { s = fresh(); }
  HT.state = () => s;
  HT.save = () => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) { /* private window: keep going without saving */ } };
  HT.reset = () => { s = fresh(); HT.save(); };
  HT.day = (offset) => { const d = new Date(); d.setDate(d.getDate() + (offset || 0)); return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'); };

  const idOf = (q) => q.topic + '|' + q.q + '|' + JSON.stringify([q.a, q.viz || 0]);
  /* Misses come back the next day, then 3 days after a right answer, then they are done. */
  HT.record = (q, firstTry) => {
    const t = s.topics[q.topic] = s.topics[q.topic] || { seen: 0, right: 0, last: [] };
    t.seen++; if (firstTry) { t.right++; s.stars++; }
    t.last = t.last.concat(firstTry ? 1 : 0).slice(-10);
    const id = idOf(q), old = s.review.find((r) => r.id === id);
    if (!firstTry) {
      if (old) { old.due = HT.day(1); old.box = 0; } else s.review.push({ id, q, due: HT.day(1), box: 0 });
      s.review = s.review.slice(-80);
    } else if (old && old.due <= HT.day()) {
      if (old.box === 0) { old.box = 1; old.due = HT.day(3); } else s.review = s.review.filter((r) => r !== old);
    }
    HT.save();
  };
  /* 0 = not started, 1 = started, 2 = getting there, 3 = strong */
  HT.level = (id) => {
    const t = s.topics[id]; if (!t) return 0;
    const score = t.last.reduce((a, b) => a + b, 0) / t.last.length;
    return t.last.length >= 8 && score >= .8 ? 3 : t.last.length >= 4 && score >= .6 ? 2 : 1;
  };

  /* Graded subjects climb one school year at a time: the next year joins in once every topic so far is at least "getting there".
     Learn is never locked. */
  HT.ready = (sub) => {
    const all = HT.topics.filter((t) => t.subject === sub), weak = all.filter((t) => t.grade && HT.level(t.id) < 2).map((t) => t.grade);
    return weak.length ? all.filter((t) => t.grade <= Math.min(...weak)) : all;
  };

  /* 12 questions: up to 3 due reviews, then math and English from BC and Hong Kong, plus one science and one social studies. */
  HT.buildDaily = () => {
    const due = HT.shuffle(s.review.filter((r) => r.due <= HT.day())).slice(0, 3).map((r) => r.q);
    const want = { math: 2, hkmath: 2, english: 3, hk: 3, science: 1, social: 1 };
    due.forEach((q) => { const sub = HT.byId(q.topic) && HT.byId(q.topic).subject; if (want[sub]) want[sub]--; });
    let out = [];
    Object.keys(want).forEach((sub) => {
      /* Weaker and unseen topics are more likely to come up. */
      const topics = HT.ready(sub).map((t) => [t, Math.random() + (3 - HT.level(t.id)) * .25]).sort((a, b) => b[1] - a[1]).map((x) => x[0]);
      for (let i = 0; i < want[sub]; i++) {
        const used = due.concat(out).map((q) => q.q);
        const pool = HT.questions(topics[i % topics.length], 4);
        out.push(pool.find((q) => !used.includes(q.q)) || pool[0]);
      }
    });
    return due.concat(HT.shuffle(out));
  };
  HT.finishDay = () => { const d = HT.day(); if (s.days.includes(d)) return false; s.days.push(d); s.animals++; HT.save(); return true; };
})(window.HT);
