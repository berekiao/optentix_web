// Contenu d'exemple : remplacez les clients, chiffres, témoignages et prix par les vôtres.

export type Metric = { value: string; label: string };

export type Service = {
  slug: string;
  number: string;
  title: string;
  short: string;
  intro: string;
  priceFrom: number;
  priceSuffix?: string;
  duration: string;
  includes: string[];
  deliverables: string[];
};

export type Project = {
  slug: string;
  client: string;
  sector: string;
  year: number;
  kind: "web" | "mobile" | "web+mobile";
  summary: string;
  headline: Metric;
  services: string[];
  challenge: string;
  solution: string[];
  results: Metric[];
  palette: { from: string; to: string; ink: string };
  testimonial: { quote: string; author: string; role: string };
};

export const metrics: Metric[] = [
  { value: "+62 %", label: "de rendez-vous en ligne" },
  { value: "+38 %", label: "de ventes e-commerce" },
  { value: "−45 %", label: "de temps de traitement" },
  { value: "3×", label: "plus de commandes" },
  { value: "12k", label: "téléchargements d'app" },
  { value: "+54 %", label: "de demandes de devis" },
  { value: "4,9/5", label: "de satisfaction client" },
];

export const services: Service[] = [
  {
    slug: "sites-web",
    number: "01",
    title: "Sites web & e-commerce",
    short:
      "Sites vitrines, sites catalogues et boutiques en ligne rapides, bien référencés et faciles à mettre à jour.",
    intro:
      "Votre site est souvent le premier contact avec vos clients. Nous le concevons pour qu'il inspire confiance en quelques secondes et transforme les visites en demandes, en réservations ou en ventes.",
    priceFrom: 1900,
    duration: "3 à 6 semaines",
    includes: [
      "Atelier de cadrage et arborescence",
      "Maquettes desktop et mobile",
      "Développement sur mesure ou CMS",
      "Paiement en ligne et gestion des commandes",
      "Référencement naturel (SEO) de base",
      "Formation à la gestion du contenu",
    ],
    deliverables: ["Site en ligne", "Accès CMS", "Guide d'utilisation", "Rapport SEO initial"],
  },
  {
    slug: "applications-mobiles",
    number: "02",
    title: "Applications mobiles",
    short:
      "Applications iOS et Android natives ou cross-platform, de la première maquette à la publication sur les stores.",
    intro:
      "Une application doit être utile dès la première ouverture. Nous concevons des parcours simples, des interfaces soignées et un code robuste, puis nous gérons la publication sur l'App Store et Google Play.",
    priceFrom: 7900,
    duration: "8 à 14 semaines",
    includes: [
      "Ateliers produit et priorisation (MVP)",
      "UX/UI design et prototype interactif",
      "Développement iOS & Android (React Native / Flutter)",
      "Back-office et API",
      "Notifications push et analytics",
      "Publication sur les stores",
    ],
    deliverables: ["App publiée", "Back-office", "Code source", "Documentation technique"],
  },
  {
    slug: "ux-ui-design",
    number: "03",
    title: "UX/UI design & prototypage",
    short:
      "Recherche utilisateur, parcours, maquettes et prototypes cliquables pour valider vos idées avant de développer.",
    intro:
      "Tester une idée avec un prototype coûte bien moins cher que de la développer. Nous transformons vos besoins en parcours clairs et en interfaces prêtes à être développées, par nos équipes ou les vôtres.",
    priceFrom: 1500,
    duration: "2 à 4 semaines",
    includes: [
      "Entretiens et analyse des usages",
      "Parcours utilisateurs et wireframes",
      "Design system (couleurs, typographies, composants)",
      "Maquettes haute fidélité",
      "Prototype interactif Figma",
      "Tests utilisateurs",
    ],
    deliverables: ["Fichiers Figma", "Design system", "Prototype", "Synthèse des tests"],
  },
  {
    slug: "applications-web",
    number: "04",
    title: "Applications web & SaaS",
    short:
      "Plateformes métier, espaces clients et produits SaaS sur mesure, pensés pour évoluer avec votre activité.",
    intro:
      "Quand un outil du marché ne suffit plus, nous construisons le vôtre : une application web sécurisée, performante et taillée pour vos processus, avec une architecture qui accompagne votre croissance.",
    priceFrom: 6900,
    duration: "6 à 12 semaines",
    includes: [
      "Cadrage fonctionnel et technique",
      "Architecture et choix technologiques",
      "Développement front-end et back-end",
      "Authentification, rôles et permissions",
      "Intégrations (paiement, CRM, ERP, API)",
      "Hébergement et mise en production",
    ],
    deliverables: ["Application en ligne", "Code source", "Documentation", "Environnement de test"],
  },
  {
    slug: "digitalisation",
    number: "05",
    title: "Digitalisation des processus",
    short:
      "Outils internes, automatisations et tableaux de bord pour en finir avec les fichiers Excel et les tâches répétitives.",
    intro:
      "Devis, factures, stocks, plannings, suivi client : nous analysons vos processus, identifions ce qui vous fait perdre du temps et mettons en place les outils qui le font à votre place.",
    priceFrom: 2900,
    duration: "4 à 8 semaines",
    includes: [
      "Audit de vos processus actuels",
      "Feuille de route de digitalisation",
      "Outils internes sur mesure",
      "Automatisations entre vos logiciels",
      "Tableaux de bord et indicateurs",
      "Accompagnement au changement des équipes",
    ],
    deliverables: ["Audit écrit", "Outils déployés", "Automatisations actives", "Formation des équipes"],
  },
  {
    slug: "maintenance",
    number: "06",
    title: "Maintenance & évolution",
    short:
      "Mises à jour, sécurité, sauvegardes et nouvelles fonctionnalités chaque mois, avec un interlocuteur dédié.",
    intro:
      "Un produit digital vit après son lancement. Nous gardons votre site ou votre application à jour, sécurisé et rapide, et nous le faisons évoluer au rythme de vos besoins.",
    priceFrom: 290,
    priceSuffix: "/mois",
    duration: "Sans engagement",
    includes: [
      "Mises à jour techniques et de sécurité",
      "Sauvegardes et surveillance 24/7",
      "Petites évolutions incluses chaque mois",
      "Rapport mensuel performance et SEO",
      "Réponse sous 24 h ouvrées",
      "Interlocuteur dédié",
    ],
    deliverables: ["Rapport mensuel", "Journal des interventions", "Support prioritaire"],
  },
];

