// Baut app/grenzen.js aus den GeoJSON-Dateien von github.com/aourednik/historical-basemaps (GPL-3.0)
// Aufruf:  node tools/grenzen.mjs <Ordner mit world_800.geojson … world_1920.geojson>
import fs from "node:fs";
const dir = process.argv[2];
// [gilt ab, Stichjahr der Karte, zusätzliche Gebiete aus einer anderen Karte]
const STAENDE = [[750, 800], [843, 900], [950, 1000], [1050, 1100], [1154, 1200], [1242, 1279], [1290, 1300], [1386, 1400], [1492, 1500], [1523, 1530], [1581, 1600], [1648, 1650], [1699, 1700], [1714, 1715],
  [1772, 1783], [1795, 1800], [1815, 1815], [1831, 1815, [1871, ["Belgium", "Greece"]]], [1867, 1871], [1878, 1878], [1885, 1900], [1913, 1914], [1919, 1920]];
const [X0, X1, Y0, Y1] = [-32, 75, 20, 80], RASTER = 50, TOLERANZ = .035;

// Schneidet einen Ring an einer Seite des Rechtecks ab (Sutherland–Hodgman)
const kappen = (r, drin, schnitt) => r.flatMap((p, i) => {
  const v = r[(i + r.length - 1) % r.length], a = drin(v), b = drin(p);
  return a && b ? [p] : a ? [schnitt(v, p)] : b ? [schnitt(v, p), p] : [];
});
const beiX = x => (a, b) => [x, a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0])], beiY = y => (a, b) => [a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]), y];
const zuschneiden = r => {
  r = kappen(r, p => p[0] >= X0, beiX(X0)); r = kappen(r, p => p[0] <= X1, beiX(X1)); r = kappen(r, p => p[1] >= Y0, beiY(Y0)); r = kappen(r, p => p[1] <= Y1, beiY(Y1));
  const q = [];
  for (const p of r) { const k = [Math.round(p[0] * RASTER), Math.round(p[1] * RASTER)]; if (!q.length || k[0] !== q.at(-1)[0] || k[1] !== q.at(-1)[1]) q.push(k); }
  while (q.length > 1 && q[0][0] === q.at(-1)[0] && q[0][1] === q.at(-1)[1]) q.pop();
  return q;
};
const flaeche = r => Math.abs(r.reduce((s, p, i) => { const n = r[(i + 1) % r.length]; return s + p[0] * n[1] - n[0] * p[1]; }, 0)) / 2 / RASTER ** 2;
const vereinfachen = pts => {
  const bleibt = new Set([0, pts.length - 1]), t2 = (TOLERANZ * RASTER) ** 2, stapel = [[0, pts.length - 1]];
  while (stapel.length) {
    const [a, b] = stapel.pop(); let max = 0, wo = 0;
    const [ax, ay] = pts[a], dx = pts[b][0] - ax, dy = pts[b][1] - ay, l = dx * dx + dy * dy;
    for (let i = a + 1; i < b; i++) {
      const t = l ? Math.max(0, Math.min(1, ((pts[i][0] - ax) * dx + (pts[i][1] - ay) * dy) / l)) : 0, d = (pts[i][0] - ax - t * dx) ** 2 + (pts[i][1] - ay - t * dy) ** 2;
      if (d > max) { max = d; wo = i; }
    }
    if (max > t2) { bleibt.add(wo); stapel.push([a, wo], [wo, b]); }
  }
  return pts.filter((_, i) => bleibt.has(i));
};
const laden = j => JSON.parse(fs.readFileSync(`${dir}/world_${j}.geojson`)).features.filter(f => f.geometry).map(f => ({
  name: f.properties.NAME || "", grob: f.properties.BORDERPRECISION === 1,
  polys: (f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates).map(p => p.map(zuschneiden).filter(r => r.length > 2 && flaeche(r) > .012)).filter(p => p.length),
})).filter(f => f.polys.length).map(f => ({ ...f, kasten: f.polys.map(p => { const x = p[0].map(q => q[0]), y = p[0].map(q => q[1]); return [Math.min(...x), Math.min(...y), Math.max(...x), Math.max(...y), p]; }) }));

