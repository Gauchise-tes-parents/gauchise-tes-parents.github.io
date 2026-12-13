// Onglet « Votes » : constructeur (données ouvertes de l'Assemblée → fichiers du site) et affichage.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { construire, lireScrutin, votants, cohesion, accordGroupes, positionDuGroupe } from '../../scripts/votes/construire.mjs';
import { themeDe } from '../../scripts/votes/themes.mjs';
import { hemicycle, groupeA, vtDate } from '../../public/js/votes.js';

const v = (...ids) => ids.length === 1 ? { votant: { acteurRef: ids[0], parDelegation: 'false' } } : { votant: ids.map((a) => ({ acteurRef: a })) };
function scrutin(leg, num, date, groupes, extra = {}) {
  return { scrutin: { uid: `VTANR5L${leg}V${num}`, numero: String(num), legislature: String(leg), dateScrutin: date, typeVote: { codeTypeVote: extra.type || 'SPO' }, sort: { code: extra.sort || 'adopté' }, titre: extra.titre || "l'ensemble du projet de loi relatif à l'immigration", objet: { libelle: 'x', dossierLegislatif: null },
    syntheseVote: { decompte: { pour: '2', contre: '1', abstentions: '0', nonVotants: '0' } },
    ventilationVotes: { organe: { groupes: { groupe: groupes.map(([id, pos, pours, contres]) => ({ organeRef: id, nombreMembresGroupe: '2', vote: { positionMajoritaire: pos, decompteVoix: { pour: String(pours.length), contre: String(contres.length), abstentions: '0', nonVotants: '0' }, decompteNominatif: { pours: pours.length ? v(...pours) : null, contres: contres.length ? v(...contres) : null, abstentions: null, nonVotants: null } } })) } } } } };
}
function fixtures() {
  const dir = mkdtempSync(join(tmpdir(), 'gtp-votes-'));
  const ecr = (chemin, obj) => { mkdirSync(join(dir, chemin, '..'), { recursive: true }); writeFileSync(join(dir, chemin), JSON.stringify(obj)); };
  const org = (uid, leg, sigle, coul) => ecr(`amo/json/organe/${uid}.json`, { organe: { uid, codeType: 'GP', legislature: leg, libelleAbrev: sigle, libelleAbrege: sigle, libelle: `Groupe ${sigle}`, couleurAssociee: coul, viMoDe: { dateDebut: '2022-06-28', dateFin: null } } });
  org('PO1', '17', 'LFI-NFP', '#C00D0D'); org('PO2', '17', 'RN', '#313567'); org('PO3', '16', 'RE', '#61468F');
  const act = (uid, nom, mandats) => ecr(`amo/json/acteur/${uid}.json`, { acteur: { uid: { '#text': uid }, etatCivil: { ident: { civ: 'Mme', prenom: 'A', nom } }, mandats: { mandat: mandats } } });
  const ass = (leg, deb, fin = null) => ({ typeOrgane: 'ASSEMBLEE', legislature: leg, dateDebut: deb, dateFin: fin, election: { lieu: { departement: 'Nord', numDepartement: '59', numCirco: '1' } } });
  const gp = (leg, ref, deb, fin = null) => ({ typeOrgane: 'GP', legislature: leg, dateDebut: deb, dateFin: fin, organes: { organeRef: ref } });
  act('PA1', 'Alpha', [ass('17', '2024-07-07'), gp('17', 'PO1', '2024-07-18')]);
  act('PA2', 'Bravo', [ass('17', '2024-07-07'), gp('17', 'PO2', '2024-07-18'), { typeOrgane: 'BUREAU', legislature: '17', dateDebut: '2024-07-18', infosQualite: { codeQualite: 'Président' } }]);
  act('PA3', 'Charlie', [ass('17', '2024-07-07'), gp('17', 'PO2', '2024-07-18'), ass('16', '2022-06-19', '2024-06-09'), gp('16', 'PO3', '2022-06-28', '2024-06-09')]);
  ecr('s17/json/VTANR5L17V1.json', scrutin(17, 1, '2024-10-08', [['PO1', 'contre', [], ['PA1']], ['PO2', 'pour', ['PA3'], []]], { type: 'SPS' }));
  ecr('s17/json/VTANR5L17V2.json', scrutin(17, 2, '2025-03-01', [['PO1', 'pour', ['PA1'], []], ['PO2', 'pour', ['PA3'], []]], { titre: 'la motion de censure déposée en application de l\'article 49', type: 'MOC', sort: 'rejeté' }));
  ecr('s16/json/VTANR5L16V1.json', scrutin(16, 1, '2023-03-20', [['PO3', 'contre', [], ['PA3']]]));
  ecr('s16/json/VTANR5L16V0.json', scrutin(16, 0, '2021-01-01', [])); // avant juin 2022 : ignoré
  return dir;
}

