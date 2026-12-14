// Tous les textes du site, repris du CV « Lead UX / UI design - UX Strategist ».
// Modifie ce fichier pour mettre à jour ton poste, tes compétences ou ton parcours.

export const site = {
  name: 'Grégoire Dierendonck',
  role: 'Lead UX / UI designer',
  tagline: 'UX Strategist',
  experience: '20 ans d’expérience',
  city: 'Lille, France',
  url: 'https://www.gregoiredierendonck.fr',
  email: 'bonjour@gregoiredierendonck.fr',
  phone: '06 11 70 39 58',
  phoneHref: '+33611703958',
  // Adresse complète du profil, par ex. https://www.linkedin.com/in/ton-identifiant/
  // Tant que ce champ est vide, le lien LinkedIn n'apparaît pas sur le site.
  linkedin: 'https://www.linkedin.com/in/gr%C3%A9goire-dierendonck-6a587a4a/',
  cv: '/gregoiredierendonck-cv.pdf',
  description:
    'Grégoire Dierendonck, Lead UX / UI designer et UX Strategist à Lille : stratégie UX/UI, UX research, UX et UI design, management d’équipes design.',
  // Passer à true pour réafficher les études de cas (src/content/projets/).
  showProjects: false,
};

// Accroche affichée en haut de page.
export const pitch =
  'J’étudie le comportement des utilisateurs depuis plus de 13 ans pour concevoir des solutions digitales au plus proche de leurs attentes.';

// Section « À propos »
export const about = [
  'Depuis plus de 13 ans, j’étudie le comportement des utilisateurs sur des solutions digitales et mets en pratique ma connaissance approfondie du domaine et des tendances actuelles afin de leur proposer des solutions modernes au plus proche de leurs attentes et de leurs besoins.',
  'Empathique et profondément attaché aux échanges humains, je manage, forme et accompagne les équipes avec qui je travaille dans un objectif d’évolution constante et de responsabilisation au quotidien.',
];

// Phrase de conclusion, en gras, à la fin de « En quelques mots »
export const motto = 'Comprendre avant de concevoir, et concevoir pour être compris.';

// Les quatre grandes expertises (liste en grand, avec effet au survol)
export const expertises = [
  { title: 'Stratégie UX / UI', text: 'Conseil et accompagnement en stratégie UX/UI d’entreprise' },
  { title: 'UX research', text: '13 années d’expérience en UX research qualitative et quantitative' },
  { title: 'UX & UI design', text: 'Expert conception digitale, ergonomie, accessibilité, design system' },
  {
    title: 'Lead & management',
    text: '8 années d’expérience en management d’équipes, jusqu’à 5 personnes (+ externes)',
  },
];

// Références clients : section retirée du site pour le moment.
// Pour la réafficher, rajouter le bloc « Références » dans src/pages/index.astro.
// `logo` : chemin d'un fichier placé dans public/logos/ (par ex. '/logos/promod.svg').
export const references: { name: string; logo?: string }[] = [
  { name: 'L’Assurance Maladie' },
  { name: 'Promod' },
  { name: 'Thales' },
  { name: 'Decathlon' },
  { name: 'Cofidis' },
];

export const competences = [
  {
    group: 'UX design',
    items: [
      'Conseil & design de méthodologies',
      'Cadrage, planification, suivi des opérations',
      'Recherche qualitative & quantitative',
      'Cartographies UX',
      'Animation d’ateliers, de tests utilisateurs, de focus groups, de tris de cartes, de Design Sprints…',
    ],
  },
  {
    group: 'UI design',
    items: [
      'Expert conception UX / UI',
      'Création et maintenance de design systems',
      'Expert ergonomie & accessibilité',
      'Capacité certaine à simplifier des interfaces complexes',
      'Appétence forte pour le design : veille continuelle et goût affirmé',
    ],
  },
  {
    group: 'Outils',
    items: [
      'Figma (niveau expert & formateur)',
      'Outils IA : Claude, n8n, Lovable, Midjourney…',
      'Miro, FigJam, Maze…',
      'Jira, Trello, Asana, Confluence…',
    ],
  },
  { group: 'Méthodologie', items: ['Design Thinking', 'Méthodes agiles'] },
  {
    group: 'Et aussi',
    items: [
      'Expert accessibilité',
      'Ergonomie digitale',
      'Formateur étudiant et professionnel (UX research, UX & UI design)',
    ],
  },
  { group: 'Langues', items: ['Anglais (très bon niveau)'] },
];

