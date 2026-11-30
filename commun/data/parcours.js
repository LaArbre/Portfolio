/* =========================================================
   CONTENU — Parcours
   Chaque élément a un "id" unique.
   on: true  -> coché par défaut dans le CV
   on: false -> proposé, mais décoché par défaut
   ========================================================= */
window.CV_DATA = window.CV_DATA || {};

CV_DATA.experiences = [
  {
    id: "x-tech",
    role: "Stage développeur",
    company: "TechAlchemy",
    date: "Janv. – févr. 2026",
    tags: ["Python", "IA"],
    bullets: [
      "Développement d'outils intégrant de l'IA",
      "Prise en compte des risques de sécurité associés"
    ],
    on: true
  },
  {
    id: "x-jgsi",
    role: "Stage développeur et réseau",
    company: "JGSI — Strasbourg",
    date: "Juin – juill. 2025",
    tags: ["Python", "Bash", "Réseau", "Sécurité", "Linux / Windows"],
    bullets: [
      "Déploiement et optimisation de scripts d'automatisation",
      "Administration et sécurisation du réseau et des postes Linux et Windows",
      "Support technique et documentation des procédures"
    ],
    on: true
  },
  {
    id: "x-md6",
    role: "Stage développeur",
    company: "MD6 — Entzheim",
    date: "Août 2024",
    tags: ["JavaScript", "Bash", "Excel / VBA"],
    bullets: [
      "Développement d'interfaces en JavaScript",
      "Automatisation par scripts Bash et macros Excel",
      "Maintenance corrective et évolutive du code existant"
    ],
    on: true
  },
  {
    id: "x-didiland",
    role: "Opérateur d'attractions",
    company: "DidiLand",
    date: "Saisons 2023, 2024 et 2026",
    tags: ["Sécurité", "Accueil du public"],
    bullets: [
      "Conduite d'attractions, seul ou en binôme",
      "Sécurité des visiteurs et gestion des files d'attente"
    ],
    on: false
  },
  {
    id: "x-aldi",
    role: "Employé commercial",
    company: "Aldi — Colmar",
    date: "Août 2025",
    tags: ["Relation client", "Travail en équipe"],
    bullets: [
      "Encaissement, accueil des clients et mise en rayon"
    ],
    on: false
  },
  {
    id: "x-mairie",
    role: "Agent technique saisonnier",
    company: "Commune de Mertzwiller",
    date: "Août 2022",
    tags: ["Entretien", "Administratif"],
    bullets: [
      "Petits travaux électriques, entretien des espaces verts et publics",
      "Appui aux tâches administratives"
    ],
    on: false
  },
  {
    id: "x-alstom",
    role: "Stage d'observation",
    company: "Alstom — Reichshoffen",
    date: "2020",
    tags: ["Tests", "Systèmes embarqués"],
    bullets: [
      "Découverte des essais des systèmes embarqués ferroviaires"
    ],
    on: false
  }
];

CV_DATA.formations = [
  { id: "f-bts", title: "BTS SIO — option SLAM", school: "Lycée René Cassin, Strasbourg · Solutions logicielles et applications métiers", date: "2024 – 2026", on: true },
  { id: "f-mc", title: "MC Services Numériques aux Organisations", school: "Bureautique, outils collaboratifs et e-réputation", date: "2023 – 2024", on: false },
  { id: "f-bac", title: "Bac STI2D — option SIN", school: "Systèmes d'information et numérique", date: "2020 – 2023", on: true }
];
