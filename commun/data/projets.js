/* =========================================================
   CONTENU — Projets
   Chaque élément a un "id" unique.
   on: true  -> coché par défaut dans le CV
   on: false -> proposé, mais décoché par défaut

   mois    : date de début au format "AAAA-MM", sert à trier les projets
             du plus récent au plus ancien ; null = inconnue (rangé à la fin).
             « // estimé » : mois deviné, à corriger si besoin.
             "year" reste le texte affiché.
   vedette : (facultatif) true = grande case de la grille.
             Sinon : on: true -> case moyenne, on: false -> petite case.
   note    : (facultatif) précision courte affichée avec l'origine.
   origine : "perso", "ecole", "stage" ou "contribution" ;
             null = pas encore renseignée, aucun libellé n'est affiché.
   lieu    : (facultatif) où le projet a été fait, ex. "TechAlchemy" :
             affiché avec l'origine (« Stage chez TechAlchemy »), sans lien.
   image   : chemin d'une capture, ex. "commun/img/projets/pupsbot.webp" ;
             null = pas d'image, la carte s'affiche sans.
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
    mois: "2026-11",
    vedette: true,
    origine: "contribution", note: "Seul sur la refonte, avec l'accord du créateur sur les choix importants",
    image: null,
    on: true
  },
  {
    id: "p-pwd",
    title: "Gestionnaire de mots de passe",
    year: "Juin 2025",
    stack: "Python · SQLite",
    desc: "Identifiants chiffrés, mot de passe maître haché et salé.",
    mois: "2025-06", // estimé
    origine: "perso",
    image: null,
    on: true
  },
  {
    id: "p-agent",
    title: "AgentNLU",
    year: "Févr. 2026",
    stack: "Python · NLP",
    desc: "Prototype d'agent conversationnel interprétant des demandes en langage naturel.",
    link: "https://github.com/laarbre/AgentNLU",
    mois: "2026-02",
    origine: "stage", lieu: "TechAlchemy",
    image: null,
    on: true
  },
  {
    id: "p-orm",
    title: "UniPyORM",
    year: "Oct. 2025",
    stack: "Python · ORM",
    desc: "ORM léger pour bases de données relationnelles.",
    link: "https://github.com/laarbre/UniPyORM",
    mois: "2025-10",
    origine: "perso",
    image: null,
    on: true
  },
  {
    id: "p-music",
    title: "Application de musique",
    year: "Avr. 2024",
    stack: "JavaScript · VM serveur",
    desc: "Application web d'écoute et de téléchargement, conçue et hébergée seul sur une machine virtuelle.",
    mois: "2024-04", // estimé
    origine: "perso",
    image: null,
    on: false
  },
  {
    id: "p-comm",
    title: "Traitement communication",
    year: "Mars 2025",
    stack: "Python · SQLite",
    desc: "Collecte et archivage de données dans une base SQLite.",
    mois: "2025-03", // estimé
    origine: "perso",
    image: null,
    on: false
  },
  {
    id: "p-notes",
    title: "Notes sécurisées",
    year: "Nov. 2024",
    stack: "Python · Tkinter · SQLite",
    desc: "Prise de notes protégée par authentification.",
    mois: "2024-11", // estimé
    origine: "perso",
    image: null,
    on: false
  },
  {
    id: "p-bot",
    title: "Bot Discord",
    year: "Oct. 2023",
    stack: "Python",
    desc: "Gestion des rôles et automatisation de tâches sur un serveur Discord.",
    mois: "2023-10", // estimé
    origine: "perso",
    image: null,
    on: false
  },
  {
    id: "p-robot",
    title: "Robot d'exploration",
    year: "Mars 2023",
    stack: "Arduino · C++",
    desc: "Projet de bac en équipe : construction d'un robot Arduino capable de se déplacer et d'effectuer diverses actions.",
    mois: "2023-03", // estimé
    origine: "ecole", lieu: "Bac STI2D",
    image: null,
    on: false
  },
  {
    id: "p-bklight",
    title: "BkLightToolkit",
    year: "Janv. 2026",
    stack: "Python · Matériel",
    desc: "Bibliothèque de pilotage des matrices LED BK-Light ACT1026.",
    link: "https://github.com/laarbre/BkLightToolkit",
    mois: "2026-01",
    origine: "stage", lieu: "TechAlchemy",
    image: null,
    on: false
  }
];
