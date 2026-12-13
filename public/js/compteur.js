// Compteur d'utilisation ANONYME (décembre 2026), SITE WEB SEULEMENT : les applis Android et iPhone ne comptent rien
// (leurs déclarations « aucune donnée collectée » restent exactes). Voir worker-direct/src/compteur.js pour le serveur.
// Une fois par visite, l'application envoie au serveur du projet (le même que le détecteur de direct) :
//   { plateforme: 'web' | 'android' | 'ios', nouveau: true | false }
// et rien d'autre : ni identifiant, ni page consultée, ni question. Le serveur ne garde que des totaux.
// « nouveau » vient d'une simple marque gardée sur l'appareil (« déjà compté ») ; on peut refuser le comptage.

export const CPT_MARQUE = 'gtp-compte';            // localStorage : '1' = appareil déjà compté, 'refus' = ne pas compter
export const CPT_SESSION = 'gtp-compte-session';   // sessionStorage : totaux reçus pendant cette visite

/** Le compteur ne fonctionne que sur le site web (jamais dans l'appli Android ou iPhone). */
export function cptActif(win = (typeof window !== 'undefined' ? window : undefined)) {
  return Boolean(win) && !win.GTP_CONFIG?.app && cptPlateforme(win) === 'web';
}

/** Plateforme de l'appareil : 'android' ou 'ios' dans l'appli (Capacitor), 'web' sinon. */
export function cptPlateforme(win = (typeof window !== 'undefined' ? window : undefined)) {
  const cap = win?.Capacitor;
  try {
    if (cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()) {
      const p = typeof cap.getPlatform === 'function' ? cap.getPlatform() : '';
      if (p === 'android' || p === 'ios') return p;
    }
  } catch { /* site web */ }
  return 'web';
}

const nf = (n) => new Intl.NumberFormat('fr-FR').format(Number(n) || 0).replace(/ | /g, ' ');

/** Totaux reçus du serveur → valeurs sûres (nombres entiers positifs). */
export function cptNettoyer(t) {
  if (!t || typeof t !== 'object') return null;
  const lire = (o) => {
    const r = {};
    for (const k of ['web', 'android', 'ios', 'total']) r[k] = Math.max(0, Math.floor(Number(o?.[k]) || 0));
    return r;
  };
  const res = { personnes: lire(t.personnes), ouvertures: lire(t.ouvertures), depuis: /^\d{4}-\d{2}-\d{2}$/.test(t.depuis || '') ? t.depuis : null };
  return res.ouvertures.total > 0 ? res : null;
}

/** Ligne affichée sur l'accueil (vide si les totaux sont inconnus). */
export function cptLigneHtml(t) {
  const c = cptNettoyer(t);
  if (!c) return '';
  const p = c.personnes;
  const o = c.ouvertures;
  const s = (n, un, plusieurs) => `${nf(n)} ${n > 1 ? plusieurs : un}`;
  return `
    <p class="cpt-tete"><span class="cpt-nombre"><span aria-hidden="true">🔥 </span>${nf(p.total)}</span> <span class="cpt-texte">${p.total > 1 ? 'personnes ont déjà gauchisé leur repas' : 'personne a déjà gauchisé son repas'}</span> <span class="cpt-ouv">${s(o.total, 'visite', 'visites')} sur le site</span></p>
    <p class="hint cpt-note">Comptage anonyme${c.depuis ? ` depuis le ${c.depuis.split('-').reverse().join('/')}` : ''} : aucun identifiant, aucune adresse IP enregistrée ; « personnes » = appareils, comptés une seule fois. <a href="#/mes-donnees">Ne pas compter cet appareil</a>.</p>`;
}
