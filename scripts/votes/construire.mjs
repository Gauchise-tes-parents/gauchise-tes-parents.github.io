// Onglet « Votes » : transforme les données ouvertes de l'Assemblée nationale (scrutins des 16e et 17e législatures,
// acteurs et organes) en petits fichiers JSON chargés à la demande par le site.
// Usage : node scripts/votes/construire.mjs <dossier-scrutins-16> <dossier-scrutins-17> <dossier-amo> <sortie>
//   (dossiers issus des archives officielles décompressées : …/json/*.json ; voir scripts/votes/telecharger.sh)
// Sortie :
//   meta.json            groupes, députés (index), législatures, thèmes, date de mise à jour
//   l16/annees.json …    liste des années disponibles ; l16/2023.json : scrutins de l'année (positions des groupes)
//   l16/n/<k>.json       votes nominatifs par paquets de 250 scrutins (indices de députés)
//   l16/stats.json       accords entre groupes, cohésion, participation, statistiques par député
//   d/<PAxxx>.json       tous les votes d'un député (une lettre par scrutin)
import { readFileSync, readdirSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { THEMES, themeDe, normaliser } from './themes.mjs';
import { vtDecrire } from '../../public/js/votes.js';

export const DEBUT = '2022-06-22'; // ouverture de la 16e législature
export const PAQUET = 250;
const TYPES = { SPO: 0, SPS: 1, MOC: 2, SSG: 3 }; // ordinaire, solennel, motion de censure, scrutin sur une déclaration
// ordre de l'hémicycle, de la gauche vers la droite (sigles officiels) ; NI à la fin
const ORDRE = ['GDR-NUPES', 'GDR', 'LFI-NUPES', 'LFI-NFP', 'ECOLO', 'ECOS', 'SOC', 'SOC-A', 'LIOT', 'DEM', 'RE', 'EPR', 'HOR', 'LR', 'DR', 'AD', 'UDR', 'RN', 'NI'];
// lettres des positions individuelles dans les fichiers des députés
export const LETTRES = { pour: 'P', contre: 'C', abstention: 'A', nonVotant: 'N', absent: '.', horsMandat: ' ' };

const liste = (x) => (Array.isArray(x) ? x : x == null ? [] : [x]);
const lireJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
const fichiers = (d) => (existsSync(d) ? readdirSync(d).filter((n) => n.endsWith('.json')).map((n) => join(d, n)) : []);

/** Votants d'une rubrique (« pours », « contres »…) : la forme varie (objet, liste, null). */
export function votants(rubrique) {
  const out = [];
  for (const r of liste(rubrique)) for (const v of liste(r?.votant)) if (v?.acteurRef) out.push(v.acteurRef);
  return out;
}

/** Position d'un groupe recalculée d'après les voix exprimées : la « position majoritaire » publiée vaut « pour »
 *  même pour un groupe dont aucun membre n'a voté une motion de censure. Aucune voix → 'nonVotant' (pas de position). */
export function positionDuGroupe(pour, contre, abst, publiee) {
  const max = Math.max(pour, contre, abst);
  if (max === 0) return 'nonVotant';
  const ex = [['pour', pour], ['contre', contre], ['abstention', abst]].filter(([, n]) => n === max).map(([p]) => p);
  return ex.includes(publiee) ? publiee : ex[0];
}

/** Un scrutin brut → forme compacte (sans les noms). */
export function lireScrutin(brut) {
  const s = brut.scrutin || brut;
  const groupes = [];
  for (const g of liste(s.ventilationVotes?.organe?.groupes?.groupe)) {
    const d = g.vote?.decompteVoix || {};
    const n = g.vote?.decompteNominatif || {};
    groupes.push({
      id: g.organeRef,
      membres: Number(g.nombreMembresGroupe) || 0,
      position: positionDuGroupe(Number(d.pour) || 0, Number(d.contre) || 0, Number(d.abstentions) || 0, g.vote?.positionMajoritaire),
      pour: Number(d.pour) || 0, contre: Number(d.contre) || 0, abstentions: Number(d.abstentions) || 0,
      nonVotants: (Number(d.nonVotants) || 0) + (Number(d.nonVotantsVolontaires) || 0),
      nominatif: { pour: votants(n.pours), contre: votants(n.contres), abstention: votants(n.abstentions), nonVotant: [...votants(n.nonVotants), ...votants(n.nonVotantsVolontaires)] },
    });
  }
  const dec = s.syntheseVote?.decompte || {};
  return {
    legislature: String(s.legislature), numero: Number(s.numero), date: s.dateScrutin,
    type: TYPES[s.typeVote?.codeTypeVote] ?? 0,
    adopte: /adopt/i.test(s.sort?.code || ''),
    titre: String(s.titre || s.objet?.libelle || '').replace(/\s+/g, ' ').trim(),
    dossier: s.objet?.dossierLegislatif?.libelle || null,
    pour: Number(dec.pour) || 0, contre: Number(dec.contre) || 0, abstentions: Number(dec.abstentions) || 0,
    requis: Number(s.syntheseVote?.nbrSuffragesRequis) || 0,
    groupes,
  };
}

/** Accord entre deux positions de groupe : 1 si identiques (pour/contre/abstention), sinon 0. */
export function accordGroupes(scrutins, a, b) {
  let n = 0; let ok = 0;
  for (const s of scrutins) {
    const ga = s.groupes.find((g) => g.id === a); const gb = s.groupes.find((g) => g.id === b);
    if (!ga?.position || !gb?.position || ga.position === 'nonVotant' || gb.position === 'nonVotant') continue;
    n += 1; if (ga.position === gb.position) ok += 1;
  }
  return n ? { taux: ok / n, n } : { taux: null, n: 0 };
}

/** Indice de cohésion de Rice d'un groupe sur un scrutin (0 = divisé à parts égales, 1 = unanime). */
export function cohesion(g) {
  const t = g.pour + g.contre + g.abstentions;
  if (t < 2) return null;
  return (Math.max(g.pour, g.contre, g.abstentions) * 3 - t) / (2 * t);
}

function lireAmo(dossierAmo) {
  const organes = new Map();
  for (const f of fichiers(join(dossierAmo, 'json', 'organe'))) {
    const o = lireJson(f).organe;
    if (o?.codeType === 'GP' && ['16', '17'].includes(String(o.legislature))) organes.set(o.uid, o);
  }
  const acteurs = new Map();
  for (const f of fichiers(join(dossierAmo, 'json', 'acteur'))) {
    const a = lireJson(f).acteur;
    const ms = liste(a?.mandats?.mandat).filter((m) => ['16', '17'].includes(String(m.legislature)) && ['ASSEMBLEE', 'GP', 'BUREAU'].includes(m.typeOrgane));
    if (!ms.some((m) => m.typeOrgane === 'ASSEMBLEE')) continue;
    acteurs.set(a.uid?.['#text'] || a.uid, { ident: a.etatCivil?.ident || {}, mandats: ms });
  }
  return { organes, acteurs };
}

/** Classement « cohérence » : engagements des programmes (data/votes/coherence.json) confrontés aux positions
 *  officielles des groupes. Cohérent = position attendue ; incohérent = position opposée ; abstention = demi-point ;
 *  aucun vote du groupe ou « nuance » = hors calcul. Les motions de censure ne comptent que si l'engagement porte sur la
 *  censure : elles n'enregistrent que les voix « pour » (même règle pour tous). */
export function coherence(source, groupes, lignesParLeg) {
  const POS = ['pour', 'contre', 'abstention'];
  const scores = {};
  const familles = source.familles.map((f) => ({
    id: f.famille, nom: f.nom, groupes: f.groupes, programmes: f.programmes || [], horsClassement: Boolean(f.horsClassement), note: f.note || null,
    engagements: f.engagements.map((e) => ({
      id: e.id, theme: e.theme, engagement: e.engagement, programme: e.programme, citation: e.citation, page: e.page || null,
      programme2: e.programme_2 || null, citation2: e.citation_2 || null,
      scrutins: e.scrutins.map((s) => {
        const leg = String(s.leg); const r = lignesParLeg[leg]?.get(Number(s.num));
        if (!r) return null;
        if (r[2] === 2 && e.theme !== 'censure') return null;
        const sigles = s.groupes?.length ? s.groupes : f.groupes;
        const votes = {};
        for (const [gi, p] of r[10]) {
          const g = groupes[gi];
          if (!g || g.leg !== leg || !sigles.includes(g.sigle)) continue;
          votes[gi] = p;
          const sc = (scores[gi] ||= { coherent: 0, incoherent: 0, abstention: 0, horsCalcul: 0, famille: f.famille });
          if (s.nuance || p < 0 || p > 2) sc.horsCalcul += 1;
          else if (POS[p] === s.attendu) sc.coherent += 1;
          else if (POS[p] === 'abstention') sc.abstention += 1;
          else sc.incoherent += 1;
        }
        return { leg, num: Number(s.num), date: r[1], type: r[2], adopte: r[3], titre: r[4], dossier: r[5] || null, attendu: s.attendu, lien: s.lien, nuance: s.nuance || null, votes };
      }).filter(Boolean),
    })),
  }));
  const posture = postureOpposition(source.postures, groupes, lignesParLeg, scores);
  // un même groupe peut avoir deux identifiants dans une législature (ex. UDR, recréé en 2025) : on les fusionne
  for (const gi of Object.keys(scores)) {
    const g = groupes[gi];
    const jumeaux = Object.keys(scores).filter((x) => x !== gi && groupes[x].leg === g.leg && groupes[x].sigle === g.sigle);
    for (const x of jumeaux) {
      const [garde, part] = String(groupes[gi].debut) >= String(groupes[x].debut) ? [gi, x] : [x, gi];
      if (!scores[garde] || !scores[part]) continue;
      for (const k of ['coherent', 'incoherent', 'abstention', 'horsCalcul']) scores[garde][k] = (scores[garde][k] || 0) + (scores[part][k] || 0);
      if (scores[part].posture) {
        const pg = (scores[garde].posture ||= { points: 0, items: 0, decisifs: 0 });
        for (const k of ['points', 'items', 'decisifs']) pg[k] += scores[part].posture[k];
      }
      scores[garde].famille ||= scores[part].famille;
      scores[garde].role ||= scores[part].role;
      scores[garde].exception ||= scores[part].exception;
      scores[garde].membres = [...new Set([...(scores[garde].membres || [Number(garde)]), ...(scores[part].membres || [Number(part)])])];
      delete scores[part];
    }
  }
  for (const [gi, sc] of Object.entries(scores)) {
    sc.membres ||= [Number(gi)];
    for (const k of ['coherent', 'incoherent', 'abstention', 'horsCalcul']) sc[k] ||= 0;
    const n = sc.coherent + sc.incoherent + sc.abstention;
    sc.programme = n ? Math.round(((sc.coherent + sc.abstention / 2) / n) * 1000) / 10 : null;
    sc.comptes = n;
    if (sc.posture) sc.posture.score = sc.posture.items ? Math.round((sc.posture.points / sc.posture.items) * 1000) / 10 : null;
    // score final : moyenne du programme et de la posture (ce que le groupe dit être face au gouvernement)
    const ps = sc.posture?.score;
    sc.score = sc.programme !== null && ps !== null && ps !== undefined ? Math.round(((sc.programme + ps) / 2) * 10) / 10 : (sc.programme ?? ps ?? null);
  }
  return { familles, scores, posture };
}

/** Textes du gouvernement qui comptent : vote sur l'ensemble d'un projet de loi, en scrutin solennel ou budgétaire. */
export function estTexteGouvernement(r) {
  const t = String(r[4] || '').toLowerCase();
  return /^l.ensemble du projet de loi/.test(t) && (r[2] === 1 || /de finances|financement de la s[ée]curit[ée] sociale/.test(t));
}

/** Posture : chaque groupe est jugé sur ce qu'il dit être.
 *  - Groupe déclaré d'opposition, sur chaque texte important soutenu par la Macronie et chaque motion de censure :
 *    s'oppose (contre / vote la censure) = 1 ; abstention = 0,5, ou 0 si elle a permis l'adoption ; soutien = 0 ;
 *    ne vote pas la censure = 0 (« sauve » le gouvernement si ses voix suffisaient à le renverser).
 *  - Groupe du camp gouvernemental (Macronie, et la Droite républicaine depuis son entrée au gouvernement), sur chaque
 *    texte important du gouvernement et chaque motion de censure : soutien = 1 ; abstention = 0,5 ; contre = 0 ;
 *    ne vote pas la censure = 1 ; vote la censure = 0. Même règle, dans les deux sens. */
export function postureOpposition(conf, groupes, lignesParLeg, scores) {
  if (!conf) return {};
  const sortie = {};
  for (const leg of Object.keys(lignesParLeg)) {
    const opp = conf.opposition?.[leg]?.groupes || [];
    const macronie = conf.macronie?.[leg] || [];
    const exceptions = (conf.exceptions || []).filter((x) => String(x.leg) === leg);
    const role = (G, date) => {
      const exc = exceptions.find((x) => x.sigle === G.sigle && date >= x.depuis);
      if (exc || macronie.includes(G.sigle)) return ['soutien', exc?.note || null];
      if (opp.includes(G.sigle)) return ['opposition', null];
      return [null, null];
    };
    const items = [];
    for (const r of [...lignesParLeg[leg].values()].sort((a, b) => a[0] - b[0])) {
      const censure = r[2] === 2;
      if (!censure && !estTexteGouvernement(r)) continue;
      const m = r[10].filter(([gi]) => macronie.includes(groupes[gi]?.sigle)).sort((a, b) => (b[6] || 0) - (a[6] || 0))[0];
      const macroniePour = Boolean(m) && m[1] === 0;
      const verdicts = {};
      for (const g of r[10]) {
        const [gi, pos, pour, , abst, , membres] = g;
        const G = groupes[gi];
        if (!G || G.leg !== leg) continue;
        const [rl, note] = role(G, r[1]);
        if (!rl) continue;
        if (note) (scores[gi] ||= {}).exception = note;
        let code; let points;
        if (censure) {
          const censurant = Boolean(membres) && pour / membres >= 0.5;
          if (rl === 'opposition') {
            const sauve = !r[3] && r[6] + Math.max(0, (membres || 0) - pour) >= (r[11] || 289);
            if (censurant) { code = 'censure'; points = 1; } else { code = sauve ? 'sauve' : 'pas-censure'; points = 0; }
          } else if (censurant) { code = 'censure-camp'; points = 0; } else { code = 'pas-censure-camp'; points = 1; }
        } else {
          if (pos < 0 || pos > 2) continue;
          if (rl === 'opposition') {
            if (!macroniePour) continue;
            const decisif = Boolean(r[3]) && r[6] - pour <= r[7] + pour + abst;
            if (pos === 1) { code = 'oppose'; points = 1; } else if (pos === 2) { code = decisif ? 'abstention-decisive' : 'abstention'; points = decisif ? 0 : 0.5; } else { code = decisif ? 'soutien-decisif' : 'soutien'; points = 0; }
          } else if (pos === 0) { code = 'soutien-camp'; points = 1; } else if (pos === 2) { code = 'abstention-camp'; points = 0.5; } else { code = 'contre-camp'; points = 0; }
        }
        verdicts[gi] = [code, points];
        const sc = (scores[gi] ||= {});
        sc.role = rl;
        const ps = (sc.posture ||= { points: 0, items: 0, decisifs: 0 });
        ps.points += points; ps.items += 1; if (/decisi|sauve/.test(code)) ps.decisifs += 1;
      }
      if (Object.keys(verdicts).length) items.push({ num: r[0], date: r[1], type: r[2], adopte: r[3], titre: r[4], dossier: r[5] || null, pour: r[6], contre: r[7], requis: r[11] || null, kind: censure ? 'censure' : 'texte', macroniePour, verdicts });
    }
    sortie[leg] = items;
  }
  return sortie;
}

/** Regroupe les scrutins par texte (projet ou proposition de loi, résolution, motion de censure…).
 *  Chaque texte : son sujet lisible, son thème (le plus fréquent parmi ses scrutins), ses votes « clés » (vote final,
 *  motion de censure, de rejet, résolution, déclaration) et tous ses scrutins. `cle` = ligne du dernier vote clé,
 *  ou du dernier vote s'il n'y a pas de vote clé en scrutin public. */
export function regrouperTextes(lignes) {
  const parCle = new Map();
  for (const r of lignes) {
    const d = vtDecrire(r[4], r[5], r[2]);
    const cle = r[2] === 2 ? `censure-${r[0]}` : normaliser(d.sujet).slice(0, 160);
    const final = r[2] === 2 || /^(Vote final|Motion|Résolution|Déclaration)/.test(d.nature);
    if (!parCle.has(cle)) parCle.set(cle, { lignes: [], d });
    const t = parCle.get(cle);
    t.lignes.push([r, final]);
    if (final || !t.d.genre) t.d = d;
  }
  const textes = [];
  for (const { lignes: ls, d } of parCle.values()) {
    ls.sort((a, b) => a[0][0] - b[0][0]);
    const themes = {};
    for (const [r] of ls) if (r[9] !== 'autre') themes[r[9]] = (themes[r[9]] || 0) + 1;
    const theme = Object.entries(themes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'autre';
    const cles = ls.filter(([, f]) => f).map(([r]) => r);
    const derniere = ls[ls.length - 1][0];
    const cle = cles.length ? cles[cles.length - 1] : derniere;
    textes.push({
      id: ls[0][0][0], sujet: d.sujet, genre: d.genre, theme, debut: ls[0][0][1], fin: derniere[1], nb: ls.length,
      cles: cles.map((r) => r[0]), tous: ls.map(([r]) => r[0]), cle: cle, cleEstFinale: cles.length > 0,
    });
  }
  return textes.sort((a, b) => b.fin.localeCompare(a.fin) || b.cle[0] - a.cle[0]);
}

export function construire({ s16, s17, amo, sortie, maj = new Date().toISOString().slice(0, 10), coherenceSource = null }) {
  const { organes, acteurs } = lireAmo(amo);
  // ── groupes
  const groupes = [...organes.values()].map((o) => ({
    id: o.uid, leg: String(o.legislature), sigle: o.libelleAbrev || o.libelleAbrege, court: o.libelleAbrege || o.libelleAbrev,
    nom: String(o.libelle || '').replace(/\s+/g, ' ').trim(), couleur: /^#[0-9a-f]{6}$/i.test(o.couleurAssociee || '') ? o.couleurAssociee : '#8D949A',
    debut: o.viMoDe?.dateDebut || null, fin: o.viMoDe?.dateFin || null,
  })).sort((a, b) => a.leg.localeCompare(b.leg) || ORDRE.indexOf(a.sigle) - ORDRE.indexOf(b.sigle) || String(a.debut).localeCompare(String(b.debut)));
  groupes.forEach((g) => { g.ordre = ORDRE.indexOf(g.sigle) < 0 ? 99 : ORDRE.indexOf(g.sigle); });
  const gIndex = new Map(groupes.map((g, i) => [g.id, i]));

  // ── scrutins
  const parLeg = { 16: [], 17: [] };
  for (const [leg, d] of [['16', s16], ['17', s17]]) {
    for (const f of fichiers(join(d, 'json'))) {
      const s = lireScrutin(lireJson(f));
      if (s.date >= DEBUT && s.legislature === leg) parLeg[leg].push(s);
    }
    parLeg[leg].sort((a, b) => a.numero - b.numero);
  }

  // ── députés ayant siégé (index stable : tri par nom)
  const vus = new Set();
  for (const leg of ['16', '17']) for (const s of parLeg[leg]) for (const g of s.groupes) for (const l of Object.values(g.nominatif)) l.forEach((id) => vus.add(id));
  for (const [id, a] of acteurs) if (a.mandats.some((m) => m.typeOrgane === 'ASSEMBLEE')) vus.add(id);
  const deputes = [...vus].filter((id) => acteurs.has(id)).map((id) => {
    const a = acteurs.get(id);
    const parLegislature = {};
    for (const leg of ['16', '17']) {
      const mandat = a.mandats.find((m) => m.typeOrgane === 'ASSEMBLEE' && String(m.legislature) === leg);
      if (!mandat) continue;
      const gps = a.mandats.filter((m) => m.typeOrgane === 'GP' && String(m.legislature) === leg)
        .sort((x, y) => String(x.dateDebut).localeCompare(String(y.dateDebut)))
        .map((m) => [gIndex.get(m.organes?.organeRef) ?? -1, m.dateDebut, m.dateFin || null]).filter((x) => x[0] >= 0);
      const lieu = mandat.election?.lieu || {};
      parLegislature[leg] = { dep: lieu.departement || '', num: lieu.numDepartement || '', circo: lieu.numCirco || '', debut: mandat.dateDebut, fin: mandat.dateFin || null, groupes: gps };
      // présidence de l'Assemblée : par tradition, le président ne prend pas part aux votes
      const pres = a.mandats.find((m) => m.typeOrgane === 'BUREAU' && String(m.legislature) === leg && m.infosQualite?.codeQualite === 'Président');
      if (pres) parLegislature[leg].president = [pres.dateDebut, pres.dateFin || null];
    }
    return { id, prenom: a.ident.prenom || '', nom: a.ident.nom || '', civ: a.ident.civ || '', legs: parLegislature };
  }).filter((d) => Object.keys(d.legs).length)
    .sort((a, b) => a.nom.localeCompare(b.nom, 'fr') || a.prenom.localeCompare(b.prenom, 'fr'));
  const dIndex = new Map(deputes.map((d, i) => [d.id, i]));

  rmSync(sortie, { recursive: true, force: true });
  mkdirSync(join(sortie, 'd'), { recursive: true });
  const ecrire = (chemin, obj) => { mkdirSync(join(sortie, chemin, '..'), { recursive: true }); writeFileSync(join(sortie, chemin), JSON.stringify(obj)); };

  const legislatures = {};
  const positionsDeputes = new Map(deputes.map((d) => [d.id, {}]));
  for (const leg of ['16', '17']) {
    const scr = parLeg[leg];
    if (!scr.length) continue;
    const max = scr[scr.length - 1].numero;
    // années
    const annees = {};
    for (const s of scr) {
      const an = s.date.slice(0, 4);
      (annees[an] ||= []).push([
        s.numero, s.date, s.type, s.adopte ? 1 : 0, s.titre, s.dossier, s.pour, s.contre, s.abstentions, themeDe(s.titre, s.dossier),
        s.groupes.map((g) => [gIndex.get(g.id) ?? -1, ['pour', 'contre', 'abstention', 'nonVotant'].indexOf(g.position), g.pour, g.contre, g.abstentions, g.nonVotants, g.membres]).filter((x) => x[0] >= 0),
        s.type === 2 ? s.requis : 0,
      ]);
    }
    for (const [an, lignes] of Object.entries(annees)) ecrire(`l${leg}/${an}.json`, lignes);
    // textes (regroupement des scrutins par loi) et nombre de textes et de votes par thème
    const textes = regrouperTextes(Object.values(annees).flat());
    ecrire(`l${leg}/textes.json`, textes);
    const parTheme = {};
    for (const x of textes) { const c = (parTheme[x.theme] ||= { textes: 0, votes: 0 }); c.textes += 1; c.votes += x.nb; }
    // nominatif par paquets
    const paquets = {};
    for (const s of scr) {
      const k = Math.floor(s.numero / PAQUET);
      const idx = (ids) => ids.map((id) => dIndex.get(id)).filter((i) => i !== undefined);
      const tous = { pour: [], contre: [], abstention: [], nonVotant: [] };
      for (const g of s.groupes) for (const p of Object.keys(tous)) tous[p].push(...g.nominatif[p]);
      (paquets[k] ||= {})[s.numero] = [idx(tous.pour), idx(tous.contre), idx(tous.abstention), idx(tous.nonVotant)];
      // positions individuelles
      for (const [p, l] of Object.entries(tous)) for (const id of l) { const m = positionsDeputes.get(id); if (m) (m[leg] ||= {})[s.numero] = LETTRES[p]; }
    }
    for (const [k, v] of Object.entries(paquets)) ecrire(`l${leg}/n/${k}.json`, v);
    // statistiques
    const gs = groupes.map((g, i) => [g, i]).filter(([g]) => g.leg === leg);
    const accords = {};
    for (const [a, ia] of gs) for (const [b, ib] of gs) if (ia < ib) { const r = accordGroupes(scr, a.id, b.id); if (r.n >= 20) accords[`${ia}-${ib}`] = [Math.round(r.taux * 1000) / 10, r.n]; }
    const parGroupe = {};
    for (const [g, i] of gs) {
      let c = 0; let nc = 0; let part = 0; let membres = 0; let n = 0; let partS = 0; let membresS = 0;
      for (const s of scr) {
        const x = s.groupes.find((y) => y.id === g.id); if (!x || !x.membres) continue;
        const ch = cohesion(x); if (ch !== null) { c += ch; nc += 1; }
        const taux = Math.min(1, (x.pour + x.contre + x.abstentions) / x.membres);
        part += taux; membres += 1;
        if (s.type === 1 || s.type === 2) { partS += taux; membresS += 1; }
        n += 1;
      }
      const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : null);
      parGroupe[i] = { cohesion: pct(c, nc), participation: pct(part, membres), participationSolennels: pct(partS, membresS), scrutins: n };
    }
    // statistiques par député : participation (scrutins pendant son mandat), accord avec son groupe
    const parDepute = {};
    for (const d of deputes) {
      const l = d.legs[leg]; if (!l) continue;
      const pos = positionsDeputes.get(d.id)[leg] || {};
      let pendant = 0; let votes = 0; let avecGroupe = 0; let compares = 0; let pendantS = 0; let votesS = 0;
      for (const s of scr) {
        if (s.date < l.debut || (l.fin && s.date > l.fin)) continue;
        pendant += 1;
        const solennel = s.type === 1 || s.type === 2;
        if (solennel) pendantS += 1;
        const p = pos[s.numero];
        if (p === 'P' || p === 'C' || p === 'A') {
          votes += 1; if (solennel) votesS += 1;
          const gr = l.groupes.find(([, deb, fin]) => s.date >= deb && (!fin || s.date <= fin));
          const xg = gr && s.groupes.find((y) => y.id === groupes[gr[0]].id);
          const attendue = { pour: 'P', contre: 'C', abstention: 'A' }[xg?.position];
          if (attendue) { compares += 1; if (attendue === p) avecGroupe += 1; }
        }
      }
      parDepute[dIndex.get(d.id)] = [pendant, votes, compares ? Math.round((avecGroupe / compares) * 1000) / 10 : null, pendantS, votesS];
    }
    ecrire(`l${leg}/stats.json`, { accords, groupes: parGroupe, deputes: parDepute });
    legislatures[leg] = { debut: scr[0].date, fin: scr[scr.length - 1].date, nb: scr.length, max, paquet: PAQUET, themes: parTheme, nbTextes: textes.length,
      annees: Object.fromEntries(Object.entries(annees).sort().map(([an, l]) => [an, [l[0][0], l[l.length - 1][0], l.length]])) };
  }
  // fichiers des députés
  for (const d of deputes) {
    const pos = positionsDeputes.get(d.id);
    const out = {};
    for (const leg of Object.keys(d.legs)) {
      const L = legislatures[leg]; if (!L) continue;
      const l = d.legs[leg]; const p = pos[leg] || {};
      let s = '';
      for (let n = 1; n <= L.max; n += 1) s += p[n] || '.';
      out[leg] = s.replace(/\.+$/, '');
    }
    ecrire(`d/${d.id}.json`, { id: d.id, positions: out, horsMandat: Object.fromEntries(Object.entries(d.legs).map(([k, v]) => [k, [v.debut, v.fin]])) });
  }
  if (coherenceSource && existsSync(coherenceSource)) {
    const lignesParLeg = {};
    for (const leg of Object.keys(legislatures)) {
      lignesParLeg[leg] = new Map();
      for (const an of Object.keys(legislatures[leg].annees)) for (const r of JSON.parse(readFileSync(join(sortie, `l${leg}`, `${an}.json`), 'utf8'))) lignesParLeg[leg].set(r[0], r);
    }
    const src = lireJson(coherenceSource);
    const sourcesOpp = Object.fromEntries(Object.entries(src.postures?.opposition || {}).map(([leg, v]) => [leg, v.source]));
    ecrire('coherence.json', { maj: src.maj, ...coherence(src, groupes, lignesParLeg), horsScrutin: src.postures?.horsScrutin || [], sources: sourcesOpp });
  }
  ecrire('meta.json', {
    maj, source: 'Assemblée nationale, données ouvertes (data.assemblee-nationale.fr), licence ouverte', debut: DEBUT, legislatures, themes: THEMES,
    groupes: groupes.map(({ id, leg, sigle, court, nom, couleur, debut, fin, ordre }) => ({ id, leg, sigle, court, nom, couleur, debut, fin, ordre })),
    deputes: deputes.map((d) => [d.id, d.prenom, d.nom, d.civ, d.legs]),
  });
  return { legislatures, groupes: groupes.length, deputes: deputes.length };
}

if (process.argv[1] && process.argv[1].endsWith('construire.mjs')) {
  const [s16, s17, amo, sortie, coherenceSource = join(new URL('../../data/votes/coherence.json', import.meta.url).pathname)] = process.argv.slice(2);
  if (!s16 || !s17 || !amo || !sortie) { console.error('Usage : node scripts/votes/construire.mjs <scrutins-16> <scrutins-17> <amo> <sortie> [coherence.json]'); process.exit(2); }
  const r = construire({ s16, s17, amo, sortie, coherenceSource });
  console.log(`Votes : ${r.groupes} groupes, ${r.deputes} députés, ${Object.entries(r.legislatures).map(([k, v]) => `${k}e : ${v.nb} scrutins`).join(', ')}`);
}
