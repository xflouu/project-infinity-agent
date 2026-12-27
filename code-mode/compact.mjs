/**
 * Turns the JSON answers of the mod into short text for the agent.
 * Nothing is dropped silently: raw:true on any tool returns the full JSON.
 * Ids without a namespace are minecraft: ids.
 */
const id = (s) => String(s ?? '').replace(/^minecraft:/, '');
const p3 = (p) => (p ? [p.x, p.y, p.z].map((n) => Math.round(n * 10) / 10).join(',') : '?');
const cut = (s, n) => (s.length > n ? `${s.slice(0, n)}...[+${s.length - n}]` : s);
const clean = (s) => String(s).replace(/[§\uFFFD]./g, '').trim();
const isAir = (it) => !it || !it.id || it.id === 'minecraft:air';

/** 1,2,3,7 -> 1-3,7 */
function ranges(list) {
  const a = [...list].sort((x, y) => x - y);
  const out = [];
  for (let i = 0; i < a.length; i++) {
    let j = i;
    while (j + 1 < a.length && a[j + 1] === a[j] + 1) j++;
    out.push(j > i ? `${a[i]}-${a[j]}` : `${a[i]}`);
    i = j;
  }
  return out.join(',');
}

function extras(slot) {
  const it = slot.item;
  const out = [];
  if (it.max_damage) out.push(`dur ${it.max_damage - (it.damage || 0)}/${it.max_damage}`);
  // tooltip: skip the name, the mod name (last line) and key hints
  const tip = (slot.tooltip || []).slice(1, -1).map(clean).filter((l) => l && !/^(hold|press|appuy|mainten)|\bshift\b/i.test(l));
  if (tip.length) out.push(cut(tip.join(' | '), 160));
  else if (it.nbt && !/^\{Damage:\d+\}$/.test(it.nbt)) out.push(cut(it.nbt, 120));
  return out.length ? ` (${out.join('; ')})` : '';
}

/** diamond*64 @0,3-5 : identical stacks share one line entry */
export function slots(list) {
  const groups = new Map();
  for (const s of list || []) {
    if (isAir(s.item)) continue;
    const key = `${id(s.item.id)}*${s.item.count ?? 1}${extras(s)}`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(s.slot);
  }
  return [...groups].map(([k, v]) => (v[0] === undefined ? k : `${k} @${ranges(v)}`)).join('\n') || '(empty)';
}

const NOISE = /SidebarGroupGuiButton|craftingtweaks/;
function widgets(list) {
  const seen = new Set();
  return (list || []).filter((w) => !NOISE.test(w.class || '') && w.text !== 'Dark Mode').map((w) => {
    const state = `${w.value !== undefined ? ` value="${w.value}"` : ''}${w.active === false ? ' off' : ''}`;
    const kind = w.type && w.type !== 'button' ? w.type : (w.text ? '' : String(w.class || '').split(/[.$]/).pop());
    return `${w.index}:${kind}${w.text ? `"${clean(w.text)}"` : ''} ${w.x},${w.y} ${w.width}x${w.height}${state}`;
  }).filter((l) => { const k = l.slice(l.indexOf(':')); return !seen.has(k) && seen.add(k); });
}

export function screen(s) {
  if (!s || s.open === false) return 'no screen open';
  const inC = (s.slots || []).filter((x) => x.in !== 'inventory');
  const inI = (s.slots || []).filter((x) => x.in === 'inventory');
  const w = widgets(s.widgets);
  const out = [`screen "${clean(s.title || '')}" ${s.menu_type || s.class || ''} left,top ${s.gui_left},${s.gui_top}`];
  if (inC.length || s.empty_container_slots?.length) out.push(`-- container (item*count @slots)\n${slots(inC)}`);
  if (s.empty_container_slots?.length) out.push(`empty container slots: ${ranges(s.empty_container_slots)}`);
  if (inI.length) out.push(`-- inventory\n${slots(inI)}`);
  if (s.empty_inventory_slots?.length) out.push(`empty inventory slots: ${ranges(s.empty_inventory_slots)}`);
  if (!isAir(s.carried)) out.push(`cursor: ${slots([{ item: s.carried }])}`);
  if (w.length) out.push(`-- widgets (index:text x,y size)\n${w.join('\n')}`);
  const hints = s.hints?.matches?.map((h) => [h.hint, h.slots].filter(Boolean).join(' ')).filter(Boolean);
  if (hints?.length) out.push(`hint: ${hints.join(' / ')}`);
  return rest(out.join('\n'), s, ['open', 'class', 'title', 'menu_class', 'menu_type', 'container_id', 'gui_left', 'gui_top', 'slots', 'empty_container_slots', 'empty_inventory_slots', 'slot_count', 'carried', 'widgets', 'hints']);
}

