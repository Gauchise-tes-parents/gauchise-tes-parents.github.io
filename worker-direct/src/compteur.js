// Compteur d'utilisation ANONYME (décembre 2026), hébergé par le même Worker que le détecteur de direct.
// Ce que le serveur garde : des TOTAUX, rien d'autre (ouvertures et nouveaux appareils, par plateforme).
// Ni adresse IP, ni identifiant, ni appareil, ni heure de visite, ni page consultée.
// « Personnes » = appareils comptés une seule fois : c'est l'appareil qui garde une marque « déjà compté »,
// le serveur ne reçoit que « nouveau : oui/non ».

export const PLATEFORMES = ['web', 'android', 'ios'];
export const PLAFOND_PAR_MINUTE = 600; // garde-fou contre un gonflement artificiel (boucle de requêtes)

export function totauxVides(jour = new Date().toISOString().slice(0, 10)) {
  const zero = () => Object.fromEntries(PLATEFORMES.map((p) => [p, 0]));
  return { personnes: zero(), ouvertures: zero(), depuis: jour };
}

/** Totaux publics (avec les sommes). */
export function totauxPublics(t) {
  const somme = (o) => PLATEFORMES.reduce((n, p) => n + (Number(o?.[p]) || 0), 0);
  return {
    personnes: { ...t.personnes, total: somme(t.personnes) },
    ouvertures: { ...t.ouvertures, total: somme(t.ouvertures) },
    depuis: t.depuis,
  };
}

/** Lit et valide le corps d'un comptage : { plateforme: 'web'|'android'|'ios', nouveau: true|false }. */
export function lireComptage(texte) {
  if (typeof texte !== 'string' || texte.length > 200) return null;
  let o;
  try { o = JSON.parse(texte); } catch { return null; }
  if (!o || !PLATEFORMES.includes(o.plateforme) || typeof o.nouveau !== 'boolean') return null;
  return { plateforme: o.plateforme, nouveau: o.nouveau };
}

// Objet durable (une seule instance, « global ») : les comptages passent un par un, aucun ne se perd.
export class Compteur {
  constructor(state) {
    this.state = state;
    this.fenetre = { debut: 0, n: 0 };
  }

  async fetch(request) {
    const url = new URL(request.url);
    const reponse = (status, obj) => new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });
    let t = (await this.state.storage.get('totaux')) || totauxVides();
    if (url.pathname === '/ajouter' && request.method === 'POST') {
      const c = lireComptage(await request.text());
      if (!c) return reponse(400, { erreur: 'comptage invalide' });
      const maintenant = Date.now();
      if (maintenant - this.fenetre.debut > 60_000) this.fenetre = { debut: maintenant, n: 0 };
      if (this.fenetre.n >= PLAFOND_PAR_MINUTE) return reponse(429, totauxPublics(t));
      this.fenetre.n += 1;
      t = { ...t, personnes: { ...t.personnes }, ouvertures: { ...t.ouvertures } };
      t.ouvertures[c.plateforme] = (Number(t.ouvertures[c.plateforme]) || 0) + 1;
      if (c.nouveau) t.personnes[c.plateforme] = (Number(t.personnes[c.plateforme]) || 0) + 1;
      await this.state.storage.put('totaux', t);
      return reponse(200, totauxPublics(t));
    }
    if (url.pathname === '/lire' && request.method === 'GET') return reponse(200, totauxPublics(t));
    return reponse(404, { erreur: 'introuvable' });
  }
}
