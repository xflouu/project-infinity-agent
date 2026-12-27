// Câblage calculé d'un module. Repère du module : a = 0..15 le long du quartier, d = 0..38 du nord au sud, y = 0 au niveau du sol.
// Le câble principal court sous l'allée (d = 19, y = -2) ; chaque port descend par une colonne, puis rejoint le réseau par le plus court chemin.
const KINDS = { prov: ['Fournisseur de patrons', '#b46cff'], exp: ['Bus d’export', '#ff9d2e'], imp: ['Bus d’import', '#3ddc6b'], en: ['Énergie (Flux Accessor)', '#ffe14d'], flu: ['Bus d’export fluide ou gaz', '#38a5ff'], flo: ['Bus d’import fluide ou gaz', '#28e0d0'], sto: ['Bus de stockage', '#ff6fae'], me: ['Câble AE2 seul', '#d9d9ff'], flux: ['Point de flux (arrivée des panneaux)', '#ff5a4d'], air: ['Air comprimé (tube à part)', '#c9e6ef'], emi: ['Émetteur de niveau', '#e8402a'] };
const CONTINU = { 'Auto Sieve': 1, 'Auto Crusher': 1, 'Fire Attuned': 1 }; // tourne en continu : bus d'export, pas de patrons
const kindOf = (S, name, c) => { const id = S.k[c] || ''; if (!/^mm:/.test(id) || /controller/.test(id)) return null; const out = /_output/.test(id) || S.io[c] === 'out'; return /energy/.test(id) ? 'en' : /item/.test(id) ? (out ? 'imp' : CONTINU[name] ? 'exp' : 'prov') : out ? 'flo' : 'flu'; };
function cabler(z, i, step) {
  const mod = z.mods[i], floor = new Map(), ports = [], cut = [], err = [], D = (lot, d) => lot === 'n' ? d : WIDE - 1 - d;
  const list = [];
  for (const lot of 'ns') for (const m of mod[lot]) if (stOf(mod, m) <= step) list.push([lot, m]);
  for (const [lot, m] of list) { const [n, x, dz, w, d, , o] = m; for (let a = x; a < x + w; a++) for (let b = 0; b < d; b++) if (!(o.champ && b % 3) && !(o.pots && b % 3 === 1) && !(o.altar && !(a - x === 8 && b === 8))) floor.set(a + ',' + D(lot, dz + b), n); }
  const col = new Map(), over = []; // colonne -> hauteur ; over = câbles posés sur une machine
  const add = (k, a, d, y, dir, name) => { ports.push({ k, a, d, y, dir, name }); col.set(a + ',' + d, Math.max(col.get(a + ',' + d) ?? -2, y)); };
  for (const [lot, m] of list) { const [name, x, dz, w, d, h, o] = m, sgn = lot === 'n' ? 1 : -1;
    if (o.champ) { for (let b = 0; b < d; b += 3) add(o.drives ? 'me' : 'prov', x - 1, D(lot, dz + b), o.drives ? 0 : 1, [1, 0, 0], name); continue; }
    if (o.pots) { for (let b = 0; b < d; b++) if (b % 3 !== 1) add('sto', x - 1, D(lot, dz + b), 0, [1, 0, 0], name); continue; }
    if (o.at) { for (const [k, a, b] of o.at) add(k, x + a, D(lot, dz + b), k === 'flu' ? 1 : 1, [Math.sign(8 - a), 0, Math.sign(8 - b) * sgn], name); continue; }
    if (!o.s) { (o.p || '').split(' ').filter(Boolean).forEach((k, q, all) => add(k, x + Math.min(w - 1, Math.round((q + .5) * w / all.length - .5)), D(lot, dz + (d >> 1)), -1, [0, 1, 0], name)); continue; }
    const S = STRUCT[o.s], groups = {}, deb = ports.length;
    S.l.forEach((L, q) => L.forEach((r, b) => [...r].forEach((c, a) => { const k = kindOf(S, name, c); if (!k) return; const y = S.l.length - 1 - q, id = S.k[c].replace(/_(input|output)$/, ''); (groups[k + id + (/item/.test(id) ? '' : c)] ??= { k, at: [] }).at.push([a, y, b]); })));
    for (const g of Object.values(groups)) { let left = name === 'Auto Sieve' && g.k === 'imp' ? 2 : 1; // le tamis sort trop pour un seul port
      const free = (a, b) => a >= 0 && a < LEN && b >= 0 && b < LOT && !floor.has(a + ',' + D(lot, b)), opts = [];
      for (const [a, y, b] of g.at) { if (y === 0) opts.push([0, x + a, dz + b, -1, [0, 1, 0]]);
        if (y === h - 1) for (const [b2, step] of [[-1, 1], [d, -1]]) if (free(x + a, dz + b2)) opts.push([90 + h, x + a, dz + b2, h, [0, -1, 0], Array.from({ length: Math.abs(b - b2) }, (_, q) => [x + a, h, D(lot, dz + b2 + step * (q + 1))])]);
        for (const [q, da, db] of [[a === 0, -1, 0], [a === w - 1, 1, 0], [b === 0, 0, -1], [b === d - 1, 0, 1]]) if (q && free(x + a + da, dz + b + db)) opts.push([y + (col.has((x + a + da) + ',' + D(lot, dz + b + db)) ? 0 : .5) - (dz + b + db) / 100, x + a + da, dz + b + db, y, [-da, 0, -db * sgn]]); }
      opts.sort((p, q) => p[0] - q[0]); const used = new Set();
      for (const [, a, b, y, dir, top] of opts) { if (!left) break; const key = [a, b, y].join(); if (used.has(key) || ports.some(p => p.a === a && p.d === D(lot, b) && p.y === y && String(p.dir) === String(dir))) continue; used.add(key); add(g.k, a, D(lot, b), y, dir, name); if (top) { over.push(...top); Object.assign(ports[ports.length - 1], { a: top[top.length - 1][0], d: top[top.length - 1][2], top: a + ',' + D(lot, b) }); } left--; }
      if (!used.size) err.push(`${name} : port ${g.k} injoignable`); }
    if (CONTINU[name]) { // émetteur : sur sa propre colonne, à côté du bus qu'il commande (même montage que le crusher actuel)
      const e = ports.slice(deb).find(p => p.k === 'exp'), ctrl = [x + (w >> 1), D(lot, dz + d)].join(), spot = e && [[e.a - 1, e.d], [e.a, e.d + sgn], [e.a, e.d - sgn], [e.a + 1, e.d]].find(([a, q]) => a >= 0 && a < LEN && !floor.has(a + ',' + q) && !col.has(a + ',' + q) && a + ',' + q !== ctrl);
      if (spot) add('emi', spot[0], spot[1], e.y, [e.a - spot[0], 0, e.d - spot[1]], name); else err.push(name + ' : pas de place pour l’émetteur'); } }
  // Réseau sous le sol : du plus proche au plus lointain, chemin le plus court vers ce qui est déjà posé
  const net = new Set(), mid = WIDE >> 1; for (let a = 0; a < LEN; a++) net.add(a + ',' + mid);
  for (const key of [...col.keys()].sort((p, q) => Math.abs(p.split(',')[1] - mid) - Math.abs(q.split(',')[1] - mid))) {
    if (net.has(key)) continue; const from = new Map([[key, null]]), todo = [key]; let hit = null;
    while (todo.length && !hit) { const k = todo.shift(), [a, d] = k.split(',').map(Number); for (const [u, v] of [[a, d + Math.sign(mid - d)], [a, d - Math.sign(mid - d)], [a + 1, d], [a - 1, d]]) { const n = u + ',' + v; if (u < 0 || u >= LEN || v < 0 || v >= WIDE || from.has(n)) continue; from.set(n, k); if (net.has(n)) { hit = k; break; } todo.push(n); } }
    for (let k = hit; k; k = from.get(k)) net.add(k); }
  const under = [...net].map(k => k.split(',').map(Number)), up = []; for (const [k, y] of col) { const [a, d] = k.split(',').map(Number); for (let q = -1; q <= y; q++) up.push([a, q, d]); }
  // Matériel
  const mat = new Map(), n = (k, q) => mat.set(k, (mat.get(k) || 0) + q);
  n('Câble dense sous l’allée', LEN); n('Câble AE2', under.length - LEN + up.length + over.length);
  for (const p of ports) if (p.k !== 'me' && !(p.k === 'prov' && list.some(([, m]) => m[0] === p.name && m[6].champ))) n(KINDS[p.k][0], 1);
  for (const [, m] of list) if (m[6].champ && !m[6].drives) { const q = (m[6].q || 140) / 2; n('Fournisseur de patrons', q); n('Induction Card', q); }
  up.push(...over); return { ports, under, up, col, floor, mat, err, devices: ports.filter(p => !'me air flux'.includes(p.k)).length + list.reduce((a, [, m]) => a + (m[6].champ ? (m[6].q || 140) / (m[6].drives ? 1 : 2) - 5 : 0), 0) };
}