/** Append the keys this formatter does not know, so that nothing new gets lost. */
function rest(text, obj, known) {
  const more = Object.fromEntries(Object.entries(obj).filter(([k, v]) => !known.includes(k) && v !== null && v !== '' && !(Array.isArray(v) && !v.length)));
  return Object.keys(more).length ? `${text}\nother: ${JSON.stringify(more)}` : text;
}

function inventory(o) {
  const all = [...(o.hotbar || []), ...(o.main || [])];
  const free = all.filter((s) => isAir(s.item)).map((s) => s.slot);
  const one = (v) => (Array.isArray(v) ? slots(v) : isAir(v?.item || v) ? '(empty)' : slots([{ item: v.item || v }]));
  const out = [`selected ${o.selected}; hotbar = slots 0-8`, slots(all), `free slots: ${ranges(free) || 'none'}`];
  if (o.armor) out.push(`-- armor\n${one(o.armor)}`);
  if (o.offhand && one(o.offhand) !== '(empty)') out.push(`-- offhand\n${one(o.offhand)}`);
  if (!isAir(o.carried)) out.push(`cursor: ${slots([{ item: o.carried }])}`);
  const sc = o.container || o.screen || o.open_container;
  if (sc && sc.open !== false) out.push(sc.slots ? screen(sc) : `container: ${JSON.stringify(sc)}`);
  return rest(out.join('\n'), o, ['selected', 'hotbar', 'main', 'armor', 'offhand', 'counts', 'carried', 'container', 'screen', 'open_container']);
}

/** Blocks of a grid: one line per id, runs along x. */
function grid(blocks) {
  const byId = new Map();
  for (const b of blocks) {
    const extra = Object.entries(b).filter(([k]) => k !== 'pos' && k !== 'id');
    const k = id(b.id) + (extra.length ? ` ${JSON.stringify(Object.fromEntries(extra))}` : '');
    if (!byId.has(k)) byId.set(k, new Map());
    const row = `${b.pos.y},${b.pos.z}`;
    if (!byId.get(k).has(row)) byId.get(k).set(row, []);
    byId.get(k).get(row).push(b.pos.x);
  }
  return [...byId].map(([k, rows]) => `${k}: ${[...rows].map(([row, xs]) => ranges(xs).split(',').map((r) => `${r},${row}`).join(' ')).join(' ')}`).join('\n');
}

function blocks(o) {
  if (o.mode === 'grid' && o.blocks) return rest(`grid x,y,z (not listed = air or not loaded)\n${grid(o.blocks)}`, o, ['mode', 'blocks']);
  if (o.mode === 'find' && o.found) return rest(`${o.block}: ${o.found.map((f) => `${p3(f.pos)} (${f.distance}m)`).join(' ') || 'none'}`, o, ['mode', 'block', 'found']);
  if (o.mode === 'counts' && o.counts) return rest(Object.entries(o.counts).map(([k, v]) => `${id(k)} ${v}`).join(', '), o, ['mode', 'counts']);
  if (o.mode === 'interesting' && o.interesting) {
    const by = new Map();
    for (const b of o.interesting) by.set(id(b.block), [...(by.get(id(b.block)) || []), p3(b.pos)]);
    return rest([...by].map(([k, v]) => `${k}: ${v.join(' ')}`).join('\n') || 'none', o, ['mode', 'interesting']);
  }
  return null;
}

