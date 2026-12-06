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
    date: "Janv. – févr. 2026 · 5 sem.",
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
    date: "Juin – juill. 2025 · 5 sem.",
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
    date: "Août 2024 · 3 sem.",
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
    company: "DidiLand — Morsbronn",
    date: "Saisons 2023, 2024 et 2026",
    tags: ["Sécurité", "Accueil du public"],
    bullets: [
      "Conduite de la Bûche (seul) et du Didi-Raft (en binôme)",
      "Sécurité des visiteurs, contrôle des accès et gestion des files d'attente"
    ],
    on: false
  },
  {
    id: "x-aldi",
    role: "Employé commercial",
    company: "Aldi — Soultz-sous-Forêts",
    date: "Août 2025",
    tags: ["Relation client", "Travail en équipe"],
    bullets: [
      "Encaissement, accueil des clients, mise en rayon et réassort"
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
    date: "2020 · 2 sem.",
    tags: ["Tests", "Systèmes embarqués"],
    bullets: [
      "Suivi d'un technicien lors des essais des systèmes embarqués d'un train"
    ],
    on: false
  },
  {
    id: "x-mitschler",
    role: "Stage de 3e",
    company: "Peinture Mitschler — Niederbronn-les-Bains",
    date: "2019",
    tags: ["Travaux manuels"],
    bullets: [
      "Travaux de peinture et pose de plafonds tendus"
    ],
    on: false
  }
];

CV_DATA.formations = [
  { id: "f-cnam", title: "Licence générale Informatique — parcours Cybersécurité", school: "CNAM, Strasbourg · Admis, en recherche d'alternance", date: "Rentrée 2026", on: true },
  { id: "f-bts", title: "BTS SIO — option SLAM", school: "Lycée René Cassin, Strasbourg · Solutions logicielles et applications métiers", date: "2024 – 2026", on: true },
  { id: "f-mc", title: "MC Services Numériques aux Organisations", school: "Lycée René Cassin, Strasbourg · Bureautique, outils collaboratifs et e-réputation", date: "2023 – 2024", on: false },
  { id: "f-bac", title: "Bac STI2D — option SIN", school: "Lycée Heinrich-Nessel, Haguenau · Systèmes d'information et numérique", date: "2020 – 2023", on: true },
  { id: "f-brevet", title: "Brevet des collèges", school: "Collège Jacques Tati, Mertzwiller", date: "2020", on: false }
];
