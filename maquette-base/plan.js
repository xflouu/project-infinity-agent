// Plan de la base. 1 unité = 1 bloc. x = est, z = sud. Une avenue nord-sud, des quartiers perpendiculaires à bout ouvert.
// Quartier = suite de modules de 16 blocs : lot nord (17), allée (5), lot sud (17). Pour agrandir : un module de plus au bout.
// Machine : [nom, x, z, largeur, profondeur, hauteur, option] ; x s'éloigne de l'avenue, z = 0 au fond du lot, 16 côté allée.
//   option : p = ports à relier (kinds de cables.js) pour une machine sans structure, st = étape (sinon celle du module), s = structure exacte du pack, c = couleur, e = taille estimée, now = existe déjà, q = machines dans le volume.
const LEN = 16, LOT = 17, ALLEY = 5, WIDE = 2 * LOT + ALLEY, PITCH = 42, HALF = 4, PLUS = 2;
const champ = (nom, c, o = {}) => [nom, 1, 1, 14, 13, 3, { c, champ: 1, q: 140, ...o }]; // 5 rangées de 14 : machine, fournisseur, machine
const pots = (o = {}) => ['Botany Pots', 1, 1, 14, 14, 2, { pots: 1, ...o }];
const quatre = (nom, w, d, h, o = {}) => [[0, 1], [8, 1], [0, 9], [8, 9]].map(([x, z]) => [nom, x + (w < 7 ? 1 : 0), z, w, d, h, o]);
const ligne = (matiere, step, now) => ({ step, name: matiere,
  n: quatre('Auto Sieve', 5, 5, 4, { s: 'Auto Sieve' }).map((m, i) => [...m.slice(0, 6), { ...m[6], st: i ? Math.max(step, i > 1 ? 3 : 2) : step, now: now && !i }]),
  s: [['Auto Crusher', 2, 1, 3, 3, 5, { s: 'Auto Crusher', now }], ['Auto Crusher', 2, 9, 3, 3, 5, { s: 'Auto Crusher', st: Math.max(step, 2) }], ['Water Condenser', 7, 1, 3, 3, 3, { s: 'Water Condenser', st: Math.max(step, 2) }], ['Fire Attuned', 7, 9, 2, 2, 2, { s: 'Fire Attuned', st: Math.max(step, 2) }], ['Tampon', 12, 1, 3, 3, 4, { p: 'exp imp', c: '#8b8b8b', now }], ...(now ? [['Générateur de pierre', 12, 6, 1, 1, 1, { p: 'imp', c: '#77777a', now }], ['Obsidienne', 11, 9, 3, 3, 4, { p: 'exp imp', c: '#3a2a55', now }]] : [])] });
