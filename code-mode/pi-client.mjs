/**
 * Shared HTTP client for the Project Infinity Agent (direct bridge or public relay).
 * No dependencies: Node 18+.
 */
import { MACROS, macros } from './macros.mjs';

const DIRECT = process.env.PIAGENT_URL || 'http://127.0.0.1:8765';
const DIRECT_TOKEN = process.env.PIAGENT_TOKEN || '';
const RELAY = (process.env.PIAGENT_RELAY || '').replace(/\/+$/, '');
const RELAY_TOKEN = process.env.PIAGENT_RELAY_TOKEN || '';

export const MODE = RELAY ? 'relay' : 'direct';
export const BASE = RELAY || DIRECT;

function endpoint(path) {
  return `${BASE.replace(/\/+$/, '')}${path}`;
}

async function httpJson(url, options = {}) {
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      'X-Agent-Token': RELAY ? RELAY_TOKEN : DIRECT_TOKEN,
      ...(options.headers || {}),
    },
  });
  const text = await response.text();
  let body;
  try {
    body = text ? JSON.parse(text) : {};
  } catch {
    body = { raw: text };
  }
  if (!response.ok) {
    return { ok: false, error: body.error || `HTTP ${response.status}`, status: response.status, body };
  }
  return body;
}

function qs(params) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params || {})) {
    if (value === undefined || value === null || value === '') continue;
    search.set(key, String(value));
  }
  const text = search.toString();
  return text ? `?${text}` : '';
}

export async function read(what, params = {}) {
  if (RELAY) {
    const response = await httpJson(endpoint('/action'), {
      method: 'POST',
      body: JSON.stringify({ action: { type: 'query', what, ...params }, wait: true, wait_ms: 20000 }),
    });
    if (response.ok === false) return response;
    return response.result && typeof response.result === 'object' ? response.result : response;
  }
  switch (what) {
    case 'state': return httpJson(endpoint('/v1/state'));
    case 'context': return httpJson(endpoint(`/v1/context${qs(params)}`));
    case 'inventory': return httpJson(endpoint('/v1/inventory'));
    case 'screen': return httpJson(endpoint('/v1/screen'));
    case 'blocks': return httpJson(endpoint(`/v1/blocks${qs(params)}`));
    case 'events': return httpJson(endpoint(`/v1/events${qs(params)}`));
    case 'entities': return httpJson(endpoint(`/v1/entities${qs(params)}`));
    case 'quests': {
      if (params.mode === 'summary') return httpJson(endpoint('/v1/quests?mode=summary'));
      if (params.id) return httpJson(endpoint(`/v1/quests/${encodeURIComponent(params.id)}`));
      return httpJson(endpoint(`/v1/quests${qs({ q: params.q, status: params.status, limit: params.limit })}`));
    }
    case 'recipes': {
      if (params.op === 'get') return httpJson(endpoint(`/v1/recipes/${encodeURIComponent(params.id)}`));
      if (params.op === 'uses') return httpJson(endpoint(`/v1/recipes/uses${qs({ item: params.item })}`));
      if (params.op === 'plan') return httpJson(endpoint(`/v1/recipes/plan${qs({ item: params.item, count: params.count, depth: params.depth })}`));
      if (params.op === 'craftable') return httpJson(endpoint(`/v1/recipes/craftable${qs({ limit: params.limit })}`));
      return httpJson(endpoint(`/v1/recipes${qs({ q: params.q, limit: params.limit, type: params.type, output: params.output })}`));
    }
    case 'items': return httpJson(endpoint(`/v1/items${qs({ q: params.q, limit: params.limit })}`));
    case 'mods': return httpJson(endpoint('/v1/mods'));
    case 'knowledge':
      if (params.op === 'recipes') return httpJson(endpoint(`/v1/knowledge/recipes${qs({ q: params.q, limit: params.limit })}`));
      return httpJson(endpoint(`/v1/knowledge${qs({ q: params.q, limit: params.limit })}`));
    case 'tasks': return httpJson(endpoint(params.id === undefined ? '/v1/tasks' : `/v1/task?id=${params.id}`));
    default: return { ok: false, error: `unknown read ${what}` };
  }
}

