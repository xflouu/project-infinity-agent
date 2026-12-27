/**
 * Stands in for the piagent mod (HttpBridge/Tasks/EventLog of 1.5.0): same routes and shapes,
 * one action at a time. Test triggers: x=666 fails, x=777 lasts 1.5 s, x=888 gives no item.
 * POST /test/esc = the player opens the Esc menu.
 */
import http from 'node:http';
import { writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const PNG = join(tmpdir(), 'fake-shot.png');
writeFileSync(PNG, Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'));

const FILLER = ['stone', 'dirt', 'oak_planks', 'iron_ingot', 'redstone', 'torch', 'bread', 'glass', 'sand', 'gravel'];

export async function fakeMod() {
  let queue = [], active = null, nextId = 1, seq = 0, timer = null, items, log, finished;
  const submittedLog = [];
  const knobs = { screenDelay: 0, atCancel: null };
  const reset = () => {
    queue = []; active = null; clearTimeout(timer); log = []; finished = new Map(); submittedLog.length = 0; knobs.screenDelay = 0; knobs.atCancel = null;
    items = { 'minecraft:cobblestone': 0 };
  };
  reset();

  const brief = (t) => ({ id: t.id, type: t.a.type, age: 0 });
  const report = (t, status, reason, result) => {
    const data = { ...brief(t), status, ...(reason ? { reason } : {}), ...(result ? { result } : {}) };
    finished.set(t.id, data);
    log.push({ seq: ++seq, type: 'task_finished', ...data });
    t.resolve(data);
  };
  const next = () => {
    if (active || !queue.length) return;
    active = queue.shift();
    const a = active.a;
    timer = setTimeout(() => {
      const t = active;
      active = null;
      if (a.x === 666) report(t, 'failed', 'cannot reach the block');
      else {
        if (a.type === 'mine' && a.x !== 888) items['minecraft:cobblestone']++;
        if (a.type === 'craft') items[a.recipe] = (items[a.recipe] || 0) + (a.times || 1);
        report(t, 'done', null, a.type === 'screenshot' ? { ok: true, file: PNG }
          : a.type === 'craft' ? { ok: true, crafted: a.times || 1, output: a.recipe, now_have: items[a.recipe] } : { ok: true });
      }
      next();
    }, a.x === 777 ? 1500 : 2);
  };
  const submit = (a) => {
    let resolve;
    const ended = new Promise((r) => { resolve = r; });
    const t = { id: nextId++, a, ended, resolve };
    queue.push(t);
    submittedLog.push(a);
    next();
    return t;
  };
  const clear = (why) => {
    clearTimeout(timer);
    const all = [...(active ? [active] : []), ...queue];
    active = null; queue = [];
    for (const t of all) report(t, 'cancelled', why);
  };
  const status = (id) => {
    if (active?.id === id) return { ...brief(active), status: 'running' };
    const q = queue.find((t) => t.id === id);
    if (q) return { ...brief(q), status: 'queued' };
    return finished.get(id) || { ok: false, error: `task ${id} not found` };
  };
  const within = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(() => r(null), ms))]);
  const slot = (n, id, count, where) => ({ slot: n, ...(where ? { in: where } : {}), item: { id, count } });
  const inventory = () => ({
    selected: 0,
    hotbar: [slot(0, 'minecraft:cobblestone', items['minecraft:cobblestone']), ...Array.from({ length: 8 }, (_, i) => slot(i + 1, `minecraft:${FILLER[i]}`, 32))],
    main: Array.from({ length: 27 }, (_, i) => slot(i + 9, Object.keys(items)[i + 1] || `minecraft:${FILLER[i % 10]}`, items[Object.keys(items)[i + 1]] || 1 + i)),
  });
  const chest = () => ({
    open: true, menu_type: 'minecraft:generic_9x6', title: 'Chest', gui_left: 100, gui_top: 40,
    slots: [...Array.from({ length: 54 }, (_, i) => slot(i, `minecraft:${FILLER[i % 10]}`, 1 + i, 'container')), ...[...inventory().hotbar, ...inventory().main].map((s, i) => ({ ...s, slot: 54 + i, in: 'inventory' }))],
    widgets: [],
  });

  const server = http.createServer(async (req, res) => {
    const url = new URL(req.url, 'http://x');
    let raw = '';
    for await (const c of req) raw += c;
    const body = raw ? JSON.parse(raw) : {};
    const q = url.searchParams;
    const wait = Number(q.get('wait_ms') || 15000);
    const send = (o, code = 200) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
    switch (url.pathname) {
      case '/v1/action': {
        const t = submit(body);
        const end = await within(t.ended, wait);
        const s = end || status(t.id);
        return send({ task: t.id, type: body.type, ok: !['failed', 'cancelled'].includes(s.status), status: s.status, ...(s.result ? { result: s.result } : {}), ...(s.reason ? { reason: s.reason } : {}) });
      }
      case '/v1/actions': {
        const list = body.actions.map(submit);
        const last = list.at(-1);
        const end = await within(last.ended, wait);
        return send({ ok: true, submitted: list.map((t) => ({ task: t.id, type: t.a.type })), last_status: end || { ...status(last.id), timed_out: true } });
      }
      case '/v1/events': {
        const events = log.filter((e) => e.seq > Number(q.get('since') || 0)).slice(0, Number(q.get('limit') || 100));
        return send({ events, last: seq });
      }
      case '/v1/task': return send(status(Number(q.get('id'))));
      case '/v1/task/cancel': knobs.atCancel = submittedLog.length; clear('cancelled by agent'); return send({ ok: true });
      case '/v1/inventory': return send(inventory());
      case '/v1/screen': await new Promise((r) => setTimeout(r, knobs.screenDelay)); return send(chest());
      case '/test/esc': clear('stopped by the player (Esc menu)'); return send({ ok: true });
      default: return send({ ok: false, error: 'unknown endpoint' }, 404);
    }
  });
  await new Promise((r) => server.listen(0, '127.0.0.1', r));
  return {
    url: `http://127.0.0.1:${server.address().port}`,
    submitted: submittedLog,
    knobs,
    reset,
    close: () => { server.closeAllConnections(); server.close(); },
  };
}
