// Onglet « Votes » (décembre 2026) : tous les scrutins de l'Assemblée nationale depuis juin 2022 (16e et 17e
// législatures), groupe par groupe et député par député. Inspiré de Datan (datan.fr) et de leurs-votes.fr.
// Données : scripts/votes/construire.mjs (données ouvertes de l'Assemblée), servies dans votes/ et chargées à la
// demande, morceau par morceau ; elles ne sont pas mises en mémoire hors ligne d'office.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const h = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);
const nf = (n) => new Intl.NumberFormat('fr-FR').format(Number(n) || 0).replace(/ | /g, ' ');
const MOIS = ['janv.', 'févr.', 'mars', 'avr.', 'mai', 'juin', 'juil.', 'août', 'sept.', 'oct.', 'nov.', 'déc.'];
export const vtDate = (d) => { const m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? `${Number(m[3])} ${MOIS[Number(m[2]) - 1]} ${m[1]}` : h(d); };
const pct = (x) => (x === null || x === undefined ? '—' : `${String(x).replace('.', ',')} %`);

export const VT_TYPES = ['Scrutin ordinaire', 'Scrutin solennel', 'Motion de censure', 'Déclaration du Gouvernement'];
export const VT_POSITIONS = ['pour', 'contre', 'abstention', 'non-votant'];
const LETTRE_POS = { P: 0, C: 1, A: 2, N: 3 };
const CLASSE_POS = ['vt-p', 'vt-c', 'vt-a', 'vt-n'];
const LEG_LIB = { 16: '16e législature (2022-2024)', 17: '17e législature (depuis 2024)' };
const PAR_PAGE = 30;

// ─── chargement (avec cache mémoire) ─────────────────────────────────────────
const cache = new Map();
let base = 'votes/';
export function vtBase(b) { base = b; cache.clear(); }
async function charger(chemin) {
  if (!cache.has(chemin)) {
    cache.set(chemin, fetch(`${base}${chemin}`, { credentials: 'omit' }).then((r) => {
      if (!r.ok) throw new Error(r.status === 404 ? 'Les données des votes ne sont pas encore publiées sur ce site.' : `Données des votes indisponibles (${r.status}).`);
      return r.json();
    }).catch((e) => { cache.delete(chemin); throw e; }));
  }
  return cache.get(chemin);
}
const anneesDe = (meta, leg) => Object.keys(meta.legislatures[leg]?.annees || {}).sort();
async function anneeDuScrutin(meta, leg, num) {
  const a = Object.entries(meta.legislatures[leg]?.annees || {}).find(([, [min, max]]) => num >= min && num <= max);
  if (!a) return null;
  return (await charger(`l${leg}/${a[0]}.json`)).find((r) => r[0] === num) || null;
}
async function tousLesScrutins(meta, leg) {
  const l = await Promise.all(anneesDe(meta, leg).map((an) => charger(`l${leg}/${an}.json`)));
  return l.flat();
}

// ─── outils ─────────────────────────────────────────────────────────────────
/** Groupe d'un député à une date (indice dans meta.groupes), ou -1. */
export function groupeA(depute, leg, date) {
  const l = depute[4]?.[leg];
  if (!l) return -1;
  const g = l.groupes.find(([, deb, fin]) => date >= deb && (!fin || date <= fin));
  return g ? g[0] : (l.groupes.length ? l.groupes[l.groupes.length - 1][0] : -1);
}
const enMandat = (depute, leg, date) => { const l = depute[4]?.[leg]; return Boolean(l) && date >= l.debut && (!l.fin || date <= l.fin); };
const nomDepute = (d) => `${d[1]} ${d[2]}`;
function normaliser(t) { return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim(); }

/** Places d'un hémicycle de n sièges, de la gauche vers la droite (coordonnées dans un carré de 200 x 104). */
export function hemicycle(n) {
  if (n <= 0) return [];
  const rangs = Math.max(3, Math.round(Math.sqrt(n) / 2));
  const rayons = Array.from({ length: rangs }, (_, i) => 0.38 + (0.62 * i) / (rangs - 1));
  const somme = rayons.reduce((a, b) => a + b, 0);
  const parRang = rayons.map((r) => Math.max(1, Math.round((n * r) / somme)));
  let ecart = n - parRang.reduce((a, b) => a + b, 0);
  for (let i = rangs - 1; ecart !== 0; i = (i - 1 + rangs) % rangs) { parRang[i] += Math.sign(ecart); ecart -= Math.sign(ecart); }
  const sieges = [];
  rayons.forEach((r, i) => {
    const k = parRang[i];
    for (let j = 0; j < k; j += 1) {
      const a = k === 1 ? Math.PI / 2 : Math.PI - (Math.PI * j) / (k - 1);
      sieges.push({ a, r, x: 100 + 96 * r * Math.cos(a), y: 100 - 96 * r * Math.sin(a) });
    }
  });
  sieges.sort((s, t) => t.a - s.a || s.r - t.r);
  const taille = (0.62 / (rangs - 1)) * 96 * 0.42;
  return sieges.map((s) => ({ x: Math.round(s.x * 10) / 10, y: Math.round(s.y * 10) / 10, rayon: Math.round(taille * 10) / 10, vague: Math.min(9, Math.floor(((Math.PI - s.a) / Math.PI) * 10)) }));
}

/** SVG de l'hémicycle ; sieges = [{ couleur?, classe?, titre, groupe }] dans l'ordre gauche → droite. */
function hemicycleSvg(sieges, { titre }) {
  const places = hemicycle(sieges.length);
  return `<svg class="vt-hemi" viewBox="0 0 200 104" role="img" aria-label="${h(titre)}">
    ${places.map((p, i) => { const s = sieges[i]; return `<circle class="vt-siege vt-w${p.vague}${s.classe ? ` ${s.classe}` : ''}" cx="${p.x}" cy="${p.y}" r="${p.rayon}"${s.couleur ? ` fill="${h(s.couleur)}"` : ''} data-g="${s.groupe}"><title>${h(s.titre)}</title></circle>`; }).join('')}
  </svg>`;
}

function barreGroupe(ligne, meta) {
  // ligne : [gi, position, pour, contre, abst, nv]
  return meta.groupes[ligne[0]] ? `<span class="vt-puce ${CLASSE_POS[ligne[1]] || 'vt-n'}" title="${h(meta.groupes[ligne[0]].sigle)} : ${h(VT_POSITIONS[ligne[1]] || 'pas de position')}"><span class="visually-hidden">${h(meta.groupes[ligne[0]].sigle)} ${h(VT_POSITIONS[ligne[1]] || '')}, </span></span>` : '';
}

// ─── un intitulé officiel → un titre lisible ─────────────────────────────────
// « l'amendement n° 3539 du Gouvernement à l'article 27 duodecies du projet de loi de finances pour 2026 (nouvelle
// lecture) » → sujet « Projet de loi de finances pour 2026 », nature « Amendement n° 3539 du Gouvernement », article
// « 27 duodecies », lecture « nouvelle lecture », et une phrase qui dit ce que le vote signifie.
const EXPLICATIONS = {
  ensemble: 'Le vote final sur tout le texte. Adopté, il continue son chemin au Parlement (Sénat, commission mixte paritaire) ou devient loi à la dernière étape ; rejeté, il s’arrête à l’Assemblée pour cette lecture.',
  amendement: 'Un amendement propose de modifier le texte. « Pour » = changer le texte comme le propose l’amendement ; « contre » = le garder tel quel.',
  suppression: 'Un amendement de suppression propose de retirer une partie du texte. « Pour » = supprimer ; « contre » = garder.',
  sousAmendement: 'Un sous-amendement modifie un amendement avant qu’il soit lui-même voté.',
  article: 'Le vote sur un article du texte. Rejeté, l’article est supprimé du texte.',
  rejet: 'Adoptée, une motion de rejet préalable fait rejeter le texte d’emblée, sans débat sur ses articles.',
  censure49_3: 'Le gouvernement a engagé sa responsabilité sur un texte (article 49.3). Si la motion obtient la majorité absolue des députés, le gouvernement est renversé et le texte rejeté ; sinon, le texte est considéré comme adopté.',
  censure: 'Si la motion obtient la majorité absolue des députés, le gouvernement est renversé. Seules les voix « pour » sont comptées.',
  referendaire: 'Une motion référendaire propose de soumettre le texte au référendum ; adoptée, elle doit aussi être votée par le Sénat.',
  resolution: 'Une résolution exprime la position de l’Assemblée, sans valeur de loi.',
  declaration: 'Le vote qui suit une déclaration du gouvernement.',
  autre: 'Un vote de l’Assemblée nationale.',
};
const capitale = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : t);

