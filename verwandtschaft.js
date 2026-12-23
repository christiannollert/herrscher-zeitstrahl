// Rechnet Verwandtschaften aus Vater, Mutter und Ehen aus. Kennt keine Oberfläche, daher einzeln testbar.
const person = id => {
  const [n, b, d, v, m, t, x = {}] = PERSONEN[id];
  return { id, n, b, d, v, m, t, frau: !!x.f, namenlos: !!x.x, quelle: x.q, unsicher: !!x.u };
};
const eltern = id => [PERSONEN[id][3], PERSONEN[id][4]].filter(Boolean);
const KINDER = new Map(), PARTNER = new Map();  // Register, damit nicht jedes Mal alle Personen durchsucht werden
const merke = (m, k, w) => m.has(k) ? m.get(k).push(w) : m.set(k, [w]);
for (const k in PERSONEN) for (const e of eltern(k)) merke(KINDER, e, k);
const kinder = id => KINDER.get(id) || [];
const partner = (id, y = 9999) => (PARTNER.get(id) || []).filter(([, jahr]) => !(jahr > y)).map(([p]) => p);
const geschwister = id => [...new Set(eltern(id).flatMap(kinder))].filter(k => k !== id);

// Gab es die Person im Jahr y schon? Ohne Geburtsjahr wird geschätzt: 20 Jahre vor der ersten Herrschaft
// und mindestens 16 Jahre nach der Geburt der Eltern
const geburt = new Map(), ersteHerrschaft = new Map();
for (const r of REICHE) for (const [p, von] of r[7]) ersteHerrschaft.set(p, Math.min(von, ersteHerrschaft.get(p) ?? von));
function geboren(id) {
  if (!geburt.has(id)) geburt.set(id, Number(/\d{3,4}/.exec(PERSONEN[id][1])?.[0]) || Math.max((ersteHerrschaft.get(id) || 20) - 20, ...eltern(id).map(e => geboren(e) + 16)));
  return geburt.get(id);
}
const schonDa = (id, y) => geboren(id) <= y;
for (const [a, b, j] of EHEN) { const jahr = j || Math.max(geboren(a), geboren(b)) + 16; merke(PARTNER, a, [b, jahr]); merke(PARTNER, b, [a, jahr]); }

const wort = (id, m, f) => PERSONEN[id][6]?.f ? f : m;

const AHNEN = new Map();  // einmal berechnet, danach nur noch nachgeschlagen
function ahnen(id) {
  if (AHNEN.has(id)) return AHNEN.get(id);
  const tiefe = new Map([[id, 0]]), reihe = [id];
  for (const p of reihe) for (const e of eltern(p)) if (!tiefe.has(e)) { tiefe.set(e, tiefe.get(p) + 1); reihe.push(e); }
  AHNEN.set(id, tiefe);
  return tiefe;
}

// Was ist b für a, wenn beide einen gemeinsamen Vorfahren haben? null = keine Blutsverwandtschaft bekannt
function blut(a, b) {
  const A = ahnen(a), B = ahnen(b);
  let best = null;
  for (const [p, i] of A) if (B.has(p) && (!best || i + B.get(p) < best[0] + best[1])) best = [i, B.get(p)];
  if (!best) return null;
  const [auf, ab] = best, w = (m, f) => wort(b, m, f), ur = n => "Ur".repeat(n);
  const mitUr = (n, s) => n > 0 ? "Ur" + "ur".repeat(n - 1) + s.toLowerCase() : s;
  if (!auf && !ab) return "dieselbe Person";
  if (!auf) return ab === 1 ? w("Sohn", "Tochter") : mitUr(ab - 2, w("Enkel", "Enkelin"));
  if (!ab) return auf === 1 ? w("Vater", "Mutter") : mitUr(auf - 2, w("Großvater", "Großmutter"));
  if (auf === 1 && ab === 1) {
    const [va, ma, vb, mb] = [PERSONEN[a][3], PERSONEN[a][4], PERSONEN[b][3], PERSONEN[b][4]];
    const halb = (va && vb && va !== vb) || (ma && mb && ma !== mb);
    return (halb ? "Halb" : "") + (halb ? w("bruder", "schwester") : w("Bruder", "Schwester"));
  }
  if (ab === 1) return mitUr(auf - 3, (auf > 2 ? w("Großonkel", "Großtante") : w("Onkel", "Tante")));
  if (auf === 1) return mitUr(ab - 3, (ab > 2 ? w("Großneffe", "Großnichte") : w("Neffe", "Nichte")));
  if (auf === ab) return w("Cousin", "Cousine") + (auf > 2 ? ` ${auf - 1}. Grades` : "");
  return w("entfernter Verwandter", "entfernte Verwandte");
}

