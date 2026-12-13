// Fenêtre « Soutenir le projet » (décembre 2026) : proposée AU PLUS UNE FOIS PAR SEMAINE CALENDAIRE (du lundi au
// dimanche). Venir lundi puis samedi : une seule fois ; revenir le lundi suivant : elle peut réapparaître.
// L'application reste entièrement gratuite, qu'on donne ou non : la fenêtre se ferme d'un geste.
// Elle n'apparaît que là où le lien Tipeee est autorisé (soutien actif : site web ; pas dans les applis des boutiques).
// Rien n'est envoyé : seule la semaine du dernier affichage est notée sur l'appareil.
import { TIPEEE_URL } from './taxonomy.js';
import { SOUTIEN, soutienPourcentage, euros } from './soutien.js';

export const SP_CLE = 'gtp-soutien-semaine';
export const SP_DELAI_MS = 1500;

/** Lundi (date locale, AAAA-MM-JJ) de la semaine qui contient `d`. */
export function spSemaine(d = new Date()) {
  const j = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  j.setDate(j.getDate() - ((j.getDay() + 6) % 7)); // dimanche = 0 → recule de 6 jours ; lundi → 0
  const p = (n) => String(n).padStart(2, '0');
  return `${j.getFullYear()}-${p(j.getMonth() + 1)}-${p(j.getDate())}`;
}

/** Faut-il proposer la fenêtre ? (pas encore vue cette semaine, soutien actif, pas un navigateur automatisé) */
export function spAProposer({ derniere, maintenant = new Date(), soutienActif = true, automatise = false } = {}) {
  if (!soutienActif || automatise) return false;
  return derniere !== spSemaine(maintenant);
}

export function spHtml() {
  const pct = soutienPourcentage();
  return `
  <div class="sp-fond" data-soutien-popup>
    <div class="sp-boite" role="dialog" aria-modal="true" aria-labelledby="sp-titre" aria-describedby="sp-texte">
      <button type="button" class="sp-fermer" data-sp-fermer aria-label="Fermer et continuer gratuitement">×</button>
      <p class="sp-tampon" aria-hidden="true">PRIX LIBRE</p>
      <h2 id="sp-titre" class="sp-titre">L’appli est gratuite.<br>Elle le restera.</h2>
      <div id="sp-texte">
        <p>Pas de pub, pas d’abonnement, pas de données revendues. Gauchise tes parents tient debout grâce à celles et ceux qui filent un coup de pouce : chaque fiche, c’est des heures passées à ouvrir et vérifier les sources.</p>
        <p>Un euro, un café, ce que tu veux : <strong>c’est toi qui fixes le prix.</strong></p>
        <p class="sp-gratuit"><span aria-hidden="true">✅</span> Que tu donnes ou non, tu gardes l’accès complet à toute l’application, gratuitement.</p>
      </div>
      <div class="sp-jauge" aria-label="Soutiens mensuels : ${euros(SOUTIEN.montant)} sur un objectif de ${euros(SOUTIEN.objectif)}">
        <div class="sp-jauge-barre" aria-hidden="true"><span class="sp-jauge-plein sp-p${Math.round(pct / 5) * 5}"></span></div>
        <p class="sp-jauge-texte"><strong>${euros(SOUTIEN.montant)}</strong> / ${euros(SOUTIEN.objectif)} par mois · ${SOUTIEN.tipeurs} soutiens</p>
      </div>
      <div class="sp-actions">
        <a class="btn btn-primary btn-block" href="${TIPEEE_URL}" target="_blank" rel="noopener noreferrer" data-sp-soutenir>Je soutiens à prix libre<span class="visually-hidden"> (ouvre Tipeee dans un nouvel onglet)</span></a>
        <button type="button" class="btn btn-ghost btn-block" data-sp-fermer>Continuer gratuitement</button>
      </div>
      <p class="hint sp-note">On te le reproposera au plus une fois par semaine.</p>
    </div>
  </div>`;
}

const lire = (cle) => { try { return localStorage.getItem(cle); } catch { return null; } };
const ecrire = (cle, v) => { try { localStorage.setItem(cle, v); } catch { /* sans stockage : la fenêtre pourra revenir */ } };

/** Montre la fenêtre si c'est le moment (appelée une fois au démarrage). */
export function spDemarrer({ soutienActif }) {
  if (typeof window === 'undefined') return;
  const automatise = Boolean(navigator.webdriver); // tests automatisés : pas de fenêtre par-dessus l'interface
  if (!spAProposer({ derniere: lire(SP_CLE), soutienActif, automatise })) return;
  setTimeout(() => {
    if (document.querySelector('[data-soutien-popup]')) return;
    if (!spAProposer({ derniere: lire(SP_CLE), soutienActif, automatise })) return; // vue entre-temps dans un autre onglet
    ecrire(SP_CLE, spSemaine());
    ouvrir();
  }, SP_DELAI_MS);
}

function ouvrir() {
  const avant = document.activeElement;
  document.body.insertAdjacentHTML('beforeend', spHtml());
  const fond = document.querySelector('[data-soutien-popup]');
  const boite = fond.querySelector('.sp-boite');
  document.documentElement.classList.add('sp-ouvert');
  const focusables = () => [...boite.querySelectorAll('a[href], button')];
  const fermer = () => {
    fond.classList.add('is-sortie');
    document.removeEventListener('keydown', clavier, true);
    document.documentElement.classList.remove('sp-ouvert');
    const fin = () => { fond.remove(); if (avant && typeof avant.focus === 'function') avant.focus({ preventScroll: true }); };
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) fin(); else setTimeout(fin, 220);
  };
  const clavier = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); fermer(); return; }
    if (e.key !== 'Tab') return;
    const f = focusables(); const premier = f[0]; const dernier = f[f.length - 1];
    if (e.shiftKey && document.activeElement === premier) { e.preventDefault(); dernier.focus(); }
    else if (!e.shiftKey && document.activeElement === dernier) { e.preventDefault(); premier.focus(); }
  };
  document.addEventListener('keydown', clavier, true);
  fond.addEventListener('click', (e) => {
    if (e.target === fond || e.target.closest('[data-sp-fermer]')) fermer();
    else if (e.target.closest('[data-sp-soutenir]')) setTimeout(fermer, 300); // Tipeee s'ouvre dans un nouvel onglet
  });
  requestAnimationFrame(() => boite.querySelector('[data-sp-soutenir]')?.focus({ preventScroll: true }));
}
