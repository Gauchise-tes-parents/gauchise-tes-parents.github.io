// « Le dossier RN » : condamnations, affaires antisémites et nostalgiques, décisions des mairies FN/RN, frise 1972-2026.
// Les données (data/dossier-rn/dossier.json, sources ouvertes et lues) sont chargées à la demande : js/dossier-rn-data.js.
// Règles : chaque fait est daté et sourcé ; le statut judiciaire exact est toujours affiché (présomption d'innocence) ;
// les simples candidats, colistiers et conseillers municipaux ne sont pas nommés.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const h = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

export const DRN_CATEGORIES = [
  ['justice', 'Le casier', '⚖️'],
  ['antisemitisme', 'Antisémitisme', '✡︎'],
  ['nostalgie', 'Vichy, nazisme, OAS', '🕯️'],
  ['racisme', 'Racisme', '✋'],
  ['mairies', 'Les mairies RN', '🏛️'],
];

export const DRN_STATUTS = {
  definitive: ['Condamnation définitive', 'rouge'],
  appel: ['Condamnation en appel', 'rouge'],
  premiere: ['Condamnation en 1re instance', 'orange'],
  examen: ['Mis en examen : présumés innocents', 'gris'],
  conteste: ['Accusations contestées : enquête en cours', 'gris'],
  relaxe: ['Relaxé', 'vert'],
  sanction: ['Exclusion, démission ou sanction', 'violet'],
  polemique: ['Polémique', 'violet'],
  histoire: ['Fait historique', 'nuit'],
  mairie: ['Décision municipale', 'nuit'],
};

const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
export function drnDate(d) {
  const m = String(d || '').match(/^(\d{4})(?:-(\d{2}))?(?:-(\d{2}))?/);
  if (!m) return h(d);
  if (m[3]) return `${Number(m[3]) === 1 ? '1er' : Number(m[3])} ${MOIS[Number(m[2]) - 1]} ${m[1]}`;
  if (m[2]) return `${MOIS[Number(m[2]) - 1]} ${m[1]}`;
  return m[1];
}

/** Compteurs affichés en ouverture (calculés sur les cartes, jamais saisis à la main). */
export function drnCompteurs(d) {
  const c = d.cartes;
  const condamnations = c.filter((x) => ['definitive', 'appel', 'premiere'].includes(x.type_statut)).length;
  return [
    [condamnations, 'affaires jugées avec condamnation', 'dont ' + c.filter((x) => x.type_statut === 'definitive').length + ' définitives'],
    [c.filter((x) => ['antisemitisme', 'nostalgie'].includes(x.categorie)).length, 'affaires antisémites ou nostalgiques', 'Vichy, nazisme, OAS'],
    [c.filter((x) => x.categorie === 'racisme').length, 'dérapages racistes', 'du député au service d’ordre'],
    [c.filter((x) => x.categorie === 'mairies').length, 'décisions de mairies FN/RN', 'associations, culture, syndicats'],
  ];
}

function carte(x) {
  const [label, couleur] = DRN_STATUTS[x.type_statut] || ['', 'nuit'];
  const cat = DRN_CATEGORIES.find(([id]) => id === x.categorie);
  return `
  <article class="drn-card drn-card--${h(x.categorie)}" id="drn-${h(x.id)}">
    <p class="drn-card-top"><span class="drn-cat">${cat ? `<span aria-hidden="true">${cat[2]}</span> ${h(cat[1])}` : ''}</span><span class="drn-badge drn-badge--${couleur}">${h(label)}</span></p>
    <h3 class="drn-accroche">${h(x.accroche)}</h3>
    <p class="drn-meta">${h(x.qui)}${x.lieu ? ` · ${h(x.lieu)}` : ''} · <time>${drnDate(x.date)}</time></p>
    ${x.chiffre ? `<p class="drn-chiffre">${h(x.chiffre)}</p>` : ''}
    <p class="drn-faits">${h(x.faits)}</p>
    <p class="drn-statut"><strong>Où en est l’affaire :</strong> ${h(x.statut)}</p>
    <details class="drn-sources"><summary>Sources (${x.sources.length})</summary><ul>${x.sources.map((s) => `<li><a href="${h(s.url)}" target="_blank" rel="noopener noreferrer">${h(s.titre)}</a> — ${h(s.organisme)}${s.date ? `, ${h(s.date)}` : ''}</li>`).join('')}</ul></details>
  </article>`;
}

function jalon(x) {
  return `
  <li class="drn-jalon">
    <p class="drn-jalon-date"><time>${drnDate(x.date)}</time></p>
    <div class="drn-jalon-corps">
      <h3>${h(x.titre)}</h3>
      <p>${h(x.faits)}</p>
      <details class="drn-sources"><summary>Sources (${x.sources.length})</summary><ul>${x.sources.map((s) => `<li><a href="${h(s.url)}" target="_blank" rel="noopener noreferrer">${h(s.titre)}</a> — ${h(s.organisme)}${s.date ? `, ${h(s.date)}` : ''}</li>`).join('')}</ul></details>
    </div>
  </li>`;
}

