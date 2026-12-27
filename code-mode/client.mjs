/** Test helper: talks JSON-RPC to a pi-mcp.mjs plugged into the fake mod. */
import { spawn } from 'node:child_process';
import readline from 'node:readline';
import { fileURLToPath } from 'node:url';

export function client(url, file = new URL('./pi-mcp.mjs', import.meta.url)) {
  const child = spawn(process.execPath, [fileURLToPath(file)], {
    env: { ...process.env, PIAGENT_URL: url, PIAGENT_TOKEN: 'test', PIAGENT_RELAY: '' },
    stdio: ['pipe', 'pipe', 'ignore'],
  });
  const waiting = new Map();
  let n = 0;
  readline.createInterface({ input: child.stdout }).on('line', (line) => {
    const m = JSON.parse(line); // any stray print on stdout fails here
    waiting.get(m.id)?.(m.result);
  });
  const send = (o) => child.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', ...o })}\n`);
  const request = (method, params) => new Promise((resolve) => { waiting.set(++n, resolve); send({ id: n, method, params }); });
  const call = async (name, args) => {
    const r = await request('tools/call', { name, arguments: args });
    return { text: r.content.filter((c) => c.type === 'text').map((c) => c.text).join('\n'), images: r.content.filter((c) => c.type === 'image').length, isError: r.isError };
  };
  return { request, call, notify: (method) => send({ method }), close: () => child.kill() };
}