export const projects: Project[] = [
  {
    slug: "kora-sante",
    client: "Kora Santé",
    sector: "Santé",
    year: 2025,
    kind: "web+mobile",
    summary: "Une application de prise de rendez-vous qui a remplacé le téléphone et le carnet papier.",
    headline: { value: "+62 %", label: "de rendez-vous en ligne" },
    services: ["applications-mobiles", "ux-ui-design", "applications-web"],
    challenge:
      "Le réseau de cliniques gérait ses rendez-vous par téléphone : lignes saturées, oublis fréquents et aucune visibilité sur le taux de remplissage.",
    solution: [
      "Application patient iOS et Android avec réservation en trois étapes",
      "Rappels automatiques par SMS et notification",
      "Back-office pour les secrétariats avec planning partagé",
      "Tableau de bord de remplissage par praticien",
    ],
    results: [
      { value: "+62 %", label: "de rendez-vous pris en ligne" },
      { value: "−30 %", label: "de rendez-vous non honorés" },
      { value: "4,8/5", label: "de note sur les stores" },
    ],
    palette: { from: "#DDF3EC", to: "#8FD6BE", ink: "#0B4A3A" },
    testimonial: {
      quote:
        "Nos secrétariats respirent enfin. Les patients réservent seuls, reçoivent leurs rappels, et nous voyons en temps réel où sont les créneaux libres.",
      author: "Dr Amina K.",
      role: "Directrice médicale, Kora Santé",
    },
  },
  {
    slug: "maison-lumi",
    client: "Maison Lumi",
    sector: "Cosmétique",
    year: 2025,
    kind: "web",
    summary: "Une boutique en ligne pensée mobile d'abord pour une marque de soins naturels.",
    headline: { value: "+38 %", label: "de ventes en ligne" },
    services: ["sites-web", "ux-ui-design"],
    challenge:
      "La marque vendait surtout via les réseaux sociaux et en messages privés, sans boutique capable de suivre les stocks ni d'encaisser simplement.",
    solution: [
      "Boutique e-commerce rapide avec tunnel d'achat en une page",
      "Paiement par carte et mobile money",
      "Gestion des stocks et des livraisons",
      "Fiches produits optimisées pour le référencement",
    ],
    results: [
      { value: "+38 %", label: "de chiffre d'affaires en ligne" },
      { value: "1,2 s", label: "de temps de chargement mobile" },
      { value: "−50 %", label: "de messages de commande" },
    ],
    palette: { from: "#FBE9E1", to: "#F2B8A0", ink: "#5A2414" },
    testimonial: {
      quote:
        "Avant, chaque commande était une conversation. Aujourd'hui, les clientes achètent en deux minutes et nous passons notre temps sur nos produits.",
      author: "Sarah M.",
      role: "Fondatrice, Maison Lumi",
    },
  },
  {
    slug: "translog",
    client: "TransLog",
    sector: "Logistique",
    year: 2024,
    kind: "web",
    summary: "Une plateforme de suivi des expéditions qui a remplacé une dizaine de fichiers Excel.",
    headline: { value: "−45 %", label: "de temps de traitement" },
    services: ["digitalisation", "applications-web"],
    challenge:
      "Les équipes suivaient les expéditions dans des tableurs partagés : doubles saisies, erreurs de statut et clients qui appelaient pour savoir où était leur colis.",
    solution: [
      "Plateforme web de suivi des expéditions en temps réel",
      "Espace client avec suivi et documents téléchargeables",
      "Automatisation des notifications de statut",
      "Connexion au logiciel de facturation existant",
    ],
    results: [
      { value: "−45 %", label: "de temps de traitement par dossier" },
      { value: "−70 %", label: "d'appels « où est mon colis ? »" },
      { value: "0", label: "fichier Excel restant" },
    ],
    palette: { from: "#E4E8FF", to: "#9AA6FF", ink: "#1C2470" },
    testimonial: {
      quote:
        "L'équipe a pris le temps de comprendre notre métier avant de proposer quoi que ce soit. Le résultat colle exactement à notre façon de travailler.",
      author: "Marc D.",
      role: "Directeur des opérations, TransLog",
    },
  },
  {
    slug: "agri-connect",
    client: "Agri Connect",
    sector: "Agriculture",
    year: 2024,
    kind: "mobile",
    summary: "Une application qui relie une coopérative agricole à ses acheteurs, même en zone peu connectée.",
    headline: { value: "3×", label: "plus de commandes" },
    services: ["applications-mobiles", "digitalisation"],
    challenge:
      "La coopérative prenait les commandes par téléphone et sur papier, avec des pertes de produits faute de visibilité sur la demande.",
    solution: [
      "Application mobile de commande fonctionnant hors connexion",
      "Catalogue mis à jour selon les récoltes",
      "Suivi des livraisons et des paiements",
      "Tableau de bord des ventes pour la coopérative",
    ],
    results: [
      { value: "3×", label: "plus de commandes mensuelles" },
      { value: "12k", label: "téléchargements la première année" },
      { value: "−25 %", label: "de pertes de produits" },
    ],
    palette: { from: "#EEF5D6", to: "#BFDB6B", ink: "#34460A" },
    testimonial: {
      quote:
        "Nos acheteurs commandent maintenant depuis leur téléphone, même sans réseau. Nous savons enfin quoi récolter et quand livrer.",
      author: "Koffi A.",
      role: "Président, Agri Connect",
    },
  },
];