const pool = new Map(), BOEGEN = [], staende = [];
const bogenNr = pts => {
  const w = pts.map(p => p.join()).join(" "), rueck = [...pts].reverse(), v = rueck.map(p => p.join()).join(" ");
  if (pool.has(w)) return pool.get(w); if (pool.has(v)) return ~pool.get(v);
  pool.set(w, BOEGEN.length); BOEGEN.push(pts); return BOEGEN.length - 1;
};
for (const [ab, stich, extra] of STAENDE) {
  let F = laden(stich);
  const schichten = [F]; if (extra) schichten.push(laden(extra[0]).filter(f => extra[1].includes(f.name)));
  const flaechen = [], linien = new Map();
  for (const S of schichten) {
    const nachbarn = new Map(), key = p => p[0] * 100000 + p[1];
    for (const f of S) for (const p of f.polys) for (const r of p) r.forEach((q, i) => {
      const k = key(q); if (!nachbarn.has(k)) nachbarn.set(k, new Set());
      nachbarn.get(k).add(key(r[(i + 1) % r.length])).add(key(r[(i + r.length - 1) % r.length]));
    });
    for (const f of S) for (const p of f.polys) flaechen.push(p.map(r => {
      let i0 = r.findIndex(q => nachbarn.get(key(q)).size > 2);
      if (i0 < 0) i0 = r.reduce((m, q, i) => key(q) < key(r[m]) ? i : m, 0);  // gleicher Startpunkt in jedem Jahr
      const z = [...r.slice(i0), ...r.slice(0, i0), r[i0]], aus = []; let a = 0;
      for (let i = 1; i < z.length; i++) if (i === z.length - 1 || nachbarn.get(key(z[i])).size > 2) {
        let stueck = z.slice(a, i + 1); a = i;
        const vorn = key(stueck[0]) < key(stueck.at(-1)) || key(stueck[0]) === key(stueck.at(-1)) && key(stueck[1]) <= key(stueck.at(-2));
        stueck = vereinfachen(vorn ? stueck : stueck.reverse()); const n = bogenNr(stueck), nr = vorn ? n : ~n, id = nr < 0 ? ~nr : nr;
        aus.push(nr);
        const l = linien.get(id) || linien.set(id, { n: 0, grob: false, namen: 0 }).get(id); l.n++; l.grob ||= f.grob; if (f.name) l.namen++;
      }
      return aus;
    }));
  }
  const anLand = q => schichten.some(S => S.some(f => f.kasten.some(([x0, y0, x1, y1, ringe]) => q[0] > x0 && q[0] < x1 && q[1] > y0 && q[1] < y1 && ringe.reduce((drin, r) => {
    for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > q[1] !== r[j][1] > q[1] && q[0] < (r[j][0] - r[i][0]) * (q[1] - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) drin = !drin;
    return drin;
  }, false))));
  const rand = id => BOEGEN[id].every(p => p[0] === X0 * RASTER || p[0] === X1 * RASTER || p[1] === Y0 * RASTER || p[1] === Y1 * RASTER);
  const grenze = [...linien].filter(([id, l]) => l.n > 1 && l.namen && !rand(id)), kueste = [];
  // Nachbargebiete stoßen nicht immer genau aneinander. Liegt auf beiden Seiten einer Einzellinie Land, ist sie eine Grenze, keine Küste.
  for (const [id, l] of linien) if (l.n === 1 && !rand(id)) {
    const b = BOEGEN[id], innen = b.slice(1).map((p, i) => {
      const v = b[i], dx = p[0] - v[0], dy = p[1] - v[1], n = Math.hypot(dx, dy) || 1, m = [(p[0] + v[0]) / 2 + .01, (p[1] + v[1]) / 2 + .01], ab = [.05, .12, .2].map(g => g * RASTER / n);  // auch dicht an der Linie, sonst gälten Fjorde und Meerengen als Grenze
      return ab.every(s => anLand([m[0] - dy * s, m[1] + dx * s]) && anLand([m[0] + dy * s, m[1] - dx * s]));
    });
    for (let a = 0, i = 1; i <= innen.length; i++) if (i === innen.length || innen[i] !== innen[a]) {
      const nr = a === 0 && i === innen.length ? id : bogenNr(b.slice(a, i + 1)); innen[a] ? l.namen && grenze.push([nr < 0 ? ~nr : nr, l]) : kueste.push(nr < 0 ? ~nr : nr); a = i;
    }
  }
  staende.push([ab, stich, flaechen, grenze.map(([id]) => id), kueste, grenze.some(([, l]) => l.grob) ? 1 : 0]);
  console.log(ab, stich, "Flächen", flaechen.length, "Grenzbögen", grenze.length, "Küstenbögen", kueste.length);
}
// Punkte als Differenzen, je Zahl ein Zeichen ab Code 48 (Zickzack), große Schritte mit ~ davor als Zahl
const zahl = d => { const v = d < 0 ? -2 * d - 1 : 2 * d; return v < 43 ? String.fromCharCode(48 + v) : "~" + String.fromCharCode(48 + (v % 43)) + String.fromCharCode(48 + (Math.floor(v / 43) % 43)) + String.fromCharCode(48 + Math.floor(v / 1849)); };
const text = BOEGEN.map(b => { let x = 0, y = 0; return b.map(p => { const s = zahl(p[0] - x) + zahl(p[1] - y); [x, y] = p; return s; }).join(""); });
fs.writeFileSync(new URL("../app/grenzen.js", import.meta.url), `// Historische Grenzen, erzeugt mit tools/grenzen.mjs aus github.com/aourednik/historical-basemaps
// (André Ourednik und Mitwirkende, GPL-3.0), auf Europa zugeschnitten und vereinfacht.
const GRENZRASTER = ${RASTER};
const GRENZBOEGEN = ${JSON.stringify(text.join("|"))}.split("|");
// [gilt ab, Stichjahr der Karte, Flächen aus Ringen aus Bögen, Grenzbögen, Küstenbögen, 1 = ungefähr]
const GRENZEN = ${JSON.stringify(staende)};
`);
console.log("Bögen", BOEGEN.length, "Punkte", BOEGEN.reduce((s, b) => s + b.length, 0), "KB", Math.round(fs.statSync(new URL("../app/grenzen.js", import.meta.url)).size / 1024));
