import assert from 'node:assert/strict';
import { test } from 'node:test';
import { macros } from './macros.mjs';

test('pi_ae_stock reads the stored amounts without clicking an item', async () => {
  const slot = (n, id, stored, craftable = false) => ({ slot: 51 + n, in: 'container', item: { id, count: 1 }, stored, craftable });
  const screen = { open: true, menu_type: 'ae2:craftingterm', gui_left: 0, gui_top: 0, widgets: [{ type: 'text_field', x: 0, y: 0, width: 10, height: 10 }], slots: [slot(0, 'minecraft:stone', 12345), slot(1, 'minecraft:stick', 0, true)], empty_container_slots: [53] };
  const sent = [];
  const run = macros({
    read: async (what) => (what === 'screen' ? screen : { last: 0, events: [] }),
    actMany: async (actions) => { sent.push(...actions); return { ok: true, submitted: [] }; },
    act: async () => assert.fail('no picture expected'),
  });
  const r = await run('pi_ae_stock', { ids: ['stone', 'stick', 'dirt'] });
  assert.equal(r.macro, 'stone: 12345, stick: 0 (craftable), dirt: 0');
  assert.equal(sent.filter((a) => a.type === 'ui_click' && !a.button && a.y > 10).length, 0);
});