export const testimonials = [
  ...projects.map((p) => ({
    metric: p.headline,
    quote: p.testimonial.quote,
    author: p.testimonial.author,
    role: p.testimonial.role,
  })),
  {
    metric: { value: "+54 %", label: "de demandes de devis" },
    quote:
      "Un site clair, rapide, et des demandes de devis qui arrivent toutes seules. Le meilleur investissement de l'année.",
    author: "Julien P.",
    role: "Gérant, Atelier Bâti",
  },
  {
    metric: { value: "6 sem.", label: "du brief au lancement" },
    quote:
      "Délais tenus, budget respecté, et toujours une réponse quand on avait une question. Exactement ce qu'on cherchait.",
    author: "Nadia T.",
    role: "Co-fondatrice, Studio Wéna",
  },
];

export const steps = [
  {
    number: "01",
    title: "Découverte",
    when: "Semaine 1",
    text: "Un atelier pour comprendre votre activité, vos utilisateurs et vos objectifs. Vous repartez avec un périmètre clair, un planning et un prix fixe.",
  },
  {
    number: "02",
    title: "Conception",
    when: "Semaines 2 à 3",
    text: "Parcours, wireframes puis maquettes desktop et mobile. Deux allers-retours inclus pour que tout soit validé avant la moindre ligne de code.",
  },
  {
    number: "03",
    title: "Développement",
    when: "Semaines 4 à 8",
    text: "Nous développons par étapes et vous montrons l'avancement chaque semaine sur un environnement de test. Tests sur tous les écrans et navigateurs.",
  },
  {
    number: "04",
    title: "Lancement & suivi",
    when: "Mise en ligne",
    text: "Mise en production, publication sur les stores, configuration des statistiques, formation de votre équipe, puis suivi pour faire évoluer le produit.",
  },
];

