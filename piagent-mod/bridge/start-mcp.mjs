// Lance le pont MCP avec le token lu dans la config du mod (rien de secret dans la config de Claude).
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const cfg = fileURLToPath(new URL('../minecraft/config/piagent-client.toml', import.meta.url));
const http = readFileSync(cfg, 'utf8').split(/^\s*\[(?!http\])/m).find((s) => /^\s*(\[http\]|http\])/m.test(s)) || '';
const token = http.match(/^\s*token\s*=\s*"([^"]*)"/m)?.[1];
const port = http.match(/^\s*port\s*=\s*(\d+)/m)?.[1] || '8765';
if (!token) { console.error('piagent: token absent de ' + cfg); process.exit(1); }
delete process.env.PIAGENT_RELAY;
process.env.PIAGENT_URL = `http://127.0.0.1:${port}`;
process.env.PIAGENT_TOKEN = token;
await import('./pi-mcp.mjs');