export function vtDecrire(titre, dossier, type) {
  const t = String(titre || '').replace(/[’]/g, '\'').replace(/\s+/g, ' ').trim().replace(/\.$/, '');
  const d = { sujet: '', nature: '', auteur: null, article: null, lecture: null, genre: null, explication: EXPLICATIONS.autre, officiel: capitale(String(titre || '').trim()) };
  if (type === 2 || /^la motion de censure/i.test(t)) {
    const art3 = /alinéa 3/.test(t);
    const par = t.match(/ par (?:M\.|Mme|MM\.|Mmes) (.+?)(?:,| et (?:\d+|plusieurs)| et \w+ (?:de ses|membres)|$)/);
    d.sujet = art3 ? 'Motion de censure après un 49.3' : 'Motion de censure contre le gouvernement';
    d.nature = par ? `Déposée par ${par[1].trim()}${/ et /.test(t.slice(t.indexOf(par[1]) + par[1].length)) ? ' et d’autres députés' : ''}` : 'Motion de censure';
    d.explication = art3 ? EXPLICATIONS.censure49_3 : EXPLICATIONS.censure;
    return d;
  }
  // le texte concerné
  const m = t.match(/(projet de loi|proposition de loi|proposition de résolution|projet de résolution|proposition européenne)\b(.*)$/i);
  let texte = m ? `${m[1]}${m[2]}` : '';
  const lectures = [];
  texte = texte.replace(/\s*\(([^()]*)\)\s*$/g, (x, p) => { lectures.unshift(p); return ''; });
  while (/\s*\(([^()]*)\)\s*$/.test(texte)) texte = texte.replace(/\s*\(([^()]*)\)\s*$/, (x, p) => { lectures.unshift(p); return ''; });
  d.lecture = lectures.filter((x) => /lecture|commission mixte|définitive|art\.|congrès/i.test(x)).join(', ') || null;
  d.genre = m ? capitale(m[1].toLowerCase()) : null;
  d.sujet = dossier ? capitale(dossier) : capitale(texte) || capitale(t);
  // la nature du vote
  const auteur = t.match(/^(?:l'amendement|le sous-amendement|l'amendement de suppression|l'amendement de rédaction globale)[^]*? (?:de|du) (Gouvernement|la commission|(?:M\.|Mme|MM\.|Mmes) .+?)(?= et | à l'| à l | après l| avant l| au | aux | portant|,|$)/i);
  d.auteur = auteur ? auteur[1].replace(/^Gouvernement$/, 'Gouvernement') : null;
  const SUFFIXE = '(?: (?:bis|ter|quater|quinquies|sexies|septies|octies|nonies|decies|undecies|duodecies|terdecies|quaterdecies))?';
  const NUMERO = `(premier|unique|liminaire|\\d+(?:er)?)((?: [A-Z]{1,4}\\b)?${SUFFIXE}(?: [A-Z]{1,3}\\b)?)`;
  const art = t.match(new RegExp(`(?:à|après|avant) l'article ${NUMERO}`)) || t.match(new RegExp(`^l'article ${NUMERO}`));
  d.article = art ? `${art[1]}${art[2] || ''}` : null;
  const num = t.match(/n° ?(\d+)/);
  if (/^l'ensemble/i.test(t)) { d.nature = 'Vote final sur le texte'; d.explication = EXPLICATIONS.ensemble; }
  else if (/^l'amendement de suppression/i.test(t) || /amendements? (?:identiques suivants )?de suppression/i.test(t.slice(0, 80))) { d.nature = `Amendement de suppression${num ? ` n° ${num[1]}` : ''}`; d.explication = EXPLICATIONS.suppression; }
  else if (/^l'amendement/i.test(t)) { d.nature = `Amendement${num ? ` n° ${num[1]}` : ''}`; d.explication = EXPLICATIONS.amendement; }
  else if (/^le sous-amendement/i.test(t)) { d.nature = `Sous-amendement${num ? ` n° ${num[1]}` : ''}`; d.explication = EXPLICATIONS.sousAmendement; }
  else if (/^les crédits de la mission/i.test(t)) { const mi = t.match(/^les crédits de la mission (.+?)(?: à l'article| \(|$)/i); d.nature = `Budget de la mission « ${mi ? mi[1] : '?'} »`; d.article = null; d.explication = 'Le vote du budget d’une mission de l’État (ses crédits pour l’année). Rejetés, ces crédits sont supprimés du projet de budget à ce stade.'; }
  else if (/^l'article/i.test(t)) { d.nature = `Article ${d.article || ''}`.trim(); d.explication = EXPLICATIONS.article; }
  else if (/^la motion de rejet/i.test(t)) { d.nature = 'Motion de rejet préalable'; d.explication = EXPLICATIONS.rejet; }
  else if (/^la motion référendaire/i.test(t)) { d.nature = 'Motion référendaire'; d.explication = EXPLICATIONS.referendaire; }
  else if (/^la proposition de résolution|^le projet de résolution/i.test(t)) { d.nature = 'Résolution'; d.explication = EXPLICATIONS.resolution; }
  else if (/déclaration du gouvernement|^la déclaration/i.test(t) || type === 3) { d.nature = 'Déclaration du gouvernement'; d.explication = EXPLICATIONS.declaration; if (!m) d.sujet = capitale(t); }
  else { d.nature = capitale(t.split(/ (?:du|de la|de l') (?:projet|proposition)/)[0]).slice(0, 80); }
  if (d.auteur && !d.nature.includes(d.auteur)) d.nature += d.auteur === 'Gouvernement' ? ' du Gouvernement' : d.auteur === 'la commission' ? ' de la commission' : ` de ${d.auteur}`;
  if (d.article && !/^Article/.test(d.nature)) d.nature += ` · article ${d.article}`;
  return d;
}

function carteScrutin(r, meta, leg, themes, { dansTexte = false } = {}) {
  const [num, date, type, adopte, titre, dossier, pour, contre, abst, theme, groupes] = r;
  const th = themes[theme];
  const d = vtDecrire(titre, dossier, type);
  return `<li class="vt-scrutin">
    <a href="#/votes/s/${leg}-${num}">
      <p class="vt-scrutin-haut"><span class="vt-res ${adopte ? 'vt-res--ok' : 'vt-res--ko'}">${adopte ? 'Adopté' : 'Rejeté'}</span>${type ? `<span class="vt-type">${h(VT_TYPES[type])}</span>` : ''}<time>${vtDate(date)}</time></p>
      <p class="vt-scrutin-titre">${h(dansTexte ? d.nature : d.sujet)}</p>
      <p class="vt-scrutin-nature">${dansTexte ? '' : h(d.nature)}${d.lecture ? ` <span class="vt-lecture">${h(d.lecture)}</span>` : ''}</p>
      <p class="vt-scrutin-bas"><span class="vt-puces" aria-label="Position des groupes">${[...groupes].sort((a, b) => (meta.groupes[a[0]]?.ordre ?? 99) - (meta.groupes[b[0]]?.ordre ?? 99)).map((g) => barreGroupe(g, meta)).join('')}</span><span class="vt-compte">${nf(pour)} pour · ${nf(contre)} contre${abst ? ` · ${nf(abst)} abst.` : ''}</span>${th ? `<span class="vt-theme"><span aria-hidden="true">${th[1]}</span> ${h(th[0])}</span>` : ''}</p>
    </a>
  </li>`;
}

const legende = `<p class="vt-legende"><span><span class="vt-puce vt-p"></span> pour</span><span><span class="vt-puce vt-c"></span> contre</span><span><span class="vt-puce vt-a"></span> abstention</span><span><span class="vt-puce vt-n"></span> pas de vote</span></p>`;
const legendeSieges = `<p class="vt-legende"><span><span class="vt-puce vt-p"></span> pour</span><span><span class="vt-puce vt-c"></span> contre</span><span><span class="vt-puce vt-a"></span> abstention</span><span><span class="vt-puce vt-n"></span> non-votant</span><span><span class="vt-puce vt-x"></span> n’a pas pris part au vote</span></p>`;

// ─── vue « accueil des votes » ───────────────────────────────────────────────
function composition(meta, leg) {
  const date = meta.legislatures[leg].fin;
  const presents = meta.deputes.filter((d) => enMandat(d, leg, date));
  const parGroupe = new Map();
  for (const d of presents) { const g = groupeA(d, leg, date); parGroupe.set(g, (parGroupe.get(g) || 0) + 1); }
  return [...parGroupe.entries()].filter(([g]) => g >= 0).sort((a, b) => meta.groupes[a[0]].ordre - meta.groupes[b[0]].ordre);
}

function vueAccueil(meta, stats, leg, params) {
  const L = meta.legislatures[leg];
  const compo = composition(meta, leg);
  const sieges = compo.flatMap(([g, n]) => Array.from({ length: n }, () => ({ couleur: meta.groupes[g].couleur, titre: meta.groupes[g].sigle, groupe: g })));
  const groupesLeg = compo.map(([g]) => g);
  const choix = groupesLeg.includes(Number(params.get('g'))) ? Number(params.get('g')) : groupesLeg.find((g) => meta.groupes[g].sigle === 'RN') ?? groupesLeg[0];
  const annees = anneesDe(meta, leg);
  const themesLeg = meta.themes.filter(([id]) => L.themes?.[id]);
  return `
  <section class="vt-hero">
    <div class="wrap">
      <p class="vt-tampon" aria-hidden="true">${nf(L.nbTextes || 0)} TEXTES · ${nf(L.nb)} VOTES</p>
      <h1 class="vt-titre">Les votes</h1>
      <p class="vt-lede">Ce que les députés votent vraiment, texte par texte, depuis juin 2022. Les discours passent, les votes restent.</p>
      <nav class="vt-legs" aria-label="Législature">${['17', '16'].filter((l) => meta.legislatures[l]).map((l) => `<a class="volet-chip${l === leg ? ' is-on' : ''}" href="#/votes?leg=${l}" ${l === leg ? 'aria-current="true"' : ''}>${h(LEG_LIB[l])}</a>`).join('')}</nav>
      <nav class="vt-sommaire" aria-label="Dans cette page"><a href="#/votes?leg=${leg}&aller=vt-une">À la une</a><a href="#/votes?leg=${leg}&aller=vt-themes-titre">Par thème</a><a href="#/votes?leg=${leg}&aller=vt-dep-titre">Ton député</a><a href="#/votes?leg=${leg}&aller=vt-coh-titre">Cohérence</a><a href="#/votes?leg=${leg}&aller=vt-hemi-titre">Hémicycle</a></nav>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="vt-une">
    <div class="wrap">
      <h2 id="vt-une" class="section-title">À la une : les derniers textes votés</h2>
      <p class="hint">Un texte = une carte, avec son vote final. Les amendements sont rangés à l’intérieur.</p>
      ${legende}
      <ol class="vt-textes" data-vt-une data-leg="${leg}"><li class="hint">Chargement…</li></ol>
      <p><a class="btn btn-secondary" href="#/votes/theme/tous?leg=${leg}">Tous les textes de la législature</a></p>
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="vt-themes-titre">
    <div class="wrap">
      <h2 id="vt-themes-titre" class="section-title">Par thème</h2>
      <ul class="vt-themes">${themesLeg.map(([id, lib, ico]) => `<li><a class="vt-theme-tuile vt-theme-tuile--${id}" href="#/votes/theme/${id}?leg=${leg}"><span class="vt-theme-ico" aria-hidden="true">${ico}</span><strong>${h(lib)}</strong><small>${nf(L.themes[id].textes)} texte${L.themes[id].textes > 1 ? 's' : ''} · ${nf(L.themes[id].votes)} votes</small></a></li>`).join('')}</ul>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="vt-dep-titre">
    <div class="wrap">
      <h2 id="vt-dep-titre" class="section-title">Ton député a voté quoi ?</h2>
      <label class="visually-hidden" for="vt-dep-q">Nom d’un député</label>
      <input id="vt-dep-q" type="search" class="vt-dep-q" placeholder="Nom d’un député (ex. : Panot, Bardella…)" autocomplete="off">
      <ul class="vt-dep-res" data-vt-dep-res></ul>
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="vt-coh-titre">
    <div class="wrap" id="vt-coherence">
      <h2 id="vt-coh-titre" class="section-title">Cohérence : ils votent ce qu’ils disent ?</h2>
      <p class="hint">Deux notes par groupe. <strong>Programme</strong> : ses engagements phares (législatives 2022 et 2024) face aux scrutins qui les ont mis à l’épreuve. <strong>Posture</strong> : se dire d’opposition et voter les textes de la Macronie, s’abstenir pour les laisser passer ou refuser la censure, ça se paie ; même règle, à l’envers, pour le camp du gouvernement. Chaque vote est vérifiable.</p>
      <div data-vt-coh><p class="hint">Chargement du classement…</p></div>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="vt-hemi-titre">
    <div class="wrap">
      <h2 id="vt-hemi-titre" class="section-title">L’hémicycle</h2>
      <p class="hint">Composition au ${vtDate(L.fin)}. Touche un groupe pour l’allumer.</p>
      <div class="vt-hemi-boite" data-vt-hemi>${hemicycleSvg(sieges, { titre: `Hémicycle : ${compo.map(([g, n]) => `${meta.groupes[g].sigle} ${n}`).join(', ')}` })}</div>
      <div class="vt-groupes" role="group" aria-label="Groupes">${compo.map(([g, n]) => `<button type="button" class="vt-groupe-btn" data-vt-groupe="${g}" aria-pressed="false"><span class="vt-pastille" data-couleur="${h(meta.groupes[g].couleur)}"></span>${h(meta.groupes[g].sigle)} <small>${n}</small></button>`).join('')}</div>
      <div class="vt-carte-groupe" data-vt-carte aria-live="polite"></div>
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="vt-proches-titre">
    <div class="wrap">
      <h2 id="vt-proches-titre" class="section-title">Qui vote avec qui ?</h2>
      <p class="hint">Part des scrutins où deux groupes ont pris la même position (pour, contre ou abstention), sur toute la législature.</p>
      <div class="vt-groupes" role="group" aria-label="Choisir un groupe">${groupesLeg.map((g) => `<button type="button" class="vt-groupe-btn${g === choix ? ' is-on' : ''}" data-vt-proche="${g}" aria-pressed="${g === choix}"><span class="vt-pastille" data-couleur="${h(meta.groupes[g].couleur)}"></span>${h(meta.groupes[g].sigle)}</button>`).join('')}</div>
      <div data-vt-proches>${vueProches(meta, stats, leg, choix)}</div>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="vt-liste-titre">
    <div class="wrap" id="vt-liste">
      <details class="vt-recherche" data-vt-recherche>
        <summary><h2 id="vt-liste-titre">Recherche avancée : tous les scrutins, un par un</h2></summary>
        <div class="vt-filtres" data-vt-filtres>
          <label class="visually-hidden" for="vt-q">Chercher un scrutin</label>
          <input id="vt-q" type="search" placeholder="Chercher : retraites, Smic, immigration, censure…" autocomplete="off">
          <div class="vt-filtres-ligne">
            <label>Année <select id="vt-annee">${annees.slice().reverse().map((a) => `<option value="${a}">${a}</option>`).join('')}<option value="tout">Toute la législature</option></select></label>
            <label>Type <select id="vt-type"><option value="">Tous</option><option value="important">Solennels et censures</option><option value="1">Solennels</option><option value="2">Motions de censure</option></select></label>
            <label>Thème <select id="vt-theme"><option value="">Tous</option>${meta.themes.map(([id, lib]) => `<option value="${id}">${h(lib)}</option>`).join('')}</select></label>
          </div>
        </div>
        ${legende}
        <p class="hint" data-vt-nb></p>
        <ol class="vt-scrutins" data-vt-scrutins></ol>
        <p><button type="button" class="btn btn-secondary" data-vt-plus hidden>Voir plus</button></p>
      </details>
      ${methode(meta)}
    </div>
  </section>`;
}

function vueProches(meta, stats, leg, g) {
  const autres = meta.groupes.map((x, i) => [x, i]).filter(([x, i]) => x.leg === leg && i !== g);
  const lignes = autres.map(([x, i]) => {
    const k = g < i ? `${g}-${i}` : `${i}-${g}`;
    const a = stats.accords[k];
    return a ? { x, i, taux: a[0], n: a[1] } : null;
  }).filter(Boolean).sort((a, b) => b.taux - a.taux);
  const G = meta.groupes[g];
  if (!lignes.length) return '<p>Pas assez de scrutins communs pour ce groupe.</p>';
  return `<p class="vt-proches-tete"><span class="vt-pastille" data-couleur="${h(G.couleur)}"></span><strong>${h(G.nom)}</strong> vote comme…</p>
    <ul class="vt-barres">${lignes.map((l) => `<li><span class="vt-barre-nom">${h(l.x.sigle)}</span><span class="vt-barre"><span class="vt-barre-plein" data-largeur="${l.taux}" data-couleur="${h(l.x.couleur)}"></span></span><span class="vt-barre-val">${pct(l.taux)}</span></li>`).join('')}</ul>
    <p class="hint">Calculé sur ${nf(lignes[0].n)} scrutins communs ou plus. Un taux élevé ne veut pas dire une alliance : deux groupes peuvent voter de la même façon pour des raisons opposées.</p>`;
}

function methode(meta) {
  return `<details class="vt-methode"><summary>D’où viennent ces chiffres ?</summary>
    <p>Source : ${h(meta.source)}, mise à jour du ${vtDate(meta.maj)}. Tous les scrutins publics depuis le ${vtDate(meta.debut)} : ${Object.entries(meta.legislatures).map(([l, v]) => `${nf(v.nb)} en ${l}e législature`).join(', ')}.</p>
    <p><strong>Position d’un groupe</strong> : la position majoritaire publiée par l’Assemblée. <strong>Cohésion</strong> : indice de Rice (100 % = tout le groupe vote pareil). <strong>Participation</strong> : la plupart des scrutins portent sur des amendements examinés devant quelques dizaines de députés ; un taux faible sur l’ensemble ne veut pas dire absentéisme. Le taux sur les scrutins solennels et les motions de censure est plus parlant.</p>
    <p>Les « mises au point » (députés qui signalent après coup une erreur de vote) ne modifient pas le résultat officiel et ne sont pas prises en compte. Les thèmes sont attribués automatiquement d’après le titre : c’est un repère, pas un classement officiel.</p>
  </details>`;
}

// ─── cohérence programme / votes ────────────────────────────────────────────
const VERDICTS = { coherent: ['Cohérent', 'vt-v-ok'], incoherent: ['Incohérent', 'vt-v-ko'], abstention: ['Abstention', 'vt-v-mi'], nuance: ['Nuancé', 'vt-v-nu'], absent: ['Pas de vote du groupe', 'vt-v-nu'] };
export function vtVerdict(pos, attendu, nuance) {
  if (nuance) return 'nuance';
  if (pos === undefined || pos < 0 || pos > 2) return 'absent';
  const p = ['pour', 'contre', 'abstention'][pos];
  if (p === attendu) return 'coherent';
  return p === 'abstention' ? 'abstention' : 'incoherent';
}

function lienSujet(href, date, d) {
  return `<a class="vt-sujet-lien" href="${href}"><strong>${h(d.sujet)}</strong><span class="vt-sujet-nature">${vtDate(date)} · ${h(d.nature)}</span></a>`;
}

const POSTURE = {
  censure: ['A voté la censure', 'vt-v-ok'],
  'pas-censure': ['N’a pas voté la censure', 'vt-v-ko'],
  sauve: ['A sauvé le gouvernement', 'vt-v-ko vt-v-fort'],
  oppose: ['A voté contre', 'vt-v-ok'],
  abstention: ['S’est abstenu', 'vt-v-mi'],
  'abstention-decisive': ['Abstention qui a fait passer le texte', 'vt-v-ko vt-v-fort'],
  soutien: ['A voté pour le texte du gouvernement', 'vt-v-ko'],
  'soutien-decisif': ['Voix décisives pour le gouvernement', 'vt-v-ko vt-v-fort'],
  'soutien-camp': ['A soutenu le texte', 'vt-v-ok'],
  'abstention-camp': ['S’est abstenu', 'vt-v-mi'],
  'contre-camp': ['A voté contre le gouvernement', 'vt-v-ko'],
  'pas-censure-camp': ['N’a pas voté la censure', 'vt-v-ok'],
  'censure-camp': ['A voté la censure', 'vt-v-ko'],
};

function detailPosture(coh, x, membres) {
  const items = (coh.posture?.[x.g.leg] || []).map((it) => ({ it, v: membres.map((m) => it.verdicts[m]).find(Boolean) })).filter((y) => y.v);
  if (!items.length) return '';
  const role = x.s.role;
  const decisifs = items.filter((y) => /decisi|sauve/.test(y.v[0]));
  const ligne = ({ it, v }) => `<li>
      <span class="vt-verdict ${POSTURE[v[0]][1]}">${h(POSTURE[v[0]][0])}</span>
      ${lienSujet(`#/votes/s/${x.g.leg}-${it.num}`, it.date, vtDecrire(it.titre, it.dossier, it.type))}
      <span class="hint">${it.kind === 'censure' ? `Motion ${it.adopte ? 'adoptée' : 'rejetée'} : ${nf(it.pour)} voix pour, ${nf(it.requis || 289)} nécessaires.` : `Texte ${it.adopte ? 'adopté' : 'rejeté'} : ${nf(it.pour)} pour, ${nf(it.contre)} contre.`}${v[0] === 'sauve' ? ' Avec les voix de ce groupe, la motion était adoptée et le gouvernement renversé.' : ''}${/decisi/.test(v[0]) ? ' Si ce groupe avait voté contre, le texte était rejeté.' : ''}</span>
    </li>`;
  return `<h3 class="vt-coh-sous">${role === 'opposition' ? 'Opposition affichée, opposition votée ?' : 'Dans le camp du gouvernement : le soutient-il vraiment ?'} <span class="vt-badge-score">${pct(x.s.posture.score)}</span></h3>
    <p class="hint">${role === 'opposition'
    ? `Sur ${items.length} votes clés (textes importants soutenus par la Macronie et motions de censure), ce groupe déclaré d’opposition s’est opposé, s’est abstenu ou a soutenu le gouvernement. ${decisifs.length ? `<strong>${decisifs.length} fois, son vote a été décisif</strong> : sans lui, le texte tombait ou le gouvernement était renversé.` : ''}`
    : `Sur ${items.length} votes clés (textes importants du gouvernement et motions de censure), ce groupe qui soutient le gouvernement l’a-t-il effectivement soutenu ?`}</p>
    ${x.s.exception ? `<p class="vt-note">${h(x.s.exception)}</p>` : ''}
    ${decisifs.length ? `<ul class="vt-coh-scrutins">${decisifs.map(ligne).join('')}</ul>` : ''}
    <details class="vt-coh-tous"><summary>Les ${items.length} votes clés</summary><ul class="vt-coh-scrutins">${items.map(ligne).join('')}</ul></details>`;
}

function vueCoherence(meta, coh, leg, choisi) {
  const lignes = Object.entries(coh.scores).map(([gi, s]) => ({ gi: Number(gi), s, g: meta.groupes[gi], f: coh.familles.find((x) => x.id === s.famille) }))
    .filter((x) => x.g?.leg === leg && x.s.score !== null && x.s.score !== undefined)
    .map((x) => ({ ...x, hors: Boolean(x.f?.horsClassement) || x.s.programme === null || x.s.programme === undefined }))
    .sort((a, b) => Number(a.hors) - Number(b.hors) || b.s.score - a.s.score || (b.s.comptes || 0) - (a.s.comptes || 0));
  if (!lignes.length) return '<p>Pas encore de données pour cette législature.</p>';
  const actif = lignes.find((x) => x.gi === choisi) || null;
  return `<ol class="vt-coh-classement">${lignes.map((x, k) => `<li class="${x.hors ? 'vt-coh-hors' : ''}">
      <button type="button" class="vt-coh-ligne${actif?.gi === x.gi ? ' is-on' : ''}" data-vt-coh-g="${x.gi}" aria-expanded="${actif?.gi === x.gi}">
        <span class="vt-coh-rang">${x.hors ? '—' : k + 1}</span>
        <span class="vt-barre-nom"><span class="vt-pastille" data-couleur="${h(x.g.couleur)}"></span> ${h(x.g.sigle)}</span>
        <span class="vt-barre"><span class="vt-barre-plein" data-largeur="${x.s.score}" data-couleur="${h(x.g.couleur)}"></span></span>
        <span class="vt-barre-val">${pct(x.s.score)}</span>
      </button>
      <p class="vt-coh-detail-ligne">Programme : <strong>${pct(x.s.programme)}</strong> · ${x.s.role === 'opposition' ? 'Opposition réelle' : x.s.role === 'soutien' ? 'Soutien réel au gouvernement' : 'Posture'} : <strong>${pct(x.s.posture?.score)}</strong>${x.s.posture?.decisifs ? ` · <span class="vt-decisifs">${x.s.posture.decisifs} vote${x.s.posture.decisifs > 1 ? 's' : ''} décisif${x.s.posture.decisifs > 1 ? 's' : ''} pour le gouvernement</span>` : ''}${x.hors ? ' · hors classement (pas de programme électoral commun)' : ''}</p>
    </li>`).join('')}</ol>
    <div data-vt-coh-detail>${actif ? detailCoherence(meta, coh, actif) : '<p class="hint">Touche un groupe pour voir ses engagements, vote par vote.</p>'}</div>
    <details class="vt-methode" open><summary>Comment lire ce classement</summary>
      <p><strong>Un score élevé veut dire qu’un groupe vote comme il l’a promis, pas que ses promesses sont bonnes.</strong> Un parti peut être parfaitement cohérent avec un programme que l’on combat : la cohérence se discute avec les faits, le fond avec les fiches de la bibliothèque.</p>
      <p><strong>Le score final est la moyenne de deux notes.</strong> 1) <strong>Programme</strong> : le groupe vote-t-il ses engagements ? 2) <strong>Posture</strong> : le groupe vote-t-il comme ce qu’il dit être face au gouvernement ? Un groupe déclaré d’opposition (déclarations officielles à l’Assemblée) perd des points quand il vote un texte important soutenu par la Macronie (budgets, projets de loi en scrutin solennel), quand il s’abstient (demi-point, zéro si son abstention a fait passer le texte) et quand il ne vote pas une motion de censure (zéro ; « a sauvé le gouvernement » si ses voix suffisaient à le renverser). Un groupe du camp gouvernemental perd des points, à l’inverse, quand il vote contre ces textes ou vote la censure.</p>
      <p>Engagements : les mesures phares mises en avant par les programmes eux-mêmes (8 à 14 par famille politique), chacune citée et reliée aux scrutins qui portent directement dessus. Cohérent = le groupe a voté comme l’engagement l’impliquait ; incohérent = le contraire ; abstention = un demi-point ; vote « nuancé » (texte qui mélange la mesure et autre chose que le groupe combat) ou sans vote du groupe = hors calcul. Pour la note « programme », les motions de censure ne comptent pas (elles n’enregistrent que les voix « pour ») ; elles comptent pour la note « posture ». Position d’un groupe = position majoritaire de ses députés qui ont voté ; pour une motion de censure, le groupe « vote la censure » si au moins la moitié de ses membres l’ont votée. Toutes les motions comptent, quel que soit le groupe qui l’a déposée.</p>
      ${(coh.horsScrutin || []).filter((x) => x.leg === leg).map((x) => `<p><strong>Hors calcul : ${h(x.titre)}.</strong> ${h(x.texte)} <a href="${h(x.source.url)}" target="_blank" rel="noopener noreferrer">${h(x.source.organisme)}, ${h(x.source.date)}</a>.</p>`).join('')}
      ${coh.sources?.[leg] ? `<p>Groupes déclarés d’opposition : <a href="${h(coh.sources[leg].url)}" target="_blank" rel="noopener noreferrer">${h(coh.sources[leg].titre)}</a>.</p>` : ''}
      <p>Limites : le choix des engagements et des scrutins reste un travail éditorial, publié pour pouvoir être contesté ; certaines promesses n’ont jamais été soumises au vote ; le petit nombre de scrutins par groupe rend un écart de quelques points peu significatif. Mise à jour : ${vtDate(coh.maj)}.</p>
    </details>`;
}

function detailCoherence(meta, coh, x) {
  const membres = x.s.membres || [x.gi];
  const f = x.f || { nom: '—', programmes: [], engagements: [], note: 'Pas de programme électoral commun pour ce groupe dans cette législature : seule sa posture face au gouvernement est évaluée.' };
  const voteDe = (s) => { const k = membres.find((m) => s.votes[m] !== undefined); return k === undefined ? undefined : s.votes[k]; };
  const prog = (id) => f.programmes.find((p) => p.id === id);
  const engagements = f.engagements.map((e) => ({ e, sc: e.scrutins.filter((s) => voteDe(s) !== undefined) }))
    .filter(({ e, sc }) => sc.length || !e.scrutins.length);
  return `<div class="vt-carte vt-coh-carte">
    <p class="vt-proches-tete"><span class="vt-pastille" data-couleur="${h(x.g.couleur)}"></span><strong>${h(x.g.nom)}</strong></p>
    <p class="hint">Famille : ${h(f.nom)}. Programmes : ${f.programmes.map((p) => `<a href="${h(p.url)}" target="_blank" rel="noopener noreferrer">${h(p.titre)}</a> (${h(p.organisme)}, ${h(p.date)})`).join(' ; ')}.</p>
    ${f.note ? `<p class="vt-note">${h(f.note)}</p>` : ''}
    ${detailPosture(coh, x, membres)}
    <h3 class="vt-coh-sous">Ses engagements de programme <span class="vt-badge-score">${pct(x.s.programme)}</span></h3>
    <ol class="vt-coh-engagements">${engagements.map(({ e, sc }) => `<li>
      <h3>${h(e.engagement)}</h3>
      <blockquote>« ${h(e.citation)} » <cite>${h(prog(e.programme)?.titre || '')}${e.page ? `, ${h(e.page)}` : ''}</cite></blockquote>
      ${sc.length ? `<ul class="vt-coh-scrutins">${sc.map((s) => { const v = vtVerdict(voteDe(s), s.attendu, s.nuance); return `<li>
        <span class="vt-verdict ${VERDICTS[v][1]}">${VERDICTS[v][0]}</span>
        ${lienSujet(`#/votes/s/${s.leg}-${s.num}`, s.date, vtDecrire(s.titre, s.dossier, s.type))}
        <span class="hint">Vote attendu : ${h(s.attendu)} · vote du groupe : ${h(['pour', 'contre', 'abstention'][voteDe(s)] || 'aucun')}. ${h(s.lien)}</span>
        ${s.nuance ? `<span class="hint"><strong>Nuance :</strong> ${h(s.nuance)}</span>` : ''}
      </li>`; }).join('')}</ul>` : '<p class="hint">Jamais soumis au vote : hors calcul.</p>'}
    </li>`).join('')}</ol>
  </div>`;
}

// ─── vue « scrutin » ─────────────────────────────────────────────────────────
async function vueScrutin(meta, leg, num) {
  const r = await anneeDuScrutin(meta, leg, num);
  if (!r) throw new Error('Scrutin introuvable.');
  const nomi = (await charger(`l${leg}/n/${Math.floor(num / meta.legislatures[leg].paquet)}.json`))[num] || [[], [], [], []];
  const [, date, type, adopte, titre, dossier, pour, contre, abst, theme] = r;
  const position = new Map();
  nomi.forEach((l, p) => l.forEach((i) => position.set(i, p)));
  // sièges : tous les députés en mandat ce jour-là, par groupe puis par vote
  const presents = meta.deputes.map((d, i) => [d, i]).filter(([d]) => enMandat(d, leg, date));
  for (const [i] of position) if (!presents.some(([, j]) => j === i)) presents.push([meta.deputes[i], i]);
  const lignes = presents.map(([d, i]) => ({ d, i, g: groupeA(d, leg, date), p: position.has(i) ? position.get(i) : 4 }))
    .sort((a, b) => (meta.groupes[a.g]?.ordre ?? 99) - (meta.groupes[b.g]?.ordre ?? 99) || a.p - b.p);
  const sieges = lignes.map((l) => ({ classe: CLASSE_POS[l.p] || 'vt-x', titre: `${nomDepute(l.d)} (${meta.groupes[l.g]?.sigle || '?'}) : ${['pour', 'contre', 'abstention', 'non-votant', 'n’a pas voté'][l.p]}`, groupe: l.g }));
  const parGroupe = new Map();
  for (const l of lignes) { if (!parGroupe.has(l.g)) parGroupe.set(l.g, [[], [], [], [], []]); parGroupe.get(l.g)[l.p].push(l); }
  const th = meta.themes.find(([id]) => id === theme);
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p><a class="link-strong" href="#/votes?leg=${leg}">← Tous les votes</a></p>
      <p class="vt-scrutin-haut"><span class="vt-res ${adopte ? 'vt-res--ok' : 'vt-res--ko'}">${adopte ? 'Adopté' : 'Rejeté'}</span><span class="vt-type">${h(VT_TYPES[type])}</span><time>${vtDate(date)}</time>${th ? `<span class="vt-theme"><span aria-hidden="true">${th[2]}</span> ${h(th[1])}</span>` : ''}</p>
      ${(() => { const d = vtDecrire(titre, dossier, type); return `
      <h1 class="vt-scrutin-h1">${h(d.sujet)}</h1>
      <p class="vt-scrutin-nature vt-scrutin-nature--grand">${h(d.nature)}${d.lecture ? ` <span class="vt-lecture">${h(d.lecture)}</span>` : ''}</p>
      <div class="vt-explique"><p><strong>Ce que veut dire ce vote</strong></p><p>${h(d.explication)}</p>${adopte !== undefined ? `<p>Résultat : <strong>${adopte ? 'adopté' : 'rejeté'}</strong>.</p>` : ''}</div>
      <details class="vt-officiel"><summary>Intitulé officiel du scrutin</summary><p>${h(d.officiel)}</p>${dossier ? `<p class="hint">Dossier législatif : ${h(dossier)}</p>` : ''}</details>`; })()}
      <div class="vt-totaux"><p class="vt-total vt-total--p"><strong>${nf(pour)}</strong> pour</p><p class="vt-total vt-total--c"><strong>${nf(contre)}</strong> contre</p><p class="vt-total vt-total--a"><strong>${nf(abst)}</strong> abstentions</p></div>
      <div class="vt-hemi-boite">${hemicycleSvg(sieges, { titre: `Votes des députés : ${pour} pour, ${contre} contre, ${abst} abstentions` })}</div>
      ${legendeSieges}
      ${type === 2 ? `<p class="vt-note">Motion de censure : seuls les votes <strong>pour</strong> sont comptés. Il en faut la majorité absolue des députés (289 quand l’Assemblée est au complet) pour renverser le gouvernement ; ne pas voter revient à la rejeter.</p>` : ''}
      <h2 class="section-title">Groupe par groupe</h2>
      <ul class="vt-gp-liste">${[...parGroupe.entries()].filter(([g]) => meta.groupes[g]).map(([g, ps]) => {
        const G = meta.groupes[g]; const total = ps.reduce((n, l) => n + l.length, 0) || 1;
        return `<li class="vt-gp">
          <p class="vt-gp-tete"><span class="vt-pastille" data-couleur="${h(G.couleur)}"></span><strong>${h(G.sigle)}</strong> <span class="hint">${h(G.nom)}</span></p>
          <span class="vt-pile" aria-hidden="true">${ps.slice(0, 4).map((l, p) => (l.length ? `<span class="vt-pile-${p}" data-largeur="${Math.round((l.length / total) * 1000) / 10}"></span>` : '')).join('')}</span>
          <p class="vt-gp-compte">${ps.slice(0, 3).map((l, p) => `${l.length} ${VT_POSITIONS[p]}`).join(' · ')}${ps[4].length ? ` · ${ps[4].length} sans vote` : ''}</p>
          <details><summary>Les députés</summary>${ps.slice(0, 4).map((l, p) => (l.length ? `<p><strong>${['Pour', 'Contre', 'Abstention', 'Non-votants'][p]} :</strong> ${l.map((x) => `<a href="#/votes/d/${h(x.d[0])}?leg=${leg}">${h(nomDepute(x.d))}</a>`).join(', ')}</p>` : '')).join('')}</details>
        </li>`;
      }).join('')}</ul>
      <p><a class="btn btn-secondary" href="https://www.assemblee-nationale.fr/dyn/${leg}/scrutins/${num}" target="_blank" rel="noopener noreferrer">Voir le scrutin n° ${num} sur le site de l’Assemblée<span class="visually-hidden"> (nouvel onglet)</span></a></p>
      ${methode(meta)}
    </div>
  </section>`;
}

// ─── textes de loi : carte, page d'un thème, page d'un texte ─────────────────
const themesDe = (meta) => Object.fromEntries(meta.themes.map(([id, lib, ico]) => [id, [lib, ico]]));
const lignesDe = async (meta, leg, nums) => {
  const voulus = new Set(nums);
  const annees = Object.entries(meta.legislatures[leg]?.annees || {}).filter(([, [min, max]]) => nums.some((n) => n >= min && n <= max)).map(([an]) => an);
  const l = (await Promise.all(annees.map((an) => charger(`l${leg}/${an}.json`)))).flat();
  return l.filter((r) => voulus.has(r[0]));
};

function carteTexte(t, meta, leg, themes) {
  const r = t.cle;
  const d = vtDecrire(r[4], r[5], r[2]);
  const th = themes[t.theme];
  const groupes = [...r[10]].sort((a, b) => (meta.groupes[a[0]]?.ordre ?? 99) - (meta.groupes[b[0]]?.ordre ?? 99));
  return `<li class="vt-texte vt-texte--${h(t.theme)}">
    <a href="#/votes/texte/${leg}-${t.id}">
      <p class="vt-scrutin-haut">${t.cleEstFinale ? `<span class="vt-res ${r[3] ? 'vt-res--ok' : 'vt-res--ko'}">${r[3] ? 'Adopté' : 'Rejeté'}</span>` : '<span class="vt-res vt-res--encours">En cours</span>'}<time>${vtDate(t.fin)}</time>${th ? `<span class="vt-theme"><span aria-hidden="true">${th[1]}</span> ${h(th[0])}</span>` : ''}</p>
      <p class="vt-texte-titre">${h(t.sujet)}</p>
      <p class="vt-scrutin-nature">${t.cleEstFinale ? h(d.nature) : 'Pas encore de vote final en scrutin public'}${d.lecture && t.cleEstFinale ? ` <span class="vt-lecture">${h(d.lecture)}</span>` : ''}</p>
      ${t.cleEstFinale ? `<p class="vt-scrutin-bas"><span class="vt-puces" aria-label="Position des groupes sur ce vote">${groupes.map((g) => barreGroupe(g, meta)).join('')}</span><span class="vt-compte">${nf(r[6])} pour · ${nf(r[7])} contre${r[8] ? ` · ${nf(r[8])} abst.` : ''}</span></p>` : ''}
      <p class="vt-texte-pied">${t.nb > 1 ? `${nf(t.nb)} votes sur ce texte (amendements compris)` : '1 vote'} <span aria-hidden="true">→</span></p>
    </a>
  </li>`;
}

async function vueTheme(meta, leg, theme, params) {
  const textes = await charger(`l${leg}/textes.json`);
  const themes = themesDe(meta);
  const th = themes[theme];
  const liste = textes.filter((t) => theme === 'tous' || t.theme === theme);
  const nbVotes = liste.reduce((n, t) => n + t.nb, 0);
  return `
  <section class="vt-hero vt-hero--court">
    <div class="wrap">
      <p><a class="vt-retour" href="#/votes?leg=${leg}">← Les votes</a></p>
      <h1 class="vt-titre vt-titre--moyen">${th ? `<span aria-hidden="true">${th[1]}</span> ${h(th[0])}` : 'Tous les textes'}</h1>
      <p class="vt-lede">${nf(liste.length)} textes, ${nf(nbVotes)} votes · ${h(LEG_LIB[leg])}</p>
      <nav class="vt-themes vt-themes--mini" aria-label="Autres thèmes">${meta.themes.filter(([id]) => meta.legislatures[leg].themes?.[id]).map(([id, lib, ico]) => `<a class="volet-chip${id === theme ? ' is-on' : ''}" href="#/votes/theme/${id}?leg=${leg}"><span aria-hidden="true">${ico}</span>${h(lib)}</a>`).join('')}</nav>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap">
      <div class="vt-filtres">
        <label class="visually-hidden" for="vt-tq">Chercher un texte</label>
        <input id="vt-tq" type="search" placeholder="Chercher un texte dans ce thème…" autocomplete="off">
        <div class="vt-filtres-ligne" role="group" aria-label="Afficher">
          <button type="button" class="volet-chip is-on" data-vt-tf="final" aria-pressed="true">Textes votés jusqu’au bout</button>
          <button type="button" class="volet-chip" data-vt-tf="tous" aria-pressed="false">Tous, y compris en cours</button>
        </div>
      </div>
      ${legende}
      <ol class="vt-textes" data-vt-textes data-leg="${leg}" data-theme="${h(theme)}"></ol>
      <p><button type="button" class="btn btn-secondary" data-vt-textes-plus hidden>Voir plus de textes</button></p>
    </div>
  </section>`;
}

function brancherTheme(app, meta) {
  colorer(app);
  const ol = app.querySelector('[data-vt-textes]');
  if (!ol) return;
  const leg = ol.dataset.leg; const theme = ol.dataset.theme; const themes = themesDe(meta);
  const plus = app.querySelector('[data-vt-textes-plus]'); const q = app.querySelector('#vt-tq');
  let filtre = 'final'; let choix = []; let affiches = 0;
  const afficher = () => {
    ol.insertAdjacentHTML('beforeend', choix.slice(affiches, affiches + 20).map((t) => carteTexte(t, meta, leg, themes)).join(''));
    affiches = Math.min(choix.length, affiches + 20); plus.hidden = affiches >= choix.length; colorer(ol);
  };
  const filtrer = async () => {
    const textes = await charger(`l${leg}/textes.json`);
    const mots = normaliser(q.value).split(' ').filter(Boolean);
    choix = textes.filter((t) => (theme === 'tous' || t.theme === theme) && (filtre === 'tous' || t.cleEstFinale) && mots.every((m) => normaliser(t.sujet).includes(m)));
    ol.innerHTML = choix.length ? '' : '<li class="hint">Aucun texte ne correspond.</li>'; affiches = 0; afficher();
  };
  app.querySelectorAll('[data-vt-tf]').forEach((b) => b.addEventListener('click', () => {
    filtre = b.dataset.vtTf;
    app.querySelectorAll('[data-vt-tf]').forEach((x) => { const on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    filtrer();
  }));
  let m = null; q.addEventListener('input', () => { clearTimeout(m); m = setTimeout(filtrer, 200); });
  plus.addEventListener('click', afficher);
  filtrer();
}

async function vueTexte(meta, leg, id) {
  const textes = await charger(`l${leg}/textes.json`);
  const t = textes.find((x) => x.id === id);
  if (!t) throw new Error('Texte introuvable.');
  const themes = themesDe(meta); const th = themes[t.theme];
  const lignes = (await lignesDe(meta, leg, t.tous)).sort((a, b) => b[0] - a[0]);
  const cles = lignes.filter((r) => t.cles.includes(r[0]));
  const autres = lignes.filter((r) => !t.cles.includes(r[0]));
  // amendements et articles rangés par article
  const parArticle = new Map();
  for (const r of autres) {
    const d = vtDecrire(r[4], r[5], r[2]);
    const k = d.article ? `Article ${d.article}` : /^Budget de la mission/.test(d.nature) ? 'Budget, mission par mission' : 'Autres votes';
    if (!parArticle.has(k)) parArticle.set(k, []);
    parArticle.get(k).push(r);
  }
  const ordreArticle = (k) => { const m = k.match(/^Article (premier|liminaire|unique|\d+)/); return !m ? 1e6 : m[1] === 'liminaire' ? 0 : m[1] === 'premier' || m[1] === 'unique' ? 1 : Number(m[1]); };
  const groupesArt = [...parArticle.entries()].sort((a, b) => ordreArticle(a[0]) - ordreArticle(b[0]) || a[0].localeCompare(b[0], 'fr', { numeric: true }));
  const d0 = vtDecrire((cles[0] || lignes[0])[4], (cles[0] || lignes[0])[5], (cles[0] || lignes[0])[2]);
  return `
  <section class="vt-hero vt-hero--court">
    <div class="wrap">
      <p><a class="vt-retour" href="#/votes/theme/${h(t.theme)}?leg=${leg}">← ${th ? h(th[0]) : 'Les votes'}</a></p>
      <p class="vt-texte-genre">${th ? `<span aria-hidden="true">${th[1]}</span> ${h(th[0])}` : ''}${t.genre ? ` · ${h(t.genre)}` : ''}</p>
      <h1 class="vt-titre vt-titre--moyen">${h(t.sujet)}</h1>
      <p class="vt-lede">${t.debut === t.fin ? `Voté le ${vtDate(t.fin)}` : `Votes du ${vtDate(t.debut)} au ${vtDate(t.fin)}`} · ${nf(t.nb)} vote${t.nb > 1 ? 's' : ''} en scrutin public</p>
    </div>
  </section>
  <section class="section section--tight">
    <div class="wrap">
      <h2 class="section-title">${cles.length ? 'Le vote qui compte' : 'Pas encore de vote final'}</h2>
      ${cles.length ? `<div class="vt-explique"><p>${h(vtDecrire(cles[0][4], cles[0][5], cles[0][2]).explication)}</p></div>${legende}<ol class="vt-scrutins vt-scrutins--un">${cles.map((r) => carteScrutin(r, meta, leg, themes, { dansTexte: true })).join('')}</ol>`
    : `<p class="hint">Le texte n’a pas (encore) fait l’objet d’un vote final en scrutin public : il a pu être adopté à main levée, être toujours en discussion ou s’être arrêté. ${h(d0.genre || '')}</p>`}
      ${autres.length ? `<h2 class="section-title">Les amendements et articles (${nf(autres.length)})</h2>
      <p class="hint">Rangés par article. Chaque vote ouvre sa page détaillée : qui a voté quoi, député par député.</p>
      ${groupesArt.map(([k, rs]) => `<details class="vt-art"><summary><span>${h(k)}</span><small>${rs.length} vote${rs.length > 1 ? 's' : ''}</small></summary><ol class="vt-scrutins">${rs.map((r) => carteScrutin(r, meta, leg, themes, { dansTexte: true })).join('')}</ol></details>`).join('')}` : ''}
    </div>
  </section>`;
}

// ─── vue « député » ──────────────────────────────────────────────────────────
async function vueDepute(meta, id, legDemande) {
  const i = meta.deputes.findIndex((d) => d[0] === id);
  if (i < 0) throw new Error('Député introuvable.');
  const d = meta.deputes[i];
  const legs = Object.keys(d[4]).filter((l) => meta.legislatures[l]).sort().reverse();
  const leg = legs.includes(legDemande) ? legDemande : legs[0];
  const [fichier, stats] = await Promise.all([charger(`d/${id}.json`), charger(`l${leg}/stats.json`)]);
  const s = stats.deputes[i] || [0, 0, null, 0, 0];
  const l = d[4][leg];
  const groupes = l.groupes.map(([g, deb, fin]) => `${h(meta.groupes[g]?.sigle || '?')} (${vtDate(deb)}${fin ? ` – ${vtDate(fin)}` : ''})`).join(', ');
  const g = groupeA(d, leg, l.fin || meta.legislatures[leg].fin);
  return `
  <section class="section section--tight">
    <div class="wrap">
      <p><a class="link-strong" href="#/votes?leg=${leg}">← Tous les votes</a></p>
      <p class="vt-dep-tete"><span class="vt-pastille vt-pastille--grande" data-couleur="${h(meta.groupes[g]?.couleur || '#8D949A')}"></span><span><strong class="vt-dep-nom">${h(d[3])} ${h(nomDepute(d))}</strong><br><span class="hint">${h(l.dep)}${l.circo ? `, ${h(l.circo)}${l.circo === '1' ? 're' : 'e'} circonscription` : ''} · ${groupes}</span></span></p>
      ${legs.length > 1 ? `<nav class="vt-legs" aria-label="Législature">${legs.map((x) => `<a class="volet-chip${x === leg ? ' is-on' : ''}" href="#/votes/d/${h(id)}?leg=${x}">${h(LEG_LIB[x])}</a>`).join('')}</nav>` : ''}
      <div class="vt-totaux">
        <p class="vt-total"><strong>${s[0] ? pct(Math.round((s[1] / s[0]) * 1000) / 10) : '—'}</strong> de participation<br><small>${nf(s[1])} votes sur ${nf(s[0])} scrutins</small></p>
        <p class="vt-total"><strong>${s[3] ? pct(Math.round((s[4] / s[3]) * 1000) / 10) : '—'}</strong> aux votes solennels<br><small>et motions de censure</small></p>
        <p class="vt-total"><strong>${pct(s[2])}</strong> avec son groupe<br><small>quand ${d[3] === 'Mme' ? 'elle' : 'il'} a voté</small></p>
      </div>
      ${l.president ? `<p class="vt-note">Présidence de l’Assemblée (${vtDate(l.president[0])}${l.president[1] ? ` – ${vtDate(l.president[1])}` : ''}) : par tradition, le président ou la présidente ne prend pas part aux votes. Une participation faible n’a donc rien d’un absentéisme.</p>` : ''}
      <h2 class="section-title">Ses votes</h2>
      <div class="vt-dep-filtres">
        <div class="vt-filtres-ligne" role="group" aria-label="Quels votes">${[['cles', 'Votes finaux et censures'], ['tout', 'Tout, amendements compris']].map(([f, lib], k) => `<button type="button" class="volet-chip${k ? '' : ' is-on'}" data-vt-dep-portee="${f}" aria-pressed="${!k}">${lib}</button>`).join('')}</div>
        <div class="vt-filtres-ligne" role="group" aria-label="Thème" data-vt-dep-themes></div>
        <div class="vt-filtres-ligne" role="group" aria-label="Sa position">${['tous', 'P', 'C', 'A', 'divergent'].map((f, k) => `<button type="button" class="volet-chip volet-chip--petit${k ? '' : ' is-on'}" data-vt-dep-filtre="${f}" aria-pressed="${!k}">${{ tous: 'Toutes positions', P: 'Pour', C: 'Contre', A: 'Abstention', divergent: 'Contre son groupe' }[f]}</button>`).join('')}</div>
      </div>
      <p class="hint" data-vt-dep-nb></p>
      <ol class="vt-scrutins" data-vt-dep-votes data-leg="${leg}" data-i="${i}"></ol>
      <p><button type="button" class="btn btn-secondary" data-vt-dep-plus hidden>Voir plus</button></p>
      <p class="hint">Positions telles que publiées par l’Assemblée (« participation » : scrutins où le député a voté pour, contre ou s’est abstenu, pendant son mandat).</p>
    </div>
  </section>`;
}

// ─── branchements ────────────────────────────────────────────────────────────
function colorer(root) {
  for (const el of root.querySelectorAll('[data-couleur]')) el.style.background = el.dataset.couleur;
  requestAnimationFrame(() => {
    for (const el of root.querySelectorAll('[data-largeur]')) {
      el.style.width = `${el.dataset.largeur}%`;
      if (el.dataset.couleur) el.style.background = el.dataset.couleur;
    }
  });
}

function brancherAccueil(app, meta, stats, leg) {
  const themes = Object.fromEntries(meta.themes.map(([id, lib, ico]) => [id, [lib, ico]]));
  colorer(app);
  // hémicycle : allumer un groupe
  const svg = app.querySelector('[data-vt-hemi] svg');
  const carte = app.querySelector('[data-vt-carte]');
  let allume = null;
  app.querySelectorAll('[data-vt-groupe]').forEach((b) => b.addEventListener('click', () => {
    const g = Number(b.dataset.vtGroupe);
    allume = allume === g ? null : g;
    app.querySelectorAll('[data-vt-groupe]').forEach((x) => x.setAttribute('aria-pressed', String(Number(x.dataset.vtGroupe) === allume)));
    svg.classList.toggle('vt-focus', allume !== null);
    svg.querySelectorAll('circle').forEach((c) => c.classList.toggle('is-on', Number(c.dataset.g) === allume));
    if (allume === null) { carte.innerHTML = ''; return; }
    const G = meta.groupes[g]; const st = stats.groupes[g] || {};
    const proches = meta.groupes.map((x, i) => [x, i]).filter(([x, i]) => x.leg === leg && i !== g)
      .map(([x, i]) => [x, stats.accords[g < i ? `${g}-${i}` : `${i}-${g}`]]).filter(([, a]) => a).sort((a, b) => b[1][0] - a[1][0]);
    carte.innerHTML = `<div class="vt-carte">
      <p class="vt-proches-tete"><span class="vt-pastille" data-couleur="${h(G.couleur)}"></span><strong>${h(G.nom)}</strong></p>
      <div class="vt-totaux">
        <p class="vt-total"><strong>${pct(st.cohesion)}</strong> de cohésion</p>
        <p class="vt-total"><strong>${pct(st.participationSolennels)}</strong> de présence aux votes solennels</p>
        ${proches.length ? `<p class="vt-total"><strong>${h(proches[0][0].sigle)}</strong> son plus proche (${pct(proches[0][1][0])})</p>` : ''}
      </div>
      <p><a class="link-strong" href="#/votes?leg=${leg}&g=${g}">Qui vote avec ${h(G.sigle)} ?</a></p>
    </div>`;
    colorer(carte);
  }));
  // qui vote avec qui
  const zone = app.querySelector('[data-vt-proches]');
  app.querySelectorAll('[data-vt-proche]').forEach((b) => b.addEventListener('click', () => {
    const g = Number(b.dataset.vtProche);
    app.querySelectorAll('[data-vt-proche]').forEach((x) => { const on = Number(x.dataset.vtProche) === g; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
    zone.innerHTML = vueProches(meta, stats, leg, g);
    colorer(zone);
  }));
  // liste des scrutins
  const liste = app.querySelector('[data-vt-scrutins]');
  const plus = app.querySelector('[data-vt-plus]');
  const nb = app.querySelector('[data-vt-nb]');
  const champs = { q: app.querySelector('#vt-q'), annee: app.querySelector('#vt-annee'), type: app.querySelector('#vt-type'), theme: app.querySelector('#vt-theme') };
  let resultats = []; let affiches = 0; let jeton = 0;
  const afficher = () => {
    liste.insertAdjacentHTML('beforeend', resultats.slice(affiches, affiches + PAR_PAGE).map((r) => carteScrutin(r, meta, leg, themes)).join(''));
    affiches = Math.min(resultats.length, affiches + PAR_PAGE);
    plus.hidden = affiches >= resultats.length;
  };
  const filtrer = async () => {
    const mon = ++jeton;
    nb.textContent = 'Chargement…';
    const lignes = champs.annee.value === 'tout' ? await tousLesScrutins(meta, leg) : await charger(`l${leg}/${champs.annee.value}.json`);
    if (mon !== jeton) return;
    const mots = normaliser(champs.q.value).split(' ').filter(Boolean);
    const t = champs.type.value; const th = champs.theme.value;
    resultats = lignes.filter((r) => (!t || (t === 'important' ? r[2] >= 1 : String(r[2]) === t))
      && (!th || r[9] === th)
      && (!mots.length || mots.every((m) => normaliser(`${r[4]} ${r[5] || ''} ${themes[r[9]]?.[0] || ''}`).includes(m))))
      .sort((a, b) => b[0] - a[0]);
    liste.innerHTML = ''; affiches = 0;
    nb.textContent = `${nf(resultats.length)} scrutin${resultats.length > 1 ? 's' : ''}`;
    afficher();
  };
  let minuterie = null;
  champs.q.addEventListener('input', () => { clearTimeout(minuterie); minuterie = setTimeout(filtrer, 250); });
  for (const k of ['annee', 'type', 'theme']) champs[k].addEventListener('change', filtrer);
  plus.addEventListener('click', afficher);
  const boite = app.querySelector('[data-vt-recherche]');
  let lancee = false;
  boite?.addEventListener('toggle', () => { if (boite.open && !lancee) { lancee = true; filtrer().catch((e) => { nb.textContent = e.message; }); } });
  // à la une : les derniers textes votés
  const une = app.querySelector('[data-vt-une]');
  if (une) {
    charger(`l${leg}/textes.json`).then((textes) => {
      const recents = textes.filter((x) => x.cleEstFinale).slice(0, 8);
      une.innerHTML = recents.map((x) => carteTexte(x, meta, leg, themes)).join('') || '<li class="hint">Aucun texte pour l’instant.</li>';
      colorer(une);
    }).catch((e) => { une.innerHTML = `<li class="hint">${h(e.message)}</li>`; });
  }
  // cohérence (fichier séparé, léger)
  const zc = app.querySelector('[data-vt-coh]');
  if (zc) {
    charger('coherence.json').then((coh) => {
      let choisi = null;
      const dessiner = () => { zc.innerHTML = vueCoherence(meta, coh, leg, choisi); colorer(zc); };
      dessiner();
      zc.addEventListener('click', (e) => {
        const b = e.target.closest('[data-vt-coh-g]');
        if (!b) return;
        choisi = choisi === Number(b.dataset.vtCohG) ? null : Number(b.dataset.vtCohG);
        dessiner();
        zc.querySelector('[data-vt-coh-detail]')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      });
    }).catch(() => { zc.innerHTML = '<p class="hint">Le classement de cohérence n’est pas encore publié sur ce site.</p>'; });
  }
  // recherche de député
  const q = app.querySelector('#vt-dep-q'); const res = app.querySelector('[data-vt-dep-res]');
  q.addEventListener('input', () => {
    const m = normaliser(q.value);
    if (m.length < 2) { res.innerHTML = ''; return; }
    const trouves = meta.deputes.filter((d) => d[4][leg] && normaliser(`${d[1]} ${d[2]} ${d[2]} ${d[1]}`).includes(m)).slice(0, 8);
    res.innerHTML = trouves.length ? trouves.map((d) => { const g = meta.groupes[groupeA(d, leg, d[4][leg].fin || meta.legislatures[leg].fin)]; return `<li><a href="#/votes/d/${h(d[0])}?leg=${leg}"><span class="vt-pastille" data-couleur="${h(g?.couleur || '#8D949A')}"></span>${h(nomDepute(d))} <span class="hint">${h(g?.sigle || '')} · ${h(d[4][leg].dep)}</span></a></li>`; }).join('') : '<li class="hint">Aucun député de cette législature ne correspond.</li>';
    colorer(res);
  });
}

function brancherDepute(app, meta) {
  colorer(app);
  const liste = app.querySelector('[data-vt-dep-votes]');
  if (!liste) return;
  const leg = liste.dataset.leg; const i = Number(liste.dataset.i); const d = meta.deputes[i];
  const themes = themesDe(meta);
  const plus = app.querySelector('[data-vt-dep-plus]'); const nb = app.querySelector('[data-vt-dep-nb]');
  const zoneThemes = app.querySelector('[data-vt-dep-themes]');
  let filtre = 'tous'; let portee = 'cles'; let theme = ''; let affiches = 0; let jeton = 0; let tout = null;
  const lignes = async () => {
    const [f, textes, tous] = await Promise.all([charger(`d/${d[0]}.json`), charger(`l${leg}/textes.json`), tousLesScrutins(meta, leg)]);
    const pos = f.positions[leg] || '';
    const cles = new Set(textes.flatMap((t) => t.cles));
    const themeDuVote = new Map(); for (const t of textes) for (const n of t.tous) themeDuVote.set(n, t.theme);
    return tous.filter((r) => ['P', 'C', 'A'].includes(pos[r[0] - 1])).map((r) => {
      const p = LETTRE_POS[pos[r[0] - 1]];
      const g = groupeA(d, leg, r[1]);
      const pg = r[10].find((x) => x[0] === g)?.[1];
      return { r, p, cle: cles.has(r[0]), theme: themeDuVote.get(r[0]) || r[9], divergent: pg !== undefined && pg >= 0 && pg <= 2 && pg !== p };
    }).sort((a, b) => b.r[0] - a.r[0]);
  };
  const dessinerThemes = () => {
    const base = tout.filter((x) => portee === 'tout' || x.cle);
    const comptes = {}; for (const x of base) comptes[x.theme] = (comptes[x.theme] || 0) + 1;
    zoneThemes.innerHTML = `<button type="button" class="volet-chip volet-chip--petit${theme ? '' : ' is-on'}" data-vt-dep-theme="" aria-pressed="${!theme}">Tous les thèmes (${base.length})</button>${meta.themes.filter(([id]) => comptes[id]).map(([id, lib, ico]) => `<button type="button" class="volet-chip volet-chip--petit${theme === id ? ' is-on' : ''}" data-vt-dep-theme="${id}" aria-pressed="${theme === id}"><span aria-hidden="true">${ico}</span>${h(lib)} (${comptes[id]})</button>`).join('')}`;
  };
  const rendre = async (ajouter) => {
    const mon = ++jeton;
    if (!tout) { liste.innerHTML = '<li class="hint">Chargement des votes…</li>'; tout = await lignes(); }
    if (mon !== jeton) return;
    if (!ajouter) dessinerThemes();
    const choix = tout.filter((x) => (portee === 'tout' || x.cle) && (!theme || x.theme === theme) && (filtre === 'tous' || (filtre === 'divergent' ? x.divergent : x.p === LETTRE_POS[filtre])));
    if (!ajouter) { liste.innerHTML = ''; affiches = 0; }
    nb.textContent = `${nf(choix.length)} vote${choix.length > 1 ? 's' : ''}`;
    if (!choix.length) { liste.innerHTML = '<li class="hint">Aucun vote dans cette catégorie.</li>'; plus.hidden = true; return; }
    liste.insertAdjacentHTML('beforeend', choix.slice(affiches, affiches + PAR_PAGE).map((x) => carteScrutin(x.r, meta, leg, themes)
      .replace('<p class="vt-scrutin-haut">', `<p class="vt-scrutin-haut"><span class="vt-sa-pos ${CLASSE_POS[x.p]}">A voté ${VT_POSITIONS[x.p]}</span>${x.divergent ? '<span class="vt-divergent">contre son groupe</span>' : ''}`)).join(''));
    affiches = Math.min(choix.length, affiches + PAR_PAGE);
    plus.hidden = affiches >= choix.length;
  };
  const basculer = (sel, attr, valeur) => app.querySelectorAll(sel).forEach((x) => { const on = x.dataset[attr] === valeur; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', String(on)); });
  app.addEventListener('click', (e) => {
    const f = e.target.closest('[data-vt-dep-filtre]'); const po = e.target.closest('[data-vt-dep-portee]'); const th = e.target.closest('[data-vt-dep-theme]');
    if (f) { filtre = f.dataset.vtDepFiltre; basculer('[data-vt-dep-filtre]', 'vtDepFiltre', filtre); rendre(false); }
    else if (po) { portee = po.dataset.vtDepPortee; theme = ''; basculer('[data-vt-dep-portee]', 'vtDepPortee', portee); rendre(false); }
    else if (th) { theme = th.dataset.vtDepTheme; rendre(false); }
  });
  plus.addEventListener('click', () => rendre(true));
  rendre(false).catch((e) => { liste.innerHTML = `<li class="hint">${h(e.message)}</li>`; });
}

/** Point d'entrée : dessine la route /votes… dans `app` (élément). */
export async function rendreVotes(app, path, params, { estToujours = () => true } = {}) {
  const meta = await charger('meta.json');
  const legs = Object.keys(meta.legislatures).sort();
  const s = path.match(/^\/votes\/s\/(\d+)-(\d+)$/);
  const d = path.match(/^\/votes\/d\/(PA\d+)$/);
  const th = path.match(/^\/votes\/theme\/([a-z]+)$/);
  const tx = path.match(/^\/votes\/texte\/(\d+)-(\d+)$/);
  const legDe = () => (legs.includes(params.get('leg')) ? params.get('leg') : legs[legs.length - 1]);
  if (th) {
    const html = await vueTheme(meta, legDe(), th[1], params);
    if (!estToujours()) return;
    app.innerHTML = html; brancherTheme(app, meta);
  } else if (tx) {
    const html = await vueTexte(meta, tx[1], Number(tx[2]));
    if (!estToujours()) return;
    app.innerHTML = html; colorer(app);
  } else if (s) {
    const html = await vueScrutin(meta, s[1], Number(s[2]));
    if (!estToujours()) return;
    app.innerHTML = html; colorer(app);
  } else if (d) {
    const html = await vueDepute(meta, d[1], params.get('leg'));
    if (!estToujours()) return;
    app.innerHTML = html; brancherDepute(app, meta);
  } else {
    const leg = legs.includes(params.get('leg')) ? params.get('leg') : legs[legs.length - 1];
    const stats = await charger(`l${leg}/stats.json`);
    if (!estToujours()) return;
    app.innerHTML = vueAccueil(meta, stats, leg, params); brancherAccueil(app, meta, stats, leg);
  }
}
