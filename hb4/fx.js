// Effekte: Staub beim Bauen, Konfetti bei drei Sternen, Fahrtwind bei hohem Tempo. Zwei Ebenen: 'welt' (Parkkoordinaten) und 'schirm'.
(function (root) {
  'use strict';
  const T = []; const z = (a, b) => a + Math.random() * (b - a);
  const neu = o => { if (T.length < 260) T.push(Object.assign({ e: 'welt', vx: 0, vy: 0, g: 0, l: .5, a: 0, w: 2, h: 2 }, o)); };
  // Staubwolke rund um eine Kachel, Mitte (x,y)
  function staub(x, y, col) { for (let k = 0; k < 14; k++) { const w = k / 14 * 6.28, d = z(.7, 1); neu({ x: x + Math.cos(w) * 14, y: y + Math.sin(w) * 7, vx: Math.cos(w) * 34 * d, vy: Math.sin(w) * 16 * d - 10, g: 30, l: z(.3, .55), col: k % 3 ? col : '#FFFFFF', w: k % 2 ? 3 : 2, h: 2 }); } }
  function konfetti(b, h) { const f = ['#F2C12E', '#E04A3C', '#5CC283', '#4CC3F0', '#B58CF0', '#FF8FA3', '#FFFFFF']; for (let k = 0; k < 110; k++) { const li = k % 2; neu({ e: 'schirm', x: li ? -4 : b + 4, y: h * z(.25, .6), vx: (li ? 1 : -1) * z(60, 260), vy: z(-330, -90), g: 320, l: z(1.6, 2.8), col: f[k % f.length], w: 4, h: 4, dreh: z(4, 12) }); } }
  function feuer(x, y) { const f = ['#FFEC9A', '#FF8FA3', '#9BE0FA', '#96DDAE', '#B58CF0'][Math.floor(Math.random() * 5)]; for (let k = 0; k < 40; k++) { const w = k / 40 * 6.28, v = (k % 2 ? 70 : 42) * z(.85, 1.1); neu({ x, y, vx: Math.cos(w) * v, vy: Math.sin(w) * v, g: 32, l: z(.8, 1.4), col: k % 4 ? f : '#FFFFFF' }); } }
  // Windstriche hinter dem Zug: (x,y) Ort, (dx,dy) Fahrtrichtung auf dem Schirm
  function wind(x, y, dx, dy) { const l = Math.hypot(dx, dy) || 1; neu({ x: x + z(-9, 9), y: y + z(-14, 2), vx: -dx / l * 60, vy: -dy / l * 60, l: z(.14, .26), col: '#FFFFFF', strich: [dx / l, dy / l, z(5, 11)] }); }
  function schritt(dt) { for (let k = T.length - 1; k >= 0; k--) { const p = T[k]; p.a += dt; if (p.a >= p.l) { T.splice(k, 1); continue; } p.vy += p.g * dt; if (p.e === 'schirm') p.vx *= 1 - 1.4 * dt; p.x += p.vx * dt; p.y += p.vy * dt; } }
  function male(c, ebene) { T.forEach(p => { if (p.e !== ebene) return; c.fillStyle = p.col; const x = Math.round(p.x), y = Math.round(p.y);
    if (p.strich) { c.globalAlpha = .6 * (1 - p.a / p.l); for (let k = 0; k < p.strich[2]; k += 1) c.fillRect(Math.round(p.x - p.strich[0] * k), Math.round(p.y - p.strich[1] * k), 1, 1); c.globalAlpha = 1; }
    else if (p.dreh) { const h = Math.max(1, Math.round(p.h * Math.abs(Math.cos(p.a * p.dreh)))); c.fillRect(x, y, p.w, h); }
    else { const s = p.a / p.l > .6 ? 1 : 0; c.fillRect(x, y, p.w - s, p.h - s); } }); }
  root.HBFX = { staub, konfetti, feuer, wind, schritt, male, leer: () => { T.length = 0; }, zahl: () => T.length };
})(typeof window !== 'undefined' ? window : globalThis);
