// Fenêtre « Soutenir le projet » : au plus une fois par semaine calendaire, jamais là où le soutien est masqué.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spSemaine, spAProposer, spHtml } from '../../public/js/soutien-popup.js';
import { TIPEEE_URL } from '../../public/js/taxonomy.js';

test('semaine calendaire : du lundi au dimanche', () => {
  assert.equal(spSemaine(new Date(2026, 11, 14)), '2026-12-14'); // lundi
  assert.equal(spSemaine(new Date(2026, 11, 19, 23, 59)), '2026-12-14'); // samedi soir
  assert.equal(spSemaine(new Date(2026, 11, 20)), '2026-12-14'); // dimanche
  assert.equal(spSemaine(new Date(2026, 11, 21)), '2026-12-21'); // lundi suivant
  assert.equal(spSemaine(new Date(2027, 0, 1)), '2026-12-28'); // changement d'année
});

test('au plus une fois par semaine ; jamais sans soutien actif ni dans un navigateur automatisé', () => {
  const lundi = new Date(2026, 11, 14, 9);
  assert.equal(spAProposer({ derniere: null, maintenant: lundi }), true); // jamais vue (y compris anciens utilisateurs)
  assert.equal(spAProposer({ derniere: '2026-12-14', maintenant: new Date(2026, 11, 19) }), false); // même semaine
  assert.equal(spAProposer({ derniere: '2026-12-14', maintenant: new Date(2026, 11, 21) }), true); // lundi suivant
  assert.equal(spAProposer({ derniere: null, maintenant: lundi, soutienActif: false }), false); // applis des boutiques
  assert.equal(spAProposer({ derniere: null, maintenant: lundi, automatise: true }), false);
});

test('contenu : prix libre vers Tipeee, accès gratuit garanti, fermeture possible', () => {
  const html = spHtml();
  assert.match(html, /role="dialog" aria-modal="true"/);
  assert.ok(html.includes(`href="${TIPEEE_URL}"`));
  assert.match(html, /target="_blank" rel="noopener noreferrer"/);
  assert.match(html, /prix libre/i);
  assert.match(html, /accès complet à toute l’application, gratuitement/);
  assert.match(html, /Continuer gratuitement/);
  assert.ok(!/\sstyle="/.test(html), 'attribut style interdit par la CSP');
  assert.ok(!/data-tipeee/.test(html), 'ne doit pas fausser le décompte des liens Tipeee de l’interface');
});
