/** pi_ae_get against a fake AE2 network: orders only what is missing, waits, takes. */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { macros } from './macros.mjs';

const W = 'ae2:wireless_crafting_terminal';
function net(stock, { patterns = [], broken = [], late = false } = {}) {
  let menu = null; let text = ''; let hand = null; let target; let typed = ''; let seq = 0;
  const log = []; const orders = []; const bag = {};
  const cells = () => [...new Set([...Object.keys(stock).filter((i) => stock[i]), ...patterns])].filter((i) => i.includes(text.slice(1)));
  const field = { type: 'text_field', x: 195, y: 11, width: 79, height: 8 };
  const btn = (t, active = true) => ({ text: t, active, x: 300, y: 200, width: 20, height: 10 });
  const screen = () => {
    if (!menu) return { open: false };
    const s = { open: true, menu_type: menu, gui_left: 100, gui_top: 5, carried: hand || { id: 'minecraft:air' }, slots: [], widgets: [] };
    if (menu === 'ae2:craftamount') s.widgets = [{ ...field, value: typed }, btn('Next')];
    else if (menu === 'ae2:craftconfirm') s.widgets = [btn('Start', !broken.includes(target))];
    else {
      s.widgets = [field]; s.empty_inventory_slots = [20];
      s.slots = [{ slot: 7, in: 'inventory', item: { id: 'minecraft:bow', count: 1 } },
        ...Object.entries(bag).map(([id, count], i) => ({ slot: 21 + i, in: 'inventory', item: { id, count } })),
        ...cells().map((id, i) => ({ slot: 59 + i, in: 'container', item: { id, count: 1 }, stored: stock[id] || 0, craftable: patterns.includes(id) }))];
    }
    return s;
  };
  const does = (a) => {
    if (a.type === 'use') menu = W;
    if (a.type === 'close') menu = null;
    if (a.type === 'ui_type') { if (menu === W) text = a.text; else typed = a.text; }
    if (a.type === 'click_slot' && hand) { const n = a.mode === 'right' ? 1 : hand.count; bag[hand.id] = (bag[hand.id] || 0) + n; hand.count -= n; if (!hand.count) hand = null; }
    if (a.type !== 'ui_click') return;
    if (menu === 'ae2:craftamount') menu = 'ae2:craftconfirm';
    else if (menu === 'ae2:craftconfirm') { orders.push([target, Number(typed)]); if (!late) stock[target] = (stock[target] || 0) + Number(typed); menu = W; }
    else if (a.button === 1) text = '';
    else {
      const id = cells()[(a.x - 116) / 18];
      if (a.button === 2) { if (patterns.includes(id)) { target = id; menu = 'ae2:craftamount'; } } else if (hand) { stock[hand.id] += hand.count; hand = null; } else if (!stock[id]) { target = id; menu = 'ae2:craftamount'; } else { hand = { id, count: Math.min(64, stock[id]) }; stock[id] -= hand.count; }
    }
  };
  const run = macros({
    act: async () => 'shot',
    actMany: async (list) => ({ ok: true, submitted: list.map((a) => { does(a); log.push({ seq: ++seq, id: seq, status: 'done', type: a.type }); return { task: seq, type: a.type }; }) }),
    read: async (what, q) => (what === 'screen' ? screen() : what === 'events' ? { last: seq, events: log.filter((e) => e.seq > q.since) } : { hotbar: [{ slot: 8, item: { id: W, count: 1 } }], main: [] }),
  });
  return { run, stock, orders, bag };
}
const D = 'ae2:drive'; const S = 'minecraft:stone'; const H = 'minecraft:hopper';

test('get: enough in stock, nothing ordered', async () => {
  const g = net({ [S]: 100 }, { patterns: [S] });
  assert.equal((await g.run('pi_ae_get', { items: [{ id: 'stone', count: 70 }] })).macro, 'got stone: 70/70');
  assert.deepEqual(g.orders, []);
  assert.equal(g.stock[S], 30);
});
test('get: orders only the missing part, same id counted once', async () => {
  const g = net({ [D]: 2 }, { patterns: [D] });
  const r = await g.run('pi_ae_get', { items: [{ id: D, count: 3 }, { id: D, count: 2 }] });
  assert.equal(r.macro, 'got ae2:drive: 5/5');
  assert.deepEqual(g.orders, [[D, 3]]);
});
test('get: one impossible item does not block the others, partial stock is taken', async () => {
  const g = net({ [S]: 5, [H]: 1 }, { patterns: [D, H], broken: [D] });
  const r = await g.run('pi_ae_get', { items: [{ id: D }, { id: 'stone', count: 9 }, { id: H, count: 2 }] });
  assert.equal(r.ok, false);
  assert.match(r.macro, /ae2:drive: 0\/1 \(NOT started.*stone: 5\/9 \(stone: no pattern for it\), hopper: 2\/2$/);
  assert.deepEqual(g.orders, [[H, 1]]);
});
test('get: late craft is reported, not ordered twice', async () => {
  const g = net({}, { patterns: [D], late: true });
  const r = await g.run('pi_ae_get', { items: [{ id: D }], wait_s: 0 });
  assert.match(r.macro, /ae2:drive: 0\/1 \(1 ordered, NOT all arrived/);
  assert.equal(r.ok, false);
  assert.equal(g.orders.length, 1);
});
test('take: a craftable item at 0 no longer stops the list', async () => {
  const g = net({ [S]: 64 }, { patterns: [D] });
  const r = await g.run('pi_ae_take', { items: [{ id: D, count: 1 }, { id: 'stone', count: 64 }] });
  assert.match(r.macro, /ae2:drive: 0\/1 NOT ENOUGH.*stone: 64\/64/);
  assert.deepEqual(g.orders, []);
});