test('votes : lecture d’un scrutin (formes variables : objet seul, liste, null)', () => {
  assert.deepEqual(votants(null), []);
  assert.deepEqual(votants({ votant: { acteurRef: 'PA9' } }), ['PA9']);
  assert.deepEqual(votants([null, { votant: [{ acteurRef: 'PA1' }, { acteurRef: 'PA2' }] }]), ['PA1', 'PA2']);
  const s = lireScrutin(scrutin(17, 5, '2025-01-01', [['PO1', 'pour', ['PA1', 'PA2'], []]], { type: 'SPS' }));
  assert.equal(s.type, 1); assert.equal(s.adopte, true); assert.deepEqual(s.groupes[0].nominatif.pour, ['PA1', 'PA2']);
  assert.equal(positionDuGroupe(0, 0, 0, 'pour'), 'nonVotant', 'motion de censure : groupe sans aucune voix');
  assert.equal(positionDuGroupe(3, 5, 0, 'pour'), 'contre');
  assert.equal(positionDuGroupe(4, 4, 0, 'contre'), 'contre');
  assert.equal(cohesion({ pour: 10, contre: 0, abstentions: 0 }), 1);
  assert.equal(cohesion({ pour: 5, contre: 5, abstentions: 0 }), 0.25);
  assert.deepEqual(accordGroupes([s, lireScrutin(scrutin(17, 6, '2025-01-02', [['PO1', 'pour', ['PA1'], []], ['PO2', 'contre', [], ['PA2']]]))], 'PO1', 'PO2'), { taux: 0, n: 1 });
});

test('votes : construction des fichiers du site à partir des données ouvertes', () => {
  const dir = fixtures();
  const sortie = join(dir, 'out');
  const r = construire({ s16: join(dir, 's16'), s17: join(dir, 's17'), amo: join(dir, 'amo'), sortie, maj: '2026-12-13' });
  assert.equal(r.deputes, 3);
  const meta = JSON.parse(readFileSync(join(sortie, 'meta.json'), 'utf8'));
  assert.equal(meta.legislatures['17'].nb, 2);
  assert.equal(meta.legislatures['16'].nb, 1, 'scrutin antérieur à juin 2022 ignoré');
  assert.deepEqual(Object.keys(meta.legislatures['17'].annees), ['2024', '2025']);
  assert.deepEqual(meta.groupes.filter((g) => g.leg === '17').map((g) => g.sigle), ['LFI-NFP', 'RN'], 'ordre gauche → droite');
  assert.deepEqual(meta.deputes.map((d) => d[2]), ['Alpha', 'Bravo', 'Charlie']);
  assert.ok(meta.deputes[1][4]['17'].president, 'présidence repérée');
  const an = JSON.parse(readFileSync(join(sortie, 'l17', '2025.json'), 'utf8'));
  assert.equal(an[0][0], 2); assert.equal(an[0][2], 2); assert.equal(an[0][3], 0); assert.equal(an[0][9], 'censure');
  const n = JSON.parse(readFileSync(join(sortie, 'l17', 'n', '0.json'), 'utf8'));
  assert.deepEqual(n['1'], [[2], [0], [], []]); // Charlie pour, Alpha contre
  const charlie = JSON.parse(readFileSync(join(sortie, 'd', 'PA3.json'), 'utf8'));
  assert.equal(charlie.positions['17'], 'PP');
  assert.equal(charlie.positions['16'], 'C');
  const st = JSON.parse(readFileSync(join(sortie, 'l17', 'stats.json'), 'utf8'));
  assert.deepEqual(st.deputes['2'].slice(0, 3), [2, 2, 100]); // Charlie : 2 votes sur 2, toujours avec son groupe
  assert.equal(st.deputes['0'][2], 100);
  assert.ok(!existsSync(join(sortie, 'l16', '2021.json')));
});