/** ["a","b","c","d","e"] -> a|b|c|+2 */
const alt = (v) => (Array.isArray(v) ? v.slice(0, 3).map(id).join('|') + (v.length > 3 ? `|+${v.length - 3}` : '') : typeof v === 'string' ? id(v) : JSON.stringify(v)) || '-';
const RECIPE_KEYS = ['id', 'type', 'serializer', 'output', 'output_count', 'output_name', 'width', 'height', 'ingredients', 'grid', 'group', 'crafts'];
function recipe(r) {
  const type = r.type === 'minecraft:crafting' ? '' : ` [${id(r.type)}]`;
  const head = `${r.id}${type} -> ${id(r.output)}*${r.output_count ?? 1}${r.crafts ? ` (${r.crafts} possible)` : ''}`;
  let body = '';
  if (r.ingredients) {
    const cells = r.ingredients.map(alt);
    if (r.grid && r.width && cells.length === r.width * r.height) {
      const rows = [];
      for (let i = 0; i < cells.length; i += r.width) rows.push(cells.slice(i, i + r.width).join(' '));
      body = rows.join(' / ');
    } else {
      const n = new Map();
      for (const c of cells) if (c !== '-') n.set(c, (n.get(c) || 0) + 1);
      body = [...n].map(([c, k]) => (k > 1 ? `${k} ${c}` : c)).join(' + ');
    }
  }
  return rest(body ? `${head} = ${body}` : head, r, RECIPE_KEYS);
}
function plan(n, depth = 0) {
  const line = `${'  '.repeat(depth)}${n.need} ${id(n.item)} (have ${n.have}) ${n.status}${n.missing ? ` missing ${n.missing}` : ''}${n.recipe ? ` via ${n.recipe} x${n.crafts}` : ''}`;
  return [line, ...(n.ingredients || []).map((c) => plan(c, depth + 1))].join('\n');
}
function recipes(o, args) {
  if (o.plan) return rest(plan(o.plan), o, ['plan', 'inventory']);
  const list = Array.isArray(o) ? o : o.recipes;
  if (list) {
    const max = args.limit || 8;
    const more = list.length > max ? `\n+${list.length - max} more (use limit)` : '';
    return (list.slice(0, max).map(recipe).join('\n') || 'no recipe') + more;
  }
  return o.id && o.output ? recipe(o) : null;
}

function quest(q, full) {
  const tasks = (q.tasks || []).map((t, i) => {
    const pr = q.progress?.[i];
    const what = t.item === 'itemfilters:or' ? `${t.title || 'any of'} ${alt(t.items)}` : id(t.item || t.title || t.entity || t.type);
    const more = Object.fromEntries(Object.entries(t).filter(([k]) => !['type', 'item', 'title', 'count', 'items'].includes(k)));
    return `${t.type === 'item' ? '' : `${t.type}: `}${t.count > 1 ? `${t.count} ` : ''}${what}${pr ? ` ${pr.current}/${pr.max}` : ''}${full && Object.keys(more).length ? ` ${JSON.stringify(more)}` : ''}`;
  });
  if (!q.tasks) for (const t of q.progress || []) tasks.push(`${t.task} ${t.current}/${t.max}`); // summary: progress only
  const name = q.title || (q.progress?.[0]?.task ?? '');
  const flag = q.completed ? ' DONE' : q.started ? ' started' : '';
  const out = [`${q.id} ${name}${q.chapter ? ` [${q.chapter}]` : ''}${flag}${q.optional ? ' optional' : ''}: ${tasks.join(', ')}`];
  if (full) {
    if (q.description?.length) out.push(`  ${q.description.map(clean).join(' ')}`);
    if (q.deps?.length) out.push(`  needs quests: ${q.deps.join(' ')}`);
    if (q.rewards?.length) out.push(`  rewards: ${q.rewards.map((r) => id(r.item || r.type) + (r.count > 1 ? `*${r.count}` : '')).join(', ')}`);
  } else if (q.description?.length) out[0] += ' (has text: open by id)';
  return out.join('\n');
}
function quests(o, args) {
  if (o.id) return quest(o, true);
  if (o.chapter_stats) {
    const max = args.limit || 12;
    const sec = (t, l) => (l?.length ? `-- ${t} (${l.length})\n${l.slice(0, max).map((q) => quest(q)).join('\n')}${l.length > max ? `\n+${l.length - max} more (use limit)` : ''}` : '');
    return [`${o.done}/${o.quests} quests done, live ${o.live}`, o.chapter_stats.filter((c) => c.total).map((c) => `${c.title} ${c.done}/${c.total}`).join('; '), sec('in progress', o.in_progress), sec('next', o.next)].filter(Boolean).join('\n');
  }
  if (o.chapters) return `${o.count} quests\n${o.chapters.flatMap((c) => c.quests || []).map((q) => quest(q, o.count <= 3)).join('\n')}`;
  return null;
}

