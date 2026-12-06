/* =========================================================
   CONTENU — Compétences
   Pour chaque compétence :
     desc    : ce qu'elle recouvre pour moi, en une phrase
     usages  : où je l'ai utilisée (id d'une expérience, d'une
               formation ou d'un projet) -> la date s'affiche seule
     on      : sur le CV par défaut ?
   ========================================================= */
window.CV_DATA = window.CV_DATA || {};

CV_DATA.competences = [
  {
    id: "g-db",
    label: "Données",
    items: [
      {
        id: "s-sql", name: "SQL — MySQL, SQLite", on: true,
        desc: "Modélisation de bases relationnelles et requêtes.",
        usages: ["p-pupsbot", "p-comm", "p-pwd", "p-notes", "f-bts"]
      },
      {
        id: "s-redis", name: "Redis — cache", on: true,
        desc: "Mise en cache pour réduire les appels à une API.",
        usages: ["p-pupsbot"]
      },
      {
        id: "s-mvc", name: "MVC & ORM", on: true,
        desc: "Architecture en couches ; conception d'un ORM en Python.",
        usages: ["p-orm", "f-bts"]
      }
    ]
  },
  {
    id: "g-lang",
    label: "Langages",
    items: [
      {
        id: "s-py", name: "Python", on: true,
        desc: "Langage principal : automatisation, bases de données, outils d'IA.",
        usages: ["x-tech", "x-jgsi", "p-agent", "p-orm", "p-pwd", "p-bot"]
      },
      {
        id: "s-js", name: "JavaScript — Node.js", on: true,
        desc: "Interfaces web et services côté serveur.",
        usages: ["p-pupsbot", "x-md6", "p-music"]
      },
      {
        id: "s-php", name: "PHP", on: true,
        desc: "Développement serveur selon le modèle MVC.",
        usages: ["f-bts"]
      },
      {
        id: "s-html", name: "HTML / CSS", on: true,
        desc: "Intégration d'interfaces web, dont ce portfolio.",
        usages: ["p-music", "f-bts"]
      },
      {
        id: "s-bash", name: "Bash", on: true,
        desc: "Automatisation et administration Linux.",
        usages: ["x-jgsi", "x-md6"]
      },
      {
        id: "s-autres", name: "Java, C, C++, Windev, PowerShell", on: false,
        desc: "Étudiés en formation ; C++ utilisé sur Arduino.",
        usages: ["f-bts", "f-bac", "p-robot"]
      }
    ]
  },
  {
    id: "g-sec",
    label: "Cybersécurité",
    items: [
      {
        id: "s-crypto", name: "Hachage, salage, chiffrement", on: true,
        desc: "Protection des mots de passe et des données stockées.",
        usages: ["p-pwd", "p-notes"]
      },
      {
        id: "s-rgpd", name: "RGPD", on: true,
        desc: "Protection des données personnelles ; recommandations ANSSI et CNIL.",
        usages: ["f-bts"]
      },
      {
        id: "s-osint", name: "OSINT", on: true,
        desc: "Recherche d'informations en sources ouvertes.",
        usages: []
      }
    ]
  },
  {
    id: "g-net",
    label: "Système & réseau",
    items: [
      {
        id: "s-linux", name: "Linux, Windows & virtualisation", on: true,
        desc: "Administration de serveurs, de postes et de machines virtuelles.",
        usages: ["x-jgsi", "p-music"]
      },
      {
        id: "s-reseau", name: "Réseau — IP, SSH, FTP, Nmap", on: true,
        desc: "Adressage, accès distant, analyse et sécurisation.",
        usages: ["x-jgsi"]
      },
      {
        id: "s-docker", name: "Docker", on: false,
        desc: "Conteneurisation d'une architecture multi-services.",
        usages: ["p-pupsbot"]
      },
      {
        id: "s-git", name: "Git & GitHub", on: true,
        desc: "Gestion de versions et publication de projets.",
        usages: ["p-pupsbot", "p-orm", "p-agent", "p-bklight"]
      }
    ]
  },
  {
    id: "g-office",
    label: "Bureautique",
    items: [
      {
        id: "s-vba", name: "Excel & macros VBA", on: false,
        desc: "Automatisation de l'analyse de données.",
        usages: ["x-md6"]
      },
      {
        id: "s-libre", name: "Microsoft Office, LibreOffice, OpenOffice", on: false,
        desc: "Suites bureautiques utilisées en formation.",
        usages: ["f-mc"]
      }
    ]
  }
];

/* Certifications : toujours sur le CV */
CV_DATA.certifications = ["Cisco", "Pix", "ANSSI", "CNIL"];