test('votes : thèmes, hémicycle et dates', () => {
  assert.equal(themeDe("l'ensemble du projet de loi pour contrôler l'immigration, améliorer l'intégration"), 'immigration');
  assert.equal(themeDe('la motion de censure déposée en application de l\'article 49, alinéa 3'), 'censure');
  assert.equal(themeDe("l'amendement n° 12 à l'article 3 du projet de loi de finances pour 2026"), 'budget');
  assert.equal(themeDe('la proposition de loi visant à abroger les zones à faibles émissions-mobilités'), 'ecologie');
  assert.equal(themeDe('un texte sans mot connu'), 'autre');
  for (const n of [1, 12, 289, 577]) {
    const h = hemicycle(n);
    assert.equal(h.length, n);
    assert.ok(h.every((s) => s.x >= 0 && s.x <= 200 && s.y >= 0 && s.y <= 104));
  }
  const h = hemicycle(577);
  assert.ok(h[0].x < h[576].x, 'de la gauche vers la droite');
  assert.equal(vtDate('2026-12-13'), '13 déc. 2026');
  const d = ['PA1', 'A', 'B', 'M.', { 17: { debut: '2024-07-07', fin: null, groupes: [[0, '2024-07-18', '2025-01-01'], [1, '2025-01-02', null]] } }];
  assert.equal(groupeA(d, '17', '2024-12-01'), 0);
  assert.equal(groupeA(d, '17', '2026-01-01'), 1);
  assert.equal(groupeA(d, '16', '2023-01-01'), -1);
});

test('votes : jamais préchargés hors ligne, publication non bloquante', () => {
  assert.match(readFileSync(new URL('../../server/kbexport.js', import.meta.url), 'utf8'), /name !== 'votes'/);
  const wf = readFileSync(new URL('../../.github/workflows/pages.yml', import.meta.url), 'utf8');
  assert.match(wf, /scripts\/votes\/telecharger\.sh/);
  assert.match(wf, /continue-on-error: true\n\s+run: bash scripts\/votes\/telecharger\.sh/);
});

test('cohérence : même règle pour tous (attendu, abstention, nuance, censure exclue, groupes fusionnés)', async () => {
  const { coherence } = await import('../../scripts/votes/construire.mjs');
  const { vtVerdict } = await import('../../public/js/votes.js');
  const groupes = [{ leg: '17', sigle: 'A', debut: '2024-07-18' }, { leg: '17', sigle: 'B', debut: '2024-07-18' }, { leg: '17', sigle: 'B', debut: '2025-09-05' }];
  // ligne : [num, date, type, adopte, titre, dossier, pour, contre, abst, theme, [[gi, pos, …]]]
  const L = new Map([
    [1, [1, '2025-01-01', 1, 1, 'texte 1', null, 0, 0, 0, 'budget', [[0, 0], [1, 1]]]],
    [2, [2, '2025-02-01', 0, 1, 'texte 2', null, 0, 0, 0, 'budget', [[0, 2], [1, 0]]]],
    [3, [3, '2025-03-01', 2, 0, 'motion de censure', null, 0, 0, 0, 'censure', [[0, 0], [1, 0]]]],
    [4, [4, '2025-10-01', 0, 1, 'texte 4', null, 0, 0, 0, 'budget', [[0, 0], [2, 0]]]],
  ]);
  const source = { familles: [{ famille: 'x', nom: 'X', groupes: ['A', 'B'], programmes: [], engagements: [
    { id: 'e1', theme: 'budget', engagement: 'e', programme: 'p1', citation: 'c', scrutins: [
      { leg: '17', num: 1, attendu: 'pour', lien: 'l' }, { leg: '17', num: 2, attendu: 'pour', lien: 'l' }, { leg: '17', num: 3, attendu: 'pour', lien: 'l' },
      { leg: '17', num: 4, attendu: 'pour', lien: 'l', nuance: 'texte mêlé' }] }] }] };
  const r = coherence(source, groupes, { 17: L });
  assert.deepEqual([r.scores[0].coherent, r.scores[0].abstention, r.scores[0].horsCalcul, r.scores[0].score], [1, 1, 1, 75]);
  assert.deepEqual([r.scores[2].coherent, r.scores[2].incoherent, r.scores[2].horsCalcul, r.scores[2].score], [1, 1, 1, 50]);
  assert.deepEqual(r.scores[2].membres.sort(), [1, 2], 'deux identifiants du même groupe fusionnés');
  assert.equal(r.scores[1], undefined);
  assert.equal(r.familles[0].engagements[0].scrutins.length, 3, 'motion de censure exclue hors engagement « censure »');
  assert.equal(vtVerdict(0, 'pour'), 'coherent'); assert.equal(vtVerdict(1, 'pour'), 'incoherent');
  assert.equal(vtVerdict(2, 'contre'), 'abstention'); assert.equal(vtVerdict(-1, 'pour'), 'absent'); assert.equal(vtVerdict(0, 'pour', 'x'), 'nuance');
});

