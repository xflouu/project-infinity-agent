// node verifier.js : aucune collision, tout est atteignable depuis l'avenue, structures aux bonnes tailles, y compris après agrandissement.
const fs = require('fs'), assert = require('assert'), path = require('path');
const src = ['structures.js', 'plan.js'].map(f => fs.readFileSync(path.join(__dirname, f), 'utf8')).join('\n');
const load = plus => new Function(src.replace('PLUS = 2', 'PLUS = ' + plus) + ';return {ZONES,STRUCT,LEN,LOT,WIDE,HALF,SOUTH,zc,wx,cell,stOf,built,NORTH}')();
for (const plus of [2, 20]) for (const step of [1, 2, 3, 4]) {
  const { ZONES, STRUCT, LEN, LOT, WIDE, HALF, SOUTH, zc, wx, cell, stOf, built, NORTH } = load(plus), floor = new Map(), busy = new Map(), err = [];
  const claim = (x, z, who) => { const k = x + ',' + z; if (floor.has(k)) err.push(`${who} touche ${floor.get(k)} en ${k}`); floor.set(k, who); };
  for (let x = -HALF; x <= HALF; x++) for (let z = NORTH(step); z <= SOUTH; z++) claim(x, z, 'avenue');
  for (const q of ZONES) { const n = built(q, step); if (!n) continue;
    for (let a = 0; a < n * LEN; a++) for (let d = 0; d < WIDE; d++) claim(wx(q, a), zc(q.row) - (WIDE >> 1) + d, q.id);
    for (let a = -q.off; a < 0; a++) for (let d = -1; d <= 1; d++) claim(wx(q, a), zc(q.row) + d, 'pont');
    q.mods.forEach((mod, i) => { if (mod.step > step) return; for (const lot of 'ns') mod[lot].forEach((m, k) => { const [name, x, z, w, d, h, o] = m, id = `${q.id} m${i + 1}${lot} ${name} ${k}`; if (stOf(mod, m) > step) return;
      if (o.s) { const L = STRUCT[o.s].l, W = Math.max(...L.flat().map(r => r.length)), D = Math.max(...L.map(l => l.length)); if (W !== w || D !== d || L.length !== h) err.push(`${id} : ${W}x${D} h${L.length} dans le pack`); }
      if (z < 0 || z + d > LOT) err.push(id + ' déborde du lot');
      for (let a = x; a < x + w; a++) for (let b = z; b < z + d; b++) { if (o.champ && b % 3 !== 1) continue; if (o.pots && (b - z) % 3 === 1) continue; const c = String(cell(q, i, lot, a, b)); if (busy.has(c)) err.push(`${id} touche ${busy.get(c)}`); if (floor.get(c) !== q.id) err.push(id + ' hors du quartier'); busy.set(c, id); } }); }); }
  const todo = [[0, SOUTH]], seen = new Set(todo.map(String)), ok = new Set();
  while (todo.length) { const [x, z] = todo.pop(); for (const c of [[x + 1, z], [x - 1, z], [x, z + 1], [x, z - 1]]) { const k = String(c); if (busy.has(k)) ok.add(busy.get(k)); else if (floor.has(k) && !seen.has(k)) { seen.add(k); todo.push(c); } } }
  for (const id of new Set(busy.values())) if (!ok.has(id)) err.push(id + ' inaccessible');
  console.log(err.length ? [...new Set(err)].slice(0, 20).join('\n') : `OK étape ${step}, +${plus} modules : ${ZONES.reduce((a, q) => a + built(q, step), 0)} modules, ${floor.size} blocs au sol`);
  assert.equal(err.length, 0);
}
// Câblage : chaque port a son bloc derrière lui, aucune colonne dans une machine, tout rejoint le câble de l'allée, les lots restent praticables.
{ const all = src + fs.readFileSync(path.join(__dirname, 'cables.js'), 'utf8');
  const { ZONES, cabler, stOf, LEN, WIDE, KINDS } = new Function(all + ';return {ZONES,cabler,stOf,LEN,WIDE,KINDS}')(), err = []; let ports = 0, cab = 0;
  for (const z of ZONES) z.mods.forEach((mod, i) => { for (const step of [1, 2, 3, 4]) { if (mod.step > step) continue; const c = cabler(z, i, step), who = `${z.id} m${i + 1} étape ${step}`; err.push(...c.err.map(e => who + ' ' + e));
    if (step === 3 && mod.step < 4) { ports += c.ports.length; cab += c.under.length + c.up.length; }
    const net = new Set(c.under.map(String)), seen = new Set(['0,' + (WIDE >> 1)]), q = [...seen]; while (q.length) { const [a, d] = q.pop().split(',').map(Number); for (const n of [[a + 1, d], [a - 1, d], [a, d + 1], [a, d - 1]].map(String)) if (net.has(n) && !seen.has(n)) { seen.add(n); q.push(n); } }
    if (seen.size !== net.size) err.push(who + ' réseau coupé');
    for (const p of c.ports) { const k = p.top || p.a + ',' + p.d; if (!net.has(k)) err.push(`${who} ${p.name} ${p.k} non relié`); if (p.y >= 0 && c.floor.has(k)) err.push(`${who} ${p.name} ${p.k} : colonne dans ${c.floor.get(k)}`);
      if (p.k !== 'emi') { const f = (p.a + p.dir[0]) + ',' + (p.d + p.dir[2]); if (!c.floor.has(f)) err.push(`${who} ${p.name} ${p.k} vise le vide en ${f}`); } }
    for (const [lot, l] of [['n', mod.n], ['s', mod.s]]) for (const m of l) if (stOf(mod, m) <= step && !c.ports.some(p => p.name === m[0]) && m[6].p !== '') err.push(`${who} ${m[0]} sans port`);
    // passage à pied dans le module, colonnes comprises
    const busy = k => c.floor.has(k) || (c.col.get(k) ?? -1) >= 0, w = new Set(['0,19']), t = [...w], hit = new Set(); while (t.length) { const [a, d] = t.pop().split(',').map(Number); for (const [u, v] of [[a + 1, d], [a - 1, d], [a, d + 1], [a, d - 1]]) { const n = u + ',' + v; if (u < 0 || v < 0 || u > LEN || v >= WIDE) continue; if (u < LEN && busy(n)) { hit.add(n); continue; } if (!w.has(n)) { w.add(n); t.push(n); } } }
    const names = new Set([...hit].map(k => c.floor.get(k))); for (const n of new Set(c.floor.values())) if (!names.has(n)) err.push(`${who} ${n} inaccessible avec les câbles`);
    for (const [k, y] of c.col) if (y >= 0 && !hit.has(k)) err.push(`${who} colonne ${k} inaccessible`);
  } });
  console.log(err.length ? [...new Set(err)].slice(0, 40).join('\n') + '\n' + err.length : `OK câblage : ${ports} ports reliés, ${cab} câbles pour la base finie`); assert.equal(err.length, 0); }
