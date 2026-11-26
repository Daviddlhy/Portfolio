import type {
  ContactItem,
  Education,
  Experience,
  NavigationItem,
  Profile,
  Project,
  SkillCategory,
} from "@/types/content";

// INFORMATIONS PRINCIPALES
export const profile: Profile = {
  name: "David Delhaye",
  initials: "DD",
  title: "Data Engineer",
  summary: [
    "Issu d’un parcours en Data Science et BI, je me suis spécialisé en Data Engineering autour des technologies Azure et Snowflake.",
    "J’interviens sur l’industrialisation des traitements, les pipelines de données et l’automatisation des déploiements.",
    "J’automatise également les processus de gouvernance des données et contribue à la fiabilisation des indicateurs.",
  ],
  location: "Île-de-France",
  workMode: "Télétravail ou présentiel",
  email: "david.ddelhaye@gmail.com",
  linkedin: "https://www.linkedin.com/in/d-delhaye/",
  image: "/profile.jpeg",
  imageAlt: "Portrait de David Delhaye",
  cv: "/CV_DELHAYE.pdf",
};

export const site = {
  title: "David Delhaye — Data Engineer",
  description:
    "David Delhaye, Data Engineer spécialisé en Azure et Snowflake : pipelines de données, industrialisation et gouvernance.",
  locale: "fr_FR",
  url: "https://thankful-bay-02bde2103.2.azurestaticapps.net",
};

