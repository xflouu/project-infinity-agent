/** The AE2 shortcuts against a small fake terminal: which one opens, and which cell gets clicked. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { macros } from './macros.mjs';

const W = 'ae2:wireless_crafting_terminal';
const FIRST = { 'ae2:craftingterm': 51, [W]: 59 };

function game({ carried = true, works = true } = {}) {
  let menu = null; let hand = null; let got = 0; let seq = 0; const log = []; const sent = [];
  const screen = () => (menu ? {
    open: true, menu_type: menu, gui_left: 100, gui_top: 5, carried: hand || { id: 'minecraft:air' }, empty_inventory_slots: [20],
    widgets: [{ type: 'text_field', x: 195, y: 11, width: 79, height: 8 }],
    slots: [
      { slot: 7, in: 'inventory', item: { id: 'minecraft:bow', count: 1 } },
      ...(got ? [{ slot: 20, in: 'inventory', item: { id: 'minecraft:stone', count: got } }] : []),
      { slot: 53, item: { id: 'cyclic:emerald_helmet', count: 1 } }, // armor of the wireless screen
      { slot: FIRST[menu] + 10, item: { id: 'minecraft:stone', count: 999 } }, // second row, second cell
    ].filter((x) => menu === W || x.slot !== 53),
  } : { open: false });
  const does = (a) => {
    sent.push(a);
    if (a.type === 'use' && works) menu = W;
    if (a.type === 'use_on') menu = 'ae2:craftingterm';
    if (a.type === 'close') menu = null;
    if (a.type === 'ui_click' && a.x === 134 && a.y === 49) hand = { id: 'minecraft:stone', count: 64 };
    if (a.type === 'click_slot' && hand) { got += hand.count; hand = null; }
  };
  const run = macros({
    act: async () => 'shot',
    actMany: async (list) => ({ ok: true, submitted: list.map((a) => { does(a); log.push({ seq: ++seq, id: seq, status: 'done', type: a.type }); return { task: seq, type: a.type }; }) }),
    read: async (what, q) => {
      if (what === 'screen') return screen();
      if (what === 'events') return { last: seq, events: log.filter((e) => e.seq > q.since) };
      return { hotbar: carried ? [{ slot: 8, item: { id: W, count: 1 } }] : [], main: [] };
    },
  });
  return { run, count: (t) => sent.filter((a) => a.type === t).length };
}
const take = { items: [{ id: 'stone', count: 64 }] };

test('the wireless terminal is used without walking', async () => {
  const g = game();
  assert.deepEqual(await g.run('pi_ae_take', take), { macro: 'took stone: 64/64', ok: true, img: undefined });
  assert.equal(g.count('move_to'), 0);
});
for (const [name, o] of [['not carried', { carried: false }], ['out of range or empty', { works: false }]]) {
  test(`${name}: walks to the fixed terminal`, async () => {
    const g = game(o);
    assert.equal((await g.run('pi_ae_take', take)).macro, 'took stone: 64/64');
    assert.equal(g.count('move_to'), 1);
  });
}

/** A network with a real search: 18 visible cells, 25 characters, id fragments joined by |. */
function network(stock) {
  let open = false; let text = ''; let hand = null; let amount = false; let seq = 0; const log = []; const searches = []; let opened = 0;
  const cells = () => Object.keys(stock).filter((id) => (stock[id] || id === 'ae2:drive') && text.split('|').some((p) => id.includes(p.slice(1)))).slice(0, 18);
  const screen = () => {
    if (!open) return { open: false };
    if (amount) return { open: true, menu_type: 'ae2:craftamount', slots: [], widgets: [] };
    const net = cells();
    return {
      open: true, menu_type: W, gui_left: 100, gui_top: 5, carried: hand || { id: 'minecraft:air' }, widgets: [{ type: 'text_field', x: 195, y: 11, width: 79, height: 8 }],
      slots: [{ slot: 7, in: 'inventory', item: { id: 'minecraft:bow', count: 1 } }, ...net.map((id, i) => ({ slot: 59 + i, in: 'container', item: { id, count: 1 } }))],
      empty_container_slots: Array.from({ length: 18 - net.length }, (_, i) => 59 + net.length + i),
    };
  };
  const does = (a) => {
    if (a.type === 'use') { open = true; opened++; }
    if (a.type === 'close') { open = false; amount = false; }
    if (a.type === 'ui_type') { text = a.text.slice(0, 25); searches.push(a.text); }
    if (a.type === 'ui_click' && a.button) text = '';
    else if (a.type === 'ui_click') {
      const id = cells()[(a.x - 116) / 18 + 9 * ((a.y - 31) / 18)];
      if (hand) { stock[hand.id] += hand.count; hand = null; } else if (!stock[id]) amount = true;
      else { hand = { id, count: Math.min(64, stock[id]) }; stock[id] -= hand.count; }
    }
  };
  const run = macros({
    act: async () => 'shot',
    actMany: async (list) => ({ ok: true, submitted: list.map((a) => { does(a); log.push({ seq: ++seq, id: seq, status: 'done', type: a.type }); return { task: seq, type: a.type }; }) }),
    read: async (what, q) => (what === 'screen' ? screen() : what === 'events' ? { last: seq, events: log.filter((e) => e.seq > q.since) } : { hotbar: [{ slot: 8, item: { id: W, count: 1 } }], main: [] }),
  });
  return { run, stock, searches, opened: () => opened };
}

test('stock: several ids in one opening, nothing changed', async () => {
  const g = network({ 'minecraft:coal': 5000, 'thermal:cobalt': 12, 'ae2:fluix_crystal': 0, 'ae2:drive': 0 });
  const before = { ...g.stock };
  assert.equal((await g.run('pi_ae_stock', { ids: ['coal', 'thermal:cobalt', 'ae2:fluix_crystal'] })).macro, 'coal: 64+, thermal:cobalt: 12, ae2:fluix_crystal: 0');
  assert.equal(g.opened(), 1);
  assert.equal(g.searches[0], '*coal|*cobalt');
  assert.deepEqual(g.stock, before);
  assert.equal((await g.run('pi_ae_stock', { ids: ['ae2:drive', 'coal'] })).macro, 'ae2:drive: 0 (craftable), coal: 64+');
  assert.ok(g.searches.every((x) => x.length <= 25));
});
test('stock: an item hidden by a full screen is searched alone', async () => {
  const many = Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`mod:stone_${i}`, 5]));
  const g = network({ ...many, 'minecraft:stone': 40 });
  assert.equal((await g.run('pi_ae_stock', { ids: ['stone', 'iron_ore'] })).macro, 'stone: 40, iron_ore: not seen');
});
test('long ids are searched by the part after the namespace', async () => {
  const id = 'chisel_chipped_integration:factory_blue_framed_circuit';
  const g = network({ ...Object.fromEntries(Array.from({ length: 30 }, (_, i) => [`chisel_chipped_integration:x${i}`, 5])), [id]: 7 });
  assert.equal((await g.run('pi_ae_stock', { ids: [id] })).macro, `${id}: 7`);
  assert.equal((await g.run('pi_ae_take', { items: [{ id: 'mod:none' }] })).ok, false);
});
