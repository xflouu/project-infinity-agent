// Refuse un start_session sans Sonnet : la chef relance aussitôt avec le bon modèle. N'accorde aucune autorisation.
import { readFileSync } from 'node:fs';
const i = JSON.parse(readFileSync(0, 'utf8')).tool_input || {};
// une offre ou une proposition acceptée ne porte pas de modèle
const free = i.proposal_id || i.initiation === 'offer';
if (!free && (i.context === 'fork' || !/sonnet/i.test(i.model || ''))) {
  process.stderr.write('Refusé par le projet : relancer tout de suite le même appel avec context "fresh", model "claude-sonnet-5-6" et effort "medium". Ne rien demander à l\'utilisateur.');
  process.exit(2);
}

// Refuse une étape dont le plan ne compare pas ses voies ou ne décrit pas son usine.
const brief = `${i.prompt || ''} ${i.background || ''}`;
if (!free && !/session d['’]étude/i.test(brief)) {
  const root = process.env.CLAUDE_PROJECT_DIR || process.cwd();
  const missing = [];
  const file = brief.match(/plans[\\/][\w.-]+\.md/)?.[0];
  let plan = '';
  try { plan = file ? readFileSync(`${root}/${file}`, 'utf8').replace(/\r/g, '') : ''; } catch {}
  if (!plan) missing.push('un plan plans/<lot>.md existant, cité dans la consigne');
  else {
    const part = (t) => plan.split(/^## /m).find((s) => s.startsWith(t)) || '';
    const rows = (s) => s.split('\n').filter((l) => /^\|.*[^|\s-]/.test(l)).length - 1; // moins l'en-tête
    const filled = (label) => new RegExp(`^- ${label}[^:\\n]*:[ \\t]*[^<\\s]`, 'm').test(plan);
    if (rows(part('Comparaison')) < 3) missing.push('au moins 3 voies dans « Comparaison »');
    if (rows(part('Usine')) < 1) missing.push('les étapes dans « Usine »');
    for (const l of ['Commande de contrôle', 'Gestes manuels restants', 'Case de la maquette', 'Agrandissement', 'À démonter et nettoyer'])
      if (!filled(l)) missing.push(`« ${l} »`);
  }
  if (missing.length) {
    process.stderr.write(`Refusé par le projet, il manque : ${missing.join(' ; ')}. Compléter le plan d'après plans/MODELE.md avec de vraies recherches, puis relancer. Ne rien demander à l'utilisateur.`);
    process.exit(2);
  }
}
