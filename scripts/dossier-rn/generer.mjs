// Génère public/js/dossier-rn-data.js à partir de data/dossier-rn/dossier.json (le dossier complet, avec les passages
// des sources, reste dans data/ comme trace de vérification ; l'application n'embarque que ce qu'elle affiche).
// Usage : node scripts/dossier-rn/generer.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const d = JSON.parse(readFileSync(join(ROOT, 'data', 'dossier-rn', 'dossier.json'), 'utf8'));
const src = (s) => ({ titre: s.titre, organisme: s.organisme, date: s.date, url: s.url });
const out = {
  maj: d.maj,
  cartes: d.cartes.map((c) => ({ id: c.id, categorie: c.categorie, accroche: c.accroche, titre: c.titre, qui: c.qui, lieu: c.lieu, date: c.date, statut: c.statut, type_statut: c.type_statut, faits: c.faits, chiffre: c.chiffre || null, sources: c.sources.map(src) })),
  frise: d.frise.map((c) => ({ id: c.id, titre: c.titre, date: c.date, statut: c.statut, faits: c.faits, sources: c.sources.map(src) })),
};
writeFileSync(join(ROOT, 'public', 'js', 'dossier-rn-data.js'), `// Généré par scripts/dossier-rn/generer.mjs à partir de data/dossier-rn/dossier.json — ne pas modifier à la main.\nexport const DOSSIER_RN = ${JSON.stringify(out, null, 1)};\n`);
console.log(`Dossier RN : ${out.cartes.length} cartes, ${out.frise.length} jalons de frise.`);
