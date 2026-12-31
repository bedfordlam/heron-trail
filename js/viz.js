/* Turns a small picture description into HTML. */
(function (HT) {
  HT.esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const svg = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${HT.esc(label)}">${body}</svg>`;
  const rect = (x, y, w, h, f, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" stroke="${s || '#17313D'}" stroke-width="1.5"/>`;
  const text = (x, y, t, size) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size || 16}" font-weight="700" fill="#17313D">${HT.esc(t)}</text>`;
  const draw = {
    blocks({ h, t, o }) {
      let b = '', x = 2;
      for (let i = 0; i < h; i++) {
        b += rect(x, 2, 60, 60, '#8FB6C6');
        for (let k = 1; k < 10; k++) b += `<path d="M${x + k * 6} 2v60M${x} ${2 + k * 6}h60" stroke="#2F5D73" stroke-width=".6"/>`;
        x += 68;
      }
      x += 8;
      for (let i = 0; i < t; i++) {
        b += rect(x, 2, 8, 60, '#E9BC5C');
        for (let k = 1; k < 10; k++) b += `<path d="M${x} ${2 + k * 6}h8" stroke="#8A5A12" stroke-width=".7"/>`;
        x += 13;
      }
      x += 8;
      for (let i = 0; i < o; i++) b += rect(x + Math.floor(i / 5) * 14, 2 + (i % 5) * 12.5, 9, 9, '#DD8570');
      return svg(x + 32, 66, b, 'Base ten blocks. Large squares are hundreds, bars are tens, small squares are ones.');
    },
    array({ r, c }) {
      let b = '';
      for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) b += `<circle cx="${20 + j * 38}" cy="${20 + i * 38}" r="14" fill="#2F5D73"/>`;
      return svg(c * 38 + 2, r * 38 + 2, b, `${r} rows of ${c} dots`);
    },
    pile({ n }) {
      let b = '';
      for (let i = 0; i < n; i++) b += `<circle cx="${14 + (i % 10) * 30}" cy="${14 + Math.floor(i / 10) * 30}" r="11" fill="#C2452D"/>`;
      return svg(Math.min(n, 10) * 30, Math.ceil(n / 10) * 30, b, `${n} counters`);
    },
    frac({ n, d }) {
      const w = 400 / d; let b = '';
      for (let i = 0; i < d; i++) b += rect(2 + i * w, 2, w, 70, i < n ? '#E3A72F' : '#fff');
      return svg(404, 74, b, `A bar split into ${d} equal parts with ${n} coloured`);
    },
    area({ r, c }) {
      let b = '';
      for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) b += rect(2 + j * 40, 2 + i * 40, 40, 40, '#A9CF9F');
      return svg(c * 40 + 4, r * 40 + 4, b, `A shape made of ${r} rows of ${c} squares`);
    },
    bars({ d }) {
      const x0 = 34; let b = '';
      for (let v = 0; v <= 10; v++) b += `<path d="M${x0} ${210 - v * 20}h${d.length * 90}" stroke="#C6D5D9"/>` + (v % 2 ? '' : text(16, 215 - v * 20, v, 14));
      d.forEach(([name, v], i) => { b += rect(x0 + 20 + i * 90, 210 - v * 20, 50, v * 20, '#2F5D73', 'none') + text(x0 + 45 + i * 90, 232, name, 15); });
      return svg(x0 + d.length * 90 + 4, 240, b, 'Bar graph: ' + d.map((p) => p.join(' ')).join(', '));
    },
    money({ c }) {
      const bill = { 2000: '#2C6E49', 1000: '#7A4A86', 500: '#2F5D73' }, size = { 200: 68, 100: 62, 25: 56, 10: 44, 5: 50 };
      return '<div class="money">' + c.map((v) => (bill[v]
        ? `<span class="bill" style="background:${bill[v]}">$${v / 100}</span>`
        : `<span class="coin ${v === 200 ? 'two' : v === 100 ? 'gold' : ''}" style="width:${size[v]}px;height:${size[v]}px">${v >= 100 ? '$' + v / 100 : v + '¢'}</span>`)).join('') + '</div>';
    },
    calc({ lines, say }) { return `<pre class="calc" role="img" aria-label="${HT.esc(say)}">${HT.esc(lines.join('\n'))}</pre>`; },
    clock({ h, m }) {
      const at = (turn, r) => { const a = turn * 2 * Math.PI - Math.PI / 2; return [110 + r * Math.cos(a), 110 + r * Math.sin(a)]; };
      const hand = (turn, r, w, c) => { const [x, y] = at(turn, r); return `<path d="M110 110L${x} ${y}" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`; };
      let b = '<circle cx="110" cy="110" r="104" fill="#fff" stroke="#17313D" stroke-width="4"/>';
      for (let i = 0; i < 60; i++) { const [x, y] = at(i / 60, 100), [p, q] = at(i / 60, i % 5 ? 94 : 88); b += `<path d="M${x} ${y}L${p} ${q}" stroke="#17313D" stroke-width="${i % 5 ? 1.2 : 3}"/>`; }
      b += hand((h % 12 + m / 60) / 12, 48, 8, '#17313D') + hand(m / 60, 84, 4.5, '#C2452D') + '<circle cx="110" cy="110" r="6" fill="#17313D"/>';
      /* Numbers go on top, with a white edge, so the hands never hide them. */
      for (let i = 1; i <= 12; i++) { const [x, y] = at(i / 12, 73); b += text(x, y + 6, i, 18).replace('<text', '<text stroke="#fff" stroke-width="5" paint-order="stroke"'); }
      return svg(220, 220, b, 'A clock with a short hour hand and a long minute hand');
    },
    rect({ w, h }) {
      const k = Math.min(260 / w, 150 / h), W = w * k, H = h * k;
      return svg(W + 80, H + 34, rect(2, 2, W, H, '#A9CF9F') + text(2 + W / 2, H + 26, w + ' cm', 17) + text(W + 40, H / 2 + 8, h + ' cm', 17), `A rectangle ${w} cm by ${h} cm`);
    },
    ell({ W, H, w, b }) {
      const k = 22, X = 64, Y = 28, x = W * k, y = H * k, a = w * k, c = (H - b) * k;
      return svg(x + X + 70, y + Y + 34, `<path d="M${X} ${Y}h${a}v${c}h${x - a}v${b * k}h${-x}z" fill="#A9CF9F" stroke="#17313D" stroke-width="1.5"/>` + text(X + a / 2, 20, w + ' cm', 16) + text(X + x / 2, Y + y + 24, W + ' cm', 16) + text(30, Y + y / 2 + 5, H + ' cm', 16) + text(X + x + 34, Y + c + b * k / 2 + 5, b + ' cm', 16), `An L shape. The whole shape is ${W} cm wide and ${H} cm tall. The top part is ${w} cm wide. The bottom part is ${b} cm tall.`);
    },
    map({ items }) {
      let b = '';
      for (let x = 0; x < 5; x++) b += text(60 + x * 60, 20, 'ABCDE'[x], 18);
      for (let y = 0; y < 4; y++) { b += text(14, 66 + y * 60, y + 1, 18); for (let x = 0; x < 5; x++) b += rect(30 + x * 60, 30 + y * 60, 60, 60, '#E4F0E4'); }
      items.forEach(([e, x, y]) => { b += text(60 + x * 60, 72 + y * 60, e, 32); });
      return svg(334, 274, b, 'Map grid. ' + items.map(([e, x, y]) => `${e} at ${'ABCDE'[x]}${y + 1}`).join(', '));
    }
  };
  HT.viz = (v) => (v && draw[v.k] ? `<div class="viz">${draw[v.k](v)}</div>` : '');
})(window.HT);
