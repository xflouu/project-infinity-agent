const at = async () => (await pi('pi_state')).player.pos;
const a = await at();
await pi('pi_move', { x: a.x + 2, y: a.y, z: a.z, range: 0.6 });
log('aller', await at());
await pi('pi_move', { x: a.x, y: a.y, z: a.z, range: 0.6 });
log('retour', await at());
