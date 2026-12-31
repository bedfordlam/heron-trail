/* Hong Kong primary math, Primary 2 to 4 (EDB, Learning Content of Primary Mathematics, 2017).
   `unit` on each topic names the official learning units it draws on. All questions are generated. */
(function (HT) {
  const { rnd, pick, choice, num, shuffle } = HT;
  const K = (grade, unit, o) => HT.topic(Object.assign({ subject: 'hkmath', src: 'HK', grade, unit }, o));
  const multi = (q, a, labels, why, extra) => num(q, a, why, Object.assign({ labels }, extra));
  const two = (n) => String(n).padStart(2, '0'), clock = (m) => `${two(Math.floor(m / 60))}:${two(m % 60)}`;
  const gcd = (a, b) => (b ? gcd(b, a % b) : a), factors = (n) => Array.from({ length: n }, (_, i) => i + 1).filter((f) => n % f === 0);
  const parts = (n) => String(n).split('').map((c, i, s) => c * 10 ** (s.length - 1 - i)).filter(Boolean);
  const split = (n, m) => (parts(n).length > 1 ? `${parts(n).map((p) => `${p} × ${m} = ${p * m}`).join(', ')}. Add them to get ${n * m}.` : `${n} × ${m} = ${n * m}.`);
  const dec = (hundredths) => String(hundredths / 100);

  /* ---- Primary 2: the bridge ---- */
  K(2, '2N3', { id: 'k2-table', title: 'Times tables to 10', icon: '✳️',
    hint: 'Start from a fact you know, such as 5 times or 10 times. Then add or take away one group.',
    lesson: [
      { h: 'Know them by heart', p: 'In Hong Kong, children learn every table up to 10 × 10 in Primary 2. Knowing them quickly makes all the harder math easier.' },
      { h: 'Use a fact you know', p: 'For 9 × 7, start with 10 × 7 = 70. Take away one 7. 70 − 7 = 63.' },
      { h: 'Double it', p: '4 × 8 is double 2 × 8. 2 × 8 = 16, and double 16 is 32.' }],
    gen() {
      const a = rnd(2, 10), b = rnd(3, 10), p = a * b;
      const trick = a === 9 ? ` Try 10 × ${b} − ${b}.` : a === 4 ? ` Double ${2 * b}.` : '';
      return pick([() => num(`${a} × ${b} = ?`, p, `${a} × ${b} = ${p}.${trick}`), () => num(`▢ × ${b} = ${p}.  What is ▢?`, a, `${a} × ${b} = ${p}.`), () => num(`${p} ÷ ${b} = ?`, a, `${a} × ${b} = ${p}, so ${p} ÷ ${b} = ${a}.`)])();
    } });

  K(2, '2N6', { id: 'k2-rem', title: 'Division with leftovers', icon: '🍬',
    hint: 'Find the biggest number in the times table that fits. What is left over is the remainder.',
    lesson: [
      { h: 'Some are left over', p: 'Share 17 sweets between 5 friends. Each gets 3, which uses 15. There are 2 left over. We write 17 ÷ 5 = 3 remainder 2.' },
      { h: 'Check it', p: 'Multiply, then add the remainder: 3 × 5 + 2 = 17. The remainder must always be smaller than the number you divide by.' }],
    gen() {
      const d = rnd(3, 9), q = rnd(2, 9), r = rnd(1, d - 1), n = d * q + r, why = `${q} × ${d} = ${q * d}, and ${n} − ${q * d} = ${r}. So it is ${q} remainder ${r}.`;
      return Math.random() < .5 ? multi(`${n} ÷ ${d} = ?`, [q, r], ['remainder', ''], why)
        : multi(`${n} egg tarts are packed in boxes of ${d}. How many full boxes are there, and how many egg tarts are left over?`, [q, r], ['full boxes and', 'left over'], why);
    } });

  K(2, '2N1–2N5', { id: 'k2-four', title: 'Numbers to 9999', icon: '🏙️',
    hint: 'The places are thousands, hundreds, tens, ones.',
    lesson: [
      { h: 'A new place: thousands', p: 'Ten hundreds make one thousand. In 4275, the 4 means 4000.' },
      { h: 'Add in a clever order', p: '1 + 65 + 399 looks slow. But 1 + 399 = 400, so the answer is 400 + 65 = 465. Look for numbers that make a round number.' }],
    gen() {
      const n = rnd(1001, 9899), i = rnd(0, 3), place = ['thousands', 'hundreds', 'tens', 'ones'][i], v = Number(String(n)[i]) * 10 ** (3 - i);
      return pick([
        () => num(`How much is the digit in the ${place} place worth in ${n}?`, v, `The digit is ${String(n)[i]}, so it is worth ${v}.`),
        () => { const s = pick([200, 250, 500]), a = rnd(4, 12) * 250; return num(`Count on in ${s}s:  ${a}, ${a + s}, ${a + 2 * s}, ▢`, a + 3 * s, `${a + 2 * s} + ${s} = ${a + 3 * s}.`, { hint: `Add ${s} each time.` }); },
        () => { const a = rnd(1, 9), h = rnd(2, 5) * 100, b = rnd(21, 98); return num(`${a} + ${b} + ${h - a} = ?`, h + b, `${a} + ${h - a} = ${h}, and ${h} + ${b} = ${h + b}.`, { hint: 'Which two numbers make a round number? Add those first.' }); },
        () => { const a = rnd(300, 900), b = rnd(110, a - 120), c = rnd(20, 99); return num(`${a} − ${b} + ${c} = ?`, a - b + c, `Work from left to right: ${a} − ${b} = ${a - b}, then ${a - b} + ${c} = ${a - b + c}.`, { hint: 'Work from left to right.' }); }])();
    } });

  K(2, '2M2', { id: 'k2-clock', title: 'Telling the time', icon: '🕰️',
    hint: 'The short hand shows the hour. The long hand shows the minutes: count by 5 from the 12.',
    lesson: [
      { h: 'Read the clock', p: 'The short hand is just past 4, so the hour is 4. The long hand points to 3, and 3 × 5 = 15. The time is 4:15.', viz: { k: 'clock', h: 4, m: 15 } },
      { h: 'Every little mark is a minute', p: 'The long hand is 2 marks past the 7. 7 × 5 = 35, and 2 more is 37. The time is 9:37.', viz: { k: 'clock', h: 9, m: 37 } },
      { h: 'How much later?', p: 'From 3:50 to 4:20: it is 10 minutes to 4:00, then 20 more minutes. That is 30 minutes.' }],
    gen() {
      const h = rnd(1, 12), m = rnd(1, 59);
      if (Math.random() < .6) return multi('What time does the clock show?', [h, m], [':', ''], `The short hand gives the hour, ${h}. The long hand gives ${m} minutes. It is ${h}:${two(m)}.`, { viz: { k: 'clock', h, m } });
      const s = rnd(1, 10) * 60 + rnd(1, 11) * 5, len = rnd(2, 11) * 5, e = s + len, t = (x) => `${Math.floor(x / 60)}:${two(x % 60)}`;
      return Math.random() < .5 ? num(`A tram ride starts at ${t(s)} and ends at ${t(e)}. How many minutes does it take?`, len, `Count on from ${t(s)} to ${t(e)}. That is ${len} minutes.`, { unit: 'minutes', hint: 'Count on to the next hour first, if you pass one.' })
        : multi(`A cartoon starts at ${t(s)} and lasts ${len} minutes. When does it end?`, [Math.floor(e / 60), e % 60], [':', ''], `${len} minutes after ${t(s)} is ${t(e)}.`, { hint: 'Count on to the next hour first, if you pass one.' });
    } });

  /* ---- Primary 3: the core ---- */
  K(3, '3N1', { id: 'k3-big', title: 'Numbers to 99 999', icon: '🌆',
    hint: 'The places are ten thousands, thousands, hundreds, tens, ones.',
    lesson: [{ h: 'Ten thousands', p: 'Ten thousands make one ten thousand: 10 000. In 36 482, the 3 means 30 000 and the 6 means 6000.' }, { h: 'Zeros matter', p: 'Forty thousand and fifty is 40 050. The zeros show that there are no thousands and no hundreds.' }],
    gen() {
      const n = rnd(10001, 98999), i = rnd(0, 4), s = String(n), show = (x) => String(x).replace(/(\d)(\d{3})$/, '$1 $2');
      return pick([
        () => num(`How much is the digit in the ${['ten thousands', 'thousands', 'hundreds', 'tens', 'ones'][i]} place worth in ${show(n)}?`, s[i] * 10 ** (4 - i), `The digit is ${s[i]}, so it is worth ${show(s[i] * 10 ** (4 - i))}.`),
        () => { const a = rnd(1, 9), b = rnd(1, 9), c = rnd(1, 9), k = pick([100, 10, 1]); return num(`${a} ten thousands, ${b} thousands and ${c} ${{ 100: 'hundreds', 10: 'tens', 1: 'ones' }[k]} make which number?`, a * 10000 + b * 1000 + c * k, `${show(a * 10000)} + ${b * 1000} + ${c * k} = ${show(a * 10000 + b * 1000 + c * k)}.`, { hint: 'Write a zero in every empty place.' }); },
        () => { const set = new Set([n]); while (set.size < 4) set.add(Number(shuffle(s.split('')).join('')) >= 10000 && Math.random() < .5 ? Number(s[0] + shuffle(s.slice(1).split('')).join('')) : rnd(10001, 98999)); const l = [...set]; return choice('Which number is the smallest?', show(Math.min(...l)), l.map(show), 'Compare the ten thousands first, then the thousands, and so on.'); },
        () => { const d = pick([1000, 10000]), a = rnd(10001, 88999); return num(`What number is ${show(d)} more than ${show(a)}?`, a + d, `${show(a)} + ${show(d)} = ${show(a + d)}.`); }])();
    } });

  K(3, '3N2', { id: 'k3-mult', title: 'Big multiplication', icon: '🧮',
    hint: 'Break the big number into hundreds, tens and ones. Multiply each part, then add. Use paper!',
    lesson: [
      { h: 'Split it up', p: '43 × 2 means 40 × 2 and 3 × 2. That is 80 + 6 = 86.' },
      { h: 'Column form', p: 'Start with the ones. 7 × 6 = 42: write 2 and carry 4 tens. Then 5 × 6 = 30, plus the 4 you carried, makes 34. The answer is 342.', viz: { k: 'calc', lines: ['   5 7', ' ×   6', '──────', ' 3 4 2'], say: '57 times 6 equals 342 in column form' } },
      { h: 'Three numbers', p: '7 × 5 × 2 is easier if you do 5 × 2 = 10 first. Then 7 × 10 = 70.' }],
    gen() {
      const k = rnd(0, 3), m = rnd(3, 9);
      if (k === 0) { const a = rnd(13, 99); return num(`${a} × ${m} = ?`, a * m, split(a, m)); }
      if (k === 1) { const a = rnd(112, 989); return num(`${a} × ${m} = ?`, a * m, split(a, m)); }
      if (k === 2) { const a = rnd(6, 19), [b, c] = pick([[5, 2], [5, 4], [5, 6], [2, 5]]); return num(`${a} × ${b} × ${c} = ?`, a * b * c, `Do ${b} × ${c} = ${b * c} first. Then ${a} × ${b * c} = ${a * b * c}.`, { hint: 'Which two numbers make a round number?' }); }
      const a = rnd(24, 180); return num(`One ferry carries ${a} people. How many people can ${m} ferries carry?`, a * m, split(a, m));
    } });

  K(3, '3N3', { id: 'k3-div', title: 'Big division', icon: '🪓',
    hint: 'Start from the left. Divide the hundreds, then the tens, then the ones. Carry down what is left. Use paper!',
    lesson: [
      { h: 'Split it up', p: '68 ÷ 2: 60 ÷ 2 = 30 and 8 ÷ 2 = 4. The answer is 34.' },
      { h: 'Long division', p: '95 ÷ 4: 4 goes into 9 two times, with 1 left. Bring down the 5 to make 15. 4 goes into 15 three times, with 3 left. The answer is 23 remainder 3.', viz: { k: 'calc', lines: ['    2 3', '4 ) 9 5', '    8  ', '    ───', '    1 5', '    1 2', '    ───', '      3'], say: '95 divided by 4 is 23 remainder 3, in long division' } },
      { h: 'Always check', p: '23 × 4 + 3 = 95. If you get back to where you started, your answer is right.' }],
    gen() {
      const d = rnd(2, 9), k = rnd(0, 2), q = k === 0 ? rnd(11, Math.floor(99 / d) > 11 ? Math.floor(99 / d) : 12) : rnd(Math.ceil(100 / d), Math.floor(980 / d)), n = d * q;
      if (k < 2) return num(`${n} ÷ ${d} = ?`, q, `Check by multiplying: ${q} × ${d} = ${n}.`);
      const r = rnd(1, d - 1); return multi(`${n + r} ÷ ${d} = ?`, [q, r], ['remainder', ''], `${q} × ${d} = ${n}, and ${n + r} − ${n} = ${r}.`);
    } });

  K(3, '3N4', { id: 'k3-order', title: 'Brackets and order', icon: '🪆',
    hint: 'Brackets first. Then multiply. Then add and subtract from left to right.',
    lesson: [
      { h: 'Multiply before you add', p: '4 + 3 × 5 is not 35! Multiply first: 3 × 5 = 15. Then 4 + 15 = 19.' },
      { h: 'Brackets go first', p: '(4 + 3) × 5: do the brackets first. 4 + 3 = 7, and 7 × 5 = 35.' },
      { h: 'Same order? Go left to right', p: '50 − 20 + 10: 50 − 20 = 30, then 30 + 10 = 40.' }],
    gen() {
      const a = rnd(2, 9), b = rnd(3, 9), c = rnd(2, 9), d = rnd(2, 9), n = rnd(11, 90);
      return pick([
        () => num(`${n} + ${a} × ${b} = ?`, n + a * b, `Multiply first: ${a} × ${b} = ${a * b}. Then ${n} + ${a * b} = ${n + a * b}.`),
        () => num(`${a * b + n} − ${a} × ${b} = ?`, n, `Multiply first: ${a} × ${b} = ${a * b}. Then ${a * b + n} − ${a * b} = ${n}.`),
        () => num(`(${a} + ${b}) × ${c} = ?`, (a + b) * c, `Brackets first: ${a} + ${b} = ${a + b}. Then ${a + b} × ${c} = ${(a + b) * c}.`),
        () => num(`${c} × (${a + b} − ${a}) = ?`, c * b, `Brackets first: ${a + b} − ${a} = ${b}. Then ${c} × ${b} = ${c * b}.`),
        () => num(`${a} × ${b} + ${c} × ${d} = ?`, a * b + c * d, `${a} × ${b} = ${a * b} and ${c} × ${d} = ${c * d}. Together that is ${a * b + c * d}.`),
        () => num(`${n + 100} − (${n} + ${a}) = ?`, 100 - a, `Brackets first: ${n} + ${a} = ${n + a}. Then ${n + 100} − ${n + a} = ${100 - a}.`)])();
    } });

  K(3, '3N4', { id: 'k3-word', title: 'Two-step problems', icon: '🧠',
    hint: 'What do you need to find out first? Do that step, then use it for the next one.',
    lesson: [
      { h: 'Read it twice', p: 'Ann has 10 sweets. She has 2 fewer than Ben. How many do they have altogether? Be careful: Ann has fewer, so Ben has more.' },
      { h: 'One step at a time', p: 'Step 1: Ben has 10 + 2 = 12. Step 2: altogether they have 10 + 12 = 22.' },
      { h: 'Does it make sense?', p: '23 children go in boats that hold 5. 23 ÷ 5 = 4 remainder 3. Four boats are not enough, so they need 5 boats.' }],
    gen() {
      const [A, B] = pick([['Mei', 'Ken'], ['Hana', 'Leo'], ['Wing', 'Sam'], ['Yan', 'Tom']]), a = rnd(24, 180), x = rnd(5, 20), k = rnd(3, 9);
      return pick([
        () => { const thing = pick(['stickers', 'cards', 'shells']); return num(`${A} has ${a} ${thing}. That is ${x} fewer than ${B} has. How many ${thing} do they have altogether?`, 2 * a + x, `${B} has ${a} + ${x} = ${a + x}. Altogether: ${a} + ${a + x} = ${2 * a + x}.`, { hint: `Who has more, ${A} or ${B}?` }); },
        () => { const thing = pick(['stamps', 'marbles', 'beads']); return num(`${A} has ${a} ${thing}. That is ${x} more than ${B} has. How many ${thing} do they have altogether?`, 2 * a - x, `${B} has ${a} − ${x} = ${a - x}. Altogether: ${a} + ${a - x} = ${2 * a - x}.`, { hint: `Who has more, ${A} or ${B}?` }); },
        () => { const e = rnd(12, 36), s = rnd(10, 30); return num(`A bakery has ${k} trays with ${e} egg tarts on each. It sells ${s}. How many egg tarts are left?`, k * e - s, `${k} × ${e} = ${k * e}. Then ${k * e} − ${s} = ${k * e - s}.`); },
        () => { const e = rnd(12, 30), t = k * e, p = rnd(15, t - 10); return num(`There are ${p} red beads and ${t - p} blue beads. They are shared equally into ${k} bags. How many beads are in each bag?`, e, `${p} + ${t - p} = ${t}. Then ${t} ÷ ${k} = ${e}.`); },
        () => { const p = rnd(6, 18), n = rnd(2, 5), q = rnd(12, 28); return num(`Pens cost $${p} each and notebooks cost $${q} each. How much do ${k} pens and ${n} notebooks cost?`, k * p + n * q, `${k} × $${p} = $${k * p}. ${n} × $${q} = $${n * q}. Together that is $${k * p + n * q}.`); },
        () => { const q = rnd(5, 14), r = rnd(1, k - 1), n = k * q + r; return num(`${n} children cross the harbour in small boats. Each boat holds ${k} children. How many boats do they need?`, q + 1, `${n} ÷ ${k} = ${q} remainder ${r}. The last ${r === 1 ? 'child needs' : r + ' children need'} a boat too, so they need ${q + 1}.`, { hint: 'Nobody can be left behind!' }); }])();
    } });

  K(3, '3N5', { id: 'k3-frac', title: 'Comparing and adding fractions', icon: '🥧',
    hint: 'The bottom number is the size of the pieces. A bigger bottom number means smaller pieces.',
    lesson: [
      { h: 'Same amount, different name', p: '1/2 and 2/4 are the same amount. If you multiply the top and bottom by the same number, the fraction stays equal.', viz: { k: 'frac', n: 2, d: 4 } },
      { h: 'Which is bigger?', p: 'Same bottom: more pieces is bigger, so 4/7 > 2/7. Same top: bigger pieces win, so 3/4 > 3/8.' },
      { h: 'Adding', p: '2/7 + 3/7: the pieces are the same size, so just add how many there are. It is 5/7. The bottom number does not change.', viz: { k: 'frac', n: 5, d: 7 } }],
    gen() {
      const d = rnd(4, 12), a = rnd(1, d - 2), b = rnd(1, d - 1 - a), s = a + b;
      return pick([
        () => { const D = rnd(2, 6), n = rnd(1, D - 1), k = rnd(2, 4); return num(`${n}/${D} = ▢/${D * k}.  What is ▢?`, n * k, `The bottom was multiplied by ${k}, so multiply the top by ${k} too: ${n} × ${k} = ${n * k}.`, { hint: 'What was the bottom number multiplied by?', viz: { k: 'frac', n, d: D } }); },
        () => { let n = rnd(1, d - 1); if (n === a) n = a + 1; return choice(`Which sign makes this true?  ${a}/${d} ▢ ${n}/${d}`, a > n ? '>' : '<', ['>', '<', '='], 'The pieces are the same size, so more pieces is bigger.'); },
        () => { let e = rnd(3, 12); if (e === d) e++; const n = rnd(1, Math.min(d, e) - 1); return choice(`Which sign makes this true?  ${n}/${d} ▢ ${n}/${e}`, d < e ? '>' : '<', ['>', '<', '='], `${n}/${Math.min(d, e)} has bigger pieces, so it is the bigger fraction.`); },
        () => choice(`${a}/${d} + ${b}/${d} = ?`, `${s}/${d}`, [`${s}/${2 * d}`, `${s + 1}/${d}`, `${s - 1}/${d}`], `Add the tops: ${a} + ${b} = ${s}. The pieces are still 1/${d} each.`),
        () => choice(`${s}/${d} − ${a}/${d} = ?`, `${b}/${d}`, [`${b + 1}/${d}`, `${s + a}/${d}`, `${b}/${2 * d}`], `Subtract the tops: ${s} − ${a} = ${b}. The bottom stays ${d}.`),
        () => { const D = pick([3, 4, 5, 6]), n = rnd(2, D - 1), g = rnd(2, 6); return num(`A box has ${D * g} buns. ${n}/${D} of them are pineapple buns. How many is that?`, n * g, `1/${D} of ${D * g} is ${g}. So ${n}/${D} is ${n} × ${g} = ${n * g}.`, { hint: `Find 1/${D} first by dividing by ${D}.` }); }])();
    } });

  K(3, '3M2, 3M4', { id: 'k3-time', title: '24-hour time', icon: '🚄',
    hint: 'After noon, add 12 to the hour: 3 p.m. is 15:00. Midnight is 00:00.',
    lesson: [
      { h: 'The 24-hour clock', p: 'Trains and airports use 24-hour time. Morning looks the same: 8:15 a.m. is 08:15. After noon, add 12 to the hour: 3:45 p.m. is 15:45.' },
      { h: 'Two special ones', p: '12:30 p.m. is 12:30. But 12:30 a.m., just after midnight, is 00:30.' },
      { h: 'Working out times', p: 'A train leaves at 14:40 and takes 35 minutes. 20 minutes gets you to 15:00. The other 15 minutes makes it 15:15.' }],
    gen() {
      const t = rnd(0, 1435), h = Math.floor(t / 60), m = t % 60, h12 = `${h % 12 || 12}:${two(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`;
      return pick([
        () => choice(`What is ${h12} in 24-hour time?`, clock(t), [clock((t + 720) % 1440), clock((t + 60) % 1440), clock((t + 660) % 1440)], `${h12} is ${clock(t)}.`),
        () => choice(`What is ${clock(t)} in 12-hour time?`, h12, [`${h % 12 || 12}:${two(m)} ${h < 12 ? 'p.m.' : 'a.m.'}`, `${(h + 1) % 12 || 12}:${two(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`, `${(h + 2) % 12 || 12}:${two(m)} ${h < 12 ? 'a.m.' : 'p.m.'}`], `${clock(t)} is ${h12}.`, { hint: 'If the hour is more than 12, take away 12 and say p.m.' }),
        () => { const s = rnd(7, 20) * 60 + rnd(1, 11) * 5, len = rnd(3, 11) * 5, e = s + len; return choice(`A train leaves at ${clock(s)} and takes ${len} minutes. When does it arrive?`, clock(e), [clock(e + 10), clock(e - 5), clock(e + 60)], `${len} minutes after ${clock(s)} is ${clock(e)}.`, { hint: 'Count on to the next hour first.' }); },
        () => { const s = rnd(6, 11), len = rnd(3, 11); return num(`A shop opens at ${two(s)}:30 and closes at ${two(s + len)}:30. How many hours is it open?`, len, `${s + len} − ${s} = ${len} hours.`, { unit: 'hours', hint: 'The minutes match, so just compare the hours.' }); }])();
    } });

  K(3, '3M1, 3M3, 3M5', { id: 'k3-units', title: 'Mixed units', icon: '⚖️',
    hint: '1 cm = 10 mm.  1 m = 100 cm.  1 km = 1000 m.  1 kg = 1000 g.  1 L = 1000 mL.',
    lesson: [
      { h: 'Two units together', p: '1 kg 30 g means 1000 g and 30 g more. That is 1030 g, not 130 g.' },
      { h: 'Tiny lengths', p: 'There are 10 millimetres in 1 centimetre. So 4 cm 3 mm = 43 mm.' }],
    gen() {
      const [B, S, f] = pick([['cm', 'mm', 10], ['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['L', 'mL', 1000]]), b = rnd(1, 9), s = f === 10 ? rnd(1, 9) : f === 100 ? rnd(2, 98) : pick([rnd(2, 99), rnd(101, 980)]), t = b * f + s;
      if (Math.random() < .5) return num(`${b} ${B} ${s} ${S} = ▢ ${S}`, t, `${b} ${B} = ${b * f} ${S}, and ${s} more makes ${t} ${S}.`, { unit: S });
      if (Math.random() < .6) return multi(`${t} ${S} = ▢ ${B} ▢ ${S}`, [b, s], [B, S], `${b * f} ${S} is ${b} ${B}, and ${s} ${S} is left.`);
      return num(`A rope, bag or bottle measures ${b + 1} ${B}. You use ${s} ${S} of it. How many ${S} are left?`.replace('A rope, bag or bottle measures', { cm: 'A strip of paper is', m: 'A rope is', km: 'A path is', kg: 'A bag of rice weighs', L: 'A tank holds' }[B]).replace('You use', B === 'km' ? 'You walk' : 'You use'), (b + 1) * f - s, `${b + 1} ${B} = ${(b + 1) * f} ${S}. Then ${(b + 1) * f} − ${s} = ${(b + 1) * f - s} ${S}.`, { unit: S });
    } });

  K(3, '3S1, 3S2', { id: 'k3-shape', title: 'Triangles and quadrilaterals', icon: '📐',
    hint: 'Look at how many sides are equal, and whether there is a right angle or parallel sides.',
    lesson: [
      { h: 'Kinds of triangles', p: 'Equilateral: all 3 sides are equal. Isosceles: 2 sides are equal. Scalene: no sides are equal. Right-angled: it has a square corner.' },
      { h: 'Parallel lines', p: 'Parallel lines stay the same distance apart and never meet, like train tracks.' },
      { h: 'Parallelogram or trapezium?', p: 'A parallelogram has 2 pairs of parallel sides. A trapezium has only 1 pair. In Canada, a trapezium is called a trapezoid.' },
      { h: 'Can it be a triangle?', p: 'Any two sides together must be longer than the third side. Sides of 2, 3 and 9 cannot reach each other!' }],
    gen() {
      const tri = () => { const a = rnd(4, 9), b = a + rnd(1, 3), c = b + 1; return pick([[[a, a, a], 'Equilateral', 'All three sides are equal.'], [[a, a, b], 'Isosceles', 'Two sides are equal.'], [[a, b, c], 'Scalene', 'No sides are equal.']]); };
      return pick([
        () => { const [s, n, w] = tri(); return choice(`A triangle has sides of ${s.join(' cm, ')} cm. What is the best name for it?`, n, ['Equilateral', 'Isosceles', 'Scalene'], w); },
        () => { const good = tri()[0], bad = () => { const a = rnd(2, 5), b = rnd(2, 5); return `${a}, ${b}, ${a + b + rnd(1, 4)}`; }; const set = new Set(); while (set.size < 3) set.add(bad()); return choice('Which three lengths (in cm) can make a triangle?', good.join(', '), [...set], `The two shorter sides of ${good.join(', ')} add up to more than the longest side.`, { hint: 'Add the two shorter sides. Is the total more than the longest side?' }); },
        () => { const [q, a, w, y] = pick([
          ['Which shape has only one pair of parallel sides?', 'Trapezium', ['Parallelogram', 'Rectangle', 'Square'], 'The others all have two pairs.'],
          ['Which of these is always a parallelogram?', 'Rectangle', ['Triangle', 'Trapezium', 'Circle'], 'A rectangle has two pairs of parallel sides.'],
          ['A triangle has a right angle and two equal sides. What is it?', 'Right-angled isosceles triangle', ['Equilateral triangle', 'Scalene triangle', 'Parallelogram'], 'It is both right-angled and isosceles.'],
          ['What do we call lines that stay the same distance apart?', 'Parallel', ['Perpendicular', 'Curved', 'Crossed'], 'Parallel lines never meet.'],
          ['What do we call lines that meet at a right angle?', 'Perpendicular', ['Parallel', 'Equal', 'Curved'], 'A corner of a book shows perpendicular edges.'],
          ['An angle smaller than a right angle is called…', 'Acute', ['Obtuse', 'Straight', 'Parallel'], 'Acute angles are sharp. Obtuse angles are wider than a right angle.'],
          ['Which sentence is true?', 'Every equilateral triangle is also isosceles', ['Every isosceles triangle is equilateral', 'A trapezium has three sides', 'A square is not a parallelogram'], 'If all three sides are equal, then two sides are equal as well.']]); return choice(q, a, w, y); },
        () => { const a = rnd(5, 20), b = rnd(3, 15) + 20; return num(`A parallelogram has one side of ${a} cm and the side next to it is ${b} cm. How long is the side opposite the ${a} cm side?`, a, 'Opposite sides of a parallelogram are equal.', { unit: 'cm', hint: 'What is special about opposite sides?' }); }])();
    } });

  /* ---- Primary 4: the stretch ---- */
  K(4, '4N1, 4N2', { id: 'k4-mult', title: 'Two-digit × two-digit', icon: '🏗️',
    hint: 'Split the second number into tens and ones. Multiply by each part, then add. Use paper!',
    lesson: [
      { h: 'Tens, then ones', p: '34 × 12 means 34 × 10 and 34 × 2. That is 340 + 68 = 408.', viz: { k: 'calc', lines: ['    3 4', ' ×  1 2', '───────', '    6 8', '  3 4 0', '───────', '  4 0 8'], say: '34 times 12 is 408, in column form' } },
      { h: 'Be clever', p: '25 × 53 × 4 looks hard. But 25 × 4 = 100, so it is just 100 × 53 = 5300.' },
      { h: 'Dividing by two digits', p: '96 ÷ 12: think 12 times what makes 96? 12 × 8 = 96, so the answer is 8.' }],
    gen() {
      const a = rnd(12, 98), b = rnd(12, 49);
      return pick([
        () => num(`${a} × ${b} = ?`, a * b, `${a} × ${b - b % 10} = ${a * (b - b % 10)}${b % 10 ? ` and ${a} × ${b % 10} = ${a * (b % 10)}` : ''}. The answer is ${a * b}.`),
        () => { const [x, y] = pick([[25, 4], [50, 2], [5, 20]]), n = rnd(11, 98); return num(`${x} × ${n} × ${y} = ?`, x * y * n, `${x} × ${y} = 100, so the answer is ${100 * n}.`, { hint: 'Which two numbers make 100?' }); },
        () => { const q = rnd(3, 19); return num(`${b * q} ÷ ${b} = ?`, q, `${b} × ${q} = ${b * q}.`, { hint: `Try multiplying ${b} by different numbers.` }); },
        () => { const q = rnd(3, 12), r = rnd(1, b - 1); return multi(`${b * q + r} ÷ ${b} = ?`, [q, r], ['remainder', ''], `${b} × ${q} = ${b * q}, and ${r} is left.`, { hint: `Find the biggest multiple of ${b} that fits.` }); }])();
    } });

  const primes = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
  K(4, '4N2, 4N3', { id: 'k4-fact', title: 'Factors, multiples and primes', icon: '🧱',
    hint: 'Factors divide a number exactly. Multiples are in its times table. A prime has exactly two factors.',
    lesson: [
      { h: 'Factors', p: 'Factors of 12 divide it exactly: 1, 2, 3, 4, 6 and 12. Find them in pairs: 1 × 12, 2 × 6, 3 × 4.' },
      { h: 'Multiples', p: 'Multiples of 7 are in the 7 times table: 7, 14, 21, 28… They go on forever.' },
      { h: 'Prime numbers', p: 'A prime number has exactly two factors, 1 and itself. 7 is prime. 9 is not, because 3 × 3 = 9. The number 1 is not prime.' },
      { h: 'A trick for 3', p: 'Add up the digits. If the total divides by 3, so does the number. For 471: 4 + 7 + 1 = 12, so 471 divides by 3.' }],
    gen() {
      const n = pick([12, 16, 18, 20, 24, 28, 30, 32, 36, 40, 42, 45, 48, 50, 54, 60]), f = factors(n);
      return pick([
        () => { const inner = f.slice(1, -1), a = pick(inner), wrong = shuffle(Array.from({ length: 20 }, (_, i) => i + 2).filter((x) => n % x)); return choice(`Which number is a factor of ${n}?`, a, wrong.slice(0, 3), `${a} × ${n / a} = ${n}.`); },
        () => num(`How many factors does ${n} have? (Count 1 and ${n} too.)`, f.length, `The factors are ${f.join(', ')}. That is ${f.length}.`, { hint: 'Find them in pairs, starting with 1.' }),
        () => { const p = pick(primes.slice(3)), not = shuffle([9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 63, 69, 77, 81, 87, 91]).slice(0, 3); return choice('Which one is a prime number?', p, not, `${p} can only be divided by 1 and ${p}. The others have more factors: ${not.map((x) => `${x} = ${factors(x)[1]} × ${x / factors(x)[1]}`).join(', ')}.`, { hint: 'Test each one: does it divide by 2, 3, 5 or 7?' }); },
        () => { const m = rnd(6, 12), over = rnd(3, 8) * 10; const a = (Math.floor(over / m) + 1) * m; return num(`What is the smallest multiple of ${m} that is greater than ${over}?`, a, `${a / m} × ${m} = ${a}. The one before it is only ${a - m}.`); },
        () => { const t = rnd(40, 300) * 3, w = new Set(); while (w.size < 3) { const x = rnd(120, 900); if (x % 3) w.add(x); } return choice('Which number can be divided by 3 exactly?', t, [...w], `The digits of ${t} add up to ${String(t).split('').reduce((x, y) => x + Number(y), 0)}, which divides by 3.`, { hint: 'Add up the digits of each number.' }); }])();
    } });

  K(4, '4N4', { id: 'k4-lcm', title: 'LCM and HCF', icon: '🔗',
    hint: 'For the LCM, list multiples until they match. For the HCF, list factors and take the biggest match.',
    lesson: [
      { h: 'Lowest common multiple (LCM)', p: 'Multiples of 4: 4, 8, 12, 16… Multiples of 6: 6, 12, 18… The first number in both lists is 12. So the LCM of 4 and 6 is 12.' },
      { h: 'Highest common factor (HCF)', p: 'Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. The biggest one in both lists is 6. So the HCF is 6.' }],
    gen() {
      const g = rnd(2, 6), [x, y] = pick([[1, 2], [2, 3], [3, 4], [2, 5], [3, 5], [1, 3], [4, 5]]), a = g * x, b = g * y, l = g * x * y;
      return pick([
        () => num(`What is the LCM (lowest common multiple) of ${a} and ${b}?`, l, `${l} = ${a} × ${l / a} and ${l} = ${b} × ${l / b}. Nothing smaller is in both tables.`, { hint: `List the multiples of ${b}. Which is the first one that ${a} divides into?` }),
        () => { const k = rnd(2, 3) * g, p = k * x, q = k * y; return num(`What is the HCF (highest common factor) of ${p} and ${q}?`, k, `${p} = ${k} × ${x} and ${q} = ${k} × ${y}. Nothing bigger divides both.`, { hint: `List all the factors of ${p}. Which is the biggest that also divides ${q}?` }); },
        () => num(`One light flashes every ${a} seconds and another flashes every ${b} seconds. They flash together now. After how many seconds will they next flash together?`, l, `You need the LCM of ${a} and ${b}, which is ${l}.`, { unit: 'seconds', hint: 'Which times are in both lists?' })])();
    } });

  K(4, '4N6', { id: 'k4-frac', title: 'Mixed numbers', icon: '🍰',
    hint: 'How many whole ones can you make? What is left over?',
    lesson: [
      { h: 'More than one whole', p: '7/3 means seven thirds. Three thirds make a whole, so you get 2 wholes and 1/3 left: 2 1/3. This is a mixed number.' },
      { h: 'Going back', p: '2 1/3 as a fraction: 2 × 3 = 6 thirds, plus 1 more is 7 thirds. That is 7/3.' },
      { h: 'Lowest terms', p: '6/8: both numbers divide by 2, so 6/8 = 3/4. Nothing else divides both, so 3/4 is in lowest terms.' }],
    gen() {
      const d = rnd(3, 9), w = rnd(1, 5), n = rnd(1, d - 1), top = w * d + n;
      return pick([
        () => multi(`Write ${top}/${d} as a mixed number:  ▢ and ▢/${d}`, [w, n], ['and', `/ ${d}`], `${top} ÷ ${d} = ${w} remainder ${n}. That is ${w} and ${n}/${d}.`),
        () => num(`${w} and ${n}/${d} = ▢/${d}.  What is ▢?`, top, `${w} × ${d} = ${w * d}, plus ${n} is ${top}.`, { hint: `How many pieces of size 1/${d} are in ${w} ${w === 1 ? 'whole' : 'wholes'}?` }),
        () => { let D = rnd(3, 8), N = rnd(1, D - 1); const g = gcd(N, D); D /= g; N /= g; const k = rnd(2, 5); return choice(`What is ${N * k}/${D * k} in lowest terms?`, `${N}/${D}`, [`${N + 1}/${D + 1}`, `${N}/${D + 1}`, `${N}/${D + 2}`], `Divide the top and bottom by ${k}: ${N}/${D}.`, { hint: 'What number divides both the top and the bottom?' }); },
        () => { const a = rnd(1, d - 1), b = rnd(d - a, d - 1), s = a + b; return num(`${a}/${d} + ${b}/${d} + 1 = ▢/${d}.  What is ▢?`, s + d, `1 whole is ${d}/${d}. ${a} + ${b} + ${d} = ${s + d}.`, { hint: `How many ${d}ths make 1 whole?` }); }])();
    } });

  K(4, '4N7, 4N8', { id: 'k4-dec', title: 'Decimals', icon: '🔘',
    hint: 'The first place after the point is tenths. The second is hundredths. Line up the points when you add.',
    lesson: [
      { h: 'Tenths and hundredths', p: '0.3 means 3 tenths, or 3/10. 0.25 means 25 hundredths, or 25/100.' },
      { h: 'Longer is not always bigger', p: '0.5 is bigger than 0.35. Think of 0.5 as 0.50: fifty hundredths is more than thirty-five.' },
      { h: 'Adding decimals', p: 'Line up the points: 2.4 + 1.35 is 2.40 + 1.35 = 3.75.', viz: { k: 'calc', lines: ['   2.40', ' + 1.35', '───────', '   3.75'], say: '2.40 plus 1.35 equals 3.75' } }],
    gen() {
      const a = rnd(2, 95) * 10, b = rnd(101, 899);
      return pick([
        () => { const n = rnd(1, 9); return num(`Write ${n}/10 as a decimal.`, n / 10, `${n}/10 is ${n} tenths, which is ${n / 10}.`); },
        () => { const n = rnd(1, 99); return num(`Write ${n}/100 as a decimal.`, n / 100, `${n}/100 is ${dec(n)}.`); },
        () => { const t = rnd(2, 9), h = rnd(11, t * 10 - 1); return choice(`Which sign makes this true?  0.${t} ▢ ${dec(h)}`, '>', ['>', '<', '='], `0.${t} is the same as 0.${t}0, and ${t * 10} hundredths is more than ${h} hundredths.`, { hint: `Think of 0.${t} as 0.${t}0.` }); },
        () => num(`${dec(a)} + ${dec(b)} = ?`, (a + b) / 100, `Line up the points. ${(a / 100).toFixed(2)} + ${(b / 100).toFixed(2)} = ${((a + b) / 100).toFixed(2)}.`),
        () => num(`${dec(a + b)} − ${dec(b)} = ?`, a / 100, `Check by adding: ${dec(a)} + ${dec(b)} = ${dec(a + b)}.`),
        () => { const [B, S] = pick([['L', 'mL'], ['kg', 'g'], ['km', 'm']]), n = rnd(11, 95) * 50; return num(`${n / 1000} ${B} = ▢ ${S}`, n, `1 ${B} = 1000 ${S}, so ${n / 1000} ${B} = ${n} ${S}.`, { unit: S, hint: 'Multiply by 1000.' }); }])();
    } });

  K(4, '4M1, 4M2', { id: 'k4-area', title: 'Perimeter and area', icon: '🟩',
    hint: 'Rectangle perimeter = (length + width) × 2.  Rectangle area = length × width.',
    lesson: [
      { h: 'Perimeter formula', p: 'A rectangle has two lengths and two widths. Perimeter = (length + width) × 2. Here it is (8 + 5) × 2 = 26 cm.', viz: { k: 'rect', w: 8, h: 5 } },
      { h: 'Area formula', p: 'Area = length × width. Here it is 8 × 5 = 40 square centimetres.', viz: { k: 'rect', w: 8, h: 5 } },
      { h: 'Cut up tricky shapes', p: 'Split an L shape into two rectangles. Find each area, then add. This one is 9 × 3 = 27 and 4 × 4 = 16. Altogether that is 43.', viz: { k: 'ell', W: 9, H: 7, w: 4, b: 3 } }],
    gen() {
      const w = rnd(6, 24), h = rnd(3, 12);
      return pick([
        () => num('What is the perimeter of this rectangle?', (w + h) * 2, `(${w} + ${h}) × 2 = ${(w + h) * 2} cm.`, { unit: 'cm', viz: { k: 'rect', w, h } }),
        () => num('What is the area of this rectangle?', w * h, `${w} × ${h} = ${w * h} square cm.`, { unit: 'square cm', viz: { k: 'rect', w, h } }),
        () => num(`A square has a perimeter of ${4 * h} cm. How long is each side?`, h, `A square has 4 equal sides: ${4 * h} ÷ 4 = ${h} cm.`, { unit: 'cm', hint: 'A square has 4 equal sides.' }),
        () => num(`A rectangle has an area of ${w * h} square cm. It is ${w} cm long. How wide is it?`, h, `${w * h} ÷ ${w} = ${h} cm.`, { unit: 'cm', hint: `${w} times what makes ${w * h}?` }),
        () => { const W = rnd(7, 12), H = rnd(6, 10), x = rnd(3, W - 3), b = rnd(2, H - 3), a = W * b + x * (H - b); return num('What is the area of this L shape?', a, `The bottom is ${W} × ${b} = ${W * b}. The top is ${x} × ${H - b} = ${x * (H - b)}. Together that is ${a} square cm.`, { unit: 'square cm', viz: { k: 'ell', W, H, w: x, b }, hint: 'Cut it into two rectangles. Find each area, then add.' }); }])();
    } });
})(window.HT);
