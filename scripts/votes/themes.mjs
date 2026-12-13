// Thèmes des scrutins (onglet « Votes ») : classement automatique par mots-clés du titre et du dossier législatif.
// Repère de lecture, pas une vérité : un scrutin peut toucher plusieurs sujets ; on garde le premier thème reconnu,
// dans l'ordre de la liste (du plus spécifique au plus général). « autre » si rien n'est reconnu.
export const THEMES = [
  ['censure', 'Censure et confiance', '🗳️'],
  ['immigration', 'Immigration', '🌍'],
  ['retraites', 'Retraites', '👵'],
  ['travail', 'Travail et chômage', '🛠️'],
  ['ecologie', 'Écologie, énergie, agriculture', '🌱'],
  ['logement', 'Logement', '🏠'],
  ['sante', 'Santé et Sécurité sociale', '🏥'],
  ['education', 'École et université', '🎓'],
  ['securite', 'Sécurité et justice', '⚖️'],
  ['droits', 'Droits et libertés', '✊'],
  ['budget', 'Budget et impôts', '💶'],
  ['economie', 'Économie et entreprises', '🏭'],
  ['international', 'Europe, international, défense', '🌐'],
  ['institutions', 'Institutions et collectivités', '🏛️'],
  ['autre', 'Autres sujets', '📄'],
];

const MOTS = {
  censure: ['motion de censure', 'engagement de la responsabilite', 'declaration de politique generale', 'question de confiance', 'article 49'],
  immigration: ['immigration', 'immigre', 'etranger', 'asile', 'migrat', 'titre de sejour', 'regularisation', 'nationalite', 'droit du sol', 'retention administrative', 'aide medicale de l etat', 'mayotte'],
  retraites: ['retraite', 'pension', 'age legal', '64 ans', '62 ans'],
  travail: ['assurance chomage', 'chomage', 'travail', 'emploi', 'salari', 'smic', 'salaire', 'france travail', 'plein emploi', 'rsa', 'apprentissage', 'syndica', 'greve', 'partage de la valeur', 'droit du travail', 'temps de travail', 'negociation', 'dialogue social', 'titre restaurant', 'licenciement', 'prestations sociales', 'prestations familiales', 'pouvoir d achat'],
  ecologie: ['climat', 'energ', 'nucleaire', 'renouvelable', 'agricul', 'agricole', 'pesticide', 'glyphosate', 'neonicotin', 'eau', 'biodiversite', 'environnement', 'ecolog', 'carbone', 'pollution', 'foret', 'chasse', 'animal', 'animaux', 'peche', 'faibles emissions', 'montagne', 'littoral', 'transport', 'mobilite', 'transition', 'electricite', 'mercosur', 'artificialisation', 'loi duplomb', 'pfas'],
  logement: ['logement', 'loyer', 'locat', 'hlm', 'habitat', 'immobili', 'squat', 'proprietaire', 'urbanisme', 'renovation'],
  sante: ['sante', 'securite sociale', 'hopital', 'medic', 'medecin', 'soins', 'maladie', 'fin de vie', 'aide a mourir', 'soins palliatifs', 'pharmac', 'handicap', 'autonomie', 'dependance', 'ehpad', 'psychiatr', 'vaccin', 'covid', 'tabac', 'alcool', 'cadmium', 'sanitaire', 'cardio', 'audioprothes', 'infirmi', 'sage femme'],
  education: ['ecole', 'education', 'enseignement', 'eleve', 'universit', 'etudiant', 'scolaire', 'professeur', 'enseignant', 'lycee', 'college', 'jeunesse', 'recherche'],
  securite: ['securite', 'police', 'gendarmerie', 'justice', 'penal', 'prison', 'detenu', 'delinquance', 'narcotrafic', 'terroris', 'renseignement', 'mineur', 'violence', 'recidive', 'peine', 'olympiques', 'surveillance', 'videoprotection', 'drogue', 'armes', 'ordre public', 'cyber', 'avoirs saisis', 'juridiction', 'tribunal', 'magistrat'],
  droits: ['ivg', 'interruption volontaire', 'avortement', 'egalite', 'discrimination', 'laicite', 'separatisme', 'liberte', 'femmes', 'feminicide', 'lgbt', 'homosexu', 'transgenre', 'genre', 'racisme', 'antisemitisme', 'handicap', 'accessibilite', 'enfance', 'protection de l enfance', 'reseaux sociaux', 'numerique', 'donnees personnelles', 'manifestation', 'cultes', 'enfant', 'parent', 'famil', 'conjug', 'mariage', 'divorce', 'deces', 'obseques', 'funeraire', 'code noir', 'esclavage', 'presse', 'media'],
  budget: ['loi de finances', 'finances', 'budget', 'impot', 'fiscal', 'taxe', 'tva', 'dette', 'deficit', 'credits', 'programmation des finances', 'superprofits', 'dividende', 'patrimoine', 'heritage', 'zucman'],
  economie: ['entreprise', 'commerc', 'industri', 'usine', 'nationalisation', 'bancaire', 'banque', 'commande publique', 'simplification', 'artisan', 'pme', 'start up', 'concurrence', 'consommat', 'tourisme', 'economi', 'souverainete', 'filiere', 'agroalimentaire', 'distribution', 'assurance', 'epargne', 'credit', 'investissement', 'innovation', 'frais bancaires', 'titre restaurant', 'sport professionnel', 'cinema', 'culture', 'presse'],
  international: ['europe', 'union europeenne', 'international', 'accord', 'convention', 'traite', 'ukraine', 'russie', 'israel', 'palestin', 'gaza', 'defense', 'militaire', 'armee', 'programmation militaire', 'otan', 'nouvelle caledonie', 'outre mer'],
  institutions: ['constitution', 'collectivite', 'commune', 'elu', 'election', 'electoral', 'scrutin', 'proportionnelle', 'referendum', 'parlement', 'reglement de l assemblee', 'resolution', 'commission d enquete', 'decentralisation', 'administration', 'fonction publique', 'efficacite de l etat', 'etat au niveau local', 'territori', 'service public'],
};

export function normaliser(t) {
  return String(t || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
}

/** Identifiant du thème d'un scrutin. */
export function themeDe(titre, dossier) {
  const t = ` ${normaliser(`${titre} ${dossier || ''}`)} `;
  for (const [id] of THEMES) {
    if (id === 'autre') break;
    if (MOTS[id].some((m) => t.includes(` ${m}`))) return id;
  }
  return 'autre';
}
