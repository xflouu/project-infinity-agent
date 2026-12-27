/**
 * pi_run: a script that chains pi_* calls. The script runs in a worker (so it can be killed);
 * the calls run here, where every action is checked in the mod's event log.
 * NOT a sandbox: the script has the rights of this Node process.
 */
import { Worker } from 'node:worker_threads';
import { callTool, read, gate, cancelAll, actionsFromTool } from './pi-client.mjs';

const MAX_CALLS = 200;
const MAX_OUT = 4000;
const MAX_IMAGES = 3;

export const RUN_TOOL = {
  name: 'pi_run',
  description: 'Run a JavaScript script that chains pi_* tools, to decide between actions without a round trip. In the script: await pi(name, args) returns the raw JSON of the tool (actions are waited for until they end); log(...) and the return value are the only things sent back, so filter; await shot() adds a screenshot. A failed action throws (catch it to handle it). Cancel, Esc menu or death stop the script. A failed step inside pi_do does not stop its next steps. Limits: 200 calls, 3 screenshots, 4000 characters, timeout_s <= 300.',
  inputSchema: { type: 'object', required: ['code'], properties: { code: { type: 'string', description: 'body of an async function' }, timeout_s: { type: 'integer', default: 300 } } },
};

const WORKER = `
const { parentPort, workerData } = require('node:worker_threads');
let n = 0, room = workerData.maxOut + 1;
const waiting = new Map();
parentPort.on('message', (m) => {
  const w = waiting.get(m.id); waiting.delete(m.id);
  if (m.error) w.reject(new Error(m.error)); else w.resolve(m.value);
});
const pi = (name, args) => new Promise((resolve, reject) => {
  waiting.set(++n, { resolve, reject });
  parentPort.postMessage({ type: 'call', id: n, name, args: args || {} });
});
const text = (v) => (typeof v === 'string' ? v : JSON.stringify(v));
const log = (...a) => {
  if (room <= 0) return;
  const line = a.map(text).join(' ').slice(0, room);
  room -= line.length + 1;
  parentPort.postMessage({ type: 'log', line });
};
const AsyncFunction = (async () => {}).constructor;
(async () => new AsyncFunction('pi', 'log', 'shot', workerData.code)(pi, log, () => pi('pi_screenshot')))()
  .then((v) => parentPort.postMessage({ type: 'end', value: v === undefined ? undefined : text(v) }))
  .catch((e) => parentPort.postMessage({ type: 'end', error: String((e && e.message) || e) }));
`;

let current = null;
/** Called on pi_cancel and on the MCP cancel notification. */
export const abortRun = (why) => current?.abort(why);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const lastSeq = async () => (await read('events', { since: 999999999, limit: 1 })).last;

export async function runScript({ code, timeout_s = 300 } = {}) {
  if (typeof code !== 'string' || !code.trim()) return { ok: false, text: 'pi_run needs code', images: [] };
  if (current) return { ok: false, text: 'a script is already running', images: [] };

  const logs = [];
  const images = [];
  const done = new Map();
  let calls = 0;
  let stopped = null;
  let busy = false; // actions of the script may still be queued in the game
  let inFlight = Promise.resolve();
  let finish;
  const ended = new Promise((r) => { finish = r; });

  const abort = (why) => {
    if (stopped) return;
    stopped = why;
    gate.stopped = true; // a macro still running cannot queue its next step
    finish({ error: why });
  };
  current = { abort };

  /** One pi() call: run it, wait for its actions, look for failures and cancellations. */
  async function call(name, args) {
    if (name === 'pi_run') throw new Error('pi_run cannot call itself');
    if (++calls > MAX_CALLS) { abort(`more than ${MAX_CALLS} calls`); throw new Error(stopped); }
    done.set(name, (done.get(name) || 0) + 1);
    if (name === 'pi_screenshot' && images.length >= MAX_IMAGES) throw new Error(`more than ${MAX_IMAGES} screenshots`);

    const mark = await lastSeq();
    if (stopped) throw new Error(stopped);
    busy = true;
    const result = await callTool(name, args);
    const direct = name === 'pi_do' || Boolean(actionsFromTool(name, args));
    const ids = direct ? (result?.submitted?.map((t) => t.task) ?? (result?.task !== undefined ? [result.task] : [])) : [];
    if (ids.length) {
      for (;;) {
        const t = await read('tasks', { id: Math.max(...ids) });
        if (stopped || (t.status !== 'running' && t.status !== 'queued')) break;
        await sleep(200);
      }
    }
    const ends = ((await read('events', { since: mark, limit: 5000 })).events || []).filter((e) => e.status);
    busy = false;

    // shortcut: any cancelled task stops the script, even one the script cancelled itself.
    const cancelled = ends.find((e) => e.status === 'cancelled');
    if (cancelled) abort(`cancelled: ${cancelled.reason || cancelled.type}`);
    if (stopped) throw new Error(stopped);

    const failed = ends.filter((e) => ids.includes(e.id) && (e.status !== 'done' || e.result?.ok === false));
    if (failed.length) throw new Error(`${name}: ${failed.map((e) => `${e.type}: ${e.reason || e.result?.error || e.status}`).join('; ')}`);
    if (result?.ok === false) throw new Error(`${name}: ${result.macro || result.error || result.reason || 'refused'}`);
    if (name === 'pi_screenshot' && result?.result?.file) images.push(result.result.file);
    if (result?.img?.result?.file && images.length < MAX_IMAGES) images.push(result.img.result.file);
    return ids.length && result.status ? { ...result, status: 'done', result: ends.find((e) => e.id === ids.at(-1))?.result } : result;
  }

  const worker = new Worker(WORKER, { eval: true, workerData: { code, maxOut: MAX_OUT }, stdout: true, stderr: true });
  // the script's console must never reach the MCP stdout
  worker.stdout.resume();
  worker.stderr.resume();
  const limit = Math.min(Math.max(Number(timeout_s) || 300, 1), 300);
  const timer = setTimeout(() => abort(`time limit of ${limit} s`), limit * 1000);
  worker.on('message', (m) => {
    if (m.type === 'log') logs.push(m.line);
    else if (m.type === 'end') finish(m);
    else if (m.type === 'call') {
      const p = inFlight.then(async () => {
        try {
          if (stopped) throw new Error(stopped);
          worker.postMessage({ id: m.id, value: await call(m.name, m.args) });
        } catch (e) {
          worker.postMessage({ id: m.id, error: String(e.message || e) });
        }
      });
      inFlight = p; // calls run one at a time, even with Promise.all
    }
  });
  worker.on('error', (e) => finish({ error: String(e) }));
  worker.on('exit', () => finish({ error: 'the script ended without a result' }));

  try {
    const end = await ended;
    clearTimeout(timer);
    await worker.terminate();
    if (stopped || busy) {
      gate.stopped = true;
      await cancelAll(); // empty the queue of the game
    }
    await inFlight; // a macro in progress stops at its next step
    const error = stopped || end.error;
    const head = `${error ? `STOPPED: ${error}` : 'done'} (${[...done].map(([k, v]) => `${k}*${v}`).join(', ') || 'no call'})`;
    let body = [...logs, ...(end.value !== undefined ? [`return ${end.value}`] : [])].join('\n');
    if (body.length > MAX_OUT) body = `${body.slice(0, MAX_OUT)}\n[CUT: output over ${MAX_OUT} characters]`;
    return { ok: !error, text: body ? `${head}\n${body}` : head, images };
  } finally {
    gate.stopped = false;
    current = null;
  }
}
