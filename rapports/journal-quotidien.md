# Journal des fiches quotidiennes (phase alpha)

Chaque passage de la tâche quotidienne ajoute ici : la date, le nombre de questions testées, les fiches créées
(identifiants), les questions écartées et pourquoi (déjà couvertes, sources introuvables ou invérifiables).
Aucune fiche n'est créée sans au moins deux sources réellement ouvertes et lues.


## 7 novembre 2026 — passage de 00 h 28 (UTC)

**Questions testées : 25** (fichier passé dans `node scripts/verifier-couverture.mjs`). Une première liste de 30 phrases a été testée : 4 étaient réellement couvertes et ont été écartées comme quasi-doublons (OQTF non exécutées → `expulser-tous-etrangers-condamnes` ; RSA dès l'arrivée et « l'immigration coûte plus qu'elle ne rapporte » → `immigres-aides` ; droit du sol → `nationalite-trop-facile`). Les autres phrases de cette liste (dette et dépenses sociales, normes européennes et agriculteurs, éoliennes et oiseaux, sécurité sociale des étrangers) ont été remplacées pour varier les thèmes.

Sur les 25 questions retenues, 7 étaient signalées « LACUNE » et **18 étaient « couvertes » par une fiche voisine hors sujet** (ex. Pétain → fiche sur l'antisémitisme aujourd'hui ; juges de gauche → justice laxiste ; liens RN-Russie → concentration des médias ; colonisation → financement des services publics ; AME → aides aux immigrés, qui ne parle pas de l'AME). Elles ont été traitées comme des lacunes réelles, conformément à la règle v12 (jamais une fiche voisine présentée comme réponse).

1. L'aide médicale d'État soigne gratuitement les clandestins et coûte une fortune.
2. La France paie beaucoup plus à l'Union européenne qu'elle ne reçoit.
3. Le réchauffement climatique n'est pas causé par l'homme, le climat a toujours changé.
4. Les éoliennes polluent plus qu'elles ne rapportent.
5. Les voitures électriques polluent plus que les voitures thermiques.
6. Il y a trop de fonctionnaires en France.
7. Les étrangers touchent le minimum vieillesse sans avoir jamais cotisé.
8. La France est le pays le plus taxé du monde.
9. Pétain a protégé les Juifs français.
10. Le Front national n'a jamais eu de lien avec d'anciens collaborateurs.
11. Les juges sont tous de gauche.
12. Les liens du RN avec la Russie, c'est de la propagande.
13. La colonisation a apporté des routes, des écoles et des hôpitaux.
14. Le niveau scolaire s'effondre.
15. Les mineurs étrangers isolés sont pour la plupart des majeurs qui mentent sur leur âge.
16. Baisser la TVA sur l'énergie, comme le propose le RN, c'est bon pour le pouvoir d'achat.
17. Privatiser l'audiovisuel public, comme le veut le RN, fera économiser de l'argent.
18. La France insoumise veut régulariser tous les sans-papiers.
19. Légaliser le cannabis ferait exploser la consommation.
20. Les chômeurs indemnisés gagnent plus qu'en travaillant.
21. Les prisons françaises sont des hôtels.
22. La préférence nationale, il suffit d'une loi pour l'appliquer.
23. Les entreprises françaises paient les impôts les plus élevés d'Europe.
24. La Seine-Saint-Denis vit des aides de l'État.
25. L'IVG est devenue un moyen de contraception.

**Fiches créées : 25** (générateur `scripts/fiches/quotidien_20261107_0028.py`, toutes avec `publics` et une « lecture de gauche ») — chaque fiche repose sur au moins deux sources ouvertes et lues le 7 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `ame-cout-sans-papiers` | trompeur | Sénat (rapport PLF 2026 et rapport Delahaye 2025) ; mission Évin-Stefanini (LCP, 2023) |
| `minimum-vieillesse-etrangers` | trompeur | DREES (minima sociaux 2025) ; réponse ministérielle à l'Assemblée (2026) |
| `mineurs-isoles-age` | trompeur | Conseil constitutionnel (2018-768 QPC) ; Académie de médecine (2007) ; Défenseur des droits (2022) ; Localtis (Sénat, 2021) |
| `preference-nationale-constitution` | contredit | Conseil constitutionnel (93-325 DC) ; Club des juristes (décision d'avril 2024) ; Public Sénat (2021) |
| `lfi-regulariser-sans-papiers` | trompeur | Programme du NFP (2024) ; amendement LFI CL737 (Assemblée, 2023) ; DGEF via Public Sénat (2026) |
| `france-contributeur-net-ue` | trompeur | Sénat (PLF 2025) ; Toute l'Europe (2026) ; CEPII (2018) |
| `impots-entreprises-europe` | trompeur | Toute l'Europe (2021, 2023) ; Institut Montaigne (impôts de production) ; commission d'enquête du Sénat sur les aides (Public Sénat, 2025) |
| `france-pays-plus-taxe` | plutôt exact | OCDE (recettes publiques 2025) ; Eurostat via Toute l'Europe (2026) ; DREES (2025) ; OCDE santé (2025) |
| `trop-de-fonctionnaires` | opinion | Insee (2026) ; OCDE (2025) ; France Stratégie (2017) |
| `rn-tva-energie` | trompeur | Bercy via Public Sénat (2024) ; Institut Montaigne (2024) ; Insee Analyses n° 78 (2022) |
| `rechauffement-origine-humaine` | contredit | GIEC AR6 (2021) ; Météo-France ; ministère de la Transition écologique (2026) |
| `eoliennes-polluent` | contredit | Réponse ministérielle (ACV pour l'ADEME, 2021) ; DREAL Auvergne-Rhône-Alpes (2023) |
| `voiture-electrique-pollue` | contredit | ADEME (2022) ; ICCT (2021) ; Carbone 4 (2022) |
| `cannabis-legalisation-consommation` | trompeur | OFDT (2024) ; mission de l'Assemblée (2021) ; CAE (2019) ; Statistique Canada (2021) |
| `ivg-contraception` | contredit | DREES (2025) ; HAS (2013) ; réponse ministérielle (2011) |
| `petain-juifs-francais` | contredit | Laurent Joly (CNRS, conférence 2022 et compte rendu APHG) ; Mémorial de la Shoah ; Jacques Semelin (Public Sénat, 2023) ; discours de 1995 |
| `fn-fondateurs-collaboration` | contredit | Nicolas Lebourg (2014) ; RTBF (2021) ; Fondation Jean-Jaurès (présentation d'ouvrage) |
| `colonisation-routes-ecoles` | trompeur | Kamel Kateb (INED, 2004) ; réponse ministérielle sur la loi de 2005 (2006) ; Assemblée (loi de 1946) |
| `rn-russie-liens` | contredit | Rapport de la commission d'enquête sur les ingérences (Assemblée, 2023) ; LCP (2023) ; AFP (2023) |
| `juges-de-gauche` | contredit | Ministère de la Justice (élections 2026) ; Public Sénat (2023, 2025) ; Actu-Juridique (2019) |
| `niveau-scolaire-effondre` | plutôt exact | OCDE (PISA 2022) ; DEPP (TIMSS 2023) ; Public Sénat (2023) |
| `indemnisation-chomage-salaire` | trompeur | Unédic (2021, 2025, 2026) ; France Travail (taux de remplacement) |
| `prisons-hotels` | contredit | Ministère de la Justice (1er octobre 2026) ; Sénat (rapport CGLPL, 2026) ; LCP (CGLPL, 2024) |
| `seine-saint-denis-aides` | trompeur | Rapport Cornut-Gentille et Kokouendo (Assemblée, 2018) ; Insee (2024) ; Caf 93 (2025) |
| `privatiser-audiovisuel-public` | trompeur | Institut Montaigne (2022, 2024) ; Puremédias (2024) ; Sénat (2024) ; Assemblée / UER (2024) |

**Reconnaissance des questions** : 16 concepts et 23 arguments ajoutés dans `public/js/cartographie.js` (avec formules pour les deux modes) ; les 25 questions mènent désormais à leur fiche. Le classement des sources reconnaît désormais l'ADEME, le GIEC, Météo-France, l'OFDT, la HAS et Statistique Canada comme organismes publics (`public/js/ligne-editoriale.js`).

**Fiches existantes adaptées aux deux publics (10)** : `cartes-vitale-en-trop`, `smic-detruit-emplois`, `heritage-taxation`, `fraude-sociale-fiscale`, `francais-travaillent-pas-assez`, `retraite-64-ans`, `emploi-apres-50-ans`, `syndicats-bloquent`, `nationalite-trop-facile`, `grand-remplacement` (champ `publics` ajouté dans `scripts/fiches/refonte_v12.py`, à partir du seul contenu sourcé de chaque fiche).

**Questions écartées** : aucune pour sources invérifiables. Points non sourcés laissés hors des fiches et signalés dans leurs limites : temps de retour énergétique et effet de l'éolien sur les oiseaux, données de l'Uruguay sur le cannabis, part de l'AME dans les dépenses d'assurance maladie, position du RN sur l'audiovisuel public en 2026, prix de location d'une télévision en prison.

**Tests** : `npm test` 471/471 ; e2e 38/38. Un mot-clé trop large de la fiche sur l'indemnisation chômage captait « les chômeurs ne veulent pas travailler » : mots-clés resserrés et identifiant renommé (`indemnisation-chomage-salaire`) ; la phrase « Les éoliennes, ça ne sert à rien, il faut du nucléaire » reste dirigée vers la fiche sur le mix électrique.

## 7 novembre 2026 — passage de 06 h 13 (UTC)

**Questions testées : 25** (fichier passé dans `node scripts/verifier-couverture.mjs`). Une première liste de 31 phrases a été testée ; 6 ont été écartées comme déjà couvertes ou quasi-doublons d'une fiche existante (jours fériés → `francais-travaillent-pas-assez` ; âge de départ comparé à l'Europe → voisin de `retraite-64-ans` ; dette et dépenses sociales → `services-publics-moyens` ; natalité des immigrées → voisin de `grand-remplacement` ; arrêts maladie et « impôts des ultra-riches », remplacées pour varier les thèmes). Sur les 25 retenues, 11 étaient « LACUNE » et **14 étaient « couvertes » par une fiche voisine hors sujet** (ex. pacte européen sur l'asile → souveraineté populaire ; aide à l'Algérie → RSA et SMIC ; antifas → délinquance ; éducation sexuelle → services publics ; taxe Zucman → « Mélenchon veut ruiner la France » ; feux de forêt → mix électrique ; glyphosate → programme de Mélenchon) : elles ont été traitées comme de vraies lacunes (règle v12).

1. Le pacte de Marrakech de l'ONU oblige la France à accepter une immigration massive.
2. Le pacte européen sur la migration et l'asile va imposer des milliers de migrants à la France.
3. L'accord franco-algérien de 1968 donne des privilèges aux Algériens.
4. La France verse des milliards d'aide au développement à l'Algérie.
5. La France envoie des centaines de milliards à l'Ukraine pendant que les Français se serrent la ceinture.
6. Le gouvernement ukrainien est dirigé par des nazis.
7. Les antifas sont plus violents et plus dangereux que l'ultradroite.
8. Il y a des actes antichrétiens tous les jours et on brûle nos églises dans l'indifférence.
9. L'éducation à la sexualité à l'école apprend la théorie du genre aux enfants.
10. La taxe Zucman ferait fuir les riches et tuerait les start-up.
11. Le RN veut supprimer l'impôt sur le revenu pour les moins de 30 ans, c'est une bonne mesure pour la jeunesse.
12. Le RN promet la retraite à 60 ans pour tout le monde.
13. Les feux de forêt sont causés par des pyromanes, pas par le réchauffement climatique.
14. Les zones à faibles émissions punissent les pauvres qui ne peuvent pas changer de voiture.
15. Les vaccins à ARN messager ont fait plus de morts que le covid.
16. Le Nouveau Front populaire n'a pas gagné les législatives de 2024, il n'avait aucune légitimité pour gouverner.
17. Le RN défend les travailleurs et vote pour la hausse des salaires.
18. L'Europe nous interdit de vendre des voitures thermiques en 2035.
19. Le glyphosate n'est pas dangereux, les écolos font peur pour rien.
20. Les mosquées en France sont financées par l'étranger.
21. Les déboutés du droit d'asile restent presque tous en France.
22. Les logements sociaux sont attribués en priorité aux immigrés.
23. Les médecins étrangers sont moins compétents que les médecins français.
24. L'accord avec le Mercosur va tuer nos agriculteurs et le RN est le seul à s'y opposer.
25. La France est le pays d'Europe qui accueille le plus de demandeurs d'asile.

**Fiches créées : 25** (générateur `scripts/fiches/quotidien_20261107_0613.py`, toutes avec `publics` et une « lecture de gauche ») — chaque fiche repose sur au moins deux sources ouvertes et lues le 7 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `pacte-marrakech-onu` | contredit | Texte du pacte (ONU, 2018) ; réponse du ministère des Affaires étrangères (AN, 2019) ; Club des juristes (2018) ; Public Sénat (2018) |
| `pacte-europeen-migration-asile` | trompeur | Conseil de l'UE (2023) ; décision d'exécution 2025/2642 (réserve 2026) ; Euronews (juin 2026, deux articles) |
| `accord-franco-algerien-1968` | plutôt exact | LCP (rapport Rodwell-Lefèvre, 2025) ; Public Sénat (2023) ; université de Montpellier (2023) |
| `aide-developpement-algerie` | contredit | Réponse du ministère des Affaires étrangères (AN, 2025) ; Focus 2030 d'après l'OCDE (2026) |
| `aide-ukraine-montant` | contredit | Public Sénat (audition du ministre des Armées, 2024) ; ministère des Armées (2024) ; Institut de Kiel via Statista et Public Sénat (2025) ; Commission européenne (2026) |
| `ukraine-gouvernement-nazis` | contredit | FactCheck.org (2022) ; ADL (2022) ; EUvsDisinfo (SEAE) |
| `ultragauche-ultradroite-violence` | contredit | Réponse du ministère de l'Intérieur (AN, 2024) ; Public Sénat (2023, 2026) ; document du rapporteur de la PPL 877 (AN, 2023) ; rapport d'enquête n° 1824 (AN, 2023) |
| `actes-antichretiens-eglises` | trompeur | Bilan des actes antireligieux 2025 (ministère de l'Intérieur) ; réponse ministérielle (AN, 2026) ; Le Monde (2019) ; Le Parisien (2020) |
| `education-sexualite-genre` | trompeur | Bulletin officiel (février 2025) ; L'Étudiant (2025) ; Public Sénat (2024) ; réponse ministérielle (AN, 2025) |
| `taxe-zucman-exil` | trompeur | Conseil d'analyse économique (2025) ; Sénat (2025) ; Public Sénat (2025) ; LCP (2025, deux articles) |
| `rn-impot-moins-30-ans` | opinion | Institut Montaigne (2022) ; Public Sénat (2024) ; LCP (2026) ; MoneyVox (2022) |
| `rn-retraite-60-ans` | contredit | Public Sénat (2022, 2024, 2026) ; LCP (2024) ; Institut Montaigne (2024) |
| `feux-foret-pyromanes` | trompeur | Ministère de la Transition écologique (2026, page et dossier de presse) ; Météo-France (2026) ; GIEC AR6 |
| `zfe-menages-modestes` | plutôt exact | SDES (2025) ; Santé publique France (2021) ; Observatoire des inégalités d'après la DREES (2024) ; LCP (décision 2026-903 DC) ; réponse ministérielle (AN, 2022) |
| `vaccins-arn-mortalite` | contredit | EPI-PHARE (2025) ; ANSM (2021-2022) ; Santé publique France (2023) ; AlloDocteurs/AFP (2022) ; OMS Europe (2024) |
| `nfp-legislatives-2024` | opinion | Datan (2024) ; Constitution, art. 8 (Légifrance) ; Public Sénat (2024) ; LCP (2024, deux articles) |
| `rn-salaires-votes` | trompeur | Scrutins publics n° 38, 42 et 44 du 20 juillet 2022 (via Datan) ; LCP (2023) |
| `voitures-thermiques-2035` | trompeur | Parlement européen, Observatoire législatif (2023) ; Commission européenne (2026) ; Journal de l'Automobile (4 novembre 2026) ; LCP (2025) |
| `glyphosate-danger` | trompeur | CIRC (2015) ; Inserm (2021) ; EFSA (2023) ; Commission européenne (2023) |
| `mosquees-financement-etranger` | trompeur | Sénat (mission d'information, 2016) ; Localtis (2016) ; Service-public.fr (2025) ; Middle East Eye (2024) |
| `deboutes-asile-restent` | plutôt exact | Sénat (rapport n° 874, juillet 2026) ; Cour des comptes (2024) ; Acteurs publics (2015) |
| `logements-sociaux-immigres` | contredit | Ministère du Logement (2024) ; Insee (2023) ; Économie et Statistique (2014) ; LCP (2026) |
| `medecins-diplome-etranger` | trompeur | Réponse du ministère de la Santé (Sénat, 2026) ; Académie nationale de médecine (2026) ; Santé mentale d'après l'Ordre (2025) ; BMJ / Harvard (2017) |
| `mercosur-agriculteurs` | trompeur | LCP (vote du 26 novembre 2024) ; Club des juristes (2026) ; Commission européenne (2026) ; Public Sénat (2024) ; Institut Jacques Delors (2026) |
| `france-premier-pays-asile` | contredit | Agence de l'UE pour l'asile (2026, deux pages) ; Eurostat (mars 2026) ; Sénat (juillet 2026) |

**Reconnaissance des questions** : 23 concepts et 27 arguments ajoutés dans `public/js/cartographie.js` ; l'argument « la gauche jugée dangereuse » exclut désormais les phrases sur le glyphosate et les vaccins. Les 25 questions mènent à leur fiche, ainsi que 16 variantes testées (« Zelensky est un nazi », « Les HLM c'est que pour les immigrés », « Le RN a voté contre le smic »…), sans déplacer les phrases voisines (voiture électrique, retraite à 64 ans, éoliennes, Mélenchon). Deux phrases du corpus de compréhension qui attendaient « aucune fiche » sur l'attribution des HLM (`tests/comprehension/phrases.js`) attendent désormais la nouvelle fiche ; les phrases générales sur les loyers et la crise du logement restent sans fiche, comme avant.

**Fiches existantes adaptées aux deux publics (10)** : `devenir-proprietaire`, `louer-sans-cdi`, `pauvres-efforts`, `gauche-immigres-travailleurs` (dans `scripts/fiches/refonte_v12.py`) ; `aider-tout-le-monde`, `services-publics-moyens`, `gauche-augmenter-impots`, `riches-creent-emplois` (dans `scripts/fiches/reponses_directes.py`) ; `etrangers-prisons`, `delinquance-principalement-immigration` (dans `scripts/fiches/immigration_prisons.py`, dont l'assistant de génération transmet désormais le champ `publics`). Textes écrits à partir du seul contenu sourcé de chaque fiche. 70 fiches sur 152 ont désormais un champ `publics`.

**Tests** : `npm test` 471/471 ; e2e 38/38.

**Questions écartées** : aucune pour sources invérifiables. Points non vérifiés laissés hors des fiches et signalés dans leurs limites : part française exacte des aides européennes à l'Ukraine et chiffres de Kiel pour 2025-2026 (site de l'institut inaccessible) ; résultats officiels du ministère de l'Intérieur pour les législatives de 2024 (décompte de Datan) ; votes RN sur le Smic après 2022 ; montant des aides à la conversion en 2026 ; bilan des déclarations de financements étrangers des cultes depuis 2021 ; nombre exact de déboutés encore présents en France (données de l'administration jugées incohérentes par le Sénat). Le seuil de déclaration des financements étrangers retenu est celui de Service-public.fr (15 300 €), et non les 10 000 € parfois cités. Les sources d'opinion ou peu fiables trouvées pendant la recherche (Revue Conflits, Hérodote, ObservAlgérie, Boursorama, Le Petit Journal) n'ont pas été utilisées.

## 7 novembre 2026 — passage de 12 h (UTC)

**Questions testées : 25** (fichier passé dans `node scripts/verifier-couverture.mjs`). Une première liste de 30 phrases a été testée, puis 2 phrases de remplacement (32 au total) ; 7 ont été écartées : 4 déjà couvertes par une fiche qui y répond réellement (Cour européenne des droits de l'homme et expulsions → `criminels-etrangers-proteges-justice` ; exécution des OQTF → `expulser-tous-etrangers-condamnes` ; VIe République de Mélenchon → `melenchon-dangereux-democratie` ; Mélenchon et le Venezuela → voisin de `melenchon-autoritaire`), 2 trop difficiles à traiter de façon factuelle ou trop marginales (« le RN n'a jamais gouverné, il faut leur laisser une chance » ; viande cultivée en laboratoire), et 1 reformulée (impôts locaux et hébergement des migrants). Sur les 25 retenues, 12 étaient « LACUNE » et **13 étaient « couvertes » par une fiche voisine hors sujet** (ex. 80 % des lois → souveraineté populaire ; condamnation de Marine Le Pen → justice laxiste ; LFI et l'euro → « Mélenchon crie » ; cantines → amalgames sur les musulmans ; dette → services publics ; écriture inclusive → services publics ; insectes → souveraineté populaire ; écologie « de bobos » → mix électrique) : elles ont été traitées comme de vraies lacunes (règle v12).

1. 80 % de nos lois sont décidées à Bruxelles.
2. Le RN a changé, ce n'est plus un parti d'extrême droite.
3. La condamnation de Marine Le Pen est un complot des juges pour l'empêcher de se présenter.
4. La France insoumise veut faire sortir la France de l'Union européenne et de l'euro.
5. Les cantines scolaires imposent le halal et suppriment le porc.
6. Le RN veut interdire le voile dans tout l'espace public.
7. Si la gauche ferme les centrales nucléaires, on va manquer d'électricité.
8. La France a la dette la plus élevée d'Europe, elle va faire faillite comme la Grèce.
9. Les ouvriers votent RN parce que la gauche les a abandonnés.
10. L'écriture inclusive est imposée aux enfants à l'école.
11. Les radars sont une pompe à fric pour l'État.
12. Même Georges Marchais voulait arrêter l'immigration.
13. Les émeutes de 2023 ont été commises par des étrangers.
14. Le passage à l'euro a fait exploser les prix.
15. On n'a pas le droit de compter les immigrés en France, l'État cache les chiffres.
16. Les enfants d'immigrés ne se sentent pas français.
17. L'Union européenne veut nous faire manger des insectes.
18. Les demandeurs d'asile touchent plus que nos retraités.
19. Les chiffres du chômage sont truqués, il y a en réalité six millions de chômeurs.
20. L'écologie, c'est un truc de bobos qui punit les classes populaires.
21. Les fonctionnaires sont mieux payés que les salariés du privé.
22. La France est le pays qui a le plus de jours de grève.
23. Il suffit de supprimer le droit du sol pour régler le problème de l'immigration.
24. Les communes paient avec nos impôts locaux l'hébergement des migrants.
25. Les migrants ont tous des smartphones, ce ne sont pas de vrais réfugiés.

**Fiches créées : 25** (générateur `scripts/fiches/quotidien_20261107_1200.py`, toutes avec `publics` et une « lecture de gauche ») — chaque fiche repose sur au moins deux sources ouvertes et lues le 7 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `lois-bruxelles-80-pourcent` | contredit | Public Sénat (études Sciences Po Bordeaux et Notre Europe, 2017) ; Euronews (2024) |
| `rn-plus-extreme-droite` | trompeur | Conseil d'État n° 488378 (2024) ; Club des juristes (2024) ; Sciences Po (2022) ; LCP (2024) ; blog Landot (CE, février 2026) |
| `le-pen-condamnation-juges` | contredit | Toute l'Europe et LCP (arrêt d'appel du 7 juillet 2026) ; commentaire d'avocat (2026) ; LCP (QPC, 2025) |
| `lfi-sortie-ue-euro` | trompeur | Public Sénat (2018) ; Terra Nova (2024) ; LCP (programme NFP, 2024) ; Euronews (2024) |
| `cantines-halal-porc` | contredit | Conseil d'État (communiqué, 2020) ; AFP (2020) ; CNCDH ; Banque des Territoires (EGalim, 2019) |
| `rn-voile-espace-public` | plutôt exact | Public Sénat (2022, juillet et août 2026) ; CEDH, S.A.S. c. France (2014) |
| `sortie-nucleaire-penurie` | trompeur | RTE, Futurs énergétiques 2050 (2021) et réactualisation (2026) ; LCP (2021) ; Reporterre (programme Nupes, 2022) |
| `dette-france-grece` | trompeur | Eurostat (2025) et Euronews d'après Eurostat (octobre 2026) ; Insee (septembre 2026) ; Agence France Trésor (août 2026) ; Public Sénat / Cour des comptes (2025) ; La finance pour tous (2025) |
| `ouvriers-vote-rn` | trompeur | Ipsos Talan (législatives 2024, deux enquêtes) ; Fondation Jean-Jaurès (2024) |
| `ecriture-inclusive-ecole` | contredit | Conseil d'État (décembre 2024) ; Sénat (2023) ; Public Sénat (2023) |
| `radars-pompe-a-fric` | trompeur | Cour des comptes (avril 2025) ; Sénat (2024, 2017) ; réponse du ministère de l'Intérieur (AN, 2023) |
| `marchais-immigration-1981` | plutôt exact | Hommes & migrations (A. Hargreaves, 2016) ; Christian Science Monitor (1981) ; Tribune socialiste (1981) |
| `emeutes-2023-etrangers` | contredit | Rapport IGJ-IGA (2023) ; Public Sénat (2023, 2024) ; Insee (2026) |
| `euro-hausse-prix` | contredit | Insee (2002, 2017) ; Banque de France (2007) |
| `statistiques-immigres-cachees` | contredit | Insee (séries 1921-2025 ; portrait social 2025 ; page « statistiques ethniques ») ; Plein droit (2008) |
| `enfants-immigres-sentiment-francais` | contredit | Insee (TeO2, 2023 et 2024) ; dossier de presse de l'Ined (mai 2026, copie d'un tiers) |
| `insectes-union-europeenne` | trompeur | Règlement (UE) 2023/58 ; Commission européenne (2021) ; AFP (2023) ; ALVA Luxembourg (2025) |
| `demandeurs-asile-allocation-retraites` | contredit | Service-public.fr (ADA ; accès au travail, 2026) ; DREES (2025) ; Assurance retraite (Aspa, 2026) |
| `chomage-chiffres-truques` | trompeur | Insee (août 2026 ; appariement 2019) ; France Travail / Dares (octobre 2026 ; définitions 2019) |
| `ecologie-bobos-classes-populaires` | trompeur | Conseil d'analyse économique (2019) ; Insee (2024, 2026) ; Observatoire des inégalités d'après l'OFCE (2022) |
| `fonctionnaires-salaires-prive` | trompeur | Insee Première n° 2043, 2079, 2100, 2101, 2102 (2025-2026) |
| `france-championne-greves` | plutôt exact | Euronews d'après l'ETUI (2023) ; Paris Match Belgique d'après le WSI (2023) ; Éditions Tissot et TPE Actu d'après la Dares (2026) |
| `droit-du-sol-suppression` | trompeur | Code civil, art. 21-7 (Légifrance) ; Insee (2026) ; Banque des Territoires (2026) ; Public Sénat (2025) ; Institut Montaigne (2024) |
| `hebergement-migrants-impots-locaux` | trompeur | Assemblée nationale (PLF 2026) ; Sénat (juillet 2026 ; questions de 2022 et 2024) |
| `migrants-smartphones-refugies` | contredit | HCR (2016) ; Slate (2015) ; EUAA (rapport OFPRA 2025) ; Sénat (2026) ; Eurostat (2026) |

**Méthode** : la recherche documentaire a été répartie entre cinq agents de recherche (WebSearch puis lecture de chaque page avec WebFetch) ; seules les pages effectivement lues ont été retenues, et les passages reprennent les chiffres lus. L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot.

**Reconnaissance des questions** : 10 concepts et 20 arguments ajoutés dans `public/js/cartographie.js` ; les 25 questions mènent à leur fiche, ainsi que des variantes testées (« Mélenchon veut le Frexit », « Marine Le Pen est innocente, c'est un procès politique », « On mange des insectes sans le savoir », « La taxe carbone, c'est encore les pauvres qui paient », « Les fonctionnaires sont des privilégiés »…), sans déplacer les phrases voisines (trop de fonctionnaires, services publics, juges de gauche, laïcité, nationalité, éoliennes, asile en Europe, HLM, ZFE). Trois ajustements après les tests : mots-clés resserrés pour les fiches sur les grèves, les statistiques et le chômage, argument « interdire le voile » qui laisse « la laïcité, c'est interdire le voile » à la fiche sur la loi de 1905, et affirmation de la fiche chômage légèrement reformulée pour ne pas capter « les chômeurs profitent du système ».

**Fiches existantes adaptées aux deux publics (10)** : `immigres-aides`, `rsa-smic`, `chomeurs-travailler`, `laicite-loi-1905`, `musulmans-amalgames`, `souverainete-populaire`, `justice-laxiste-prison`, `melenchon-ruiner-france`, `france-pays-immigration`, `pauvrete-france`. Ces fiches n'ayant pas de générateur actif, le champ `publics` est ajouté par un nouveau module `scripts/publics-complements.js`, appliqué de façon idempotente par `scripts/corrections-v10.js` (étape 4). Textes écrits à partir du seul contenu sourcé de chaque fiche. 105 fiches sur 177 ont désormais un champ `publics`.

**Questions écartées** : aucune pour sources invérifiables. Points non vérifiés laissés hors des fiches et signalés dans leurs limites : texte de l'arrêt d'appel Le Pen et date de la décision de cassation ; programme actuel de LFI (2026-2027) ; texte original de la lettre de Georges Marchais (L'Humanité, janvier 1981) et suite de l'histoire du PCF ; nationalité des mineurs interpellés en 2023 ; montant 2026 du minimum vieillesse ; volume des radiations de France Travail ; émissions de CO2 par niveau de vie postérieures à 2011 ; effet des restrictions du droit du sol à Mayotte ; publications primaires de la Dares (pages protégées par un CAPTCHA) et de l'ETUI ; comparaison avec la crise grecque de 2010. Sources trouvées mais non utilisées : un blog militant (texte de la lettre de Marchais, daté de façon erronée), un témoignage militant sur Vitry, et un site d'extrême droite (écarté d'office).

## 7 novembre 2026 — passage de 20 h 15 (UTC)

**Questions testées : 27** (fichier passé dans `node scripts/verifier-couverture.mjs`), pour 26 fiches créées : une phrase de plus que l'objectif a été gardée, car sa recherche était complète. 1 phrase a été écartée comme quasi-doublon (« Les journalistes sont tous de gauche » → `medias-concentration`, qui y répond déjà). Sur les 26 retenues, 11 étaient « LACUNE » et **15 étaient « couvertes » par une fiche voisine hors sujet**. Exemples : peine de mort → délinquance ; syndicats et subventions → RSA ; SDF et migrants → expulsions ; migrants climatiques → grand remplacement ; députés → RSA ; 35 heures → temps de travail ; violences policières → délinquance. Elles ont été traitées comme de vraies lacunes (règle v12).

1. En France, on n'a plus le droit de se défendre chez soi, c'est la victime qui finit en prison.
2. Il faut rétablir la peine de mort, ça dissuaderait les criminels.
3. Les peines planchers font baisser la récidive.
4. Les refus d'obtempérer explosent à cause du laxisme.
5. Les violences policières n'existent pas.
6. Le RN veut nationaliser les autoroutes pour baisser les péages.
7. La proportionnelle rendrait la France ingouvernable.
8. Le RN a toujours défendu le droit à l'avortement.
9. Le RN veut sortir la France de l'OTAN.
10. Le RN est le premier parti de France, il représente la majorité des Français.
11. Les jeunes votent massivement pour le RN.
12. Les députés touchent 15 000 euros par mois.
13. Les syndicats vivent des subventions de l'État.
14. Les crèches de Noël sont interdites dans les mairies.
15. La fermeture de C8 est une censure politique.
16. Une retraite par capitalisation rapporterait plus que la répartition.
17. Le prix de l'essence, ce sont surtout des taxes.
18. Les 35 heures ont ruiné la France.
19. On paie l'électricité plus cher à cause du marché européen.
20. Dans les banlieues, les jeunes ne veulent pas travailler.
21. On loge les migrants à l'hôtel pendant que les SDF français dorment dehors.
22. Des centaines de millions de migrants climatiques vont envahir l'Europe.
23. La Chine pollue bien plus que nous, nos efforts pour le climat ne servent à rien.
24. La France compte le plus de musulmans d'Europe, ils seront bientôt majoritaires.
25. Le massacre du 17 octobre 1961 est une invention de la gauche.
26. Les retraités ont un meilleur niveau de vie que les actifs.

**Fiches créées : 26.** Elles sont produites par le générateur `scripts/fiches/quotidien_20261107_2015.py`. Toutes ont un champ `publics` et une « lecture de gauche ». Chaque fiche repose sur au moins deux sources ouvertes et lues le 7 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `legitime-defense-domicile` | contredit | Assemblée nationale : PPL n° 557 reproduisant les articles 122-5 et 122-6 du code pénal (2022), réponse ministérielle (2016), document d'étape PPL n° 691 (2026) ; Club des juristes (2026) |
| `peine-de-mort-dissuasion` | contredit | National Research Council (2012) ; Death Penalty Information Center (2025) ; ministère de la Justice (archives 2007) ; Institut Montaigne / Ipsos BVA, *Fractures françaises* (2025) |
| `peines-planchers-recidive` | trompeur | IPP, note n° 105 (2024) ; Infostat Justice n° 118 (2012) ; Assemblée nationale, commission des lois (2025) |
| `refus-obtemperer-hausse` | trompeur | Gendarmerie d'après le SSMSI (2024) ; rapport d'information AN n° 2692 (2024) ; LCP (2024) ; Public Sénat (2023) |
| `violences-policieres-existent` | contredit | Rapport annuel IGPN 2024 ; réponse du ministère de l'Intérieur (AN, 2025) ; Défenseur des droits (2025) ; Club des juristes sur l'arrêt CEDH Fraisse (2025) |
| `rn-nationaliser-autoroutes` | plutôt exact | Institut Montaigne (2022) ; Sénat (rapports 2020 et 2024) ; Assemblée nationale (questions au gouvernement 2023, PPL LFI 2025) |
| `proportionnelle-ingouvernable` | trompeur | info.gouv.fr ; Larousse (1987) ; La Vie des idées (2025) ; Le Grand Continent (2025) ; LCP (2025) |
| `rn-ivg-toujours-defendu` | contredit | LCP (janvier et mars 2024) ; Public Sénat (deux articles de décembre 2016) |
| `rn-sortie-otan` | trompeur | Institut Montaigne (2022) ; Public Sénat (2022) ; Europe 1 / AFP (2024) ; AFP via Les Nouvelles Calédoniennes (2024) ; Élysée (2009) |
| `rn-premier-parti-majorite` | trompeur | Public Sénat (2024) ; Maire-info (2024) ; LCP (2024) |
| `jeunes-vote-rn` | trompeur | Ipsos (européennes 2024) ; Ipsos Talan (législatives 2024) ; Fondation Jean-Jaurès (2024) |
| `deputes-salaire-15000` | contredit | Assemblée nationale, fiche n° 7 (janvier 2026) ; IPP, note n° 91 (2023) ; Public Sénat (2022) |
| `syndicats-subventions` | trompeur | Cour des comptes (2024) ; Journal du Net (octobre 2026) ; CFDT ; Assemblée nationale (question écrite, 2011) |
| `creches-noel-mairies` | trompeur | Conseil d'État (2016, 2018) ; Banque des Territoires (2016) |
| `c8-fermeture-censure` | trompeur | Public Sénat (2025) ; arrêt du Conseil d'État du 19 février 2025 (via le blog Landot) ; Conseil d'État (CNews, 2024) ; Puremédias (2025) |
| `retraite-capitalisation-rendement` | trompeur | COR (dossier de décembre 2025, contributions d'A. Lavigne et de l'OCDE) ; Diario Financiero d'après l'OCDE (2009) |
| `essence-prix-taxes` | plutôt exact | Réponse ministérielle (AN, 2025) ; Connaissance des Énergies d'après la DGEC, l'UFIP et la Commission (2026) ; Banque de France (2021) |
| `trente-cinq-heures-ruine` | contredit | Rapport AN n° 2436 (2014) ; Ires (2014) ; Institut Montaigne (2014) ; Insee (2026) |
| `electricite-prix-marche-europeen` | trompeur | Sénat (2023) ; SDES (2023 et 2026) ; CRE (2026) |
| `banlieues-jeunes-travailler` | contredit | Observatoire des inégalités d'après l'ONPV (2025) ; Banque des Territoires d'après l'ONPV (2026) ; Insee, *Économie et Statistique* n° 541 (2023) |
| `migrants-hotel-sdf` | trompeur | Conseil d'État (2012, art. L. 345-2-2 CASF) ; Insee-Ined (2013) ; Public Sénat (2026) ; Unicef-FAS (2025) ; Sénat (2024) |
| `migrants-climatiques-europe` | contredit | Banque mondiale, Groundswell (2021) ; IDMC (2026) ; HCR (2025) ; Euronews (2025) |
| `chine-pollue-efforts-inutiles` | trompeur | Global Carbon Project (2025, 2026) ; SDES (2026) ; Carbon Brief (2024) ; Our World in Data (2025) |
| `musulmans-majoritaires-france` | contredit | Pew Research Center (2017) ; Insee (TeO2 et fécondité, 2023) ; Maldita.es (2019) |
| `massacre-17-octobre-1961` | contredit | Élysée (2021) ; LCP (2024) ; La Vie des idées (2008) ; J.-P. Brunet, *The Historical Journal* (2008) ; Assemblée nationale (1997) |
| `retraites-niveau-vie-actifs` | trompeur | COR (rapport annuel 2026) ; DREES (2025) |

**Méthode.** La recherche documentaire a été répartie entre cinq agents de recherche. Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues ont été retenues comme sources. Les chiffres viennent des passages lus.

Les pages qui n'ont pas pu être ouvertes n'ont pas été citées : Légifrance, Dares, plusieurs pages de Vie publique, DREES sans-domicile, Ined, rapport complet de Pew, OCDE, Rexecode, note du SSMSI. L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot.

Lors de la relecture, plusieurs affirmations non sourcées ont été retirées des fiches :
- le maintien de CNews sur la TNT ;
- le couvre-feu de 1961 ;
- les attentats du FLN ;
- la part chinoise des renouvelables ;
- la concentration du patrimoine par génération ;
- le dispositif d'accueil des demandeurs d'asile.

Les noms de deux victimes ont aussi été remplacés par une description, sauf dans l'intitulé d'un arrêt de la CEDH.

**Reconnaissance des questions.**
- `public/js/cartographie.js` reçoit 23 concepts et 29 arguments. Les 26 questions mènent à leur fiche.
- Des variantes testées y mènent aussi : « Si un cambrioleur entre chez moi, c'est moi qui irai en prison », « Remettons la peine de mort pour les terroristes », « Les jeunes des cités ne veulent pas bosser », « À la pompe, on paie que des taxes », « Hanouna a été censuré par l'Arcom », « Dans 20 ans les musulmans seront majoritaires », « Les boomers vivent mieux que nous »…
- Ces ajouts ne déplacent aucune des 92 phrases de contrôle : les 75 questions des passages précédents et 17 phrases voisines (comparaison avant/après).
- « Les crèches pour enfants manquent de places » reste correctement une lacune.
- Un ajustement a été fait après les tests : le motif « par répartition » a été retiré du concept capitalisation. « D'où vient la retraite par répartition ? » doit en effet rester sans fiche (test v12).

**Fiches existantes adaptées aux deux publics (10).** Le champ `publics` a été ajouté, à partir du seul contenu sourcé de chaque fiche, via `scripts/publics-complements.js`, appliqué par `scripts/corrections-v10.js`. Fiches concernées : `medias-concentration`, `delinquance-partout`, `homicides-record`, `lfi-contre-police`, `discriminations-embauche`, `electricite-nucleaire-renouvelables`, `rsa-profiteurs`, `impots-assistanat`, `expulser-tous-etrangers-condamnes`, `dividendes-salaires`.

**Questions écartées.** Aucune pour sources invérifiables.

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- présence de la nationalisation des autoroutes et de la sortie du commandement intégré de l'OTAN dans les programmes RN de 2027 ;
- vote des sénateurs et eurodéputés RN sur l'IVG ;
- score exact du RN aux européennes 2024 (31,37 % ou 31,47 % selon les sources) ;
- statistiques nationales sur la légitime défense ;
- condamnations pénales de policiers ;
- chiffre 2025 des refus d'obtempérer (seulement via un média) ;
- abrogation des peines planchers en 2014 ;
- émissions par habitant de la Chine ;
- affirmation « la France compte le plus de musulmans d'Europe » ;
- rapport Mandelkern ;
- dispositif d'hébergement des demandeurs d'asile.

## 8 novembre 2026 — premier passage (00 h, UTC)

**Questions testées : 25** (fichier passé dans `node scripts/verifier-couverture.mjs`). Une première liste de 29 phrases a été testée. Quatre ont été écartées : « l'immigration coûte des dizaines de milliards » (déjà traitée par `immigres-aides`), et trois phrases gardées en réserve faute de place (patrons du CAC 40, arrêts maladie des fonctionnaires, Taubira et la traite) ; elles pourront servir à un prochain passage.

Sur les 25 questions retenues, 9 étaient signalées « LACUNE » et **16 étaient « couvertes » par une fiche voisine hors sujet**. Exemples : Rocard → `aider-tout-le-monde`, qui ne parle pas de la citation ; LFI pro-Poutine → `melenchon-crie` ; uniforme → `services-publics-moyens` ; racisme anti-blanc → `discriminations-embauche` ; Suède → `delinquance-principalement-immigration`. Elles ont été traitées comme des lacunes réelles (règle v12).

1. La France ne peut pas accueillir toute la misère du monde, comme disait Michel Rocard.
2. Des milliers de retraités centenaires fantômes à l'étranger touchent encore leur pension.
3. Le Brexit a été un succès pour le Royaume-Uni.
4. Orbán a réussi à relancer la natalité en Hongrie.
5. Giorgia Meloni a stoppé l'immigration en Italie.
6. La Suède a sombré dans la violence à cause de l'immigration.
7. La gauche veut donner le droit de vote aux étrangers.
8. Le racisme anti-blanc est devenu le racisme le plus répandu en France.
9. Les francocides se multiplient : on tue des Français parce qu'ils sont français.
10. Les mineurs délinquants sont de plus en plus jeunes, il faut supprimer l'excuse de minorité.
11. La limitation à 80 km/h n'a servi à rien.
12. La gauche dénonce le 49.3 mais c'est elle qui l'a le plus utilisé.
13. Les travailleurs détachés font du dumping social.
14. Le SMIC français est l'un des plus élevés d'Europe.
15. On a déversé des milliards dans les banlieues pour rien.
16. Les profs ne travaillent que 18 heures par semaine.
17. Les cheminots partent à la retraite à 50 ans.
18. Les abayas et les atteintes à la laïcité envahissent l'école.
19. En France, on fait changer de sexe des enfants.
20. L'uniforme à l'école réglerait les problèmes de discipline.
21. Interdire les néonicotinoïdes tue nos agriculteurs.
22. Les mégabassines sont indispensables pour l'agriculture.
23. LFI est pro-Poutine.
24. Le RN veut interdire certains postes aux binationaux.
25. LFI veut une VIe République.

**Fiches créées : 25.** Elles sont produites par le générateur `scripts/fiches/quotidien_20261108_0000.py`. Toutes ont un champ `publics` et une « lecture de gauche ». Chaque fiche repose sur au moins deux sources ouvertes et lues le 8 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `rocard-misere-du-monde` | trompeur | INA (2023) ; 3millions7, CFJ (2015) ; La Cimade (2016, témoignage) |
| `retraites-centenaires-algerie` | trompeur | Les Surligneurs (2024) ; CNAV, étude 2020-039 (2021) ; réponse ministérielle AN (2012) ; résumé du rapport de la Cour des comptes par le CCME (2025) |
| `brexit-succes` | contredit | Office for Budget Responsibility (2020 et 2026) ; YouGov (2026) ; ONS (2025) |
| `hongrie-natalite-orban` | contredit | KSH, office statistique hongrois (2026) ; AFP via La Libre Belgique (2025) ; AEI (2025) |
| `meloni-immigration-italie` | contredit | Ministère italien de l'Intérieur (2025) ; Istat (2025) ; Le Grand Continent (2026) ; Euronews (2025) |
| `suede-violence-immigration` | trompeur | Police suédoise (janvier et juillet 2026) ; Brå (rapports 2021:8, 2021:9, 2026:10) |
| `droit-vote-etrangers` | plutôt exact | Sénat, texte adopté n° 21 (2011) ; AN, rapport n° 2428 (2026) ; LCP (février 2026, deux articles) |
| `racisme-anti-blanc` | contredit | Insee-Ined, Insee Première n° 1911 (TeO2, 2022-2023) ; Ined, TeO 2008 ; CNCDH (2026) |
| `francocide-terme` | invérifiable | AFP via The Local (2023) ; Université de Liège (2024) ; Localtis d'après le SSMSI (2024) |
| `excuse-de-minorite` | trompeur | Sénat, rapport n° 885 (2022) ; Public Sénat et LCP sur la décision du Conseil constitutionnel (2025) ; Infostat Justice n° 205 (2025) |
| `limitation-80-kmh` | contredit | ONISR-Cerema (2020) ; Cerema, rapport final (2020) ; ONISR, synthèse du retour à 90 km/h (2022) |
| `article-49-3-gauche` | plutôt exact | Public Sénat (2020) ; Assemblée nationale, fiche n° 64 ; Université de Lille (2023) ; programme du NFP (2024) |
| `travailleurs-detaches-dumping` | trompeur | Dares Résultats n° 1 (2024) ; Parlement européen (2026) ; Sénat, rapport n° 599 (2017) |
| `smic-europe-classement` | plutôt exact | Eurostat (janvier et juillet 2026) ; Insee Références (2026) |
| `banlieues-milliards-politique-ville` | trompeur | Cour des comptes (2020 et 2026) ; AN, rapport n° 1014 sur la Seine-Saint-Denis (2018) |
| `profs-18-heures` | trompeur | Décret n° 2014-940 (Légifrance) ; IH2EF d'après la DEPP (2022) ; Weka d'après la DEPP (2025) |
| `cheminots-retraite-50-ans` | trompeur | COR, fiche CPRPF (2024) ; Public Sénat (2023 et 2024) ; DREES (2025) |
| `abaya-laicite-ecole` | trompeur | Conseil d'État (2024) ; Public Sénat (2024) ; Courthouse News (2023) |
| `mineurs-transition-genre` | trompeur | Sénat, rapport n° 622 (2024) ; Public Sénat (2024) ; Haute Autorité de santé (2025) |
| `uniforme-ecole-discipline` | trompeur | Localtis sur le rapport de la DEPP (2026) ; AFP (2026) ; Ohio State University (2021) ; University of Houston (vers 2010) |
| `neonicotinoides-agriculteurs` | trompeur | LCP (2025) ; Public Sénat (2025) ; Anses (2018) ; INRAE (2025) |
| `megabassines-agriculture` | trompeur | Académie d'agriculture (2024) ; Localtis (2023) ; AFP via Terre-net (2025) |
| `lfi-pro-poutine` | trompeur | Compte rendu AN du 1er mars 2022 ; communiqué de la délégation LFI au Parlement européen (2022, cité pour décrire son vote) ; LCP (2024) ; Public Sénat (2025) |
| `rn-binationaux-postes` | confirmé | Public Sénat (2024) ; LCP (2024) ; Ined-Insee, TeO (2009) |
| `lfi-sixieme-republique` | confirmé | L'Avenir en commun (2022) et contrat de législature du NFP (2024), cités pour décrire le programme ; Public Sénat (2019) |

**Méthode.** La recherche documentaire a été répartie entre cinq agents de recherche. Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues ont été retenues. Les chiffres viennent des passages lus.

Pages qui n'ont pas pu être ouvertes, donc non citées : franceinfo (robots.txt, notamment sur le « francocide »), Libération CheckNews (centenaires), Vie publique (JavaScript), pages de la DEPP et du ministère de l'Éducation, pages de l'Ined sur TeO2, InfoMigrants et France 24. L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot.

Lors de la relecture, plusieurs affirmations non sourcées ont été retirées des fiches :
- l'utilisation du 49.3 pour la réforme des retraites de 2023 et pour la loi Travail ;
- la « division par deux » de la peine au titre de l'excuse de minorité ;
- la circonstance aggravante du code pénal (fiches « francocide » et racisme) ;
- l'accord des parents pour les traitements de mineurs trans ;
- la baisse de fécondité dans toute l'Europe depuis 2021 ;
- le nombre de quartiers prioritaires ;
- le rôle des syndicats dans la dénonciation de la fraude au détachement ;
- un jugement validant d'autres mégabassines ;
- une estimation de fraude aux pensions tirée d'une question écrite d'un député RN, source écartée.

**Reconnaissance des questions.**
- `public/js/cartographie.js` reçoit 14 concepts et 14 arguments, placés en tête de la liste des arguments parce que leurs concepts sont très spécifiques. Les 25 questions mènent à leur fiche.
- Variantes testées qui y mènent aussi : « Rocard disait qu'on ne peut pas accueillir toute la misère du monde », « Les centenaires algériens touchent nos retraites », « La justice des mineurs est trop laxiste », « Les profs sont tout le temps en vacances », « Remettons l'uniforme à l'école », « Mélenchon est copain avec Poutine », « Avec les bassines on vole l'eau des paysans ».
- Comparaison avant/après sur 344 phrases de contrôle (affirmations de la bibliothèque, questions des passages précédents, phrases des tests) : seules les 14 questions visées changent de fiche.
- Ajustements après les tests : « On peut pas accueillir toute la misère du monde », sans Rocard, doit rester sur `aider-tout-le-monde` (le concept Rocard ne repose plus que sur le nom). Les mots-clés trop généraux de la fiche abaya (« signes religieux », « voile à l'école ») ont été retirés pour laisser « La laïcité interdit les signes religieux dans la rue » à `laicite-loi-1905`. Les mots-clés « RIC » ont été retirés de la fiche VIe République : « Il faut un référendum d'initiative citoyenne » reste une lacune plutôt que d'être envoyé vers le programme de LFI. Les deux fiches LFI ne sont pas classées dans la rubrique « Mélenchon et LFI », réservée aux fiches en cinq parties.
- `public/js/ligne-editoriale.js` : les organismes statistiques publics étrangers (ONS, OBR, Istat, KSH, Brå, police suédoise) et le Parlement européen sont désormais reconnus comme sources d'autorité.

**Fiches existantes adaptées aux deux publics (10).** Le champ `publics` a été ajouté, à partir du seul contenu sourcé de chaque fiche, via `scripts/publics-complements.js`, appliqué par `scripts/corrections-v10.js`. Fiches concernées : `aah-suffisante`, `egalite-salariale`, `encadrement-loyers`, `immigration-emploi`, `immigration-salaires`, `chomage-penurie-recrutement`, `morts-au-travail`, `agriculteurs-revenus`, `abstention-inegale`, `sondages-mille-personnes`.

**Questions écartées.** Aucune pour sources invérifiables. La fiche « francocide » a le dossier le plus mince : deux sources lues sur l'origine du mot, aucune statistique officielle sur un mobile « anti-français », d'où le verdict « invérifiable ».

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- rapport 2025 de la Cour des comptes sur les pensions versées à l'étranger (lu seulement à travers un résumé) ;
- arrivées en Italie en 2022 et causes de la baisse de 2024 ;
- rapport de la DEPP sur l'uniforme et note DEPP 2025 sur le temps de travail des enseignants (lus à travers la presse spécialisée) ;
- texte de la décision du Conseil constitutionnel de juin 2025 sur la justice des mineurs ;
- nombre actuel de binationaux (chiffre lu : 2009) ;
- chiffres nationaux sur les bloqueurs de puberté et les hormones chez les mineurs ;
- usages du 49.3 en 2025 et décompte nominatif d'Élisabeth Borne ;
- part des agriculteurs bénéficiaires des réserves de substitution.

## 8 novembre 2026 — passage de 06 h 13 (UTC)

**Questions testées : 25** (fichier passé dans `node scripts/verifier-couverture.mjs`). Une première liste de 30 phrases a été testée. Cinq ont été écartées :
- trois déjà couvertes par une fiche qui y répond réellement : exécution des OQTF (`expulser-tous-etrangers-condamnes`), Cour européenne des droits de l'homme et expulsions (`etranger-crime-plus-sa-place`), violences sexuelles et étrangers (voisin de `delinquance-principalement-immigration`, qui donne la part des étrangers par type d'infraction) ;
- deux quasi-doublons : natalité des immigrées (`grand-remplacement`) et dépenses sociales (`services-publics-moyens`).

Cinq phrases difficiles à sourcer ont été remplacées avant la recherche : fausses accusations de viol, élections truquées, « zones de non-droit », terroristes « tous immigrés », écologistes et viande.

Sur les 25 retenues, 11 étaient « LACUNE » et **14 étaient « couvertes » par une fiche voisine hors sujet**. Exemples : école privée → services publics ; pollution de l'air → mix électrique ; ISF → impôts et assistanat ; mères voilées → loi de 1905 ; Conseil constitutionnel → « juges de gauche ». Elles ont été traitées comme de vraies lacunes (règle v12).

Les 25 questions :
1. Le regroupement familial fait venir des centaines de milliers d'immigrés chaque année.
2. Le RN veut supprimer le regroupement familial.
3. Les étudiants étrangers, c'est une immigration déguisée.
4. Schengen empêche la France de contrôler ses frontières.
5. La France donne des milliards d'aide au développement à l'Afrique pour rien.
6. Les Français abusent des arrêts maladie.
7. Le RSA conditionné à 15 heures d'activité, ça remet les gens au travail.
8. Les jeunes ne veulent plus travailler.
9. Le pouvoir d'achat des Français ne cesse de baisser.
10. À l'hôpital, il y a plus d'administratifs que de soignants.
11. Les entreprises ne touchent presque pas d'aides publiques, c'est l'assistanat des pauvres qui coûte.
12. La suppression de l'ISF a relancé l'investissement.
13. En France, on ne peut pas licencier.
14. Le RN veut taxer les super-riches.
15. Le blocage des prix proposé par la gauche provoquerait des pénuries.
16. La gauche veut forcer les médecins à s'installer à la campagne.
17. L'école privée est meilleure que l'école publique.
18. Les mères voilées n'ont pas le droit d'accompagner les sorties scolaires.
19. Le Conseil constitutionnel empêche la volonté du peuple, c'est le gouvernement des juges.
20. Le narcotrafic explose en France.
21. Le RN est le meilleur rempart contre l'antisémitisme.
22. Pendant la guerre d'Algérie, la torture était l'exception.
23. L'esclavage, la France n'a pas à s'en excuser, ce sont des Africains qui vendaient les esclaves.
24. Les sanctions contre la Russie nous font plus de mal qu'à elle.
25. La pollution de l'air, ça ne tue pas tant que ça.

**Fiches créées : 25.** Elles sont produites par le générateur `scripts/fiches/quotidien_20261108_0613.py`. Toutes ont un champ `publics` et une « lecture de gauche ». Chaque fiche repose sur au moins deux sources ouvertes et lues le 8 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `regroupement-familial-chiffres` | contredit | Ined, Population & Sociétés n° 643 (2026) ; F. Héran, ICM/CNRS (2023) ; Public Sénat (2023 et 2026) |
| `rn-regroupement-familial` | plutôt exact | LCP (2022 et 2024) ; AN, proposition de loi constitutionnelle n° 2120 du RN (2024, citée pour décrire sa position) ; décision 93-325 DC (traduction de l'Université du Texas) ; directive 2003/86/CE (EUR-Lex) |
| `etudiants-etrangers-immigration` | trompeur | OCDE, Perspectives des migrations internationales (2022) ; Campus France (2022 et 2025) ; ministère de l'Enseignement supérieur (2019) ; Public Sénat (2026) |
| `schengen-controles-frontieres` | contredit | Conseil d'État, décision n° 499702 (2025) ; Commission européenne (notifications) ; Parlement européen (2024) ; Mission opérationnelle transfrontalière (2026) ; Public Sénat sur la Cour des comptes (2024) |
| `aide-developpement-afrique` | trompeur | OCDE, CAD (2026) ; Sénat, avis n° 141 (2025) ; Focus 2030 (2024) ; AFD (2026) |
| `arrets-maladie-abus` | trompeur | Cour des comptes, RALFSS (2024) ; DREES (2025) ; Public Sénat (2025) ; Legisocial d'après l'Assurance maladie (2025) |
| `rsa-15-heures-activite` | trompeur | Dares-IPP, rapport n° 68 (2026) ; Localtis (2024 et 2025) ; CNCDH, déclaration D-2024-7 |
| `jeunes-ne-veulent-plus-travailler` | contredit | Insee Première n° 2096 (2026) ; Localtis (2024) ; Trésor-Éco n° 376 (2025) ; Institut Montaigne (2025, cité avec attribution) |
| `pouvoir-achat-baisse` | trompeur | Insee (séries 1960-2025, France portrait social 2025, Insee Première n° 2105 et n° 2079) ; Banque de France (2025) |
| `licenciement-impossible-france` | contredit | Insee Références (2025) ; Sénat, rapport n° 488 (2026) ; OCDE (2020) ; IRES (2014) ; Lefebvre Dalloz (2022 et 2026) |
| `aides-publiques-entreprises` | contredit | Sénat, rapport n° 808 (2025) ; Public Sénat (2025, deux articles) ; DREES, minima sociaux (2025) |
| `suppression-isf-investissement` | contredit | France Stratégie, rapport final du comité d'évaluation (2023) ; Public Sénat (2021) ; Localtis sur le rapport du Sénat (2019) |
| `rn-taxe-zucman` | trompeur | Public Sénat (2025) ; LCP (2025, deux articles) ; scrutin n° 3300 via Datan ; Legifiscal (2025) |
| `blocage-prix-penuries` | trompeur | Programme du NFP (2024, cité pour décrire son contenu) ; Le Club des juristes (2024) ; Insee Analyses n° 75 (2022) ; Banque de France (2024) ; Institut Montaigne (2024, argument contraire attribué) |
| `regulation-installation-medecins` | trompeur | LCP (2025, deux articles) ; Public Sénat (2025) ; Localtis (2026) ; DREES, Études et Résultats n° 1144 (2020) et n° 1267 (2023) |
| `ecole-privee-meilleure` | trompeur | Cour des comptes, rapport sur l'enseignement privé sous contrat (2023) ; Localtis (2023 et 2025, d'après la DEPP) |
| `meres-voilees-sorties-scolaires` | contredit | AN, réponse ministérielle à la question n° 57422 (2015) ; Les Surligneurs (2025) ; Public Sénat (2019 et 2021) |
| `conseil-constitutionnel-gouvernement-juges` | trompeur | LCP (2024) ; Actu-Juridique (2024) ; Assemblée nationale, fiche n° 55 ; Sénat, révisions de la Constitution ; Public Sénat (2024) |
| `narcotrafic-explosion` | plutôt exact | Sénat, rapport n° 588 (2024) et loi du 13 juin 2025 ; AFP d'après le ministère de l'Intérieur (2025 et 2026) ; AFP d'après l'OFDT (2025) |
| `hopital-administratifs-soignants` | contredit | DREES, Les établissements de santé, fiches 05 et 06 (2026) ; Acteurs publics (2025, deux articles) |
| `rn-rempart-antisemitisme` | trompeur | Nonna Mayer, Droits & Libertés n° 214 (2026, d'après le baromètre CNCDH) ; CNCDH, communiqué (2026) ; Public Sénat (2018) ; AFP via JusticeInfo (2025) |
| `torture-guerre-algerie` | contredit | Élysée, déclaration sur Maurice Audin (2018) et reconnaissance de l'assassinat d'Ali Boumendjel (2021) ; Raphaëlle Branche, CICR (2007) |
| `esclavage-traite-responsabilite` | trompeur | BnF (2021) ; Sénat, rapport n° 262 (2000) ; AN, réponse ministérielle à la question n° 13957 (2026) ; Myriam Cottias, CNRS (2021) ; Académie des sciences d'outre-mer |
| `sanctions-russie-effets` | trompeur | Direction générale du Trésor (2026) ; Commission européenne (2024 et 2025) ; Eurostat (2022) ; Banque de France (2023) |
| `pollution-air-deces` | contredit | Santé publique France (2021) ; Agence européenne pour l'environnement (2025) ; OMS (2024) ; SDES (2025) |

**Méthode.** La recherche documentaire a été répartie entre cinq agents de recherche. Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues ont été retenues. Les chiffres viennent des passages lus. Les sources de droite (Institut Montaigne) ou partisanes (programme du NFP, proposition de loi du RN) ne servent qu'à décrire une position ou un argument contraire, toujours avec attribution.

Pages qui n'ont pas pu être ouvertes, donc non citées :
- Vie publique et Légifrance (JavaScript ou autorisation expirée) ;
- pages du ministère de l'Intérieur (statistiques des titres de séjour) et du Conseil constitutionnel (décisions 93-325 DC et 2023-863 DC) ;
- ameli.fr (bilan de la fraude 2025) et PDF de la Dares (CAPTCHA) ;
- jeu de données de l'OCDE sur la protection de l'emploi.

L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot.

Lors de la relecture, plusieurs affirmations non sourcées ont été retirées des fiches :
- une régulation existante de l'installation d'autres professions de santé ;
- un effet de l'exclusion des mères voilées sur le nombre d'accompagnateurs ;
- un niveau de morts liés au trafic en 2024 « supérieur à 2021-2022 » (lu seulement dans Euronews, non retenu) ;
- le mode de nomination des membres du Conseil constitutionnel ;
- une formule prêtant au RN l'intention de « viser les musulmans ».

Chiffres signalés comme douteux par la recherche et non repris :
- « 12 millions de francs » pour l'indemnité de 1849, contradictoire avec les 126 millions avancés par l'historienne Myriam Cottias ;
- 538 400 ruptures conventionnelles en 2024, incohérent avec l'Insee, le Sénat et l'Unédic ;
- 723 M€ de fraudes détectées en 2025, lu seulement dans des titres de résultats de recherche.

**Reconnaissance des questions.**
- `public/js/cartographie.js` reçoit 14 concepts et 14 arguments, placés en tête de la liste des arguments : aide à l'Afrique, RSA et heures d'activité, jeunes et travail, baisse du pouvoir d'achat, administratifs à l'hôpital, aides aux entreprises, ISF, RN et taxation des riches, blocage des prix, école privée, mères voilées, Conseil constitutionnel, RN et antisémitisme, pollution de l'air. Les 25 questions mènent à leur fiche.
- Pour départager, trois arguments existants excluent désormais les nouveaux concepts :
  - `juges_rouges` et `juges_gauche` excluent `conseil_constit` ;
  - `services_publics_moyens` exclut, au niveau de la phrase, `hopital_admin` et `ecole_privee`.
- Variantes testées qui y mènent aussi : « Les jeunes d'aujourd'hui sont des feignants », « On vit moins bien qu'avant », « Il faut rétablir l'ISF », « Bardella veut taxer les milliardaires », « Bloquer les prix, c'est soviétique », « Une maman voilée ne devrait pas accompagner les sorties scolaires », « Le Conseil constitutionnel a censuré la loi immigration », « Les particules fines ne tuent personne », « On donne des milliards à l'Afrique », « Les patrons touchent des aides publiques énormes », « Le RN protège les juifs », « L'hôpital croule sous la bureaucratie ».
- Comparaison avant/après sur 271 phrases de contrôle (affirmations de la bibliothèque et questions des passages précédents) : seules les 14 questions visées changent de fiche. « Les juges sont tous de gauche » reste sur `juges-de-gauche`.
- Ajustement après les tests : « Le pouvoir d'achat s'effondre », phrase du test de compréhension, doit rester sur `dividendes-salaires` / `pauvrete-france`. Les motifs « effondrement » et « chute » ont donc été retirés du concept de baisse du pouvoir d'achat.

**Fiches existantes adaptées aux deux publics (10).** Le champ `publics` a été ajouté, à partir du seul contenu sourcé de chaque fiche, via `scripts/publics-complements.js`, appliqué par `scripts/corrections-v10.js`. Fiches concernées : `commune-paris-1871`, `front-populaire-1936`, `criminels-etrangers-proteges-justice`, `etranger-crime-plus-sa-place`, `expulser-reduit-criminalite`, `france-plus-sure-moins-immigres`, `immigration-chiffres-definitions`, `immigres-prisons-surrepresentation`, `ingerences-etrangeres`, `passoires-thermiques`.

**Questions écartées pour sources invérifiables : aucune.** Les dossiers les plus minces sont :
- `hopital-administratifs-soignants` : DREES et presse spécialisée seulement, sans rapport de la Cour des comptes ni vérification de presse ;
- `conseil-constitutionnel-gouvernement-juges` : la décision elle-même n'a pas pu être ouverte.

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- total de l'immigration familiale en 2025 ;
- note actuelle de la France à l'indicateur de protection de l'emploi de l'OCDE (la valeur citée date de 2013) ;
- effet propre des quinze heures d'activité et des sanctions sur le RSA ;
- sort de l'« impôt sur la fortune improductive » dans la loi de finances 2026 ;
- texte de la loi Taubira sur Légifrance ;
- effet propre des sanctions sur l'économie russe ;
- part des décisions de non-conformité dans l'ensemble des décisions du Conseil constitutionnel.

## 8 novembre 2026 — passage de 12 h 13 (UTC)

**Questions testées : 25** (fichier passé dans `node scripts/verifier-couverture.mjs`). Une première liste de 47 phrases a été testée. Les 25 retenues étaient toutes « LACUNE » et n'avaient pas de quasi-doublon dans `data/library` (vérifié par grep sur les affirmations et les mots-clés).

Phrases écartées avant la recherche :
- déjà couvertes : antifas et ultragauche (`ultragauche-ultradroite-violence`), OQTF (`expulser-tous-etrangers-condamnes`), juifs qui quittent la France (`antisemitisme-aujourdhui`) ;
- quasi-doublon : « juger les mineurs de 16 ans comme des adultes » (`excuse-de-minorite`).

Phrases « couvertes » par une fiche voisine hors sujet, non traitées ce passage (pistes pour les suivants) :
- « le nazisme, c'était de gauche » (→ `gauche-nation-debats`) ;
- « LFI refuse de dire que le Hamas est terroriste » (→ `melenchon-crie`) ;
- « le RN veut sortir de la CEDH » (→ `souverainete-populaire`) ;
- « les profs font de la propagande de gauche » (→ `medias-concentration`) ;
- « les fonctionnaires sont plus souvent absents » et « ne peuvent jamais être licenciés » (→ `services-publics-moyens`) ;
- « la viande halal finance le terrorisme » et « les Frères musulmans infiltrent les associations » (→ `musulmans-amalgames`) ;
- « les polygames touchent des allocations pour toutes leurs épouses » (→ `rsa-smic`) ;
- « Mayotte est submergée par l'immigration » (→ `grand-remplacement`).

Questions testées :
1. Le communisme a fait 100 millions de morts, la gauche n'a pas de leçons à donner.
2. Les guerres de Vendée, c'était un génocide commis par la Révolution.
3. La sociologie, c'est la culture de l'excuse.
4. On ne peut plus rien dire en France, la liberté d'expression est morte.
5. Les élus sont tous pourris, tous corrompus.
6. Le Japon refuse l'immigration et s'en sort très bien.
7. La Pologne n'a pas d'immigration et elle est prospère.
8. Milei a sauvé l'Argentine avec sa tronçonneuse.
9. La France a perdu toute influence en Afrique.
10. La gauche veut l'indépendance de la Nouvelle-Calédonie.
11. Les migrants qui arrivent sont presque tous des jeunes hommes.
12. Les étrangers en situation irrégulière votent aux élections.
13. Les immigrés ne font aucun effort pour apprendre le français.
14. Il y a des zones de non-droit où la police ne peut plus entrer.
15. Les jeunes de banlieue brûlent des voitures à chaque Nouvel An.
16. Les écolos veulent interdire la viande.
17. Le bio, c'est une arnaque.
18. Les loups massacrent les troupeaux et les écolos s'en fichent.
19. L'hiver démographique va tuer la France.
20. Il faut rétablir le service militaire obligatoire.
21. Les Restos du cœur nourrissent surtout des migrants.
22. La GPA va être légalisée, la gauche veut marchandiser les enfants.
23. Les villes gérées par le RN sont les mieux gérées de France.
24. Le RN veut couper les subventions aux associations.
25. La France est le pays où l'on a le plus de jours de congés.

**Fiches créées : 25.** Elles sont produites par le générateur `scripts/fiches/quotidien_20261108_1213.py`. Toutes ont un champ `publics` et une « lecture de gauche ». Chaque fiche repose sur au moins trois sources ouvertes et lues le 8 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `communisme-100-millions-morts` | trompeur | La Vie des idées (Collège de France), recensions de N. Werth (2009) et de Yang Jisheng (2013) ; Times Higher Education (1998) ; tribunal khmer rouge via Lepetitjournal (2018) ; Fondation Jean-Jaurès (2010) ; Larousse (1980) |
| `vendee-genocide` | trompeur | Jean-Clément Martin, APHG (2018) ; propositions de loi de l'Assemblée nationale (2012, 2013, 2018) ; Slate (2013) |
| `sociologie-culture-excuse` | trompeur | European Journal of Social Theory (2021) ; La Vie des idées (2016) ; Observatoire des inégalités (B. Lahire, 2016) ; HAL (2016) ; Politis (2016) |
| `liberte-expression-plus-rien-dire` | contredit | Public Sénat (2020, 2023) ; CEDH, arrêt Handyside ; RSF (2026, deux pages) ; CB News (2026) ; Ifop pour la Fondation Jean-Jaurès (2025) ; Ifop pour Sud Radio et CNews (2017, cité comme fait défavorable) |
| `elus-tous-corrompus` | contredit | Observatoire SMACL via Maire-info (2026) ; Public Sénat sur la HATVP (2026) ; Transparency International (2026) ; Localtis sur le CEVIPOF (2025) et l'AFA (2024) |
| `japon-sans-immigration` | contredit | Jiji Press via Nippon.com (2026, trois articles) et Adnkronos (2025) ; AFP (2026) ; FMI, article IV (2026) |
| `pologne-sans-immigration` | contredit | Notes from Poland d'après l'Office des étrangers, le GUS et Eurostat (2025-2026) ; Polskie Radio (2026) ; École SGH de Varsovie (2024) |
| `milei-argentine-bilan` | trompeur | FMI, deuxième revue (2026) ; Chequeado d'après l'INDEC (2025, 2026) ; El Economista d'après l'INDEC (2026, deux articles) |
| `france-influence-afrique` | trompeur | Assemblée nationale, rapport n° 2683 (2026) ; Sénat, rapport sur la sécurité africaine (2025) ; AFP (2025) |
| `nouvelle-caledonie-gauche-independance` | trompeur | Sénat, rapport n° 409 (2026) ; Assemblée nationale, rapport n° 1980 (2025) et scrutin n° 6022 (2026) ; Matignon (2020) ; LCP (2026) ; Université Laval (accords de Matignon) |
| `migrants-jeunes-hommes` | trompeur | Agence de l'UE pour l'asile (2025) ; Ofpra, rapport 2024 ; Insee Première n° 2051 (2025) ; Insee, Femmes et hommes (2022) ; HCR (2024) |
| `etrangers-irreguliers-votent` | contredit | Assemblée nationale, rapport sur la PPLC n° 149 (2026) ; Service-public.fr (deux fiches) ; Insee, Répertoire électoral unique ; Landot & associés sur le TA de Guyane (2026) |
| `immigres-apprendre-francais` | contredit | Insee d'après TeO2 Ined-Insee (2023) ; ministère de l'Intérieur, ELIPA 2 ; Sénat, rapport Ciuntu (2024) ; Service-public.fr (2026) |
| `zones-de-non-droit` | trompeur | F. Jobard, CNRS, revue Criminologie (2005) ; Localtis sur la Cour des comptes (2023), les opérations « place nette » (2024) et le SSMSI (2024) ; Assemblée nationale, rapport n° 2692 (2024) |
| `voitures-brulees-nouvel-an` | trompeur | Ministère de l'Intérieur via l'AFP (2026), Caradisiac (2024) et macommune.info (2023) ; Public Sénat (2017, 2024) ; ONDRP (2012) ; Sénat, rapport sur les émeutes (2024) |
| `ecolos-interdire-viande` | trompeur | Ministère de la Transition écologique (2023) ; Localtis (2021) ; Agreste (2026) ; Santé publique France (2024) ; Public Sénat sur le HCC (2024) et sur Lyon (2021) |
| `bio-arnaque` | contredit | Cour des comptes, synthèse (2022) ; Inra et Inserm, NutriNet-Santé (2018) ; EFSA (2016, 2025) ; Agence BIO (2025) |
| `loups-troupeaux` | trompeur | OFB et préfet coordonnateur (2025) ; AN, réponse ministérielle à la question n° 10988 (2026) ; Réussir et Pleinchamp (presse agricole, 2024-2025) ; Localtis (2022) |
| `hiver-demographique` | trompeur | Insee Première n° 2087 (2026) et n° 1881 (2021) ; Public Sénat sur l'Ined (2026) ; Eurostat via Euronews et The Brussels Times (2026) |
| `service-militaire-obligatoire` | opinion | Cour des comptes sur le SNU (2024) ; Localtis (2024) ; ministère des Armées (2025) ; Public Sénat (2025) ; LCP (2026) ; Acteurs publics (2007) ; Ipsos (2025) |
| `restos-coeur-migrants` | trompeur | Restos du cœur, étude 2023-2024 et synthèse 2025 ; Insee Première n° 1907 (2022) ; Localtis avec l'AFP (2023) |
| `gpa-gauche-legalisation` | contredit | Code civil via l'académie de Versailles ; Sénat, question écrite n° 26667 (2022) ; Le Club des juristes (2019) ; Le Quotidien du médecin sur le CCNE (2018) ; gouvernement (2014) ; Aleteia avec l'AFP (2026) |
| `villes-rn-gestion` | trompeur | Public Sénat avec l'AFP (2020) ; CRC PACA sur Fréjus via Presse Agence (2025) ; Acta Politica (2023) ; La Grande Conversation (E. Négrier, CNRS, et A. Gibellini, 2026) |
| `rn-subventions-associations` | plutôt exact | La Libre Belgique d'après France Info (2014) ; Carenews (2024) ; Acta Politica (2023) ; Public Sénat (2020, 2026) |
| `france-record-conges` | contredit | Eurofound (2023) ; Euronews (2025) ; Public Sénat d'après l'OCDE (2025) ; Insee Références (2025) ; Service-public.fr (2026) |

**Méthode.** La recherche documentaire a été répartie entre cinq agents de recherche. Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues ont été retenues. Les chiffres viennent des passages lus. Deux pages de Wikipédia lues par un agent ont été écartées des sources : les faits qui en dépendaient (répartition par pays des « 100 millions », estimations de Lebrun et Hussenet sur la Vendée) n'ont pas été repris. Les sources partisanes ou militantes ne servent qu'à décrire une position ou un fait défavorable, avec attribution :
- propositions de loi de députés de droite et d'extrême droite sur la Vendée ;
- sondage Ifop pour Sud Radio et CNews ;
- Fondation Jean-Jaurès, proche du PS.

Pages qui n'ont pas pu être ouvertes, donc non citées :
- Vie publique (JavaScript requis), dont le rapport complet de la Cour des comptes sur le bio et la page HATVP ;
- plusieurs pages du ministère de l'Intérieur et de la préfecture Auvergne-Rhône-Alpes ;
- notes pays de l'OCDE sur la Pologne et page Eurostat sur les titres de séjour (navigation seule) ;
- articles du Monde et de Libération sur la GPA, fact-check de TF1 Info sur les Restos du cœur ;
- HAL Lorraine, deux pages de Cambridge, Maire-info sur la Nouvelle-Calédonie.

L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot.

**Reconnaissance des questions.**
- Après génération, 22 des 25 questions menaient déjà à leur fiche par les mots-clés.
- `public/js/cartographie.js` reçoit deux concepts (`vendee`, `bio`) et deux arguments placés en tête (Vendée, agriculture biologique).
- Les arguments existants `liberte_expression` et `corruption`, qui annonçaient jusque-là une lacune, renvoient désormais à `liberte-expression-plus-rien-dire` et `elus-tous-corrompus`. Le corpus de compréhension (`tests/comprehension/phrases.js`) attend donc ces fiches pour cinq phrases qui étaient des lacunes documentées : « On ne peut plus rien dire en France », « Avec la bien-pensance… », « Les politiques sont tous pourris », « Tous corrompus, droite comme gauche », « On ne peut même plus faire une blague… ».
- Le concept `bio` corrige un faux « suspect » du test de cohérence : « Pourquoi le bio reste-t-il si cher ? » mène à `bio-arnaque`, qui traite du prix et du soutien public.
- Un mot-clé trop large (« bilan des maires RN ») envoyait « Les émissions importées comptent-elles dans le bilan de la France ? » vers `villes-rn-gestion` ; il a été retiré.
- Comparaison avant/après sur 308 phrases de contrôle (affirmations de la bibliothèque, questions des passages précédents, candidates de ce passage) : seules les 25 questions visées changent de fiche.
- Variantes vérifiées : « Tous des corrompus ces politiciens », « La liberté d'expression n'existe plus », « On est dans la pensée unique », « La Vendée a été massacrée par les révolutionnaires ». « La fermeture de C8, c'est de la censure » reste sur `c8-fermeture-censure`.

**Autres ajustements.**
- La politique documentaire signalait `communisme-100-millions-morts` et `milei-argentine-bilan` comme dépourvues de source d'autorité. L'organisme de La Vie des idées mentionne désormais le Collège de France, son éditeur. `public/js/ligne-editoriale.js` reconnaît le « Fonds monétaire international » comme institution, au même titre que l'OCDE.
- Un fait historique sourcé (Lionel Jospin, 1999, d'après l'European Journal of Social Theory) a été ajouté à `sociologie-culture-excuse` pour que le compositeur propose au moins deux approches.

**Fiches existantes adaptées aux deux publics (10).** Le champ `publics` a été ajouté, à partir du seul contenu sourcé de chaque fiche, via `scripts/publics-complements.js`, appliqué par `scripts/corrections-v10.js`. Fiches concernées : `antisemitisme-aujourdhui`, `gauche-assistes-travailleurs`, `gauche-au-pouvoir-bilan`, `migrants-mediterranee`, `perte-automatique-droit-sejour`, `programme-cnr-1944`, `programme-irrealisable`, `referendum-democratie-directe`, `renvoyer-tous-deja-condamnes`, `securite-sociale-1945`.

**Questions écartées pour sources invérifiables : aucune.** Les dossiers les plus minces :
- `voitures-brulees-nouvel-an` : chiffres du réveillon lus à travers des sites qui reprennent le ministre ou l'AFP (La Gazette France, Caradisiac, macommune.info) ; aucun profil des interpellés publié ;
- `villes-rn-gestion` : rapports des chambres régionales des comptes lus à travers des comptes rendus ;
- `pologne-sans-immigration` : plusieurs chiffres viennent d'un même média, Notes from Poland, qui cite les sources officielles ;
- `gpa-gauche-legalisation` : la position de 2026 n'a été lue que dans Aleteia (dépêche AFP).

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- positions programmatiques des partis de gauche sur la GPA, la Nouvelle-Calédonie et la viande ;
- positions des partis sur le service militaire obligatoire, et coût d'un service obligatoire (seul le SNU est chiffré) ;
- issue du procès du maire de Fréjus prévu en septembre 2026 ;
- profil des auteurs des incendies du réveillon ;
- nouvelles projections démographiques de l'Insee intégrant la fécondité de 2025 ;
- écart de prix entre bio et conventionnel ;
- coût social détaillé des coupes de Javier Milei.

## 8 novembre 2026 — passage de 20 h 14 (UTC)

**Questions testées : 28 candidates, 25 retenues.** Les phrases ont été rassemblées à partir de ce que documentent les vérificateurs (AFP, PolitiFact, FactCheck.org, Euronews, Public Sénat) et des débats publics récents. Elles sont reformulées de façon générale. `node scripts/verifier-couverture.mjs` a donné :
- 12 « LACUNE » ;
- 16 « COUVERTE ». Trois étaient réellement traitées par une fiche existante et ont été écartées : les OQTF non exécutées et le refus de l'Algérie de reprendre ses ressortissants, couverts par `expulser-tous-etrangers-condamnes` et `renvoyer-tous-deja-condamnes` ; les écologistes qui voudraient revenir « à la bougie », jugé trop vague pour être sourcé. Les 13 autres étaient orientées vers une fiche hors sujet (par exemple Notre-Dame vers `medias-concentration`, gratuité des transports vers `rsa-smic`, taxe foncière vers `impots-assistanat`). Elles ont été traitées comme des lacunes.

Questions retenues :
1. La semaine de 32 heures proposée par la gauche ruinerait l'économie.
2. Le trou de la Sécu prouve que notre modèle social est intenable.
3. La dette publique vient des dépenses sociales excessives.
4. La réforme de l'assurance chômage remet les gens au travail.
5. La taxe foncière explose à cause des maires dépensiers.
6. La remigration proposée par l'extrême droite est réalisable.
7. L'Allemagne a raté l'intégration du million de réfugiés de 2015.
8. Le Danemark, gouverné par la gauche, a fermé ses frontières : il faut faire pareil.
9. Il faut une immigration choisie avec des quotas, comme au Canada.
10. Les féminicides sont surtout commis par des étrangers.
11. Le RN a renoncé à sortir de l'euro, il est devenu un parti sérieux.
12. Les sénateurs ont des privilèges exorbitants.
13. Paris est ruinée par la gestion de la gauche, sa dette a explosé.
14. Les agressions d'élus locaux explosent.
15. Le RN défend mieux les homosexuels que la gauche.
16. Les traînées blanches des avions répandent des produits chimiques.
17. L'incendie de Notre-Dame était un attentat qu'on nous cache.
18. Le passe sanitaire, c'était une dictature.
19. Le mariage pour tous a détruit la famille.
20. La viande halal finance l'islamisme.
21. La gratuité des transports publics, c'est irréaliste.
22. Les droits de douane de Trump protègent les ouvriers américains.
23. L'aide à l'Ukraine est détournée par la corruption.
24. Les profs se font agresser tous les jours, l'école est devenue violente.
25. Les gens du voyage ne paient pas d'impôts et ont tous les droits.

**Fiches créées : 25**, par le générateur `scripts/fiches/quotidien_20261108_2014.py`. Toutes ont un champ `publics` et une « lecture de gauche ». Chacune repose sur quatre à huit sources ouvertes et lues le 8 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `semaine-32-heures` | trompeur | Programme du NFP (2024) ; Insee, Économie et Statistique (2005) ; Assemblée nationale, rapport n° 2436 (2014) ; Institut Montaigne (2022, attribué) ; CORDIS, Commission européenne (2023) |
| `trou-secu-intenable` | trompeur | Cour des comptes via Santé Mentale et Public Sénat (2026) ; DSS via Acteurs publics (2026) ; Sénat, PLFSS 2027 ; Insee Première n° 2106 (2026) ; LCP sur le rapport Ferracci-Guedj (2023) |
| `dette-depenses-sociales` | trompeur | Insee Première n° 2106 (2026) ; Sénat, intervention de P. Moscovici (2022) et rapport Husson (2024) ; Localtis sur la Cour des comptes (2024) ; F. Ecalle pour l'Institut Montaigne (2021) |
| `reforme-assurance-chomage-emploi` | plutôt exact | Comité d'évaluation de la Dares (2025) ; Unédic (2025, deux études) ; AFP via Weka (2025) |
| `taxe-fonciere-maires` | trompeur | Localtis d'après la DGFiP et l'OFGL (2023, 2024, 2024) ; Maire-info d'après la DGCL (2026) ; Cour des comptes via Localtis (2024) |
| `remigration-realisable` | trompeur | Public Sénat et Europe 1 (2022, citations attribuées) ; dpa via Berliner Zeitung (2024) ; Conseil constitutionnel (2015) ; Conseil de l'Europe (arrêt Hirsi Jamaa) ; Sénat, avis PLF 2026 ; AFP (2026) ; Insee (2025) |
| `allemagne-refugies-2015` | contredit | IAB (2024, 2025) ; ZDF (2025) ; gouvernement fédéral allemand (2023) |
| `danemark-gauche-frontieres` | trompeur | Commission européenne, contrôles Schengen notifiés ; Fondation Robert Schuman (2026) ; RTÉ (2026) ; Copenhagen Post d'après le Service danois de l'immigration (2025) ; Amnesty (2021) ; The Local (2025) ; blue News (2026) |
| `immigration-choisie-canada` | trompeur | Ministère canadien de l'Immigration (2024, 2025-2026) ; Statistique Canada (2026) ; Public Sénat (2019, 2024, 2026) |
| `feminicides-etrangers` | contredit | Ministère de l'Intérieur, études nationales sur les morts violentes au sein du couple 2023 et 2024 ; Public Sénat (2025) ; Insee (2025) |
| `rn-sortie-euro-abandon` | trompeur | Public Sénat (2017, 2019 ×2, 2022) ; LCP (2022) ; Institut Montaigne (2024, attribué) |
| `senateurs-privileges` | trompeur | Sénat, Bureau du 12 juillet 2023 ; Assemblée nationale, fiche 7 (2026) ; Public Sénat (2023 ×2, 2024) |
| `paris-dette-gestion` | trompeur | Ville de Paris, compte administratif 2025 ; Institut Montaigne (2020, 2026, attribué) ; Club des juristes (2022) ; AN, question écrite n° 1311 (2023) |
| `agressions-elus-locaux` | plutôt exact | Ministère de l'Intérieur, rapport du CALAE (2025) ; Assemblée nationale (2024) ; Maire-info (2026) ; Public Sénat (2026) ; Localtis (2024) |
| `rn-homosexuels-droits` | contredit | LCP (2022, 2023, 2024) ; Public Sénat (2019) ; Le Quotidien du Médecin (2019) ; Datan (2021) ; PinkNews (2017, attribué) ; Observatoire des inégalités (2025) |
| `chemtrails-trainees-avions` | contredit | UC Irvine et IOP Publishing (2016) ; AN, réponses ministérielles (2013, 2014) ; Boursorama (2024) ; Euronews (2024) |
| `notre-dame-incendie-attentat` | contredit | AFP via L'Avenir et La Libre (2019) ; Tendance Ouest (2019) ; Public Sénat (2022) ; Blick (2024) ; FactCheck.org (2019) |
| `passe-sanitaire-dictature` | trompeur | Conseil constitutionnel (2021, 2022) ; Conseil d'État (2021) ; CNIL (2021) ; Maire-info sur la Défenseure des droits (2021) ; VIDAL (2022) |
| `mariage-pour-tous-famille` | contredit | Insee (Focus n° 381, séries mariages-Pacs, TEF 2019, bilan démographique 2025) ; LCP (2023) ; Slate/The Conversation |
| `halal-finance-islamisme` | trompeur | Sénat, mission sur l'islam (2016) ; Localtis (2016) ; La Vie des idées (2013) ; Public Sénat (2018) ; AN, question n° 3977 (2012) ; InDaily (2015) |
| `gratuite-transports-irrealiste` | trompeur | Sénat (2019) ; Public Sénat (2019) ; Cour des comptes via Localtis et l'AFP (2025) ; Localtis sur Montpellier (2024) |
| `trump-droits-douane-ouvriers` | trompeur | Réserve fédérale (2019) ; Peterson Institute (2018) ; université de Chicago (2019) ; Institut de Kiel (2026) ; CBO (2025) ; EPI d'après le BLS (2026) |
| `ukraine-aide-corruption` | trompeur | GAO (2024) ; PolitiFact (2024) ; Voice of America (2025) ; Kyiv Independent (2024) ; Euronews (2025) ; Transparency International Ukraine (2026) |
| `profs-agresses-ecole-violente` | trompeur | DEPP, notes n° 25.28 et 25.47 (2025) et n° 25 (2014) ; Localtis (2025) ; Acteurs publics (2026) |
| `gens-du-voyage-impots` | contredit | Défenseur des droits (2024 et fiche ancienne) ; AN, réponses ministérielles (2004, 2010) ; Localtis (2017) |

**Méthode.** La recherche a été répartie entre cinq agents documentalistes, plus un sixième pour deux sources officielles complémentaires (Commission européenne, GAO). Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues ont été retenues, et les chiffres viennent des passages lus.

Les sources orientées ne servent qu'avec attribution explicite :
- Institut Montaigne, Europe 1, PinkNews et Fondation Robert Schuman ;
- Amnesty International, Economic Policy Institute et Peterson Institute ;
- Voice of America et Kyiv Independent.

L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot.

Pages non ouvertes, donc non citées :
- Vie publique, quand la page exige JavaScript ;
- page de la Dares sur les 35 heures (vérification anti-robot) ;
- pages officielles de la DEPP sur education.gouv.fr (lues sur des copies de l'académie de Nice) ;
- page du ministère de l'Intérieur sur l'éloignement et sur l'étude des morts violentes au sein du couple (lue sur Vie publique) ;
- rapport Mazeaud (2008) ;
- rapport de la chambre régionale des comptes d'Île-de-France sur Paris (2025) ;
- OFCE sur les crises et la dette.

**Reconnaissance des questions.**
- Après génération, 12 des 25 questions (les 12 lacunes initiales) menaient déjà à leur fiche par les mots-clés.
- `public/js/cartographie.js` reçoit 14 concepts : `remigration`, `paris_dette`, `gratuite_transports`, `danemark`, `notre_dame`, `halal`, `gens_voyage`, `trou_secu`, `dette_social`, `ukraine_corruption`, `profs_agresses`, `chemtrails`, `taxe_fonciere`, `elus_agresses`. Il reçoit aussi 15 arguments placés en tête, dont deux pour le Danemark : l'un exige le concept « immigration » pour l'emporter sur `gauche_immigres`, l'autre suffit pour « le modèle danois ».
- L'argument « halal » exclut le concept `cantine`, pour que « Les cantines imposent le halal » reste sur `cantines-halal-porc`.
- Comparaison avant/après sur 311 phrases de contrôle (affirmations de la bibliothèque, questions des passages précédents) ; le corpus de compréhension est vérifié par `npm test` : seules les questions visées changent de fiche.
- Variantes vérifiées : « Hidalgo a ruiné Paris », « Les bus gratuits, c'est n'importe quoi », « Zelensky s'achète des yachts avec notre argent », « Les maires se font agresser de plus en plus », « Les profs se font frapper dans les collèges », « Les gitans ne paient pas d'impôts », « La Sécu est en faillite », « Les chemtrails nous empoisonnent », « Ma taxe foncière a doublé ».
- « La France envoie des milliards à l'Ukraine… » reste sur `aide-ukraine-montant`. « Le halal… finance les mosquées » mène à `mosquees-financement-etranger`.

**Politique documentaire.** `public/js/ligne-editoriale.js` reconnaît désormais trois institutions publiques :
- le Government Accountability Office (organe de contrôle du Congrès américain) ;
- le « gouvernement fédéral allemand » ;
- l'IAB, comme institut de recherche de l'Agence fédérale allemande pour l'emploi.

**Fiches existantes adaptées aux deux publics (10).** Le champ `publics` a été ajouté via `scripts/publics-complements.js`, à partir du seul contenu sourcé de chaque fiche : `gauche-laicite-debats`, `gauche-nation-debats`, `islamo-gauchisme-origine-usages`, `lfi-antisemite`, `lfi-communautarisme`, `melenchon-agressif`, `melenchon-autoritaire`, `melenchon-change-avis`, `patriotisme-nationalisme`, `statistiques-prouvent-insecurite-immigration`.

**Questions écartées pour sources invérifiables : aucune.** Les dossiers les plus minces :
- `danemark-gauche-frontieres` : chiffres de l'asile lus à travers un média local qui cite le Service de l'immigration ;
- `ukraine-aide-corruption` : aucun fact-check français lisible ; sources surtout anglophones ;
- `halal-finance-islamisme` : sources de 2012 à 2016 ;
- `gens-du-voyage-impots` : réponses fiscales de 2004 et 2010.

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- vote des députés FN sur le mariage pour tous en 2013, et vote définitif de la PMA en 2021 groupe par groupe ;
- maintien de la taxe sur les résidences mobiles créée en 2010 ;
- rapport de la chambre régionale des comptes sur Paris ;
- part des allègements de cotisations non compensés par l'État ;
- état de l'enquête sur Notre-Dame après novembre 2024 ;
- effets de la réforme de l'assurance chômage de 2023 sur l'emploi.


## 11 novembre 2026 — passage de 12 h 17 (UTC)

**Questions testées : 37 candidates, 25 retenues.** Les phrases ont été choisies parmi les thèmes documentés par les vérificateurs de presse, les rapports publics et les débats récents. Elles sont reformulées de façon générale. `node scripts/verifier-couverture.mjs` a donné, sur les 33 premières :
- 9 « LACUNE » ;
- 24 « COUVERTE ».

Questions écartées parce qu'une fiche y répondait déjà vraiment :
- la majorité des viols commis par des étrangers (`delinquance-principalement-immigration`) ;
- les journalistes tous de gauche (`medias-concentration`) ;
- les Juifs qui quittent la France (`antisemitisme-aujourdhui`) ;
- le coût de l'immigration et les étrangers au RSA (`immigres-aides`) ;
- les OQTF jamais exécutées (`expulser-tous-etrangers-condamnes`) ;
- « LFI soutient le Hamas », traitée dans `lfi-antisemite` : quasi-doublon ;
- le RN, parti du pouvoir d'achat : trop vague pour une fiche (la question des votes du RN sur les salaires est traitée dans `rn-salaires-votes`) ;
- le compteur Linky (lacune, mais hors du champ politique visé).

Une question de réserve a été testée en plus (« le bac est donné à tout le monde », lacune). Trois autres candidates de réserve n'ont pas servi : fraude électorale par procuration (couverte par `etrangers-irreguliers-votent`), armée française, Roms.

Les 16 questions retenues parmi les « COUVERTE » menaient à une fiche hors sujet : par exemple les Frères musulmans vers `musulmans-amalgames`, Mayotte vers `grand-remplacement`, les eurodéputés RN et la Russie vers `souverainete-populaire`, les vaccins des enfants vers `vaccins-arn-mortalite`, les pénuries de médicaments vers `chomage-penurie-recrutement`.

Questions retenues :
1. Les migrants ramènent des maladies comme la tuberculose et la gale.
2. Mayotte est submergée par l'immigration comorienne.
3. Il faut envoyer les demandeurs d'asile au Rwanda comme le Royaume-Uni.
4. Trump a réglé le problème de l'immigration en expulsant massivement.
5. L'Afrique va déverser sa démographie sur l'Europe.
6. Les Frères musulmans infiltrent la France.
7. Les sportives voilées n'ont rien à faire en compétition.
8. La CAF verse des allocations aux familles polygames.
9. Les élèves étrangers font baisser le niveau des classes.
10. Le bac est donné à tout le monde aujourd'hui.
11. Les 10 % les plus riches paient déjà presque tout l'impôt sur le revenu.
12. Supprimer les agences de l'État permettrait d'économiser des milliards.
13. Les intermittents du spectacle sont des assistés payés par nos impôts.
14. Le RN veut remplacer l'IFI par un impôt sur la fortune financière.
15. La retraite à 60 ans promise par LFI est impossible à financer.
16. C'est l'OTAN qui a provoqué la guerre en Ukraine.
17. La Russie de Poutine défend les valeurs chrétiennes de l'Europe.
18. Les eurodéputés RN ne travaillent pas au Parlement européen.
19. Les jeunes préfèrent un régime autoritaire à la démocratie.
20. Le wokisme a pris le contrôle des universités.
21. Les onze vaccins obligatoires des enfants sont dangereux.
22. Les pénuries de médicaments sont la faute de l'Europe.
23. Les Chinois rachètent nos terres agricoles.
24. Les inondations sont la faute des écologistes qui interdisent de curer les rivières.
25. Les squatteurs sont mieux protégés que les propriétaires.

**Fiches créées : 25**, par le générateur `scripts/fiches/quotidien_20261111_1217.py`. Toutes ont un champ `publics` et une « lecture de gauche ». Chacune repose sur quatre à sept sources ouvertes et lues le 11 novembre 2026 :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `migrants-maladies-contagieuses` | trompeur | Santé publique France (2026) ; Santé publique France (2020) ; OMS (2019) ; TB Online (2018) ; Santé publique France (2012) ; Pourquoi Docteur (2017) |
| `mayotte-immigration-comores` | plutôt exact | Insee (2019) ; Insee (2020) ; Banque des Territoires (2026) ; Sénat (2026) ; Sénat (2021) |
| `asile-externalisation-rwanda` | trompeur | National Audit Office (2024) ; 11KBW (2023) ; ITV News (2024) ; Migration Observatory (2024) ; AFP (2025) ; Dawn (2026) |
| `trump-expulsions-immigration` | trompeur | Migration Policy Institute (2025) ; Associated Press (2026) ; PolitiFact (2026) ; Pew Research Center (2025) ; CBS News (2026) |
| `afrique-demographie-migrations` | contredit | INED (2024) ; INED (2018) ; La Vie des idées (2018) ; The Star (2024) ; Union africaine (2025) |
| `freres-musulmans-entrisme` | trompeur | Rapport remis au gouvernement (2025) ; Public Sénat (2025) ; AFP (2025) ; Politis (2025) |
| `voile-sport-competition` | opinion | Conseil d'État (2023) ; Amnesty International (2023) ; Public Sénat (2025) ; Public Sénat (2025) ; Sénat (2026) ; Human Rights Watch (2024) |
| `polygamie-allocations-caf` | trompeur | Assemblée nationale (2010) ; Assemblée nationale (2005) ; Caisse nationale des allocations familiales (1997) ; Sénat (2024) ; Commission nationale consultative des droits de l’homme (2024) ; Assemblée nationale (2014) |
| `eleves-allophones-niveau` | trompeur | DEPP (2025) ; OCDE (2023) ; Cnesco (2015) ; A. Ohinata et J.C. van Ours (2011) ; P. Jensen et A. Würtz Rasmussen (2011) |
| `bac-donne-a-tous` | trompeur | DEPP (2026) ; DEPP (2026) ; DEPP (2025) ; Onisep (2025) ; AFP (2021) ; DEPP (2025) |
| `riches-paient-impot-revenu` | trompeur | Le Journal de l'Économie (2025) ; Observatoire des inégalités (2025) ; Institut des politiques publiques (2023) ; Insee (2023) |
| `agences-etat-suppression` | trompeur | Sénat (2025) ; Sénat (2025) ; Public Sénat (2025) ; FIPECO (2025) ; Banque des Territoires (2025) |
| `intermittents-spectacle-assistes` | trompeur | Unédic (2026) ; Unédic (2026) ; Unédic (2022) ; France Travail (2025) ; Ministère de la Culture (2025) |
| `rn-impot-fortune-financiere` | confirmé | Institut Montaigne (2022) ; Politis (2024) ; Public Sénat (2025) ; LCP (2025) ; LCP (2025) ; Mayer Brown (2026) |
| `lfi-retraite-60-ans` | trompeur | Programme du Nouveau Front populaire (2024) ; LCP (2024) ; Institut Montaigne (2024) ; FIPECO (2024) ; Conseil d'orientation des retraites (2026) |
| `otan-provoque-guerre-ukraine` | trompeur | OTAN (2008) ; Brookings Institution (2022) ; Al Jazeera (2022) ; Le Grand Continent (2022) ; Sciences Po (2022) ; Service européen pour l'action extérieure (2022) ; Le Rubicon (2023) |
| `russie-valeurs-chretiennes` | trompeur | Pew Research Center (2017) ; Associated Press (2022) ; Aleteia (2022) ; Novaya Gazeta Europe (2022) ; FIDH (2024) |
| `rn-eurodeputes-travail` | plutôt exact | Le Parisien (2025) ; France 24 (2024) ; Institut Jacques Delors (2025) ; Public Sénat (2024) ; EU Matrix (2024) |
| `jeunes-democratie-autoritarisme` | trompeur | Ipsos bva (2025) ; Institut Montaigne (2022) ; Public Sénat (2026) ; Fondation Jean-Jaurès (2023) ; Cevipof (2025) |
| `wokisme-universite` | trompeur | Sénat (2026) ; Public Sénat (2021) ; Public Sénat (2019) ; Observatoire du décolonialisme (2021) |
| `vaccins-obligatoires-enfants` | contredit | Santé publique France (2019) ; ANSM (2021) ; ANSM (2019) ; Santé publique France (2025) ; Santé publique France (2025) |
| `penurie-medicaments-europe` | trompeur | DREES (2025) ; Sénat (2023) ; Conseil de l'Union européenne (2026) ; Commission européenne (2025) |
| `terres-agricoles-chinois` | trompeur | Assemblée nationale (2016) ; Réussir (2019) ; Localtis – Banque des Territoires (2023) ; Assemblée nationale (2025) ; Assemblée nationale (2025) |
| `inondations-curage-ecologistes` | contredit | IGEDD et CGAAER (2024) ; Localtis – Banque des Territoires (2024) ; Assemblée nationale (2024) ; Météo-France (2025) |
| `squatteurs-proprietaires` | contredit | Localtis – Banque des Territoires (2023) ; Maire-info (2024) ; Centre de recherche de l’École des officiers de la gendarmer (2023) ; Ministère de la Justice (2023) ; Fondation pour le logement des défavorisés (2025) |

**Méthode.** La recherche a été répartie entre cinq agents documentalistes, chacun chargé de cinq questions. Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues ont été retenues, et les chiffres viennent des passages lus. Relecture finale de toutes les fiches : vérification que les affirmations sensibles des résumés et des réponses aux publics figurent bien dans un passage de source (attribution de la phrase sur la charia au rapport et non au ministre, restrictions de l'avortement en Russie d'après la FIDH, profil social des répondants autoritaires d'après l'enquête de 2022).

Les sources orientées ne servent qu'avec attribution explicite :
- Institut Montaigne, Fondation Jean-Jaurès, Observatoire du décolonialisme ;
- Politis, Amnesty International, Human Rights Watch, FIDH ;
- Migration Policy Institute, Brookings, Le Rubicon, cabinet Mayer Brown.

L'outil de lecture résume les pages : les citations entre guillemets sont courtes et pourraient être revérifiées mot à mot. Dans les deux sources sur la gale, les passages reprennent le sens de la page sans être recopiés mot à mot.

Pages non ouvertes, donc non citées :
- Vie publique (JavaScript requis) ;
- bilans DREES des 3e et 4e années de l'obligation vaccinale (vérification anti-robot) ;
- version française du Population et Sociétés n° 558 de l'INED (version anglaise lue) ;
- communiqué du CIO sur les athlètes voilées (cité d'après Human Rights Watch) ;
- article du Ceseda sur Légifrance ;
- bulletin DGFiP Statistiques n° 32 ;
- déclaration de 2008 sur elysee.fr ;
- PDF complet du rapport du Sénat n° 943 sur l'université (trois extraits lus) ;
- Reporterre, Quotidien du pharmacien, Maire-info sur les mesures du ministre du Logement.

**Reconnaissance des questions.**
- Après génération, 9 des 25 questions menaient déjà à leur fiche par les mots-clés.
- `public/js/cartographie.js` reçoit 19 concepts : `mayotte`, `trump_expulsions`, `afrique_demo`, `freres_musulmans`, `voile_sport`, `polygamie`, `riches_ir`, `agences_etat`, `intermittents`, `rn_fortune_fin`, `retraite_60`, `russie_chretiens`, `rn_eurodeputes`, `wokisme_univ`, `vaccins_enfants`, `medicaments`, `squat`, `bac`, `inondations`. Il reçoit aussi 19 arguments placés en tête.
- L'argument « Mayotte » exclut le concept `nationalite`, pour que « Supprimer le droit du sol à Mayotte… » reste sur `droit-du-sol-suppression`. L'argument LFI exige les concepts `retraite_60` et `melenchon_lfi` : « Le RN promet la retraite à 60 ans » reste sur `rn-retraite-60-ans`.
- Comparaison avant/après sur 576 phrases de contrôle (affirmations de la bibliothèque, questions citées dans ce journal) : seules les questions visées changent de fiche, plus trois questions citées dans un passage précédent comme mal orientées (Frères musulmans, polygames, Mayotte), qui mènent désormais à leur fiche.
- Variantes vérifiées : « À Mayotte il y a plus de Comoriens que de Mahorais », « Trump expulse des millions de clandestins », « Avec la natalité africaine, l'Europe va être submergée », « Le hijab n'a pas sa place dans le football », « Il y a des centaines d'agences de l'État qui ne servent à rien », « Mélenchon promet la retraite à 60 ans, c'est du délire », « Poutine est le dernier défenseur des chrétiens », « Bardella n'a jamais siégé au Parlement européen », « Les facs sont tenues par les wokistes », « Le vaccin contre la rougeole donne l'autisme », « On ne trouve plus d'amoxicilline à cause de Bruxelles », « Les crues sont dues au fait qu'on ne peut plus curer les fossés », « Un squatteur ne peut pas être expulsé de chez vous ».
- « Le vaccin covid a tué des milliers de gens » reste sur `vaccins-arn-mortalite`. « L'islamo-gauchisme gangrène l'université » reste sur `islamo-gauchisme-origine-usages`. « Le RN veut taxer les super riches avec la taxe Zucman » reste sur `rn-taxe-zucman`.

**Politique documentaire.** `public/js/ligne-editoriale.js` reconnaît désormais :
- comme institutions publiques : Santé publique France, l'ANSM, l'OMS et l'ECDC ;
- comme centres de recherche : le Pew Research Center et le Migration Policy Institute ;
- comme presse de référence : Associated Press, PolitiFact et CBS News.

**Fiches existantes adaptées aux deux publics (6).** Le champ `publics` a été ajouté via `scripts/publics-complements.js`, à partir du seul contenu sourcé de chaque fiche : `islamo-gauchisme-judeo-bolchevisme-comparaison`, `judeo-bolchevisme-histoire`, `melenchon-crie`, `melenchon-dangereux-democratie`, `resistance-communistes-etrangers`, `souverainete-industrielle-alimentaire-energetique`. Seules restent sans ce champ les 16 fiches « Science du dialogue » (`sci-…`), dont les affirmations sont des idées reçues sur la manière de discuter, pas des arguments d'extrême droite : leur ajouter des réponses à un électeur convaincu n'aurait pas de sens. C'est pourquoi 6 fiches seulement ont été adaptées, et non 10.

**Questions écartées pour sources invérifiables : aucune.** Les dossiers les plus minces :
- `rn-eurodeputes-travail` : repose surtout sur les données de Jordan Bardella, pas sur un classement complet des élus RN ; deux articles lus sur des copies tierces ;
- `polygamie-allocations-caf` : estimation ancienne (CNCDH, vers 2006) et règles CNAF de 1997 ;
- `terres-agricoles-chinois` : aucune part nationale des acheteurs étrangers trouvée ;
- `wokisme-universite` : quatre sources, dont une orientée et attribuée.

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- nombre de squats et d'évacuations administratives (aucune statistique officielle récente) ;
- taux d'avortement et de divorce en Russie (Rosstat) ;
- part des tuberculoses contractées avant ou après l'arrivée en France ;
- nombre d'étrangers en situation irrégulière à Mayotte ;
- chiffrage des recettes prévues par le NFP pour les retraites ;
- économies réellement réalisées sur les agences de l'État en 2026 ;
- état, après janvier 2026, de la proposition de loi sur les signes religieux dans le sport ;
- lien entre l'acheteur de l'Indre (HongYang) et le groupe Reward.

**Vérifications.** `npm test` : 471 tests, 471 réussis (après deux corrections : un fait de `lfi-retraite-60-ans` est désormais attribué explicitement à l'Institut Montaigne ; l'affirmation de `bac-donne-a-tous` ne contient plus « aujourd'hui », qui attirait la phrase hors sujet « Il fait beau aujourd'hui », et un concept `bac` a été ajouté). Tests de bout en bout : 38 sur 38.

## 11 novembre 2026 — passage de 20 h 13 (UTC)

**Questions testées : 35 candidates, 25 retenues.** Les phrases ont été choisies parmi les thèmes documentés par les vérificateurs de presse (AFP Factuel, Libération, PolitiFact, Full Fact, CORRECTIV), Conspiracy Watch, les rapports publics et les débats récents. Elles sont reformulées de façon générale. `node scripts/verifier-couverture.mjs` a donné, sur les 35 candidates, 5 « LACUNE » et 30 « COUVERTE ». Chaque phrase « COUVERTE » a été comparée à l'affirmation de la fiche trouvée.

Questions écartées parce qu'une fiche y répondait déjà vraiment :
- les OQTF jamais exécutées (`deboutes-asile-restent`, `expulser-tous-etrangers-condamnes`) ;
- les mineurs délinquants de plus en plus jeunes (`excuse-de-minorite`) ;
- la gauche qui aurait abandonné les ouvriers (`ouvriers-vote-rn`) ;
- l'appel d'air des régularisations (`lfi-regulariser-sans-papiers`, `migrants-mediterranee`) ;
- LFI et le Hamas (`lfi-antisemite`) ;
- les étrangers au RSA dès leur arrivée (`immigres-aides`, qui détaille la condition de cinq ans de séjour) ;
- les impôts de production (`impots-entreprises-europe`) ;
- LFI et la sortie de l'OTAN (`lfi-pro-poutine`, et `rn-sortie-otan` pour le RN).

Questions de réserve non retenues : la chasse que les écologistes voudraient interdire, le « plan Kalergi » (proche de `grand-remplacement`).

Les 20 questions retenues parmi les « COUVERTE » menaient à une fiche hors sujet. Exemples :
- les transports des sans-papiers et les réfugiés ukrainiens vers `immigres-aides` ;
- la CEDH vers `etranger-crime-plus-sa-place` ;
- les attaques au couteau, la déchéance de nationalité, les prénoms des agresseurs vers `delinquance-partout` ;
- les églises et la charia vers `musulmans-amalgames` ;
- Mitterrand et Jaurès vers `patriotisme-nationalisme` ;
- Soros et l'euro numérique vers `souverainete-populaire` ;
- l'arabe à l'école vers `musulmans-majoritaires-france`.

Questions retenues :
1. Les sans-papiers voyagent quasiment gratuitement dans les transports en Île-de-France.
2. Les réfugiés ukrainiens touchent plus d'aides que les Français.
3. On verse des allocations familiales pour des enfants restés au pays.
4. La Cour européenne des droits de l'homme empêche la France d'expulser.
5. Il faut déchoir de leur nationalité les binationaux délinquants.
6. Il y a des attaques au couteau tous les jours, c'est l'ensauvagement.
7. Il faut supprimer les allocations familiales aux parents de délinquants.
8. Les médias cachent les prénoms des agresseurs.
9. Partout en France, des églises sont transformées en mosquées.
10. Les musulmans placent la charia au-dessus des lois de la République.
11. Les communistes étaient alliés des nazis avec le pacte germano-soviétique.
12. Le nazisme était un mouvement de gauche, c'est écrit dans son nom : national-socialisme.
13. Mitterrand a fait monter le Front national pour diviser la droite.
14. Jaurès voterait aujourd'hui pour le Rassemblement national.
15. Mélenchon veut la créolisation de la France.
16. La dépense publique représente 57 % du PIB, c'est un record mondial.
17. La France va bientôt être mise sous tutelle du FMI.
18. Les fonctionnaires ne peuvent jamais être licenciés.
19. Avec le zéro artificialisation nette, on ne pourra plus construire de maisons individuelles.
20. Enseigner l'arabe à l'école, c'est favoriser l'islamisation.
21. L'Union européenne veut supprimer l'argent liquide avec l'euro numérique.
22. Avec le DSA, Bruxelles censure les réseaux sociaux.
23. Avec l'IVG dans la Constitution, on pourra avorter jusqu'à la naissance.
24. Le Great Reset de Davos veut nous déposséder de tout.
25. George Soros finance l'immigration en Europe.

**Fiches créées (25)** dans `scripts/fiches/quotidien_20261111_2013.py`, chacune avec le champ `publics` et une entrée dans `scripts/lectures-gauche.js` :

| Fiche | Verdict | Sources principales |
|---|---|---|
| `sans-papiers-transports-idf` | contredit | Île-de-France Mobilités (2026, deux pages) ; Conseil d'État (2019, lu via Landot & associés) ; Public Sénat (2018, deux articles) ; Banque des Territoires (2024) ; Le Courrier de l'Atlas (2019) |
| `refugies-ukrainiens-aides` | contredit | DREES (2025) ; Service-public.fr (2026) ; La finance pour tous (2026) ; Cnaf (2026) ; Cour des comptes (2023, via Maire-info) ; Assemblée nationale (2022) |
| `allocations-familiales-enfants-pays` | trompeur | Service-public.fr (2026) ; Assemblée nationale (2023) ; Cour de cassation (2011, via le CCME) ; Cleiss (2025-2026) ; Caf (2026) |
| `cedh-empeche-expulser` | trompeur | CEDH (statistiques des mesures provisoires 2023-2026, fiche pays France 2026) ; Public Sénat (2023, 2026) ; Le Club des juristes (2019, 2023) |
| `decheance-nationalite-binationaux` | opinion | Assemblée nationale (2023) ; Conseil constitutionnel (2015) ; Conseil d'État (2016) ; Présidence de la République (2016) ; Acteurs publics (2016) ; Public Sénat (2024) |
| `attaques-couteau-ensauvagement` | trompeur | Assemblée nationale (2020) ; Sénat (2022) ; ONDRP (2020) ; CESDIP ; Europe 1 (2020) ; La Libre Belgique (2020) ; The Connexion (2026) |
| `allocations-familiales-parents-delinquants` | opinion | Banque des Territoires (2011, 2013) ; Public Sénat (2023) ; LCP (2023) ; Assemblée nationale (2023, rapport n° 1698) |
| `prenoms-agresseurs-caches` | trompeur | Légifrance (code de la justice pénale des mineurs) ; Service-Public.fr (2021) ; RTBF (2018) ; France 24 (2026) ; Euronews (2026) ; Ined (2019) ; Puremédias (2016) |
| `eglises-transformees-mosquees` | trompeur | Europe 1 (2015) ; BuzzFeed News France (2016) ; The Irish Times (2015) ; Banque des Territoires (2016, 2024) ; Assemblée nationale (2019) |
| `musulmans-charia-sondage` | trompeur | Ifop (2025) ; The Conversation (2025, entretien avec des chercheurs du CNRS et de l'Ined) ; Mediapart (2025) ; Institut Montaigne (2016) ; Politis (2016) |
| `pacte-germano-sovietique-communistes` | trompeur | Encyclopédie multimédia de la Shoah, USHMM (2022) ; Universalis (G.-H. Soutou, J.-M. Guillon) ; Larousse ; Fondation Jean-Jaurès (2019) ; Fondation de la Résistance (2023) |
| `nazisme-gauche-socialisme` | contredit | Full Fact (2019) ; USHMM (2021, 2024, 2025) ; Encyclopaedia Britannica ; G. Bel, Economic History Review (2010) |
| `mitterrand-fn-proportionnelle` | trompeur | Vie publique ; Universalis ; Larousse (1987) ; Hérodote.net (2026) ; LCP-INA ; Fondation Jean-Jaurès (2018) |
| `jaures-recuperation-rn` | trompeur | Fondation Jean-Jaurès (2011, 2016, 2024) ; CNRS Le journal (2014) ; Assemblée nationale ; Politis (2009) |
| `creolisation-melenchon` | trompeur | Reporterre (2021) ; Slate (2021) ; Puremédias (2025) ; Acta fabula (2025) ; AFP (2026) ; Fondation Jean-Jaurès (2018) |
| `depense-publique-57-pib` | plutôt exact | Insee (2026) ; Eurostat (2026) ; Banque de France (2025) ; FIPECO (2022) ; Acteurs publics d'après l'OCDE (2017) |
| `fmi-tutelle-france` | trompeur | Reuters (2025) ; Banque de France (2025) ; IRIS (2025) ; FMI (2026) ; Cour des comptes (2026, via Public Sénat) ; Agence France Trésor (2026) ; Insee (2026) |
| `fonctionnaires-licenciement` | contredit | Service-Public.fr (2026) ; DGAFP (2024) ; collectivites-locales.gouv.fr (2025) ; Acteurs publics (2025) ; Insee et DGAFP (2026) ; AP-HP (2019) |
| `zan-maisons-individuelles` | contredit | Banque des Territoires (2021, 2025, 2026, données du Cerema) ; Public Sénat (2023, 2026) ; Maire-info (2025) ; Weka (2026) ; L'info durable (2024) |
| `arabe-ecole-islamisation` | contredit | Assemblée nationale (2019, 2022) ; Institut Montaigne (2018) ; Public Sénat (2018) ; Libération (2017, 2020) ; Banque des Territoires (2020) |
| `euro-numerique-especes` | contredit | Commission européenne (2023) ; Eunews (2025) ; Parlement européen (2026, deux communiqués) ; AFP (2025) ; CNIL (2023) |
| `dsa-censure-bruxelles` | trompeur | Règlement (UE) 2022/2065 ; Commission européenne (2025, 2026) ; Observatoire européen de l'audiovisuel (2025) ; Le Club des juristes (2025) ; Euronews (2025) |
| `ivg-constitution-naissance` | contredit | Journal officiel (2024, via Landot & associés) ; LCP (2024) ; Le Club des juristes (2024) ; Le Quotidien du médecin (2022) ; DREES (2025, 2026 via VIDAL) ; Agence de la biomédecine (2025) |
| `great-reset-davos` | contredit | PolitiFact (2023) ; CORRECTIV (2023) ; Conspiracy Watch (2021) ; Associated Press (2023) ; Fondation Rosa-Luxemburg (2021) ; Public Sénat / Oxfam (2026) |
| `soros-immigration` | trompeur | Open Society Foundations (2018) ; Bloomberg Opinion (2018) ; AFP (2017) ; CJUE (2021) ; J. Richardson et R. Wodak (2022) ; ADL (2018) |

**Méthode.** Cinq agents documentalistes ont fait la recherche, chacun sur cinq questions. Chacun cherchait avec WebSearch puis lisait chaque page avec WebFetch. Seules les pages effectivement lues sont citées, et les chiffres viennent des passages lus. Chaque fiche contient au moins un fait défavorable ou une limite honnête, par exemple :
- l'ancienne réduction de 75 % accordée aux bénéficiaires de l'AME et son coût en 2015 ;
- les exceptions européennes et bilatérales aux allocations pour des enfants vivant à l'étranger ;
- les condamnations de la France pour des renvois vers la Russie ;
- les cas réels d'églises devenues mosquées (Graulhet, Lille, Nantes) ;
- les chiffres Ifop défavorables ;
- l'attitude du PCF en 1939-1941 ;
- la phrase de Jaurès sur la main-d'œuvre étrangère ;
- la France parmi les pays qui dépensent le plus ;
- la hausse de la charge de la dette ;
- le très petit nombre de licenciements pour insuffisance ;
- le poids de l'habitat dans l'artificialisation ;
- les anciens cours ELCO jugés « vecteur de séparatisme » ;
- les vraies questions de vie privée de l'euro numérique ;
- les critiques du DSA ;
- les IMG tardives ;
- le financement réel d'ONG d'aide aux migrants par l'OSF.

Les sources orientées ne servent qu'avec attribution explicite :
- Institut Montaigne, IRIS, Fondation Jean-Jaurès, Fondation Rosa-Luxemburg ;
- Politis, Mediapart, ADL, Oxfam ;
- Europe 1 (un fait reformulé en « Selon Europe 1 » pour respecter la politique documentaire).

**Ajustements.**
- Deux valeurs de fiabilité proposées par les agents, « debattu » et « probable », ont été ramenées aux valeurs reconnues par l'application (« debat », « interpretation »).
- Les affirmations de deux fiches ont été reformulées sans le mot « délinquants », qui faisait passer ces fiches avant `delinquance-partout` dans la recherche par mot-clé : `decheance-nationalite-binationaux` (« … les binationaux qui commettent des crimes ») et `allocations-familiales-parents-delinquants` (« … aux parents des mineurs qui commettent des délits »). Les questions d'origine mènent toujours à ces fiches.

Pages non ouvertes, donc non citées :
- Vie publique (JavaScript requis ou erreur serveur, plusieurs pages) ;
- Légifrance pour le code civil et le code de la sécurité sociale (erreur), EUR-Lex ;
- pages Interstats du ministère de l'Intérieur ;
- info.gouv.fr ;
- la page de la représentation de la Commission « Non, le DSA ne vise pas à censurer » ;
- pages TeO2 de l'Ined ;
- La Gazette des communes, The Conversation sur le ZAN ;
- Le Temps, Slate (plusieurs articles), un article HAL (protection anti-robots).

**Reconnaissance des questions.**
- Après génération, 6 des 25 questions menaient déjà à leur fiche.
- `public/js/cartographie.js` reçoit 25 concepts : `transports_idf`, `ukrainiens_aides`, `af_etranger`, `cedh`, `decheance`, `couteau`, `af_delinquants`, `prenoms`, `eglises_mosquees`, `charia_lois`, `pacte_gs`, `nazisme_gauche`, `mitterrand_fn`, `jaures`, `creolisation`, `depense_publique`, `fmi`, `fonct_licenciement`, `zan`, `arabe_ecole`, `euro_numerique`, `dsa`, `ivg_naissance`, `great_reset`, `soros`.
- Il reçoit aussi 32 arguments placés en tête : un par fiche, et des variantes à deux ou trois concepts (immigration, prestations, AME, islam, gauche) pour l'emporter sur les arguments généraux `immigres-aides`, `ame`, `musulmans_nombre` et `gauche_bilan`.
- Comparaison avant/après sur 493 phrases de contrôle (affirmations de la bibliothèque, questions citées dans ce journal) : seules les questions visées changent de fiche. S'y ajoutent trois phrases témoins qui passent en « LACUNE », ce qui est correct : « Il fait beau aujourd'hui », « aujourd'hui » et « ne peuvent jamais être licenciés ».
- 24 variantes familières vérifiées, dont :
  - « Les bénéficiaires de l'AME ont le Navigo presque gratuit » ;
  - « La CAF paie les allocs pour des gosses qui vivent au bled » ;
  - « 120 agressions au couteau par jour en France ! » ;
  - « Hitler était socialiste » ;
  - « C'est Mitterrand qui a créé Le Pen avec la proportionnelle » ;
  - « Le ZAN va empêcher nos enfants d'avoir une maison » ;
  - « Bientôt le cash sera interdit par Bruxelles » ;
  - « Maintenant on peut avorter à 9 mois » ;
  - « Davos veut qu'on ne possède rien » ;
  - « Soros paie les ONG qui font venir les migrants ».
- Une variante reste mal orientée : « Staline et Hitler étaient alliés, les communistes ont collaboré » mène à `programme-irrealisable`. Ses deux moitiés, testées séparément, mènent bien à `pacte-germano-sovietique-communistes`.

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`). Comme indiqué au passage précédent, ces fiches portent sur la manière de discuter, pas sur des arguments d'extrême droite.

**Questions écartées pour sources invérifiables : aucune.** Les dossiers les plus minces :
- `attaques-couteau-ensauvagement` : aucune statistique nationale récente sur les armes blanches n'a pu être lue (pages du ministère bloquées) ; le chiffre des « 120 par jour » vient d'une estimation de l'ONDRP pour 2015-2017 ;
- `musulmans-charia-sondage` : le chiffre de 2016 (29 %) n'est connu que par Politis ; Mediapart a été lu dans une republication ;
- `mitterrand-fn-proportionnelle` : l'invitation de Le Pen à L'Heure de vérité « à la demande » de Mitterrand ne repose que sur Hérodote.net, signalée comme probable ;
- `zan-maisons-individuelles` : l'état de la loi « Trace » après avril 2026 n'a pas pu être confirmé ;
- `fmi-tutelle-france` : la déclaration de l'économiste en chef du FMI n'est connue qu'à travers la tribune de l'IRIS.

**Points non vérifiés, laissés hors des fiches et signalés dans leurs limites :**
- nombre actuel de bénéficiaires de la réduction AME et son coût ;
- accès des déplacés ukrainiens à la prime d'activité (sources contradictoires) ;
- montant total des allocations versées pour des enfants vivant à l'étranger ;
- déchéances de nationalité après 2022 et motif exact de la censure de 2024 ;
- part des homicides commis à l'arme blanche ;
- nombre de révocations de fonctionnaires ;
- nombre d'élèves apprenant l'arabe après 2020 ;
- plafond de détention de l'euro numérique (négociations en cours) ;
- lettre de Mitterrand à Le Pen en 1982 ;
- citations de Jaurès utilisées par le RN.

## 11 novembre 2026 — jauge de soutien Tipeee (demande du propriétaire)

- Ajout d'une jauge discrète sous l'en-tête, à droite. Sur ordinateur, elle affiche « Merci ! Vous nous soutenez à hauteur de 45 € / mois · objectif 1 000 € », avec une petite barre qui se remplit et le montant qui défile au chargement. Sur mobile, elle affiche « 45 € / 1 000 € ». L'ensemble est un lien « Nous soutenir » vers Tipeee, qui s'ouvre dans un nouvel onglet. L'animation est désactivée si l'utilisateur a demandé à réduire les animations.
- Les chiffres sont dans `public/js/soutien.js`. Ils sont relevés sur l'API publique de Tipeee (`parameters.tipperAmount` = 45, campagne « par mois » ; `parameters.tipperNumber` = 11) et mis à jour à chaque passage quotidien. Le site ne contacte jamais Tipeee : la politique « zéro site tiers » est inchangée.
- Tests : nouveau `tests/unit/soutien.test.js`. Le test de bout en bout des liens Tipeee compte désormais trois liens sur l'accueil (accueil, jauge, pied de page) et vérifie la jauge.

## 12 novembre 2026 — passage de 06 h 14 (UTC)

**Questions testées : 25 nouvelles, retenues sur 37 essayées.** Douze phrases ont été écartées avant rédaction parce qu'une fiche existante y répondait déjà ou en était un quasi-doublon :
- l'appel d'air créé par les ONG en Méditerranée (`migrants-mediterranee`) ;
- LFI et le Hamas (`lfi-antisemite`) ;
- juger les mineurs comme des majeurs (`excuse-de-minorite`) ;
- « on ne peut plus dire Joyeux Noël » (proche de `creches-noel-mairies`) ;
- Fessenheim (proche de `sortie-nucleaire-penurie`) ;
- le référendum de 2005 et le traité de Lisbonne (`referendum-democratie-directe`) ;
- les contrôles au faciès (traités dans `violences-policieres-existent`) ;
- les viols et les étrangers (traités dans `delinquance-principalement-immigration`) ;
- les OQTF non exécutées et les laissez-passer consulaires (`expulser-tous-etrangers-condamnes` et voisines) ;
- « les immigrés ne paient pas d'impôts » (`immigres-aides`) ;
- la réduction du nombre de parlementaires par le RN (programme non vérifiable rapidement).

Les 25 questions :
1. L'allocation de rentrée scolaire sert à acheter des écrans plats.
2. Un mineur non accompagné coûte 50 000 euros par an aux départements.
3. Les retraites des fonctionnaires sont payées par les salariés du privé.
4. LFI veut payer les jeunes à ne rien faire avec une allocation d'autonomie.
5. La gauche caviar donne des leçons de morale mais vit dans les beaux quartiers.
6. La loi sur l'aide à mourir va permettre d'euthanasier les vieux et les handicapés.
7. La PMA pour toutes prive les enfants de père.
8. Avec MeToo, les fausses accusations de viol sont fréquentes.
9. Les femmes n'osent plus sortir le soir à cause des migrants.
10. Le burkini dans les piscines, c'est l'islamisation.
11. Les profs sont tous de gauche et endoctrinent les élèves.
12. On n'apprend plus l'histoire de France à l'école.
13. Les écoles hors contrat sont des nids d'islamistes.
14. Mai 68 a détruit l'autorité et l'école.
15. Jules Ferry était de gauche et colonialiste, la gauche a toujours été raciste.
16. L'entrée de l'Ukraine dans l'Union européenne va ruiner nos agriculteurs.
17. On abat des troupeaux entiers pour rien à cause de la dermatose nodulaire.
18. Les normes européennes poussent les agriculteurs au suicide.
19. Bruxelles veut interdire les cheminées et les poêles à bois.
20. Le compteur Linky est dangereux et sert à nous espionner.
21. Les terroristes sont presque tous des immigrés ou des réfugiés.
22. L'aide humanitaire à Gaza et l'UNRWA financent le Hamas.
23. Les journaux vivent des subventions de l'État, donc ils sont aux ordres.
24. Les élections sont truquées par la fraude électorale.
25. Le Parlement européen ne sert à rien.

Avant ce passage, 7 menaient à une « LACUNE » et 18 à une fiche hors sujet (`rsa-smic`, `souverainete-populaire`, `services-publics-moyens`, `delinquance-partout`…).

**Fiches créées : 25** (générateur `scripts/fiches/quotidien_20261112_0614.py`, toutes avec le champ `publics`, une entrée dans `scripts/lectures-gauche.js`, sources ouvertes et lues le 12 novembre 2026). Trois premières sources de chacune :
- `ars-ecrans-plats` (contredit, 5 sources) : Les Surligneurs (4 août 2026) ; Cnaf (juin 2014) ; Presse-citron (20 août 2025).
- `mna-cout-departements` (trompeur, 6 sources) : Inspection générale des affaires sociales, Inspection générale de l'administration, Inspection générale de la justice (mai 2021) ; Sénat (question du 14 juillet 2022, réponse du 29 décembre 2022) ; Institut Montaigne (14 octobre 2020).
- `retraites-fonctionnaires-prive` (trompeur, 5 sources) : Fipeco (19 mars 2026) ; Conseil d'analyse économique (septembre 2025) ; Institut des politiques publiques (juin 2025).
- `lfi-allocation-autonomie-jeunes` (trompeur, 6 sources) : La France insoumise (page mise à jour le 7 novembre 2026) ; Institut Montaigne (février 2022) ; CIDJ (26 juin 2024).
- `gauche-caviar-lecons` (trompeur, 4 sources) : Ifop (juin 2024) ; Public Sénat, sur une enquête Ipsos Talan (1er juillet 2024) ; Thomas Piketty (2018).
- `aide-a-mourir-euthanasie` (trompeur, 6 sources) : Sénat (dossier consulté le 12 novembre 2026) ; LCP (15 juillet 2026) ; Weka (1er septembre 2026).
- `pma-pour-toutes-pere` (trompeur, 5 sources) : LCP (28 septembre 2026) ; Vidal (1er avril 2025) ; Université de Cambridge (article publié dans une revue de psychologie de la famille (ISSN 1939-1293)).
- `metoo-fausses-accusations` (contredit, 5 sources) : SSMSI (mars 2024) ; SSMSI (janvier 2024) ; Institut des politiques publiques (avril 2024).
- `femmes-sortir-soir-migrants` (trompeur, 4 sources) : Insee (21 novembre 2024) ; INED (décembre 2017) ; SSMSI (mars 2024).
- `burkini-piscines` (trompeur, 6 sources) : Conseil d'État (21 juin 2022) ; Conseil d'État (26 août 2016) ; Ministère de la Fonction publique (mise à jour le 11 avril 2024).
- `profs-gauche-endoctrinement` (trompeur, 4 sources) : Cevipof (septembre 2022) ; Maire-info (17 septembre 2024) ; Service-public.fr (vérifiée le 3 février 2025).
- `histoire-france-ecole` (contredit, 6 sources) : Ministère de l'Éducation nationale, document mis en ligne par l'Association des professeurs d'histoire et de géographie (page consultée le 12 novembre 2026) ; Ministère de l'Éducation nationale (30 juillet 2020) ; L'Étudiant (8 septembre 2016).
- `ecoles-hors-contrat-islamistes` (contredit, 5 sources) : Maire-info (14 mars 2022) ; Banque des Territoires (22 septembre 2026) ; Banque des Territoires (avril 2018).
- `mai-68-autorite-ecole` (trompeur, 6 sources) : CNRS News (17 avril 2018) ; Ministère du Travail (25-27 mai 1968) ; Hommes & Libertés n° 182 (juin 2018).
- `jules-ferry-gauche-colonialisme` (trompeur, 7 sources) : Assemblée nationale (discours du 31 juillet 1885) ; Histoire coloniale et postcoloniale (2003, modifiée en 2019) ; Assemblée nationale (2010).
- `ukraine-ue-agriculteurs` (trompeur, 6 sources) : Euronews (14 juillet 2026) ; Iddri (juin 2024) ; Commission européenne (30 juin 2025).
- `dermatose-nodulaire-abattage` (trompeur, 6 sources) : Anses (20 avril 2026) ; Office parlementaire d'évaluation des choix scientifiques et technologiques (janvier 2026) ; Anses (20 mars 2026).
- `agriculteurs-suicide-normes` (trompeur, 7 sources) : Pleinchamp (11 février 2025) ; CCMSA, Direction des statistiques, des études et des fonds (septembre 2023) ; Santé publique France (2016).
- `cheminees-bois-bruxelles` (contredit, 5 sources) : Que Choisir (4 avril 2025) ; Sénat (réponse publiée le 22 janvier 2026) ; Assemblée nationale (réponse publiée au JO le 21 juillet 2026).
- `linky-dangereux-espionnage` (contredit, 6 sources) : Assemblée nationale (réponse publiée au JO le 12 octobre 2018) ; Institut national de la consommation (9 mai 2017, mis à jour le 5 mars 2021) ; CNIL, communiqué reproduit par Dalloz Actualité (11 février 2020).
- `terroristes-immigres-refugies` (trompeur, 4 sources) : Institut français des relations internationales (avril 2018) ; Centre d'analyse du terrorisme (juillet 2024) ; Assemblée nationale (réponse publiée au JO le 9 avril 2024).
- `unrwa-gaza-hamas` (trompeur, 8 sources) : ONU Info (5 août 2024) ; Euronews (23 avril 2024) ; NPR (23 avril 2024).
- `presse-subventions-aux-ordres` (trompeur, 7 sources) : Ministère de la Culture (bilan 2023 mis en ligne en juin 2024) ; CB News (9 juillet 2024) ; Public Sénat (26 juin 2023).
- `elections-truquees-fraude` (contredit, 7 sources) : Service-public.fr (vérifiée le 13 octobre 2025) ; Landot & associés (2 octobre 2023) ; Le Petit Journal (février 2023).
- `parlement-europeen-inutile` (contredit, 7 sources) : Parlement européen (page consultée le 12 novembre 2026) ; Toute l'Europe (avril 2024) ; Public Sénat (12 février 2018).

**Politique documentaire.** La Cnaf (« Caisse nationale des allocations familiales ») est ajoutée aux institutions reconnues dans `public/js/ligne-editoriale.js` : sans cela, `ars-ecrans-plats` était signalée « sans source d'autorité » alors qu'elle s'appuie sur une étude de la Cnaf. L'article des Surligneurs publié sur le site des CAF reste classé comme article de presse.

**Points fragiles signalés dans les limites des fiches :**
- documents lus seulement à travers un compte rendu fiable : rapport de la Cour des comptes 2018 sur Linky, enquête 2026 de la Cour des comptes sur les retraites des fonctionnaires, rapport IGF-IGAS-IGA sur la CNRACL, rapport du Sénat sur la dermatose, rapports Colonna et OIOS (ONU Info, presse), décision du Conseil constitutionnel de 2023 (blog d'avocats), enquête Cnaf 2023 sur l'ARS ;
- conditions exactes de la loi sur l'aide à mourir lues dans la presse (LCP, Weka), pas sur Légifrance ; deux formulations divergentes sur la souffrance psychologique, signalées ;
- citation de Jules Ferry (28 juillet 1885) lue dans deux reproductions concordantes, pas au Journal officiel ; date de la réponse de Clemenceau (30 ou 31 juillet) divergente ;
- programme LFI 2026 lu en partie (âge et conditions de la garantie d'autonomie non entièrement vérifiés) ;
- aucun chiffre officiel récent du coût moyen d'un mineur non accompagné ; aucune donnée nationale sur le burkini ; données Virage de 2015 ; données Ifri de 2004-2017 ;
- analyse interne de l'USAID sur Gaza connue seulement par Reuters et contestée par le Département d'État.

Pages non ouvertes, donc non citées : vie-publique.fr (JavaScript requis, plusieurs pages), info.gouv.fr, PubMed (captcha), plusieurs pages d'education.gouv.fr, de l'Ifri en français, d'interieur.gouv.fr, nbcnews.com, letemps.ch, actu-juridique.fr, reporterre.net, Slate, Universalis.

**Reconnaissance des questions.** `public/js/cartographie.js` reçoit 18 concepts (`ars`, `retraite_fonct`, `autonomie_jeunes`, `aide_mourir`, `fausses_accusations`, `femmes_sortir`, `burkini`, `histoire_ecole`, `hors_contrat`, `mai68`, `ferry_colonies`, `ukraine_ue`, `suicide_agri`, `chauffage_bois`, `unrwa`, `presse_aides`, `fraude_electorale`, `parlement_ue`), leurs domaines et 29 arguments placés en tête (un par concept, plus des variantes à deux ou trois concepts pour l'emporter sur `fonctionnaires_salaires`, `imm_delinquance`, `musulmans_nombre` et `ukraine_aide`). Les 7 autres questions menaient déjà à leur fiche après génération. Comparaison avant/après sur 509 phrases de contrôle (affirmations de la bibliothèque, questions citées dans ce journal) : seules les 18 questions visées changent de fiche. 18 variantes familières vérifiées (« La CAF donne l'ARS et ils achètent des télés », « Ma fille n'ose plus sortir seule le soir avec tous ces migrants », « On nous a volé l'élection présidentielle », « Si l'Ukraine entre dans l'UE nos paysans sont morts »…) ; les phrases témoins « L'UE donne des milliards à l'Ukraine », « Les médias ne parlent jamais des aides aux immigrés » et « Les cheminots partent à la retraite à 50 ans » gardent leur fiche. Le test de compréhension a fait resserrer le concept `femmes_sortir` : « On ne peut plus sortir le soir tranquille » doit rester sur `delinquance-partout` ; le concept exige désormais que la phrase parle des femmes ou des filles.

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue (deux essais : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique). Aucun chiffre relevé ; `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Vérifications.** `npm test` : 474 tests, 474 réussis. Tests de bout en bout : 38 tests, 38 réussis.

## 12 novembre 2026 — compatibilité navigateurs (demande du propriétaire)

- **Problème trouvé :** une expression régulière de `public/js/ligne-editoriale.js` (le motif `(?<!public )senat`, ajouté en v10) utilisait une « assertion arrière ». Safari ne comprend cette syntaxe qu'à partir de la version 16.4, et l'expression était compilée dès le chargement du module. Sur Safari antérieur à 16.4 — donc sur tous les navigateurs d'iPhone et d'iPad restés en iOS 15 ou au début d'iOS 16, Chrome et Firefox pour iOS compris —, l'application s'arrêtait avant d'afficher quoi que ce soit : page blanche.
- **Correction :** le motif devient `senat`, et « Public Sénat » est neutralisé avant le seul test « institution ». La classification des 1 557 sources de la bibliothèque est identique avant et après.
- **Garde-fou :** nouveau `tests/unit/compatibilite.test.js`. Il interdit les assertions arrière, les groupes nommés et `\p{…}` dans les motifs, ainsi que les fonctions trop récentes pour Safari 15 ou Firefox 100 : structuredClone, Array.at, Object.hasOwn, findLast, requestIdleCallback, randomUUID, AbortSignal.timeout, toSorted…
- **Vérification :** Firefox et WebKit n'ont pas pu être installés dans l'environnement de test (téléchargement bloqué). Le test a donc été fait dans Chromium, en simulant un Safari 15 : expressions à assertion arrière refusées, fonctions récentes supprimées. Avant la correction, la page reste blanche (« SyntaxError: Invalid regular expression ») ; après, l'accueil et la bibliothèque s'affichent sans erreur. Une compilation du code pour Safari 15 et Firefox 100 (esbuild) ne signale aucune syntaxe incompatible. Le CSS n'utilise rien de bloquant : `:has()` et `text-wrap` sont de simples améliorations.

## 12 novembre 2026 — passage de 12 h 17 (UTC)

**Questions testées : 25 nouvelles, retenues sur 33 essayées.** Sept phrases ont été écartées avant rédaction parce qu'une fiche existante y répondait déjà ou en était un quasi-doublon, et une huitième a été mise de côté :
- le RSA versé aux étrangers dès leur arrivée (`immigres-aides`, qui traite la condition de résidence) ;
- le Smic à 1 600 € net du NFP (proche de `smic-detruit-emplois`) ;
- l'exonération de cotisations pour les hausses de salaire de 10 % proposée par le RN (`rn-salaires-votes`) ;
- « les pauvres ne paient pas d'impôts » (`riches-paient-impot-revenu`, qui traite TVA et CSG) ;
- les demandeurs d'asile « migrants économiques » (proche de `france-premier-pays-asile`, taux de protection) ;
- les subventions aux éoliennes et au solaire (objection traitée dans `electricite-nucleaire-renouvelables`) ;
- les militants écologistes « écoterroristes » (traité dans `megabassines-agriculture`) ;
- l'ouverture du rail à la concurrence, qui est une vraie lacune, mise de côté parce que les 25 questions étaient déjà retenues : à traiter lors d'un prochain passage.

Les 25 questions testées :
1. Charles Martel a sauvé la France de l'invasion musulmane à Poitiers en 732.
2. De Gaulle était contre l'immigration, il ne voulait pas de « Colombey-les-Deux-Mosquées ».
3. Mohamed est devenu le prénom le plus donné aux bébés en France.
4. Les enfants d'immigrés échouent à l'école à cause de leur culture.
5. Reconnaître l'État de Palestine, c'est récompenser le Hamas.
6. Il faut mettre des caméras de vidéosurveillance partout, ça fait baisser la délinquance.
7. Les agressions contre les policiers explosent, ils se font attaquer tous les jours.
8. Les contrôles au faciès, ça n'existe pas.
9. Le Salvador de Bukele a éradiqué le crime, il faut faire pareil en France.
10. Les détenus devraient payer eux-mêmes leurs frais de prison.
11. Augmenter les salaires, ça fait exploser l'inflation.
12. LFI veut confisquer tous les revenus au-dessus d'un plafond avec un impôt à 100 %.
13. Les Jeux olympiques de Paris ont coûté une fortune aux contribuables pour rien.
14. Nos jeunes diplômés fuient la France à cause des impôts.
15. Les profs sont tout le temps absents et jamais remplacés.
16. Les vaches ne sont pour rien dans le réchauffement climatique, l'élevage ne pollue pas.
17. La 5G est dangereuse pour la santé.
18. Le traité de l'OMS sur les pandémies va nous retirer notre souveraineté et imposer des confinements.
19. Les villes du quart d'heure, c'est un projet pour enfermer les gens dans leur quartier.
20. Les écolos veulent la décroissance et nous faire revenir à la bougie.
21. Il faut rétablir le redoublement, le passage automatique tue le niveau.
22. La mixité sociale à l'école tire tout le monde vers le bas.
23. Les quotas de pêche de Bruxelles ont tué la pêche française.
24. La France est au bord de la guerre civile.
25. Les écolos veulent interdire la chasse et la tradition rurale.

Avant ce passage, 8 menaient à une « LACUNE » et 17 à une fiche hors sujet (`grand-remplacement`, `delinquance-partout`, `services-publics-moyens`, `souverainete-populaire`, `linky-dangereux-espionnage`…).

**Fiches créées : 25** (générateur `scripts/fiches/quotidien_20261112_1217.py`, toutes avec le champ `publics`, une entrée dans `scripts/lectures-gauche.js`, sources ouvertes et lues le 12 novembre 2026 par des agents de recherche, avec un outil de lecture qui résume les pages : les citations entre « » sont courtes et à revérifier mot pour mot). Trois premières sources de chacune :
- `charles-martel-poitiers-732` (trompeur, 5 sources) : Encyclopaedia Britannica ; Université de St Andrews (2019) ; La Vie des idées, Collège de France (3 juin 2024).
- `de-gaulle-colombey-mosquees` (trompeur, 6 sources) : Afrik.com (31 octobre 2009, pour la référence du livre de Peyrefitte) ; Politis (25 novembre 2009) ; Insee (30 mars 2023).
- `prenom-mohamed-plus-donne` (contredit, 5 sources) : Insee Première n° 2127 (septembre 2026) ; Insee, fichier des prénoms (16 juillet 2026) ; Baptiste Coulmont, ENS Paris-Saclay (18 juillet 2025).
- `enfants-immigres-reussite-scolaire` (contredit, 5 sources) : Ined, TeO2 (2022) ; DEPP (décembre 2019) ; OCDE, PISA 2022.
- `reconnaissance-palestine-hamas` (opinion, 6 sources) : Élysée (22 septembre 2025) ; Nations unies (12 septembre 2025) ; Public Sénat (23 septembre 2025).
- `videosurveillance-efficacite` (trompeur, 5 sources) : Next, sur le rapport de la Cour des comptes (3 novembre 2020) ; Landot & associés (21 octobre 2020) ; Next, sur l'étude Gormand (21 mars 2022).
- `violences-contre-policiers` (trompeur, 5 sources) : Rapport annuel de performances 2023 (budget.gouv.fr) ; Projet annuel de performances 2026 ; Assemblée nationale, réponse ministérielle (19 décembre 2023).
- `controles-au-facies` (contredit, 6 sources) : Défenseur des droits (juin 2025) ; Défenseur des droits (janvier 2017) ; Conseil d'État (11 octobre 2023).
- `bukele-salvador-modele` (trompeur, 6 sources) : Human Rights Watch (12 janvier 2026) ; Amnesty International (15 juillet 2026) ; CGRA belge (5 août 2025).
- `detenus-payer-incarceration` (opinion, 4 sources) : Assemblée nationale, rapport n° 1585 (16 juin 2025) ; Assemblée nationale, document de travail (16 juin 2025) ; OIP (12 juin 2025).
- `salaires-inflation` (trompeur, 6 sources) : FMI (23 juin 2023) ; BCE (30 mars 2023) ; Banque de France (23 juin 2023).
- `lfi-revenu-maximum` (trompeur, 7 sources) : programme L'Avenir en commun (page mise à jour le 7 novembre 2026) ; Assemblée nationale, amendement II-1534 (10 novembre 2017) ; Institut Montaigne (2017).
- `jo-paris-2024-cout` (trompeur, 5 sources) : Cour des comptes (29 septembre 2025) ; Cour des comptes, synthèse (septembre 2025) ; Banque des Territoires (29 septembre 2025).
- `jeunes-diplomes-expatriation` (trompeur, 5 sources) : Union des Français de l'étranger, sur le rapport officiel (11 septembre 2026) ; DG Trésor (14 janvier 2021) ; Conseil d'analyse économique (juillet 2025).
- `profs-absents-non-remplaces` (trompeur, 5 sources) : Cour des comptes (2 décembre 2021) ; DEPP (avril 2026) ; Sénat (11 juin 2025).
- `elevage-climat-methane` (contredit, 6 sources) : SDES, Chiffres clés du climat 2026 ; Citepa, Secten 2026 ; dépêche AFP sur la FAO (9 décembre 2023).
- `antennes-5g-sante` (contredit, 5 sources) : Anses (20 avril 2021) ; Siècle Digital (18 février 2022) ; ANFR (juin 2025).
- `traite-pandemie-oms` (contredit, 6 sources) : OPS/OMS (20 mai 2025) ; OMS (1er mai 2026) ; ONU Info (15 juin 2026).
- `ville-quart-heure-prison` (contredit, 4 sources) : dépêche AFP (16 février 2023) ; L'ADN (29 mars 2023) ; conseils d'Oxford (7 décembre 2022).
- `decroissance-retour-bougie` (trompeur, 6 sources) : dépêche AFP (15 septembre 2020) ; Citepa, sur le GIEC (10 mai 2022) ; Banque des Territoires, sur l'Ademe (fin 2021).
- `redoublement-niveau` (trompeur, 6 sources) : Cnesco (2015) ; DEPP (novembre 2014) ; OCDE, PISA 2022.
- `mixite-sociale-ecole` (contredit, 6 sources) : Conseil scientifique de l'Éducation nationale (avril 2023) ; IH2EF (16 mai 2023) ; Banque des Territoires (3 mai 2023).
- `peche-quotas-europe` (trompeur, 5 sources) : Ifremer (26 février 2025) ; Ifremer (13 février 2024) ; Assemblée nationale (25 février 2026).
- `guerre-civile-france` (contredit, 6 sources) : Harris Interactive (avril 2021) ; Public Sénat (10 mai 2021) ; Le Grand Continent (10 février 2023).
- `chasse-interdiction-ecologistes` (trompeur, 7 sources) : Public Sénat (22 mars 2022) ; Reporterre (2022) ; Conseil d'État (28 juin 2021).

**Politique documentaire.** `lfi-revenu-maximum` était d'abord signalée « sans source d'autorité » parce que l'organisme de l'amendement mentionnait La France insoumise (classé « source partisane ») : l'organisme est désormais « Assemblée nationale », et la mention des auteurs est passée dans la pertinence. Toutes les fiches sont conformes.

**Points fragiles signalés dans les limites des fiches :**
- documents lus seulement à travers un compte rendu fiable : rapport 2020 de la Cour des comptes sur les polices municipales et étude Gormand (vidéosurveillance), arrêts de la Cour de cassation (2016) et de la CEDH (2025, et non 2024), rapport officiel sur les Français de l'étranger, scénarios Ademe et RTE, rapport FAO, actualisation 2022 de l'Anses ;
- citation « Colombey-les-Deux-Mosquées » connue par un seul témoin (Peyrefitte), dont le livre n'a pas été lu directement ; démenti attribué à Philippe de Gaulle non vérifié, donc non cité ;
- programme LFI de 2017 non ouvert ; seuil de « 20 fois le revenu médian » non vérifié ; CNN (2017) parle de 100 %, les documents parlementaires de 90 % : divergence signalée ;
- données anciennes : ONDRP (2013 et 2017), TeO1 (2008), Défenseur des droits (2016), Open Society/CNRS (2009), OCDE/Trésor sur l'émigration (2015-2016), Cnesco et DEPP sur le redoublement (2014-2015), sondage « guerre civile » (2021) ;
- sort final de la proposition de loi sur les frais d'incarcération non établi ;
- aucun fact-check d'AFP Factuel, CheckNews ou des Décodeurs n'a pu être consulté directement (recherche restreinte refusée) ; les dépêches AFP ont été lues sur des sites qui les reprennent.

Pages non ouvertes, donc non citées : vie-publique.fr (JavaScript requis, plusieurs pages), interieur.gouv.fr (bilans SSMSI), diplomatie.gouv.fr, letemps.ch, hal.univ-grenoble-alpes.fr, OFB (bilans des accidents de chasse en PDF), LCP, franceinfo, maire-info.com, reporterre.net (bilan Ifremer 2026).

**Reconnaissance des questions.** Après génération, 9 questions menaient déjà à leur fiche (mots-clés). `public/js/cartographie.js` reçoit 15 concepts (`poitiers_732`, `colombey`, `ecole_immigres`, `videosurv`, `violences_policiers`, `controle_facies`, `bukele`, `salaires_inflation`, `revenu_max`, `expatriation`, `profs_absents`, `elevage_climat`, `oms_traite`, `mixite_scolaire`, `peche`), leurs domaines et 68 arguments placés en tête (un par concept, plus des variantes à deux, trois ou quatre concepts pour l'emporter sur `identite`, `delinquance`, `europe`, `fiscalite`, `services_publics`, `salaires`…). Comparaison avant/après sur 417 phrases de contrôle (affirmations de la bibliothèque, questions citées dans ce journal) : seules les questions visées changent de fiche. 15 variantes familières vérifiées (« Sans Charles Martel on serait tous musulmans », « Il faudrait un Bukele en France », « La police contrôle toujours les arabes et les noirs », « Mon fils n'a pas eu de prof de maths remplacé depuis un mois »…) ; les phrases témoins « Les profs sont tous de gauche et endoctrinent les élèves », « Les salaires ne suivent pas l'inflation », « L'immigration fait exploser la délinquance » et « Le Smic détruit des emplois » gardent leur fiche. Le concept `profs_absents` a été élargi pour l'emporter sur `identite`, qui réagit au mot « remplacé ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique (l'outil demande de ne pas réessayer). Aucun chiffre relevé ; `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Vérifications.** `npm test` : 477 tests, 477 réussis. Tests de bout en bout : 38 tests, 38 réussis.

## 12 novembre 2026 — fiche `immigres-prisons-surrepresentation` enrichie (demande du propriétaire)

La fiche « Les immigrés représentent une part disproportionnée de la population carcérale » garde sa structure, son verdict et son identifiant. Elle explique désormais les mécanismes qui peuvent produire ou accentuer la surreprésentation des étrangers en prison. Ils ne sont jamais présentés comme des causes valables pour chaque individu, et les écarts statistiques ne sont pas niés.

**Les cinq mécanismes traités :**
- **Contrôles au faciès :** enquêtes du Défenseur des droits (2017 et 2025), observation du CNRS et d'Open Society (2009), Conseil d'État (2023), Cour de cassation (2016).
- **Surveillance différenciée des quartiers :** Défenseur des droits ; enquête POLIS franco-allemande (2015) ; Didier Fassin, d'après le compte rendu de Fabien Jobard.
- **Précarité :** Insee (pauvreté des immigrés, 2019) ; administration pénitentiaire (profil social des détenus).
- **Inégalités face à la justice :**
  - détention provisoire : Insee 2021 ;
  - « entonnoir » pénal et écart résiduel : CEPII 2023 ;
  - comparution immédiate : étude EUCLID pour la CGLPL ;
  - Gautron et Retière, d'après l'Observatoire des inégalités ;
  - aménagements de peine : OIP ;
  - question de la discrimination laissée ouverte : Observatoire des disparités dans la justice pénale.
- **Distinction immigré, étranger et descendant d'immigré :** Insee 2024 et 2025.

**Faits défavorables et limites gardés :**
- la surreprésentation est réelle ;
- un écart résiduel de 5 points de prison ferme subsiste à dossier comparable (CEPII) ;
- aucun effet propre de l'origine sur la peine dans l'étude de Jobard et Névanen ;
- les contrôles au faciès ne sont pas jugés « systémiques » par le Conseil d'État ;
- les infractions propres aux étrangers pèsent peu.

**Sources :** 17 nouvelles sources, toutes ouvertes et lues. Un second agent, indépendant, a vérifié les 18 adresses citées : toutes répondent. Il a aussi contrôlé les chiffres clés mot à mot. Trois corrections en sont sorties : « 864 prévenus » au lieu de « 864 décisions » ; « à eux seuls, insuffisants » (Cour de cassation) ; formulation exacte de l'étude EUCLID sur le temps de préparation de la défense. Le chiffre du chômage des immigrés en 2025 n'a pas pu être relu mot à mot : il a été retiré.

**Contraintes du format :** la fiche est limitée à 8 faits. Les autres chiffres figurent dans les argumentaires et s'appuient sur les passages des sources listées. Un contrôle automatique vérifie que chaque nombre du texte apparaît dans une source.

**Fichiers modifiés :**
- `scripts/fiches/immigration_prisons.py` : contenu de la fiche ;
- `scripts/publics-complements.js` : réponses aux deux publics ;
- `scripts/lectures-gauche.js` : nouvelle lecture de gauche, sans chiffre.

## 12 novembre 2026 — passage de 20 h 13 (UTC)

**Questions testées : 25 nouvelles, retenues sur 41 essayées.** Seize phrases ont été écartées avant rédaction parce qu'une fiche existante y répondait déjà ou en était un quasi-doublon :
- la présomption de légitime défense pour les policiers (`legitime-defense-domicile`) ;
- les OQTF « jamais exécutées » (`deboutes-asile-restent`, `expulser-tous-etrangers-condamnes`) ;
- les urgences saturées par les étrangers (`services-publics-moyens`, `ame-cout-sans-papiers`) ;
- la faillite du système de retraite (`retraite-64-ans`) ;
- LFI et l'école privée (`ecole-privee-meilleure`) ;
- France Inter « radio de gauche payée par nos impôts » (`privatiser-audiovisuel-public`) ;
- la délinquance des mineurs qui « explose » (`excuse-de-minorite`) ;
- les ONG de sauvetage en mer « complices des passeurs » (`migrants-mediterranee`) ;
- la plus grande communauté musulmane d'Europe (`musulmans-majoritaires-france`) ;
- les Juifs qui quittent la France (`antisemitisme-aujourdhui`) ;
- les étrangères qui viennent accoucher en France (`droit-du-sol-suppression`) ;
- la France « pays le plus endetté d'Europe » (`dette-france-grece`) ;
- et quatre reformulations de questions finalement retenues.

L'ouverture du rail à la concurrence, mise de côté au passage précédent, est traitée.

Les 25 questions testées :
1. Il faut ouvrir le rail à la concurrence, ça fera baisser le prix des billets de train.
2. La SNCF est tout le temps en grève.
3. Baisser les charges patronales crée des emplois.
4. LFI veut nationaliser les banques, c'est du communisme.
5. Les immigrés envoient tout leur argent au pays au lieu de le dépenser en France.
6. Un peu de chaleur, ça ne fait pas de mal : le réchauffement fera moins de morts de froid.
7. Les canicules ont toujours existé, souvenez-vous de 1976.
8. Les pistes cyclables d'Hidalgo ont créé les embouteillages à Paris.
9. Les éoliennes font baisser le prix des maisons.
10. Le vaccin contre le papillomavirus au collège est dangereux.
11. Les francs-maçons dirigent la France en secret.
12. Les Rothschild et la finance contrôlent nos gouvernements.
13. Le plan Kalergi prouve que l'immigration est organisée.
14. Le covid a été fabriqué en laboratoire.
15. La loi Gayssot empêche de débattre librement de l'histoire.
16. Il y a trop de députés et de sénateurs, il faut réduire leur nombre.
17. Il faut reconnaître le vote blanc comme un vrai vote.
18. La police municipale doit être armée partout.
19. Il faut construire plus de places de prison.
20. Les jeunes ne savent plus lire à cause des écrans.
21. Mélenchon soutient le Venezuela de Maduro, c'est son modèle.
22. Israël ne commet pas de génocide à Gaza, c'est de la propagande.
23. Le Qatar achète la France.
24. Trump est un homme de paix qui a arrêté des guerres.
25. Il faut augmenter le budget de l'armée, la France est désarmée.

Avant ce passage, 19 menaient à une « LACUNE » et 6 à une fiche hors sujet (`melenchon-crie`, `abstention-inegale`, `vaccins-arn-mortalite`, `electricite-nucleaire-renouvelables`, `medias-concentration`).

**Fiches créées : 25.**
- Générateur : `scripts/fiches/quotidien_20261112_2013.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js`.
- Les sources ont été ouvertes et lues le 12 novembre 2026 par cinq agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot.
- Un script de contrôle a vérifié chaque lot avant assemblage : validité, politique documentaire, publics, absence de chiffre dans les lectures.

Trois premières sources de chacune :
- `rail-concurrence-prix-billets` (trompeur, 7 sources) : ART, bilan ferroviaire 2024 (décembre 2025) ; ART, premiers chiffres 2025 (juin 2026) ; CNMC, régulateur espagnol (25 mars 2026).
- `sncf-greves` (trompeur, 6 sources) : Sénat, rapport sur la loi de 2007 (17 octobre 2013) ; Insee Références, « Négociations et grèves » (22 juillet 2024) ; Ires (décembre 2025).
- `baisse-charges-emploi` (plutôt exact, fiabilité « débat », 4 sources) : rapport Bozio-Wasmer (octobre 2024) ; France Stratégie, CICE (septembre 2020) ; Conseil d'analyse économique, note n° 49 (janvier 2019).
- `lfi-nationaliser-banques` (trompeur, 7 sources) : programme L'Avenir en commun (source partisane, attribuée ; page mise à jour le 7 novembre 2026) ; Insee Première n° 440 (avril 1996) ; histoire de BNP Paribas.
- `immigres-transferts-argent-pays` (trompeur, 8 sources) : Banque de France, balance des paiements 2024 (2025) ; Banque de France (septembre 2023) ; Insee, comptes de la Nation 2024 (28 mai 2025).
- `rechauffement-moins-morts-froid` (trompeur, 6 sources) : Masselot et al., Lancet Planetary Health (2023) ; Masselot et al., Nature Medicine (2025) ; LSHTM, analyse de l'été 2025.
- `canicules-toujours-existe-1976` (trompeur, 6 sources) : Météo-France, vagues de chaleur ; Météo-France, dossier de presse « Été 2026 » ; Météo-France, bilan de l'été 2026 (3 septembre 2026).
- `pistes-cyclables-paris-embouteillages` (trompeur, fiabilité « débat », 6 sources) : Ville de Paris, Observatoire des mobilités (3 novembre 2026, données attribuées) ; Ville de Paris, fiche circulation (juillet 2026) ; Institut Paris Region (4 avril 2024).
- `eoliennes-prix-immobilier` (trompeur, 4 sources) : Localtis, sur l'étude Ademe (7 juin 2022) ; UFC-Que Choisir (11 juin 2022) ; Assemblée nationale, réponse ministérielle (22 novembre 2022).
- `vaccin-hpv-college` (contredit, 6 sources) : ANSM et Assurance maladie (2015, mis à jour en 2021) ; ANSM (14 septembre 2023) ; Le Quotidien du pharmacien (1er décembre 2023).
- `francs-macons-pouvoir` (contredit, 7 sources) : BnF Essentiels (Martine Poulain) ; J.-Ph. Schreiber (dir.), Éditions de l'Université de Bruxelles (2019) ; Conspiracy Watch (23 août 2026).
- `rothschild-finance-complot` (trompeur, 6 sources) : Encyclopaedia Britannica ; Encyclopaedia Judaica ; René Monzat, Contretemps ; Ifop pour Marianne (février 2019) ; OFCE (2013).
- `plan-kalergi` (contredit, 6 sources) : Conspiracy Watch (2020, mis à jour en 2021) ; Conspiracy Watch, notice Gerd Honsik ; PolitiFact (24 janvier 2022).
- `covid-origine-laboratoire` (invérifiable, fiabilité « débat », 6 sources) : OMS/OPS, rapport du SAGO (27 juin 2025) ; Institut Pasteur (22 mars 2023) ; ScienceDaily, études Worobey et Pekar (26 juillet 2022).
- `loi-gayssot-liberte` (trompeur, 6 sources) : JusticeInfo/AFP, décision n° 2015-512 QPC (11 janvier 2016) ; Dalloz Actualité (1er février 2016) ; CEDH, fiche « Discours de haine » (novembre 2023).
- `reduire-nombre-parlementaires` (trompeur, 8 sources) : Assemblée nationale, projet de loi organique n° 2204 (29 août 2019) ; Conseil d'État (20 juin 2019) ; Public Sénat (13 juin 2019).
- `vote-blanc-reconnaissance` (opinion, 4 sources) : Assemblée nationale, réponse du ministère de l'Intérieur (5 décembre 2017) ; Conseil constitutionnel (27 avril 2022) ; Assemblée nationale, rapport n° 1291 (31 mai 2023).
- `police-municipale-armement` (opinion, 7 sources) : Conseil d'État (23 octobre 2025) ; Cour des comptes (20 octobre 2020) ; CNCDH (19 mars 2026).
- `prisons-construire-places` (opinion, 7 sources) : ministère de la Justice, mesure mensuelle au 1er octobre 2026 ; Sénat, avis budgétaire (26 novembre 2025) ; Public Sénat (19 novembre 2024) ; Infostat n° 183 (juillet 2021).
- `ecrans-lecture-jeunes` (trompeur, 6 sources) : ministère de la Culture, étude CNL (12 avril 2024) ; commission « Enfants et écrans » (avril 2024) ; DEPP, PISA 2025 (septembre 2026).
- `melenchon-venezuela-modele` (trompeur, 9 sources) : Médiaterranée (6 mars 2013) ; Public Sénat/AFP (14 et 20 avril 2017) ; Public Sénat (27 janvier 2019) ; Human Rights Watch (4 septembre 2024).
- `gaza-genocide-qualification` (trompeur, fiabilité « débat », 9 sources) : CIJ, ordonnance et communiqué (26 janvier 2024) ; commission d'enquête de l'ONU (16 septembre 2025) ; Amnesty International (5 décembre 2024).
- `qatar-achete-france` (trompeur, 6 sources) : DG Trésor (26 juillet et 30 août 2026) ; Banque de France, balance des paiements 2024 ; Sénat, rapport Gouteyron (11 février 2009).
- `trump-homme-de-paix` (trompeur, 9 sources) : PolitiFact (23 septembre 2025, mis à jour le 2 juin 2026) ; AP Fact Check ; AFP (29 novembre 2025) ; ONU Info (21 juin 2025).
- `budget-armee-desarmement` (trompeur, 7 sources) : Légifrance, loi n° 2026-791 du 16 août 2026 ; Sénat, avis de Legge (26 mai 2026) ; LCP (mai 2026) ; SIPRI (27 avril 2026).

**Points fragiles signalés dans les limites des fiches :**
- **Documents lus à travers un résumé ou un compte rendu :**
  - études Lancet et Nature Medicine, étude allemande RWI et étude suédoise (NEJM) : résumé ou communiqué ;
  - étude Ademe sur l'éolien : articles de presse et réponse ministérielle ;
  - rapport du SAGO de l'OMS : communiqué ;
  - résumé déclassifié du renseignement américain : HSToday, sans date ;
  - décision QPC de 2016 : AFP et Dalloz ;
  - mission Accoyer : rapport d'activité de l'Assemblée ;
  - rapports de l'ONU et d'Amnesty sur Gaza : communiqués ;
  - loi de 2014 sur le vote blanc : réponse ministérielle ;
  - explications de l'OCDE sur PISA 2025 : Euronews ;
  - rapport Bozio-Wasmer : lu en partie.
- **Données anciennes :**
  - jours de grève par agent SNCF (2007-2012) ;
  - étude italienne sur le rail (2020) ;
  - pharmacovigilance du vaccin HPV (2008-2012) ;
  - ventes immobilières près des éoliennes (2015-2020) ;
  - comparatif européen des parlementaires (2018, avant la réforme italienne) ;
  - récidive des sortants de 2016 ;
  - sondage Ifop sur les préjugés antisémites (2019) ;
  - lobbying européen (2014) ;
  - stocks de munitions (2022) ;
  - PIRLS 2001.
- **Sources à manier avec prudence :**
  - les chiffres de circulation de Paris viennent de la Ville, qui mène la politique évaluée ; ils sont attribués ;
  - les parts vélo et voiture viennent d'un média qui cite l'Institut Paris Region ;
  - les propos de Mélenchon en 2013 viennent d'un petit site ;
  - le programme de LFI n'a pas été relu pour la fiche Venezuela : l'absence de « modèle vénézuélien » repose sur ses déclarations ;
  - les bilans de la guerre contre l'Iran (2026) viennent des autorités iraniennes.
- **Enquête en cours :** l'enquête judiciaire sur le décès d'un collégien à Saint-Herblain n'est pas close. La fiche dit seulement que l'ARS a écarté un lien avec le vaccin.

**Pages non ouvertes, donc non citées :**
- vie-publique.fr (JavaScript requis, plusieurs pages) ;
- conseil-constitutionnel.fr (2015-512 QPC) et Légifrance (loi de 2014 sur le vote blanc) : permission non accordée à temps ;
- Dares, « Les grèves en 2024 » ;
- melenchon2027.fr, pour la fiche Venezuela ;
- archive.dni.gov ;
- Cairn ;
- letemps.ch ;
- reporterre.net ;
- Santé publique France (bilan HPV 2024-2025).

**Reconnaissance des questions.** Après génération, 19 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit :
- **9 concepts** : `rail_concurrence`, `banques_nationalisation`, `venezuela`, `eolien_immo`, `vaccin_hpv`, `vote_blanc`, `gaza_genocide`, `transferts_argent`, `canicules` ;
- **leurs domaines** ;
- **37 arguments placés en tête** : un par concept, plus des variantes avec `services_publics`, `melenchon_lfi`, `gauche`, `dangerosite`, `eolien`, `ecologie`, `vaccin`, `abstention`, `medias`, `antisemitisme`, `immigration`, `salaires`, `origine` et `climat_origine`.

Comparaison avant/après sur 444 phrases de contrôle (affirmations de la bibliothèque et questions citées dans ce journal) : seules les 6 questions visées changent de fiche.

**Correction après un premier `npm test`.** La fiche du rail recevait par erreur les concepts « salaires » (mot-clé « moins chers ») et « euro numérique » (« billets… fin du monopole ») et répondait à « le prix du pain au Moyen Âge » à cause du mot « moyen » de son contexte. Les mots-clés et une tournure ont été corrigés. La fiche est classée en économie / Services publics, et le concept `rail_concurrence` la rattache aussi aux transports. Les deux suggestions sur la concurrence et les privatisations restent cohérentes. Le second `npm test` a signalé une correspondance abusive : « Les extraterrestres contrôlent la Banque centrale » menait à `rothschild-finance-complot`. Le mot-clé « banque rothschild » a été retiré et le contexte reformulé. Les phrases « Les Rothschild et la finance contrôlent nos gouvernements » et « Macron, c'est la banque Rothschild » mènent toujours à la fiche.

Variantes familières vérifiées :
- « Mélenchon admire Chavez, c'est un dictateur » ;
- « Les insoumis veulent socialiser les banques » ;
- « On va perdre de l'argent sur la maison avec l'éolienne d'à côté » ;
- « Le Gardasil provoque des maladies graves » ;
- « Il faut compter les bulletins blancs » ;
- « Les immigrés envoient leurs salaires au bled » ;
- « La canicule de 2003, c'était déjà pareil ».

Les phrases témoins suivantes gardent leur fiche :
- « Les éoliennes ne servent à rien » ;
- « Le vaccin covid a tué plus que le virus » ;
- « L'abstention est le premier parti de France » ;
- « Les immigrés font baisser les salaires ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique, comme au passage précédent. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Vérifications.** `npm test` : 477 tests, 477 réussis, après les deux corrections ci-dessus. Tests de bout en bout : 38 tests, 38 réussis.

## 13 novembre 2026 — passage de 06 h 14 (UTC)

**Questions testées : 25 nouvelles, retenues sur 40 essayées.** Quinze phrases ont été écartées avant rédaction parce qu'une fiche existante y répondait déjà, qu'elles étaient trop proches d'une autre question retenue ou trop éloignées du débat politique :
- « Les antifas sont des terroristes, il faut les dissoudre » (`ultragauche-ultradroite-violence`) ;
- « LFI veut augmenter les impôts de tous ceux qui gagnent plus de 4 000 euros » (`gauche-augmenter-impots`) ;
- « L'islam est incompatible avec la République » (`musulmans-amalgames`) ;
- « L'immigration coûte des dizaines de milliards par an » (`immigres-aides`) ;
- « L'Algérie refuse de reprendre ses ressortissants expulsés » (`expulser-tous-etrangers-condamnes`) ;
- « Il faut supprimer les allocations aux familles des émeutiers » (`allocations-familiales-parents-delinquants`) ;
- « Le Conseil constitutionnel a censuré la loi immigration pour protéger les étrangers » (`conseil-constitutionnel-gouvernement-juges`) ;
- « Les gens du voyage ne paient pas d'impôts » (`gens-du-voyage-impots`) ;
- « Il faut sortir de l'Union européenne comme les Britanniques » (fiches voisines `souverainete-populaire` et `brexit-succes`) ;
- « Le Sénat ne sert à rien, LFI veut le supprimer » (proche de `lfi-sixieme-republique`, gardé pour un prochain passage) ;
- « La gauche a défendu la pédophilie dans les années 70 » (sujet historique délicat, sources primaires difficiles à lire en ligne : reporté) ;
- « Les écolos veulent interdire les barbecues », « Les jeux vidéo rendent les jeunes violents », « La cantine gratuite coûterait une fortune », « Les retraités paient trop de CSG » (reportés : moins centraux dans les discours d'extrême droite).

Les 25 questions testées :
1. Le paracétamol pendant la grossesse provoque l'autisme.
2. Le CO2 est bon pour les plantes, il n'y a pas de quoi s'inquiéter.
3. Les voitures électriques prennent feu beaucoup plus souvent que les autres.
4. Le tri des déchets ne sert à rien, tout finit brûlé ou enterré.
5. Le Moyen Âge était plus chaud qu'aujourd'hui.
6. Les éoliennes tuent des millions d'oiseaux.
7. Les éoliennes en mer détruisent la pêche.
8. Les tarifs réglementés du gaz ont été supprimés à cause de Bruxelles.
9. Les GAFAM ne paient pas d'impôts en France.
10. Les étrangers ne paient pas d'impôts.
11. Il faut instaurer la perpétuité réelle pour les pires criminels.
12. Il faut la castration chimique obligatoire pour les violeurs.
13. Les détenus devraient être obligés de travailler.
14. Les Roms vivent de la mendicité et du vol.
15. Les différences de QI entre pays prouvent que certains peuples sont moins intelligents.
16. Aujourd'hui ce sont les hommes qui sont discriminés, le féminisme est allé trop loin.
17. Les femmes devraient rester à la maison pour élever leurs enfants.
18. Les jeunes hommes votent à l'extrême droite à cause du féminisme.
19. Des drag-queens lisent des contes aux enfants pour les endoctriner.
20. CNews est la première chaîne d'info, la preuve que les Français pensent comme elle.
21. La planification écologique de LFI, c'est le Gosplan soviétique.
22. La gauche veut supprimer la propriété privée et prendre vos maisons.
23. Le RN veut un référendum sur l'immigration, c'est ça la démocratie.
24. L'Algérie n'existait pas avant la colonisation française.
25. Il faut négocier avec Poutine, c'est Zelensky qui empêche la paix.

Avant ce passage, 12 menaient à une « LACUNE » et 13 à une fiche hors sujet (par exemple `delinquance-partout` pour la perpétuité et la castration chimique, `migrants-mediterranee` pour l'éolien en mer, `melenchon-crie` pour la planification, `egalite-salariale` pour les femmes au foyer et le vote des jeunes hommes).

**Fiches créées : 25.**
- Générateur : `scripts/fiches/quotidien_20261113_0614.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js`.
- Les sources ont été ouvertes et lues le 13 novembre 2026 par cinq agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot.
- Chaque lot a été contrôlé avant assemblage (validité, politique documentaire, publics, absence de chiffre dans les lectures). Huit fiches dépassaient la limite de 8 faits : 14 faits secondaires ont été retirés du générateur (les sources restent listées).
- La fiche du CO2 a pour affirmation « Le CO2 nourrit les plantes… » : avec le mot « bon », une phrase sans rapport (« Avec un bon argument, il changera d'avis d'un coup ») y menait par simple ressemblance de mots. La question d'origine mène toujours à la fiche.
- **Correction après un premier `npm test`.** La fiche sur le climat médiéval répondait à « le prix du pain au Moyen Âge » (test de recherche locale) à cause des mots « Moyen Âge » de son affirmation et de son contexte, et du mot-clé « petit âge glaciaire ». Son affirmation devient « Il faisait plus chaud à l'époque médiévale qu'aujourd'hui », le contexte et le mot-clé sont reformulés, et le concept `climat_medieval` rattache la question d'origine (« Le Moyen Âge était plus chaud qu'aujourd'hui ») à la fiche.

Trois premières sources de chacune :
- `paracetamol-grossesse-autisme` (contredit, 9 sources) : ANSM (Agence nationale de sécurité du médicament et des produits de santé) (25 septembre 2025 (mis à jour le 1er octobre 2025)) ; Organisation mondiale de la santé (OMS), bureau régional de l’Europe (24 septembre 2025) ; Viktor H. Ahlqvist, Renee M. Gardner, Brian K. Lee et al. (Institut Karolinska, université Drexel) — revue JAMA, vol. 331, n° 14 (texte sur PubMed Central) (9 avril 2024).
- `co2-bon-pour-plantes` (trompeur, 5 sources) : NASA (agence spatiale américaine), à propos d’une étude publiée dans Nature Climate Change (26 avril 2016 (page mise à jour le 29 juillet 2024)) ; Songhan Wang et al. — notice bibliographique de la bibliothèque de Météo-France (2020) ; Samuel S. Myers et al. (université Harvard) — revue Nature, vol. 510, p. 139-142 (juin 2014).
- `voitures-electriques-incendies` (contredit, fiabilité « estimation », 6 sources) : Ministère de la Transition écologique (Direction générale de l’énergie et du climat) (non datée (données jusqu’en septembre 2025 ; fichier mis en ligne en octobre 2025)) ; Agence internationale de l’énergie (AIE, organisation intergouvernementale) (2026) ; Science Feedback (organisme indépendant de vérification des faits scientifiques) (25 septembre 2025).
- `tri-dechets-inutile` (contredit, 6 sources) : SDES (Service des données et études statistiques du ministère de la Transition écologique) (27 mars 2026) ; Citeo (éco-organisme des emballages ménagers et des papiers, société agréée par l’État) (25 novembre 2024) ; Anne Lenormand, Localtis (Banque des Territoires) (25 novembre 2024).
- `moyen-age-plus-chaud` (contredit, 5 sources) : Raphael Neukom et al. (université de Berne, base de données PAGES 2k) — revue Nature, vol. 571 (notice de la base ADS, Harvard-Smithsonian) (juillet 2019) ; Bjerknes Centre for Climate Research (université de Bergen), d’après l’Oeschger Center de l’université de Berne (2019) ; GIEC (IPCC) (2021).
- `eoliennes-oiseaux` (trompeur, 8 sources) : LPO (Ligue pour la protection des oiseaux, association) (20 juin 2017) ; Anne Lenormand, Banque des Territoires (Localtis) (27 juin 2017) ; U.S. Fish and Wildlife Service (agence fédérale du ministère de l’Intérieur des États-Unis) (données « as of 2017 » (page consultée le 13 novembre 2026)).
- `eoliennes-mer-peche` (trompeur, 6 sources) : CNRS et Ifremer (expertise scientifique collective commandée par les ministères chargés de l’énergie, de l’écologie et de la mer) (29 juin 2026) ; Ifremer et CNRS (coordination Eugénie Cazaux, Nathalie Niquil, Cédric Bacher ; 25 chercheurs de 13 établissements publics) (2026) ; AFP (dépêche reprise par Connaissance des Énergies) (7 juillet 2021).
- `tarifs-gaz-bruxelles` (plutôt exact, 5 sources) : Conseil d’État (Assemblée du contentieux) (19 juillet 2017) ; Assemblée nationale (question publiée le 29 août 2017, réponse publiée le 23 janvier 2018) ; Commission de régulation de l’énergie (CRE, autorité administrative indépendante) (31 janvier 2023).
- `gafam-impots` (plutôt exact, 6 sources) : LCP (La Chaîne parlementaire, Assemblée nationale) (22 octobre 2025 (mis à jour le 29 octobre 2025)) ; Sénat (Jean-Marie Mizzon, commission des finances) (9 juillet 2026) ; Sénat (question publiée le 10 juillet 2025, réponse publiée le 18 juin 2026).
- `etrangers-impots` (contredit, 6 sources) : Bulletin officiel des finances publiques (BOFiP, DGFiP) (version en vigueur depuis le 28 juillet 2016) ; Sénat (Jean-François Husson, commission des finances) (21 novembre 2024) ; Direction générale des finances publiques (DGFiP, ministère de l’Économie) (16 avril 2024).
- `perpetuite-reelle` (trompeur, 8 sources) : Légifrance (version en vigueur au 16 mars 2011 (consultée le 13 novembre 2026)) ; Anne Ponseille (Université de Montpellier), Le Club des juristes (7 mars 2025 (mis à jour le 8 juillet 2025)) ; Nathan Ginestière (Université Paris-Panthéon-Assas), Le Club des juristes (13 juillet 2026).
- `castration-chimique-violeurs` (trompeur, 6 sources) : Haute Autorité de santé (HAS) (juillet 2009) ; Assemblée nationale (question de Fabien Di Filippo, réponse du ministère de la Justice) (question du 19 juin 2018, réponse du 7 août 2018) ; Simon Barbarit, Public Sénat (12 juin 2026).
- `detenus-travail-obligatoire` (trompeur, 5 sources) : Conseil constitutionnel (septembre 2015) ; Ministère de la Justice (12 mai 2023 (mis à jour le 3 février 2025)) ; Assemblée nationale (question de Sylvain Berrios, réponse du ministère de la Justice) (question du 31 mars 2026, réponse du 9 juin 2026).
- `roms-mendicite-vol` (contredit, 8 sources) : Commission nationale consultative des droits de l'homme (CNCDH) (juin 2026) ; Nonna Mayer (CNRS, Sciences Po), revue de la Ligue des droits de l’Homme (juillet 2026) ; Maire-info (quotidien d’information des élus locaux) (19 juillet 2022).
- `qi-pays-intelligence` (contredit, 7 sources) : Jelte M. Wicherts, Conor V. Dolan, Han L. J. van der Maas (université de Tilburg et université d’Amsterdam), revue Intelligence, vol. 38, n° 1, p. 1-20 (2010) ; Dan Samorodnitsky, Kevin Bird, Jedidiah Carlson, James Lingford, Jon Phillips, Rebecca Sear, Cathryn Townsend — STAT (20 juin 2024) ; Adam Marcus, Retraction Watch (18 mars 2024).
- `hommes-discrimines-feminisme` (trompeur, 9 sources) : Insee (Mathilde Gerardin) (4 mars 2025) ; Mission interministérielle pour la protection des femmes contre les violences (Miprof), arretonslesviolences.gouv.fr (22 janvier 2025 (mise à jour)) ; Observatoire des inégalités (d’après l’enquête Emploi du temps 2009-2010 de l’Insee) (29 avril 2016).
- `femmes-au-foyer` (opinion, 6 sources) : Insee (18 novembre 2025) ; Insee (direction régionale Occitanie) (23 janvier 2025) ; DREES (ministère des Solidarités et de la Santé) (31 juillet 2025).
- `jeunes-hommes-extreme-droite-feminisme` (trompeur, fiabilité « debat », 7 sources) : Ipsos Talan pour France Télévisions, Radio France et Public Sénat (sondage le jour du vote) (30 juin 2024) ; Public Sénat (d’après l’enquête Ipsos Talan) (1er juillet 2024) ; Yann Algan (HEC) et Eugénie de Laubier, Observatoire du bien-être du Cepremap (24 mars 2025).
- `drag-queens-enfants` (trompeur, 5 sources) : Institute for Strategic Dialogue (ISD, institut de recherche sur l’extrémisme et la désinformation) (2024) ; Livres Hebdo (presse professionnelle du livre) (17 janvier 2023) ; Maxime Maillet, RTBF (radio-télévision publique belge) (27 mars 2023).
- `cnews-audiences-opinion` (trompeur, 8 sources) : Virginie Achouch, The Media Leader (d’après Médiamétrie) (4 janvier 2026) ; Brut (d’après Médiamétrie) (2026 (page consultée le 13 novembre 2026)) ; Conseil d’État (décision n° 463162, requête de l’association RSF) (13 février 2024).
- `lfi-planification-gosplan` (trompeur, 8 sources) : La France insoumise — site de campagne Mélenchon 2027 (source partisane) (page mise à jour le 7 novembre 2026) ; Journal officiel — texte reproduit par l'Ineris (base AIDA, site public de l'Institut national de l'environnement industriel et des risques) (7 juillet 2022) ; Banque des Territoires (Localtis, Caisse des dépôts) (8 juillet 2022).
- `gauche-propriete-privee` (trompeur, 10 sources) : La France insoumise — site de campagne Mélenchon 2027 (source partisane) (page mise à jour le 7 novembre 2026) ; La France insoumise — site de campagne Mélenchon 2027 (source partisane) (septembre 2026) ; Nouveau Front populaire — document publié par La France insoumise (source partisane) (juin 2024 (document non daté, publié pour les législatives des 30 juin et 7 juillet 2024)).
- `rn-referendum-immigration` (trompeur, 10 sources) : Assemblée nationale — texte déposé par Marine Le Pen et les députés du groupe Rassemblement national (source partisane) (25 janvier 2024) ; Légifrance (version consultée le 13 novembre 2026) ; Anne Levade (Université Paris I Panthéon-Sorbonne), Le Club des juristes (19 octobre 2026).
- `algerie-avant-colonisation` (trompeur, 7 sources) : Avalon Project, Yale Law School (Université Yale) — archives de textes diplomatiques (traité du 5 septembre 1795, page consultée le 13 novembre 2026) ; Ministère de l’Europe et des Affaires étrangères (Archives diplomatiques) (inventaire non daté, volumes couvrant 1542-1847) ; Centre des Archives diplomatiques de Nantes (ministère des Affaires étrangères) (2013, mis à jour en septembre 2024).
- `ukraine-negocier-poutine` (trompeur, 11 sources) : NPR / WBUR — entretien avec Samuel Charap (RAND Corporation) et Sergey Radchenko (Johns Hopkins University, SAIS), auteurs d’une enquête parue dans Foreign Affairs (6 mai 2024) ; Estelle Nilsson-Julien, Euronews (rubrique de vérification des faits) (24 juillet 2026) ; Vladimir Socor, Jamestown Foundation (centre d’analyse américain) (5 octobre 2022).

**Points fragiles signalés dans les limites des fiches :**
- **Documents lus à travers un résumé ou un compte rendu :**
  - position de l'Agence européenne du médicament, revue du BMJ et méta-analyse de 2026 sur le paracétamol : Euronews et ABC News ;
  - étude Wang et al. (2020) sur l'effet fertilisant du CO2 : notice de Météo-France ;
  - chiffres suédois (MSB) et norvégiens sur les incendies de voitures : ministère de la Transition écologique, AIE et presse spécialisée ;
  - expertise collective Ifremer-CNRS sur l'éolien en mer : communiqué et résumé (synthèse lue en partie) ;
  - décision du Conseil d'État de 2017 sur les tarifs du gaz : analyse publiée par le Conseil d'État ;
  - rapports du HCE sur le sexisme : communiqués ;
  - rétractations des études fondées sur les données de Lynn : Retraction Watch ;
  - audiences de CNews : presse citant Médiamétrie ;
  - décision 2024-6 RIP du Conseil constitutionnel : presse et Club des juristes ;
  - décret de 2022 sur la planification écologique : copie publique de l'Ineris.
- **Données anciennes :**
  - mortalité des oiseaux près des éoliennes (LPO, 2017) et comparaisons américaines (2017) ;
  - recommandations de la HAS sur les traitements hormonaux (2009) ;
  - tâches domestiques (2010) ;
  - estimations de population rom et des gens du voyage (2012-2014) ;
  - contribution budgétaire des immigrés (CEPII, 1979-2011 ; OCDE, données jusqu'en 2018) ;
  - chiffres d'affaires et impôts des GAFAM (2017, avancés par un député) ;
  - carence en iode et QI (OMS, 2002).
- **Sources à manier avec prudence :**
  - Citeo est l'éco-organisme financé par les entreprises qui mettent les emballages sur le marché ;
  - les taux de recyclage diffèrent selon la méthode (67 % ou 75 %) ;
  - aucun sondage lu ne croise l'âge et le sexe pour le vote RN : la fiche sur les jeunes hommes le dit ;
  - la déclaration de Djeddah est lue sur le site du gouvernement ukrainien, partie au conflit ;
  - l'actualité des pourparlers de novembre 2026 repose sur une seule dépêche AP (fiche à revoir le 15 décembre 2026) ;
  - l'issue judiciaire de l'affaire de Saint-Senoux (lectures de contes) n'a pas pu être vérifiée et n'est pas citée ;
  - les programmes de LFI et du RN sont cités comme sources partisanes, attribuées.

**Pages non ouvertes, donc non citées :**
- vie-publique.fr (JavaScript requis, plusieurs pages) ;
- résumé pour décideurs du GIEC (AR6, groupe I), notice du Sénat r24-650, décision 2024-6 RIP sur conseil-constitutionnel.fr, note de France Stratégie sur la planification : permission non accordée à temps ;
- PubMed et PubMed Central (protection anti-robot), HAL (Mayer et Vitale, 2020), OpenEdition ;
- France 3, Ouest-France, franceinfo et France 24 (robots) ;
- fact-checks de l'AFP et des Décodeurs sur le paracétamol et les lectures de contes (introuvables) ;
- Insee Première sur la pauvreté (erreur serveur).

**Reconnaissance des questions.** Après génération, 10 questions menaient déjà à leur fiche. Huit fiches étaient d'abord ignorées par le chargeur de la bibliothèque (plus de 8 faits) : elles ont été allégées. `public/js/cartographie.js` reçoit :
- **18 concepts** : `eolien_oiseaux`, `eolien_mer`, `trv_gaz`, `gafam_impots`, `perpetuite`, `castration`, `roms`, `hommes_discrimines`, `femmes_foyer`, `jeunes_hommes_vote`, `planification`, `propriete_privee`, `referendum_immig`, `algerie_precoloniale`, `ukraine_paix`, `co2_plantes`, `ve_incendies`, `climat_medieval` ;
- **leurs domaines** ;
- **des arguments placés en tête** : un par concept, plus des variantes avec les concepts voisins qui se déclenchent sur les mêmes phrases (`ecologie`, `eolien`, `mer`, `peche`, `europe`, `fiscalite`, `delinquance`, `justice`, `prison`, `origine`, `immigration`, `discrimination`, `femmes`, `feminisme`, `melenchon_lfi`, `gauche`, `logement`, `loi_constitution`, `fn_parti`, `colonisation`, `algerie`, `russie`, `ukraine`).

Comparaison avant/après sur 754 phrases de contrôle (affirmations de la bibliothèque et questions citées dans ce journal) : aucune phrase ne change de fiche.

Variantes familières vérifiées :
- « Les éoliennes massacrent les rapaces » ;
- « Les parcs éoliens offshore font fuir les poissons » ;
- « Google et Amazon ne paient rien au fisc » ;
- « On devrait enfermer à vie les tueurs d'enfants » ;
- « Il faut castrer les pédophiles » ;
- « Le masculinisme progresse chez les jeunes » ;
- « Les insoumis veulent réquisitionner nos maisons » ;
- « La nation algérienne a été inventée par la France » ;
- « Zelensky refuse la paix, il faut négocier avec la Russie » ;
- « Le Doliprane pendant la grossesse donne l'autisme » ;
- « Les voitures électriques brûlent tout le temps » ;
- « Plus de CO2, c'est une planète plus verte ».

Les phrases témoins suivantes gardent leur fiche :
- « Les éoliennes ne servent à rien » ;
- « La pêche française est détruite par les quotas européens » ;
- « Les gens du voyage ne paient pas d'impôts » ;
- « La justice est laxiste » ;
- « Les voitures électriques polluent plus que les thermiques » ;
- « Le réchauffement climatique est d'origine humaine ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Vérifications.** `npm test` : 477 tests, 477 réussis, après la correction ci-dessus. Tests de bout en bout : 38 tests, 38 réussis.

## 18 novembre 2026 — passage de 12 h 15 (UTC)

**Questions testées : 25 nouvelles, retenues sur 66 essayées.** Les autres phrases essayées ont été écartées avant rédaction parce qu'une fiche existante y répondait déjà (ou une fiche voisine qu'il suffira de mieux rattacher), ou parce qu'elles étaient moins centrales dans les discours d'extrême droite. Exemples :
- « Les étrangers touchent le RSA dès leur arrivée » et « Les aides sociales créent un appel d'air » (`immigres-aides`) ;
- « Seulement 10 % des OQTF sont exécutées » (`expulser-tous-etrangers-condamnes`) ;
- « Les mairies financent des mosquées avec nos impôts » (`mosquees-financement-etranger`) ;
- « Le RN veut exonérer les hausses de salaires de 10 % » (`rn-salaires-votes`) ;
- « Le SMIC à 1 600 euros va tuer les petites entreprises » (`smic-detruit-emplois`) ;
- « Le réchauffement vient du soleil » (`rechauffement-origine-humaine`) ;
- « Les associations antiracistes vivent de subventions » (proche de `rn-subventions-associations`) ;
- « Les Arabes ont pratiqué l'esclavage plus longtemps que les Européens » (`esclavage-traite-responsabilite`, rattachement à revoir) ;
- « Il y a dix millions de musulmans en France » (`musulmans-majoritaires-france`, rattachement à revoir) ;
- « La gauche a défendu la pédophilie dans les années 70 » (toujours reporté : sources primaires difficiles à lire en ligne) ;
- « Les jeux vidéo rendent violent », « La gauche veut interdire les jets privés », « Le franc CFA profite à l'Afrique », « Les prières de rue envahissent nos villes » (moins centraux ou données trop minces).

Les 25 questions testées :
1. Le Sénat ne sert à rien, il faut le supprimer.
2. On n'a jamais essayé le RN, il faut leur laisser une chance.
3. Macron, c'est la gauche au pouvoir.
4. Les candidats RN qui tiennent des propos racistes sont des cas isolés.
5. LFI veut donner le droit de vote dès 16 ans.
6. Les retraités paient trop de CSG, on les matraque.
7. Le RN veut baisser la TVA sur cent produits de première nécessité.
8. Les APL font monter les loyers.
9. La cantine gratuite pour tous coûterait une fortune.
10. Les urgences débordent à cause des étrangers.
11. Avec le nucléaire, la France est indépendante en énergie.
12. Les vaccins contre le Covid rendent les femmes stériles.
13. L'Europe nous impose les OGM.
14. La chloroquine soignait le Covid mais on l'a interdite.
15. Le Covid n'était pas plus grave qu'une grippe.
16. Les mariages blancs explosent pour obtenir des papiers.
17. Les pompiers se font caillasser dans les banlieues.
18. Il faut une présomption de légitime défense pour les policiers.
19. Les cambriolages explosent en France.
20. Les écolos veulent interdire les barbecues.
21. LFI a refusé de qualifier le Hamas d'organisation terroriste.
22. France Inter est une radio de gauche payée par nos impôts.
23. L'antisionisme, c'est de l'antisémitisme.
24. Les femmes voilées sont toutes soumises à leur mari.
25. LFI soutient les émeutiers.

Avant ce passage, 7 menaient à une « LACUNE » et 18 à une fiche hors sujet (par exemple `melenchon-crie` pour le Hamas, les émeutes et le vote à 16 ans, `legitime-defense-domicile` pour la présomption de légitime défense des policiers et les cambriolages, `egalite-salariale` pour le voile, `gauche-augmenter-impots` pour France Inter, `rsa-smic` pour les APL).

**Fiches créées : 25.**
- Générateur : `scripts/fiches/quotidien_20261118_1215.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js`.
- Les sources ont été ouvertes et lues le 18 novembre 2026 par cinq agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été validé avant assemblage (règles de l'application, champ `publics`, lectures sans chiffre).

Trois premières sources de chacune :
- `senat-inutile-supprimer` (trompeur, 9 sources) : Légifrance (service public de la diffusion du droit) (4 octobre 1958 (version en vigueur au 23 juillet 2017)) ; Sénat (2026) ; Public Sénat (26 juin 2019 (mis à jour le 12 juillet 2019)).
- `rn-jamais-essaye` (contredit, 7 sources) : Larousse, Journal de l’année (édition 1998) (1998) ; Assemblée nationale (question de Martine David, réponse de Jean-Pierre Chevènement, ministre de l’Intérieur) (5 février 1998) ; Alexis Gibellini, La Grande Conversation (Terra Nova) (18 mars 2026).
- `macron-president-de-gauche` (trompeur, 8 sources) : Paul Dutronc-Postel, Brice Fabre, Chloé Lallemand, Nolwenn Loisel, Lukas Puschnig — Institut des politiques publiques (mars 2022) ; France Stratégie (service du Premier ministre) (9 octobre 2023) ; Public Sénat (19 novembre 2017).
- `rn-candidats-racistes-cas-isoles` (trompeur, 5 sources) : Raphaël Marchal, LCP (La Chaîne parlementaire) (4 juillet 2024 (mis à jour le 5 juillet 2024)) ; AFP, publié par The Times of Israel (édition française) (9 juillet 2024) ; Maxence Kagni, LCP (La Chaîne parlementaire) (4 novembre 2022 (mis à jour le 25 juillet 2023)).
- `lfi-vote-16-ans` (confirmé, 6 sources) : Assemblée nationale — M. Lachaud et les députés du groupe La France insoumise (25 mars 2026) ; Emma Bador-Fritche, Public Sénat (16 octobre 2026) ; Assemblée nationale — Céline Hervieu, Arthur Delaporte, Emmanuel Grégoire et huit autres députés (28 octobre 2025).
- `retraites-csg-matraquage` (trompeur, 6 sources) : Direction de la sécurité sociale (ministère chargé de la Sécurité sociale), lettre publiée par l’Assurance retraite (11 décembre 2025) ; Assemblée nationale (XVe législature) (question publiée le 5 février 2019, réponse publiée le 11 mai 2021) ; Valentin Bontemps, Public Sénat (20 septembre 2018).
- `rn-tva-zero-cent-produits` (plutôt exact, 4 sources) : Institut Montaigne (chiffrage des programmes) (juin 2024 (date de publication non affichée sur la page)) ; Romain David, Public Sénat (27 juin 2024) ; Assemblée nationale, proposition déposée par Caroline Parmentier et sept autres députés du Rassemblement national (24 juin 2025).
- `apl-font-monter-loyers` (plutôt exact, fiabilité « estimation », 5 sources) : Gabrielle Fack — Économie et Statistique n° 381-382 (Insee) (2005) ; Céline Grislain-Letrémy et Corentin Trevien, Insee (14 novembre 2014) ; Céline Grislain-Letrémy et Corentin Trevien, Banque de France (30 janvier 2023).
- `cantine-gratuite-cout` (opinion, 6 sources) : Sénat (question publiée le 13 novembre 2025, réponse publiée le 22 janvier 2026) ; Virginie Fauvel avec l’AFP, Localtis (Banque des Territoires), compte rendu du rapport public annuel 2020 de la Cour des comptes (25 février 2020) ; Ipsos, étude réalisée pour l’administration (publiée par le ministère des Solidarités) (mai 2021).
- `urgences-debordent-etrangers` (contredit, 6 sources) : Vie publique (Direction de l’information légale et administrative), à propos du rapport de la Cour des comptes du 19 novembre 2024 (25 novembre 2024) ; La rédaction d’Infirmiers.com, compte rendu d’une étude de la DREES du 31 octobre 2024 (31 octobre 2024) ; Sénat (question publiée le 3 octobre 2024, réponse publiée le 29 mai 2025).
- `nucleaire-independance-energetique` (trompeur, 6 sources) : SDES (service statistique du ministère de la Transition écologique) (septembre 2026) ; SDES (service statistique du ministère de la Transition écologique) (4 mars 2026) ; Connaissance des Énergies (4 juin 2012, mis à jour le 5 juin 2024).
- `vaccins-covid-sterilite-femmes` (contredit, 5 sources) : Allo Docteurs (France Télévisions), d’après une vérification de l’AFP (16 décembre 2020) ; Boston University School of Public Health — communiqué (EurekAlert!) sur une étude publiée dans l’American Journal of Epidemiology (24 janvier 2022) ; Université de Linköping (Suède) — communiqué sur une étude publiée dans Communications Medicine (5 février 2026).
- `europe-impose-ogm` (trompeur, 6 sources) : Ministère de l’Agriculture, de l’Agroalimentaire et de la Forêt (communiqué de Stéphane Le Foll) (15 avril 2016) ; AFP, dépêche reprise par Terre-net (6 janvier 2021) ; Commission européenne (réponse transmise au Parlement européen) (2026 (résolution du 11 février 2026, décision du 10 mars 2026)).
- `chloroquine-covid-interdite` (contredit, 8 sources) : RECOVERY Collaborative Group — The New England Journal of Medicine (texte sur PubMed Central) (8 octobre 2020) ; Université de Bristol — communiqué sur les résultats de l’essai Solidarity de l’OMS (4 décembre 2020) ; Kerry Cullinan, Health Policy Watch (9 janvier 2025).
- `covid-pas-plus-grave-que-grippe` (contredit, 6 sources) : DREES, Inserm-CépiDc et Santé publique France (14 décembre 2022) ; Nathalie Blanpain, Insee (Insee Première n° 1951) (6 juin 2023) ; Santé publique France (Bulletin épidémiologique hebdomadaire, 2025, n° 17), Sibylle Bernard-Stoecklin et al. (14 octobre 2025).
- `mariages-blancs-papiers` (trompeur, 5 sources) : Assemblée nationale, commission des lois — rapporteur Éric Michoux (16 juin 2025) ; Sénat, commission des lois (2006) ; Insee — Vanessa Bellamy (mars 2017).
- `pompiers-caillasses-banlieues` (trompeur, 6 sources) : Observatoire national de la délinquance et des réponses pénales (ONDRP) — Aurélien Langlade (décembre 2018) ; Public Sénat (11 décembre 2019) ; Frédéric Fortin, Localtis (Banque des Territoires) (12 décembre 2019).
- `presomption-legitime-defense-policiers` (opinion, fiabilité « debat », 6 sources) : Sénat, commission des lois — rapporteure Lauriane Josende (10 novembre 2026) ; LCP (La Chaîne parlementaire) (7 juillet 2026) ; Maire info (7 juillet 2026).
- `cambriolages-explosent` (contredit, 5 sources) : SSMSI (service statistique ministériel de la sécurité intérieure) (mars 2022) ; SSMSI (janvier 2024) ; SSMSI et Insee (16 mai 2023).
- `ecolos-interdire-barbecue` (trompeur, 6 sources) : AFP, publié par CBS News (30 août 2022) ; AFP, publié par L’info durable (31 août 2022) ; Hannah Thompson, Connexion France (2 septembre 2022).
- `lfi-hamas-terroriste` (plutôt exact, 8 sources) : François Vignal, Public Sénat (9 octobre 2023 (mis à jour le 10 octobre 2023)) ; AFP, repris par The Times of Israel (édition française) (10 octobre 2023) ; Sud Radio (17 octobre 2023).
- `france-inter-gauche-impots` (opinion, fiabilité « debat », 7 sources) : LCP Assemblée nationale (20 novembre 2024) ; Conseil d'État (4 juillet 2025) ; Institut CSA (avril 2026).
- `antisionisme-antisemitisme` (opinion, fiabilité « debat », 7 sources) : Assemblée nationale (XVe législature) (3 décembre 2019) ; The Times of Israel (édition française) (3 décembre 2019) ; Maya Hertig Randall et Catherine Imbeck, faculté de droit de l'université de Genève, pour le Service de lutte contre le racisme de la Confédération suisse (6 novembre 2020).
- `femmes-voilees-soumises` (contredit, 5 sources) : Lucas Drouhot, Patrick Simon (Ined) et Vincent Tiberj, Insee (enquête Trajectoires et Origines 2, Ined-Insee) (11 avril 2023) ; A. Jacquet et S. Montpetit, université de Warwick (juillet 2026) ; Ifop pour la revue Écran de veille (novembre 2025 (terrain du 8 août au 2 septembre 2025)).
- `lfi-soutien-emeutiers` (trompeur, 6 sources) : Assemblée nationale (Mathilde Panot, LFI-Nupes ; réponse d’Élisabeth Borne) (séance du 4 juillet 2023 (publiée au Journal officiel le 5 juillet 2023)) ; Europe 1 (4 juillet 2023) ; Ifop, département Opinion et stratégies d’entreprise (Jérôme Fourquet) (juillet 2023).

**Points fragiles signalés dans les limites des fiches :**
- **Documents lus à travers un résumé ou un compte rendu :**
  - rapport de la Cour des comptes et étude de la DREES sur les urgences (Vie publique, Infirmiers.com) ;
  - rapport de la Cour des comptes de 2025 sur les aides au logement (Localtis) ;
  - études de Boston et de Linköping sur la fertilité (communiqués) ; résultats de l'essai Solidarity (communiqué de l'université de Bristol) ;
  - rapport du Sénat sur les agressions de sapeurs-pompiers (presse) ; avis du Défenseur des droits sur la présomption de légitime défense (Maire info, Club des juristes) ;
  - rapport de l'Arcom et mise en demeure de Radio France (presse) ;
  - études du Conseil des prélèvements obligatoires sur la TVA (Institut Montaigne) ;
  - programme présidentiel 2022 du RN (exposé des motifs d'une proposition de loi RN et Institut Montaigne) ; programme de LFI (amendement déposé et Public Sénat : les sites de LFI n'ont pas pu être ouverts).
- **Données anciennes :** études sur les APL (1973-2016) ; enquête Cnesco sur la cantine (2017) ; signalements de mariages de complaisance (2004) ; agressions de pompiers (série ONDRP jusqu'en 2017) ; arrêtés préfectoraux sur les feux (2013-2014) ; étude qualitative sur le voile intégral (2011) ; collège électoral sénatorial (données 2011).
- **Sources à manier avec prudence :**
  - le seul rapport récent sur les mariages de complaisance est celui d'un député du groupe UDR, allié du RN (Assemblée nationale, 2025) : il n'est utilisé que pour ce qu'il reconnaît (un phénomène « mal connu », faute de données) ;
  - le sondage Ifop pour la revue Écran de veille sur le voile est contesté et son échantillon de femmes voilées est petit (149) ; le document de travail de Warwick n'est pas encore publié ;
  - les résultats de la CNCDH par proximité partisane reposent sur de petits sous-groupes ; la fiche sur les candidats RN signale aussi deux faits défavorables (centre droit moins tolérant que le RN ; préjugés antisémites au même niveau chez les sympathisants LFI et RN) ;
  - Inf'OGM (association critique) et Que Choisir pour les positions des groupes au Parlement européen sur les nouvelles techniques génomiques ;
  - les programmes et textes de LFI et du RN sont cités comme sources partisanes, attribuées.

**Pages non ouvertes, donc non citées :** vie-publique.fr (JavaScript requis, plusieurs pages) ; sites de LFI (melenchon.fr, melenchon2027.fr, programme.lafranceinsoumise.fr) ; Légifrance pour l'article L435-1 du code de la sécurité intérieure et bilan 2025 du SSMSI (permission non accordée à temps) ; fiches de la DREES sur le niveau de vie des retraités ; Interstats et pages du ministère de l'Intérieur (erreur du site) ; Observatoire des violences envers les sapeurs-pompiers (accès refusé) ; avis de rétractation sur PubMed (page vide) ; pages DGCCRF, Europe 1, Slate, i24news, Universalis, HAL, Ined (erreurs ou robots).

**Reconnaissance des questions.** Après génération, 8 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit :
- **25 concepts** : `senat_suppr`, `rn_essayer`, `macron_gauche`, `rn_brebis`, `vote_16`, `csg_retraites`, `tva_zero`, `apl_loyers`, `cantine_gratuite`, `urgences_etrangers`, `nucleaire_indep`, `vaccin_sterilite`, `ogm`, `chloroquine`, `covid_grippe`, `mariages_blancs`, `pompiers_agresses`, `presomption_ld`, `cambriolages`, `barbecue`, `hamas_lfi`, `france_inter`, `antisionisme`, `voile_soumission`, `emeutes_lfi` ;
- **leurs domaines** ;
- **des arguments placés en tête** : un par concept, plus des variantes avec les concepts voisins qui se déclenchent sur les mêmes phrases (`fiscalite`, `tva_energie`, `gauche`).
- Le concept `hamas_lfi` exige un lien avec LFI, la gauche ou le terrorisme : sans cela, « Reconnaître l'État de Palestine, c'est récompenser le Hamas » et « L'UNRWA finance le Hamas » étaient détournées de leur fiche.

Comparaison avant/après sur 551 phrases de contrôle (affirmations de la bibliothèque et questions citées dans ce journal) : 20 phrases changent de fiche, toutes vers la nouvelle fiche qui leur répond (dont « LFI soutient le Hamas », « LFI refuse de dire que le Hamas est terroriste » et « Le Sénat ne sert à rien, LFI veut le supprimer », qui menaient à `melenchon-crie`) ; aucune autre phrase ne change.

Variantes familières vérifiées (toutes mènent à la bonne fiche) :
- « Laissons sa chance à Bardella, on n'a jamais essayé » ;
- « Macron est un socialiste » ;
- « Les dérapages des candidats du RN, ce sont quelques brebis galeuses » ;
- « Les APL, ça finit dans la poche des propriétaires » ;
- « Les sans-papiers encombrent les urgences » ;
- « Le vaccin Pfizer provoque des fausses couches » ;
- « Raoult avait raison sur l'hydroxychloroquine » ;
- « Le Covid, c'était une grippette » ;
- « Les policiers devraient bénéficier de la légitime défense automatique » ;
- « Radio France, c'est des gauchistes » ;
- « Le voile est imposé par les maris » ;
- « Mélenchon refuse d'appeler au calme pendant les émeutes ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Corrections après un premier `npm test`.**
- La fiche sur le voile citait un sondage contesté sans formule d'attribution reconnue par le test de ligne éditoriale : le fait commence désormais par « Selon un sondage Ifop pour la revue Écran de veille, contesté, … ».
- La question témoin « Les chômeurs profitent du système » menait à la fiche sur les APL à cause du mot-clé « apl proprietaires profitent » : il devient « apl poche des proprietaires ». La question témoin mène de nouveau à `chomeurs-travailler`, et « Les APL, ça finit dans la poche des propriétaires » mène toujours à la fiche sur les APL.

**Vérifications.** `npm test` : 477 tests, 477 réussis, après les corrections ci-dessus. Tests de bout en bout : 38 tests, 38 réussis.

## 18 novembre 2026 — passage de 20 h 13 (UTC)

**Questions testées : 25 nouvelles, retenues sur 47 essayées.** Les autres phrases essayées ont été écartées avant rédaction parce qu'une fiche existante y répondait déjà (ou presque), ou parce qu'elles étaient moins centrales. Exemples :
- « La note Terra Nova prouve que la gauche a abandonné les ouvriers » (`ouvriers-vote-rn`) ;
- « La délinquance des mineurs explose » (`excuse-de-minorite`) ;
- « Les antifas devraient être classés comme terroristes » (`ultragauche-ultradroite-violence`) ;
- « LFI veut supprimer l'école privée » (`ecole-privee-meilleure`) ;
- « Les immigrées font beaucoup plus d'enfants que les Françaises » (fiches sur la démographie, rattachement à revoir) ;
- « Les patrons du CAC 40 méritent leurs salaires » (`dividendes-salaires`, rattachement à revoir) ;
- « LFI a soutenu Adrien Quatennens » (déjà évoqué dans `melenchon-autoritaire`) ;
- « Les journalistes votent tous à gauche », « La gauche admire Cuba », « La gauche veut faire de l'Aïd un jour férié », « Le 11 septembre était un complot américain », « La police de proximité n'a jamais marché » (moins centraux, données trop minces ou déjà traités en partie).

Les 25 questions testées :
1. La Turquie va entrer dans l'Union européenne.
2. Au Royaume-Uni, des gangs pakistanais ont violé des milliers de filles et on l'a caché.
3. En Afrique du Sud, on massacre les fermiers blancs.
4. Macron veut envoyer nos enfants mourir en Ukraine.
5. LFI n'a pas défendu Boualem Sansal.
6. C'est la Chambre du Front populaire qui a voté les pleins pouvoirs à Pétain.
7. La gauche veut déboulonner les statues et effacer notre histoire.
8. De Gaulle voterait RN aujourd'hui.
9. La France a abandonné les harkis et ne l'a jamais reconnu.
10. Les Italiens et les Portugais se sont intégrés, pas les Maghrébins.
11. On ne peut plus donner une fessée à ses enfants, l'État s'en mêle.
12. On nous interdit l'école à la maison.
13. Les franchises médicales responsabilisent les patients, la santé est trop gratuite.
14. Les masques ne servaient à rien contre le Covid.
15. Les vaccins provoquent l'autisme.
16. Les réfugiés retournent en vacances dans leur pays.
17. Il faudrait autoriser les Français à porter une arme pour se défendre.
18. Les policiers se suicident parce que l'État les lâche.
19. L'abattage rituel sans étourdissement est cruel, il faut l'interdire.
20. La France a trop de communes, le millefeuille administratif coûte une fortune.
21. La loi SRU oblige les villes à construire des HLM pour des cas sociaux.
22. Les livreurs Uber ont choisi d'être indépendants, ils sont libres.
23. Les panneaux solaires ne sont pas recyclables.
24. Interdire les jets privés ne sert à rien pour le climat.
25. LFI veut interdire les licenciements boursiers, c'est impossible.

Avant ce passage, 12 menaient à une « LACUNE » et 13 à une fiche hors sujet (par exemple `souverainete-populaire` pour la Turquie, `brexit-succes` pour les gangs britanniques, `melenchon-crie` pour Boualem Sansal et les licenciements boursiers, `judeo-bolchevisme-histoire` pour les pleins pouvoirs, `rsa-smic` pour les franchises médicales, `services-publics-moyens` pour l'école à la maison).

**Fiches créées : 25.**
- Générateur : `scripts/fiches/quotidien_20261118_2013.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js`.
- Les sources ont été ouvertes et lues le 18 novembre 2026 par cinq agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été contrôlé avant assemblage (règles de l'application, politique documentaire, champ `publics`, lectures sans chiffre).
- Deux fiches dépassaient la limite de 8 faits (`franchises-medicales-responsabiliser`, `port-arme-autodefense`) : un fait redondant ou moins solide a été retiré de chacune (son contenu reste dans le passage de la source).

Trois premières sources de chacune :
- `turquie-adhesion-ue` (contredit, 7 sources) : Conseil de l'Union européenne (page revue le 16 décembre 2025) ; Commission européenne, DG Élargissement (consultée le 18 novembre 2026) ; Parlement européen (17 juin 2026).
- `grooming-gangs-royaume-uni` (plutôt exact, 7 sources) : Louise Casey pour le ministère de l’Intérieur britannique (Home Office), gov.uk (16 juin 2025) ; Gouvernement britannique, ministère de l’Intérieur (Home Office), gov.uk (16 juin 2025 (mis à jour le 15 janvier 2026)) ; Ministère de l’Intérieur britannique (Home Office), gov.uk (15 décembre 2020).
- `afrique-du-sud-fermiers-blancs` (contredit, 8 sources) : AFP (dépêche publiée par La Dernière Heure) (22 mai 2025) ; Africa Check (republié par Polity) (27 mai 2025) ; Gareth Newham, Institute for Security Studies (ISS Today), publié par Daily Maverick (26 mai 2025).
- `macron-soldats-ukraine` (trompeur, 8 sources) : Ludovic Fau, LCP (La Chaîne parlementaire) (27 février 2024) ; Public Sénat (27 février 2024) ; LCP (La Chaîne parlementaire) (12 mars 2024).
- `lfi-boualem-sansal` (plutôt exact, 7 sources) : Parlement européen, Observatoire législatif (OEIL) (23 janvier 2025) ; HowTheyVote.eu (données ouvertes des votes du Parlement européen) (23 janvier 2025) ; Toute l’Europe (mis à jour le 20 octobre 2026).
- `pleins-pouvoirs-petain-front-populaire` (trompeur, 8 sources) : Public Sénat (10 juillet 2019) ; Assemblée nationale (10 juillet 2019) ; Benoît Kermoal, Fondation Jean-Jaurès (10 juillet 2020).
- `statues-deboulonner-histoire` (trompeur, 6 sources) : Présidence de la République (Élysée) (14 juin 2020) ; Héléna Berkaoui, Public Sénat (11 juin 2020) ; RCI Martinique (22 mai 2020).
- `de-gaulle-voterait-rn` (opinion, 5 sources) : Arthur Bamas, Public Sénat (2 juillet 2020) ; Public Sénat (7 janvier 2025) ; Public Sénat (20 février 2018).
- `harkis-abandon-reconnaissance` (trompeur, 5 sources) : Présidence de la République (Élysée) (20 septembre 2021) ; Assemblée nationale (Gouvernement) (19 octobre 2021) ; Commission nationale indépendante de reconnaissance et de réparation des préjudices subis par les harkis (CNIH) (données au 13 mars 2025).
- `italiens-portugais-integration-maghrebins` (trompeur, 8 sources) : Olivier Desouches, revue Hommes & Migrations (Musée national de l'histoire de l'immigration) (1er septembre 2011) ; École normale supérieure, département d'histoire (non datée) ; Insee, Ined (enquête Trajectoires et Origines 2) (5 juillet 2022 (actualisé le 23 février 2023)).
- `fessee-interdite-etat` (plutôt exact, 6 sources) : Sénat (10 juillet 2019) ; Public Sénat (29 novembre 2018) ; Global Initiative to End All Corporal Punishment of Children (ONG) (novembre 2024).
- `instruction-en-famille-interdite` (trompeur, 5 sources) : Conseil constitutionnel (13 août 2021) ; Conseil d'État (13 décembre 2022) ; Assemblée nationale (Journal officiel) (19 mars 2024).
- `franchises-medicales-responsabiliser` (trompeur, 8 sources) : Vidal (2024) ; Service-Public.fr (Direction de l’information légale et administrative) (16 septembre 2026) ; LCP-Assemblée nationale (24 juillet 2026).
- `masques-covid-inutiles` (trompeur, 9 sources) : Cochrane (Karla Soares-Weiser, rédactrice en chef de la Cochrane Library) (10 mars 2023 (mis à jour en juin 2024)) ; Cowles Foundation, université Yale (J. Abaluck, L. H. Kwong, M. Mobarak et al.), document de travail CFDP 2284R (avril 2021, révisé en mai 2022) ; American College of Physicians (éditeur des Annals of Internal Medicine) (18 novembre 2020).
- `vaccins-autisme` (contredit, 6 sources) : Robert Roos, CIDRAP (université du Minnesota) (6 janvier 2011) ; Helen Branswell, STAT (4 mars 2019) ; Statens Serum Institut (Danemark), sur une étude publiée dans Annals of Internal Medicine (15 juillet 2025).
- `refugies-vacances-pays-origine` (trompeur, 6 sources) : Service-Public.fr (Direction de l’information légale et administrative) (vérifié le 1er juillet 2026) ; Office français de protection des réfugiés et apatrides (OFPRA) (juin 2025) ; Assemblée nationale (question de Bruno Bilde, député non inscrit ; réponse du ministère de l’Intérieur) (18 septembre 2018 (question) ; 5 février 2019 (réponse)).
- `port-arme-autodefense` (trompeur, 6 sources) : Service-Public.fr (Direction de l’information légale et administrative) (vérifié le 24 octobre 2025) ; Service-Public.fr (Direction de l’information légale et administrative) (vérifié le 5 juin 2026) ; Harvard Injury Control Research Center, Harvard T.H. Chan School of Public Health (consulté le 18 novembre 2026).
- `suicides-policiers` (trompeur, 5 sources) : Sénat (président : Michel Boutant ; rapporteur : François Grosdidier) (27 juin 2018) ; Public Sénat (3 juillet 2018 (mis à jour le 12 juillet 2018)) ; Assemblée nationale (question d’Olivier Dassault, LR ; réponse du ministère de l’Intérieur) (21 novembre 2017 (question) ; 1er mai 2018 (réponse)).
- `abattage-rituel-etourdissement` (opinion, fiabilité « debat », 4 sources) : Cour de justice de l’Union européenne (17 décembre 2020) ; Assemblée nationale, commission des affaires économiques (rapporteurs : Christophe Barthès et Thierry Benoît) (28 mai 2025) ; Assemblée nationale (question de Marc Le Fur, UMP ; réponse du ministère de l’Agriculture) (19 octobre 2010 (question) ; 2 novembre 2010 (réponse)).
- `communes-millefeuille-administratif` (trompeur, 5 sources) : Direction générale des collectivités locales (DGCL), ministère de l’Intérieur (avril 2025) ; Cour des comptes (mars 2023) ; Thomas Beurey, Localtis (Banque des Territoires, groupe Caisse des dépôts) (29 mai 2024).
- `loi-sru-logements-sociaux` (trompeur, 7 sources) : Ministère de la Transition écologique (ministère chargé du Logement) (29 juillet 2020 (mis à jour, version lue en novembre 2026)) ; Ministère de la Transition écologique (communiqué) (11 avril 2024) ; Catherine Bernard, Localtis (Banque des Territoires) (11 avril 2024).
- `livreurs-plateformes-independants` (trompeur, 7 sources) : Légifrance — Cour de cassation (4 mars 2020) ; Dalloz actualité (texte de l’arrêt de la Cour de cassation) (28 novembre 2018) ; Parlement européen et Conseil de l’Union européenne (Journal officiel de l’UE, EUR-Lex) (23 octobre 2024).
- `panneaux-solaires-recyclage` (contredit, 5 sources) : Soren (éco-organisme agréé pour les panneaux photovoltaïques) (juillet 2026) ; Pierre Thouverez, Techniques de l’Ingénieur (entretien avec Nicolas Defrenne, directeur général de Soren) (3 septembre 2025) ; ADEME (service « Que faire de mes objets et déchets ») (consulté le 18 novembre 2026).
- `jets-prives-interdiction` (trompeur, 6 sources) : Springer Nature via EurekAlert! (étude de Stefan Gössling et al., Communications Earth & Environment) (7 novembre 2024) ; CBC News (Radio-Canada anglais) (novembre 2024 (corrigé le 12 novembre 2024)) ; Assemblée nationale, commission du développement durable (rapporteur Julien Bayou) (29 mars 2023).
- `lfi-licenciements-boursiers` (opinion, fiabilité « debat », 8 sources) : Conseil constitutionnel (12 janvier 2002) ; Conseil constitutionnel (27 mars 2014) ; Ministère du Travail (Code du travail numérique) (version en vigueur, consultée le 18 novembre 2026).

**Points fragiles signalés dans les limites des fiches :**
- **Documents lus à travers un résumé ou un compte rendu :**
  - rapport Jay sur Rotherham (note du LGiU) ; audit Casey et résolution du Parlement européen sur la Turquie lus en partie (documents très longs) ;
  - rapport de la Cour des comptes sur l'instruction en famille (dépêche AFP) et rapport de 2026 sur les franchises (Caducee.net, LCP) ;
  - méta-analyse sur les châtiments corporels et études danoises sur les vaccins (communiqués, presse) ; essai du Bangladesh sur les masques (document de travail de Yale) ;
  - étude de Gössling et al. sur les jets privés (communiqué de l'éditeur, CBC) ; étude de l'Ancols sur l'éligibilité au logement social (Localtis) ; rapport Ravignon sur le coût du millefeuille (Localtis) ;
  - avis de l'Anses et de l'EFSA sur l'abattage (via l'arrêt de la CJUE et le rapport de l'Assemblée) ; jurisprudence de la CNDA (base AIDA, attribuée).
- **Données anciennes :** expérience de la RAND (1971-1982) ; étude IRDES sur les franchises (2008) ; taux de suicide des policiers (2008-2017, aucune série officielle récente lue) ; chiffres de l'abattage rituel (ministère sans données récentes, chiffres de 2008 exclus des faits) ; chômage des descendants d'immigrés (2013-2018) ; revenus des locataires HLM (2017) ; données de l'AIE sur le solaire (2022) ; violences sexuelles sur enfants au Royaume-Uni (Full Fact, 2011-2016).
- **Sources à manier avec prudence :**
  - chiffres de meurtres de fermiers sud-africains issus surtout d'AfriForum, rapportés par l'AFP, l'ISS et Africa Check (attribués) ;
  - HowTheyVote.eu (données ouvertes, pas le procès-verbal officiel) pour le détail des votes LFI sur Boualem Sansal ; les explications de vote des députés LFI n'ont pas été lues, aucune motivation ne leur est prêtée ;
  - répartition droite/gauche du vote du 10 juillet 1940 (Hérodote.net, attribué) et chiffres socialistes (Fondation Jean-Jaurès, proche du PS) ; 569 ou 570 voix « pour » selon les sources ;
  - rapport parlementaire sur l'instruction en famille rédigé par des députés de la Droite républicaine et de l'UDR, cité seulement pour ce qu'il reconnaît ;
  - chiffres de recyclage des panneaux solaires fournis par Soren, qui gère la filière (aucun audit indépendant lu) ;
  - sondage Ifop pour la Fondation pour l'enfance sur les violences éducatives (37 % ou 41 % selon le document : 37 % retenu) ;
  - position du RN sur l'abattage rituel connue par une déclaration de Marine Le Pen en 2017 (programme actuel non lu) ; programme de LFI sur les licenciements boursiers non lu (position rapportée par des documents de l'Assemblée ; les deux propositions d'interdiction citées viennent du groupe GDR et d'un député écologiste).

**Pages non ouvertes, donc non citées :** vie-publique.fr (robots, plusieurs pages) ; Légifrance pour la loi de 2022 sur les harkis et l'article 122-5 du code pénal ; CESEDA et décisions de la CNDA sur cnda.fr ; EUR-Lex pour le règlement de 2009 sur l'abattage ; DREES sur le renoncement aux soins ; page détaillée du scrutin n° 1570 de l'Assemblée (lu dans l'annexe officielle du compte rendu) ; site de LFI (melenchon2027.fr) ; Transport & Environment ; CDC (FastStats) ; PubMed Central (captcha) ; Ined (présentation de TeO2) ; résolution du Parlement européen du 7 mai 2025 sur la Turquie (fichier illisible).

**Reconnaissance des questions.** Après génération, 12 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit :
- **23 concepts** : `turquie_ue`, `grooming_gangs`, `sansal`, `pleins_pouvoirs`, `statues`, `de_gaulle_rn`, `harkis`, `integration_europeens`, `fessee`, `ief`, `franchises`, `masques`, `vaccin_autisme`, `refugies_vacances`, `port_arme`, `suicides_policiers`, `abattage_rituel`, `communes`, `sru`, `livreurs`, `solaire_recyclage`, `jets_prives`, `licenciements_boursiers` ;
- **leurs domaines** ;
- **des arguments placés en tête** : un par concept, plus des variantes de `integration_europeens` avec les concepts voisins qui se déclenchent sur les mêmes phrases (`histoire_migrations`, `origine`, `immigration`).
- Le concept `integration_europeens` exige une comparaison avec d'autres origines (« pas les… », « contrairement aux… », « alors que… ») : sans comparaison, la phrase témoin « Les immigrés italiens des années 50 se sont bien intégrés » reste orientée vers `france-pays-immigration`, comme l'exige le test de compréhension.
- Le concept `abattage_rituel` exige « rituel », « halal », « casher » ou « étourdissement », pour ne pas capter la fiche sur l'abattage des troupeaux (`dermatose-nodulaire-abattage`).

Comparaison avant/après sur 797 phrases de contrôle (affirmations de la bibliothèque et questions citées dans ce journal) : 2 phrases changent de fiche, toutes deux vers la nouvelle fiche qui leur répond (« La gauche veut interdire les jets privés », jusque-là sans réponse, et « Le vaccin contre la rougeole donne l'autisme », qui menait à `vaccins-obligatoires-enfants`) ; aucune autre phrase ne change.

Variantes familières vérifiées (toutes mènent à la bonne fiche) :
- « Les Maghrébins ne s'intègrent pas, contrairement aux Italiens » ;
- « Les Arabes ne se sont jamais intégrés alors que les Portugais oui » ;
- « L'école à la maison est interdite à cause des islamistes » ;
- « Il faut armer les Français pour qu'ils se défendent » ;
- « Le Front populaire a voté pour Pétain » ;
- « Les fermiers blancs sont massacrés en Afrique du Sud ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Correction après un premier `npm test`.** La phrase témoin « Les immigrés italiens des années 50 se sont bien intégrés » (test de compréhension, cas « nuance ») menait à la nouvelle fiche sur les Italiens et les Maghrébins au lieu de `france-pays-immigration` : le concept `integration_europeens` exige désormais une comparaison explicite avec d'autres origines (voir plus haut).

**Vérifications.** `npm test` : 477 tests, 477 réussis, après la correction ci-dessus. Tests de bout en bout : 38 tests, 38 réussis.

## 18 novembre 2026 — Linux, applis mobiles et moteur interne (demande du propriétaire)

**Linux.** Premiers retours : le site « ne fonctionne pas sous Linux ». Firefox n'a pas pu être installé ici ; le problème a été cherché en simulant dans Chromium, avec l'identité d'un Firefox Linux, les navigateurs verrouillés courants sous Linux (Firefox en navigation privée, cookies bloqués, LibreWolf, Tor Browser).
- **Cause trouvée :** ces navigateurs annoncent `serviceWorker` mais renvoient `undefined` ou lèvent une `SecurityError` à l'accès. L'exception arrêtait le démarrage avant le chargement de la base : page presque vide, bibliothèque à zéro fiche.
- **Correction :** démarrage protégé (`public/js/app.js`).
- **Garde-fous :**
  - `tests/e2e/navigateurs-linux.test.js` : 7 scénarios (service worker absent ou interdit, stockage interdit, Cache API interdite, IndexedDB absente, `crypto.subtle` absent, tout à la fois). Il échoue sur l'ancienne version et passe sur la nouvelle.
  - `tests/unit/compatibilite.test.js` interdit désormais tout accès direct à `navigator.serviceWorker.…`.
- Si le problème signalé était autre (affichage, police…), il faudra une capture ou le nom du navigateur.

**Applis mobiles (préparation).** Icônes PNG (site installable, App Store 1024 px sans transparence, Google Play), manifeste complet, balises iOS, `npm run build:mobile` (base embarquée, sans service worker, Tipeee masqué par défaut), `capacitor.config.json`, guide `docs/MOBILE.md` avec les points à décider (dons et règles des boutiques, confidentialité, mises à jour de la base).

**Moteur interne de fiches (sans IA, sans Claude).** `scripts/moteur/` et `.github/workflows/moteur.yml`, chaque nuit à 03 h 41 UTC : programme *L'Avenir en commun* (relevé hebdomadaire de melenchon2027.fr), neuf chiffres Eurostat, questions sans réponse (bouton opt-in du site et `data/moteur/questions.txt`), fiches de repères sans verdict avec garde-fous (validation, politique documentaire, aucune phrase de contrôle détournée, tests complets ; sinon brouillon), proposées en pull request. Collecteur séparé `worker-questions/` (texte seul, nettoyé, sans IP), non déployé : le site ne fait toujours aucune requête tant que `GTP_QUESTIONS_BASE` n'est pas configuré. Guide : `docs/MOTEUR.md`. Le premier relevé réel du programme et d'Eurostat se fait sur GitHub Actions (ces sites ne sont pas joignables depuis l'environnement de travail).

**Vérifications.** `npm test` : 492 tests, 492 réussis. Tests de bout en bout : 46 tests, 46 réussis (dont les 7 scénarios Linux et la demande de fiche opt-in).


## 19 novembre 2026 — passage de 06 h 13 (UTC)

**Questions testées : 25.**
1. C'est la gauche qui a supprimé des postes de policiers et de gendarmes.
2. Macron a bradé Alstom aux Américains.
3. Nos ancêtres sont les Gaulois.
4. Le GIEC est un organisme politique, pas scientifique.
5. Le trou de la couche d'ozone, c'était du bluff écolo.
6. Hollande a cassé la politique familiale, c'est pour ça que les Français font moins d'enfants.
7. La France n'a pas voté un budget à l'équilibre depuis 1974.
8. Il faut faire comme l'Allemagne avec les lois Hartz.
9. Les Anglais paient la France pour retenir les migrants à Calais.
10. On va nous imposer un passeport carbone individuel.
11. Les hommes sont autant victimes de violences conjugales que les femmes.
12. Au Portugal, la dépénalisation des drogues a été un échec.
13. Les salles de shoot attirent les dealers et la délinquance.
14. Les délinquants sont de plus en plus jeunes.
15. Trump a fait baisser la criminalité à Washington en envoyant la Garde nationale.
16. Il y a des prières de rue partout en France.
17. Il faut une TVA sociale pour baisser le coût du travail.
18. LFI veut sortir de l'OTAN, on serait sans défense.
19. Les journalistes sont tous de gauche.
20. L'autonomie de la Corse, c'est la fin de la République.
21. Le harcèlement de rue est une invention des féministes.
22. La dissolution de 2024 a été décidée pour faire gagner le RN.
23. La France donne des milliards à l'Autorité palestinienne.
24. Le Nutri-score est une arnaque contre nos produits du terroir.
25. Les fonctionnaires européens ne paient pas d'impôts.

Avant ce passage, 16 menaient à une « LACUNE » et 9 à une fiche hors sujet (par exemple `delinquance-partout` pour les violences conjugales, les salles de shoot, l'âge des délinquants et Washington ; `impots-assistanat` pour la TVA sociale ; `melenchon-crie` pour LFI et l'OTAN ; `medias-concentration` pour les opinions des journalistes ; `fonctionnaires-salaires-prive` pour l'impôt des fonctionnaires européens ; `femmes-sortir-soir-migrants` pour le harcèlement de rue). D'autres phrases essayées étaient déjà couvertes par une fiche pertinente et ont été remplacées (OQTF, Smic de LFI, migrants et HLM, RSA des étrangers).

**Fiches créées : 25.**
- Générateur : `scripts/fiches/quotidien_20261119_0613.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js`.
- Les sources ont été ouvertes et lues le 19 novembre 2026 par cinq agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été validé avant assemblage (validation de la bibliothèque, politique documentaire, champ `publics`, lectures sans chiffre).

Trois premières sources de chacune :
- `police-postes-supprimes-gauche` (contredit, 5 sources) : Cour des comptes (texte publié par Vie publique) (juillet 2011) ; Assemblée nationale (rapporteur Jean-Pierre Blazy) (10 octobre 2012) ; Sénat, commission des finances (rapporteur spécial Philippe Dominati) (23 novembre 2017).
- `violences-conjugales-hommes-victimes` (contredit, 4 sources) : Miprof — Observatoire national des violences faites aux femmes (arretonslesviolences.gouv.fr) (mars 2024, mise à jour février 2025) ; Insee (18 novembre 2025) ; Ministère de l’Intérieur, délégation aux victimes (fiche publiée sur arretonslesviolences.gouv.fr) (novembre 2024 (fiche de janvier 2025)).
- `salles-de-shoot-delinquance` (trompeur, 6 sources) : Banque des Territoires (Localtis), avec AFP (10 mai 2021) ; Assemblée nationale, commission des affaires sociales (Caroline Janvier, LREM, et Stéphane Viry, LR) (septembre 2021) ; Public Sénat (5 novembre 2025).
- `delinquants-plus-jeunes` (trompeur, 5 sources) : Sénat, commissions de la culture et des lois (Céline Boulay-Espéronnier, Bernard Fialaire, Laurence Harribey, Muriel Jourda) (21 septembre 2022) ; Public Sénat (21 septembre 2022 (mis à jour le 26 septembre 2022)) ; Ministère de la Justice (décembre 2024).
- `portugal-depenalisation-drogues` (trompeur, 4 sources) : Observatoire européen des drogues et des toxicomanies (EMCDDA, devenu EUDA), europa.eu (juin 2019 (données surtout de 2017)) ; Université de Nouvelle-Galles du Sud (UNSW), Drug Policy Modelling Program — Alison Ritter, Liz Barrett, Paul Kelaita (novembre 2024) ; Université de Porto, École de criminologie (Jorge Quintas, Ximene Rêgo), revue Sociologia Online de l’Association portugaise de sociologie (décembre 2024 (en ligne le 3 mars 2025)).
- `alstom-vente-americains` (plutôt exact, 6 sources) : Assemblée nationale (19 avril 2018) ; Assemblée nationale (11 mars 2015) ; LCP (Assemblée nationale) (19 avril 2018 (mis à jour le 8 février 2023)).
- `budget-equilibre-1974` (plutôt exact, 5 sources) : Banque de France (enregistré le 29 avril 2025) ; Insee (27 mars 2026) ; Insee (mai 2026).
- `lois-hartz-allemagne` (trompeur, 7 sources) : Direction générale du Trésor (ministère de l’Économie) (20 mars 2013) ; Conseil d'analyse économique (juin 2015) ; OFCE (Sciences Po), blog (mars 2013 (date déduite)).
- `tva-sociale` (opinion, 6 sources) : Assemblée nationale (29 février 2012) ; Banque des Territoires (Localtis) (août 2012) ; Conseil des prélèvements obligatoires (Cour des comptes) (28 septembre 2023).
- `fonctionnaires-europeens-impots` (contredit, 6 sources) : Commission européenne (Représentation en France) (13 mai 2024) ; Ministère de l’Europe et des Affaires étrangères (9 octobre 2025 (mis à jour le 2 septembre 2026)) ; Cour de justice de l’Union européenne (non daté, consulté le 19 novembre 2026).
- `giec-organisme-politique` (trompeur, 5 sources) : GIEC (IPCC) (révision de janvier 2024) ; GIEC (IPCC) (révisée le 15 janvier 2015) ; GIEC (IPCC) (adoptées en 1999, modifiées jusqu’en octobre 2013).
- `couche-ozone-bluff` (contredit, 4 sources) : Organisation météorologique mondiale (Nations unies) (9 janvier 2023 (mis à jour le 2 mars 2023)) ; Organisation météorologique mondiale (Nations unies) (16 septembre 2026) ; NASA et NOAA (agences fédérales américaines) (24 novembre 2025 (mis à jour le 18 mars 2026)).
- `passeport-carbone-individuel` (trompeur, 7 sources) : Natures Sciences Sociétés — Pierre Chadefaux, Université Panthéon-Assas (CERSA) (2025 (vol. 33, n° 3)) ; Assemblée nationale (enregistrée le 30 juin 2020) ; Assemblée nationale (25 mars 2021).
- `nutri-score-terroir` (trompeur, 6 sources) : Santé publique France (mise à jour du 6 novembre 2025) ; Santé publique France (18 janvier 2024) ; Inserm, INRAE, Cnam, Université Sorbonne Paris Nord, Université Paris Cité (équipe CRESS-EREN) (11 septembre 2024).
- `trump-washington-garde-nationale` (trompeur, 5 sources) : Associated Press (David Klepper) (11 août 2025) ; CBS News (mis à jour le 27 août 2025) ; PolitiFact (27 août 2025).
- `ancetres-gaulois` (trompeur, 6 sources) : CNRS (25 mai 2020) ; Université de Bordeaux (archive ouverte OSKAR), article de C.-E. Fischer, M.-F. Deguilloux, M. Pruvost et al. (2022) ; Cité des sciences et de l'industrie (Universcience) et Inrap (9 octobre 2011).
- `prieres-de-rue-partout` (trompeur, 7 sources) : France-Soir, repris par le Conseil de la communauté marocaine à l’étranger (CCME) (15-16 septembre 2011) ; Assemblée nationale (réponse publiée au JO le 20 septembre 2011) ; Banque des Territoires (Caisse des dépôts), Localtis (7 juillet 2016).
- `harcelement-de-rue-invention` (contredit, 7 sources) : Ined (5 décembre 2017) ; Centre Hubertine Auclert et Ined (A. Lebugle, A. Latourès) (mars 2018) ; SSMSI (ministère de l’Intérieur) (novembre 2020).
- `politique-familiale-hollande-natalite` (trompeur, 7 sources) : Insee (janvier 2026) ; Vie publique (Direction de l’information légale et administrative) (non datée, consultée le 19 novembre 2026) ; Sénat, commission des affaires sociales (8 novembre 2017).
- `journalistes-tous-de-gauche` (trompeur, 7 sources) : L'Etudiant (EducPros) (28 novembre 2011) ; L'Etudiant (EducPros) (11 octobre 2010) ; CB News (9 mars 2025).
- `royaume-uni-paie-calais` (plutôt exact, 6 sources) : Sénat, commission des affaires étrangères, de la défense et des forces armées (rapporteur André Boyer) (8 octobre 2003) ; Sénat, commission des lois (rapporteurs Muriel Jourda et Olivier Bitz) (non datée (2025, d’après son contenu)) ; Assemblée nationale, commission d’enquête relative aux conséquences des accords du Touquet (28 mai 2026).
- `corse-autonomie-republique` (trompeur, 5 sources) : Sénat (24 juin 2026 (adopté par l’Assemblée nationale le 23 juin 2026)) ; Conseil d'État (assemblée générale) (17 juillet 2025) ; LCP-Assemblée nationale (23 juin 2026).
- `dissolution-2024-rn` (invérifiable, 7 sources) : Conseil constitutionnel (texte de la Constitution) (texte en vigueur) ; Présidence de la République (elysee.fr) (9 juin 2024) ; Présidence de la République (elysee.fr) (31 décembre 2024).
- `lfi-sortie-otan` (trompeur, 7 sources) : La France insoumise (programme, site de campagne melenchon2027.fr) (mis à jour le 7 novembre 2026) ; Public Sénat (non datée sur la page (campagne présidentielle de 2022, d’après son contenu)) ; Organisation du traité de l’Atlantique Nord (OTAN), textes officiels (4 avril 1949).
- `aide-autorite-palestinienne` (trompeur, 7 sources) : Présidence de la République (elysee.fr) (11 novembre 2025) ; Union européenne, Service européen pour l’action extérieure (délégation auprès des Palestiniens), eeas.europa.eu (17 avril 2023) ; Commission européenne, direction générale du voisinage (31 mai 2024).

**Points fragiles signalés dans les limites des fiches :**
- **Documents lus à travers un résumé ou un compte rendu :** évaluation de l'Inserm sur les salles de consommation (Localtis/AFP) et rapport IGA-IGAS (communiqué de la Fédération Addiction, partie prenante) ; rapport de la commission d'enquête sur Alstom (lu en partie) ; évaluation scientifique 2022 sur l'ozone (communiqué de l'OMM) ; études génétiques PNAS et iScience (communiqué, résumé) ; montants britanniques pour Calais (audition à l'Assemblée) ; décisions de l'Arcom et chiffres de la CCIJP (presse) ; chiffres 2025 des morts violentes au sein du couple (Euronews) et des outrages sexistes (Maire-info).
- **Données anciennes :** effectifs de police jusqu'en 2010 (Cour des comptes) ; données de l'EUDA sur le Portugal (2017) ; séries par âge des mineurs mis en cause (2016-2021) ; enquête Virage (2015) ; mosquées et salles de prière (2010 et 2016) ; étudiants en journalisme (années 2000) et part des écoles reconnues (2008) ; CEPII sur la TVA sociale (2007), Sénat sur le Danemark (2004) ; mini-jobs et pauvreté des chômeurs allemands (2010-2015) ; étude comparée du Sénat sur les îles européennes (2000).
- **Sources à manier avec prudence :** total de 10 700 postes supprimés (déclaration du ministre de l'Intérieur en 2012) ; dégradations récentes au Portugal (Washington Post, reprise) ; interdiction des prières de rue de 2011 (France-Soir repris par le CCME, en estimation) ; « moitié des coûts » de Calais (déclaration ministérielle) ; programme de LFI (source partisane, attribuée) ; étude du Niskanen Center sur Washington (rapportée par NBC Washington) et soupçons de manipulation des données de la police de Washington ; aucun total consolidé officiel de l'aide française aux Palestiniens ; aucune enquête récente fiable sur les opinions des journalistes (la fiche le dit et ne tranche pas) ; l'intention du président lors de la dissolution n'est pas prouvable (verdict « invérifiable », aucune intention prêtée).

**Pages non ouvertes, donc non citées :** vie-publique.fr et FIPECO (robots) ; EUR-Lex (règlement 260/68) ; France Stratégie, page Eurostat sur la pauvreté au travail, note de l'OFCE sur la TVA sociale ; site de l'AFD ; site du ministère de l'Intérieur pour les résultats des législatives 2024 ; Météo-France ; site de l'Inserm (serveur indisponible) ; notices HAL ; étude 2025 sur les morts violentes au sein du couple ; Interstats (SSMSI) ; note du Haut-Commissariat à la Stratégie et au Plan sur la natalité ; arrêté sur le Nutri-Score et page du ministère de l'Agriculture.

**Reconnaissance des questions.** Après génération, 16 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit :
- **12 concepts** : `violences_conj_hommes`, `salles_shoot`, `delinquants_jeunes`, `trump_washington`, `tva_sociale`, `otan_sortie`, `journalistes_gauche`, `fonctionnaires_ue`, `harcelement_rue`, `hartz`, `prieres_rue`, `politique_familiale` ;
- **leurs domaines** et **des arguments placés en tête** (un par concept, plus trois variantes de `harcelement_rue` avec les concepts voisins `femmes`, `feminisme` et `femmes_sortir`, pour que « le harcèlement de rue est une invention des féministes » ne mène plus à la fiche sur les femmes et les migrants ; une phrase sur le harcèlement de rue et les migrants mène toujours à `femmes-sortir-soir-migrants`).
- L'argument `otan_sortie` départage entre `rn-sortie-otan` (RN, Le Pen, Bardella) et `lfi-sortie-otan` (LFI, Mélenchon, gauche). Il exige un verbe de sortie (« sortir », « quitter »…) ou « sans l'OTAN », pour ne pas capter « C'est l'OTAN qui a provoqué la guerre en Ukraine » (`otan-provoque-guerre-ukraine`).
- Deux concepts essayés puis retirés : `numerus_clausus` et `traite_arabe`, qui faisaient perdre leur fiche à deux phrases de contrôle (« La gauche veut forcer les médecins à s'installer à la campagne », « … ce sont des Africains qui vendaient les esclaves »).

Comparaison avant/après sur 547 phrases de contrôle (affirmations de la bibliothèque et questions numérotées de ce journal) : seules changent les phrases du jour, chacune vers sa nouvelle fiche, et « Le RN veut sortir la France de l'OTAN », que la nouvelle fiche `lfi-sortie-otan` avait captée par ses mots-clés et qui revient à `rn-sortie-otan`. Aucune autre phrase ne change.

Variantes familières vérifiées (toutes mènent à la bonne fiche) : « Hollande a supprimé des flics » ; « On parle jamais des hommes battus » ; « Depuis la salle de shoot le quartier est foutu » ; « Maintenant c'est des gamins de 12 ans qui dealent » ; « Il faut un Hartz IV à la française » ; « Il faut baisser les charges et monter la TVA » ; « Les eurocrates sont exonérés d'impôts » ; « Trump a nettoyé Washington avec l'armée » ; « Le vendredi, les rues sont bloquées par les musulmans qui prient » ; « Siffler une fille, c'est pas du harcèlement » ; « Hollande a tué les allocs et on fait plus de bébés » ; « Les journalistes, c'est tous des gauchos » ; « Mélenchon veut nous sortir de l'OTAN » ; « Londres paie nos flics pour garder sa frontière » ; « Macron a dissous pour mettre Bardella à Matignon ».
Limite : « La délinquance des mineurs explose » mène toujours à `excuse-de-minorite` (fiche voisine sur la justice des mineurs), laissée telle quelle.

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.** (Des éléments ont été écartés à l'intérieur des fiches faute de source lue : rôle de la Commission européenne et de l'Italie dans le débat sur le Nutri-Score, bilans annuels 2025-2026 de la criminalité à Washington, retour de la France dans le commandement intégré de l'OTAN.)

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (45 € / mois, 11 tipeurs, relevé du 11 novembre).

**Corrections après un premier `npm test`.**
- La fiche `lfi-sortie-otan` portait la rubrique `melenchon-lfi`, réservée aux fiches « réponse à une critique » en cinq parties : rubrique retirée (comme pour les autres fiches LFI des passages quotidiens).
- La question suggérée « De combien la France s'est-elle déjà réchauffée ? » menait à `aide-autorite-palestinienne`, puis à `royaume-uni-paie-calais`, à cause de mots-clés contenant « combien » : ces mots-clés ont été reformulés ; la question ne mène plus à une fiche hors sujet.

**Vérifications.** `npm test` : 493 tests, 493 réussis, après les corrections ci-dessus. Tests de bout en bout : 46 tests, 46 réussis.

## 19 novembre 2026 — jauge de soutien Tipeee (indication du propriétaire)

Montant communiqué par le propriétaire : **571 € / mois** (l'API Tipeee reste illisible depuis la session automatique). `public/js/soutien.js` : `montant` passe de 45 à 571, `maj` au 19 novembre ; objectif inchangé (1 000 €). Nombre de tipeurs communiqué ensuite par le propriétaire : **77** (`tipeurs` passe de 11 à 77 ; ce nombre n'est pas affiché sur le site). Tests `soutien` et `build` : réussis.

## 19 novembre 2026 — nouveau rythme (demande du propriétaire)

- **Fiches : une mise à jour par semaine**, 10 à 15 questions, le mercredi matin (8 h 47, heure de Paris), première le 25 novembre. Les quatre passages quotidiens sont supprimés (la tâche planifiée a été transformée, son historique est conservé).
- **Moteur interne** (questions sans réponse, programme, Eurostat) : planification nocturne retirée ; il ne se lance plus qu'à la main (Actions > « Moteur interne de fiches » > Run workflow).

## 19 novembre 2026 — passage de 12 h 15 (UTC)

(Passage lancé avant le changement de rythme de 13 h 13 et terminé ensuite ; publié tel quel.)

**Questions testées : 25.**
1. Le CO2 ne représente que 0,04 % de l'air, c'est négligeable.
2. La forêt française n'a jamais été aussi grande, donc il n'y a pas de problème.
3. On a réintroduit des ours dans les Pyrénées qui massacrent les brebis.
4. Bruxelles veut interdire le fromage au lait cru.
5. L'Europe va interdire les chaudières au gaz.
6. L'Union européenne a fait annuler l'élection présidentielle en Roumanie.
7. Ursula von der Leyen n'a jamais été élue.
8. Macron veut donner le siège de la France au Conseil de sécurité de l'ONU à l'Union européenne.
9. Macron veut partager notre bombe atomique avec l'Allemagne.
10. Au Royaume-Uni, il y a des tribunaux de la charia.
11. Les riches pays du Golfe n'accueillent aucun réfugié.
12. Il faut faire comme l'Australie qui a stoppé les bateaux de migrants.
13. Le Front populaire est responsable de la défaite de 1940.
14. Les soldats des colonies n'ont pas joué de rôle dans la Libération de la France.
15. La gauche a abandonné les ouvriers pour les minorités, c'est la note de Terra Nova.
16. La gauche n'a jamais rien fait pour les retraites des agriculteurs.
17. L'État vous prend la moitié de votre salaire avec les cotisations.
18. La dette française est détenue par des étrangers qui nous tiennent.
19. Depuis la loi de 1973, la France doit emprunter aux banques privées au lieu de la Banque de France.
20. L'immunité parlementaire protège les élus délinquants.
21. Les députés touchent une retraite à vie après un seul mandat.
22. Avec la trêve hivernale, les locataires peuvent ne pas payer leur loyer pendant des mois.
23. Le travail d'intérêt général ne sert à rien.
24. Les retraites par répartition sont une pyramide de Ponzi.
25. La France est l'un des pays les plus dangereux d'Europe.

Avant ce passage, 13 menaient à une « LACUNE » et 12 à une fiche hors sujet (par exemple `souverainete-populaire` pour le lait cru, les chaudières, la Roumanie et la France « pays dangereux » ; `delinquance-partout` pour le siège à l'ONU et l'immunité parlementaire ; `rsa-smic` pour la retraite des députés ; `migrants-mediterranee` pour l'Australie ; `musulmans-amalgames` pour le Royaume-Uni ; `gauche-au-pouvoir-bilan` pour les retraites agricoles ; `services-publics-moyens` pour la dette ; `ouvriers-vote-rn` pour Terra Nova). Phrases essayées puis remplacées parce qu'une fiche pertinente existait déjà : volcans et CO2 (`rechauffement-origine-humaine`), rafle du Vel d'Hiv (`petain-juifs-francais`), numerus clausus (`regulation-installation-medecins`), ONG de sauvetage en mer (`migrants-mediterranee`) ; écartées comme quasi-doublons d'une fiche voisine : renvois vers l'Algérie et le Maroc, durée de la rétention (`expulser-tous-etrangers-condamnes`).

**Fiches créées : 25.**
- Générateur : `scripts/fiches/quotidien_20261119_1215.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js` (sans chiffre).
- Les sources ont été ouvertes et lues le 19 novembre 2026 par cinq agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été contrôlé avant assemblage (validation de la bibliothèque, politique documentaire, champ `publics`, lectures sans chiffre, identifiant nouveau).

Trois premières sources de chacune :
- `chaudieres-gaz-interdiction-europe` (trompeur, 6 sources) : Commission européenne (12 avril 2024) ; Parlement européen, Observatoire législatif (OEIL) (8 mai 2024) ; Commission européenne (portail BUILD UP) (non précisée (après octobre 2024)).
- `co2-quantite-negligeable` (contredit, 4 sources) : Organisation météorologique mondiale (OMM) (27 octobre 2026) ; Météo-France (31 mars 2025) ; Service Copernicus sur le changement climatique (C3S, Union européenne / ECMWF) (14 janvier 2026).
- `foret-francaise-surface` (trompeur, 3 sources) : Banque des Territoires (Localtis), d'après l'inventaire forestier national de l'IGN (15 octobre 2025) ; IGN (Institut national de l'information géographique et forestière) (10 octobre 2024) ; Citepa (inventaire national des émissions de gaz à effet de serre) (juin 2026).
- `fromage-lait-cru-bruxelles` (contredit, 6 sources) : FACEnetwork, validé par les États membres sous la supervision de la Commission européenne (publié sur food.ec.europa.eu) (20 décembre 2016) ; Assemblée nationale — ministère de l'Agriculture, de l'agroalimentaire et de la forêt (réponse publiée au JO le 11 octobre 2016) ; Assemblée nationale — ministère de l'Agriculture, de l'agroalimentaire et de la forêt (réponse publiée au JO le 6 janvier 2015).
- `ours-pyrenees-brebis` (trompeur, 3 sources) : Préfecture de la région Occitanie (préfet coordonnateur du massif des Pyrénées) (23 avril 2026) ; DREAL Occitanie (4 avril 2025) ; DREAL Occitanie (novembre 2022).
- `dissuasion-nucleaire-partage-allemagne` (trompeur, 5 sources) : Présidence de la République (elysee.fr) (2 mars 2026) ; Présidence de la République (elysee.fr) (5 mars 2025) ; Présidence de la République (elysee.fr) (7 février 2020).
- `roumanie-election-annulee-ue` (trompeur, 9 sources) : Le Club des juristes (la rédaction) (9 décembre 2024) ; Euronews (9 décembre 2024) ; Commission européenne (représentation au Luxembourg) (17 décembre 2024).
- `siege-onu-france-ue` (contredit, 6 sources) : Cour internationale de Justice (texte de la Charte des Nations unies) (26 juin 1945) ; Assemblée nationale (JO du 12 octobre 2021 et du 28 décembre 2021) (28 décembre 2021) ; Assemblée nationale (JO du 12 octobre 2021 et du 28 décembre 2021) (28 décembre 2021).
- `tribunaux-charia-royaume-uni` (trompeur, 5 sources) : Chambre des communes (Hansard), Home Office (1er février 2018) ; Home Office (gov.uk) (1er février 2018) ; Chambre des communes (transcription publiée par Parallel Parliament) (2 mai 2019).
- `von-der-leyen-pas-elue` (trompeur, 6 sources) : Traité sur l’Union européenne (version publiée par legislation.gov.uk) (version consolidée) ; Service européen pour l’action extérieure (16 juillet 2019) ; Public Sénat (18 juillet 2024).
- `australie-stop-bateaux` (trompeur, 7 sources) : Parlement australien, Parliamentary Library (Harriet Spinks) (20 juillet 2018) ; Parlement australien, Parliamentary Library (Janet Phillips) (2 mars 2015) ; Parlement australien, Sénat, Legal and Constitutional Affairs References Committee (2017 (date déduite du contenu)).
- `front-populaire-defaite-1940` (contredit, 4 sources) : Fondation Jean-Jaurès (Milo Lévy-Bruhl) (18 février 2022) ; Ministère de la Défense, Direction de la mémoire, du patrimoine et des archives (Chemins de mémoire) (1999) ; CDEM/SAPD (bulletin bibliographique publié sur le site du ministère des Armées) (2020).
- `pays-golfe-refugies` (trompeur, 4 sources) : HCR (Haut-Commissariat des Nations unies pour les réfugiés) (12 juin 2025) ; Euronews (30 septembre 2015) ; The Conversation (2015 (date non affichée dans la version lue, déduite du contenu)).
- `soldats-coloniaux-liberation` (contredit, 4 sources) : Ministère des Armées (centre de presse) (août 2019) ; Ministère des Armées — Chemins de mémoire (non datée (consultée le 19 novembre 2026)) ; Présidence de la République (elysee.fr) (14 août 2019).
- `terra-nova-gauche-ouvriers` (trompeur, 4 sources) : Terra Nova (Olivier Ferrand, Bruno Jeanbart, Romain Prudent) (mai 2011) ; Terra Nova — La Grande Conversation (Thierry Pech) (8 novembre 2021) ; Slate.fr (Jean-Laurent Cassely) (date non affichée dans la version lue (après l'élection américaine de novembre 2012)).
- `cotisations-moitie-salaire` (trompeur, 6 sources) : Insee (23 octobre 2025) ; Insee (2 juillet 2026) ; DREES (Léo Quennesson) (octobre 2024).
- `dette-detenue-etrangers` (trompeur, 3 sources) : Agence France Trésor (ministère de l’Économie et des Finances) (août 2026) ; Public Sénat (Guillaume Jacquot) (1er septembre 2025) ; Assemblée nationale (JO du 30 novembre 2021 et du 7 juin 2022) (7 juin 2022).
- `loi-1973-banque-de-france` (contredit, 4 sources) : Bertrand Blancheton, GREThA (CNRS-Université de Bordeaux) (février 2015) ; Vincent Duchaussoy, La Vie des idées (Collège de France) (1er juillet 2014) ; Sénat (13 décembre 1973).
- `retraites-agricoles-gauche` (contredit, 6 sources) : LCP-Assemblée nationale (Maxence Kagni) (18 juin 2020) ; Assemblée nationale (JO du 15 décembre 2020 et du 2 février 2021) (2 février 2021) ; Premier ministre (Jean Castex) (10 décembre 2021).
- `retraites-repartition-ponzi` (trompeur, 5 sources) : Conseil d’orientation des retraites (COR) (juin 2025) ; Conseil d’orientation des retraites (COR) (juin 2026) ; Conseil d’orientation des retraites (COR), secrétariat général (18 décembre 2025).
- `france-pays-dangereux-europe` (trompeur, 6 sources) : Eurostat (actualité) (23 avril 2025) ; Eurostat (avril 2026 (données 2024)) ; El Orden Mundial (16 juillet 2025).
- `immunite-parlementaire-impunite` (trompeur, 4 sources) : Assemblée nationale (texte en vigueur) ; Assemblée nationale (septembre 2023) ; Assemblée nationale, commission des Lois (Sébastien Huyghe et Alain Tourret) (12 février 2020).
- `retraite-deputes-un-mandat` (trompeur, 5 sources) : Assemblée nationale (janvier 2026) ; Public Sénat (9 décembre 2019 (mis à jour le 13 décembre 2019)) ; Public Sénat (8 novembre 2017).
- `tig-travail-interet-general` (trompeur, 5 sources) : Cour des comptes (texte publié par Vie publique) (mars 2025) ; Banque des Territoires (Localtis) (5 mars 2025) ; Ministère de la Justice — ATIGIP (février 2026 (chiffres d’octobre 2025)).
- `treve-hivernale-impayes` (contredit, 6 sources) : Service-public.gouv.fr (Direction de l’information légale et administrative) (2 octobre 2026) ; Ministère chargé du Logement (communiqué de presse) (5 mai 2025) ; Fondation pour le logement des défavorisés (ex-Fondation Abbé Pierre) (2025).

**Points fragiles signalés dans les limites des fiches :**
- **Documents lus à travers un résumé, un communiqué ou un compte rendu :** bulletin de l'OMM sur les gaz à effet de serre (communiqué seul) ; mémento IGN 2025 (via Localtis) ; directive européenne 2024/1275 sur les bâtiments (via la Commission et l'Observatoire législatif du Parlement européen, EUR-Lex illisible) ; arrêt de la Cour constitutionnelle roumaine (via le Club des juristes, Euronews et la Fondation Robert Schuman) et avis de la Commission de Venise (via Romania Insider) ; rapport Siddiqui sur les « sharia councils » (via la déclaration du Home Office et Law & Religion UK) ; article 17 du TUE et article 123 du TFUE (versions anglaises sur legislation.gov.uk) ; loi du 3 janvier 1973 (via deux historiens) ; loi du 3 juillet 2020 sur les retraites agricoles (via LCP et les réponses ministérielles) ; rapport HCR Global Trends (communiqué) ; rapport de la Cour des comptes sur les peines alternatives (lu en partie) ; la note Terra Nova de 2011, lue sur une copie hébergée par un site tiers (environ un tiers non lu).
- **Données anciennes :** pertes habituelles des troupeaux pyrénéens (brochure DREAL de 2022) ; réponses ministérielles sur le lait cru (2015-2016) ; Syriens dans le Golfe (2015) ; modes d'arrivée en Australie (2013-2014) ; « sharia councils » (2016-2019) ; montants de retraite des parlementaires (2018-2019) ; levées d'immunité (jusqu'en 2020) ; pensions agricoles (fin 2020) ; récidive (données 2016) ; taux d'homicide de la France (fourchette du CESDIP autour de 2020).
- **Sources à manier avec prudence :** texte du Cercle Maréchal Foch (association d'officiers, faits en « estimation ») et Fondation Jean-Jaurès (proche du PS) sur 1940 ; texte de Thierry Pech défendant la note de son propre centre de réflexion ; non-signature de la Convention de 1951 par les États du Golfe, appuyée seulement sur Euronews et The Conversation (« estimation ») ; coûts récents de la détention extraterritoriale australienne (Human Rights Watch d'après des budgets non lus) ; proposition allemande de 2018 d'un siège européen à l'ONU (dépêche reprise par un quotidien indien, confirmée par une réponse ministérielle) ; montant de 684 € de retraite pour un mandat (site privé) ; taux d'homicide par pays repris d'Eurostat par la presse (El Orden Mundial, Brussels Times, LRT), rang de la France non donné ; calcul de l'agent sur la part des cotisations dans le coût employeur, signalé comme tel.

**Pages non ouvertes, donc non citées :** EUR-Lex (règlement 853/2004, directive 2024/1275, article 123 en français) ; vie-publique.fr (JavaScript requis) ; rapport annuel 2025 du réseau Ours brun de l'OFB (protection du site) ; PDF du LMD/CNRS sur l'effet de serre ; rapport Siddiqui (PDF gov.uk) ; Charte sur un.org ; Politis ; article d'OpenEdition sur 1940 ; pages Chemins de mémoire sur les soldats d'outre-mer ; synthèse et rapport complet du COR 2026 (erreur serveur) ; API Eurostat et données ONUDC ; étude Kensey et Benaouda (introuvable).

**Reconnaissance des questions.** Après génération, 13 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit :
- **18 concepts** : `dissuasion_partage`, `foret_surface`, `golfe_refugies`, `tig`, `co2_quantite`, `terra_nova`, `lait_cru`, `chaudieres_gaz`, `roumanie_election`, `siege_onu`, `charia_uk`, `australie_bateaux`, `retraites_agricoles`, `dette_etrangers`, `immunite_parl`, `retraite_deputes`, `treve_hivernale`, `france_dangereuse` ;
- **leurs domaines** et **des arguments placés en tête** (un par concept, plus des variantes avec les concepts voisins pour que la nouvelle fiche l'emporte : `charia_uk` + `islam` ; `retraites_agricoles` + `gauche` / `retraite` ; `terra_nova` + `gauche` / `origine`).
- Les concepts couvrent aussi les affirmations des nouvelles fiches, dont trois (forêt, dissuasion, pays du Golfe) partaient vers une fiche hors sujet.

Comparaison avant/après sur 593 phrases de contrôle (affirmations de la bibliothèque, questions numérotées de ce journal et questions du jour) : seules changent les questions du jour et les affirmations des nouvelles fiches, chacune vers sa nouvelle fiche. Aucune autre phrase ne change.

Variantes familières vérifiées (toutes mènent à la bonne fiche) : « Le CO2 c'est que 0,04 % de l'air, ça peut pas chauffer la planète » ; « Il y a jamais eu autant d'arbres en France » ; « Les ours slovènes bouffent les moutons » ; « Ils vont nous interdire le camembert au lait cru » ; « On va plus avoir le droit d'avoir une chaudière à gaz » ; « En Roumanie, Bruxelles a volé l'élection » ; « Personne n'a voté pour von der Leyen » ; « Macron va filer notre siège à l'ONU à l'Europe » ; « Macron veut donner la bombe aux Allemands » ; « À Londres les musulmans ont leurs tribunaux islamiques » ; « L'Arabie saoudite et le Qatar ne prennent aucun réfugié » ; « L'Australie a réglé le problème des migrants, faisons pareil » ; « Les communistes du Front populaire ont désarmé la France avant 1940 » ; « Les tirailleurs africains n'ont rien libéré du tout » ; « La gauche a choisi les minorités contre les prolos » ; « Les paysans ont des retraites de misère et la gauche s'en fout » ; « Sur ton salaire brut, l'État te pique la moitié » ; « La Chine détient notre dette » ; « La loi Rothschild de 1973 nous oblige à emprunter aux banques » ; « Les députés ont l'immunité, ils peuvent voler tranquilles » ; « Un député touche une retraite en or à vie » ; « Pendant la trêve hivernale, les mauvais payeurs ne paient rien » ; « Les TIG c'est de la rigolade » ; « La retraite par répartition c'est un système de Ponzi » ; « La France est un coupe-gorge, le pays le plus dangereux d'Europe ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès à l'adresse est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (571 € / mois et 77 tipeurs, chiffres communiqués par le propriétaire le 19 novembre).

**Corrections après un premier `npm test`.**
- La question suggérée « Pourquoi la gauche a-t-elle perdu une partie des classes populaires ? » menait à `front-populaire-defaite-1940` à cause du mot-clé « pourquoi la France a perdu en 1940 » : mot-clé reformulé (« la France a perdu en 1940 à cause de la gauche ») ; la question revient à `ouvriers-vote-rn`.
- La phrase de contrôle « Les extraterrestres contrôlent la Banque centrale » (qui ne doit mener à aucune fiche) trouvait `loi-1973-banque-de-france` : trois mots-clés reformulés sans « Banque de France » et « banque centrale » remplacé par « Banque de France » dans le résumé.
- `agriculteurs-revenus` et `senateurs-privileges` reçoivent de `scripts/enrichir-fiches.js` les nouveaux concepts voisins (retraites agricoles, retraite des parlementaires) ; leur contenu ne change pas.

**Vérifications.** `npm test` : 496 tests, 496 réussis, après les corrections ci-dessus. Tests de bout en bout : 46 tests, 46 réussis.

## 19 novembre 2026 — onglet « Direct » et fusion Thématiques / Bibliothèque (demande du propriétaire)

- **Bibliothèque** : l'onglet « Thématiques » est fusionné dans « Bibliothèque ». Les rubriques et les dix volets apparaissent en tête, puis la recherche dans toutes les fiches. Les anciennes adresses `#/thematiques`, `#/thematiques/<volet>` et `#/rubriques/<id>` fonctionnent toujours et activent l'onglet « Bibliothèque ».
- **Direct** : nouvel onglet avec un logo « LIVE ». Un point rouge clignote sur l'onglet pendant un live. Le lecteur Twitch (`martyducanda`) ou YouTube (`@Martyducanda`, version sans cookie) se lance automatiquement, son coupé. En dessous, le bouton « Ouvrir le chat » renvoie au chat de la plateforme du live.
- **Détection** : nouveau Worker séparé, `worker-direct/`. Il interroge l'API Twitch (application « gauchise tes parents app », identifiant client public dans `wrangler.toml`) et la page publique `/live` de la chaîne YouTube. Le résultat est gardé en cache 60 s ; le site n'interroge que ce Worker.
- **Confidentialité** : choix du propriétaire, le lecteur se charge automatiquement. La politique de sécurité n'autorise que `player.twitch.tv` et `www.youtube-nocookie.com` (`frame-src`), et seulement quand le détecteur est configuré. La page Confidentialité gagne une ligne « Direct ».
- **Reste à faire par le propriétaire** (guide : `docs/DIRECT.md`) :
  - créer le Worker `gauchise-direct` dans Cloudflare ;
  - y enregistrer le secret `TWITCH_CLIENT_SECRET` (jamais versionné : le dépôt est public) ;
  - transmettre l'adresse du Worker, qui deviendra `GTP_DIRECT_BASE` ou `directBase`.

  D'ici là, l'onglet affiche les liens vers les deux chaînes.
- **Tests** : nouveau `tests/unit/direct.test.js` (détection, cache, CORS, adresses du lecteur et du chat, politique de sécurité publiée) ; `tests/e2e/ui.test.js` adapté aux nouveaux onglets.
- **Branchement** : Worker créé par le propriétaire dans Cloudflare (`gauchise-direct`, dossier racine `worker-direct`). `deploiement.json` reçoit `directBase` = `https://gauchise-direct.marty-goupil.workers.dev`. Tant que l'adresse workers.dev n'est pas activée ou que le secret manque, l'onglet affiche « Pas de live en ce moment » et les liens des chaînes (aucune erreur visible).

## 20 novembre 2026 — la conversation suit le sujet (demande du propriétaire, constaté en direct)

**Problème.** Une conversation lancée depuis une fiche (par exemple « Les immigrés touchent plus d'aides que les Français ») restait bloquée sur ce sujet. Quand l'interlocuteur parlait ensuite d'insécurité ou d'impôts :
- l'application proposait seulement deux boutons (« Répondre sur… » ou « Revenir au point initial ») ;
- ou bien elle répondait encore avec des faits sur les aides.

En plus, le sujet de départ (immigration) servait de contexte à chaque phrase et tirait l'analyse vers l'immigration.

**Correction** (`public/js/conversation.js`, `public/js/app.js`) :
- **Lecture de la phrase pour elle-même.** Le sujet en cours ne sert de contexte que si la phrase y renvoie (« ils », « eux », « ces gens », « les protègent »…) ou si, seule, elle ne mène à aucune fiche.
- **Bascule automatique.** Quand une autre fiche répond nettement au nouveau propos, sans objection ni chiffre visant la fiche en cours, la conversation passe d'elle-même sur cette fiche. La réponse porte sur le nouveau sujet, et un bouton permet de revenir au sujet précédent. Le sujet de départ reste conservé, avec un lien « revenir au sujet de départ ».
- **Affichage.** L'en-tête de la conversation indique la catégorie et l'affirmation en cours (« Sujet en cours : Sécurité · « La délinquance augmente partout. » »). Un message bref signale chaque changement.
- **Mode connecté.** Il suit le sujet de la même façon.
- **Sources.** Une demande de source juste après un changement de sujet présente bien la source du nouveau sujet. Avant, elle répondait « je t'ai donné toutes les sources ».

**Exemple vérifié** (départ sur `immigres-aides`) :
- « Il y a de l'insécurité partout » → `delinquance-partout` ;
- « Et les impôts augmentent sans arrêt » → `impots-assistanat` ;
- « Mais ils touchent quand même le RSA dès qu'ils arrivent » → retour à `immigres-aides`.

**Tests.**
- `tests/unit/conversation.test.js` : le scénario 4 décrit désormais la bascule automatique (avant : choix manuel), et un scénario 4 bis couvre l'exemple ci-dessus.
- Le scénario « les juges les protègent » garde son contexte (étrangers).

## 22 novembre 2026 — solidité face à une vague de visiteurs (demande du propriétaire)

- **Base téléchargée une seule fois.** À la première visite, la base de connaissances (7,6 Mo, environ 2 Mo compressés) était téléchargée deux fois, une par la page et une par le service worker. Elle ne l'est plus qu'une fois : la page la range dans le cache hors ligne (`public/js/kbstore.js`, `public/sw.js` v15.1).
- **Relais Cloudflare.** Le Worker `gauchise-direct` sert aussi une copie de la base en fichier statique ; Cloudflare annonce ces requêtes « gratuites et illimitées ». Le site la télécharge là, vérifie son empreinte avec le manifeste de GitHub Pages et, sinon, reprend la copie de GitHub Pages. Une première visite coûte à GitHub Pages environ 0,3 Mo au lieu d'environ 4,5 Mo, pour une limite souple de 100 Go par mois.
- **Détecteur de direct économe.** Rythme des vérifications :
  - chaque minute sur l'onglet Direct en attente d'un live ;
  - toutes les 3 minutes pendant un live ;
  - toutes les 10 minutes ailleurs ;
  - de moins en moins souvent en cas de saturation, jusqu'à 30 minutes.

  Le plan gratuit permet 100 000 demandes par jour, pour tous les visiteurs ensemble.
- Rien ne change à l'écran. Tests : `tests/unit/relais-kb.test.js` (relais à jour, en retard ou altéré, en panne) et `tests/unit/direct.test.js` complété.

## 24 novembre 2026 — kit de publication App Store / Google Play (demande du propriétaire)

- **Applis : onglet Direct sans lecteur intégré.** Le voyant rouge reste ; « Regarder le live » et « Ouvrir le chat » ouvrent Twitch ou YouTube. Ainsi l'appli n'embarque ni contenu ni traceur tiers, et les déclarations « données non collectées » et « pas de contenu de tiers » restent exactes. Le site garde le lecteur intégré.
- **Applis : base embarquée.** L'appli utilise la base qu'elle contient, sans passer par le relais Cloudflare (`GTP_KB_RELAIS=aucun` dans `scripts/mobile/build-mobile.js`).
- **Captures refaites** pour les quatre formats, avec les nouveaux onglets. La capture 06 montre désormais l'onglet Direct, avec un live simulé pour la vitrine.
- **Fiches mises à jour** : `mobile/store/FICHES-BOUTIQUES.md` (description, nouveautés, sécurité des données, notes pour l'examinateur) et `docs/MOBILE.md`. Tarifs vérifiés le 24 novembre 2026 :
  - Google Play : 25 dollars US, une seule fois ;
  - Apple : 99 dollars US par an ;
  - test fermé Google : 12 testeurs pendant 14 jours.
- Tests : 519 sur 519.

## Semaine du 25 novembre 2026 — passage hebdomadaire du mercredi

**Moteur interne.** `data/moteur/file.json` est vide et `data/moteur/pistes.md` n'existe pas : le dernier passage du moteur (19 novembre) ne signale aucune question « à écrire à la main ». Aucune piste du moteur n'a donc pu servir ; les questions viennent de la recherche de la semaine.

**Questions testées : 14** (toutes menaient à une « LACUNE » ou à une fiche hors sujet avant ce passage).
1. La France insoumise veut sortir du nucléaire.
2. Les COP sur le climat ne servent à rien.
3. Les voitures électriques chinoises vont tuer l'industrie automobile française.
4. Nationaliser ArcelorMittal coûterait une fortune et ne sauverait rien.
5. Il suffit d'expulser ou d'enfermer tous les fichés S.
6. Il faut envoyer l'armée dans les quartiers pour lutter contre le trafic de drogue.
7. Les associations d'aide aux migrants vivent de subventions pour empêcher les expulsions.
8. Les immigrées font beaucoup plus d'enfants que les Françaises.
9. Les immigrés sont responsables de la crise du logement.
10. La France est le pays qui dépense le plus en protection sociale au monde.
11. Les fonctionnaires sont plus souvent malades que les salariés du privé.
12. Le RN veut introduire de la capitalisation dans les retraites.
13. Le Smic devient le salaire de la majorité des Français.
14. L'ouverture des magasins le dimanche crée des emplois.

Avant ce passage : 4 « LACUNE » (ArcelorMittal, voitures chinoises, logement, dimanche) et 10 fiches hors sujet (par exemple `melenchon-crie` pour le nucléaire de LFI, `electricite-nucleaire-renouvelables` pour les COP, `expulser-reduit-criminalite` pour les fichés S, `delinquance-partout` pour l'armée, `immigres-aides` pour les associations, `services-publics-moyens` pour les arrêts maladie des fonctionnaires, `rn-premier-parti-majorite` pour le Smic). Phrases essayées puis remplacées parce qu'une fiche pertinente existait déjà : OQTF non exécutées (`expulser-tous-etrangers-condamnes`), peines non exécutées et bracelet électronique (`justice-laxiste-prison`), antifas (`ultragauche-ultradroite-violence`), logements sociaux et étrangers (`logements-sociaux-immigres`), faillite « comme la Grèce » (`dette-france-grece`) ; écartées comme quasi-doublons : impôts de production (`impots-entreprises-europe`), majorité pénale à 16 ans (`excuse-de-minorite`), agences de notation (`fmi-tutelle-france`), Chinois et vignobles (`terres-agricoles-chinois`).

Actualité de la semaine prise en compte : clôture de la COP31 d'Antalya (22 novembre, sans décision de couverture ni mention des énergies fossiles), projet de retraites présenté par le RN le 17 novembre (pilier de capitalisation obligatoire), programme de LFI pour 2027 sur l'énergie (novembre 2026), dernière étude de la Dares sur le Smic (octobre 2026) et rapport annuel de la DGAFP (octobre 2026).

**Fiches créées : 14.**
- Générateur : `scripts/fiches/quotidien_20261125_0600.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js` (sans chiffre).
- Les sources ont été ouvertes et lues le 25 novembre 2026 par quatre agents de recherche, avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été contrôlé avant assemblage (validation de la bibliothèque, politique documentaire, champ `publics`, sous-thème existant, lectures sans chiffre, identifiant nouveau). L'issue de la COP31, lue chez Carbon Brief, a été recoupée par les titres de CNBC et CBC (« talks collapse » faute de mention des fossiles).

Trois premières sources de chacune :
- `lfi-sortie-nucleaire-programme` (plutot_exact, 5 sources) : La France insoumise / campagne Mélenchon 2027 (source partisane) (novembre 2026) ; Public Sénat (6 novembre 2026) ; ECOinfos – Les énergies renouvelables (10 novembre 2026).
- `cop-climat-servent-a-rien` (trompeur, 5 sources) : Carbon Brief (23 novembre 2026) ; AFP, publié par La Gazette France (19 novembre 2026) ; Programme des Nations unies pour l'environnement (PNUE / UNEP) (2026).
- `voitures-electriques-chinoises-industrie-auto` (trompeur, 5 sources) : Commission européenne (Access2Markets) (12 décembre 2024 (droits applicables depuis le 30 octobre 2024)) ; Euronews, d'après l'ACEA (27 mai 2026) ; Le Grand Continent (d'après Bloomberg, ACEA et OCDE) (26 juin 2026).
- `nationalisation-arcelormittal-cout` (opinion, 5 sources) : Assemblée nationale, commission des finances (rapporteurs Nicolas Sansu et Aurélie Trouvé) (3 juin 2026) ; Assemblée nationale (11 juin 2026) ; Assemblée nationale, commission des finances (3 juin 2026).
- `fiches-s-expulser-enfermer` (trompeur, 5 sources) : Conseil d'État (assemblée générale) (23 décembre 2015) ; Sénat, commission des lois (rapporteur François Pillet) (19 décembre 2018) ; Public Sénat (Romain David) (16 octobre 2023).
- `armee-quartiers-narcotrafic` (trompeur, 6 sources) : Assemblée nationale, commission de la défense (rapporteurs Olivier Audibert Troin et Christophe Léonard) (22 juin 2016) ; Public Sénat (Guillaume Jacquot), d'après la Cour des comptes (12 mai 2022) ; Sénat (2025 (page consultée en novembre 2026)).
- `associations-retention-subventions` (trompeur, 5 sources) : Cour des comptes (communication à la commission des finances du Sénat) (décembre 2024 (publié en février 2025)) ; Sénat, commission des lois (7 mai 2025) ; Public Sénat (12 mai 2025).
- `fecondite-immigrees-ecart` (trompeur, 3 sources) : Insee (Didier Reynaud) (21 février 2023) ; Insee (édition 2023) ; Ined (Sabrina Volant, Gilles Pison, François Héran) (juillet-août 2019).
- `immigres-crise-logement` (trompeur, 5 sources) : Sénat, commission des affaires économiques (Dominique Estrosi Sassone, Viviane Artigalas, Amel Gacquerre) (30 avril 2024) ; Service des données et études statistiques (SDES), ministère chargé du Logement (30 janvier 2026) ; Insee (Camille Freppel) (12 septembre 2024).
- `france-championne-depenses-sociales` (plutot_exact, 4 sources) : Drees (Clément Dherbécourt, Mathilde Didier) (décembre 2025) ; Drees (décembre 2025) ; OCDE, direction de l'emploi, du travail et des affaires sociales (Willem Adema, Pauline Fron, Maxime Ladaique) (2 février 2023).
- `fonctionnaires-plus-malades-que-prive` (trompeur, 7 sources) : DGAFP (ministère de la Fonction publique) (15 octobre 2026) ; DGAFP (ministère de la Fonction publique) (2025) ; Acteurs publics (15 octobre 2026).
- `rn-retraites-capitalisation` (confirme, 6 sources) : Public Sénat (17 novembre 2026) ; LCP (La Chaîne parlementaire - Assemblée nationale) (17 novembre 2026) ; Euronews (17 novembre 2026).
- `smic-salaire-majorite` (trompeur, 4 sources) : MoneyVox, d'après la Dares (15 octobre 2026) ; ID, l'Info Durable (dépêche, d'après la Dares) (15 octobre 2026) ; Insee (octobre 2026).
- `ouverture-dimanche-emplois` (contredit, 5 sources) : Insee (Dominique Goux et Éric Maurin) (26 janvier 2023) ; Assemblée nationale (29 novembre 2018) ; Banque des Territoires (Localtis) (4 décembre 2018).

**Points fragiles signalés dans les limites des fiches :**
- **Lus à travers un résumé ou un article :** issue de la COP31 (Carbon Brief ; aucune décision officielle de la CCNUCC lue) ; coûts des scénarios de RTE (étude de 2021, lus sur un graphique) ; Opération Sentinelle (Cour des comptes via Public Sénat) et commission d'enquête du Sénat sur le narcotrafic (via Public Sénat) ; étude sur la militarisation au Mexique (via le communiqué de l'association américaine de statistique) ; rapport 2026 de la Fondation pour le logement des défavorisés (via Maire-info) ; étude de la Dares sur le Smic (via MoneyVox et une dépêche, la page de la Dares bloquant l'outil) ; étude Insee de Goux et Maurin sur le dimanche (résumé seulement).
- **Données anciennes :** fichés S et étrangers inscrits au FSPRT (2023 ; le ministère déclare ces données « confidentielles » depuis 2026) ; effet des immigrées sur la fécondité nationale (+0,1 enfant, Ined, données 2017) ; Opération Sentinelle (2020) ; effet de la protection sociale sur la pauvreté (2022).
- **À manier avec prudence :** coûts d'une nationalisation d'ArcelorMittal (déclarations de parlementaires, de 1 à 8 milliards d'euros, pas d'évaluation indépendante ; navette non vérifiée après le 11 juin 2026) ; chiffrages du RN sur ses retraites (ceux du parti, rapportés par la presse) ; montant du marché de l'assistance juridique en rétention (7,4 M€ selon le Sénat, 9,2 M€ selon Public Sénat, écart non expliqué) ; rang de la France pour les dépenses sociales (première de l'UE en 2023, deuxième derrière la Finlande en 2024 selon des données provisoires de la Drees) ; aucune comparaison des absences à âge, sexe et métier égaux n'a été lue pour les fonctionnaires.

**Pages non ouvertes, donc non citées :** article franceinfo sur les retraites du RN (site bloquant l'outil) ; page de la Dares sur le Smic ; PDF complet de l'étude Goux-Maurin ; panorama de la Drees et pages chiffrées de l'OCDE ; billet de l'OFCE sur la protection sociale ; rapport du CGLPL ; pages sur l'annonce des suppressions de postes d'ArcelorMittal (2025) ; prise de position d'une syndicaliste policière sur Europe 1 ; pages de l'ADEME.

**Reconnaissance des questions.** Après génération, 4 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit :
- **14 concepts** : `lfi_nucleaire`, `cop_climat`, `voitures_chinoises`, `arcelor_nationalisation`, `fiches_s`, `armee_quartiers`, `assos_retention`, `fecondite_immigrees`, `logement_immigres`, `depenses_sociales_record`, `fonctionnaires_malades`, `rn_capitalisation`, `smic_majorite`, `dimanche_emplois` ;
- **leurs domaines** et **des arguments placés en tête** (un par concept, plus des variantes avec les concepts voisins pour que la nouvelle fiche l'emporte : `lfi_nucleaire` + `melenchon_lfi` / `gauche` ; `assos_retention` + `immigration` / `prestations` ; `fecondite_immigrees` + `immigration` / `demographie`).

Comparaison avant/après sur 1 003 phrases de contrôle (affirmations de la bibliothèque et questions numérotées de ce journal) : aucune phrase ne change. Les 14 questions du jour et les 14 affirmations des nouvelles fiches mènent chacune à leur fiche.

Variantes familières vérifiées (toutes mènent à la bonne fiche) : « Mélenchon veut fermer toutes nos centrales nucléaires » ; « La COP31 c'est encore du bla-bla, ça sert à rien » ; « Les bagnoles chinoises vont couler Renault et Peugeot » ; « Nationaliser l'acier, c'est jeter l'argent par les fenêtres » ; « Les fichés S, faut tous les virer ou les enfermer » ; « Il faut mettre l'armée à Marseille contre les dealers » ; « La Cimade est payée par nos impôts pour bloquer les expulsions » ; « Avec tous ces migrants, forcément il n'y a plus de logements » ; « On est champions du monde de la dépense sociale » ; « Les fonctionnaires sont tout le temps en arrêt maladie » ; « Le Pen veut des fonds de pension, de la capitalisation » ; « Bientôt tout le monde sera au Smic » ; « Travailler le dimanche, ça crée des emplois ». Une formulation méprisante sur la fécondité des immigrées a aussi été testée : elle mène bien à `fecondite-immigrees-ecart`.

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les 16 fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé. `public/js/soutien.js` est inchangé (571 € / mois et 77 tipeurs, relevé du 19 novembre).

**Correction avant publication.** Le motif du concept `armee_quartiers` rattachait à tort la fiche `tribunaux-charia-royaume-uni` (le mot « para… » attrapait « parallèle ») : motif resserré, comparaison des 1 003 phrases de contrôle refaite (aucun changement) et tests unitaires relancés.

**Vérifications.** `npm test` : 519 tests, 519 réussis (avant et après la correction). Tests de bout en bout : 46 tests, 45 réussis. L'échec concerne « liens Tipeee » (`tests/e2e/ui.test.js`, ligne 119) : le test attend 3 liens Tipeee et n'en trouve que 2 au chargement de l'accueil. Ce test échoue de la même façon sur la version publiée avant ce passage (vérifié en mettant de côté les modifications du jour) : le problème vient de l'interface, pas des fiches. Il n'a pas été corrigé, car ce passage ne touche ni au design ni aux tests ; c'est à examiner.

## 25 novembre 2026 — retour d'un testeur : écouter avant de répondre, et réponses « à côté » (demande du propriétaire)

**Le retour.** Un testeur trouve que l'appli « répond à côté de la question assez facilement ». Il juge aussi que mettre la dissonance cognitive sous le nez d'un convaincu risque de le fermer à la conversation. D'après lui, il vaut mieux montrer que l'argument est entendu, puis donner des « billes » qui font réfléchir : planter une graine plutôt qu'aligner des faits.

**Électeur convaincu : écouter d'abord** (`public/js/composer.js`, `public/js/app.js`, `public/js/taxonomy.js`).
- Sous « Ce que tu peux répondre », un encadré dit quoi faire avant de répondre. D'abord une phrase d'écoute : « Je comprends pourquoi tu dis ça, et sur un point tu n'as pas tort : … ». Le point vient des objections légitimes de la fiche, donc rien n'est inventé. Ensuite une question de la fiche, à poser en laissant l'autre répondre. Cette question est différente de celle de la riposte.
- La réponse courte reste en tête et ne change pas. C'est un choix de la v9 (« la réponse avant la méthode »), vérifié par les tests.
- Le conseil « Avec un convaincu » est réécrit. Ses convictions tiennent souvent plus à ses valeurs, à son groupe et à ses peurs qu'aux chiffres. Il faut reformuler, reconnaître ce qui est juste, donner un seul fait solide et une question, et planter une graine sans chercher à gagner tout de suite.
- Le sous-titre du public « convaincu » devient : « Montre-lui qu'il est entendu, sème le doute sans l'humilier, par une question plutôt qu'une pile de faits — et pense à ceux qui écoutent. »
- Ces choix s'appuient sur les fiches « Science du dialogue » de l'appli : entretien motivationnel, réactance, identité sociale, persuasion modeste.
- Le parcours « indécis » ne change pas.
- Nouveau test : `tests/unit/composer.test.js`, « électeur convaincu : écoute… ». Il vérifie la phrase d'écoute pour toutes les fiches, l'absence de chiffre étranger à la fiche, et que la question vient bien de la fiche.

**Réponses « à côté ».** Vingt phrases courantes ont été essayées. Trois menaient à une fiche hors sujet ou à aucune fiche, alors qu'une fiche existait :
- « Marine Le Pen défend les petites gens » menait à `rn-homosexuels-droits` ; elle mène maintenant à `rn-salaires-votes` ;
- « La gauche a ruiné la France » menait à `front-populaire-defaite-1940` ; elle mène maintenant à `gauche-au-pouvoir-bilan` ;
- « Les banlieues sont des zones de non-droit » ne menait à aucune fiche, car la fiche `zones-de-non-droit` n'avait aucun concept rattaché ; elle mène maintenant à cette fiche.

Trois concepts sont ajoutés dans `public/js/cartographie.js` : `rn_petites_gens`, `gauche_ruine` et `zones_non_droit`. Sur les 1 003 phrases de contrôle et les questions de la semaine, seules ces trois phrases changent de fiche. Une première version de `gauche_ruine`, trop large, détournait deux phrases (32 heures, politique familiale de Hollande) ; elle a été resserrée.

Pour corriger les autres cas, il faudrait connaître les phrases exactes qui ont posé problème au testeur.

## 26 novembre 2026 — titre d'accueil « mangé » sur Android (Galaxy Z Flip, Fold) (demande du propriétaire)

- **Cause.** L'en-tête collant se cale sous la barre d'état (`top: env(safe-area-inset-top)`), mais la page ne réservait pas cette hauteur. Dans l'appli Android, qui s'affiche désormais « bord à bord » avec l'API 36, l'en-tête descendait donc de la hauteur de la barre d'état et recouvrait le haut du contenu : la première ligne du titre et la jauge de soutien. Sur le web sans encoche, la hauteur vaut 0 et rien ne se voyait.
- **Correction** (`public/css/styles.css`). Le corps de page réserve la zone de la barre d'état (`padding-top: env(safe-area-inset-top)`). Le décalage de défilement vers les ancres en tient compte aussi.
- **Écrans étroits.** Le titre d'accueil se réduit un peu plus sur les écrans très étroits (`clamp(1.7rem, 0.9rem + 5vw, 3.4rem)`) et peut couper un mot trop long.
- **Vérifié avec Playwright** sur sept largeurs, de 280 px (écran externe des premiers Fold) à 673 px (Fold ouvert) : aucun débordement. Avec une barre d'état simulée de 40 px, l'en-tête ne recouvre plus le contenu.
- **Tests** : unitaires 509 sur 509 ; bout en bout 45 sur 46 (l'échec « liens Tipeee » existait déjà avant).


## Semaine du 2 décembre 2026 — passage hebdomadaire du mercredi

**Moteur interne.** `data/moteur/file.json` est vide et `data/moteur/pistes.md` n'existe pas (dernier passage du moteur : 19 novembre, aucune question « à écrire à la main »). Aucune piste du moteur n'a donc pu servir ; les questions viennent de la recherche de la semaine. `file.json` est inchangé.

**Questions testées : 12** (toutes menaient à une « LACUNE » ou à une fiche hors sujet avant ce passage).
1. L'immigration explose : l'OCDE annonce encore une hausse de 9 % en France.
2. Les classes moyennes paient pour tout le monde et ne touchent rien.
3. Un revenu universel pousserait les gens à arrêter de travailler.
4. Le système de santé français est l'un des plus chers du monde pour des résultats médiocres.
5. Le harcèlement scolaire, on en fait trop : ça a toujours existé.
6. Il faut interdire les réseaux sociaux aux moins de 15 ans.
7. L'intelligence artificielle va supprimer la plupart des emplois.
8. Les data centers vont consommer toute notre électricité.
9. La France importe la moitié de ce qu'elle mange.
10. La police de proximité, ça ne sert à rien, c'est de l'angélisme.
11. Il faut interdire le voile à l'université, comme à l'école.
12. Partout en Europe l'extrême droite gagne : c'est le sens de l'histoire.

Avant ce passage : 10 « LACUNE » et 2 fiches hors sujet (`rsa-smic` pour les classes moyennes, `rn-voile-espace-public` / `laicite-loi-1905` pour le voile à l'université ; `souverainete-populaire` pour l'extrême droite en Europe). Une centaine de phrases candidates ont été testées avec `scripts/verifier-couverture.mjs` : la bibliothèque couvre déjà la plupart des affirmations courantes (référendum de sortie de l'UE, Restos du cœur, éoliennes et oiseaux, radars, TVA sociale, Mercosur, uniforme, mosquées, cartes Vitale, prénoms des agresseurs, juges de gauche, gouvernement des juges, sanctions contre la Russie, retraite à 60 ans, héritages, Venezuela, ZFE, cannabis, euro et prix, peine de mort, Milei, Meloni, Danemark, Suède, OTAN, etc.). Écartées comme quasi-doublons d'une fiche existante, alors même qu'elles menaient à une fiche hors sujet : semaine de quatre jours (`semaine-32-heures`), déserts médicaux (`regulation-installation-medecins`), loup (`loups-troupeaux`), grèves SNCF (`sncf-greves`), étudiants étrangers (`etudiants-etrangers-immigration`), riches qui partent (`taxe-zucman-exil`), retraités plus riches (`retraites-niveau-vie-actifs`), « l'Algérie doit tout à la France » (`colonisation-routes-ecoles`, `algerie-avant-colonisation`). Ces renvois hors sujet de la cartographie restent à corriger lors d'un prochain passage.

Actualité de la semaine prise en compte : Perspectives des migrations internationales 2026 de l'OCDE (12 novembre), article du Grand Continent du 30 novembre sur le niveau record de l'extrême droite dans les cinq pays les plus peuplés de l'UE, censure par le Conseil constitutionnel (août 2026) de l'article 1er de la loi sur les réseaux sociaux avant 15 ans, note de la Banque de France sur l'IA et l'embauche des jeunes (octobre 2026), étude de l'Insee sur la redistribution élargie (avril 2026), étude de l'Insee sur le commerce extérieur et la souveraineté (octobre 2026).

**Fiches créées : 12.**
- Générateur : `scripts/fiches/quotidien_20261202_0750.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js` (sans chiffre dans le texte).
- Les sources ont été ouvertes et lues le 2 décembre 2026 par quatre agents de recherche (trois fiches chacun), avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été contrôlé avant assemblage (validation de la bibliothèque, sous-thème existant, champ `publics`, au moins deux sources, fait défavorable, identifiant nouveau, lectures sans chiffre).

Trois premières sources de chacune :
- `immigration-ocde-hausse-2026` (trompeur, 5 sources) : OCDE (12 novembre 2026) ; OCDE (12 novembre 2026) ; AFP, publié par DH (dhnet.be) (12 novembre 2026).
- `classes-moyennes-paient-tout` (contredit, 5 sources) : Insee (M. André, A. Barrau, T. Renaud) (16 avril 2026) ; Observatoire des inégalités (25 août 2026) ; Banque des Territoires (Localtis) (20 avril 2026).
- `revenu-universel-paresse` (trompeur, 7 sources) : Ministère finlandais des Affaires sociales et de la Santé / Kela (6 mai 2020) ; OFCE – Sciences Po (Guillaume Allègre), billet de blog (2020 (date non affichée ; postérieur au rapport final du 6 mai 2020)) ; NBER (E. Vivalt, E. Rhodes, A. Bartik, D. Broockman, P. Krause, S. Miller) (juillet 2024 (révisé en 2026)).
- `sante-depenses-resultats-mediocres` (trompeur, 5 sources) : DREES (décembre 2025) ; OCDE (13 novembre 2025) ; DREES (octobre 2025 (données 2023)).
- `harcelement-scolaire-exagere` (contredit, 6 sources) : DEPP, ministère de l'Éducation nationale (1er juillet 2025 (corrigée le 11 septembre 2025)) ; DEPP, ministère de l'Éducation nationale (octobre 2026) ; Sénat, mission d'information (rapporteure Colette Mélot) (22 septembre 2021).
- `reseaux-sociaux-interdiction-moins-15-ans` (opinion, 8 sources) : Banque des Territoires (Localtis) (13 janvier 2026) ; LCP (La Chaîne parlementaire) (14 août 2026) ; Al Jazeera, d'après une étude de l'eSafety Commissioner (3 août 2026).
- `intelligence-artificielle-emplois` (trompeur, 6 sources) : Fonds monétaire international (blog de Kristalina Georgieva) (14 janvier 2024) ; Le Matin (Maroc), présentant une étude OIT–NASK (mai 2025 (étude publiée le 26 mai 2025)) ; OCDE (11 juillet 2023).
- `data-centers-electricite` (trompeur, 6 sources) : Agence internationale de l'énergie (AIE / IEA) (avril 2025) ; Service des données et études statistiques (SDES), ministère de la Transition écologique (2 juillet 2026) ; RTE (Réseau de transport d'électricité) (décembre 2025).
- `france-importe-moitie-alimentation` (trompeur, 6 sources) : Insee (15 octobre 2026) ; FranceAgriMer (2026) ; Pleinchamp, d'après Agreste (service statistique du ministère de l'Agriculture) (16 février 2026).
- `police-proximite-inutile` (trompeur, 8 sources) : Journal of Experimental Criminology (C. Gill, D. Weisburd, C. W. Telep et al.), vol. 10, p. 399-428 (2014) ; Banque des Territoires (Localtis), à partir d'un rapport de la Cour des comptes (27 avril 2023) ; Banque des Territoires (Localtis), à partir du SSMSI (ministère de l'Intérieur) (18 juillet 2024).
- `voile-universite-interdiction` (opinion, 6 sources) : Observatoire de la laïcité (Premier ministre) (15 décembre 2015) ; Sénat (ministère de l'Éducation nationale, de l'Enseignement supérieur et de la Recherche) (10 septembre 2015) ; Cour européenne des droits de l'homme (septembre 2024).
- `extreme-droite-europe-sens-histoire` (trompeur, 6 sources) : Le Grand Continent (Marin Saillofest) (30 novembre 2026) ; Institut Jacques Delors (Lukas Macek) (23 octobre 2023) ; Fondation Jean-Jaurès (Matthieu Boisdron) (11 mai 2026).

**Points fragiles signalés dans les limites des fiches :**
- **Lus à travers un article ou un résumé :** étude OIT–NASK sur l'IA (via la presse) ; décision du Conseil constitutionnel sur la loi « réseaux sociaux », avis de l'Anses et étude australienne d'eSafety (via la presse) ; rapport 2023 de la Cour des comptes sur les quartiers de reconquête républicaine et note du SSMSI (via la Banque des Territoires) ; prospective de l'ADEME sur le numérique (via Connaissance des Énergies) ; chiffres 2025 de la DGEF sur les titres de séjour (via l'AFP et Public Sénat, la page officielle ne s'ouvrant pas).
- **Données anciennes :** avis de l'Observatoire de la laïcité (2015) ; enquêtes de confiance dans la police (2018-2020) ; données de dépistage (2015-2020) ; expérimentation finlandaise (2017-2018).
- **À manier avec prudence :** l'OCDE et la DGEF ne mesurent pas la même chose (libre circulation incluse, étudiants exclus chez l'OCDE) ; redistribution élargie de l'Insee : séries expérimentales, données 2023, retraites comptées comme transferts ; étude allemande sur le revenu de base (107 personnes, pas encore évaluée par les pairs) et étude américaine NBER (synthèse lue seulement) ; solde agroalimentaire 2025 discordant selon les sources (+181 M€ Agreste, environ 200 M€ Insee, solde provisoire négatif cité par le Sénat en janvier 2026) ; moyenne de 27,9 % du Grand Continent dont la méthode n'est pas détaillée ; classement du PiS et du Fidesz comme « extrême droite » variable selon les auteurs ; sort des propositions de loi RN sur le voile à l'université non vérifié au-delà de leur dépôt ; suite du nouveau projet de loi sur les réseaux sociaux après le 14 septembre 2026 non vérifiée ; la question de l'eau des data centers n'est pas traitée (aucune source lue).

**Pages non ouvertes, donc non citées :** pages Légifrance (loi de 2004, Code de l'éducation, loi du 2 mars 2022 — leur contenu vient de sources officielles secondaires) ; pages Vie publique (exigent JavaScript) ; page de la DGEF sur les titres de séjour 2025 ; page de l'Anses (vérification anti-robot) ; rapport de la Commission de l'IA (mars 2024) ; résumé exécutif de l'AIE ; rapport de l'ADEME ; publication Agreste ; rapport complet du Sénat de 2022 sur la ferme France ; rapport original de la Cour des comptes sur les QRR.

**Reconnaissance des questions.** Après génération, 9 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit 10 concepts (`classes_moyennes`, `voile_universite`, `extreme_droite_europe`, `revenu_universel`, `ia_emplois`, `data_centers`, `import_alimentation`, `harcelement_scolaire`, `sante_cout_resultats`, `police_proximite`), leurs domaines et un argument placé en tête pour chacun. Comparaison avant/après sur 1 032 phrases de contrôle (affirmations de la bibliothèque et questions numérotées de ce journal) : aucune phrase ne change. Les 12 questions et les 12 affirmations des nouvelles fiches mènent chacune à leur fiche.

Variantes familières vérifiées (toutes mènent à la bonne fiche) : « La classe moyenne, c'est la vache à lait du pays » ; « Les étudiantes voilées à la fac, c'est contraire à la laïcité » ; « Les patriotes gagnent partout en Europe, c'est inévitable » ; « Avec l'IA, il n'y aura plus de boulot pour personne » ; « Les datacenters vont nous piquer toute l'électricité » ; « On importe la moitié de notre bouffe » ; « Le harcèlement à l'école, c'est des histoires de gamins » ; « Notre système de santé coûte une fortune pour des résultats médiocres » ; « La police de proximité de Jospin, c'était les flics qui jouaient au foot avec les dealers » ; « Interdire TikTok aux gamins de moins de 15 ans ». Non reconnue : « Le RU, il faudrait le donner à tout le monde… » (abréviation trop ambiguë, laissée de côté).

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Correction avant publication.** Le premier `npm test` (520 tests, 519 réussis) a signalé un scénario du banc de personnalisation : « La laïcité interdit les signes religieux dans la rue » menait à `voile-universite-interdiction` au lieu de `laicite-loi-1905`, à cause de deux mots-clés trop larges de la nouvelle fiche (« signes religieux enseignement superieur », « laicite etudiants »). Ils ont été resserrés (« voile enseignement superieur », « voile etudiantes laicite ») ; la phrase mène de nouveau à `laicite-loi-1905`, la comparaison des 1 032 phrases de contrôle a été refaite (aucun changement) et les tests ont été relancés.

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre relevé ; `public/js/soutien.js` est inchangé (571 € / mois et 77 tipeurs, relevé du 19 novembre).

**Vérifications.** `npm test` : 520 tests, 520 réussis (après la correction ci-dessus). Tests de bout en bout : 46 tests, 45 réussis. Le seul échec est le même que la semaine dernière : « liens Tipeee » (`tests/e2e/ui.test.js`), qui attend 3 liens Tipeee sur l'accueil et n'en trouve que 2. Il était déjà présent sur la version publiée avant le passage du 25 novembre : il vient de l'interface, pas des fiches, et n'a pas été corrigé ici (ce passage ne touche ni au design ni aux tests). Toujours à examiner.

## 7 décembre 2026 — vérification de l'application (demande du propriétaire)

- **Applications mobiles #13 et #14 (même version du code, `db1c81c`) :** les échecs viennent de GitHub, pas du code. Au n° 13, la compilation Android a échoué parce que Maven Central a refusé les téléchargements (« 429 Too Many Requests ») ; l'iOS était passé. Au n° 14, aucune machine macOS n'a été attribuée au job iOS, annulé au bout de 15 minutes sans avoir exécuté une seule étape ; l'Android était passé. Le job iOS du n° 14 a été relancé.
- **Site publié :** en ligne (« Publier sur GitHub Pages » réussi le 7 décembre sur `db1c81c`).
- **Test « liens Tipeee » corrigé (il échouait depuis le 25 novembre) :** l'application affiche bien les trois liens (jauge, carte de l'accueil, pied de page). Le test les comptait trop tôt, avant que la carte de l'accueil soit affichée. Il attend désormais l'accueil, et ses vérifications sont inchangées (3 liens, bonne adresse, nouvel onglet, `noopener`). Tests de bout en bout : 46 sur 46.

## Semaine du 9 décembre 2026 — passage hebdomadaire du mercredi

**Moteur interne.** `data/moteur/file.json` est vide et `data/moteur/pistes.md` n'existe pas (dernier passage du moteur : 19 novembre, aucune question « à écrire à la main »). Aucune piste du moteur n'a donc pu servir ; les questions viennent de la recherche de la semaine. `file.json` et `questions.txt` sont inchangés.

**Questions testées : 12** (toutes menaient à une « LACUNE » ou à une fiche hors sujet avant ce passage).
1. Le terrorisme d'extrême droite n'existe pas en France : l'attentat de Trappes, c'est l'acte d'un déséquilibré.
2. Les actes antimusulmans sont exagérés : on crie à l'islamophobie pour faire taire toute critique.
3. Les jeux vidéo violents rendent les jeunes violents.
4. Il y a plus de logements vides que de sans-abri : il suffirait de les réquisitionner.
5. Les meublés touristiques comme Airbnb vident les centres-villes et font flamber les loyers.
6. Le chômage est au plus bas grâce à la politique de Macron.
7. Les PFAS, c'est une psychose montée par les écologistes.
8. Les Outre-mer coûtent trop cher à la France : ils vivent sous perfusion.
9. On ne peut plus dire joyeux Noël : les marchés de Noël sont rebaptisés marchés d'hiver pour ne pas froisser les musulmans.
10. La France insoumise veut supprimer les prisons et vider les cellules.
11. L'Espagne régularise et accueille des immigrés, et elle le paie : chômage, insécurité, vote Vox.
12. Les syndicats ne représentent personne : à peine 10 % des salariés sont syndiqués.

Avant ce passage : 6 « LACUNE » (logements vides, meublés touristiques, chômage, PFAS, Noël, terrorisme d'extrême droite dans une formulation courte) et 6 fiches hors sujet (`musulmans-amalgames` pour les actes antimusulmans et Noël, `delinquance-partout` pour les jeux vidéo, `pauvrete-france` pour l'outre-mer, `melenchon-crie` pour LFI et les prisons, `immigration-emploi` pour l'Espagne, `justice-laxiste-prison` pour les syndicats). Environ 160 phrases candidates ont été testées avec `scripts/verifier-couverture.mjs` ; les autres étaient déjà couvertes ou quasi-doublons d'une fiche existante (radars, sanctions contre la Russie, retraites versées en Algérie, Allemagne et lois Hartz, euro, numerus clausus, Hamas, GPA, 5G, ARENH…).

Actualité de la semaine prise en compte : hommage national du 4 décembre 2026 aux victimes de l'attentat raciste de Trappes et La Verrière (et présence contestée du RN) ; déplacement de Jordan Bardella aux Antilles (vie chère, eau, insécurité) ; élections générales espagnoles du 29 novembre 2026 ; nouveau record de surpopulation carcérale (91 511 détenus au 1er novembre 2026) ; taux de chômage de l'Insee au 3e trimestre 2026 ; marchés de Noël.

**Fiches créées : 12.**
- Générateur : `scripts/fiches/quotidien_20261209_0700.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js` (sans chiffre dans le texte).
- Les sources ont été ouvertes et lues le 9 décembre 2026 par quatre agents de recherche (trois fiches chacun), avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été contrôlé avant assemblage (exécution, sous-thème existant, champ `publics`, au moins deux sources, fait défavorable, identifiant nouveau, lectures sans chiffre).

Trois premières sources de chacune :
- `terrorisme-ultradroite-existe` (contredit, 6 sources) : Le Club des juristes (29 octobre 2026) ; AFP, publié par DH (dhnet.be) (29 octobre 2026) ; Euronews (4 décembre 2026).
- `actes-antimusulmans-exageres` (trompeur, 7 sources) : Commission nationale consultative des droits de l'homme (CNCDH) (juin 2026) ; Euronews (29 mai 2026) ; Banque des Territoires (Localtis) (13 février 2026).
- `jeux-video-violence` (contredit, 6 sources) : American Psychological Association (APA) (3 mars 2020) ; Université d'Oxford (Oxford Internet Institute, A. Przybylski et N. Weinstein, étude publiée dans Royal Society Open Science) (13 février 2019) ; PNAS (A. T. Prescott, J. D. Sargent, J. G. Hull, Dartmouth College) (1er octobre 2018).
- `logements-vides-sans-abri` (plutot_exact, 10 sources) : Insee (Camille Freppel) (12 septembre 2024) ; Insee (Camille Hurard, Laurent Huault) (janvier 2024) ; Ministère chargé du Logement (ecologie.gouv.fr) (18 janvier 2021, mis à jour le 5 mai 2025).
- `meubles-touristiques-centres-villes` (plutot_exact, 7 sources) : Journal of Urban Economics, vol. 119 (M.-À. Garcia-López, J. Jofre-Monseny, R. Martínez-Mazza, M. Segú), dépôt UCL Discovery (2020) ; International Regional Science Review, vol. 43 (K. Ayouba, M.-L. Breuillé, C. Grivault, J. Le Gallo), notice RePEc (2020) ; Ville de Paris (mis à jour le 26 mars 2025).
- `chomage-bas-macron` (trompeur, 8 sources) : Économie Matin (chiffres Insee) (10 novembre 2026) ; Insee (7 août 2026) ; Insee (17 mai 2023).
- `pfas-psychose` (contredit, 6 sources) : Banque des Territoires (Localtis), d'après l'Anses (3 décembre 2025) ; Centre international de recherche sur le cancer (CIRC, OMS) (1er décembre 2023) ; Santé publique France (3 septembre 2019 (mis à jour le 22 janvier 2020)).
- `outre-mer-perfusion` (trompeur, 7 sources) : Sénat (T. Mohamed Soilihi, rapporteur pour avis) (novembre 2026) ; Cour des comptes / Sénat (24 mai 2022) ; Insee (K. Dufour, M. Monziols) (juillet 2023).
- `noel-interdit-joyeux-noel` (contredit, 5 sources) : Libération CheckNews (E. de La Roche Saint-André), republié par La Libre Belgique (17 décembre 2024) ; AFP (publié par DH) (5 décembre 2026) ; Ipsos (19 décembre 2024).
- `lfi-supprimer-prisons` (contredit, 9 sources) : La France insoumise (site melenchon2027.fr) (non datée (programme en ligne, lu le 9 décembre 2026)) ; Assemblée nationale (premier signataire Ugo Bernalicis, puis Mathilde Panot et d'autres députés) (15 octobre 2024) ; La France insoumise (communiqué) (30 octobre 2024).
- `espagne-immigration-economie` (trompeur, 10 sources) : Ministère espagnol de l'Inclusion, de la Sécurité sociale et des Migrations (14 avril 2026) ; Ministère espagnol de l'Inclusion, de la Sécurité sociale et des Migrations (2 juillet 2026) ; INE (Instituto Nacional de Estadística) (12 novembre 2026).
- `syndicats-representativite` (trompeur, 6 sources) : Acteurs publics (Marie Malaterre, d'après les données de la Dares, de la DGAFP, de la DGT et de l'OCDE compilées par l'historien Laurent Frajerman) (16 novembre 2026) ; Ministère du Travail (Haut Conseil du dialogue social) (12 juin 2025) ; Eurofound (agence de l'Union européenne), d'après l'OCDE et AIAS (1er novembre 2024).

**Points fragiles signalés dans les limites des fiches :**
- **Terrorisme d'extrême droite :** le suspect de Trappes n'est pas nommé et reste présumé innocent ; la thèse du « déséquilibré » est écartée d'après le parquet cité par l'AFP (« une interprétation de l'intéressé ») ; la page officielle de l'hommage (info.gouv.fr) ne s'est pas ouverte ; les « projets déjoués » d'ultradroite viennent d'une réponse ministérielle de 2024. Fait défavorable : le djihadisme reste la première menace (Europol).
- **Lus à travers la presse ou un résumé :** bilan 2025 des actes antireligieux (page du ministère de l'Intérieur non ouverte) ; campagne PFAS de l'Anses et loi du 27 février 2025 (via Localtis) ; cadre juridique des crèches (Conseil d'État non ouvert, via l'AFP) ; taux de chômage du 3e trimestre 2026 (via Économie Matin ; le 2e trimestre vient de l'Insee) ; taux de syndicalisation de la Dares (via Acteurs publics) ; avis du CGLPL (via la presse) ; emploi espagnol du 3e trimestre 2026 (via la presse, l'INE refusant la lecture).
- **Données anciennes :** enquête Sans-domicile de l'Insee (2012 ; les résultats de l'enquête 2025 sont attendus) ; bilans de réquisition (2001-2013) ; pauvreté outre-mer par territoire (2017) ; Esteban (2014-2016) ; études sur les jeux vidéo (2018-2020) ; TeO2 (2019-2020) ; couverture conventionnelle de 98 % (2018).
- **Dates non vérifiées :** Insee Première n° 1911 (indiquée « 2022 ») ; rapport annuel abrégé de la Banque d'Espagne (indiqué « 2026 »).
- **Discordances :** sièges du PP et de Vox (132 + 52 selon l'AFP, 186 au total selon Le Grand Continent, cité dans `extreme-droite-europe-sens-histoire`) ; « meilleur score » de Vox (l'AFP écrit « égalant son meilleur score de 2019 ») ; participation aux élections professionnelles (36,63 % selon le ministère, 27,6 % sur une autre base selon Acteurs publics).
- **Programme de LFI :** laec.fr refuse la lecture automatique ; seul le chapitre « Libertés publiques et sûreté » (melenchon2027.fr) et la proposition de loi n° 431 ont été lus.

**Reconnaissance des questions.** Après génération, 3 questions menaient déjà à leur fiche. `public/js/cartographie.js` reçoit 11 concepts (`terrorisme_ultradroite`, `actes_antimusulmans`, `jeux_video`, `logements_vides`, `meubles_touristiques`, `pfas`, `outre_mer`, `noel_interdit`, `lfi_prisons`, `espagne_immigration`, `syndicats_representativite`), leurs domaines et un argument placé en tête pour chacun. Comparaison avant/après sur 643 phrases de contrôle (affirmations de la bibliothèque et questions numérotées de ce journal) : seules changent les affirmations des 10 nouvelles fiches concernées, qui mènent désormais à leur fiche. Deux effets de bord repérés puis corrigés : « Les crèches de Noël sont interdites dans les mairies » (le concept `noel_interdit` exclut désormais les crèches : la phrase mène de nouveau à `creches-noel-mairies`) et « Mayotte est submergée par l'immigration comorienne » (Mayotte retirée du concept `outre_mer` : la phrase mène de nouveau à `mayotte-immigration-comores`).

Variantes familières vérifiées (toutes mènent à la bonne fiche) : « Le terrorisme d'extrême droite, ça n'existe pas en France » ; « Les musulmans ne sont pas victimes de racisme en France » ; « Les jeux vidéo, c'est ce qui a provoqué les émeutes » ; « Il suffirait de réquisitionner les logements vides pour loger les SDF » ; « Airbnb fait flamber les loyers » ; « Grâce à Macron, on a le plein emploi » ; « Les polluants éternels, c'est du flan » ; « Les DOM-TOM, c'est un gouffre financier » ; « Bientôt Noël sera interdit en France » ; « Les mélenchonistes veulent libérer tous les détenus » ; « L'Espagne a une économie florissante grâce à l'immigration » ; « Les syndicats ne représentent personne ». Reste orientée ailleurs : « L'Espagne régularise les clandestins et elle le paie avec le chômage et Vox » (vers `immigration-emploi`, fiche voisine pertinente).

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre relevé ; `public/js/soutien.js` est inchangé (571 € / mois et 77 tipeurs, relevé du 19 novembre).

**Vérifications.** `npm test` : 520 tests, 520 réussis. Tests de bout en bout : 46 tests, 46 réussis.

## 11 décembre 2026 — « Le dossier RN » (demande du propriétaire)

**Ce qui a été ajouté.** Une grande carte « Le dossier RN » sur l'accueil ouvre une page dédiée (`#/dossier-rn`). Elle contient quatre compteurs, calculés à partir des cartes et non saisis à la main, puis 50 pièces filtrables :
- 16 pièces judiciaires (« le casier ») ;
- 5 sur l'antisémitisme ;
- 6 sur la nostalgie de Vichy, du nazisme et de l'OAS ;
- 6 sur le racisme ;
- 17 décisions de mairies FN/RN contre des associations, la culture et les syndicats.

Elle se termine par une frise de 25 jalons (1972-2026) et des liens vers les fiches de la bibliothèque qui en parlent. Le ton est percutant, avec des touches de satire dans les accroches. Les faits eux-mêmes sont neutres et viennent des sources lues.

**Fichiers.**
- `data/dossier-rn/dossier.json` : le dossier complet, avec pour chaque source le passage lu. C'est la trace de vérification.
- `scripts/dossier-rn/generer.mjs` génère `public/js/dossier-rn-data.js`, chargé seulement à l'ouverture de la page.
- `public/js/dossier-rn.js` : la page et la carte de l'accueil. Les styles sont à la fin de `public/css/styles.css`.
- `tests/unit/dossier-rn.test.js` : sources présentes, statuts cohérents, filtres, échappement.

Pour modifier le dossier, on édite `dossier.json`, puis on lance `node scripts/dossier-rn/generer.mjs`.

**Méthode.** Quatre agents de recherche ont travaillé en parallèle (justice ; antisémitisme et nostalgie ; mairies ; frise). Chaque source a été ouverte avec l'outil de lecture, qui résume : les citations sont à revérifier mot pour mot. Le statut judiciaire exact est affiché sur chaque carte.
- **Affaire des assistants parlementaires :** arrêt de la cour d'appel de Paris du 7 juillet 2026, pourvois en cassation en cours. Elle n'est donc pas présentée comme définitive.
- **Affaires de Jean-Marie Le Pen :** la relaxe pour « fournée » est signalée.
- **Écrits attribués à Jordan Bardella :** ils sont présentés comme des accusations contestées. Il a porté plainte, et le parquet a ouvert le 2 décembre 2026 une enquête pour faux et usage de faux.

Les simples candidats, colistiers, conseillers municipaux et militants ne sont pas nommés. C'est le cas notamment du conseiller municipal de Saint-Avold qui chantait « Maréchal, nous voilà » et de l'ancienne conseillère municipale d'Agen.

**Écarté faute de source lisible ou par prudence :**
- colistier retiré pour un tatouage nazi (Amboise, Perpignan : pages non ouvertes, ou faits différents de ce qui circulait) ;
- votes d'élus RN contre le Planning familial en région ou département (aucun vote nominatif sourcé) ;
- emprunt russe (pas de condamnation) ;
- condamnation de Bruno Gollnisch (annulée en cassation selon les souvenirs de l'agent, non vérifié) ;
- présence au mariage de Frédéric Chatillon (association de personnes) ;
- possible salut nazi d'un anonyme au meeting d'Orléans ;
- autocollants pro-RN chez le suspect de Trappes (suspect présumé innocent, lien hasardeux) ;
- Béziers (Robert Ménard n'est pas membre du RN).

**À harmoniser plus tard.** La fiche `le-pen-condamnation-juges` donne un préjudice de 1 943 696,31 €, d'après un blog d'avocat. Le communiqué officiel de la cour d'appel parle de « plus de 2,8 millions d'euros ».

## 13 décembre 2026 — compteur d'utilisation anonyme (demande du propriétaire)

**Ce qui a été ajouté.** L'accueil affiche une ligne publique sous les cartes de choix du public : le nombre de personnes (appareils) et le nombre d'ouvertures, avec un détail par plateforme (site, Android, iPhone). Le compteur est hébergé par le Worker du direct (`worker-direct/`), qui était déjà en service.

**Fonctionnement.** À chaque visite, l'application envoie seulement `{ plateforme, nouveau }`. Le serveur additionne et ne garde que des totaux : ni adresse IP, ni identifiant, ni heure de visite. Les totaux sont stockés dans un objet durable Cloudflare (stockage SQLite, offre gratuite), créé automatiquement au déploiement.

**Confidentialité.** On peut refuser le comptage dans « Mes données ». La page « Confidentialité » de l'application, `public/confidentialite.html`, `AUDIT-CONFIDENTIALITE.md` et `docs/DIRECT.md` sont mis à jour.

**Boutiques.** Les déclarations de Google Play et de l'App Store sont à modifier avant la prochaine version de l'appli. La marche à suivre est dans `mobile/store/FICHES-BOUTIQUES.md`.

**Tests.** `tests/unit/compteur.test.js` couvre :
- les totaux par plateforme ;
- le stockage limité aux totaux ;
- les origines refusées et le plafond de 600 comptages par minute ;
- l'affichage.

`npm test` : 529 sur 529. Tests de bout en bout : 46 sur 46.

**Mise à jour du même jour (demande du propriétaire).** Le compteur ne fonctionne plus que sur le site web. Les applis Android et iPhone ne comptent rien (`cptActif()`). Leurs déclarations « aucune donnée collectée » dans les boutiques restent donc exactes, et `FICHES-BOUTIQUES.md` et `docs/MOBILE.md` ont retrouvé leur version précédente. L'accueil du site affiche le nombre de personnes et le nombre de visites, sans détail par plateforme.

## 13 décembre 2026 — fenêtre « Soutenir le projet » (demande du propriétaire)

**Ce qui a été ajouté.** Une fenêtre s'ouvre par-dessus l'application, au plus une fois par semaine calendaire (du lundi au dimanche). Elle apparaît aussi chez les personnes qui avaient déjà utilisé l'application.
- **Contenu :** « L'appli est gratuite. Elle le restera. » ; un don à prix libre sur Tipeee ; la mention « Que tu donnes ou non, tu gardes l'accès complet à toute l'application, gratuitement » ; la jauge des soutiens.
- **Boutons :** « Je soutiens à prix libre » ouvre Tipeee dans un nouvel onglet ; « Continuer gratuitement », la croix, la touche Échap ou un clic à côté la ferment.
- **Où elle n'apparaît pas :** dans les applis des boutiques, où le soutien est masqué (`soutienActif()`), et dans les navigateurs automatisés des tests (`navigator.webdriver`).
- **Sur l'appareil :** seule la semaine du dernier affichage est notée (`gtp-soutien-semaine`), et rien n'est envoyé.

**Fichiers.** `public/js/soutien-popup.js` et `tests/unit/soutien-popup.test.js`.

## 13 décembre 2026 — onglet « Votes » et classement de cohérence (demande du propriétaire)

**Ce qui a été ajouté.**
- **Un cinquième onglet « Votes »,** placé en dernier et présent sur le site seulement.
- **Les données :** 14 526 scrutins de l'Assemblée nationale depuis juin 2022 (4 106 en 16e législature, 10 420 en 17e), 842 députés et 26 groupes, tirés des données ouvertes officielles.
- **Les vues :**
  - un hémicycle animé ;
  - « qui vote avec qui » ;
  - la recherche et les filtres ;
  - la page d'un scrutin, député par député ;
  - la page d'un député ;
  - le classement « Cohérence : ils votent ce qu'ils ont promis ? ».

Détail et méthode : `docs/VOTES.md`.

**Cohérence.** Quatre agents de recherche ont travaillé avec les mêmes consignes (gauche, Ensemble, RN et UDR, LR et LIOT) : 68 engagements et 108 scrutins. Résultat en 17e législature :
- LFI, GDR, les écologistes et le RN sont à 100 % ;
- DR est à 95,8 % et le PS à 94,4 % ;
- l'UDR est à 83,3 %, en désaccord avec le programme commun sur les retraites ;
- au bloc central, EPR est à 84,4 %, HOR à 81,3 % et le MoDem à 78,1 %.

L'appli dit clairement qu'un score élevé mesure la fidélité à un programme, pas sa valeur. Une règle commune exclut les motions de censure, qui n'enregistrent que les voix « pour ».

**Tests.** `tests/unit/votes.test.js` couvre le constructeur, les positions recalculées, les thèmes, l'hémicycle et le calcul de cohérence. Le test de bout en bout de la barre d'onglets passe à 5 onglets.

**Mise à jour du même jour : la note de « posture » (demande du propriétaire).** Le score de cohérence est désormais la moyenne de deux notes : le programme, et la posture face au gouvernement. Un groupe déclaré d'opposition perd des points quand il vote les textes importants de la Macronie, s'abstient pour les laisser passer ou refuse la censure. Il est signalé quand ses voix ont été décisives (« a sauvé le gouvernement »). La règle inverse s'applique au camp gouvernemental.

Classement en 17e législature :

| Groupe | Score final | Note de posture |
|---|---|---|
| DR (au gouvernement depuis septembre 2024) | 95,9 % | — |
| EPR | 90,7 % | — |
| LFI | 90,3 % | 80,6 % |
| Horizons | 89,5 % | — |
| MoDem | 89,1 % | — |
| Écologistes | 85,5 % | 71 % |
| GDR | 85,1 % | 70,2 % |
| PS | 64,6 % | 34,7 %, 9 votes décisifs |
| RN | 64,5 % | 29 %, 18 votes décisifs |
| UDR | 56,2 % | 29 % |
| LIOT, hors classement | 51,6 % | 3,2 % |

La procédure de destitution n'a jamais été votée en séance : elle est citée hors calcul. Méthode : `docs/VOTES.md`.

## 15/12/2026 — Hall of Fame des fondatrices et fondateurs

- Le bouton « Autonome » de l’en-tête devient « 🏆 Hall of Fame » (la pastille de mode reste visible seulement en mode connecté).
- Nouvelle page `#/hall-of-fame` : 49 soutiens « Fondateur » Tipeee (deux listes fusionnées, 4 doublons retirés : Eileene, Lahoud.aime, Rodolphe Chauvel, Zac abaddon), cartes-médailles animées, mouvement réduit respecté, bouton Tipeee masqué dans les applis.
- Test unitaire `tests/unit/hall-of-fame.test.js`. E2E : 45/46 ; l’échec vient de la fiche `ukraine-negocier-poutine` arrivée à sa date d’actualisation (15/12/2026), à revérifier au prochain passage hebdomadaire.

## Semaine du 16 décembre 2026 — passage hebdomadaire du mercredi

**Moteur interne.** `data/moteur/file.json` est vide et `data/moteur/pistes.md` n'existe pas (dernier passage du moteur : 19 novembre, aucune question « à écrire à la main »). Aucune piste du moteur n'a donc pu servir ; les questions viennent de la recherche de la semaine. `file.json` et `questions.txt` sont inchangés.

**Questions testées : 12** (toutes menaient à une « LACUNE » ou à une fiche hors sujet avant ce passage).
1. Le Code du travail français est trop épais : en Suisse il tient en quelques dizaines de pages, c'est pour ça qu'on n'embauche pas.
2. Supprimer un jour férié rapporterait des milliards et redresserait les comptes publics.
3. La France n'a plus d'industrie : tout a été délocalisé.
4. Shein et Temu permettent aux gens modestes de s'habiller et de consommer : les taxer, c'est punir les pauvres.
5. Si les courses ont flambé, c'est à cause des normes et des taxes, pas des marges des industriels.
6. La carte d'invalidité va disparaître au 31 décembre 2026 et les personnes handicapées vont perdre leurs droits.
7. 500 000 étrangers entrent en France chaque année.
8. Les naturalisations explosent : on distribue la nationalité française à tour de bras.
9. Pour arrêter la drogue, il suffit de fermer les frontières.
10. Brigitte Macron serait en réalité un homme : on nous cache la vérité.
11. La France insoumise bloque l'Assemblée avec des milliers d'amendements.
12. Les députés sont payés à ne rien faire, ils ne sont jamais dans l'hémicycle.

Avant ce passage : 9 « LACUNE » sous une forme courte (jour férié, industrie, Shein et Temu, prix alimentaires, carte d'invalidité, 500 000 étrangers, naturalisations, drogue et frontières, Brigitte Macron, députés) et des fiches hors sujet pour les formulations longues (`morts-au-travail` pour le Code du travail, `dividendes-salaires` pour l'industrie, `impots-assistanat` pour Shein et pour les prix alimentaires, `aah-suffisante` pour la carte d'invalidité, `nationalite-trop-facile` pour les naturalisations, `medias-concentration` pour Brigitte Macron, `melenchon-crie` pour l'obstruction de LFI). Environ 250 phrases candidates ont été testées avec `scripts/verifier-couverture.mjs` ; la bibliothèque (591 fiches) couvrait déjà la grande majorité (fraude sociale, AME, OQTF, droit du sol, remigration, Front populaire et 1940, Vendée, Milei, Bukele, Danemark, loups, dermatose nodulaire, 49.3, retraite à 60 ans, exil fiscal, Syndicat de la magistrature, Restos du cœur, école privée, redoublement…). Les deux fiches d'immigration de la semaine (500 000 entrées, naturalisations) ont été écrites avec un angle distinct de `immigration-ocde-hausse-2026` et `nationalite-trop-facile` (doubles comptes et sorties ; tendance chiffrée et durcissement de 2025-2026).

Actualité de la semaine prise en compte : chiffre de « 500 000 étrangers par an » avancé par Jordan Bardella le 10 novembre 2026 et démonté par AFP Factuel ; débats sur la complexité du Code du travail (comparaisons avec la Suisse) ; fin de validité des anciennes cartes d'invalidité au 31 décembre 2026 ; nouvelles motions de censure sur le budget 2027 ; taxe européenne sur les petits colis et loi anti-fast-fashion ; procédure américaine des époux Macron (octobre 2026) ; statistiques 2025 de la nationalité (juin 2026) et saisies record de cocaïne en 2025.

**Fiches créées : 12.**
- Générateur : `scripts/fiches/quotidien_20261216_0847.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js` (sans chiffre dans le texte).
- Les sources ont été ouvertes et lues le 16 décembre 2026 par quatre agents de recherche (deux à trois fiches chacun), avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot. Chaque lot a été contrôlé avant assemblage (exécution, sous-thème existant, champ `publics`, au moins deux sources, fait défavorable, identifiant nouveau, lectures sans chiffre).

Sources principales :
- `code-travail-trop-long` (trompeur, 7 sources) : Les Surligneurs (17 septembre 2026) ; SECO et Office fédéral de la statistique (Suisse) ; OCDE, Perspectives de l'emploi (7 juillet 2026) ; France Stratégie, évaluation des ordonnances de 2017 (décembre 2021).
- `jour-ferie-suppression-milliards` (trompeur, 8 sources) : info.gouv.fr (15 juillet 2025) ; AFP via Ouest-France (10 août 2025) ; Public Sénat (3 septembre 2025) ; CNSA (18 mai 2026) ; Vie publique d'après l'Insee (1er avril 2026).
- `france-plus-industrie` (trompeur, 7 sources) : Insee Première n° 2084 (décembre 2025) ; Insee (juillet 2026) ; DGE, Thémas n° 20 (mai 2024) ; baromètre industriel de l'État (mars-avril 2026).
- `shein-temu-taxer-pauvres` (trompeur, 9 sources) : Crédoc (novembre 2025) ; douane (19 février 2026) ; info.gouv.fr (1er juillet 2026) ; Public Sénat (29 juin 2026) ; UFC-Que Choisir (octobre 2025).
- `prix-alimentation-marges` (contredit, 7 sources) : Observatoire de la formation des prix et des marges (9 juillet 2026) ; Insee Analyses n° 123 (juillet 2026) ; Insee Première n° 2018 (octobre 2024) ; commission d'enquête du Sénat (19 mai 2026) ; FMI (juin 2023).
- `carte-invalidite-disparition` (trompeur, 7 sources) : service-public.fr (28 septembre 2026) ; décret n° 2016-1849 ; Mon Parcours Handicap (octobre 2026) ; CNSA (activité 2023 des MDPH).
- `immigration-500000-par-an` (contredit, 8 sources) : AFP Factuel (25 novembre 2026, lu dans une republication) ; Insee Première n° 2107 (4 juin 2026) ; Insee (15 octobre 2026) ; DGEF (30 juin 2026).
- `naturalisations-explosent` (contredit, 6 sources) : DGEF, Essentiels n° 147 (30 juin 2026) ; Vie publique (27 janvier 2026 et circulaire du 2 mai 2025) ; Eurostat (mars 2026).
- `drogue-frontieres-fermer` (contredit, 10 sources) : Conseil d'État (7 mars 2025) ; AFP via Outremers360 (18 mars 2026) ; rapport de la commission d'enquête du Sénat n° 588 (mai 2024) ; plan Douane 2030 (juillet 2026) ; EUDA (2026) ; OFDT (décembre 2025).
- `brigitte-macron-rumeur-transgenre` (contredit, 8 sources) : Le Club des juristes (6 janvier 2026) ; AP via PBS (5 janvier 2026) ; AFP via La Libre (14 juillet 2025) ; Reuters (28 octobre 2026) ; Conspiracy Watch (juillet 2026).
- `lfi-obstruction-amendements` (trompeur, 8 sources) : Public Sénat (3 février 2023) ; LCP (février 2023) ; bilan officiel de la XVIe législature (Assemblée nationale) ; Vie publique.
- `deputes-payes-rien-faire` (trompeur, 6 sources) : Règlement de l'Assemblée nationale (avril 2025) ; bilan de la XVIe législature ; rapport François-Rozenberg (14 juin 2019) ; Vie publique (9 novembre 2026).

**Points fragiles signalés dans les limites des fiches :**
- **Pages non lisibles ou lues via la presse :** vérification franceinfo des propos de David Lisnard (refus de lecture : seules des citations rapportées par une autre source sont reprises) ; original de l'AFP Factuel sur les 500 000 entrées (lu dans une republication) ; décisions de justice sur la rumeur visant Brigitte Macron (dépêches AFP, AP, Reuters reprises par la presse) ; retrait de la mesure sur les jours fériés (source secondaire) ; taux de marge de 48,5 % de l'Insee lu dans un rapport parlementaire ; décret de 2016 lu dans une copie préfectorale ; maintien de la demi-part fiscale (site commercial, à confirmer).
- **Données anciennes :** études sur les causes de la désindustrialisation (2011) et comparaison européenne (2015) ; délais des MDPH (2023) ; rapport sur le travail des députés (2019) ; évaluation des ordonnances (2021).
- **Discordances :** premiers titres de séjour 2025 (chiffres provisoires différents en janvier et juin 2026) ; saisies de cocaïne 2025 (84,3 t tous services selon le ministre, 31 t pour la douane seule) ; peines de prison ferme dans le procès pour cyberharcèlement (« au moins une »).
- **Correction en cours de recherche :** l'obstruction record de 2006 (privatisation de GDF) venait de la gauche, pas de la droite ; la fiche `lfi-obstruction-amendements` le dit et cite à côté les 20 326 amendements de LR (2022-2024).
- **Honnêteté envers la gauche :** `carte-invalidite-disparition` vérifie une inquiétude relayée à gauche (la date du 31 décembre 2026 est réelle, les droits ne disparaissent pas) ; aucune citation n'est attribuée à un député faute de source lisible. `lfi-obstruction-amendements` reconnaît que LFI a pratiqué l'obstruction en 2023.

**Reconnaissance des questions.** Après génération, 4 questions menaient déjà à leur fiche (jour férié, 500 000 entrées, drogue, députés). `public/js/cartographie.js` reçoit 8 concepts (`code_travail_epais`, `industrie_france`, `shein_temu`, `prix_alimentation`, `carte_invalidite`, `naturalisations`, `rumeur_brigitte`, `lfi_obstruction`), leurs domaines et un argument placé en tête pour chacun. Comparaison avant/après sur 1 092 phrases de contrôle (affirmations de la bibliothèque et questions numérotées de ce journal) : seules changent les affirmations de 8 nouvelles fiches, qui mènent désormais à leur fiche. Variantes courtes vérifiées (toutes mènent à la bonne fiche) : « Le Code du travail fait des milliers de pages, en Suisse il est dix fois plus court » ; « Supprimer un jour férié rapporterait des milliards » ; « La France n'a plus d'industrie » ; « Shein et Temu détruisent le commerce français » ; « Les prix de l'alimentation ont explosé à cause des marges de la grande distribution » ; « La carte d'invalidité va disparaître au 31 décembre 2026 » ; « Bardella a raison, 500 000 étrangers arrivent chaque année » ; « Les naturalisations explosent en France » ; « La drogue entre par les frontières, il faut les fermer » ; « Brigitte Macron est un homme » ; « LFI bloque l'Assemblée avec des milliers d'amendements » ; « Les députés sont payés à ne rien faire ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue (demande d'accès restée sans réponse dans cette session automatique, comme aux passages précédents). Aucun chiffre relevé ; `public/js/soutien.js` est inchangé (571 € / mois et 77 tipeurs, relevé du 19 novembre).

**Vérifications.** `npm test` : 544 tests, 544 réussis. Tests de bout en bout : 46 tests, 45 réussis, 1 échec **sans lien avec ce passage** : le test « bibliothèque : filtre, recherche, fiche à actualiser… » attend exactement une fiche « à actualiser » ; or la fiche `ukraine-negocier-poutine` l'est devenue le 15 décembre 2026 (date `a_actualiser_le`, « suite des pourparlers d'Abou Dhabi »), en plus de `chomeurs-travailler`. Ni le test ni la date n'ont été modifiés : il faut réactualiser cette fiche avec des sources lues sur l'état des négociations (à faire lors d'un prochain passage ou à la demande du propriétaire). Le flux « Publier sur GitHub Pages » ne lance que `npm test` et n'est pas bloqué. Les appels au Worker (`gauchise-direct…workers.dev`) sont refusés par le réseau de la session, comme d'habitude.

## Semaine du 23 décembre 2026 — passage hebdomadaire du mercredi

**Moteur interne.** `data/moteur/file.json` est toujours vide et `data/moteur/pistes.md` n'existe pas (dernier passage du moteur : 19 novembre). Aucune piste du moteur n'a donc pu servir. Les questions viennent de la recherche de la semaine. `file.json` et `questions.txt` sont inchangés.

**Questions testées : 11 nouvelles**, plus l'actualisation d'une fiche. Toutes menaient à une « LACUNE » ou à une fiche hors sujet avant ce passage.
1. La France insoumise veut supprimer les fêtes et les chants de Noël au nom de la laïcité.
2. Le vaccin contre la grippe ne sert à rien, il est inefficace.
3. Le chlordécone aux Antilles, c'est exagéré : aucun lien prouvé avec les cancers.
4. Nicolas Sarkozy est victime d'un acharnement des juges.
5. Avec la priorité nationale, on pourra réserver les marchés publics aux entreprises françaises.
6. Supprimer la CSG sur les salaires augmenterait le salaire net sans rien coûter à personne.
7. La Russie ne menace pas la France : c'est de la propagande pour justifier la guerre.
8. Trump a raison de vouloir le Groenland : c'est une colonie danoise qui serait mieux chez les Américains.
9. Les « USAID Files » prouvent que les médias et les ONG sont payés pour manipuler l'opinion.
10. La France est en récession parce qu'elle dépense trop pour le social et taxe trop.
11. Les centres de rétention administrative, c'est l'hôtel : les sans-papiers y sont mieux traités que nos SDF.

**Avant ce passage :**
- *LACUNE :* CSG, Russie (forme courte), récession (forme courte), centres de rétention (forme courte), Sarkozy (forme courte).
- *Fiches hors sujet :*
  - Noël et LFI → `melenchon-crie` ;
  - vaccin contre la grippe → `vaccins-arn-mortalite` ;
  - chlordécone → `outre-mer-perfusion` ;
  - Sarkozy → `justice-laxiste-prison` ;
  - marchés publics → `immigres-aides` ;
  - Russie → `medias-concentration` ;
  - Groenland → `danemark-gauche-frontieres` ;
  - USAID → `medias-concentration` ;
  - récession → `impots-assistanat` ;
  - centres de rétention → `migrants-hotel-sdf`.

**Phrases candidates écartées parce que déjà couvertes.** Environ 150 phrases ont été testées avec `scripts/verifier-couverture.mjs` sur la bibliothèque (603 fiches). La plupart étaient déjà couvertes, par exemple :
- discriminations, aides aux étrangers, part des étrangers à la CAF ;
- Noël « interdit » et marchés de Noël ;
- pays le plus taxé, Mercosur, électricité, Zucman ;
- arrêts maladie, antifas et ultradroite, privatisation de l'audiovisuel public ;
- sortie de l'euro du RN, retraites du RN, niveau de vie des retraités ;
- Mayotte, Venezuela, ZFE, néonicotinoïdes, 5G, aide à mourir.

Certaines lacunes n'étaient que des problèmes de formulation : un sujet déjà traité, mais formulé autrement. Elles n'ont pas donné lieu à une fiche.

**Actualité de la semaine prise en compte :**
- fausse citation attribuée à Mathilde Panot sur Noël (Les Surligneurs, 15 décembre) ;
- vérification sur le vaccin contre la grippe (Les Surligneurs, 21 décembre) ;
- visite présidentielle aux Antilles (11 décembre) ;
- condamnation de Nicolas Sarkozy en appel (30 novembre) ;
- proposition du RN sur la commande publique et vérification de TF1 Info (20 novembre, non lisible) ;
- proposition de Reconquête de supprimer la CSG sur les revenus d'activité ;
- faux appel Macron-Burnham (4 décembre) et rapport NewsGuard (10 décembre) ;
- « We have Greenland now forever » de Donald Trump (15 décembre) ;
- « USAID Files » (fin novembre et décembre) ;
- récession confirmée par l'Insee (27 novembre) ;
- rapports 2025-2026 du CGLPL et des associations sur les CRA.

**Fiches créées : 11.**
- Générateur : `scripts/fiches/quotidien_20261223_0848.py`.
- Chaque fiche a le champ `publics` et une entrée dans `scripts/lectures-gauche.js` (sans chiffre dans le texte).
- Les sources ont été ouvertes et lues le 23 décembre 2026 par quatre agents de recherche (deux ou trois fiches chacun), avec un outil de lecture qui résume : les citations entre « » sont courtes et à revérifier mot pour mot.
- **Limite de 8 faits :** l'application refuse les fiches qui ont plus de 8 faits. Pour 5 fiches, les faits secondaires ont été retirés par le générateur (liste `GARDER`), en gardant toujours au moins un fait défavorable. Leurs sources restent citées.

Sources principales :
- `lfi-supprimer-noel-laicite` (contredit) : Les Surligneurs (15 décembre 2026) ; LCP (3 décembre 2026) ; Conseil d'État, décision n° 395223 (9 novembre 2016) ; Vie publique sur la loi de 1905 ; plan laïcité de LFI (source partisane, utilisée seulement pour établir ce que propose LFI).
- `vaccin-grippe-inefficace` (contredit) : Les Surligneurs (21 décembre 2026) ; Santé publique France (hospitalisations évitées, 19 novembre 2026 ; efficacité vaccinale 2025-2026) ; HAS (9 mai 2025) ; OMS Europe (17 décembre 2025).
- `chlordecone-exagere` (contredit) : Inserm (expertise collective, 30 juin 2021) ; Anses (2021) ; décret du 22 décembre 2021 sur la maladie professionnelle ; Santé publique France, Kannari 2 (24 juin 2026) ; cour administrative d'appel de Paris (11 mars 2025) ; loi du 12 juin 2026 (Vie publique) ; non-lieu pénal (AFP).
- `sarkozy-acharnement-judiciaire` (contredit) : Public Sénat et LCP-AFP (30 novembre 2026) ; motifs de l'arrêt rapportés par l'AFP (1er décembre 2026) ; Public Sénat (affaire des écoutes, 18 décembre 2024) ; Club des juristes (Bygmalion, 26 novembre 2025) ; CSM (27 septembre 2025) ; Vie publique sur le parquet (3 avril 2026).
- `priorite-nationale-marches-publics` (contredit) : proposition de résolution n° 3115 du RN (Assemblée nationale, 7 septembre 2026) ; directive 2014/24/UE ; Conseil d'État ; OMC (Accord sur les marchés publics) ; EUR-Lex (règlement 2022/1031) ; commission d'enquête du Sénat (8 juillet 2025) ; Acteurs publics (septembre 2026).
- `supprimer-csg-salaires` (contredit) : Capital (28 octobre 2026) ; AFP (16 novembre 2026) ; Vie publique ; avis n° 747 du Sénat (16 juin 2026) ; Direction de la sécurité sociale (2026) ; Cour des comptes via Vie publique ; HCFiPS (novembre 2025).
- `russie-pas-menace-france` (contredit) : Revue nationale stratégique (info.gouv.fr, 2025) ; Ifri (4 septembre 2025) ; ministère de l'Europe et des Affaires étrangères (APT28, Storm-1516) ; rapport d'activité de Viginum 2024 ; Euronews (4 décembre 2026) ; Public Sénat d'après NewsGuard (10 décembre 2026).
- `groenland-trump-raison` (trompeur) : Arctic Today (16 décembre 2026) ; Reuters (septembre 2025 et septembre 2026) ; Al Jazeera (22 septembre 2026) ; sondage Verian via Euronews (janvier 2025) ; Statsministeriet ; Lex.dk ; Public Sénat (21 janvier 2026) ; Vie publique (15 juin 2025).
- `usaid-files-complot` (trompeur) : CBS News (1er décembre 2026) ; NPR (8 décembre 2026) ; OCCRP (26 novembre 2026) ; Devex (25 novembre 2026) ; Conspiracy Watch ; NPR et Euronews sur Politico (février 2025) ; RSF (février 2025).
- `recession-2026-depenses-sociales` (trompeur) : Insee, comptes trimestriels (27 novembre 2026) ; note de conjoncture de l'Insee (16 décembre 2026) ; Banque de France, projections (18 décembre 2026) ; OFCE (octobre 2026) ; DG Trésor (30 octobre 2026) ; Insee Première n° 2106 (mai 2026).
- `centres-retention-hotels` (contredit) : rapport d'activité 2025 du CGLPL ; rapport inter-associatif 2025 sur les CRA (avril 2026) ; rapport du Sénat (1er octobre 2025) ; ministère de l'Intérieur et LCP (août 2025) ; Public Sénat (24 juillet 2026).

**Fiche actualisée : `ukraine-negocier-poutine`.**
- *Contexte :* elle avait atteint sa date d'actualisation le 15 décembre 2026, ce qui faisait échouer un test de bout en bout la semaine dernière.
- *Ajouts :* la fonction `maj_ukraine()` du générateur ajoute 8 sources (19 au total) : Les Surligneurs (22 décembre 2026) ; AP (G20, 14 décembre 2026) ; Euronews-AFP (trêves des fêtes) ; Al Jazeera (10 et 11 décembre) ; RTBF-AFP (14 novembre) ; CBS News (22 décembre) ; Anadolu (18 décembre).
- *Textes :* le résumé, les argumentaires et la réponse aux convaincus sont mis à jour : pas de progrès depuis Abou Dhabi, trêves annoncées, Trump qui juge Zelensky coresponsable. Le verdict « Trompeur » est maintenu.
- *Faits :* 8 faits gardés.
- *Prochaine actualisation :* 31 mars 2027.

**Points fragiles signalés dans les limites des fiches :**
- **Pages non lues directement :**
  - TF1 Info (marchés publics) et franceinfo : accès refusé.
  - Revue nationale stratégique : connue via le gouvernement et l'Ifri.
  - Rapport NewsGuard : connu via Public Sénat.
  - Arrêt Sarkozy : connu par les dépêches AFP.
  - Bilan grippe 2025-2026 : lu via VIDAL.
  - Loi groenlandaise de 2009 : connue via le gouvernement danois et Lex.dk.
  - Documents « USAID Files » eux-mêmes : non lus.
  - Aucune vérification AFP ou Reuters n'a été trouvée sur les « USAID Files ».
- **Données anciennes :** sondage des Groenlandais (janvier 2025) ; expertise Inserm (2021).
- **Discordances :**
  - deuxième trimestre 2026 à 0,0 % (les « deux trimestres de baisse » tiennent à un arrondi) ;
  - durée de détention de Nicolas Sarkozy en 2025 (20 ou 21 jours selon la source) ;
  - efficacité du vaccin chez les 65 ans et plus (28 % ou 23 % selon le document) ;
  - chiffres d'échanges de prisonniers en Ukraine (non retenus).
- **Prudence :**
  - Le faux appel Macron-Burnham n'est pas attribué à la Russie : son auteur est inconnu selon Euronews.
  - Le pourvoi de Nicolas Sarkozy est en cours : la présomption d'innocence est rappelée.
  - Les propos « Donbass contre OTAN » ne sont connus que par Volodymyr Zelensky.
- **Honnêteté envers la gauche :**
  - la CSG proportionnelle est critiquée aussi à gauche, et Gabriel Attal a proposé lui aussi de la supprimer ;
  - une commission d'enquête du Sénat présidée par un socialiste recommande une préférence européenne ;
  - la campagne russe viserait à favoriser aussi la gauche radicale (NewsGuard) ;
  - dans l'affaire Urba, des dirigeants socialistes avaient eux aussi dénoncé un « complot » des juges ;
  - Mathilde Panot a bien appelé à convaincre ses proches « y compris dans les repas de Noël ».

**Reconnaissance des questions.** `public/js/cartographie.js` reçoit :
- 11 concepts : `lfi_noel`, `vaccin_grippe`, `chlordecone`, `sarkozy_justice`, `marches_publics`, `csg_suppression`, `russie_menace`, `groenland`, `usaid`, `recession_2026`, `cra_hotel` ;
- leurs domaines ;
- 15 arguments placés en tête, dont 4 combinés (LFI + Noël, marchés publics + priorité nationale, CRA + sans-abri + immigration, CRA + immigration), pour les phrases découpées en plusieurs propositions.

Comparaison avant/après sur 1 115 phrases de contrôle (affirmations de la bibliothèque et questions numérotées de ce journal) :
- seules changent les affirmations des 11 nouvelles fiches, qui mènent désormais à leur fiche ;
- s'y ajoute « Il faut négocier avec Poutine… », de nouveau reconnue : la fiche Ukraine, passée temporairement à 17 faits pendant ce passage, est revenue à 8.

Les formes courtes mènent toutes à la bonne fiche, par exemple : « LFI veut interdire Noël » ; « Mélenchon veut supprimer les crèches de Noël » ; « Le vaccin contre la grippe est inefficace » ; « Le chlordécone n'a pas fait de victimes » ; « Sarkozy est innocent, c'est un acharnement judiciaire » ; « Le RN veut réserver les marchés publics aux entreprises françaises » ; « Il faut supprimer la CSG sur les salaires pour augmenter le net » ; « La Russie ne menace pas la France » ; « Trump a raison de vouloir le Groenland » ; « L'USAID finançait les médias et les ONG françaises » ; « La France est en récession » ; « Les centres de rétention, c'est l'hôtel pour les clandestins ».

**Fiches existantes adaptées aux deux publics : aucune.** Toutes les fiches ont déjà le champ `publics`, sauf les fiches « Science du dialogue » (`sci-…`), volontairement laissées sans.

**Questions écartées pour sources invérifiables : aucune.**

**Jauge Tipeee : non mise à jour.** L'API publique `https://api.tipeee.com/v2.0/projects/martyducanda` n'a pas pu être lue : la demande d'accès est restée sans réponse dans cette session automatique, comme aux passages précédents. Aucun chiffre n'a été relevé, et `public/js/soutien.js` est inchangé (571 € par mois et 77 tipeurs, relevé du 19 novembre).

**Vérifications.** `npm test` : 544 tests, 544 réussis. Tests de bout en bout : 46 tests, 46 réussis. Le test « bibliothèque : filtre, recherche, fiche à actualiser… », en échec la semaine dernière, repasse depuis l'actualisation de `ukraine-negocier-poutine`. Les appels au Worker (`gauchise-direct…workers.dev`) sont refusés par le réseau de la session, comme d'habitude.

## 26/12/2026 — Hall of Fame : une nouvelle fondatrice

- Ajout du pseudo « Neetny » (nouveau soutien « Fondateur » Tipeee, pseudo demandé pour le Hall of Fame) dans `public/js/hall-of-fame.js` (liste `NOUVEAUX`) : 50 fondatrices et fondateurs. Test unitaire mis à jour. Aucune autre donnée de la personne n'est publiée.