function result(type, r) {
  if (!r || typeof r !== 'object') return r === undefined ? '' : String(r);
  if (r.screen) return `opened ${r.block || ''}`;
  const { ok, ...x } = r;
  if (type === 'craft') return `${x.crafted}x -> ${id(x.output)}, have ${x.now_have}`;
  if (type === 'move_to' && x.pos) return `at ${p3(x.pos)}`;
  if (type === 'screenshot') return '';
  const s = JSON.stringify(x);
  return s === '{}' ? '' : cut(s, 300);
}

/** One line per step that failed or gave something worth reading; the others are only counted. */
export function steps(o, events) {
  const list = o.submitted;
  if (!Array.isArray(list)) return null;
  const end = new Map();
  for (const e of events || []) if (e.id !== undefined && e.status) end.set(e.id, e);
  const QUIET = new Set(['wait', 'look', 'select', 'ui_click', 'ui_type', 'ui_key', 'click_slot', 'close', 'open_inventory', 'use', 'use_on', 'equip']);
  const failed = []; const notes = []; const pending = []; let done = 0;
  list.forEach((t, i) => {
    const e = end.get(t.task) || (o.last_status?.id === t.task && o.last_status.status !== 'running' ? o.last_status : null);
    const name = `#${i + 1} ${t.type}`;
    if (t.ok === false || (t.error && t.task === undefined)) return failed.push(`${name}: ${t.error || t.reason || 'refused'}`);
    if (!e || !e.status || e.status === 'running') return pending.push(`${name} (task ${t.task})`);
    if (e.status !== 'done' || e.result?.ok === false) return failed.push(`${name}: ${e.reason || e.error || e.result?.error || result(t.type, e.result) || e.status}`);
    done++;
    const txt = QUIET.has(t.type) ? '' : result(t.type, e.result);
    if (txt) notes.push(`${name}: ${txt}`);
  });
  const out = [`${done}/${list.length} done${failed.length ? `, ${failed.length} FAILED` : ''}${pending.length ? `, ${pending.length} not finished` : ''}`];
  if (failed.length) out.push(...failed.map((f) => `FAILED ${f}`));
  if (pending.length) out.push(`waiting: ${pending.slice(0, 6).join(', ')}${pending.length > 6 ? ', ...' : ''}. Follow with pi_task.`);
  out.push(...notes);
  return out.join('\n');
}

function action(o) {
  const { task, type, queued, state, ok, status, result: r, reason, error, ...more } = o;
  const busy = state && (state.active || state.queued) ? ` | now: ${state.active || '-'} +${state.queued} queued` : '';
  if (status === 'done' && ok !== false && r?.ok !== false) {
    if (r?.screen) return `${r.block || ''} ${screen(r.screen)}${busy}`;
    return `${type} done${result(type, r) ? `: ${result(type, r)}` : ''}${busy}`;
  }
  const why = reason || error || r?.error || r?.reason || '';
  return `${type || 'action'} ${status || 'FAILED'}${why ? `: ${why}` : ''}${task !== undefined && status !== 'failed' ? ` (task ${task})` : ''}${r && !why ? ` ${result(type, r)}` : ''}${Object.keys(more).length ? ` ${JSON.stringify(more)}` : ''}${busy}`;
}