/** pi_run sets this while it stops a script: no new action may leave. */
export const gate = { stopped: false };
const STOPPED = { ok: false, error: 'script stopped' };
export const cancelAll = () => httpJson(endpoint('/v1/task/cancel'), { method: 'POST', body: '{}' });

export async function act(action, waitMs = 20000) {
  if (gate.stopped) return STOPPED;
  if (RELAY) {
    return httpJson(endpoint('/action'), {
      method: 'POST',
      body: JSON.stringify({ action, wait: true, wait_ms: waitMs }),
    });
  }
  return httpJson(endpoint(`/v1/action?wait_ms=${waitMs}`), {
    method: 'POST',
    body: JSON.stringify(action),
  });
}

export async function actMany(actions, waitMs = 30000) {
  if (gate.stopped) return STOPPED;
  if (RELAY) {
    const results = [];
    for (const action of actions) results.push(await act(action, waitMs));
    return { ok: results.every((r) => r.ok !== false), results };
  }
  return httpJson(endpoint(`/v1/actions?wait_ms=${waitMs}`), {
    method: 'POST',
    body: JSON.stringify({ actions }),
  });
}

export function actionsFromTool(name, args) {
  switch (name) {
    case 'pi_move':
      return [{ type: 'move_to', x: args.x, y: args.y, z: args.z, range: args.range ?? 1.5, sprint: args.sprint ?? true }];
    case 'pi_mine':
      return [{ type: 'mine', x: args.x, y: args.y, z: args.z, ultimine: args.ultimine }];
    case 'pi_place':
      if (Array.isArray(args.blocks) && args.blocks.length) return [{ type: 'place_many', blocks: args.blocks, item: args.item }];
      return [{ type: 'place', x: args.x, y: args.y, z: args.z, face: args.face, item: args.item }];
    case 'pi_craft':
      return [{ type: 'craft', recipe: args.recipe, times: args.times ?? 1, table: args.table, use_table: args.use_table }];
    case 'pi_click':
      return [{ type: 'click_slot', slot: args.slot, button: args.button ?? 0, mode: args.mode ?? 'left' }];
    case 'pi_ui': {
      if (args.widget !== undefined) return [{ type: 'ui_click', widget: args.widget }];
      if (args.text !== undefined) return [{ type: 'ui_type', text: args.text }];
      if (args.key !== undefined) return [{ type: 'ui_key', key: args.key }];
      if (args.close) return [{ type: 'close' }];
      return [{ type: 'ui_click', x: args.x, y: args.y, button: args.button }];
    }
    case 'pi_open':
      return [{ type: 'open', x: args.x, y: args.y, z: args.z }];
    case 'pi_attack':
      return [{ type: 'attack', entity: args.entity, entity_type: args.entity_type, radius: args.radius, once: args.once }];
    case 'pi_use':
      if (args.entity !== undefined || args.entity_type) return [{ type: 'use_entity', entity: args.entity, entity_type: args.entity_type, radius: args.radius, item: args.item }];
      return [args.x === undefined
        ? { type: 'use', item: args.item, hold_ticks: args.hold_ticks }
        : { type: 'use_on', x: args.x, y: args.y, z: args.z, face: args.face, item: args.item, ultimine: args.ultimine }];
    case 'pi_equip':
      return [{ type: 'equip', item: args.item, slot: args.slot }];
    case 'pi_chat':
      return [{ type: 'chat', message: args.message }];
    case 'pi_screenshot':
      return [{ type: 'screenshot', name: args.name }];
    case 'pi_respawn':
      return [{ type: 'respawn' }];
    case 'pi_build':
      return [{ type: 'build_platform', x: args.x, y: args.y, z: args.z, width: args.width ?? 9, depth: args.depth ?? 9, item: args.item, hollow: args.hollow ?? false }];
    case 'pi_dig':
      return [{ type: 'dig', from: args.from, to: args.to, max_blocks: args.max_blocks ?? 256 }];
    case 'pi_unstuck':
      return [{ type: 'unstuck', ticks: args.ticks ?? 20 }];
    case 'pi_collect':
      return [{ type: 'collect', radius: args.radius ?? 12, limit: args.limit ?? 64 }];
    default:
      return null;
  }
}