// Parcours, du plus récent au plus ancien.
// Sans `start`/`end`, le poste s'affiche comme une activité menée « en parallèle ».
export const experiences: {
  title: string;
  company: string;
  place: string;
  start?: string;
  end?: string;
  context: string;
  tasks: string[];
}[] = [
  {
    title: 'Lead UX/UI designer',
    company: 'Wexperience',
    place: 'Lille',
    start: '01/2017',
    end: '09/2026',
    context:
      'Lead UX/UI et associé de l’agence d’ergonomie digitale. Accompagnement de structures très variées (Retail : Promod, La Redoute, Damart… / Assurance : GFM, MMA, April… / Banque : Oney, Cofidis… / BtoB : Saint-Gobain, Thales, Manorga… / Public : Assurance Maladie, La Poste…).',
    tasks: [
      'Conseil en stratégie UX/UI',
      'Chiffrage, planification, organisation et suivi des projets',
      'Lead UX research : design de méthodologies, organisation, animation, analyse et restitution des études qualitatives et quantitatives. Expert tests utilisateurs, ateliers divers, focus groups…',
      'Lead UX design : conception d’interfaces adaptées au besoin, capacité certaine à simplifier des interfaces complexes',
      'Lead UI design : expertise ergonomie & accessibilité, création et maintenance de design systems',
      'Management : accompagnement, organisation et formation des équipes jusqu’à 5 personnes + externes',
      'Bonne compréhension des enjeux de branding et de direction artistique, et capacité à concevoir des expériences UX/UI en cohérence avec ces contraintes créatives',
    ],
  },
  {
    title: 'Formateur UX design / research',
    company: 'Indépendant',
    place: 'Lille',
    context: 'Missions temporaires récurrentes, auprès d’étudiants et de professionnels.',
    tasks: [
      'Formateur étudiant depuis 2016 : formations UX research, UX & UI design, Figma, direction artistique digitale (Efficom Lille, ISCOM Lille, La Catho)',
      'Formateur professionnel depuis 2022 : formations tests utilisateurs, ergonomie digitale & accessibilité, Figma avancé (Oney, Cofidis, Boulanger, indépendants)',
    ],
  },
  {
    title: 'UX/UI designer',
    company: 'Dalt',
    place: 'Lille',
    start: '07/2014',
    end: '09/2016',
    context:
      'Création du pôle UX/UI design de l’agence, sensibilisation des équipes à l’importance de l’expérience utilisateur dans les processus de création.',
    tasks: [
      'Mise en place et suivi d’études UX quantitatives et de tests A/B',
      'Audits UX',
      'Conception d’interfaces',
      'Lien entre les équipes marketing, développement et design',
    ],
  },
  {
    title: 'DA digital',
    company: 'vE&K',
    place: 'Düsseldorf, Allemagne',
    start: '04/2012',
    end: '07/2014',
    context: 'Design UI des projets de l’agence.',
    tasks: ['Conception et design UI', 'Direction artistique', 'Développement front HTML / CSS / JS'],
  },
  {
    title: 'Directeur artistique digital',
    company: 'Sanofi',
    place: 'Paris',
    start: '04/2011',
    end: '04/2012',
    context: 'Direction artistique digitale de sites et d’applications BtoB et BtoC.',
    tasks: [
      'Conception et design de l’intranet interne',
      'Conception et design de sites corporate',
      'Conception et design d’applications natives BtoB et BtoC',
      'Création et maintenance de design systems',
    ],
  },
  {
    title: 'Fondateur associé & DA digital',
    company: 'Le Fauteuil',
    place: 'Paris',
    start: '09/2009',
    end: '04/2011',
    context: 'Co-créateur de l’agence de création de solutions digitales.',
    tasks: [
      'Développement et animation commerciale',
      'Direction artistique des projets de l’agence (SNCF, Pierre & Vacances, Le Parisien…)',
      'Développement front-end HTML / CSS / JS',
    ],
  },
  {
    title: 'DA print (packaging)',
    company: 'CRC',
    place: 'Paris',
    start: '06/2007',
    end: '08/2009',
    context: 'Design packaging.',
    tasks: ['Design packaging (Mamie Nova, Lu, Paul, Monoprix, Mars, BN…)'],
  },
];

export const formations = [
  { title: 'Diplôme de concepteur graphique', detail: 'EPSAA', year: '2007' },
  { title: 'Accessibilité numérique', year: '2023' },
];

export const personnalite = [
  'Attaché aux relations humaines, empathique et aimant l’échange',
  'Passionné, en constante évolution personnelle',
  'Convaincu mais amoureux du challenge',
];
