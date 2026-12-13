# Onglet « Votes »

Ce que les députés votent vraiment, depuis juin 2022 (16e et 17e législatures). L'onglet s'inspire de [Datan](https://datan.fr) pour la lecture par groupe et par député, et de leurs-votes.fr pour la lecture par thème. Il n'existe que sur le site web : les applis ne font pas de requête supplémentaire.

## Ce que l'onglet propose

- **L'hémicycle animé.** On touche un groupe pour l'allumer et voir sa cohésion, sa présence aux votes solennels et le groupe dont il est le plus proche.
- **Qui vote avec qui.** Pour deux groupes, c'est la part des scrutins où ils ont pris la même position.
- **Tous les scrutins** (14 526 à la mise en service), avec une recherche, des filtres par année, par type (solennels, motions de censure) et par thème, et la position de chaque groupe.
- **La page d'un scrutin.** Un hémicycle député par député, puis le vote de chaque groupe et de chacun de ses députés, avec un lien vers la page officielle.
- **La page d'un député.** Sa participation (sur tous les scrutins et sur les votes solennels), son accord avec son groupe et tous ses votes. Un filtre « contre son groupe » isole les votes où il s'en est écarté. La présidence de l'Assemblée est signalée : par tradition, le président ne vote pas.
- **La cohérence : ils votent ce qu'ils ont promis ?** Voir plus bas.

## Les données

- **Source.** Les données ouvertes de l'Assemblée nationale (data.assemblee-nationale.fr), sous licence ouverte : les scrutins des 16e et 17e législatures, et le fichier AMO30 des acteurs, mandats et organes.
- **Fabrication.** `scripts/votes/telecharger.sh` télécharge les archives, puis `scripts/votes/construire.mjs` produit `votes/` :
  - `meta.json` ;
  - un fichier par année ;
  - les votes nominatifs, par paquets de 250 scrutins ;
  - les statistiques ;
  - un fichier par député ;
  - `coherence.json`.

  Le tout fait environ 25 Mo, et 2,8 Mo compressé.
- **Publication.** Le flux « Publier sur GitHub Pages » fabrique ces fichiers à chaque publication. Le téléchargement est gardé en cache pour la journée. Si le site de l'Assemblée est en panne, la publication se fait quand même.
- **Chargement.** Les fichiers sont chargés à la demande. Ils ne sont pas préchargés hors ligne : ils sont exclus de `asset-manifest.json`.
- **Positions des groupes.** Elles sont recalculées d'après les voix exprimées. L'Assemblée publie une « position majoritaire pour » même pour un groupe dont aucun membre n'a voté une motion de censure.
- **Thèmes.** Ils sont attribués automatiquement d'après le titre (`scripts/votes/themes.mjs`). C'est un repère, pas un classement officiel.
- **Mises au point.** Les « mises au point » (votes rectifiés après coup) ne modifient pas le résultat officiel et ne sont pas prises en compte.

## Cohérence : programme contre votes

- **Le fichier de travail.** `data/votes/coherence.json` réunit 5 familles :
  - la gauche NUPES puis NFP ;
  - le bloc central Ensemble ;
  - le RN et l'UDR ;
  - LR puis DR ;
  - LIOT, présenté hors classement faute de programme électoral commun.

  Il compte 68 engagements phares, chacun cité dans son programme et relié à 108 scrutins avec le vote attendu.
- **Le calcul** est le même pour tous :
  - **cohérent :** le groupe a pris la position attendue ;
  - **incohérent :** il a pris la position opposée ;
  - **abstention :** elle compte pour un demi-point ;
  - **hors calcul :** un vote « nuancé » (un texte qui mêle la mesure et autre chose que le groupe combat) ou un scrutin où le groupe n'a pas voté ;
  - **motions de censure :** elles sont exclues, sauf pour un engagement qui porte sur la censure, parce qu'elles n'enregistrent que les voix « pour ».
- **Les limites, affichées dans l'appli :**
  - la sélection des engagements et des scrutins reste éditoriale ;
  - quelques scrutins par groupe seulement ;
  - un score élevé ne dit rien de la qualité du programme.
- **Les points fragiles relevés pendant la recherche (décembre 2026) :**
  - plusieurs programmes ont été lus sur des copies hébergées par des tiers, faute d'accès aux sites officiels ;
  - certains numéros de page sont approximatifs ;
  - deux citations du programme du NFP ont été reconstituées à partir de deux morceaux de phrase et sont à relire sur le PDF ;
  - le contenu de certains amendements a été vérifié sur datan.fr plutôt que sur assemblee-nationale.fr.
