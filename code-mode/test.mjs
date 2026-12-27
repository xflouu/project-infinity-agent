import { test, before, beforeEach, after } from 'node:test';
import assert from 'node:assert/strict';
import { fakeMod } from './fake-mod.mjs';
import { client } from './client.mjs';

let mod, mcp;
const run = (code, extra) => mcp.call('pi_run', { code, ...extra });
const sent = (type) => mod.submitted.filter((a) => a.type === type).length;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
before(async () => { mod = await fakeMod(); mcp = client(mod.url); });
beforeEach(() => mod.reset());
after(() => { mcp.close(); mod.close(); });

const COUNT = "const i = await pi('pi_inventory'); return i.hotbar[0].item.count;";
const MINE64 = `let have = 0, x = 0;
while (have < 64) {
  await pi('pi_mine', { x: ++x % 4 ? x : 888, y: 0, z: 0 });
  have = (await pi('pi_inventory')).hotbar[0].item.count;
}
return have;`;

test('mine until 64 stops at 64', async () => {
  const r = await run(MINE64);
  assert.match(r.text, /^done .*\nreturn 64$/);
  assert.equal(r.isError, false);
});

test('a refused action stops the script, nothing more is sent', async () => {
  const r = await run("for (const x of [1, 666, 3, 4]) await pi('pi_mine', {x, y:0, z:0});");
  assert.match(r.text, /STOPPED: pi_mine: mine: cannot reach the block/);
  assert.equal(sent('mine'), 2);
});

test('a failure can be caught', async () => {
  const r = await run("try { await pi('pi_mine', {x:666,y:0,z:0}) } catch (e) { log('caught') } await pi('pi_mine', {x:1,y:0,z:0});");
  assert.equal(r.isError, false);
  assert.match(r.text, /caught/);
  assert.equal(sent('mine'), 2);
});

test('a failed step of pi_do is seen even when the last step succeeds', async () => {
  const r = await run("await pi('pi_do', {actions:[{type:'mine',x:666},{type:'mine',x:1}]}); await pi('pi_mine', {x:2,y:0,z:0});");
  assert.match(r.text, /STOPPED: pi_do: mine: cannot reach/);
  assert.equal(sent('mine'), 2);
});

test('Esc menu stops at once, even inside try/catch', async () => {
  const p = run("for (;;) { try { await pi('pi_mine', {x:777,y:0,z:0}) } catch (e) {} }");
  await sleep(600);
  await fetch(`${mod.url}/test/esc`, { method: 'POST' });
  const r = await p;
  assert.match(r.text, /STOPPED: cancelled: stopped by the player/);
  const n = sent('mine');
  await sleep(500);
  assert.equal(sent('mine'), n);
  assert.equal(n, 1);
});

test('a long action is waited for, not sent twice', async () => {
  const r = await run("await pi('pi_mine', {x:777,y:0,z:0, wait_ms:100}); " + COUNT);
  assert.match(r.text, /return 1$/);
  assert.equal(sent('mine'), 1);
});

test('a long pi_do is waited for', async () => {
  const r = await run("await pi('pi_do', {wait_ms:100, actions:[{type:'mine',x:777},{type:'mine',x:777}]}); " + COUNT);
  assert.match(r.text, /return 2$/);
});

test('an endless loop without calls is killed and the server survives', async () => {
  const r = await run("log('before'); while (true) {}", { timeout_s: 1 });
  assert.match(r.text, /STOPPED: time limit of 1 s.*\nbefore/);
  assert.equal((await run('return 1')).text, 'done (no call)\nreturn 1');
});

test('the time limit empties the game queue', async () => {
  const r = await run("await pi('pi_do', {wait_ms:100, actions:[{type:'mine',x:777},{type:'mine',x:777}]});", { timeout_s: 1 });
  assert.match(r.text, /STOPPED: time limit/);
  await sleep(2000);
  assert.match((await run(COUNT)).text, /return 0$/);
});

test('200 calls at most', async () => {
  const r = await run("for (;;) await pi('pi_inventory');");
  assert.match(r.text, /STOPPED: more than 200 calls/);
});

test('syntax error and exception are readable', async () => {
  assert.match((await run('return (')).text, /STOPPED: Unexpected token/);
  assert.match((await run("throw new Error('boom')")).text, /STOPPED: boom/);
  assert.match((await run('process.exit(0)')).text, /STOPPED: the script ended without a result/);
  assert.match((await run("console.log('x'); return 2")).text, /return 2$/);
});

for (const [name, stop, why] of [
  ['pi_cancel', () => mcp.call('pi_cancel', {}), /pi_cancel/],
  ['client cancel', () => mcp.notify('notifications/cancelled'), /cancelled by the client/],
]) {
  test(`${name} stops a running script`, async () => {
    const p = run("for (;;) await pi('pi_mine', {x:777,y:0,z:0});");
    await sleep(600);
    stop();
    assert.match((await p).text, why);
    const n = sent('mine');
    await sleep(500);
    assert.equal(sent('mine'), n);
  });
}

test('a macro in progress queues nothing more after a stop', async () => {
  mod.knobs.screenDelay = 300; // the stop lands between two steps: only the gate can hold the macro
  const r = await run("await pi('pi_flux', {blocks:[{x:1,y:0,z:0}]});", { timeout_s: 1 });
  assert.match(r.text, /STOPPED: time limit/);
  assert.equal(mod.submitted.length, mod.knobs.atCancel);
});

test('big output is cut and says so', async () => {
  const r = await run("for (let i = 0; i < 1e5; i++) log('x'.repeat(100));");
  assert.match(r.text, /\[CUT: output over 4000/);
  assert.ok(r.text.length < 4200);
});

test('screenshots come back as images, 3 at most', async () => {
  assert.equal((await run('await shot()')).images, 1);
  const r = await run('for (let i = 0; i < 4; i++) await shot()');
  assert.equal(r.images, 3);
  assert.match(r.text, /more than 3 screenshots/);
});

test('one script at a time', async () => {
  const p = run("await pi('pi_mine', {x:777,y:0,z:0})");
  await sleep(200);
  assert.match((await run('return 1')).text, /already running/);
  await p;
});

test('existing tools answer like the untouched bridge', async (t) => {
  const real = process.env.ORIGINAL_BRIDGE;
  if (!real) return t.skip('set ORIGINAL_BRIDGE to the pi-mcp.mjs of piagent-bridge');
  const { pathToFileURL } = await import('node:url');
  const old = client(mod.url, pathToFileURL(real));
  const calls = [['pi_inventory', {}], ['pi_screen', {}], ['pi_craft', { recipe: 'stick' }], ['pi_mine', { x: 666, y: 0, z: 0 }], ['pi_do', { actions: [{ type: 'mine', x: 1 }, { type: 'mine', x: 666 }] }]];
  for (const [name, args] of calls) {
    mod.reset();
    const a = await old.call(name, args);
    mod.reset();
    const b = await mcp.call(name, args);
    const noIds = (s) => s.replace(/"task":\d+|task \d+/g, 'task');
    assert.equal(noIds(b.text), noIds(a.text), name);
  }
  const names = async (c) => (await c.request('tools/list')).tools.map((x) => x.name);
  assert.deepEqual((await names(mcp)).filter((n) => n !== 'pi_ae_stock'), [...await names(old), 'pi_run']);
  old.close();
});