/** Runs the actions, then reads the end of each one in the event log (failures used to go unseen). */
async function runMany(args) {
  const mark = await read('events', { since: 999999999, limit: 1 });
  const out = await actMany(args.actions, args.wait_ms || 30000);
  if (Array.isArray(out.submitted) && mark.last !== undefined) {
    const log = await read('events', { since: mark.last, limit: 5000 });
    const ids = new Set(out.submitted.map((t) => t.task));
    out.events_seen = (log.events || []).filter((e) => ids.has(e.id) && e.status);
  }
  if (args.then === 'screen') out.then = await read('screen');
  if (args.then === 'screenshot') out.then = await act({ type: 'screenshot' });
  return out;
}

const runMacro = macros({ actMany, act, read });

export async function callTool(name, args = {}) {
  const m = await runMacro(name, args);
  if (m) return m;
  switch (name) {
    case 'pi_observe': {
      const o = await read('context', { budget: args.budget || 4000 });
      if (o.ok === false) return o;
      const { player, world, screen, task, inventory_counts, nearby, last_event } = o;
      return { context: o.markdown, player, world, screen, task, inventory_counts, nearby, last_event };
    }
    case 'pi_state': return read('state');
    case 'pi_inventory': return read('inventory');
    case 'pi_screen': return read('screen');
    case 'pi_blocks': return read('blocks', args);
    case 'pi_map': return httpJson(endpoint(`/v1/map${qs(args)}`));
    case 'pi_memory': {
      const { op = 'list', item, limit, ...note } = args;
      if (op === 'find') return httpJson(endpoint(`/v1/memory?find=${encodeURIComponent(item || '')}${limit ? `&limit=${limit}` : ''}`));
      if (op === 'save' || op === 'delete') {
        return httpJson(endpoint('/v1/memory'), { method: 'POST', body: JSON.stringify({ ...note, delete: op === 'delete' }) });
      }
      return httpJson(endpoint('/v1/memory'));
    }
    case 'pi_events': {
      if (args.since) return read('events', args);
      const { last } = await read('events', { since: 999999999, limit: 1 }); // the mod lists the oldest first
      const limit = args.limit || 40;
      return read('events', { since: Math.max(0, (last || 0) - limit), limit });
    }
    case 'pi_entities': return read('entities', args);
    case 'pi_quests': return read('quests', { ...args, mode: args.mode || (args.id || args.q || args.status ? undefined : 'summary'), limit: args.limit || 12 });
    case 'pi_recipes': return read('recipes', { ...args, limit: args.limit || 8 });
    case 'pi_knowledge': return read('knowledge', { ...args, limit: args.limit || 5 });
    case 'pi_task': return read('tasks', args);
    case 'pi_cancel':
      return httpJson(endpoint('/v1/task/cancel'), { method: 'POST', body: JSON.stringify(args.id === undefined ? {} : { task: args.id }) });
    case 'pi_do': return runMany(args);
    default: {
      const actions = actionsFromTool(name, args);
      if (actions) return act(actions[0], args.wait_ms || 20000);
      return { ok: false, error: `unknown tool ${name}` };
    }
  }
}

const ULTIMINE = {
  type: 'string', enum: ['shapeless', 'small_tunnel', 'small_square', 'large_tunnel', 'mining_tunnel', 'escape_tunnel'],
  description: 'FTB Ultimine: act on all the matching blocks of this shape at once (shapeless = the whole connected vein). Check with pi_map that no part of the base is made of the same connected blocks.',
};

