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

## Posture : se dire d'opposition et voter avec le gouvernement (ajout du 13 décembre 2026)

Le score de cohérence est la moyenne de deux notes : **programme** (ci-dessus) et **posture**.

**Qui est jugé comme quoi.**
- **Les groupes déclarés d'opposition.** La source est officielle :
  - en 16e législature, le champ « positionPolitique » des données ouvertes ;
  - en 17e, les déclarations politiques publiées au Journal officiel du 19 juillet 2024.
- **Le camp gouvernemental :** RE puis EPR, le MoDem (DEM) et Horizons (HOR).
- **La Droite républicaine (DR)** s'est déclarée « groupe d'opposition responsable », mais elle est entrée au gouvernement le 21 septembre 2024 (gouvernement Barnier). À partir de cette date, elle est jugée comme le camp gouvernemental.
- **L'UDR** est le nouveau nom du groupe « À droite », qui s'était déclaré d'opposition.

**Les votes clés.**
- les votes sur l'ensemble des projets de loi du gouvernement en scrutin solennel ;
- les budgets (lois de finances et de financement de la sécurité sociale) ;
- toutes les motions de censure, quel que soit le groupe qui les a déposées.

**Le barème pour un groupe d'opposition** (seulement sur les textes soutenus par la Macronie) :
- **contre :** 1 point ;
- **abstention :** 0,5 point, ou 0 si elle a fait passer le texte, c'est-à-dire si le texte aurait été rejeté avec ces voix-là contre ;
- **pour :** 0 point, avec la mention « voix décisives » si elles ont fait passer le texte ;
- **motion de censure :** 1 point si au moins la moitié des membres du groupe l'a votée, sinon 0. La mention « a sauvé le gouvernement » s'ajoute si les voix du groupe suffisaient à atteindre la majorité requise.

**Le barème pour le camp gouvernemental**, à l'inverse :
- **soutien :** 1 point ;
- **abstention :** 0,5 point ;
- **contre :** 0 point ;
- **motion de censure :** 1 point s'il ne la vote pas, 0 s'il la vote.

**Ce qui n'entre pas dans le calcul.** La procédure de destitution d'Emmanuel Macron, en octobre 2024, n'a jamais été votée en séance. Elle a été rejetée en commission, puis la Conférence des présidents a refusé de l'inscrire à l'ordre du jour. Elle est citée, sourcée par LCP, mais hors calcul.

**Les groupes hors classement.** Les groupes sans programme électoral commun (LIOT) ou sans engagement testé dans la législature (SOC-A) sont affichés hors classement, avec leur seule note de posture.

## Organisation par textes et par thèmes (ajout du 13 décembre 2026)

**Les textes.** Les scrutins sont regroupés par texte de loi (`l16/textes.json`, `l17/textes.json`, fabriqués par `regrouperTextes`) :
- 289 textes en 16e législature, 358 en 17e ;
- chaque motion de censure compte comme un texte à part ;
- le thème d'un texte est le thème le plus fréquent parmi ses scrutins ;
- son « vote clé » est le dernier de ces votes : vote final, motion de censure, motion de rejet, résolution ou déclaration.

**L'accueil de l'onglet**, dans l'ordre :
1. « À la une » : les 8 derniers textes votés jusqu'au bout, une carte par texte avec son vote final ;
2. « Par thème » : 15 tuiles, dont « Économie et entreprises » ;
3. « Ton député » ;
4. « Cohérence » ;
5. l'hémicycle ;
6. « Qui vote avec qui » ;
7. la recherche avancée scrutin par scrutin, repliée.

**Les pages d'un thème** (`#/votes/theme/<id>`) et **d'un texte** (`#/votes/texte/<leg>-<id>`). La page d'un texte met le vote qui compte en avant, puis range les amendements et les articles par article, dans des volets dépliables.

**La page d'un député.** Elle affiche par défaut ses votes finaux et ses votes sur les censures. Trois filtres : la portée (tout, amendements compris), le thème, avec le nombre de votes, et sa position (pour, contre, abstention, contre son groupe).
