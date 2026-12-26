// Hall of Fame (décembre 2026) : les soutiens Tipeee qui ont pris la contrepartie « Fondateur ».
// Liste fournie par Marty Ducanda (pseudos tels qu'ils les ont choisis sur Tipeee). Une personne présente dans les deux
// listes reçues n'apparaît qu'une fois. Pour ajouter ou retirer quelqu'un : modifier FONDATEURS ci-dessous.

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const h = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

const LISTE_1 = ['Amelie.thevenot', 'Bruno Valibouse', 'Delphine', 'Eileene', 'Elisemarimad', 'Françoise R', 'Ka-tanna', 'Lahoud.aime', 'Remi N Chalaux', 'Robinho', 'Rodolphe Chauvel', 'Zac abaddon', 'Zoehuy'];
const LISTE_2 = ['Anna Nas', 'Anna nourric', 'Baptou', 'Bryan emery', 'C.miq', 'Charlyzore', 'Clapoule', 'Clara Bourbousse', 'Clem333', 'Delph', 'Delphine.aliaga', 'Eileene', 'Elsa _s', 'Emile Osouf', 'Erwanorain', 'Evers.hugues', 'Garoune', 'Jason', 'Juliebelmonte', 'Lahoud.aime', 'Laurent Fattet', 'Lo Frier', 'Louis', 'Lucie Peyret', 'MaBZHbro', 'Maël Dejoux', 'Magali Roberto', 'Marion', 'Maxime Thierry', 'Melissa', 'Michael Millet', 'Noemiec148', 'Ophelie', 'Paolo', 'Prin', 'Quentin.ledoux', 'Raven', 'Rodolphe Chauvel', 'Soufiane Faouzi mrani', 'Zac abaddon'];
// Fondatrices et fondateurs arrivés après les deux premières listes (pseudo choisi pour le Hall of Fame).
const NOUVEAUX = ['Neetny']; // 26/12/2026

const cle = (n) => n.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');

/** Fondatrices et fondateurs, sans doublon, par ordre alphabétique (sans tenir compte des majuscules ni des accents). */
export const FONDATEURS = [...new Map([...LISTE_1, ...LISTE_2, ...NOUVEAUX].map((n) => [cle(n), n.trim()])).values()]
  .sort((a, b) => cle(a).localeCompare(cle(b)));

/** Initiale affichée dans la médaille (première lettre ou chiffre). */
export function hofInitiale(nom) {
  const m = String(nom).normalize('NFD').replace(/[̀-ͯ]/g, '').match(/[A-Za-z0-9]/);
  return m ? m[0].toUpperCase() : '★';
}

/** Teinte stable d'un pseudo (0 à 5), pour varier les médailles sans hasard. */
export function hofTeinte(nom) {
  let s = 0;
  for (const c of cle(nom)) s = (s * 31 + c.charCodeAt(0)) % 997;
  return s % 6;
}

/** Bouton de l'en-tête. */
export function hofLienEntete() {
  return `<a class="hof-entete" href="#/hall-of-fame" data-hof-lien><span aria-hidden="true">🏆</span> <span class="hof-entete-texte">Hall of Fame</span></a>`;
}

/** Page « Hall of Fame ». */
export function viewHallOfFame({ soutienActif = true, tipeeeUrl = '' } = {}) {
  const n = FONDATEURS.length;
  return `
  <section class="hof-hero">
    <div class="wrap">
      <p class="hof-tampon" aria-hidden="true">PROMO FONDATRICE · 2026</p>
      <h1 class="hof-titre"><span class="hof-titre-ligne">Hall</span> <span class="hof-titre-ligne">of Fame</span></h1>
      <p class="hof-lede">Elles et ils ont cru au projet avant tout le monde. En prenant la contrepartie « Fondateur » sur Tipeee, ces <strong data-hof-compte="${n}">${n}</strong> soutiens ont rendu possible ce que tu as entre les mains : une appli gratuite, sans pub, où chaque chiffre est sourcé.</p>
      <div class="hof-trophee" aria-hidden="true">🏆</div>
    </div>
  </section>

  <section class="section section--tight" aria-labelledby="hof-noms-titre">
    <div class="wrap">
      <h2 id="hof-noms-titre" class="section-title">Les fondatrices et fondateurs</h2>
      <p class="hint">Par ordre alphabétique. Touche un nom pour lui envoyer un peu d’amour.</p>
      <ul class="hof-grille" data-hof-grille>
        ${FONDATEURS.map((nom, i) => `<li class="hof-carte hof-t${hofTeinte(nom)} hof-r${i % 5}">
          <button type="button" class="hof-bouton" data-hof-nom aria-label="Merci ${h(nom)} !">
            <span class="hof-medaille" aria-hidden="true">${h(hofInitiale(nom))}</span>
            <span class="hof-nom">${h(nom)}</span>
            <span class="hof-grade">Promo fondatrice</span>
          </button>
        </li>`).join('')}
      </ul>
    </div>
  </section>

  <section class="section section--tint" aria-labelledby="hof-merci-titre">
    <div class="wrap hof-merci">
      <h2 id="hof-merci-titre" class="section-title">Merci. Vraiment.</h2>
      <p>Chaque fiche de la bibliothèque, c’est des heures à ouvrir des rapports, vérifier des chiffres et réécrire pour que ça tienne face à un tonton remonté. Le dossier RN, l’onglet Votes, les mises à jour de chaque semaine : tout ça existe parce que ces personnes ont mis la main à la poche quand il n’y avait encore presque rien à voir.</p>
      <p>Leurs noms sont ici, en haut de l’affiche. C’est la moindre des choses.</p>
      ${soutienActif && tipeeeUrl ? `<p class="hof-cta"><a class="btn btn-primary" href="${h(tipeeeUrl)}" target="_blank" rel="noopener noreferrer" data-hof-tipeee>Soutenir le projet à mon tour<span class="visually-hidden"> (ouvre Tipeee dans un nouvel onglet)</span></a></p>` : ''}
      <p class="hint">Une faute dans ton pseudo, un oubli, ou tu préfères ne pas apparaître ? Signale-le à Marty, on corrige.</p>
    </div>
  </section>`;
}

/** Animations : compteur, applaudissements au toucher (désactivés si l'utilisateur réduit les animations). */
export function bindHallOfFame(root) {
  const calme = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  const compte = root.querySelector('[data-hof-compte]');
  if (compte && !calme) {
    const fin = Number(compte.dataset.hofCompte); const debut = performance.now();
    const pas = (t) => { const k = Math.min(1, (t - debut) / 1200); compte.textContent = String(Math.round(fin * (1 - (1 - k) ** 3))); if (k < 1) requestAnimationFrame(pas); };
    compte.textContent = '0'; requestAnimationFrame(pas);
  }
  root.querySelector('[data-hof-grille]')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hof-nom]');
    if (!b) return;
    b.classList.remove('is-merci'); void b.offsetWidth; b.classList.add('is-merci');
    if (calme) return;
    const r = b.getBoundingClientRect();
    for (const [k, emo] of ['👏', '✊', '❤️', '🔥', '🎉'].entries()) {
      const s = document.createElement('span');
      s.className = `hof-eclat hof-eclat-${k}`; s.textContent = emo; s.setAttribute('aria-hidden', 'true');
      s.style.left = `${r.left + r.width / 2}px`; s.style.top = `${r.top + window.scrollY + 10}px`;
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1100);
    }
  });
}