const FICHES_LIEES = [
  ['le-pen-condamnation-juges', '« La condamnation de Marine Le Pen est un complot des juges »'],
  ['rn-candidats-racistes-cas-isoles', '« Les candidats racistes du RN sont des cas isolés »'],
  ['rn-rempart-antisemitisme', '« Le RN est le meilleur rempart contre l’antisémitisme »'],
  ['fn-fondateurs-collaboration', '« Le FN n’a jamais eu de lien avec d’anciens collaborateurs »'],
  ['rn-subventions-associations', '« Le RN veut couper les subventions aux associations »'],
  ['villes-rn-gestion', '« Les villes RN sont les mieux gérées de France »'],
];

/** Carte d'entrée sur l'accueil. */
export function drnCarteAccueil() {
  return `
  <section class="section section--tight" aria-labelledby="drn-home-title">
    <div class="wrap">
      <a class="drn-home" href="#/dossier-rn">
        <span class="drn-home-tampon" aria-hidden="true">CONFIDENTIEL… OU PRESQUE</span>
        <h2 id="drn-home-title" class="drn-home-title">Le dossier RN</h2>
        <span class="drn-home-lede">Condamnations, affaires antisémites, nostalgiques de Vichy, mairies contre les associations : plus de cinquante ans de casseroles, de 1972 à aujourd’hui. Tout est daté, tout est sourcé.</span>
        <span class="btn btn-primary">Ouvrir le dossier</span>
      </a>
    </div>
  </section>`;
}

/** Page « Le dossier RN ». params : URLSearchParams (cat = filtre de catégorie). */
export function viewDossierRn(d, params) {
  const cat = DRN_CATEGORIES.some(([id]) => id === params.get('cat')) ? params.get('cat') : '';
  const cartes = d.cartes
    .filter((x) => !cat || x.categorie === cat)
    .sort((a, b) => String(b.date).localeCompare(String(a.date)));
  return `
  <section class="drn-hero">
    <div class="wrap">
      <p class="drn-tampon" aria-hidden="true">DOSSIER N° 1972-2026</p>
      <h1 class="drn-title">Le dossier RN</h1>
      <p class="drn-lede">Il se présente comme le parti de l’ordre, de la probité et de la fermeté. Alors appliquons-lui sa propre règle : voici son casier, ses dérapages et ce que font ses mairies. Pas de rumeur, pas d’insulte : des jugements, des dates et des sources.</p>
      <div class="drn-compteurs">${drnCompteurs(d).map(([n, l, s]) => `<p class="drn-compteur"><strong>${n}</strong><span>${h(l)}</span><small>${h(s)}</small></p>`).join('')}</div>
    </div>
  </section>

  <section class="section section--tight">
    <div class="wrap">
      <div class="drn-regles" role="note">
        <p><strong>Règles du dossier.</strong> « Définitive » : plus aucun recours. « En appel » : un pourvoi en cassation peut être en cours, la décision n’est pas encore définitive. « Mis en examen » : présumé innocent. Les simples candidats, colistiers et conseillers municipaux ne sont pas nommés : on vise un parti et ses responsables, pas des anonymes. Une relaxe est signalée comme telle.</p>
      </div>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="drn-cartes-titre">
    <div class="wrap" id="dossier-cartes">
      <h2 id="drn-cartes-titre" class="section-title">Les pièces du dossier</h2>
      <nav class="drn-filtres" aria-label="Filtrer les pièces du dossier">
        <a class="volet-chip${cat ? '' : ' is-on'}" href="#/dossier-rn" ${cat ? '' : 'aria-current="true"'}>Tout (${d.cartes.length})</a>
        ${DRN_CATEGORIES.map(([id, label, ico]) => `<a class="volet-chip${cat === id ? ' is-on' : ''}" href="#/dossier-rn?cat=${id}" ${cat === id ? 'aria-current="true"' : ''}><span aria-hidden="true">${ico}</span>${h(label)} (${d.cartes.filter((x) => x.categorie === id).length})</a>`).join('')}
      </nav>
      <div class="drn-grille">${cartes.map(carte).join('')}</div>
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="drn-frise-titre">
    <div class="wrap">
      <h2 id="drn-frise-titre" class="section-title">De 1972 à 2026 : la frise</h2>
      <p class="hint">Changer de nom et de cravate, ce n’est pas changer d’histoire. Les succès électoraux y figurent aussi : c’est une frise honnête.</p>
      <ol class="drn-frise">${d.frise.map(jalon).join('')}</ol>
    </div>
  </section>

  <section class="section" aria-labelledby="drn-debat-titre">
    <div class="wrap">
      <h2 id="drn-debat-titre" class="section-title">Et en débat ?</h2>
      <p>Balancer tout le dossier d’un coup braque un électeur convaincu. Choisis une pièce, une seule, vérifiable, et pose une question : « Tu voterais pour un parti condamné pour avoir détourné l’argent public, si c’était la gauche ? » Les fiches de la bibliothèque te donnent la réponse complète :</p>
      <ul class="drn-liees">${FICHES_LIEES.map(([id, t]) => `<li><a class="link-strong" href="#/bibliotheque/${id}">${h(t)}</a></li>`).join('')}</ul>
      <p class="hint">Dossier mis à jour le ${drnDate(d.maj)}. Une erreur, un fait manquant ? Signale-le : on corrige, sources à l’appui.</p>
    </div>
  </section>`;
}
