// Oberfläche: Zustand z → alles() zeichnet Karte, Tafel, Stammbaum, Vergleich und Zeitstrahl neu.
{
const $ = id => document.getElementById(id);
const R = REICHE.map(([id, n, titel, lon, lat, heute, rang, H, hinweis]) => ({ id, n, titel, lon, lat, heute, rang, hinweis, H: H.map(([p, von, bis, u]) => ({ p, von, bis, u: !!u })) }));
const reich = id => R.find(r => r.id === id);
const herrscht = (r, y) => r.H.filter(h => h.von <= y && y <= h.bis);
const haupt = (r, y) => { const l = herrscht(r, y); return l.find(h => h.bis > y) || l.at(-1); };  // bei Wechsel: wer am Jahresende regiert
const gibtEs = (r, y) => !ZEIT[r.id] || ZEIT[r.id].some(([a, b]) => a <= y && y <= b);
const nam = (r, y = z.y) => NAMEN[r.id]?.filter(([ab]) => ab <= y).at(-1)?.[1] || r.n;  // Name des Reichs im Jahr y
const aemter = id => R.flatMap(r => r.H.filter(h => h.p === id).map(h => ({ ...h, r })));
const name = id => PERSONEN[id][0];
const leben = id => { const p = person(id); return p.b && p.d ? `${p.b}–${p.d}` : p.d ? `† ${p.d}` : p.b ? `* ${p.b}` : ""; };
const jahre = h => h.von === h.bis ? `${h.von}` : `${h.von}–${h.bis}`;
const ruhig = matchMedia("(prefers-reduced-motion:reduce)");

let z = { y: 800, r: "franken", p: "karl", a: "karl", b: "grimoald3", s: "" }, uhr = null;

function setzeJahr(y) {
  z.y = Math.min(BIS, Math.max(VON, Math.round(y) || 800));
  if (!gibtEs(reich(z.r), z.y)) z.r = z.y <= 843 ? "franken" : gibtEs(reich("ost"), z.y) ? "ost" : "oesterreich";
  z.p = haupt(reich(z.r), z.y)?.p || null;
  alles();
}
function waehle(p, r, y) {
  const da = aemter(p);
  if (y) z.y = y;
  if (r) z.r = r;
  else if (da.length && !da.some(h => h.r.id === z.r && h.von <= z.y && z.y <= h.bis)) {
    const jetzt = da.find(h => h.von <= z.y && z.y <= h.bis);
    if (jetzt) z.r = jetzt.r.id; else { z.r = da[0].r.id; z.y = Math.min(BIS, Math.max(VON, da[0].von)); }
  }
  z.p = p; alles();
}

// Alle im gewählten Jahr regierenden Verwandten der gewählten Person
let gemerkt = { k: "", v: [] };  // letztes Ergebnis, weil Karte, Tafel und Zeitstrahl es je einmal brauchen
function verwandteJetzt() {
  if (!z.p) return [];
  const k = z.p + z.y;
  if (gemerkt.k === k) return gemerkt.v;
  const gesehen = new Map();
  for (const r of R) for (const h of gibtEs(r, z.y) ? herrscht(r, z.y) : []) {
    if (h.p === z.p) continue;
    if (gesehen.has(h.p)) { gesehen.get(h.p).r.push(r); continue; }
    const v = verwandt(z.p, h.p, z.y);
    if (v) gesehen.set(h.p, { p: h.p, r: [r], ...v });
  }
  gemerkt = { k, v: [...gesehen.values()].sort((a, b) => a.nah - b.nah) };
  return gemerkt.v;
}

function passt(r) {
  const s = z.s.trim().toLowerCase();
  return !s || [r.n, ...(NAMEN[r.id] || []).map(x => x[1]), r.heute, r.titel, ...r.H.map(h => name(h.p))].some(t => t.toLowerCase().includes(s));
}

/* ---------- Karte ---------- */
// Flächentreue Kegelprojektion, Standardparallelen 40° und 58°
const rad = Math.PI / 180, f1 = 40 * rad, f2 = 58 * rad, kn = (Math.sin(f1) + Math.sin(f2)) / 2, kc = Math.cos(f1) ** 2 + 2 * kn * Math.sin(f1);
const rho = la => Math.sqrt(Math.max(0, kc - 2 * kn * Math.sin(la * rad))) / kn, rho0 = rho(48);
const proj = (lo, la) => { const t = kn * (lo - 10) * rad; return [rho(la) * Math.sin(t), rho(la) * Math.cos(t) - rho0]; };

// Bögen aus grenzen.js: jede Grenze steht dort nur einmal, die Nachbarn verweisen darauf (~n = rückwärts)
const boegenXY = GRENZBOEGEN.map(s => {
  const pt = []; let x = 0, y = 0, i = 0;
  const zahl = () => {
    let v = s.charCodeAt(i++) - 48;
    if (v === 78) { v = s.charCodeAt(i) - 48 + 43 * (s.charCodeAt(i + 1) - 48) + 1849 * (s.charCodeAt(i + 2) - 48); i += 3; }
    return v & 1 ? -(v + 1) / 2 : v / 2;
  };
  while (i < s.length) { x += zahl(); y += zahl(); pt.push(proj(x / GRENZRASTER, y / GRENZRASTER).map(v => (v * 1000).toFixed(1)).join(" ")); }
  return pt;
});
const grenzstand = y => GRENZEN.filter(g => g[0] <= y).at(-1), landkarten = new Map();
const UMRISS = GRENZEN.find(g => g[1] === 1914)[2];  // liegt immer darunter, weil einzelnen Karten Land fehlt (1300 zum Beispiel Finnland)
function land(g) {
  if (!landkarten.has(g)) {
    const [, , flaechen, grenzen, kuesten] = g, linie = l => l.map(n => "M" + boegenXY[n].join("L")).join("");
    const ring = r => "M" + r.flatMap(n => n < 0 ? [...boegenXY[~n]].reverse() : boegenXY[n]).join("L") + "Z";
    landkarten.set(g, [...UMRISS, ...flaechen].map(f => `<path class="land" d="${f.map(ring).join("")}"/>`).join("") + `<path class="kueste" d="${linie(kuesten)}"/><path class="grenze" d="${linie(grenzen)}"/>`);
  }
  return landkarten.get(g);
}

function karte() {
  const svg = $("karte"), W = svg.clientWidth, H = svg.clientHeight;
  if (!W || !H) return;
  const xs = [proj(-11.5, 39)[0], Math.max(proj(33.5, 46)[0], proj(38.6, 56)[0])], ys = [proj(10, 60.6)[1], proj(-5, 36.6)[1]];
  const k = Math.min((W - 24) / (xs[1] - xs[0]), (H - 16) / (ys[1] - ys[0]));
  const ox = W / 2 - k * (xs[0] + xs[1]) / 2, oy = H / 2 - k * (ys[0] + ys[1]) / 2;
  const ort = r => { const [x, y] = proj(r.lon, r.lat); return [ox + k * x, oy + k * y]; };
  const V = verwandteJetzt(), rel = new Map(V.flatMap(v => v.r.map(r => [r.id, v])));
  const da = R.filter(r => gibtEs(r, z.y)), ziel = reich(z.r), [zx, zy] = ort(ziel);
  const regiertHier = herrscht(ziel, z.y).some(h => h.p === z.p);
  const gewicht = r => r.id === z.r ? -2 : rel.has(r.id) ? -1 : r.rang;
  const liste = [...da].sort((a, b) => gewicht(a) - gewicht(b));
  const belegt = da.map(r => { const [x, y] = ort(r); return [x - 6, y - 6, x + 6, y + 6]; });
  const frei = b => b[0] > 2 && b[1] > 2 && b[2] < W - 2 && b[3] < H - 2 && !belegt.some(c => b[0] < c[2] && b[2] > c[0] && b[1] < c[3] && b[3] > c[1]);
  const stand = grenzstand(z.y), standText = `Grenzen: Karte für ${stand[1]}${stand[5] ? ", ungefähr" : ""}`;
  belegt.push([8, 4, 20 + standText.length * 6.7, 30]);
  const schild = new Map();
  for (const r of liste) {
    const h = haupt(r, z.y), wer = h ? name(h.p).split(" (")[0] : "kein Eintrag", [x, y] = ort(r);
    const b = Math.max(nam(r).length, wer.length) * 6.7 + 4, ho = 35;
    const orte = [[x + 10, y - 17, "start"], [x - 10 - b, y - 17, "end"], [x - b / 2, y - ho - 8, "middle"], [x - b / 2, y + 9, "middle"], [x + 8, y + 4, "start"], [x - 8 - b, y + 4, "end"], [x + 8, y - ho - 4, "start"], [x - 8 - b, y - ho - 4, "end"]];
    const o = orte.find(([l, t]) => frei([l, t, l + b, t + ho]));
    if (!o) continue;
    belegt.push([o[0], o[1], o[0] + b, o[1] + ho]);
    schild.set(r.id, { x: o[2] === "start" ? o[0] : o[2] === "end" ? o[0] + b : o[0] + b / 2, y: o[1] + 14, a: o[2], wer });
  }
  const boegen = z.p && regiertHier ? [...rel.keys()].filter(id => id !== z.r).map(id => {
    const [x, y] = ort(reich(id)), dx = x - zx, dy = y - zy;
    return `<path class="bogen${fern(rel.get(id)) ? " fern" : ""}" d="M${zx} ${zy}Q${(x + zx) / 2 + dy * .18} ${(y + zy) / 2 - dx * .18} ${x} ${y}"/>`;
  }).join("") : "";
  const fokus = document.activeElement?.dataset?.r && svg.contains(document.activeElement) ? document.activeElement.dataset.r : null;
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  svg.innerHTML = `<g transform="translate(${ox} ${oy}) scale(${k / 1000})">${land(stand)}</g>${boegen}<text class="stand" x="12" y="22">${standText}</text>` + [...liste].reverse().map(r => {
    const [x, y] = ort(r), h = haupt(r, z.y), s = schild.get(r.id);
    const kl = [r.id === z.r ? "wahl" : rel.has(r.id) ? "verw" : "", h ? "" : "leer", passt(r) ? "" : "aus"].join(" ");
    const txt = `${nam(r)}: ${h ? name(h.p) + ", " + jahre(h) : "kein Eintrag"}${rel.has(r.id) && r.id !== z.r ? `, ${rel.get(r.id).wort}` : ""}`;
    return `<g role="button" tabindex="0" data-r="${r.id}" class="${kl}" aria-label="${txt}"><title>${txt}</title><circle class="hof" cx="${x}" cy="${y}" r="13"/><circle class="p" cx="${x}" cy="${y}" r="${r.id === z.r ? 8 : 6}"/>${s ? `<text text-anchor="${s.a}"><tspan class="r" x="${s.x}" y="${s.y}">${nam(r)}</tspan><tspan x="${s.x}" y="${s.y + 15}">${s.wer}</tspan></text>` : ""}</g>`;
  }).join("");
  if (fokus) svg.querySelector(`[data-r="${fokus}"]`)?.focus();
}

/* ---------- Tafel ---------- */
const fern = v => v.wort.startsWith("weitläufig");
const kettenText = k => kurzeKette(k).map((g, i) => i ? `${g.art}: ${name(g.id)}` : name(g.id)).join(" → ");

function tafel() {
  const r = reich(z.r);
  if (!z.p) {
    const vor = r.H.filter(h => h.bis < z.y).at(-1), nach = r.H.find(h => h.von > z.y);
    $("tafel").innerHTML = `<div><p class="soft">${nam(r)}, Jahr ${z.y}</p><h2>Kein Name im Datensatz</h2><p>${r.hinweis || "Für dieses Jahr ist hier kein Herrscher eingetragen."}</p></div>
      <div class="auch">${vor ? knopf(vor.p, `davor, bis ${vor.bis}`, r.id, vor.bis) : ""}${nach ? knopf(nach.p, `danach, ab ${nach.von}`, r.id, nach.von) : ""}</div>`;
    return;
  }
  const p = person(z.p), da = aemter(z.p), jetzt = herrscht(r, z.y), hier = jetzt.some(h => h.p === z.p), V = verwandteJetzt();
  const mit = jetzt.filter(h => h.p !== z.p);
  const i = r.H.findIndex(h => h.p === z.p && h.von <= z.y && z.y <= h.bis), ich = r.H[i];
  const vor = ich && r.H.slice(0, i).filter(h => h.bis <= ich.von).sort((a, b) => a.bis - b.bis).at(-1), nach = ich && r.H.slice(i + 1).find(h => h.von >= ich.bis);
  const folge = (h, wort) => { const v = verwandt(z.p, h.p, Math.max(z.y, h.von)); return knopf(h.p, `${wort}: ${v ? v.wort : "nicht verwandt"}`, r.id, wort === "Vorgänger" ? h.bis : h.von); };
  $("tafel").innerHTML = `
  <div><p class="soft">${hier ? `${nam(r)}, ${r.titel}` : da.length ? "Regierte in einem anderen Jahr" : "Verwandte eines Herrschers"}</p>
    <h2>${p.n}</h2>
    <p>${[leben(z.p), ...da.map(h => `${nam(h.r, h.von)} ${jahre(h)}${h.u ? " (Jahre unsicher)" : ""}`)].filter(Boolean).join(" · ")}</p>
    ${p.t ? `<p>${p.t}</p>` : ""}${hier && r.hinweis ? `<p class="soft">${r.hinweis}</p>` : ""}
    ${p.unsicher ? `<p class="unsicher">Die Abstammung ist nicht sicher belegt.</p>` : ""}
    ${p.quelle ? `<p><a href="https://en.wikipedia.org/wiki/${encodeURIComponent(p.quelle)}" target="_blank" rel="noopener">Quelle: Wikipedia (englisch)</a></p>` : hier && LISTEN[r.id] ? `<p><a href="https://en.wikipedia.org/wiki/${LISTEN[r.id]}" target="_blank" rel="noopener">Herrscherliste bei Wikipedia (englisch)</a></p>` : ""}
    ${WIKIDATA[z.p] ? `<p><a href="https://www.wikidata.org/wiki/${WIKIDATA[z.p]}" target="_blank" rel="noopener">Familienangaben bei Wikidata</a></p>` : ""}
    ${hier ? `<p class="soft">Heute: ${r.heute}</p>` : ""}</div>
  ${mit.length ? `<div class="auch"><span class="soft">Ebenfalls im Jahr ${z.y}:</span>${mit.map(h => knopf(h.p, jahre(h), r.id)).join("")}</div>` : ""}
  ${hier && i >= 0 && (vor || nach) ? `<div class="auch">${vor ? folge(vor, "Vorgänger") : ""}${nach ? folge(nach, "Nachfolger") : ""}</div>` : ""}
  <div><h3>Verwandt mit Herrschern im Jahr ${z.y}</h3>
    ${V.length ? [V.filter(v => !fern(v)), V.filter(fern)].map((l, i) => !l.length ? "" : (i ? `<details${l.length < 3 || l.length === V.length ? " open" : ""}><summary>Weitläufig verschwägert (${l.length})</summary>` : "") + `<ul class="liste">${l.map(v => `<li><button class="nah" data-p="${v.p}" data-r="${v.r[0].id}"><b>${v.wort[0].toUpperCase() + v.wort.slice(1)}</b>: ${name(v.p)}, ${v.r.map(x => nam(x)).join(", ")}<small>${v.nah > 1 ? kettenText(v.kette) : "direkt verbunden"}</small></button></li>`).join("")}</ul>` + (i ? "</details>" : "")).join("") : `<p class="soft">Im Datensatz ist keine Verbindung zu einem anderen Herrscher dieses Jahres bekannt.</p>`}</div>`;
}
const knopf = (p, unter, r, y) => PERSONEN[p][6]?.x ? `<span class="chip">${name(p)}</span>` :
  `<button class="chip ${p === z.p && !r ? "ich" : aemter(p).length ? "herr" : ""}" data-p="${p}"${r ? ` data-r="${r}"` : ""}${y ? ` data-y="${Math.min(BIS, Math.max(VON, y))}"` : ""}>${name(p)}${unter ? `<small>${unter}</small>` : ""}</button>`;

/* ---------- Stammbaum ---------- */
function baum() {
  if (!z.p) { $("baum").innerHTML = `<p class="soft">Wähle oben ein Reich mit bekanntem Herrscher.</p>`; return; }
  const E = eltern(z.p), gen = (titel, l, art) => l.length ? `<div class="gen"><span>${titel}</span><div class="reihe">${l.map(p => knopf(p, art?.(p) ?? leben(p))).join("")}</div></div>` : "";
  const ast = `<div class="ast"></div>`, mitLeben = (p, w) => [w, leben(p)].filter(Boolean).join(", ");
  const teile = [
    gen("Großeltern", E.flatMap(eltern)),
    gen("Eltern", E, p => mitLeben(p, wort(p, "Vater", "Mutter"))),
    `<div class="gen"><div class="reihe">${geschwister(z.p).map(p => knopf(p, mitLeben(p, blut(z.p, p)))).join("")}${knopf(z.p, leben(z.p))}${partner(z.p).map(p => knopf(p, mitLeben(p, wort(p, "Ehemann", "Ehefrau")))).join("")}</div></div>`,
    gen("Kinder", kinder(z.p), p => mitLeben(p, wort(p, "Sohn", "Tochter"))),
    gen("Enkel", [...new Set(kinder(z.p).flatMap(kinder))]),
  ].filter(Boolean);
  $("baum").innerHTML = teile.join(ast) + (teile.length === 1 && !partner(z.p).length && !geschwister(z.p).length ? `<p class="soft" style="margin-top:12px">Über die Familie ist im Datensatz nichts bekannt.</p>` : "");
}

/* ---------- Vergleich ---------- */
const V10 = (BIS - VON) / 10, zehner = Array.from({ length: V10 + 1 }, (_, i) => VON + i * 10);
const auswahl = Object.keys(PERSONEN).filter(p => aemter(p).length).sort((a, b) => name(a).localeCompare(name(b), "de"));
$("wer1").innerHTML = $("wer2").innerHTML = auswahl.map(p => { const h = aemter(p)[0]; return `<option value="${p}">${name(p)}, ${nam(h.r, h.von)} ${jahre(h)}</option>`; }).join("");
function vergleich() {
  $("wer1").value = z.a; $("wer2").value = z.b;
  const v = verwandt(z.a, z.b);
  $("ergebnis").innerHTML = z.a === z.b ? `<p>Wähle zwei verschiedene Personen.</p>` : v
    ? `<p><strong>${name(z.b)}: ${v.wort}</strong></p><p class="soft">Aus Sicht der ersten Person.</p><div class="kette">${kurzeKette(v.kette).map((g, i) => (i ? `<i>→ ${g.art}</i>` : "") + knopf(g.id)).join("")}</div>`
    : `<p><strong>Keine Verbindung bekannt</strong></p><p class="soft">Im Datensatz führt keine Kette aus Eltern, Kindern und Ehen von der einen zur anderen Person.</p>`;
}

/* ---------- Zeitstrahl ---------- */
const pro = y => (y - VON) / (BIS - VON) * 100;
const imJahr = h => h.von <= z.y && z.y <= h.bis ? z.y : Math.min(BIS, Math.max(VON, h.von));  // Jahr, zu dem ein Klick auf den Balken springt
let gebaut = null;  // Suchtext, zu dem die Balken schon im Dokument stehen
// Ändert nur Farben und Jahr. Alle Balken neu anzulegen kostet den Browser über 200 ms je Schritt.
function ganttAuffrischen(rel) {
  const g = $("gantt");
  for (const b of g.querySelectorAll(".balken")) {
    const wahl = b.dataset.p === z.p;
    b.classList.toggle("wahl", wahl);
    b.classList.toggle("verw", !wahl && rel.has(b.dataset.p));
    b.dataset.y = imJahr({ von: +b.dataset.von, bis: +b.dataset.bis });
  }
  for (const b of g.querySelectorAll("[data-reich]")) b.setAttribute("aria-pressed", b.dataset.reich === z.r);
  $("strich").style.left = pro(z.y) + "%";
}
function gantt() {
  const rel = new Set(verwandteJetzt().map(v => v.p)), l = R.filter(passt);
  if (gebaut === z.s && l.length) return ganttAuffrischen(rel);
  gebaut = z.s;
  $("gantt").innerHTML = l.length ? `<div class="zeile"><span></span><div class="achse">${zehner.map(y => `<span style="left:${pro(y)}%">${y}</span>`).join("")}</div></div>` + l.map(r => {
    const enden = [];
    const b = r.H.filter(h => h.bis >= VON && h.von <= BIS).map(h => {
      let s = enden.findIndex(e => e <= h.von); if (s < 0) s = enden.length;
      enden[s] = h.bis;
      const a = pro(Math.max(VON, h.von)), w = Math.max(.12, pro(Math.min(BIS, h.bis)) - a);
      return `<button class="balken ${h.p === z.p ? "wahl" : rel.has(h.p) ? "verw" : ""} ${h.u ? "vage" : ""} ${w < .66 ? "kurz" : ""}" style="left:${a}%;width:${w}%;top:${2 + s * 34}px" data-p="${h.p}" data-r="${r.id}" data-y="${imJahr(h)}" data-von="${h.von}" data-bis="${h.bis}" title="${name(h.p)}, ${jahre(h)}${h.u ? " (unsicher)" : ""}"><span class="nm">${name(h.p)}</span><span class="vh">, ${jahre(h)}</span></button>`;
    }).join("");
    return `<div class="zeile"><button data-reich="${r.id}" aria-pressed="${r.id === z.r}">${r.n}</button><div class="spur" style="height:${2 + 34 * Math.max(1, enden.length)}px">${b}</div></div>`;
  }).join("") + `<div class="zeile" style="position:absolute;inset:0;pointer-events:none"><span></span><div style="position:relative"><div id="strich" style="left:${pro(z.y)}%"></div></div></div>`
    : `<p>Kein Treffer für „<span id="nix"></span>“. Versuche ein heutiges Land wie Italien oder einen Namen wie Offa.</p>`;
  if (!l.length) $("nix").textContent = z.s;
}

/* ---------- Kopf und Zusammenspiel ---------- */
$("marken").innerHTML = EREIGNISSE.sort((a, b) => a[0] - b[0]).map(([y, t]) => `<button style="left:${pro(y)}%" data-jahr="${y}" title="${y}: ${t}" aria-label="${y}: ${t}"></button>`).join("") +
  zehner.filter(y => y % 50 === 0).map(y => `<span class="${y % 100 ? "klein" : y % 200 ? "mittel" : ""}" style="left:${pro(y)}%">${y}</span>`).join("");
function kopf() {
  $("jahr").value = $("zug").value = z.y;
  const e = EREIGNISSE.filter(e => e[0] <= z.y).at(-1);
  $("ereignis").textContent = e ? `${e[0]}: ${e[1]}` : "";
  for (const b of $("marken").querySelectorAll("button")) b.setAttribute("aria-pressed", b.dataset.jahr == z.y);
}
function alles() { kopf(); tafel(); karte(); baum(); gantt(); folge(); }
// Hält das gewählte Jahr im sichtbaren Teil des Zeitstrahls
function folge(sofort) {
  const s = document.querySelector(".scroll"), rand = innerWidth <= 600 ? 118 : 172, x = rand + ($("gantt").offsetWidth - rand) * pro(z.y) / 100;
  if (sofort || x < s.scrollLeft + rand + 30 || x > s.scrollLeft + s.clientWidth - 30) s.scrollLeft = x - rand - (s.clientWidth - rand) / 2;
}
// Tempo beim Abspielen in Jahren pro Sekunde. Über 5 werden Jahre übersprungen.
const TEMPI = [.5, 1, 1.5, 3, 5, 10, 25];
const tempo = () => TEMPI[+$("tempo").value];
function tempoText() {
  const t = tempo().toLocaleString("de") + (tempo() === 1 ? " Jahr" : " Jahre");
  $("tempotext").textContent = t + "/Sek."; $("tempo").setAttribute("aria-valuetext", t + " pro Sekunde");
}
// Rechnet mit der wirklich vergangenen Zeit: Braucht das Zeichnen länger, werden mehr Jahre übersprungen und das Tempo stimmt trotzdem.
function takt(seit = performance.now()) {
  uhr = setTimeout(() => {
    const t = performance.now(), schritt = Math.min(50, Math.max(1, Math.floor((t - seit) * tempo() / 1000 + .05)));
    setzeJahr(Math.min(BIS, z.y + schritt));
    z.y >= BIS ? halt() : takt(Math.max(seit + schritt * 1000 / tempo(), t - 1000));
  }, Math.max(40, seit + Math.max(200, 1000 / tempo()) - performance.now()));
}
function halt() { clearTimeout(uhr); uhr = null; $("play").textContent = "Abspielen"; }

$("play").onclick = () => {
  if (uhr) return halt();
  if (z.y >= BIS) setzeJahr(VON);
  $("play").textContent = "Anhalten";
  takt();
};
if (ruhig.matches) $("tempo").value = 0;
tempoText();
$("tempo").oninput = () => { tempoText(); if (uhr) { clearTimeout(uhr); takt(); } };
$("minus").onclick = () => { halt(); setzeJahr(z.y - 1); };
$("plus").onclick = () => { halt(); setzeJahr(z.y + 1); };
let bild = 0;
$("zug").oninput = () => { halt(); cancelAnimationFrame(bild); bild = requestAnimationFrame(() => setzeJahr(+$("zug").value)); };
$("jahr").onchange = e => { halt(); setzeJahr(+e.target.value); };
$("marken").onclick = e => { const b = e.target.closest("button"); if (b) { halt(); setzeJahr(+b.dataset.jahr); } };
$("wer1").onchange = e => { z.a = e.target.value; vergleich(); };
$("wer2").onchange = e => { z.b = e.target.value; vergleich(); };
$("suche").oninput = e => { z.s = e.target.value; gantt(); karte(); };

const reichWahl = id => { halt(); z.r = id; if (!gibtEs(reich(id), z.y)) z.y = ZEIT[id].flat().sort((a, b) => Math.abs(a - z.y) - Math.abs(b - z.y))[0]; z.p = haupt(reich(id), z.y)?.p || null; alles(); };
$("karte").onclick = e => { const g = e.target.closest("g[data-r]"); if (g) reichWahl(g.dataset.r); };
$("karte").onkeydown = e => { const g = e.target.closest("g[data-r]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); reichWahl(g.dataset.r); } };
for (const id of ["tafel", "baum", "ergebnis", "gantt"]) $(id).onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  halt();
  if (b.dataset.reich) return reichWahl(b.dataset.reich);
  const links = document.querySelector(".scroll").scrollLeft, { p, r, y } = b.dataset;
  waehle(p, r, +y || 0);
  document.querySelector(".scroll").scrollLeft = links;
  if (id !== "ergebnis") document.querySelector(`#${id} [data-p="${p}"]`)?.focus({ preventScroll: true });
};

const ro = new ResizeObserver(karte); ro.observe($("karte"));
const hot = window.claude?.hot;
hot?.snapshot?.(() => z);
const start = d => {
  if (d?.y && reich(d.r) && (!d.p || PERSONEN[d.p]) && PERSONEN[d.a] && PERSONEN[d.b]) z = { ...z, ...d };
  $("suche").value = z.s; alles(); vergleich();
  folge(true);
};
hot?.ready ? hot.ready(start) : start(hot?.data);
}