export const tools = [
  { name: "Figma", use: "Design & prototypes" },
  { name: "React / Next.js", use: "Sites & apps web" },
  { name: "React Native", use: "Apps iOS & Android" },
  { name: "Flutter", use: "Apps iOS & Android" },
  { name: "Node.js", use: "API & back-end" },
  { name: "Laravel", use: "Back-office" },
  { name: "Supabase", use: "Base de données" },
  { name: "Firebase", use: "Notifications & auth" },
  { name: "Stripe", use: "Paiements en ligne" },
  { name: "WordPress", use: "Sites éditables" },
  { name: "Google Analytics", use: "Statistiques" },
  { name: "Notion", use: "Suivi de projet" },
];

export type Plan = {
  name: string;
  tagline: string;
  oneOff: number;
  monthly: number;
  featured?: boolean;
  timeline: string;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "Essentiel",
    tagline: "Pour lancer une présence en ligne professionnelle.",
    oneOff: 1900,
    monthly: 179,
    timeline: "En ligne en 3 semaines",
    features: [
      "Site vitrine jusqu'à 5 pages",
      "Design sur mesure, adapté au mobile",
      "Formulaire de contact et Google Maps",
      "Référencement naturel de base",
      "Gestion du contenu en autonomie",
    ],
  },
  {
    name: "Croissance",
    tagline: "Pour vendre en ligne ou digitaliser un service.",
    oneOff: 4900,
    monthly: 449,
    featured: true,
    timeline: "En ligne en 6 semaines",
    features: [
      "Site ou plateforme jusqu'à 15 pages",
      "E-commerce, réservation ou espace client",
      "Paiement en ligne",
      "SEO avancé et rédaction des contenus",
      "3 mois de maintenance offerts",
    ],
  },
  {
    name: "Application",
    tagline: "Pour lancer votre application mobile (MVP).",
    oneOff: 9900,
    monthly: 899,
    timeline: "Sur les stores en 12 semaines",
    features: [
      "App iOS & Android",
      "UX/UI design et prototype testé",
      "Back-office d'administration",
      "Notifications push et statistiques",
      "Publication sur les stores incluse",
    ],
  },
];