function state(o) {
  const { player: p, world: w, screen: s, task: t, raycast: r } = o;
  if (!p?.in_world) return null;
  const hand = isAir(p.main_hand) ? 'empty' : slots([{ item: p.main_hand }]);
  return [`at ${p3(p.pos)} ${id(p.dimension)}, health ${p.health}/${p.max_health}, food ${p.food}, xp ${p.xp_level}${p.in_water ? ', in water' : ''}${p.flying ? ', flying' : ''}${p.effects?.length ? `, effects ${JSON.stringify(p.effects)}` : ''}`,
    `hand (slot ${p.selected_slot}): ${hand}`,
    `day time ${w?.day_time % 24000}${w?.raining ? ', rain' : ''}, biome ${id(w?.biome)}`,
    `screen: ${s?.open ? `"${clean(s.title || '')}" ${s.menu_type || s.class || ''}` : 'none'}`,
    `task: ${t?.active || 'none'}, ${t?.queued ?? 0} queued`,
    r?.block ? `looking at ${id(r.block)} ${p3(r.pos)} ${r.face}` : ''].filter(Boolean).join('\n');
}

function events(o) {
  if (!o.events) return null;
  const lines = [];
  for (const e of o.events) {
    if (e.id !== undefined && !e.status) continue; // start of a task: its end says more
    const { seq, time, tick, type, id: tid, age, status, result: r, ...x } = e;
    if (tid !== undefined && status === 'done') { const t = result(type, r); if (t) lines.push(`${seq} ${type}: ${t}`); continue; }
    lines.push(`${seq} ${type}${status ? ` ${status}` : ''} ${cut(JSON.stringify({ ...x, ...(r ? { r: result(type, r) } : {}) }), 240)}`);
  }
  return `last ${o.last}\n${lines.join('\n') || 'nothing notable'}`;
}

function memory(o) {
  if (o.notes) {
    const n = Object.entries(o.notes).map(([k, v]) => `# ${k}${v.pos ? ` @${p3(v.pos)}` : ''} (${v.age || ''})\n${v.text}`).join('\n');
    return rest(n || 'no notes', o, ['notes']);
  }
  if (o.found) {
    return rest(o.found.map((c) => `${id(c.block)} ${p3(c.pos)}${c.dimension && c.dimension !== 'minecraft:overworld' ? ` ${c.dimension}` : ''} (${c.distance}m, free ${c.free}/${c.slots}, seen ${c.seen}): ${Object.entries(c.items || {}).map(([k, v]) => `${id(k)}*${v}`).join(', ')}`).join('\n') || 'not found', o, ['found', 'containers', 'note', 'total_items'])
      + (o.found.length ? '\n(contents as last seen)' : '');
  }
  return null;
}

function entities(o) {
  if (!o.entities) return null;
  return o.entities.map((e) => { const { id: i, type, distance, health, pos, name, hostile, ...x } = e; return `${i} ${id(type)}${hostile ? ' HOSTILE' : ''} ${p3(pos)} ${distance}m${health !== undefined ? ` hp ${health}` : ''}${Object.keys(x).length ? ` ${cut(JSON.stringify(x), 160)}` : ''}`; }).join('\n') || 'none';
}

const FORMAT = {
  pi_state: state, pi_inventory: inventory, pi_screen: screen, pi_blocks: blocks, pi_memory: memory, pi_events: events,
  pi_entities: entities, pi_quests: quests, pi_recipes: recipes,
  pi_task: (o) => (o.id !== undefined && o.status ? action({ ...o, task: o.id }) : o.active === '' && !o.queued ? 'idle, nothing queued' : null),
  pi_observe: (o) => (o.context ? `${o.context}` : null),
};

/** Text for the agent, or null to keep the JSON. Never throws: an unknown shape stays JSON. */
export function compact(tool, args, o) {
  if (!o || typeof o !== 'object') return null;
  try {
    if (tool === 'pi_do') return steps(o, o.events_seen);
    if (o.status !== undefined && o.type !== undefined && o.type !== 'minecraft:crafting' && (o.task !== undefined || o.state)) return action(o);
    if (o.ok === false) return null;
    return FORMAT[tool]?.(o, args) ?? null;
  } catch {
    return null;
  }
}