export const TOOLS = [
  {
    name: 'pi_observe',
    description: 'Overview: player, surroundings, open GUI, next quests, inventory, current task. Call it first; between actions prefer the smaller tools (pi_task, pi_inventory, pi_screen, pi_entities).',
    inputSchema: { type: 'object', properties: { budget: { type: 'integer', default: 4000 } } },
  },
  {
    name: 'pi_state',
    description: 'Structured state: player, dimension, inventory summary, open screen, task, raycast, tracked world model.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'pi_inventory',
    description: 'Full inventory: hotbar, main, armor, offhand, counts, open container if any.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'pi_screen',
    description: 'Generic GUI introspection for all mods: slots, items, tooltips, widgets, menu type, hints. Use before clicking.',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'pi_blocks',
    description: 'World model: interesting containers/machines, counts, find a block, or exact grid.',
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['interesting', 'counts', 'find', 'grid'], default: 'interesting' },
        block: { type: 'string' },
        radius: { type: 'integer', default: 48 },
        from: { type: 'string' },
        to: { type: 'string' },
        limit: { type: 'integer', default: 100 },
      },
    },
  },
  {
    name: 'pi_map',
    description: 'Compact map of ALL blocks around the player (or x,y,z): one character per block with a legend. mode layers = one slice per y (y-down to y+up); surface = seen from above with heights, for a wide view. Best way to understand terrain or a base before moving or building.',
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['layers', 'surface'], default: 'layers' },
        x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' },
        radius: { type: 'integer', description: 'default 12 (layers) or 24 (surface), max 48' },
        down: { type: 'integer', default: 2 }, up: { type: 'integer', default: 4 },
      },
    },
  },
  {
    name: 'pi_memory',
    description: 'Permanent memory of this world, kept between sessions. list = all notes. save = write or replace the note called name (text, optional x,y,z). delete = remove a note. find = which known containers hold an item (id or part of it; empty = all containers). Containers are recorded automatically when opened.',
    inputSchema: {
      type: 'object',
      properties: {
        op: { type: 'string', enum: ['list', 'save', 'delete', 'find'], default: 'list' },
        name: { type: 'string' }, text: { type: 'string' },
        x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' },
        item: { type: 'string' }, limit: { type: 'integer', default: 20 },
      },
    },
  },
  {
    name: 'pi_events',
    description: 'Events: blocks placed/broken, chat, screens, tasks. Without since: the latest ones.',
    inputSchema: { type: 'object', properties: { since: { type: 'integer' }, limit: { type: 'integer', default: 40 } } },
  },
  {
    name: 'pi_entities',
    description: 'Nearby entities: distance, health, hostile.',
    inputSchema: {
      type: 'object',
      properties: {
        radius: { type: 'number', default: 32 },
        hostile: { type: 'boolean', default: false },
        type: { type: 'string' },
        limit: { type: 'integer', default: 100 },
      },
    },
  },
  {
    name: 'pi_quests',
    description: 'Quest book: summary (next objectives), all (filters), or one by id. 43 chapters / 2765 quests shipped offline + live progress.',
    inputSchema: {
      type: 'object',
      properties: {
        mode: { type: 'string', enum: ['summary', 'all'], default: 'summary' },
        id: { type: 'string' },
        status: { type: 'string', enum: ['all', 'todo', 'active', 'next', 'done'], default: 'all' },
        q: { type: 'string' },
        limit: { type: 'integer', default: 12 },
      },
    },
  },
  {
    name: 'pi_recipes',
    description: 'Recipe manager: search q, get id, uses item, plan item (recursive), craftable. Grid rows are separated by /, - is an empty cell.',
    inputSchema: {
      type: 'object',
      properties: {
        op: { type: 'string', enum: ['search', 'get', 'uses', 'plan', 'craftable'], default: 'search' },
        q: { type: 'string' }, id: { type: 'string' }, item: { type: 'string' },
        count: { type: 'integer', default: 1 }, depth: { type: 'integer', default: 4 }, limit: { type: 'integer', default: 8 },
      },
    },
  },
  {
    name: 'pi_knowledge',
    description: 'Pack knowledge: mod guides, GUI hints, tips. op=recipes for offline KubeJS recipes.',
    inputSchema: { type: 'object', properties: { op: { type: 'string', enum: ['mods', 'recipes'], default: 'mods' }, q: { type: 'string' }, limit: { type: 'integer', default: 20 } } },
  },
  {
    name: 'pi_move',
    description: 'Walk to x,y,z (steps, ladders, doors, water; never digs or bridges). Any distance: long trips keep running after the call returns with status running, follow them with pi_task.',
    inputSchema: {
      type: 'object', required: ['x', 'y', 'z'],
      properties: { x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' }, range: { type: 'number', default: 1.5 }, sprint: { type: 'boolean', default: true } },
    },
  },
  {
    name: 'pi_mine',
    description: 'Walk in reach and break a block with the best tool of the inventory. Does not pick up the drop: use pi_collect.',
    inputSchema: { type: 'object', required: ['x', 'y', 'z'], properties: { x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' }, ultimine: ULTIMINE } },
  },
  {
    name: 'pi_place',
    description: 'Put a block AT x,y,z (or at each of blocks:[{x,y,z}]). item is taken from the whole inventory. Needs a solid neighbour; to bridge a gap, list the blocks outward from the edge.',
    inputSchema: {
      type: 'object',
      properties: {
        x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' },
        face: { type: 'string' }, item: { type: 'string' }, blocks: { type: 'array', items: { type: 'object' } },
      },
    },
  },
  {
    name: 'pi_craft',
    description: 'Craft a crafting recipe by id, times sets. Walks to a crafting table within 32 blocks for 3x3 recipes. Not for furnaces or machines.',
    inputSchema: {
      type: 'object', required: ['recipe'],
      properties: { recipe: { type: 'string' }, times: { type: 'integer', default: 1 }, table: { type: 'object' }, use_table: { type: 'boolean', default: false } },
    },
  },
  {
    name: 'pi_click',
    description: 'Click a slot of the open container (index from pi_screen). mode: left, right, shift (quick move), swap (button = hotbar slot 0-8), drop.',
    inputSchema: {
      type: 'object', required: ['slot'],
      properties: { slot: { type: 'integer' }, button: { type: 'integer', default: 0 }, mode: { type: 'string', default: 'left' } },
    },
  },
  {
    name: 'pi_ui',
    description: 'Click a widget/coordinate (button 1 = right click, coordinates only), type in a focused text field, press a key, or close the screen.',
    inputSchema: {
      type: 'object',
      properties: { widget: { type: 'integer' }, x: { type: 'number' }, y: { type: 'number' }, button: { type: 'integer', default: 0 }, text: { type: 'string' }, key: { type: 'integer' }, close: { type: 'boolean' } },
    },
  },
  {
    name: 'pi_open',
    description: 'Walk to a block (chest, furnace, machine) and open its GUI. Returns its slots. World actions close it again.',
    inputSchema: { type: 'object', required: ['x', 'y', 'z'], properties: { x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' } } },
  },
  {
    name: 'pi_attack',
    description: 'Walk to an entity and fight it until it dies. entity = id from pi_entities, or entity_type for the nearest one, or nothing for the nearest hostile.',
    inputSchema: { type: 'object', properties: { entity: { type: 'integer' }, entity_type: { type: 'string' }, radius: { type: 'number', default: 16 }, once: { type: 'boolean', default: false } } },
  },
  {
    name: 'pi_use',
    description: 'Right click; never needs control of the screen. With entity (id from pi_entities) or entity_type: walk to that entity and click it (milk, shear, feed, trade...). With x,y,z: on that block (hoe, bucket, button, sieve, crops...), ultimine to do the whole field. Without: use the item itself; hold_ticks keeps the button down (food 40, bow 20).',
    inputSchema: { type: 'object', properties: { x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' }, face: { type: 'string', enum: ['up', 'down', 'north', 'south', 'east', 'west'] }, entity: { type: 'integer' }, entity_type: { type: 'string' }, radius: { type: 'number', default: 16 }, ultimine: ULTIMINE, item: { type: 'string' }, hold_ticks: { type: 'integer' } } },
  },
  {
    name: 'pi_equip',
    description: 'Hold an item from anywhere in the inventory (item id), or select a hotbar slot 0-8.',
    inputSchema: { type: 'object', properties: { item: { type: 'string' }, slot: { type: 'integer' } } },
  },
  {
    name: 'pi_task',
    description: 'Progress of the running task and the queue, or the result of one task by id.',
    inputSchema: { type: 'object', properties: { id: { type: 'integer' } } },
  },
  {
    name: 'pi_cancel',
    description: 'Stop everything now (or only one task by id) and release the keys.',
    inputSchema: { type: 'object', properties: { id: { type: 'integer' } } },
  },
  {
    name: 'pi_chat',
    description: 'Send a chat message (no OP needed).',
    inputSchema: { type: 'object', required: ['message'], properties: { message: { type: 'string' } } },
  },
  {
    name: 'pi_respawn',
    description: 'Respawn after death (works from the death screen).',
    inputSchema: { type: 'object', properties: {} },
  },
  {
    name: 'pi_build',
    description: 'Build a floor/platform from an origin: places width*depth blocks (hollow=perimeter only). Much faster than one place at a time.',
    inputSchema: {
      type: 'object', required: ['x', 'y', 'z', 'item'],
      properties: {
        x: { type: 'integer' }, y: { type: 'integer' }, z: { type: 'integer' },
        width: { type: 'integer', default: 9 }, depth: { type: 'integer', default: 9 },
        item: { type: 'string' }, hollow: { type: 'boolean', default: false },
      },
    },
  },
  {
    name: 'pi_dig',
    description: 'Dig a whole box from "x,y,z" to "x,y,z", skipping air, one block at a time.',
    inputSchema: {
      type: 'object', required: ['from', 'to'],
      properties: { from: { type: 'string' }, to: { type: 'string' }, max_blocks: { type: 'integer', default: 256 } },
    },
  },
  {
    name: 'pi_unstuck',
    description: 'Jump + strafe for a few ticks to get out of a hole or off a block.',
    inputSchema: { type: 'object', properties: { ticks: { type: 'integer', default: 20 } } },
  },
  {
    name: 'pi_collect',
    description: 'Walk over nearby dropped items so they are picked up.',
    inputSchema: { type: 'object', properties: { radius: { type: 'number', default: 12 }, limit: { type: 'integer', default: 64 } } },
  },
  {
    name: 'pi_do',
    description: 'Queue several actions in order: [{type, ...}]. Types: move_to, mine, place, place_many, dig, build_platform, collect, craft, open, use, use_on, use_entity {entity or entity_type, item}, press {key: sneak} (just before use_on or use_entity = sneak right click), attack, equip, click_slot, ui_click, open_inventory, close, look, drop {all}, wait {ticks}. mine and use_on take ultimine too. A failed step does not stop the next ones: the answer lists the failed steps by number. then = screen (slots as text) or screenshot (image) to get the view at the end in the same call.',
    inputSchema: { type: 'object', required: ['actions'], properties: { actions: { type: 'array', items: { type: 'object' } }, wait_ms: { type: 'integer', default: 30000 }, then: { type: 'string', enum: ['screen', 'screenshot'] } } },
  },
  {
    name: 'pi_screenshot',
    description: 'See the game window as an image. Only when the structured tools are not enough.',
    inputSchema: { type: 'object', properties: { name: { type: 'string' } } },
  },
];

TOOLS.push(...MACROS);

// Any tool can still give the full JSON of the mod.
for (const tool of TOOLS) tool.inputSchema.properties.raw = { type: 'boolean' };
