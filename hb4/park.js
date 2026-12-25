// Mein Park: wächst mit der Zahl der Sterne. ZIELE = Freischaltungen, FARBEN = Wagenfarben, bild = Zeichner der Bauten.
(function (root) {
  'use strict';
  const FARBEN = [
    { id: 'creme', name: 'Creme', ab: 0, c: ['#E9E3D3', '#C9C1AE', '#F2C12E', '#6B6457'] },
    { id: 'blau', name: 'Blau', ab: 9, c: ['#5B95EA', '#2F6FD6', '#FFEC9A', '#0F2A5E'] },
    { id: 'rot', name: 'Rot', ab: 25, c: ['#E04A3C', '#C22A22', '#FFFFFF', '#5A0E0E'] },
    { id: 'gold', name: 'Gold', ab: 48, c: ['#FFD84F', '#F2C12E', '#FFFFFF', '#8A6A00'] },
    { id: 'schwarz', name: 'Schwarz', ab: 75, c: ['#5A5F6B', '#2B2B2B', '#E04A3C', '#0B0F18'] }];
  // art: was freigeschaltet wird; ort: Kacheln im Park (10×10)
  const ZIELE = [
    { ab: 3, name: 'Blumenbeete', art: 'beet', ort: [[2, 9], [4, 9], [7, 9], [9, 9]] },
    { ab: 6, name: 'Laternen', art: 'lamp', ort: [[0, 9], [3, 9], [8, 9], [9, 5]] },
    { ab: 9, name: 'Blaue Wagen', art: 'farbe' },
    { ab: 12, name: 'Imbissbude', art: 'bude', ort: [[5, 9]] },
    { ab: 16, name: 'Mehr Besucher', art: 'leute', n: 3 },
    { ab: 20, name: 'Springbrunnen', art: 'brunnen', ort: [[6, 9]] },
    { ab: 25, name: 'Rote Wagen', art: 'farbe' },
    { ab: 30, name: 'Karussell', art: 'karussell', ort: [[5, 6]] },
    { ab: 36, name: 'Looping-Bahn', art: 'bahn' },
    { ab: 42, name: 'Ballonstand', art: 'ballons', ort: [[9, 7]] },
    { ab: 48, name: 'Goldene Wagen', art: 'farbe' },
    { ab: 55, name: 'Riesenrad', art: 'riesenrad', ort: [[3, 0]] },
    { ab: 65, name: 'Viele Besucher', art: 'leute', n: 4 },
    { ab: 75, name: 'Schwarze Wagen', art: 'farbe' },
    { ab: 90, name: 'Feuerwerk', art: 'feuerwerk' }];
  const frei = st => ZIELE.filter(z => st >= z.ab), naechstes = st => ZIELE.find(z => st < z.ab) || null;
  const hat = (st, art) => frei(st).some(z => z.art === art), leute = st => frei(st).filter(z => z.art === 'leute').reduce((a, z) => a + z.n, 0);
  const farbe = (st, id) => FARBEN.find(f => f.id === id && st >= f.ab) || FARBEN[0];
  const objekte = st => [].concat(...frei(st).filter(z => z.ort).map(z => z.ort.map(o => ({ kind: z.art, i: o[0], j: o[1] }))));

  // Zeichner: c, Fußpunkt (x,y) = Kachelmitte, Zeit t, m = Grundformen aus render.js
  const bild = {
    beet(c, x, y, t, m) { const R = m.R; m.poly(c, [[x, y - 11], [x + 22, y], [x, y + 11], [x - 22, y]], R.wood[1]); m.poly(c, [[x, y - 9], [x + 18, y], [x, y + 9], [x - 18, y]], R.grass[1]);
      const f = [R.red[3], R.yellow[3], R.pink[1], '#FFFFFF', R.purple[2]]; for (let k = 0; k < 13; k++) { const u = (k % 5) - 2, v = Math.floor(k / 5) - 1, fx = x + (u - v) * 5, fy = y + (u + v) * 2 - 1; m.rect(c, fx, fy - 1, 1, 3, R.grass[4]); m.rect(c, fx - 1, fy - 3, 3, 2, f[k % 5]); } },
    lamp(c, x, y, t, m) { const R = m.R; m.rect(c, x - 1, y - 28, 3, 28, R.stone[1]); m.rect(c, x, y - 28, 1, 28, R.stone[3]); m.rect(c, x - 4, y - 33, 9, 6, R.yellow[3]); m.rect(c, x - 3, y - 32, 7, 3, R.yellow[4]); m.rect(c, x - 5, y - 36, 11, 2, R.stone[0]); m.rect(c, x - 3, y - 2, 7, 2, R.stone[1]); },
    bude(c, x, y, t, m) { const R = m.R; m.poly(c, [[x - 18, y - 2], [x, y + 7], [x, y - 15], [x - 18, y - 24]], '#EDCB8A'); m.poly(c, [[x, y + 7], [x + 18, y - 2], [x + 18, y - 24], [x, y - 15]], '#CFA05A');
      m.poly(c, [[x - 15, y - 9], [x - 3, y - 3], [x - 3, y - 13], [x - 15, y - 19]], R.wood[0]); m.poly(c, [[x - 17, y - 8], [x - 1, y], [x - 1, y - 3], [x - 17, y - 11]], R.wood[4]); m.rect(c, x - 11, y - 14, 4, 4, R.skin[2]); m.rect(c, x - 11, y - 17, 4, 3, '#FFFFFF');
      for (let k = 0; k < 6; k++) { m.poly(c, [[x - 21 + k * 3.5, y - 24 + k * 1.75], [x - 17.5 + k * 3.5, y - 22.25 + k * 1.75], [x - 17.5 + k * 3.5, y - 14.25 + k * 1.75], [x - 21 + k * 3.5, y - 16 + k * 1.75]], k % 2 ? '#FFFFFF' : R.red[3]); m.poly(c, [[x + k * 3.5, y - 13.5 - k * 1.75], [x + 3.5 + k * 3.5, y - 15.25 - k * 1.75], [x + 3.5 + k * 3.5, y - 9 - k * 1.75], [x + k * 3.5, y - 7 - k * 1.75]], k % 2 ? R.stone[4] : R.red[2]); }
      m.poly(c, [[x, y - 34], [x + 21, y - 24], [x, y - 13], [x - 21, y - 24]], R.red[2]); m.rect(c, x - 5, y - 37, 11, 9, R.yellow[3]); m.rect(c, x - 3, y - 35, 7, 5, R.red[3]); },
    brunnen(c, x, y, t, m) { const R = m.R; m.poly(c, [[x, y - 11], [x + 22, y], [x, y + 12], [x - 22, y]], R.stone[2]); m.poly(c, [[x, y - 11], [x + 22, y - 1], [x, y + 9], [x - 22, y - 1]], R.stone[4]); m.poly(c, [[x, y - 8], [x + 17, y - 1], [x, y + 6], [x - 17, y - 1]], R.water[2]); m.rect(c, x - 2, y - 16, 5, 15, R.stone[3]); m.rect(c, x - 6, y - 17, 13, 3, R.stone[4]);
      for (let k = 0; k < 18; k++) { const u = (t * 1.1 + k / 18) % 1, w = k * 2.4, r = 14 * u; m.rect(c, x + Math.cos(w) * r, y - 18 - 44 * u * (1 - u) + 17 * u + Math.sin(w) * r * .45, 2, 2, k % 3 ? R.water[4] : '#FFFFFF'); } },
    ballons(c, x, y, t, m) { const R = m.R; m.rect(c, x - 7, y - 10, 15, 9, R.wood[3]); m.rect(c, x - 7, y - 10, 15, 2, R.wood[4]); m.rect(c, x - 6, y - 1, 3, 3, R.base[0]); m.rect(c, x + 4, y - 1, 3, 3, R.base[0]);
      const f = [R.red[3], R.yellow[3], R.cyan[1], R.green[3], R.pink[1], R.purple[2], R.orange[3]]; f.forEach((col, k) => { const bx = x - 12 + k * 4 + Math.round(Math.sin(t * 1.2 + k) * 1.2), by = y - 30 - (k * 7 % 12) + Math.round(Math.sin(t * 1.6 + k * 2)); m.pl(c, x, y - 10, bx, by + 4, R.stone[4], 1); m.disc(c, bx, by, 4, col); m.rect(c, bx - 2, by - 2, 1, 2, '#FFFFFF'); }); },
    karussell(c, x, y, t, m) { const R = m.R; m.poly(c, [[x, y - 14], [x + 28, y], [x, y + 14], [x - 28, y]], R.wood[2]); m.poly(c, [[x, y - 16], [x + 28, y - 2], [x, y + 12], [x - 28, y - 2]], R.yellow[3]);
      const pf = []; for (let k = 0; k < 7; k++) { const w = t * .9 + k / 7 * 6.28; pf.push([Math.cos(w), Math.sin(w), k]); } pf.sort((a, b) => a[1] - b[1]);
      const pferd = q => { const px = Math.round(x + q[0] * 20), py = Math.round(y - 8 + q[1] * 9 + Math.sin(t * 4 + q[2] * 2) * 2), s = q[1] > 0 ? -1 : 1; m.rect(c, px, y - 34 + q[1] * 4, 1, 34, R.yellow[4]); m.rect(c, px - 4, py - 4, 8, 4, ['#FFFFFF', R.wood[3], R.stone[4]][q[2] % 3]); m.rect(c, px + (s > 0 ? 3 : -5), py - 8, 3, 5, ['#FFFFFF', R.wood[3], R.stone[4]][q[2] % 3]); m.rect(c, px - 1, py - 5, 3, 2, [R.red[3], R.blue[2], R.green[2]][q[2] % 3]); m.rect(c, px - 3, py, 1, 3, R.base[1]); m.rect(c, px + 2, py, 1, 3, R.base[1]); };
      pf.filter(q => q[1] <= 0).forEach(pferd); m.rect(c, x - 4, y - 36, 9, 34, R.red[3]); m.rect(c, x + 2, y - 36, 3, 34, R.red[2]); pf.filter(q => q[1] > 0).forEach(pferd);
      for (let k = 0; k < 10; k++) { const a = -28 + k * 5.6, b = a + 5.6, bo = v => 8 * Math.sqrt(Math.max(0, 1 - v * v / 784)); m.poly(c, [[x, y - 54], [x + b, y - 38 + bo(b)], [x + a, y - 38 + bo(a)]], k % 2 ? '#FFFFFF' : R.red[3]); m.rect(c, x + a + 1, y - 38 + bo((a + b) / 2), 4, 3, k % 2 ? R.red[3] : R.yellow[3]); } m.rect(c, x - 1, y - 59, 3, 6, R.yellow[3]); },
    riesenrad(c, x, y, t, m) { const R = m.R, my = y - 62, r = 46; m.pl(c, x - 22, y + 2, x, my, R.stone[2], 3); m.pl(c, x + 22, y + 2, x, my, R.stone[2], 3); m.rect(c, x - 26, y + 1, 9, 3, R.stone[1]); m.rect(c, x + 18, y + 1, 9, 3, R.stone[1]);
      const n = 10, w0 = t * .22, pt = k => [x + Math.cos(w0 + k / n * 6.2832) * r, my + Math.sin(w0 + k / n * 6.2832) * r]; for (let k = 0; k < n; k++) { const a = pt(k), b = pt(k + 1); m.pl(c, x, my, a[0], a[1], R.stone[4], 1); m.pl(c, a[0], a[1], b[0], b[1], R.red[3], 2); const i = [(x + a[0] * 3) / 4, (my + a[1] * 3) / 4], j = [(x + b[0] * 3) / 4, (my + b[1] * 3) / 4]; m.pl(c, i[0], i[1], j[0], j[1], R.stone[3], 1); }
      const f = [R.red[3], R.yellow[3], R.blue[3], R.green[3], R.purple[2]]; for (let k = 0; k < n; k++) { const a = pt(k); m.rect(c, a[0] - 5, a[1] + 2, 11, 2, '#FFFFFF'); m.rect(c, a[0] - 4, a[1] + 4, 1, 4, R.stone[4]); m.rect(c, a[0] + 4, a[1] + 4, 1, 4, R.stone[4]); m.rect(c, a[0] - 1, a[1] + 5, 3, 3, R.skin[2]); m.rect(c, a[0] - 5, a[1] + 8, 11, 5, f[k % 5]); m.rect(c, a[0] - 5, a[1] + 12, 11, 1, R.base[1]); } m.disc(c, x, my, 5, R.yellow[3]); m.disc(c, x, my, 2, R.red[2]); }
  };
  // Nachtlichter der Bauten: Punkte [dx, dy, Radius, Farbe]
  const licht = { bude: [[-8, -8, 18, '#FFB45A']], karussell: [[0, -30, 34, '#FFC85A']], riesenrad: [[0, -62, 52, '#FF9AC0']], brunnen: [[0, -10, 22, '#7DBBEE']], ballons: [[0, -28, 18, '#FFE9A0']] };
  const api = { FARBEN, ZIELE, frei, naechstes, hat, leute, farbe, objekte, bild, licht };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; root.HBP = api;
})(typeof window !== 'undefined' ? window : globalThis);