test('posture : opposition déclarée contre votes réels (même règle pour tous, dans les deux sens)', async () => {
  const { postureOpposition, estTexteGouvernement } = await import('../../scripts/votes/construire.mjs');
  const groupes = [{ leg: '17', sigle: 'EPR' }, { leg: '17', sigle: 'RN' }, { leg: '17', sigle: 'LFI-NFP' }, { leg: '17', sigle: 'DR' }];
  const conf = { macronie: { 17: ['EPR'] }, opposition: { 17: { groupes: ['RN', 'LFI-NFP', 'DR'] } }, exceptions: [{ sigle: 'DR', leg: '17', depuis: '2024-09-21', note: 'au gouvernement' }] };
  // [num, date, type, adopte, titre, dossier, pour, contre, abst, theme, groupes[[gi,pos,pour,contre,abst,nv,membres]], requis]
  const T = "l'ensemble du projet de loi de finances pour 2025";
  const L = new Map([
    [1, [1, '2024-10-01', 1, 1, T, null, 300, 200, 60, 'budget', [[0, 0, 160, 0, 0, 0, 160], [1, 2, 0, 0, 60, 0, 120], [2, 1, 0, 70, 0, 0, 70], [3, 0, 40, 0, 0, 0, 45]], 0]],
    [2, [2, '2024-12-01', 2, 0, 'la motion de censure', null, 250, 0, 0, 'censure', [[0, 3, 0, 0, 0, 0, 160], [1, 3, 0, 0, 0, 0, 120], [2, 0, 70, 0, 0, 0, 70], [3, 3, 0, 0, 0, 0, 45]], 289]],
    [3, [3, '2024-12-02', 0, 1, "l'amendement n° 4", null, 1, 0, 0, 'autre', [[1, 0, 1, 0, 0, 0, 120]], 0]],
  ]);
  const scores = {};
  const r = postureOpposition(conf, groupes, { 17: L }, scores);
  assert.equal(r['17'].length, 2, 'seuls les textes importants et les censures comptent');
  assert.ok(estTexteGouvernement(L.get(1)) && !estTexteGouvernement(L.get(3)));
  assert.deepEqual(r['17'][0].verdicts[1], ['abstention', 0.5], 'abstention non décisive : 300-0 contre 200+60');
  assert.deepEqual(r['17'][0].verdicts[2], ['oppose', 1]);
  assert.deepEqual(r['17'][1].verdicts[1], ['sauve', 0], 'avec ses 120 voix la censure passait (250 + 120 ≥ 289)');
  assert.deepEqual(r['17'][1].verdicts[2], ['censure', 1]);
  assert.deepEqual(r['17'][0].verdicts[0], ['soutien-camp', 1]);
  assert.deepEqual(r['17'][1].verdicts[0], ['pas-censure-camp', 1]);
  assert.deepEqual(r['17'][1].verdicts[3], ['pas-censure-camp', 1], 'DR entrée au gouvernement : jugée comme le camp gouvernemental');
  assert.equal(scores[3].exception, 'au gouvernement');
  assert.deepEqual([scores[1].posture.points, scores[1].posture.items, scores[1].posture.decisifs], [0.5, 2, 1]);
  // abstention décisive : sans elle (votée contre), le texte tombait
  const L2 = new Map([[1, [1, '2025-01-01', 1, 1, T, null, 250, 200, 60, 'budget', [[0, 0, 200, 0, 0, 0, 200], [1, 2, 0, 0, 60, 0, 120]], 0]]]);
  assert.deepEqual(postureOpposition(conf, groupes, { 17: L2 }, {})['17'][0].verdicts[1], ['abstention-decisive', 0]);
});

