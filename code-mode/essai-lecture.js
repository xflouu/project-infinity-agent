const s = await pi('pi_state');
const i = await pi('pi_inventory');
const sc = await pi('pi_screen');
const t = await pi('pi_task');
log('etat', s);
log('slots occupes', [...i.hotbar, ...i.main].filter((x) => x.item && x.item.id !== 'minecraft:air').length);
log('ecran ouvert', sc.open, sc.menu_type || sc.class || '');
log('taches', t);
