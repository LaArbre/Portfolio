/* =========================================================
   CONTENU — Projets
   Chaque élément a un "id" unique.
   on: true  -> coché par défaut dans le CV
   on: false -> proposé, mais décoché par défaut
   ========================================================= */
window.CV_DATA = window.CV_DATA || {};

CV_DATA.projets = [
  {
    id: "p-pupsbot",
    title: "Refonte de Pupsbot",
    year: "Depuis nov. 2026",
    stack: "Node.js · Redis · MySQL · Docker",
    desc: "Refactorisation d'un bot osu! en production. Passerelle vers l'API osu! : cache à trois niveaux (mémoire, Redis, base de données), limitation de débit et files à priorité stricte.",
    link: "https://github.com/Pupariaa/pupsbot",
    on: true
  },
  {
    id: "p-pwd",
    title: "Gestionnaire de mots de passe",
    stack: "Python · SQLite",
    desc: "Identifiants chiffrés, mot de passe maître haché et salé.",
    on: true
  },
  {
    id: "p-agent",
    title: "AgentNLU",
    stack: "Python · NLP",
    desc: "Prototype d'agent conversationnel interprétant des demandes en langage naturel.",
    link: "https://github.com/laarbre/AgentNLU",
    on: true
  },
  {
    id: "p-orm",
    title: "UniPyORM",
    stack: "Python · ORM",
    desc: "ORM léger pour bases de données relationnelles.",
    link: "https://github.com/laarbre/UniPyORM",
    on: true
  },
  {
    id: "p-music",
    title: "Application de musique",
    year: "2024",
    stack: "JavaScript · VM serveur",
    desc: "Application web d'écoute et de téléchargement, conçue et hébergée seul sur une machine virtuelle.",
    on: false
  },
  {
    id: "p-comm",
    title: "Traitement communication",
    year: "2025",
    stack: "Python · SQLite",
    desc: "Collecte et archivage de données dans une base SQLite.",
    on: false
  },
  {
    id: "p-notes",
    title: "Notes sécurisées",
    stack: "Python · Tkinter · SQLite",
    desc: "Prise de notes protégée par authentification.",
    on: false
  },
  {
    id: "p-bot",
    title: "Bot Discord",
    year: "2023",
    stack: "Python",
    desc: "Gestion des rôles et automatisation de tâches sur un serveur Discord.",
    on: false
  },
  {
    id: "p-robot",
    title: "Robot d'exploration",
    year: "2023",
    stack: "Arduino · C++",
    desc: "Projet de bac en équipe : construction d'un robot Arduino capable de se déplacer et d'effectuer diverses actions.",
    on: false
  },
  {
    id: "p-bklight",
    title: "BkLightToolkit",
    stack: "Python · Matériel",
    desc: "Bibliothèque de pilotage des matrices LED BK-Light ACT1026.",
    link: "https://github.com/laarbre/BkLightToolkit",
    on: false
  }
];