export const navigation: NavigationItem[] = [
  { label: "Accueil", href: "#accueil" },
  { label: "Profil", href: "#a-propos" },
  { label: "Parcours", href: "#experiences" },
  { label: "Expertise", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Photographie", href: "#journal" },
  { label: "Formation", href: "#formations" },
  { label: "Contact", href: "#contact" },
];

export const interfaceLabels = {
  skipToContent: "Aller au contenu principal",
  mainNavigation: "Navigation principale",
  mobileNavigation: "Navigation mobile",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  viewExperience: "Voir mon parcours",
  contactMe: "Me contacter",
  downloadCv: "Télécharger le CV",
  backToTop: "Retour en haut",
  availability: "Disponible pour de nouveaux projets",
  experienceIntro: "Quatre expériences entre Data Engineering, Data Science et transmission.",
  skillsIntro: "Des outils choisis pour construire, automatiser et fiabiliser les plateformes data.",
  contactKicker: "Un projet data à structurer ?",
  contactHeadline: "Parlons data.",
  contactIntro: "Échangeons sur vos enjeux de plateforme, de migration ou d’industrialisation.",
  projectTechnologies: "Technologies du projet",
  showMissions: "Voir les missions",
  hideMissions: "Masquer les missions",
  profileStatementLead: "Je transforme les besoins data en systèmes",
  profileStatementAccent: "fiables et durables.",
};

export const sectionContent = {
  about: { index: "02", title: "Profil" },
  experience: { index: "03", title: "Parcours" },
  skills: { index: "04", title: "Expertise" },
  projects: { index: "05", title: "Projets" },
  journal: { index: "06", title: "Photographie" },
  education: { index: "07", title: "Formation" },
  contact: { index: "08", title: "Contact" },
};

export const profileFocus = ["Data Science", "BI", "Data Engineering"];

// PROJETS — descriptif fondé sur le README et les composants du dépôt riftlab-ai.
export const projects: Project[] = [
  {
    name: "Riftlab AI",
    category: "Data Engineering · League of Legends",
    description:
      "Une plateforme d’analyse de parties de League of Legends : collecte des données via l’API Riot Games avec Python et Azure Functions, stockage dans Azure Blob Storage, puis transformation dans Snowflake avec dbt. Un tableau de bord Streamlit permet de suivre les performances d’un joueur, de comparer ses champions et de consulter son historique. Le pipeline intègre des contrôles d’intégrité, une traçabilité des exécutions et la reprise des traitements.",
    technologies: ["Python", "API Riot Games", "Azure Functions", "Azure Blob Storage", "Snowflake", "dbt", "Streamlit"],
  },
];

// PHOTOGRAPHIE — VOYAGE AU JAPON
export const japanTravel = {
  category: "Carnet photographique",
  title: "Voyage au Japon",
  meta: "Japon · 2026",
  intro: "Deux instants saisis au Japon, entre végétation et lumière.",
  photos: [
    {
      src: "/japon-feuillage.jpg",
      alt: "Feuillage vert au premier plan devant une maison japonaise floue",
      caption: "Détails végétaux",
    },
    {
      src: "/japon-lanterne.jpg",
      alt: "Lanterne japonaise éclairée sous une structure en bois avec des fleurs jaunes",
      caption: "Lumière du soir",
    },
  ],
};

// EXPÉRIENCES PROFESSIONNELLES
export const experiences: Experience[] = [
  {
    role: "Data Engineer",
    company: "Franprix",
    location: "Ivry-sur-Seine",
    period: "Depuis nov. 2023",
    missions: [
      "Migration de solutions Data On-Premise vers Azure (Azure DevOps, Azure Pipelines).",
      "Industrialisation des déploiements via Azure Artifacts et développement d’images Docker.",
      "Conception et automatisation de traitements sous Snowflake (bases analytiques, Tasks, Stored Procedures).",
      "Automatisation des processus de gouvernance via les API DataGalaxy.",
      "Contrôle de cohérence des indicateurs entre MicroStrategy et DataGalaxy.",
      "Interface entre les équipes Data et IT, animation de formations et mentorat.",
      "Réalisation de reportings et d’analyses ad hoc.",
    ],
  },
  {
    role: "Consultant Confirmé Data Scientist",
    company: "Orange Business Services",
    location: "Paris, France",
    period: "De juin 2022 à oct. 2023",
    missions: [
      "Conception de pipelines de données avec PySpark.",
      "Développement et déploiement d’environnements Docker.",
      "Développement de dashboards sous Dash et R Shiny.",
      "Audit et optimisation d’un modèle de recouvrement des créances.",
      "Référent Spark : accompagnement des équipes sur les bonnes pratiques et l’environnement technique.",
    ],
  },
  {
    role: "Data Scientist",
    company: "Iliad / Free",
    location: "Paris, France",
    period: "De nov. 2019 à juin 2022",
    missions: [
      "Conception de bases de données analytiques et de tableaux de bord décisionnels sous Tableau.",
      "Réalisation d’études ad hoc et développement de modèles de Machine Learning.",
      "Administration et optimisation de serveurs Linux.",
      "Participation au recrutement de profils Data (évaluation technique).",
    ],
  },
  {
    role: "Mentor – Parcours Data Engineer",
    company: "OpenClassrooms",
    location: "Paris",
    period: "Depuis oct. 2025",
    missions: [
      "Coaching : définition d’objectifs, cadrage de sprints et suivi de la progression pour booster l’autonomie des apprenants.",
      "Transmission des bonnes pratiques sur Python, SQL, la modélisation de données et le software engineering (Git, Clean Code).",
    ],
  },
];

// COMPÉTENCES
export const skills: SkillCategory[] = [
  { name: "Cloud", items: ["Microsoft Azure", "Snowflake"] },
  {
    name: "Data Engineering",
    items: ["PySpark", "SQL", "ELT/ETL", "Data Modeling"],
  },
  {
    name: "DevOps",
    items: ["Docker", "Azure DevOps", "Azure Pipelines", "Git"],
  },
  { name: "BI & Gouvernance", items: ["MicroStrategy", "DataGalaxy"] },
  { name: "Langages", items: ["Python", "SQL", "R"] },
];

// FORMATIONS
export const education: Education[] = [
  {
    degree: "Mastère Spécialisé Big Data",
    school: "Grenoble École de Management - Grenoble-INP Ensimag",
    location: "Grenoble, France",
    period: "De 2018 à 2019",
  },
  {
    degree: "Master 2 Mathématiques et Applications",
    school: "Aix Marseille Université",
    location: "Marseille, France",
    period: "De 2017 à 2018",
  },
];

// CONTACT
export const contactItems: ContactItem[] = [
  {
    kind: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/d-delhaye",
    href: profile.linkedin,
    external: true,
  },
  {
    kind: "location",
    label: "Localisation",
    value: profile.location,
  },
  {
    kind: "workMode",
    label: "Mode de travail",
    value: profile.workMode,
  },
];

export const footerContent = {
  identity: "David Delhaye — Data Engineer",
};
