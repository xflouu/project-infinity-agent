/**
 * Shortcuts for sequences the agent repeats: AE2 terminal, AE2 bus filters, flux points.
 * Only the normal clicks of the mod, but each step is read back before the next one.
 * Positions come from the window (gui_left/gui_top), so any window size works.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const FILE = fileURLToPath(new URL('./macros.json', import.meta.url));
const load = () => { try { return JSON.parse(readFileSync(FILE, 'utf8')); } catch { return {}; } };
class Stop extends Error {}
const full = (i) => (i.includes(':') ? i : `minecraft:${i}`);
const short = (i) => i.replace(/^minecraft:/, '');
const has = (s) => s?.item?.id && s.item.id !== 'minecraft:air';

export const MACROS = [
  {
    name: 'pi_ae_take',
    description: 'AE2: take items from the network into the inventory, checked. items = [{id, count}] (count omitted = one stack). Opens the terminal by itself (the wireless one if carried and in range, else walks to the fixed one) and closes it at the end.',
    inputSchema: { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object' } }, terminal: { type: 'object', description: 'fixed terminal, used only when the wireless one does not open: {x,y,z,face,stand:{x,y,z}} once: it is remembered' } } },
  },
  {
    name: 'pi_ae_get',
    description: 'AE2: get items into the inventory; what the network lacks is autocrafted first, in one call. items = [{id, count}] (count omitted = 1). Orders only the missing part, waits up to wait_s seconds (default 60, max 240), then takes what is there. Uses up ingredients: for rare ones, look first with pi_ae_craft dry.',
    inputSchema: { type: 'object', required: ['items'], properties: { items: { type: 'array', items: { type: 'object' } }, wait_s: { type: 'integer', default: 60 }, terminal: { type: 'object' } } },
  },
  {
    name: 'pi_ae_store',
    description: 'AE2: put every stack of these ids from the inventory into the network, checked.',
    inputSchema: { type: 'object', required: ['ids'], properties: { ids: { type: 'array', items: { type: 'string' } }, terminal: { type: 'object' } } },
  },
  {
    name: 'pi_ae_craft',
    description: 'AE2: order an autocraft (needs a pattern). Starts only if nothing is missing; otherwise returns a picture of the plan. dry = plan only.',
    inputSchema: { type: 'object', required: ['id'], properties: { id: { type: 'string' }, count: { type: 'integer', default: 1 }, dry: { type: 'boolean', default: false }, terminal: { type: 'object' } } },
  },
  {
    name: 'pi_ae_stock',
    description: 'AE2: how much of each id the network holds, several ids in one opening. Exact amounts, read without touching anything (with a mod older than 1.5.1: picks each stack up and puts it back, "64+" above one stack, plus a picture when the ids fit in one search). Changes nothing.',
    inputSchema: { type: 'object', required: ['ids'], properties: { ids: { type: 'array', items: { type: 'string' } }, terminal: { type: 'object' } } },
  },
  {
    name: 'pi_ae_bus',
    description: 'AE2: set filters and insert upgrade cards in a bus, plane or level emitter: x,y,z of the cable + face of the part. The items must be in the inventory (one of each, given back). Replaces the filters unless filters is omitted. amount = threshold of a level emitter. Returns the filters read back + a picture (modes are buttons to check there); the screen stays open.',
    inputSchema: { type: 'object', required: ['x', 'y', 'z', 'face'], properties: { x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' }, face: { type: 'string' }, filters: { type: 'array', items: { type: 'string' } }, upgrades: { type: 'array', items: { type: 'string' } }, amount: { type: 'integer' } } },
  },
  {
    name: 'pi_flux',
    description: 'Flux Networks: connect placed flux points/plugs to the network of the player. blocks = [{x,y,z}]. line = line of the network in the list (default 4, remembered). Returns a picture of the last one.',
    inputSchema: { type: 'object', required: ['blocks'], properties: { blocks: { type: 'array', items: { type: 'object' } }, line: { type: 'integer' } } },
  },
];

export function macros({ actMany, act, read }) {
  /** Runs steps; the first failure stops the macro. */
  async function go(...actions) {
    const mark = await read('events', { since: 999999999, limit: 1 });
    const r = await actMany(actions, 45000);
    if (r.ok === false) throw new Stop(r.error || 'refused');
    const ids = new Map((r.submitted || []).map((t) => [t.task, t.type]));
    const log = await read('events', { since: mark.last || 0, limit: 3000 });
    const ends = (log.events || []).filter((e) => ids.has(e.id) && e.status);
    const bad = ends.find((e) => e.status !== 'done');
    if (bad) throw new Stop(`${bad.type}: ${bad.reason || bad.status}`);
    if (ends.length < ids.size) throw new Stop('still running after 45 s: follow with pi_task');
  }
  const scr = () => read('screen');
  /** Reads the screen until test is true. */
  async function until(test, what, tries = 20) {
    let s;
    for (let i = 0; i < tries; i++) {
      s = await scr();
      if (test(s)) return s;
      await go({ type: 'wait', ticks: 4 });
    }
    throw new Stop(`${what} (screen: ${s?.open ? s.menu_type || s.class : 'none'})`);
  }
  const inv = (s) => (s.slots || []).filter((x) => x.in === 'inventory' && has(x));
  const total = (s, id) => inv(s).filter((x) => x.item.id === id).reduce((n, x) => n + x.item.count, 0);
  const button = (s, text) => (s.widgets || []).find((w) => (w.text || '').trim() === text);
  const mid = (w, b) => ({ type: 'ui_click', x: Math.round(w.x + w.width / 2), y: Math.round(w.y + w.height / 2), ...(b ? { button: b } : {}) });
  const shot = () => act({ type: 'screenshot' });
  const hand = async () => {
    const i = await read('inventory');
    return [...(i.hotbar || []), ...(i.main || [])].some((x) => x.item?.id === 'minecraft:diamond') ? { item: 'minecraft:diamond' } : {};
  };

  const WIRELESS = 'ae2:wireless_crafting_terminal';
  /** Menu type -> first network slot (the slots before it are the inventory, the grid, the armor). */
  const TERMS = { 'ae2:craftingterm': 51, [WIRELESS]: 59 };
  const isTerm = (s) => Boolean(s.open && TERMS[s.menu_type]);

  /** The wireless terminal if it is carried and answers, else null (out of range, empty, not linked). */
  async function wireless() {
    const i = await read('inventory');
    if (![...(i.hotbar || []), ...(i.main || [])].some((x) => x.item?.id === WIRELESS)) return null;
    try {
      await go({ type: 'use', item: WIRELESS }, { type: 'wait', ticks: 10 });
      return await until((s) => s.open && s.menu_type === WIRELESS && inv(s).length, 'the wireless terminal did not open', 5);
    } catch (e) {
      if (!(e instanceof Stop)) throw e;
      const s = await scr();
      if (s.open) await go({ type: 'close' }, { type: 'wait', ticks: 3 });
      return null;
    }
  }

  async function terminal(args) {
    const mem = load();
    if (args.terminal) { mem.terminal = args.terminal; writeFileSync(FILE, JSON.stringify(mem, null, 2)); }
    const now = await scr();
    if (isTerm(now)) return now;
    if (now.open) await go({ type: 'close' }, { type: 'wait', ticks: 3 });
    const w = await wireless();
    if (w) return w;
    const t = mem.terminal;
    if (!t) throw new Stop('no working wireless terminal and terminal position unknown: pass terminal {x,y,z,face,stand:{x,y,z}} once');
    await go({ type: 'move_to', ...t.stand, range: 0.8 }, { type: 'use_on', x: t.x, y: t.y, z: t.z, face: t.face, ...(await hand()) });
    return until((s) => s.open && s.menu_type === 'ae2:craftingterm' && inv(s).length, 'the terminal did not open');
  }
  /** Network slots follow the crafting grid; the first one sits at gui_left+8, gui_top+18 and rows have 9 slots. */
  const cell = (s, slot) => {
    const n = slot - TERMS[s.menu_type];
    return { type: 'ui_click', x: s.gui_left + 16 + 18 * (n % 9), y: s.gui_top + 26 + 18 * Math.floor(n / 9) };
  };
  const FIELD = 25; // the search field keeps no more characters
  /** Searches the network: * = part of the id, | = or. */
  async function search(text) {
    const s0 = await scr();
    const field = (s0.widgets || []).find((w) => w.type === 'text_field');
    if (!field) throw new Stop('no search field in the terminal');
    await go(mid(field, 1), { type: 'ui_type', text }, { type: 'wait', ticks: 6 });
    let prev = '';
    for (let i = 0; i < 6; i++) {
      const s = await scr();
      const net = (s.slots || []).filter((x) => x.slot >= TERMS[s.menu_type] && x.in !== 'inventory' && has(x));
      const key = JSON.stringify(net.map((x) => [x.slot, x.item.id]));
      if (key === prev) return { s, net };
      prev = key;
      await go({ type: 'wait', ticks: 3 });
    }
    throw new Stop('the terminal list keeps changing');
  }
  const path = (id) => `*${id.split(':')[1]}`.slice(0, FIELD);
  async function find(id) {
    const { s, net } = await search(id.length < FIELD ? `*${id}` : path(id));
    return { s, hit: net.find((x) => x.item.id === id) };
  }
  async function finish() {
    const s = await scr();
    if (!s.open) return;
    const field = isTerm(s) && (s.widgets || []).find((w) => w.type === 'text_field');
    await go(...(field ? [mid(field, 1), { type: 'wait', ticks: 2 }] : []), { type: 'close' }, { type: 'wait', ticks: 2 });
  }
  const carried = (s) => (s.carried?.id && s.carried.id !== 'minecraft:air' ? s.carried : null);

  async function takeOne(id, want) {
    let got = 0;
    for (let round = 0; round < 36 && got < want; round++) {
      const { s, hit } = await find(id);
      if (!hit || hit.stored === 0) return got; // 0 = only craftable: a click would open the craft screen
      const free = s.empty_inventory_slots?.[0];
      if (free === undefined) throw new Stop(`inventory full, took ${got} ${short(id)}`);
      const before = total(s, id);
      await go(cell(s, hit.slot), { type: 'wait', ticks: 4 });
      let c = await scr();
      if (c.menu_type === 'ae2:craftamount') { await go({ type: 'close' }, { type: 'wait', ticks: 3 }); throw new Stop(`${short(id)}: none in stock, craftable with pi_ae_craft`); }
      if (carried(c)?.id !== id) throw new Stop(`${short(id)}: the click took nothing`);
      const left = want - got;
      if (left >= c.carried.count) await go({ type: 'click_slot', slot: free, mode: 'left' }, { type: 'wait', ticks: 3 });
      else {
        await go(...Array.from({ length: left }, () => ({ type: 'click_slot', slot: free, mode: 'right' })), { type: 'wait', ticks: 3 });
        await go(cell(s, hit.slot), { type: 'wait', ticks: 4 }); // the rest goes back to the network
      }
      c = await until((x) => !carried(x), 'an item stayed on the cursor', 5);
      const add = total(c, id) - before;
      if (add <= 0) throw new Stop(`${short(id)}: nothing arrived in the inventory`);
      got += add;
      if (want === 1e9) return got; // no count asked: one stack
    }
    return got;
  }

  /** Orders an autocraft of the item found by find(); leaves the screen as it is. */
  async function order(id, count, s, hit, dry) {
    if (!hit) return { text: `${short(id)}: not in the network and no pattern`, bad: true };
    await go({ ...cell(s, hit.slot), button: 2 }, { type: 'wait', ticks: 6 });
    const a = await scr();
    if (a.menu_type !== 'ae2:craftamount') return { text: `${short(id)}: no pattern for it`, bad: true };
    await go({ type: 'ui_type', text: String(count) }, { type: 'wait', ticks: 4 }); // the old number is selected: it gets replaced
    const typed = (await scr()).widgets.find((w) => w.type === 'text_field')?.value;
    if (typed !== String(count)) { await finish(); throw new Stop(`amount field shows ${typed}, wanted ${count}: nothing ordered`); }
    await go(mid(button(a, 'Next')), { type: 'wait', ticks: 8 });
    await until((x) => x.menu_type === 'ae2:craftconfirm', 'the crafting plan did not open');
    let plan;
    for (let i = 0; i < 25; i++) { plan = await scr(); if (button(plan, 'Start')?.active) break; await go({ type: 'wait', ticks: 5 }); }
    const ready = button(plan, 'Start')?.active;
    if (!ready || dry) {
      const img = await shot();
      return { text: ready ? `plan ok for ${count} ${short(id)}, not started (dry)` : `NOT started: ${count} ${short(id)} has missing ingredients or no free CPU (see picture)`, bad: !ready, img };
    }
    await go(mid(button(plan, 'Start')), { type: 'wait', ticks: 8 });
    if ((await scr()).menu_type === 'ae2:craftconfirm') return { text: 'Start had no effect', bad: true, img: await shot() };
    return { text: `ordered ${count} ${short(id)}: it will arrive in the network` };
  }

  const run = {
    async pi_ae_take(args) {
      await terminal(args);
      const out = [];
      let bad = false;
      for (const it of args.items) {
        const id = full(typeof it === 'string' ? it : it.id);
        const want = it.count || 1e9;
        const got = await takeOne(id, want);
        const ok = got > 0 && (want === 1e9 || got >= want);
        bad ||= !ok;
        out.push(`${short(id)}: ${got}${want === 1e9 ? '' : `/${want}`}${ok ? '' : ' NOT ENOUGH in the network (pi_ae_get also crafts)'}`);
      }
      await finish();
      return { text: `took ${out.join(', ')}`, bad };
    },

    async pi_ae_store(args) {
      await terminal(args);
      const out = [];
      let bad = false;
      for (const raw of args.ids) {
        const id = full(raw);
        const s = await scr();
        const st = inv(s).filter((x) => x.item.id === id);
        const n = total(s, id);
        if (st.length) await go(...st.map((x) => ({ type: 'click_slot', slot: x.slot, mode: 'shift' })), { type: 'wait', ticks: 5 });
        const left = total(await scr(), id);
        bad ||= left > 0;
        out.push(`${short(id)}: ${n - left}${left ? ` (${left} REFUSED: network full?)` : ''}`);
      }
      await finish();
      return { text: `stored ${out.join(', ')}`, bad };
    },

    async pi_ae_stock(args) {
      const groups = [];
      for (const id of new Set(args.ids.map(full))) {
        const g = groups.at(-1);
        const text = g && `${g.text}|${path(id)}`;
        if (text && text.length <= FIELD) { g.text = text; g.ids.push(id); } else groups.push({ text: path(id), ids: [id] });
      }
      await terminal(args);
      const out = [];
      let img;
      for (const g of groups) {
        let { s } = await search(g.text);
        // mod 1.5.1 gives the amount of each network slot: no click, no picture
        if (groups.length === 1 && !(s.slots || []).some((q) => q.stored !== undefined)) img = await shot();
        const all = (s.empty_container_slots || []).some((n) => n >= TERMS[s.menu_type]); // an empty cell: nothing is hidden below
        for (const id of g.ids) {
          const at = (x) => (x.slots || []).find((q) => q.slot >= TERMS[x.menu_type] && q.in !== 'inventory' && q.item?.id === id);
          s = await scr();
          let hit = at(s);
          if (!hit && !all) {
            ({ s, hit } = await find(id));
            if (!hit) { out.push(`${short(id)}: not seen`); await search(g.text); continue; }
          }
          if (!hit) { out.push(`${short(id)}: 0`); continue; }
          if (hit.stored !== undefined) {
            out.push(`${short(id)}: ${hit.stored}${!hit.stored && hit.craftable ? ' (craftable)' : ''}`);
            if (!all) await search(g.text); // find() replaced the group search
            continue;
          }
          await go(cell(s, hit.slot), { type: 'wait', ticks: 4 });
          const c = await scr();
          if (c.menu_type === 'ae2:craftamount') {
            out.push(`${short(id)}: 0 (craftable)`);
            await go({ type: 'close' }, { type: 'wait', ticks: 3 });
            await terminal(args);
            await search(g.text);
            continue;
          }
          const n = carried(c);
          if (n?.id !== id) throw new Stop(`${short(id)}: the click took nothing`);
          out.push(`${short(id)}: ${n.count}${[1, 16, 64].includes(n.count) ? '+' : ''}`);
          await go(cell(s, hit.slot), { type: 'wait', ticks: 4 }); // back to the network
          await until((x) => !carried(x), 'an item stayed on the cursor', 5);
          if (!all) await search(g.text);
        }
      }
      await finish();
      return { text: out.join(', '), img };
    },

    async pi_ae_craft(args) {
      const id = full(args.id);
      await terminal(args);
      const { s, hit } = await find(id);
      const r = await order(id, args.count || 1, s, hit, args.dry);
      await finish();
      return r;
    },

    async pi_ae_get(args) {
      const need = new Map(); // same id twice = one bigger request
      for (const it of args.items) need.set(full(it.id), (need.get(full(it.id)) || 0) + (it.count || 1));
      await terminal(args);
      const notes = new Map();
      const waiting = new Set();
      let img;
      for (const [id, want] of need) {
        const { s, hit } = await find(id);
        if (hit && hit.stored === undefined) throw new Stop('pi_ae_get needs the mod 1.5.1 (exact amounts)');
        const miss = want - (hit?.stored || 0);
        if (miss <= 0) continue;
        const r = await order(id, miss, s, hit);
        img ||= r.img;
        if (r.bad) notes.set(id, r.text); else { waiting.add(id); notes.set(id, `${miss} ordered`); }
        await terminal(args);
      }
      const end = Date.now() + 1000 * Math.min(args.wait_s ?? 60, 240);
      const ready = async () => { for (const id of waiting) if (((await find(id)).hit?.stored || 0) >= need.get(id)) waiting.delete(id); return !waiting.size; };
      while (!(await ready()) && Date.now() < end) await go({ type: 'wait', ticks: 20 });
      const out = [];
      let bad = false;
      for (const [id, want] of need) {
        const got = await takeOne(id, want);
        const ok = got >= want;
        bad ||= !ok;
        const why = waiting.has(id) ? `${notes.get(id)}, NOT all arrived: do not order again, take it later` : notes.get(id) || 'the stock went down meanwhile';
        out.push(`${short(id)}: ${got}/${want}${ok ? '' : ` (${why})`}`);
      }
      await finish();
      return { text: `got ${out.join(', ')}`, bad, img };
    },

    async pi_ae_bus(args) {
      const now = await scr();
      if (now.open) await go({ type: 'close' }, { type: 'wait', ticks: 3 });
      await go({ type: 'use_on', x: args.x, y: args.y, z: args.z, face: args.face, ...(await hand()) });
      let s = await until((x) => x.open && /^ae2:/.test(x.menu_type || '') && inv(x).length, 'the part did not open');
      const emitter = /level_emitter/.test(s.menu_type);
      const nUp = emitter ? 1 : 5;
      const inside = (x) => (x.slots || []).filter((q) => q.in !== 'inventory' && has(q));
      for (const raw of args.upgrades || []) {
        const from = inv(s).find((x) => x.item.id === full(raw));
        if (!from) throw new Stop(`upgrade ${raw} is not in the inventory`);
        const slot = (s.empty_container_slots || []).find((n) => n < nUp);
        if (slot === undefined) throw new Stop('no free upgrade slot');
        await go({ type: 'click_slot', slot: from.slot, mode: 'left' }, { type: 'click_slot', slot, mode: 'right' }, { type: 'click_slot', slot: from.slot, mode: 'left' }, { type: 'wait', ticks: 4 });
        s = await until((x) => !carried(x), 'a card stayed on the cursor', 5);
      }
      if (args.filters) {
        // first filter: gui_left+16, gui_top+36 (emitter: right of the amount field)
        const at = (i) => {
          if (emitter) { const f = s.widgets.find((w) => w.type === 'text_field'); return { type: 'ui_click', x: s.gui_left + 147, y: f.y + 4 }; }
          return { type: 'ui_click', x: s.gui_left + 16 + 18 * (i % 9), y: s.gui_top + 36 + 18 * Math.floor(i / 9) };
        };
        const missing = args.filters.map(full).filter((i) => !inv(s).some((x) => x.item.id === i));
        if (missing.length) throw new Stop(`not in the inventory: ${missing.map(short).join(', ')} (take one of each first)`);
        const old = inside(s).filter((x) => x.slot >= nUp);
        if (old.length) await go(...old.map((x) => at(x.slot - nUp)), { type: 'wait', ticks: 4 }); // empty hand = clears
        for (const [i, raw] of args.filters.entries()) {
          const from = inv(s).find((x) => x.item.id === full(raw));
          await go({ type: 'click_slot', slot: from.slot, mode: 'left' }, { type: 'wait', ticks: 1 }, at(i), { type: 'wait', ticks: 1 }, { type: 'click_slot', slot: from.slot, mode: 'left' }, { type: 'wait', ticks: 2 });
        }
        s = await until((x) => !carried(x), 'an item stayed on the cursor', 5);
      }
      if (args.amount !== undefined) {
        const f = s.widgets.find((w) => w.type === 'text_field');
        if (!f) throw new Stop('no amount field here');
        await go(mid(f, 1), { type: 'ui_type', text: String(args.amount) }, { type: 'wait', ticks: 4 });
      }
      s = await scr();
      const f = inside(s).filter((x) => x.slot >= nUp).map((x) => short(x.item.id));
      const u = inside(s).filter((x) => x.slot < nUp).map((x) => `${short(x.item.id)}*${x.item.count}`);
      const v = s.widgets.find((w) => w.type === 'text_field')?.value;
      const bad = (args.filters && args.filters.map((x) => short(full(x))).sort().join() !== [...f].sort().join())
        || (args.amount !== undefined && String(v).replace(/\D/g, '') !== String(args.amount));
      return { text: `${bad ? 'MISMATCH ' : ''}${s.menu_type} filters: ${f.join(', ') || 'none'}; upgrades: ${u.join(', ') || 'none'}${v !== undefined ? `; amount ${v}` : ''}`, bad, img: await shot() };
    },

    async pi_flux(args) {
      const mem = load();
      if (args.line) { mem.flux_line = args.line; writeFileSync(FILE, JSON.stringify(mem, null, 2)); }
      const line = args.line || mem.flux_line || 4;
      let img;
      for (const [i, b] of args.blocks.entries()) {
        const now = await scr();
        if (now.open) await go({ type: 'close' }, { type: 'wait', ticks: 3 });
        await go({ type: 'open', x: b.x, y: b.y, z: b.z });
        const s = await until((x) => x.open && x.menu_type === 'fluxnetworks:flux_menu', 'the flux screen did not open');
        const l = s.gui_left; const t = s.gui_top;
        await go({ type: 'wait', ticks: 6 }, { type: 'ui_click', x: l + 38, y: t - 8 }, { type: 'wait', ticks: 12 }, { type: 'ui_click', x: l + 55, y: t + 42 + 13 * (line - 1) }, { type: 'wait', ticks: 10 });
        if (i === args.blocks.length - 1) img = await shot();
        await go({ type: 'close' }, { type: 'wait', ticks: 2 });
      }
      return { text: `${args.blocks.length} flux block(s) set to line ${line}: check the name in the frame of the picture`, img };
    },
  };

  return async (name, args) => {
    if (!run[name]) return null;
    try {
      const r = await run[name](args);
      return { macro: r.text, ok: !r.bad, img: r.img };
    } catch (e) {
      if (!(e instanceof Stop)) throw e;
      return { macro: `STOPPED: ${e.message}`, ok: false, img: await shot().catch(() => undefined) };
    }
  };
}
