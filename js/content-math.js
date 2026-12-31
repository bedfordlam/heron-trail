/* BC Grade 3 Mathematics. Questions are generated, so practice never runs out. */
(function (HT) {
  const { rnd, pick, choice, num, shuffle } = HT;
  const M = (o) => HT.topic(Object.assign({ subject: 'math', src: 'BC' }, o));
  const money = (c) => '$' + Math.floor(c / 100) + '.' + String(c % 100).padStart(2, '0');

  M({ id: 'm-place', title: 'Numbers to 1000', icon: '🔢',
    hint: 'Read the digits from left to right: hundreds, tens, ones.',
    lesson: [
      { h: 'Every digit has a home', p: 'In 352, the 3 means 3 hundreds (300), the 5 means 5 tens (50) and the 2 means 2 ones (2).', viz: { k: 'blocks', h: 3, t: 5, o: 2 } },
      { h: 'Zero holds a place', p: 'In 407 there are no tens. The 0 keeps the tens place, so the 4 still means 400. Without it, we would read 47!', viz: { k: 'blocks', h: 4, t: 0, o: 7 } },
      { h: 'Comparing numbers', p: 'Start with the hundreds. If they match, look at the tens, then the ones. 618 is greater than 599 because 6 hundreds is more than 5 hundreds.' }],
    gen() {
      const n = rnd(101, 998), h = Math.floor(n / 100), t = Math.floor(n / 10) % 10, o = n % 10;
      switch (rnd(0, 4)) {
        case 0: return num('What number do the blocks show?', n, `${h} hundreds, ${t} tens and ${o} ones make ${n}.`, { viz: { k: 'blocks', h, t, o } });
        case 1: {
          const i = rnd(0, 2), d = [h, t, o][i], v = d * [100, 10, 1][i], name = ['hundreds', 'tens', 'ones'][i];
          return num(`How much is the digit in the ${name} place worth in ${n}?`, v, `The ${name} digit is ${d}, so it is worth ${v}.`);
        }
        case 2: {
          let m = rnd(101, 998); if (m === n) m++;
          return choice(`Which sign makes this true?  ${n} ▢ ${m}`, n > m ? '>' : '<', ['>', '<', '='], `${Math.max(n, m)} is greater. The open side of the sign faces the bigger number.`);
        }
        case 3: {
          const step = pick([10, 100]), a = rnd(101, 880);
          return num(`What is ${step} more than ${a}?`, a + step, `Add 1 to the ${step === 10 ? 'tens' : 'hundreds'}: ${a} + ${step} = ${a + step}.`);
        }
        default: {
          const set = [n]; while (set.length < 4) { const x = rnd(101, 998); if (!set.includes(x)) set.push(x); }
          return choice('Which number is the greatest?', Math.max(...set), set, 'Compare the hundreds first, then the tens, then the ones.');
        }
      }
    } });

  M({ id: 'm-add', title: 'Add and subtract to 1000', icon: '➕',
    hint: 'Break the numbers into hundreds, tens and ones. Work on one part at a time.',
    lesson: [
      { h: 'Split and add', p: '246 + 132: add the hundreds (200 + 100 = 300), the tens (40 + 30 = 70) and the ones (6 + 2 = 8). 300 + 70 + 8 = 378.' },
      { h: 'Trade when you need to', p: '158 + 27: the ones make 15. That is 1 ten and 5 ones, so trade 10 ones for a ten. The answer is 185.' },
      { h: 'Subtract by adding up', p: '302 − 298: count up from 298. 298 to 300 is 2, and 300 to 302 is 2 more. The difference is 4.' },
      { h: 'Estimate first', p: '397 + 204 is close to 400 + 200 = 600. If your answer is far from 600, check it again.' }],
    gen() {
      const k = rnd(0, 3);
      if (k === 0) { const a = rnd(100, 600), b = rnd(20, 380); return num(`${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}.`); }
      if (k === 1) { const a = rnd(200, 999), b = rnd(20, a - 50); return num(`${a} − ${b} = ?`, a - b, `Check by adding: ${a - b} + ${b} = ${a}.`); }
      if (k === 2) {
        const a = rnd(120, 480), b = rnd(110, 450), [thing, where] = pick([['books', 'library'], ['shells', 'museum'], ['cranberries', 'bowl'], ['stickers', 'shop']]);
        return Math.random() < .5
          ? num(`A ${where} has ${a} ${thing}. Then ${b} more arrive. How many ${thing} are there now?`, a + b, `More arrive, so add: ${a} + ${b} = ${a + b}.`)
          : num(`A ${where} has ${a + b} ${thing}. Then ${b} are taken away. How many ${thing} are left?`, a, `Some are taken away, so subtract: ${a + b} − ${b} = ${a}.`);
      }
      const x = rnd(1, 5) * 100 + pick([-3, -2, -1, 1, 2, 3]), y = rnd(1, 4) * 100 + pick([-3, -2, -1, 1, 2, 3]), e = Math.round(x / 100) * 100 + Math.round(y / 100) * 100;
      return choice(`Without working it out exactly, ${x} + ${y} is closest to…`, e, [e + 100, e - 100, e + 200], `${x} is near ${Math.round(x / 100) * 100} and ${y} is near ${Math.round(y / 100) * 100}. Together that is about ${e}.`);
    } });

  M({ id: 'm-facts', title: 'Facts to 20', icon: '⚡',
    hint: 'Make a ten, or use a double you already know.',
    lesson: [
      { h: 'Make a ten', p: '8 + 5: take 2 from the 5 to turn the 8 into 10. Then 10 + 3 = 13.' },
      { h: 'Near doubles', p: '6 + 7 is one more than 6 + 6. 6 + 6 = 12, so 6 + 7 = 13.' },
      { h: 'Fact families', p: 'If you know 9 + 6 = 15, you also know 6 + 9 = 15, 15 − 9 = 6 and 15 − 6 = 9.' }],
    gen() {
      const a = rnd(2, 10), b = rnd(2, 10);
      return Math.random() < .5 ? num(`${a} + ${b} = ?`, a + b, `${a} + ${b} = ${a + b}.`)
        : num(`${a + b} − ${a} = ?`, b, `Think of adding: ${a} + ${b} = ${a + b}, so ${a + b} − ${a} = ${b}.`);
    } });

  M({ id: 'm-mult', title: 'Multiplication', icon: '✖️',
    hint: 'Count the rows, then count how many are in each row. Skip-count to find the total.',
    lesson: [
      { h: 'Equal groups', p: '3 × 4 means 3 groups of 4. You can add the groups: 4 + 4 + 4 = 12.', viz: { k: 'array', r: 3, c: 4 } },
      { h: 'Arrays', p: 'An array is made of equal rows. This one has 2 rows of 5, so 2 × 5 = 10.', viz: { k: 'array', r: 2, c: 5 } },
      { h: 'Turn it around', p: '2 rows of 5 and 5 rows of 2 both make 10. You can multiply in either order.', viz: { k: 'array', r: 5, c: 2 } }],
    gen() {
      const r = rnd(2, 5), c = rnd(2, 6), p = r * c, sum = Array(r).fill(c).join(' + ');
      switch (rnd(0, 3)) {
        case 0: return num('How many dots are there in all?', p, `${r} rows of ${c}: ${sum} = ${p}.`, { viz: { k: 'array', r, c } });
        case 1: {
          const wrong = [`${r} + ${c}`, `${r + 1} × ${c}`, `${r} × ${c + 1}`];
          return choice(`Which one is the same as ${sum}?`, `${r} × ${c}`, wrong, `There are ${r} groups of ${c}, so it is ${r} × ${c}.`);
        }
        case 2: {
          const [box, item] = pick([['nests', 'eggs'], ['tide pools', 'crabs'], ['bags', 'apples'], ['boats', 'people']]);
          return num(`There are ${r} ${box} with ${c} ${item} in each. How many ${item} are there?`, p, `${r} groups of ${c}: ${sum} = ${p}.`);
        }
        default: return num(`${r} × ${c} = ?`, p, `${sum} = ${p}.`);
      }
    } });

  M({ id: 'm-div', title: 'Division', icon: '➗',
    hint: 'Share them out one at a time, or keep taking away equal groups.',
    lesson: [
      { h: 'Sharing', p: 'Share 12 berries between 3 friends. Each friend gets 4, so 12 ÷ 3 = 4.', viz: { k: 'array', r: 3, c: 4 } },
      { h: 'Grouping', p: 'Put 10 pencils in groups of 2. Take away 2 again and again: you make 5 groups, so 10 ÷ 2 = 5.' },
      { h: 'Multiplication helps', p: 'To find 15 ÷ 5, think: 5 times what makes 15? 5 × 3 = 15, so the answer is 3.' }],
    gen() {
      const g = rnd(2, 5), e = rnd(2, 6), n = g * e;
      switch (rnd(0, 2)) {
        case 0: return num(`Share ${n} ${pick(['stickers', 'berries', 'crackers', 'marbles'])} equally between ${g} friends. How many does each friend get?`, e, `${g} × ${e} = ${n}, so ${n} ÷ ${g} = ${e}.`, { viz: { k: 'pile', n } });
        case 1: return num(`Put ${n} ${pick(['pencils', 'shells', 'buttons', 'beads'])} into groups of ${e}. How many groups can you make?`, g, `${g} groups of ${e} make ${n}.`, { viz: { k: 'pile', n } });
        default: return num(`${n} ÷ ${g} = ?`, e, `${g} × ${e} = ${n}, so ${n} ÷ ${g} = ${e}.`);
      }
    } });

  M({ id: 'm-frac', title: 'Fractions', icon: '🍕',
    hint: 'The bottom number is how many equal parts there are. The top number is how many we are talking about.',
    lesson: [
      { h: 'Equal parts', p: 'A fraction names part of something split into equal parts. This bar has 4 equal parts and 3 are coloured. That is 3/4, or three quarters.', viz: { k: 'frac', n: 3, d: 4 } },
      { h: 'Top and bottom', p: 'In 2/5, the 5 tells us there are 5 equal parts in the whole. The 2 tells us we have 2 of them.', viz: { k: 'frac', n: 2, d: 5 } },
      { h: 'Part of a group', p: 'Fractions work for groups too. If 1 out of 3 birds is a heron, then 1/3 of the birds are herons.' }],
    gen() {
      const d = pick([2, 3, 4, 5, 6, 8]), n = rnd(1, d - 1), f = `${n}/${d}`;
      const wrong = shuffle([`${n}/${d + 1}`, `${d}/${n}`, `${n + 1}/${d + 1}`, `${n}/${d + 2}`]);
      switch (rnd(0, 3)) {
        case 0: return choice('What fraction is coloured?', f, wrong, `${n} of the ${d} equal parts are coloured, so it is ${f}.`, { viz: { k: 'frac', n, d } });
        case 1: return num(`A pizza is cut into ${d} equal slices. You eat ${n}. How many slices are left?`, d - n, `${d} − ${n} = ${d - n}. That is ${d - n}/${d} of the pizza.`);
        case 2: return num(`In the fraction ${f}, how many equal parts make the whole?`, d, `The bottom number tells you: ${d} equal parts.`);
        default: return choice(`There are ${d} ducks. ${n} ${n === 1 ? 'is' : 'are'} swimming. What fraction of the ducks ${n === 1 ? 'is' : 'are'} swimming?`, f, wrong, `${n} out of ${d} is ${f}.`);
      }
    } });

  M({ id: 'm-pat', title: 'Patterns', icon: '🧵',
    hint: 'Find how much the number changes from one step to the next.',
    lesson: [
      { h: 'Growing patterns', p: '4, 7, 10, 13… Each number is 3 more. The rule is: start at 4 and add 3 each time.' },
      { h: 'Shrinking patterns', p: '50, 45, 40, 35… Each number is 5 less. The rule is: start at 50 and subtract 5 each time.' },
      { h: 'Doubling patterns', p: '2, 4, 8, 16… Each number is double the one before it.' }],
    gen() {
      const s = pick([2, 3, 4, 5, 10, 25]), up = Math.random() < .6, a = up ? rnd(1, 90) : rnd(5 * s + 1, 5 * s + 100);
      const seq = [0, 1, 2, 3, 4].map((i) => a + (up ? 1 : -1) * i * s);
      const rule = `${up ? 'add' : 'subtract'} ${s}`;
      if (Math.random() < .35) return choice(`What is the rule?  ${seq.join(', ')}`, `Start at ${a}, ${rule}`, [`Start at ${a}, ${up ? 'subtract' : 'add'} ${s}`, `Start at ${a}, ${up ? 'add' : 'subtract'} ${s + 1}`, `Start at ${s}, ${up ? 'add' : 'subtract'} ${s + 1}`], `Each step you ${rule}.`);
      const i = rnd(1, 4), show = seq.map((x, j) => (j === i ? '▢' : x)).join(', ');
      return num(`What number is missing?  ${show}`, seq[i], `The rule is ${rule} each time.`);
    } });

  M({ id: 'm-eq', title: 'Mystery numbers', icon: '🔍',
    hint: 'Both sides of the equals sign must be worth the same.',
    lesson: [
      { h: 'Find the mystery number', p: '▢ + 6 = 14. What goes with 6 to make 14? Count up from 6, or work out 14 − 6. The mystery number is 8.' },
      { h: 'Equals means "the same as"', p: 'Both sides of = have the same value. 9 + 3 = 12 is true, and so is 12 = 9 + 3.' }],
    gen() {
      const a = rnd(3, 40), b = rnd(3, 40), s = a + b;
      switch (rnd(0, 3)) {
        case 0: return num(`▢ + ${b} = ${s}.  What is ▢?`, a, `${s} − ${b} = ${a}.`);
        case 1: return num(`${a} + ▢ = ${s}.  What is ▢?`, b, `${s} − ${a} = ${b}.`);
        case 2: return num(`▢ − ${b} = ${a}.  What is ▢?`, s, `Put it back together: ${a} + ${b} = ${s}.`);
        default: return num(`${s} − ▢ = ${a}.  What is ▢?`, b, `${s} − ${a} = ${b}.`);
      }
    } });

  M({ id: 'm-meas', title: 'Measuring', icon: '📏',
    hint: '100 cm = 1 m.  1000 m = 1 km.  1000 g = 1 kg.  1000 mL = 1 L.',
    lesson: [
      { h: 'How long?', p: 'Use centimetres for small things, metres for rooms and kilometres for trips. 100 cm = 1 m, and 1000 m = 1 km.' },
      { h: 'How heavy? How much does it hold?', p: 'Mass is in grams and kilograms. A paper clip is about 1 g. Capacity is in millilitres and litres. A carton of milk may hold 1 L.' },
      { h: 'Area and perimeter', p: 'Perimeter is the distance around the edge. Area is how many squares cover the inside. This shape covers 6 squares.', viz: { k: 'area', r: 2, c: 3 } }],
    gen() {
      switch (rnd(0, 3)) {
        case 0: { const [q, a, w] = pick([
          ['the length of a pencil', 'centimetres', ['kilometres', 'litres', 'kilograms']], ['the distance from Richmond to Whistler', 'kilometres', ['centimetres', 'grams', 'litres']],
          ['the length of a classroom', 'metres', ['kilometres', 'grams', 'millilitres']], ['the mass of a watermelon', 'kilograms', ['metres', 'litres', 'centimetres']],
          ['the mass of a grape', 'grams', ['kilograms', 'metres', 'litres']], ['the water in a bathtub', 'litres', ['metres', 'grams', 'kilometres']], ['the medicine on a spoon', 'millilitres', ['litres', 'metres', 'kilograms']]]);
          return choice(`Which unit is best for measuring ${q}?`, a, w, `${a[0].toUpperCase() + a.slice(1)} are the best fit for ${q}.`); }
        case 1: { const [big, small, f] = pick([['m', 'cm', 100], ['km', 'm', 1000], ['kg', 'g', 1000], ['L', 'mL', 1000]]), n = rnd(1, 9);
          return num(`${n} ${big} = how many ${small}?`, n * f, `1 ${big} = ${f} ${small}, so ${n} ${big} = ${n * f} ${small}.`, { unit: small }); }
        case 2: { const r = rnd(2, 5), c = rnd(2, 6); return num('How many squares cover this shape? (This is its area.)', r * c, `${r} rows of ${c} squares make ${r * c}.`, { viz: { k: 'area', r, c }, hint: 'Count the squares in one row, then skip-count the rows.' }); }
        default: { const r = rnd(2, 5), c = rnd(2, 6); return num('Each small square is 1 cm wide. How far is it all the way around the shape?', 2 * (r + c), `Add the sides: ${c} + ${r} + ${c} + ${r} = ${2 * (r + c)} cm.`, { viz: { k: 'area', r, c }, unit: 'cm', hint: 'Add the lengths of all four sides.' }); }
      }
    } });

  M({ id: 'm-time', title: 'Units of time', icon: '⏳',
    hint: '60 seconds = 1 minute. 60 minutes = 1 hour. 24 hours = 1 day. 7 days = 1 week.',
    lesson: [
      { h: 'Small to big', p: '60 seconds make a minute. 60 minutes make an hour. 24 hours make a day. 7 days make a week. 12 months make a year.' },
      { h: 'How long does it take?', p: 'A sneeze takes about a second. Brushing your teeth takes about 2 minutes. A school day lasts about 6 hours.' }],
    gen() {
      if (Math.random() < .5) { const [q, a, w] = pick([
        ['brush your teeth', '2 minutes', ['2 seconds', '2 hours', '2 days']], ['clap once', '1 second', ['1 minute', '1 hour', '1 day']], ['watch a movie', '2 hours', ['2 seconds', '2 minutes', '2 weeks']],
        ['sleep at night', '10 hours', ['10 minutes', '10 seconds', '10 days']], ['eat lunch', '20 minutes', ['20 seconds', '20 hours', '20 days']], ['grow a bean plant', '6 weeks', ['6 minutes', '6 seconds', '6 hours']]]);
        return choice(`About how long does it take to ${q}?`, a, w, `${a[0].toUpperCase() + a.slice(1)} makes the most sense.`, { hint: 'Imagine doing it. Would it be quick, or take a long time?' }); }
      const [big, small, f, m] = pick([['weeks', 'days', 7, 5], ['days', 'hours', 24, 3], ['hours', 'minutes', 60, 4], ['minutes', 'seconds', 60, 4], ['years', 'months', 12, 3]]), n = rnd(2, m);
      return num(`How many ${small} are in ${n} ${big}?`, n * f, `Add ${f} for each one: ${Array(n).fill(f).join(' + ')} = ${n * f}.`, { unit: small });
    } });

  const solids = { cube: [6, 12, 8, 'a number die'], 'rectangular prism': [6, 12, 8, 'a cereal box'], 'triangular prism': [5, 9, 6, 'a ridge tent'], 'square-based pyramid': [5, 8, 5, 'a pyramid in Egypt'] };
  M({ id: 'm-3d', title: '3D objects', icon: '🧊',
    hint: 'Faces are flat surfaces. Edges are where two faces meet. Vertices are corners.',
    lesson: [
      { h: 'Faces, edges and vertices', p: 'A face is a flat surface. An edge is a line where two faces meet. A vertex is a corner. A cube has 6 faces, 12 edges and 8 vertices.' },
      { h: 'Shapes that roll', p: 'A sphere is round all over, like a ball. A cylinder is like a soup can. A cone is like an ice cream cone.' },
      { h: 'Unfolding a shape', p: 'If you cut open a box and lay it flat, you get a net. The net of a cube is made of 6 squares.' }],
    gen() {
      if (Math.random() < .55) { const n = pick(Object.keys(solids)), i = rnd(0, 2), part = ['faces', 'edges', 'vertices (corners)'][i];
        return num(`How many ${part} does a ${n} have? (Think of ${solids[n][3]}.)`, solids[n][i], `A ${n} has ${solids[n][0]} faces, ${solids[n][1]} edges and ${solids[n][2]} vertices.`); }
      const [q, a] = pick([['a ball', 'sphere'], ['a soup can', 'cylinder'], ['a party hat', 'cone'], ['a number die', 'cube'], ['a cereal box', 'rectangular prism'], ['a globe', 'sphere'], ['a paper towel tube', 'cylinder']]);
      return choice(`Which 3D object is ${q} most like?`, a, shuffle(['sphere', 'cylinder', 'cone', 'pyramid'].filter((x) => x !== a)), `${q[0].toUpperCase() + q.slice(1)} is shaped like a ${a}.`);
    } });

  M({ id: 'm-data', title: 'Graphs and chance', icon: '📊',
    hint: 'Look at the labels first, then read each bar carefully.',
    lesson: [
      { h: 'Reading a bar graph', p: 'Each bar shows how many. The tallest bar shows the most. To compare two bars, subtract.', viz: { k: 'bars', d: [['Heron', 4], ['Duck', 9], ['Eagle', 2]] } },
      { h: 'What are the chances?', p: 'Some things are certain, some are likely, some are unlikely and some are impossible. In a bag of 9 red marbles and 1 blue one, you will likely pick red.' }],
    gen() {
      if (Math.random() < .35) { const m = rnd(6, 9), f = 10 - m, [c1, c2] = shuffle(['red', 'blue', 'green', 'yellow']).slice(0, 2);
        const [q, a, w] = pick([
          [`pick a ${c1} marble`, 'Likely', `Most of the marbles (${m} out of 10) are ${c1}.`], [`pick a ${c2} marble`, 'Unlikely', `Only ${f} out of 10 marbles are ${c2}.`],
          ['pick a purple marble', 'Impossible', 'There are no purple marbles in the bag.'], [`pick a marble that is ${c1} or ${c2}`, 'Certain', 'Every marble is one of those two colours.']]);
        return choice(`A bag has ${m} ${c1} marbles and ${f} ${c2} ${f === 1 ? 'marble' : 'marbles'}. You pick one without looking. How likely are you to ${q}?`, a, ['Certain', 'Likely', 'Unlikely', 'Impossible'], w, { hint: 'How many marbles of that colour are in the bag?' }); }
      const names = shuffle(pick([['Heron', 'Duck', 'Eagle', 'Gull'], ['Apple', 'Mango', 'Grape', 'Pear'], ['Soccer', 'Swimming', 'Tag', 'Dance']])).slice(0, 4), v = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4), d = names.map((n, i) => [n, v[i]]), viz = { k: 'bars', d };
      switch (rnd(0, 2)) {
        case 0: { const i = v.indexOf(Math.max(...v)); return choice('Which one has the most?', names[i], names, `${names[i]} has the tallest bar, with ${v[i]}.`, { viz }); }
        case 1: { const [a, b] = v[0] > v[1] ? [0, 1] : [1, 0]; return num(`How many more chose ${names[a]} than ${names[b]}?`, v[a] - v[b], `${v[a]} − ${v[b]} = ${v[a] - v[b]}.`, { viz }); }
        default: return num('How many are there altogether?', v.reduce((x, y) => x + y), `Add all the bars: ${v.join(' + ')} = ${v.reduce((x, y) => x + y)}.`, { viz });
      }
    } });

  M({ id: 'm-money', title: 'Money to $100', icon: '💰',
    hint: 'Start with the biggest bills or coins, then count on.',
    lesson: [
      { h: 'Coins and bills', p: 'A loonie is $1 and a toonie is $2. A quarter is 25¢, a dime is 10¢ and a nickel is 5¢. Four quarters make one dollar.' },
      { h: 'Count the big ones first', p: '$20, $5, $2, 25¢: count 20, 25, 27, then 25 cents more. That is $27.25.', viz: { k: 'money', c: [2000, 500, 200, 25] } },
      { h: 'Ways to earn', p: 'People earn money by doing jobs, making things to sell or helping others. You can spend it, save it or share it.' }],
    gen() {
      const k = rnd(0, 2);
      if (k === 0) {
        const c = []; for (let i = rnd(3, 5); i > 0; i--) c.push(pick([2000, 1000, 500, 200, 100, 25, 10, 5])); c.sort((a, b) => b - a);
        const s = c.reduce((a, b) => a + b);
        return choice('How much money is this?', money(s), [money(s + 100), money(s + 25), money(s > 100 ? s - 100 : s + 10)], `Count from biggest to smallest. The total is ${money(s)}.`, { viz: { k: 'money', c } });
      }
      if (k === 1) { const p = rnd(3, 19), pay = pick([20, 50]); return num(`A ${pick(['book', 'toy boat', 'puzzle', 'kite'])} costs $${p}. You pay with a $${pay} bill. How many dollars do you get back?`, pay - p, `$${pay} − $${p} = $${pay - p}.`, { hint: 'Count up from the price to the amount you paid.' }); }
      const [name, v] = pick([['quarters', 25], ['dimes', 10], ['nickels', 5]]);
      return num(`How many ${name} make $1.00?`, 100 / v, `Skip-count by ${v} until you reach 100. It takes ${100 / v}.`, { hint: '$1.00 is the same as 100 cents.' });
    } });
})(window.HT);
