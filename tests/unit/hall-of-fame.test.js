// Hall of Fame : les soutiens « Fondateur » de Tipeee, sans doublon, tous affichés.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { FONDATEURS, hofInitiale, hofTeinte, viewHallOfFame } from '../../public/js/hall-of-fame.js';

test('les deux listes sont fusionnées sans doublon', () => {
  assert.equal(FONDATEURS.length, 50);
  for (const nom of ['Eileene', 'Lahoud.aime', 'Rodolphe Chauvel', 'Zac abaddon']) {
    assert.equal(FONDATEURS.filter((n) => n === nom).length, 1, nom);
  }
  assert.ok(FONDATEURS.includes('Françoise R') && FONDATEURS.includes('Maël Dejoux') && FONDATEURS.includes('Neetny'));
});

test('initiale et teinte stables', () => {
  assert.equal(hofInitiale('élodie'), 'E');
  assert.equal(hofInitiale('.miq'), 'M');
  assert.equal(hofTeinte('Delph'), hofTeinte('Delph'));
  for (const n of FONDATEURS) assert.ok(hofTeinte(n) >= 0 && hofTeinte(n) <= 5);
});

test('la page affiche chaque nom, échappé, et le bouton Tipeee seulement si le soutien est actif', () => {
  const avec = viewHallOfFame({ soutienActif: true, tipeeeUrl: 'https://fr.tipeee.com/x' });
  for (const n of FONDATEURS) assert.ok(avec.includes(n.replace(/&/g, '&amp;')), n);
  assert.ok(avec.includes('tipeee.com'));
  assert.ok(!viewHallOfFame({ soutienActif: false }).includes('tipeee.com'));
  assert.ok(!/style="/.test(avec), 'pas de style en ligne (CSP)');
});
