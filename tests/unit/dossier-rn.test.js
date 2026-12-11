// « Le dossier RN » : chaque pièce est sourcée, a un statut connu, et les données embarquées suivent data/dossier-rn/dossier.json.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { DOSSIER_RN } from '../../public/js/dossier-rn-data.js';
import { DRN_CATEGORIES, DRN_STATUTS, viewDossierRn, drnCompteurs, drnCarteAccueil, drnAnnees, drnPanneauAnnee } from '../../public/js/dossier-rn.js';

const brut = JSON.parse(readFileSync(new URL('../../data/dossier-rn/dossier.json', import.meta.url), 'utf8'));
const CATS = DRN_CATEGORIES.map(([id]) => id);

test('dossier RN : données embarquées à jour (node scripts/dossier-rn/generer.mjs)', () => {
  assert.equal(DOSSIER_RN.maj, brut.maj);
  assert.deepEqual(DOSSIER_RN.cartes.map((c) => c.id), brut.cartes.map((c) => c.id));
  assert.deepEqual(DOSSIER_RN.frise.map((c) => c.id), brut.frise.map((c) => c.id));
});

test('dossier RN : chaque pièce a une catégorie, un statut, une date et au moins une source lue', () => {
  const ids = new Set();
  for (const c of [...brut.cartes, ...brut.frise]) {
    assert.ok(!ids.has(c.id), `identifiant en double : ${c.id}`); ids.add(c.id);
    assert.match(String(c.date), /^\d{4}(-\d{2}){0,2}$/, c.id);
    assert.ok(c.faits && c.faits.length > 40, c.id);
    assert.ok(c.statut, c.id);
    assert.ok(c.sources.length >= 1, c.id);
    for (const s of c.sources) {
      assert.match(s.url, /^https:\/\//, c.id);
      assert.ok(s.passage && s.passage.length > 20, `passage lu manquant : ${c.id}`);
    }
  }
  for (const c of brut.cartes) {
    assert.ok(CATS.includes(c.categorie), c.id);
    assert.ok(DRN_STATUTS[c.type_statut], `${c.id} : ${c.type_statut}`);
    assert.ok(c.accroche, c.id);
  }
});

test('dossier RN : statut judiciaire cohérent (pas de « définitive » pour une affaire en appel ou une mise en examen)', () => {
  for (const c of brut.cartes) {
    if (c.type_statut === 'definitive') assert.match(c.statut, /définitiv/i, c.id);
    if (c.type_statut === 'examen') assert.match(c.statut, /présum/i, c.id);
    if (/pourvoi en cassation en cours|appel en cours|présumé/i.test(c.statut)) assert.notEqual(c.type_statut, 'definitive', c.id);
  }
});

test('dossier RN : la page s’affiche, filtre par catégorie et calcule ses compteurs', () => {
  const tout = viewDossierRn(DOSSIER_RN, new URLSearchParams());
  assert.equal((tout.match(/class="drn-card /g) || []).length, DOSSIER_RN.cartes.length);
  const mairies = viewDossierRn(DOSSIER_RN, new URLSearchParams('cat=mairies'));
  assert.equal((mairies.match(/class="drn-card /g) || []).length, DOSSIER_RN.cartes.filter((c) => c.categorie === 'mairies').length);
  const inconnu = viewDossierRn(DOSSIER_RN, new URLSearchParams('cat=<script>'));
  assert.ok(!inconnu.includes('<script>'));
  assert.equal(drnCompteurs(DOSSIER_RN).length, 4);
  assert.ok(drnCarteAccueil().includes('#/dossier-rn'));
  for (const c of DOSSIER_RN.cartes) assert.ok(tout.includes(`id="drn-${c.id}"`));
  assert.ok(!/<a [^>]*target="_blank"(?![^>]*noopener)/.test(tout), 'liens externes sans noopener');
});

test('dossier RN : frise interactive — chaque pièce et chaque jalon est rangé dans son année, sans style en ligne (CSP)', () => {
  const annees = drnAnnees(DOSSIER_RN);
  const total = annees.reduce((n, a) => n + a.items.length, 0);
  assert.equal(total, DOSSIER_RN.cartes.length + DOSSIER_RN.frise.length);
  assert.deepEqual(annees.map((a) => a.an), [...annees.map((a) => a.an)].sort());
  for (const a of annees) {
    for (const x of a.items) assert.equal(String(x.date).slice(0, 4), a.an);
    const html = drnPanneauAnnee(DOSSIER_RN, a.an);
    assert.equal((html.match(/class="drn-pop /g) || []).length, a.items.length);
  }
  const page = viewDossierRn(DOSSIER_RN, new URLSearchParams());
  assert.ok(!/\sstyle="/.test(page), 'attribut style interdit par la CSP');
  assert.equal((page.match(/data-drn-an="/g) || []).length, annees.length);
});
