/** Same three jobs with and without pi_run, on the fake mod: calls and characters in and out. */
import assert from 'node:assert/strict';
import { fakeMod } from './fake-mod.mjs';
import { client } from './client.mjs';

const mod = await fakeMod();
const mcp = client(mod.url);

async function measure(job) {
  mod.reset();
  let calls = 0, chars = 0;
  const call = async (name, args) => {
    const r = await mcp.call(name, args);
    assert.equal(r.isError, false, r.text);
    calls++;
    chars += JSON.stringify(args).length + r.text.length;
    return r.text;
  };
  await job(call);
  return { calls, chars };
}

const have = (text, id) => Number(text.match(new RegExp(`${id}\\*(\\d+)`))?.[1] || 0);
const jobs = {
  // mining with unsure yield: batches of 16 with pi_do, then check, as the current tools allow
  'miner 64 (rendement incertain)': [
    async (call) => {
      let x = 0, n = 0;
      while (n < 64) {
        const size = Math.min(16, 64 - n);
        await call('pi_do', { actions: Array.from({ length: size }, () => ({ type: 'mine', x: ++x % 4 ? x : 888, y: 0, z: 0 })) });
        n = have(await call('pi_inventory', {}), 'cobblestone');
      }
    },
    (call) => call('pi_run', { code: `let x = 0, n = 0;
while (n < 64) {
  await pi('pi_do', { actions: Array.from({ length: Math.min(16, 64 - n) }, () => ({ type: 'mine', x: ++x % 4 ? x : 888, y: 0, z: 0 })) });
  n = (await pi('pi_inventory')).hotbar[0].item.count;
}
return n;` }),
  ],
  'chaine de 8 crafts avec verification': [
    async (call) => { for (let i = 0; i < 8; i++) { await call('pi_craft', { recipe: `part${i}`, times: 4 }); await call('pi_inventory', {}); } },
    (call) => call('pi_run', { code: `for (let i = 0; i < 8; i++) {
  const r = await pi('pi_craft', { recipe: 'part' + i, times: 4 });
  if (r.result.now_have < 4) throw new Error('part' + i + ' manquant');
}
return 'ok';` }),
  ],
  'chercher un item dans 5 coffres': [
    async (call) => { for (let i = 0; i < 5; i++) { await call('pi_do', { actions: [{ type: 'open', x: i, y: 0, z: 0 }], then: 'screen' }); await call('pi_do', { actions: [{ type: 'close' }] }); } },
    (call) => call('pi_run', { code: `for (let i = 0; i < 5; i++) {
  await pi('pi_open', { x: i, y: 0, z: 0 });
  const s = await pi('pi_screen');
  const n = s.slots.filter((q) => q.in !== 'inventory' && q.item.id === 'minecraft:glass').reduce((a, q) => a + q.item.count, 0);
  log('coffre', i, 'glass', n);
  await pi('pi_do', { actions: [{ type: 'close' }] });
}` }),
  ],
};

for (const [name, [plain, scripted]] of Object.entries(jobs)) {
  const a = await measure(plain);
  const b = await measure(scripted);
  console.log(`${name}: appels ${a.calls} -> ${b.calls}, caracteres ${a.chars} -> ${b.chars}`);
}
mcp.close();
mod.close();
