/* Shared helpers. Everything hangs off window.HT so the app runs from a plain file, with no build step. */
window.HT = { topics: [] };
(function (HT) {
  HT.rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  HT.pick = (list) => list[HT.rnd(0, list.length - 1)];
  HT.shuffle = (list) => {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = HT.rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  /* Question shapes (all plain JSON, so missed questions can be saved for review):
     choice: {t, q, opts:[string], a:string}   num: {t, q, a:number, unit} or {a:[numbers], labels:[text after each box]}   order: {t, q, words:[], a:[sentence]}
     Optional on all: hint, why, pass (reading passage), viz (picture description, see viz.js) */
  HT.choice = (q, right, wrong, why, extra) => {
    right = String(right);
    const others = [...new Set(wrong.map(String))].filter((w) => w !== right).slice(0, 3);
    return Object.assign({ t: 'choice', q, opts: HT.shuffle([right, ...others]), a: right, why }, extra);
  };
  HT.num = (q, a, why, extra) => Object.assign({ t: 'num', q, a, why }, extra);
  HT.order = (sentence, also, why) => ({
    t: 'order', q: 'Put the words in order to make a sentence.',
    words: sentence.split(' '), a: [sentence].concat(also || []), why: why || ''
  });
  /* A topic has either gen() for endless questions or bank: [] of fixed ones. */
  HT.topic = (t) => { HT.topics.push(t); };
  HT.byId = (id) => HT.topics.find((t) => t.id === id);
  HT.questions = (topic, n) => {
    let out = [];
    if (topic.gen) {
      const seen = new Set();
      for (let tries = 0; out.length < n && tries < n * 30; tries++) {
        const q = topic.gen(), key = q.q + JSON.stringify(q.viz || '');
        if (!seen.has(key)) { seen.add(key); out.push(q); }
      }
    } else {
      out = HT.shuffle(topic.bank).slice(0, n).map((b) => Array.isArray(b)
        ? HT.choice(b[0], b[1], b[2], b[3], b[4]) : Object.assign({}, b));
    }
    return out.map((q) => Object.assign({ topic: topic.id }, q, { hint: q.hint || topic.hint }));
  };
})(window.HT);