const ZONES = [
  { id: 'arrivee', name: 'Arrivée et énergie', row: 0, side: 1, color: '#d9b44a',
    text: 'Le premier quartier en venant de ton île : portails, réception des Void Miners, puis les batteries.', grow: 'La consommation. Au dernier palier, un seul tamis demande 640 000 FE par tick.',
    mods: [{ step: 1, n: [['Portail du Nether', 1, 1, 4, 1, 5, { p: '', c: '#7a3fd0', now: 1 }], ['Portails de minage', 8, 1, 3, 1, 2, { p: '', c: '#4ab0a5', now: 1 }], ['Énergie de secours', 12, 1, 2, 2, 3, { p: 'flux en', c: '#56c06a', now: 1 }]], s: [['Réception des Void Miners', 1, 1, 6, 3, 3, { p: 'imp', c: '#9a6a3a', now: 1 }], ['Lit et coffres', 9, 1, 5, 2, 1, { p: '', c: '#c9c2b4', now: 1 }]] },
      { step: 2, n: quatre('Batterie', 7, 7, 7, { p: 'flux en', c: '#4fae62', e: 1 }), s: quatre('Batterie', 7, 7, 7, { p: 'flux en', c: '#4fae62', e: 1, st: 3 }) }] },
  { id: 'ferme', name: 'Ferme', row: 0, side: -1, color: '#63b843',
    text: 'Botany Pots posés sur leurs tiroirs : bois, blé, canne, fleurs, colorants, laine.', grow: 'Le nombre de cultures. Un lot plein par famille de plantes.',
    mods: [{ step: 1, n: [pots({ now: 1 })], s: [pots({ st: 2 })] }, { step: 2, n: [pots()], s: [pots({ st: 3 })] }, { step: 3, n: [pots()], s: [pots()] }], rep: { n: [pots()], s: [pots()] } },
  { id: 'tamis', name: 'Crusher et tamis', row: 1, side: 1, color: '#e5483b',
    text: 'Un module par matière : gravier, blackstone, netherrack, end stone, sable, poussière, soul sand. Chacun a 2 crushers et 4 tamis, exactement l’équilibre du dernier palier.', grow: 'Les matières, puis le débit. Un module complet traite 256 graviers par tick.',
    mods: [ligne('Gravier', 1, 1), ligne('Blackstone', 2), ligne('Netherrack', 2), ligne('End stone', 3), ligne('Sable', 3), ligne('Poussière', 3), ligne('Soul sand', 3)] },
  { id: 'ae2', name: 'Cœur AE2', row: 1, side: -1, color: '#a873e8',
    text: 'Stockage, crafts et processeurs. Le contrôleur est sous l’avenue, et chaque quartier a sa ligne dans l’étage technique.', grow: 'Le stockage et les crafts en parallèle : drives, Assembler Matrix, Quantum Computers.',
    mods: [{ step: 1, n: [['Drives', 1, 1, 14, 2, 4, { p: 'me', c: '#8f8aa6', now: 1 }], ['CPU et terminaux', 1, 6, 6, 4, 4, { p: 'me', c: '#8f8aa6', now: 1 }], ['Processeurs', 9, 6, 6, 6, 2, { p: 'prov imp en', c: '#d8c79a', now: 1 }]], s: quatre('Assembler Matrix', 7, 7, 7, { p: 'me', c: '#3f6fb5', st: 2 }).map((m, i) => i > 1 ? [...m.slice(0, 6), { ...m[6], st: 3 }] : m) },
      { step: 2, n: [champ('Drives en plus', '#8f8aa6', { drives: 1 })], s: quatre('Quantum Computer', 7, 7, 7, { p: 'me', c: '#6a55c9', st: 3 }) }, { step: 3, n: quatre('Assembler Matrix', 7, 7, 7, { p: 'me', c: '#3f6fb5' }), s: quatre('Quantum Computer', 7, 7, 7, { p: 'me', c: '#6a55c9' }) }] },
  { id: 'fonte', name: 'Fonte des minerais', row: 2, side: 1, color: '#f08a35',
    text: 'Juste derrière les tamis. Des champs de machines d’un bloc : fours et factories, puis le traitement Mekanism x3 à x5.', grow: 'Le palier du tamis. Un tamis à gravier donne 6,5 minerais par seconde au T2, 65 au T3, environ 1 000 au T4.',
    mods: [{ step: 1, n: [['Fonte actuelle', 1, 1, 4, 4, 3, { p: 'prov en', c: '#7d8890', now: 1 }], ['Factories', 7, 1, 8, 13, 3, { c: '#7d8890', champ: 1, q: 80, st: 2 }]], s: [champ('Factories', '#7d8890', { st: 2 })] }, { step: 2, n: [champ('Factories', '#7d8890')], s: [champ('Traitement Mekanism', '#9aa7ae', { st: 3 })] }, { step: 3, n: [champ('Factories', '#7d8890')], s: [champ('Traitement Mekanism', '#9aa7ae')] }, { step: 3, n: [champ('Factories', '#7d8890')], s: [champ('Traitement Mekanism', '#9aa7ae')] }] },
  { id: 'chimie', name: 'Chimie et machines', row: 2, side: -1, color: '#3f7fe0',
    text: 'Les machines de tous les autres mods : Mekanism, Powah, EnderIO, Thermal, Foregoing, PneumaticCraft.', grow: 'Les 9 lingots de l’Infinity 1 viennent de 9 mods : chacun aura ses rangées.',
    mods: [{ step: 1, n: [['Infuseurs et chimie', 1, 1, 14, 1, 2, { p: 'prov en', c: '#6f86a8', now: 1 }], ['Certus et fluix', 1, 5, 9, 2, 3, { p: 'prov imp en', c: '#a9d4ea', now: 1 }], ['HDPE', 1, 10, 5, 1, 3, { p: 'prov imp en', c: '#dfe5e8', st: 2 }]], s: [champ('Machines Mekanism', '#6f86a8', { st: 2 })] },
      { step: 2, n: [champ('EnderIO, Thermal, Foregoing', '#8a8f98')], s: quatre('Powah', 3, 3, 3, { p: 'prov imp en', c: '#4fc3c9' }) },
      { step: 3, n: quatre('Pressure Chamber', 5, 5, 5, { p: 'prov imp air', c: '#55606a' }), s: [['Mechanical Empowerer', 1, 1, 7, 3, 3, { s: 'Mechanical Empowerer' }], ['Mechanical Empowerer', 1, 6, 7, 3, 3, { s: 'Mechanical Empowerer' }], ['Pinky', 11, 2, 2, 3, 3, { s: 'Pinky' }], ['Tank Encapsulator', 2, 12, 5, 3, 3, { s: 'Tank Encapsulator' }]] },
      { step: 3, n: [champ('Rangées libres', '#6f86a8')], s: [champ('Rangées libres', '#6f86a8')] }] },
  { id: 'mystical', name: 'Mystical Agriculture', row: 3, side: -1, color: '#8fce4e',
    text: 'Les Essenceforge gardent la même taille du T1 au T4 : on les améliore sur place, puis on en ajoute.', grow: 'Le nombre de graines à faire tourner en même temps.',
    mods: [{ step: 2, n: quatre('Essenceforge', 5, 5, 6, { s: 'EssenceForge' }).map((m, i) => i ? [...m.slice(0, 6), { ...m[6], st: 3 }] : m), s: [['Champ d’inferium du début', 1, 1, 14, 14, 2, { pots: 1 }]] }, { step: 3, n: quatre('Essenceforge', 5, 5, 6, { s: 'EssenceForge' }), s: [['Multi Compactor', 1, 1, 8, 8, 8, { s: 'Multi Compactor' }]] }] },
  { id: 'mobs', name: 'Mobs', row: 3, side: 1, color: '#c84f86',
    text: 'Les drops de mobs sans élever de mobs : chambres HNN d’abord, multiblocs ensuite.', grow: 'Un modèle de mob par ligne : dragon, wither, blaze, piglich, mouton.',
    mods: [{ step: 2, n: [champ('Chambres HNN', '#5b6472')], s: [['Loot Fabrication Plant', 0, 1, 7, 5, 5, { s: 'Loot Fabrication Plant', st: 3 }], ['Loot Fabrication Plant', 8, 1, 7, 5, 5, { s: 'Loot Fabrication Plant', st: 3 }]] }, { step: 3, n: quatre('Prediction Chamber', 7, 7, 5, { s: 'Prediction Chamber' }).slice(0, 2), s: [['Loot Fabrication Plant', 0, 1, 7, 5, 5, { s: 'Loot Fabrication Plant' }], ['Loot Fabrication Plant', 8, 1, 7, 5, 5, { s: 'Loot Fabrication Plant' }]] }, { step: 3, n: quatre('Prediction Chamber', 7, 7, 5, { s: 'Prediction Chamber' }).slice(0, 2), s: [['Loot Fabrication Plant', 0, 1, 7, 5, 5, { s: 'Loot Fabrication Plant' }], ['Loot Fabrication Plant', 8, 1, 7, 5, 5, { s: 'Loot Fabrication Plant' }]] }] },
  { id: 'magie', name: 'Magie', row: 4, side: -1, color: '#4fcf9a',
    text: 'Botanical Machinery en champ de machines, puis l’autel Blood Magic, qui prend un lot entier (palier 5 à confirmer).', grow: 'L’échange elfique, qui transforme l’Infinity 2 en Infinity 3.',
    mods: [{ step: 2, n: [champ('Botanical Machinery', '#6fbf8f')], s: [['Bassins de mana', 1, 1, 14, 3, 1, { p: 'flu', c: '#4fb8d8', e: 1 }]] }, { step: 3, n: [champ('Botanical Machinery', '#6fbf8f')], s: [['Autel Blood Magic, palier 5', -1, 0, 17, 17, 7, { altar: 1, at: [['prov', 7, 8], ['imp', 9, 8], ['flu', 8, 9]] }]] }], rep: { n: [champ('Botanical Machinery', '#6fbf8f')], s: [champ('Botanical Machinery', '#6fbf8f')] } },
  { id: 'eveil', name: 'Draconic et éveil', row: 4, side: 1, color: '#e06bd0',
    text: 'Awakening Altar (11×11), fusion Draconic et Infinity Crucible.', grow: 'Les blocs éveillés et l’Infinity 4 : un autel de plus par module.',
    mods: [{ step: 3, n: [['Awakening Altar', 2, 1, 11, 11, 7, { s: 'Advanced Awakening Altar' }]], s: [['Fusion Draconic', 1, 1, 9, 9, 5, { fusion: 1, e: 1, p: 'prov imp en' }]] }, { step: 3, n: [['Awakening Altar', 2, 1, 11, 11, 7, { s: 'Advanced Awakening Altar' }]], s: quatre('Infinity Crucible', 3, 3, 8, { s: 'Infinity Crucible' }) }] },
  { id: 'crafts', name: 'Crafts géants', row: 5, side: -1, color: '#c7a04a',
    text: 'Singularités, tables d’Extended Crafting, Entropy Cradle. La cellule créative sera fabriquée ici.', grow: 'Les singularités et les gros crafts à faire en parallèle.',
    mods: [{ step: 3, n: [['Multi Compressor', 3, 1, 8, 8, 8, { s: 'Multi Compressor' }]], s: [['Tables et PackagedAuto', 1, 1, 14, 6, 2, { p: 'prov imp en', c: '#a8823f', e: 1 }]] }, { step: 3, n: quatre('Entropy Cradle', 7, 7, 7, { p: 'prov imp en', c: '#4c4160', e: 1 }), s: [['Tables et PackagedAuto', 1, 1, 14, 6, 2, { p: 'prov imp en', c: '#a8823f', e: 1 }]] }] },
  { id: 'infinity', name: 'Chaîne Infinity', row: 5, side: 1, color: '#f2c230',
    text: 'Le quartier que j’avais oublié : les machines qui font passer les lingots de l’Infinity 1 à la 12.', grow: 'Infuser 821 000 Infinity 1 prendrait environ 95 jours avec une seule machine sans amélioration. Avec un module de 280 machines, environ 8 heures.',
    mods: [{ step: 3, n: [champ('Fluid Infuser', '#c9a53a')], s: [champ('Fluid Infuser', '#c9a53a')] }, { step: 3, n: [champ('Slice’N’Splice', '#b98b4a')], s: quatre('Laser d’assemblage', 5, 5, 2, { p: 'prov imp air', c: '#b64a3f', e: 1 }) }] },
  { id: 'nucleaire', name: 'Nucléaire', row: 6, side: 1, off: 64, color: '#c9e04a',
    text: 'Au bout d’un pont de 64 blocs. Si un réacteur fond, les autres quartiers sont loin.', grow: 'Le polonium et l’antimatière, qui demandent plusieurs réacteurs par synthétiseur.',
    mods: [{ step: 3, n: quatre('Fission Mekanism', 7, 7, 7, { p: 'flu flo', c: '#8c9a9f' }), s: [['SPS (antimatière)', 0, 1, 7, 7, 7, { p: 'flu flo en', c: '#5fc7b5' }], ['Event Horizon', 8, 1, 7, 7, 7, { s: 'Event Horizon Antimatter Synthesizer' }]] }, { step: 3, n: quatre('Fission NuclearCraft', 5, 5, 5, { p: 'prov imp flu', c: '#6b8f4e' }), s: quatre('Fission NuclearCraft', 5, 5, 5, { p: 'prov imp flu', c: '#6b8f4e' }) }] },
];
const LIBRES = [{ name: 'Zone libre', row: 6, side: -1 }, { name: 'Zone libre', row: 7, side: -1 }, { name: 'Zone libre', row: 7, side: 1 }];
// Étape 4 : PLUS modules de plus au bout de chaque quartier, copies du dernier module (ou de rep)
for (const z of ZONES) { z.off ??= 0; const src = z.rep || z.mods[z.mods.length - 1], up = l => l.map(m => [...m.slice(0, 6), { ...m[6], st: 4, now: 0 }]); for (let i = 0; i < PLUS; i++) z.mods.push({ step: 4, n: up(src.n), s: up(src.s) }); }
const zc = row => -row * PITCH;
// Case (module i, lot n/s, x, z) -> case du monde
const wx = (z, a) => z.side > 0 ? HALF + 1 + z.off + a : -HALF - 1 - z.off - a;
const cell = (z, i, lot, x, d) => [wx(z, i * LEN + x), lot === 'n' ? zc(z.row) - (WIDE >> 1) + d : zc(z.row) + (WIDE >> 1) - d];
const stOf = (mod, m) => m[6].st || mod.step;
const built = (z, step) => z.mods.filter(m => m.step <= step).length;
const NORTH = step => zc(Math.max(...ZONES.filter(z => built(z, step)).map(z => z.row)) + (step === 4 ? 1 : 0)) - (WIDE >> 1);
const SOUTH = 27, ISLAND = { at: [-18, SOUTH + 1], w: 36, d: 40 };
// Ce que chaque quartier fait passer dans ses câbles, et ce qui reste à essayer en jeu
const WIRES = {
  arrivee: [['Les panneaux arrivent par Flux Networks, comme aujourd’hui.', 'Les batteries versent dans le réseau AE2, qui distribue l’énergie partout.', 'Le coffre des Void Miners est vidé par un bus d’import.'], ['Un Flux Accessor remplit bien les cellules FE du réseau (Applied Flux).']],
  ferme: [['Chaque pot garde son tiroir dessous, comme aujourd’hui.', 'Un bus de stockage par rangée : AE2 voit les récoltes sans les entasser.', 'Le tiroir plein limite la récolte : pas de débordement.'], ['Relier une rangée de tiroirs à un seul contrôleur Functional Storage.']],
  tamis: [['Pierre → crusher → matière → tamis → morceaux, le tout par le ME.', 'Un émetteur par machine coupe son bus quand le stock est atteint.', 'Le Water Condenser et le Fire Attuned donnent l’eau et la lave au réseau.', 'Au T4, bus étendus (ExtendedAE) et deux sorties par tamis.'], ['Un module complet au T4 consomme environ 3,8 M FE/t, contre 139 000 produits aujourd’hui.', 'La source de pierre d’un crusher T3 : 64 par tick, bien plus que le générateur actuel.', 'Le débit réel des bus étendus.']],
  ae2: [['Le contrôleur est sous l’avenue. Un câble dense part vers chaque quartier.', 'L’Assembler Matrix fait aussi le craft 2×2 des morceaux en minerais.', 'Les cellules FE du réseau servent de réserve d’énergie.'], ['Le serveur doit rester en canaux infinis : un champ a jusqu’à 140 appareils.']],
  fonte: [['Entre deux factories, un fournisseur donne les minerais à celles du dessus et du dessous.', 'Les factories éjectent les lingots dans ce même fournisseur.', 'Une Induction Card dans le fournisseur les alimente : aucun câble d’énergie.', 'Le ME Requester lance la fonte par lots de 64.'], ['Alimenter deux machines avec un seul fournisseur et sa carte.']],
  chimie: [['Même montage que la fonte pour toutes les machines d’un bloc.', 'Les gaz et l’infusion passent par le réseau (Applied Mekanistics).', 'Les Pressure Chambers ont en plus un tube d’air, à part.'], ['L’éjection automatique de chaque mod : Thermal, EnderIO, Foregoing.', 'Le tube d’air peut-il être remplacé par Applied Pneumatics ?']],
  mystical: [['Un fournisseur donne les graines, un bus envoie l’ether gas ou le souffle de dragon.', 'Les essences ressortent par un bus d’import.'], ['Au T4, une recette consomme 2,1 milliards de FE par seconde.']],
  mobs: [['Chambres HNN : même montage que la fonte.', 'Prédictions et butin restent dans le ME entre les deux multiblocs.'], ['La sortie des chambres HNN vers le fournisseur.']],
  magie: [['Botanical Machinery : même montage que la fonte, avec le mana du réseau (Applied Botanics).', 'L’autel reçoit le sang du Fire Attuned par un bus fluide.'], ['Envoyer le mana du réseau dans ces machines.', 'Remplir l’autel de sang par bus, et le palier vraiment nécessaire.']],
  eveil: [['Awakening Altar : un fournisseur, un bus de sortie, un Flux Accessor.', 'La fusion passe par PackagedDraconic : les patrons lancent la fusion tout seuls.', 'L’antimatière arrive au Crucible par le réseau de gaz.'], ['La taille et les branchements de la fusion.']],
  crafts: [['Les grandes tables passent par PackagedExCrafting, commandées depuis AE2.', 'Le Multi Compressor reçoit sa lave par le réseau.'], ['La taille et les ports de l’Entropy Cradle.', 'Quel mod PackagedAuto couvre la grille 13×13.']],
  infinity: [['Le patron contient le lingot et le fluide : le fournisseur envoie les deux ensemble.', 'Chaque palier repasse par le ME, donc les machines sont interchangeables.'], ['Un patron objet + fluide dans le Fluid Infuser.']],
  nucleaire: [['Eau et combustible par bus, vapeur et déchets repris par bus.', 'Son câble passe sous le pont : on peut couper le quartier d’un seul bloc.'], ['Un arrêt d’urgence par redstone sur chaque réacteur, à dessiner avec sa taille finale.', 'Les ports des deux types de réacteur.']],
};
