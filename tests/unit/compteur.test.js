// Compteur d'utilisation anonyme : serveur (worker-direct, objet durable simulé) et affichage (public/js/compteur.js).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createHandler } from '../../worker-direct/src/handler.js';
import { Compteur, lireComptage, totauxPublics, totauxVides, PLAFOND_PAR_MINUTE } from '../../worker-direct/src/compteur.js';
import { cptPlateforme, cptLigneHtml, cptNettoyer, cptActif } from '../../public/js/compteur.js';

const ORIGINE = 'https://gauchise-tes-parents.github.io';

function fauxEnv() {
  const donnees = new Map();
  const objet = new Compteur({ storage: { get: async (k) => structuredClone(donnees.get(k)), put: async (k, v) => { donnees.set(k, structuredClone(v)); } } });
  return { donnees, env: { ALLOWED_ORIGINS: `${ORIGINE},https://localhost,capacitor://localhost`, COMPTEUR: { idFromName: (n) => n, get: () => ({ fetch: (u, init) => objet.fetch(new Request(u, init)) }) } } };
}
const poster = (handle, env, corps, origine = ORIGINE) => handle(new Request('https://w.example/compteur', { method: 'POST', headers: { origin: origine, 'content-type': 'text/plain' }, body: corps }), env);

test('compteur : compte les ouvertures et les nouveaux appareils par plateforme, ne garde que des totaux', async () => {
  const { env, donnees } = fauxEnv();
  const handle = createHandler();
  let r = await poster(handle, env, JSON.stringify({ plateforme: 'web', nouveau: true }));
  assert.equal(r.status, 200);
  assert.equal(r.headers.get('access-control-allow-origin'), ORIGINE);
  await poster(handle, env, JSON.stringify({ plateforme: 'web', nouveau: false }));
  await poster(handle, env, JSON.stringify({ plateforme: 'android', nouveau: true }), 'https://localhost');
  r = await poster(handle, env, JSON.stringify({ plateforme: 'ios', nouveau: true }), 'capacitor://localhost');
  const t = await r.json();
  assert.deepEqual(t.personnes, { web: 1, android: 1, ios: 1, total: 3 });
  assert.deepEqual(t.ouvertures, { web: 2, android: 1, ios: 1, total: 4 });
  // stockage : un seul enregistrement de totaux, aucune trace d'appareil, d'adresse ou d'heure de visite
  assert.deepEqual([...donnees.keys()], ['totaux']);
  assert.deepEqual(Object.keys(donnees.get('totaux')).sort(), ['depuis', 'ouvertures', 'personnes']);
  const g = await handle(new Request('https://w.example/compteur', { headers: { origin: ORIGINE } }), env);
  assert.equal(g.status, 200);
  assert.match(g.headers.get('cache-control'), /max-age=60/);
  assert.equal((await g.json()).ouvertures.total, 4);
});

test('compteur : refuse les comptages invalides ou venus d’un autre site, plafonne les rafales', async () => {
  const { env } = fauxEnv();
  const handle = createHandler();
  assert.equal((await poster(handle, env, JSON.stringify({ plateforme: 'web', nouveau: true }), 'https://autre.example')).status, 403);
  assert.equal((await poster(handle, env, '{"plateforme":"windows","nouveau":true}')).status, 400);
  assert.equal((await poster(handle, env, 'x'.repeat(500))).status, 400);
  assert.equal(lireComptage('{"plateforme":"web","nouveau":"oui"}'), null);
  for (let i = 0; i < PLAFOND_PAR_MINUTE; i += 1) await poster(handle, env, '{"plateforme":"web","nouveau":false}');
  assert.equal((await poster(handle, env, '{"plateforme":"web","nouveau":false}')).status, 429);
  assert.equal((await (await handle(new Request('https://w.example/compteur'), env)).json()).ouvertures.total, PLAFOND_PAR_MINUTE);
  // sans objet durable configuré, le site masque simplement le compteur
  assert.equal((await handle(new Request('https://w.example/compteur'), { ALLOWED_ORIGINS: ORIGINE })).status, 503);
});

test('compteur : configuration du Worker (objet durable SQLite, offre gratuite)', () => {
  const toml = readFileSync(new URL('../../worker-direct/wrangler.toml', import.meta.url), 'utf8');
  assert.match(toml, /name = "COMPTEUR"/);
  assert.match(toml, /new_sqlite_classes = \["Compteur"\]/);
  assert.match(readFileSync(new URL('../../worker-direct/src/index.js', import.meta.url), 'utf8'), /export \{ Compteur \}/);
});

test('compteur : affichage sur l’accueil (plateformes, pluriels, valeurs sûres)', () => {
  assert.equal(cptPlateforme({}), 'web');
  assert.equal(cptPlateforme({ Capacitor: { isNativePlatform: () => true, getPlatform: () => 'android' } }), 'android');
  assert.equal(cptPlateforme({ Capacitor: { isNativePlatform: () => true, getPlatform: () => 'ios' } }), 'ios');
  assert.equal(cptPlateforme({ Capacitor: { isNativePlatform: () => false, getPlatform: () => 'web' } }), 'web');
  assert.equal(cptLigneHtml(null), '');
  assert.equal(cptLigneHtml(totauxPublics(totauxVides())), '');
  const html = cptLigneHtml({ personnes: { web: 12480, total: 12480 }, ouvertures: { web: 31201, total: 31201 }, depuis: '2026-12-13' });
  assert.match(html, /12 480<\/span> <span class="cpt-texte">personnes ont déjà gauchisé leur repas/);
  assert.match(html, /31 201 visites sur le site/);
  assert.match(html, /depuis le 13\/12\/2026/);
  assert.match(cptLigneHtml({ personnes: { web: 1, total: 1 }, ouvertures: { web: 1, total: 1 } }), /personne a déjà gauchisé son repas/);
  assert.equal(cptNettoyer({ personnes: { total: '<script>' }, ouvertures: { total: 5 }, depuis: '<b>' }).depuis, null);
  assert.ok(!/<script>/.test(cptLigneHtml({ personnes: { total: '<script>' }, ouvertures: { total: 5 } })));
});

test('compteur : site web seulement — jamais dans l’appli Android ou iPhone', () => {
  assert.equal(cptActif({}), true);
  assert.equal(cptActif({ GTP_CONFIG: { app: true } }), false);
  assert.equal(cptActif({ Capacitor: { isNativePlatform: () => true, getPlatform: () => 'android' } }), false);
  assert.equal(cptActif({ Capacitor: { isNativePlatform: () => true, getPlatform: () => 'ios' } }), false);
  const app = readFileSync(new URL('../../public/js/app.js', import.meta.url), 'utf8');
  assert.match(app, /if \(!base \|\| compteur\.fait \|\| !cptActif\(\)\) return;/);
  const boutiques = readFileSync(new URL('../../mobile/store/FICHES-BOUTIQUES.md', import.meta.url), 'utf8');
  assert.match(boutiques, /données utilisateur \? \*\*Non\.\*\*/);
});