// Weg von a hinauf zum nächsten gemeinsamen Vorfahren und hinunter zu b
function blutKette(a, b) {
  const A = ahnen(a), B = ahnen(b);
  const ahn = [...A.keys()].filter(p => B.has(p)).sort((p, q) => A.get(p) + B.get(p) - A.get(q) - B.get(q))[0];
  const hoch = (id, T) => { const k = [id]; while (k.at(-1) !== ahn) k.push(eltern(k.at(-1)).find(e => ahnen(e).get(ahn) === T.get(ahn) - k.length)); return k; };
  const auf = hoch(a, A), ab = hoch(b, B).reverse().slice(1);
  return [...auf.map((id, i) => ({ id, art: i ? wort(id, "Vater", "Mutter") : "" })), ...ab.map(id => ({ id, art: wort(id, "Sohn", "Tochter") }))];
}

// Kürzester Weg über Eltern, Kinder und Ehen: [{id, art}], das erste Glied ist a selbst
let suche = { k: "" };  // Suche der letzten Ausgangsperson, gilt für alle Ziele
function wegeVon(a, y, max) {
  const k = `${a} ${y} ${max}`;
  if (suche.k === k) return suche.von;
  const von = new Map([[a, null]]), reihe = [[a, 0]];
  for (const [p, n] of reihe) {
    if (n >= max) continue;
    const schritte = [
      ...eltern(p).map(e => [e, wort(e, "Vater", "Mutter")]),
      ...kinder(p).filter(k => schonDa(k, y)).map(k => [k, wort(k, "Sohn", "Tochter")]),
      ...partner(p, y).map(e => [e, wort(e, "Ehemann", "Ehefrau")]),
    ];
    for (const [z, art] of schritte) if (!von.has(z)) { von.set(z, [p, art]); reihe.push([z, n + 1]); }
  }
  suche = { k, von };
  return von;
}
function weg(a, b, y = 9999, max = 9) {
  const von = wegeVon(a, y, max);
  if (!von.has(b)) return null;
  const kette = [];
  for (let p = b; p; p = von.get(p)?.[0]) kette.unshift({ id: p, art: von.get(p)?.[1] || "" });
  return kette;
}

// Was ist b für a? {wort, kette, nah} oder null. Mit y zählen nur Ehen und Personen, die es im Jahr y schon gab.
function verwandt(a, b, y) {
  const kette = weg(a, b, y);
  if (!kette) return null;
  const nah = kette.length - 1, w = (m, f) => wort(b, m, f);
  const bl = blut(a, b);
  if (partner(a, y).includes(b)) return { wort: w("Ehemann", "Ehefrau"), kette, nah };
  if (bl) { const k = blutKette(a, b); return { wort: bl, kette: k, nah: k.length - 1, blut: true }; }
  let s = "";
  const ueberPartner = partner(a, y).map(p => blut(p, b)).find(x => ["Vater", "Mutter", "Bruder", "Schwester", "Halbbruder", "Halbschwester", "Sohn", "Tochter"].includes(x));
  if (ueberPartner) s = /Vater|Mutter/.test(ueberPartner) ? w("Schwiegervater", "Schwiegermutter") : /Sohn|Tochter/.test(ueberPartner) ? w("Stiefsohn", "Stieftochter") : w("Schwager", "Schwägerin");
  if (!s) {
    const x = partner(b, y).map(p => blut(a, p)).find(x => ["Vater", "Mutter", "Bruder", "Schwester", "Halbbruder", "Halbschwester", "Sohn", "Tochter"].includes(x));
    if (x) s = /Sohn|Tochter/.test(x) ? w("Schwiegersohn", "Schwiegertochter") : /Vater|Mutter/.test(x) ? w("Stiefvater", "Stiefmutter") : w("Schwager", "Schwägerin");
  }
  if (!s && partner(a, y).some(p => partner(b, y).some(q => /^(Halb)?(Bruder|Schwester|bruder|schwester)$/.test(blut(p, q) || "")))) s = w("Schwippschwager", "Schwippschwägerin");
  if (!s) {
    const x = partner(a, y).map(p => blut(p, b)).find(x => /^(Onkel|Tante|Neffe|Nichte|Cousine?|Enkelin|Enkel)$/.test(x || ""));
    if (x) s = w("angeheirateter ", "angeheiratete ") + x;
  }
  if (!s) {
    const x = partner(b, y).map(p => blut(a, p)).find(x => /^(Onkel|Tante|Neffe|Nichte|Cousine?|Enkelin|Enkel)$/.test(x || ""));
    const paar = { Onkel: "Tante", Neffe: "Nichte", Cousin: "Cousine", Enkel: "Enkelin" };
    if (x) { const m = Object.keys(paar).find(k => k === x || paar[k] === x); s = w("angeheirateter " + m, "angeheiratete " + paar[m]); }
  }
  return { wort: s || (nah <= 5 ? "verschwägert" : "weitläufig verschwägert"), kette, nah };
}

// Fasst "Vater, dann Sohn" zu "Bruder" zusammen, damit Ketten kurz bleiben
function kurzeKette(kette) {
  const aus = [];
  for (let i = 0; i < kette.length; i++) {
    const g = kette[i], n = kette[i + 1];
    if (i && /Vater|Mutter/.test(g.art) && n && /Sohn|Tochter/.test(n.art)) { aus.push({ id: n.id, art: wort(n.id, "Bruder", "Schwester") }); i++; }
    else aus.push(g);
  }
  return aus;
}
