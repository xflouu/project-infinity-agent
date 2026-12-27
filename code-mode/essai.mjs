// Runs one pi_* call on the real game through the installed bridge: node essai.mjs <tool> <file-or-json>
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { client } from './client.mjs';
const bridge = 'C:/Users/Ethan/AppData/Roaming/PrismLauncher/instances/Project Infinity 0.1/piagent-bridge/start-mcp.mjs';
const [name, arg = '{}'] = process.argv.slice(2);
const mcp = client('', pathToFileURL(bridge));
const args = name === 'pi_run' ? { code: readFileSync(arg, 'utf8'), timeout_s: 60 } : JSON.parse(arg);
const r = await mcp.call(name, args);
console.log(r.text, r.images ? `\n[${r.images} image]` : '');
mcp.close();