test('titres lisibles : le texte d’abord, l’amendement en détail', async () => {
  const { vtDecrire } = await import('../../public/js/votes.js');
  let d = vtDecrire("l'amendement n° 3539 du Gouvernement à l'article 27 duodecies (examen prioritaire) du projet de loi de finances pour 2026 (nouvelle lecture).", null, 0);
  assert.equal(d.sujet, 'Projet de loi de finances pour 2026');
  assert.equal(d.nature, 'Amendement n° 3539 du Gouvernement · article 27 duodecies');
  assert.equal(d.lecture, 'nouvelle lecture');
  assert.match(d.officiel, /^L'amendement n° 3539/);
  d = vtDecrire("l'ensemble du projet de loi visant la relance et la décentralisation du logement (première lecture).", 'La relance et la décentralisation du logement', 1);
  assert.equal(d.sujet, 'La relance et la décentralisation du logement');
  assert.equal(d.nature, 'Vote final sur le texte');
  d = vtDecrire("la motion de censure déposée en application de l'article 49, alinéa 3, de la Constitution par M. Bertrand Pancher et 90 membres de l'Assemblée.", null, 2);
  assert.equal(d.sujet, 'Motion de censure après un 49.3');
  assert.match(d.nature, /^Déposée par Bertrand Pancher/);
  assert.match(d.explication, /renversé/);
  d = vtDecrire("l'article 3 du projet de loi portant mesures d'urgence pour la protection du pouvoir d'achat (première lecture).", null, 0);
  assert.equal(d.nature, 'Article 3');
  d = vtDecrire("les crédits de la mission Justice à l'article 27 et État B de la seconde partie du projet de loi de finances pour 2023 (première lecture).", null, 0);
  assert.equal(d.nature, 'Budget de la mission « Justice »');
  d = vtDecrire("le sous-amendement n° 1146 de M. Ruffin à l'amendement n°3 de M. Pradié après l'article 5 du projet de loi pour contrôler l'immigration (première lecture).", null, 0);
  assert.equal(d.nature, 'Sous-amendement n° 1146 de M. Ruffin · article 5');
});

test('textes : les scrutins sont regroupés par loi, vote final mis en avant', async () => {
  const { regrouperTextes } = await import('../../scripts/votes/construire.mjs');
  const L = (num, date, titre, type = 0, theme = 'budget') => [num, date, type, 1, titre, null, 10, 5, 0, theme, []];
  const t = regrouperTextes([
    L(1, '2025-01-01', "l'amendement n° 3 de M. X à l'article 2 du projet de loi de finances pour 2026 (première lecture)."),
    L(2, '2025-01-02', "l'article 2 du projet de loi de finances pour 2026 (première lecture)."),
    L(3, '2025-01-03', "l'ensemble du projet de loi de finances pour 2026 (première lecture).", 1),
    L(4, '2025-02-01', "la motion de censure déposée en application de l'article 49, alinéa 3, de la Constitution par M. Y et 50 membres.", 2, 'censure'),
    L(5, '2025-02-02', "la motion de censure déposée en application de l'article 49, alinéa 3, de la Constitution par Mme Z et 60 membres.", 2, 'censure'),
    L(6, '2025-03-01', "l'amendement n° 1 de Mme W à l'article premier de la proposition de loi visant à protéger les forêts (première lecture).", 0, 'ecologie'),
  ]);
  const plf = t.find((x) => x.sujet === 'Projet de loi de finances pour 2026');
  assert.deepEqual([plf.nb, plf.cles, plf.cleEstFinale, plf.theme], [3, [3], true, 'budget']);
  assert.equal(t.filter((x) => x.theme === 'censure').length, 2, 'chaque motion de censure est un « texte » distinct');
  const foret = t.find((x) => /forêts/.test(x.sujet));
  assert.equal(foret.cleEstFinale, false);
  assert.equal(t[0].fin, '2025-03-01', 'les plus récents d’abord');
});