export const faqs = [
  {
    q: "Combien de temps faut-il pour réaliser un projet ?",
    a: "Un site vitrine est généralement en ligne en 3 semaines, un site e-commerce ou une plateforme en 6 à 8 semaines, et une application mobile en 10 à 14 semaines. Le planning exact est fixé dès l'atelier de découverte.",
  },
  {
    q: "Combien coûte un site ou une application ?",
    a: "Nos prix de départ sont affichés sur cette page. Après un premier appel, vous recevez un devis écrit à prix fixe : pas de facturation à l'heure, pas de mauvaise surprise.",
  },
  {
    q: "Pourrai-je modifier mon site moi-même ?",
    a: "Oui. Nous mettons en place un espace d'administration simple et nous formons votre équipe pour que vous puissiez modifier textes, images, produits ou articles en toute autonomie.",
  },
  {
    q: "Développez-vous pour iOS et Android ?",
    a: "Oui. Nous utilisons des technologies cross-platform (React Native ou Flutter) qui permettent de livrer une seule base de code pour les deux plateformes, avec une expérience native et un budget maîtrisé.",
  },
  {
    q: "Que se passe-t-il après la mise en ligne ?",
    a: "Vous êtes propriétaire de votre site ou de votre application et de son code. Vous pouvez ensuite souscrire à notre offre de maintenance pour les mises à jour, la sécurité et les évolutions.",
  },
  {
    q: "De quoi avez-vous besoin pour démarrer ?",
    a: "D'un appel de 30 minutes pour comprendre votre projet. Ensuite, votre logo, vos contenus si vous les avez (nous pouvons aussi les rédiger) et un interlocuteur disponible pour valider les étapes.",
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function serviceTitles(slugs: string[]) {
  return slugs.map((slug) => getService(slug)?.title ?? slug);
}

export const clients = ["Kora Santé", "Maison Lumi", "TransLog", "Agri Connect", "Atelier Bâti", "Studio Wéna", "Banque Avenir", "EduPlus"];

export const pillars = [
  {
    title: "Concevoir",
    text: "Ateliers, parcours utilisateurs et maquettes. Nous transformons votre idée en un produit clair avant d'écrire la moindre ligne de code.",
    dots: "lime",
  },
  {
    title: "Développer",
    text: "Sites, applications mobiles et outils métiers robustes, rapides et sécurisés. Livrés étape par étape, testés sur chaque écran.",
    dots: "pink",
  },
  {
    title: "Faire grandir",
    text: "Mesure, maintenance et nouvelles fonctionnalités. Votre produit continue de s'améliorer bien après le lancement.",
    dots: "yellow",
  },
] as const;

export const liveCards = [
  {
    tag: "web",
    tone: "pink",
    value: 23,
    prefix: "+",
    suffix: " %",
    label: "de visites ce mois-ci",
    log: "Nouvelle page « Tarifs » publiée → 12 demandes de devis reçues",
    stats: [
      { label: "Pages", value: "18" },
      { label: "SEO", value: "96" },
      { label: "Vitesse", value: "0,9 s" },
    ],
    status: "Optimisation des images en cours",
    spark: [4, 6, 5, 7, 6, 8, 7, 9, 8, 12, 11, 16],
  },
  {
    tag: "mobile",
    tone: "lime",
    value: 1284,
    prefix: "",
    suffix: "",
    label: "commandes via l'app",
    log: "Notification push envoyée → 312 ouvertures en 10 minutes",
    stats: [
      { label: "Note", value: "4,8" },
      { label: "Actifs", value: "3,1k" },
      { label: "Crash", value: "0 %" },
    ],
    status: "Synchronisation des commandes",
    spark: [3, 4, 4, 6, 5, 7, 8, 8, 10, 11, 13, 14],
  },
  {
    tag: "ops",
    tone: "yellow",
    value: 45,
    prefix: "−",
    suffix: " %",
    label: "de temps de traitement",
    log: "Facture générée et envoyée automatiquement → client notifié",
    stats: [
      { label: "Tâches", value: "214" },
      { label: "Erreurs", value: "0" },
      { label: "Heures", value: "38 h" },
    ],
    status: "Relances automatiques actives",
    spark: [12, 11, 11, 10, 9, 9, 8, 7, 7, 6, 5, 5],
  },
] as const;

export const notifications = [
  { time: "23:42", tag: "Déploiement", title: "v2.4 est en production", text: "Nouvelle version de l'app Kora Santé publiée sans interruption." },
  { time: "07:15", tag: "Monitoring", title: "Pic de trafic absorbé", text: "Maison Lumi : 3 200 visiteurs simultanés, temps de réponse stable." },
  { time: "09:30", tag: "Support", title: "Ticket résolu en 12 min", text: "Correction d'un formulaire signalé par TransLog, déjà en ligne." },
  { time: "11:04", tag: "Tests", title: "248 / 248 tests réussis", text: "Chaque modification est vérifiée automatiquement avant la mise en ligne." },
  { time: "14:20", tag: "Sécurité", title: "Mises à jour appliquées", text: "Dépendances et certificats à jour sur l'ensemble de vos projets." },
] as const;
