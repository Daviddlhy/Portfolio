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
    "Je conçois et industrialise des pipelines de données sur Azure et Snowflake, de l’ingestion à la mise en production.",
    "Après un parcours en data science et en BI, je me suis spécialisé dans l’ingénierie des données. Chez Franprix, j’automatise les déploiements et je contrôle la cohérence des indicateurs.",
    "En parallèle, j’accompagne les futurs Data Engineers dans leur formation chez OpenClassrooms.",
  ],
  location: "Île-de-France",
  workMode: "Télétravail ou présentiel",
  email: "david.ddelhaye@gmail.com",
  linkedin: "https://www.linkedin.com/in/d-delhaye/",
  image: "/profile.jpeg",
  imageAlt: "Portrait de David Delhaye",
  cv: "/CV_DELHAYE.pdf",
};

export const certification = {
  title: "Claude Certified Associate",
  level: "Foundations",
  issuer: "Anthropic",
  image: "/claude-associate-foundations.png",
  url: "https://www.credly.com/badges/972db8c7-77d9-44b8-a7f9-6a7a6e23cdcb/linked_in_profile",
  description: "Cette certification porte sur l’utilisation professionnelle de Claude, le choix du modèle, la formulation des consignes et l’évaluation des réponses dans un cadre responsable.",
  verify: "Vérifier sur Credly",
};

export const site = {
  title: "David Delhaye — Data Engineer",
  description: "David Delhaye, Data Engineer spécialisé en Azure et Snowflake, certifié Claude Certified Associate – Foundations par Anthropic. Parcours, projets et contact.",
  locale: "fr_FR",
  url: "https://thankful-bay-02bde2103.2.azurestaticapps.net",
};

export const navigation: NavigationItem[] = [
  { label: "Accueil", href: "#accueil" },
  { label: "Parcours", href: "#experiences" },
  { label: "Expertise", href: "#competences" },
  { label: "Projets", href: "#projets" },
  { label: "Formation", href: "#formations" },
  { label: "Photo", href: "#journal" },
  { label: "Contact", href: "#contact" },
];

export const interfaceLabels = {
  skipToContent: "Aller au contenu principal",
  mainNavigation: "Navigation principale",
  mobileNavigation: "Navigation mobile",
  openMenu: "Ouvrir le menu",
  closeMenu: "Fermer le menu",
  viewProjects: "Voir mes projets",
  contactMe: "Me contacter",
  downloadCv: "Télécharger le CV",
  backToTop: "Retour en haut",
  availability: "Disponible pour de nouveaux projets",
  experienceHighlight: "Plus de 6 ans dans la data",
  stack: "Technologies principales",
  contactHeadline: "Parlons data.",
  contactIntro: "Une question sur mon parcours ou un projet de plateforme de données ? Échangeons.",
  projectTechnologies: "Technologies du projet",
  showMissions: "Voir les missions",
  hideMissions: "Masquer les missions",
  credential: "Certification",
};

export const sectionContent = {
  experience: "Parcours",
  skills: "Expertise",
  projects: "Projets",
  education: "Formation & certification",
  contact: "Contact",
};

export const mainTools = ["Microsoft Azure", "Snowflake", "Python", "Docker", "Git"];

// PROJETS — descriptif fondé sur le README et les composants du dépôt riftlab-ai.
export const projects: Project[] = [
  {
    name: "Riftlab AI",
    category: "Data Engineering · League of Legends",
    description:
      "J’ai conçu un pipeline Python qui collecte les parties de League of Legends via l’API Riot Games et les stocke dans Azure Blob Storage. Les modèles dbt transforment ces données dans Snowflake. Dans Streamlit, un joueur peut comparer ses champions et suivre ses performances au fil des parties.",
    stages: ["API Riot Games", "Azure Functions", "Blob Storage", "Snowflake & dbt", "Streamlit"],
    detail: "Chaque exécution laisse une trace. Des contrôles d’intégrité permettent de reprendre un traitement interrompu sans recharger les fichiers déjà validés.",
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
    value: profile.linkedin.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, ""),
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
