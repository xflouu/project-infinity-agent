// node cablage-monde.js <quartier> <module> <étape> : positions du câblage en coordonnées du monde (origine x8195, z8146 ; sol y67).
const fs = require('fs'), path = require('path'), [id, n, st] = process.argv.slice(2);
const { ZONES, cabler, wx, zc, WIDE, LEN, stOf, cell, KINDS } = new Function(['structures', 'plan', 'cables'].map(f => fs.readFileSync(path.join(__dirname, f + '.js'), 'utf8')).join('\n') + ';return {ZONES,cabler,wx,zc,WIDE,LEN,stOf,cell,KINDS}')();
const z = ZONES.find(q => q.id === id), i = n - 1, c = cabler(z, i, +st), X = a => 8195 + wx(z, i * LEN + a), Z = d => 8146 + zc(z.row) - (WIDE >> 1) + d, Y = y => 68 + y;
console.log('MACHINES (emprise)'); for (const lot of 'ns') for (const m of z.mods[i][lot]) if (stOf(z.mods[i], m) <= st) { const [p, q] = [cell(z, i, lot, m[1], m[2]), cell(z, i, lot, m[1] + m[3] - 1, m[2] + m[4] - 1)], s = (a, b, o) => `${o + Math.min(a, b)}-${o + Math.max(a, b)}`; console.log(`  ${m[0]} : x${s(p[0], q[0], 8195)} z${s(p[1], q[1], 8146)} y68-${67 + m[5]}, façade ${lot === 'n' ? 'sud' : 'nord'} (vers l'allée)`); }
const dir = ([a, b, d]) => b > 0 ? 'haut' : b < 0 ? 'bas' : a ? (a * z.side > 0 ? 'est' : 'ouest') : d > 0 ? 'sud' : 'nord';
console.log('PORTS (câble porteur, face)'); for (const p of c.ports) console.log(`  ${p.name} : ${KINDS[p.k][0]} sur ${X(p.a)},${Y(p.y)},${Z(p.d)} ${dir(p.dir)}`);
console.log('SOUS LE SOL y66 :', c.under.map(([a, d]) => X(a) + ',' + Z(d)).join(' ')); console.log('COLONNES :', c.up.map(([a, y, d]) => [X(a), Y(y), Z(d)].join(',')).join(' '));
