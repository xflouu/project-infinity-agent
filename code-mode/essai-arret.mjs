// Stop paths on the real game, using only "wait" actions (nothing moves).
import { pathToFileURL } from 'node:url';
import { client } from './client.mjs';
const mcp = client('', pathToFileURL('C:/Users/Ethan/AppData/Roaming/PrismLauncher/instances/Project Infinity 0.1/piagent-bridge/start-mcp.mjs'));
const code = "await pi('pi_do', { actions: Array.from({length: 6}, () => ({ type: 'wait', ticks: 100 })) });";
const queue = async () => (await mcp.call('pi_task', {})).text;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

console.log('limite:', (await mcp.call('pi_run', { code, timeout_s: 3 })).text);
console.log('file apres:', await queue());
const p = mcp.call('pi_run', { code });
await sleep(3000);
console.log('pendant:', await queue());
await mcp.call('pi_cancel', {});
console.log('annulation:', (await p).text);
console.log('file apres:', await queue());
mcp.close();
