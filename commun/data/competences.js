/* =========================================================
   CONTENU — Compétences
   Pour chaque compétence :
     desc    : une phrase concrète (où, sur quoi) ; "" = pas de phrase,
               quand le nom suffit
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
        id: "s-sql", name: "SQL (MySQL, SQLite)", on: true,
        desc: "Conception des tables et des requêtes : MySQL côté serveur, SQLite dans mes petits outils.",
        usages: ["p-pupsbot", "p-comm", "p-pwd", "p-notes", "f-bts"]
      },
      {
        id: "s-redis", name: "Redis", on: true,
        desc: "Cache entre Pupsbot et l'API osu!, pour limiter les appels.",
        usages: ["p-pupsbot"]
      },
      {
        id: "s-orm", name: "ORM", on: true,
        desc: "UniPyORM, un ORM que j'ai écrit en Python pour SQLite et MySQL.",
        usages: ["p-orm"]
      }
    ]
  },
  {
    id: "g-lang",
    label: "Langages",
    items: [
      {
        id: "s-py", name: "Python", on: true,
        desc: "Mon langage principal : scripts d'automatisation, outils avec SQLite, traitement du langage avec NLTK et spaCy.",
        usages: ["x-tech", "x-jgsi", "p-agent", "p-orm", "p-pwd", "p-bot"]
      },
      {
        id: "s-js", name: "JavaScript et Node.js", on: true,
        desc: "Le serveur de Pupsbot, des interfaces chez MD6 et une application de musique.",
        usages: ["p-pupsbot", "x-md6", "p-music"]
      },
      {
        id: "s-php", name: "PHP", on: true,
        desc: "Applications web côté serveur pendant le BTS.",
        usages: ["f-bts"]
      },
      {
        id: "s-mvc", name: "MVC", on: true,
        desc: "Mes applications PHP du BTS sont organisées en modèle, vue et contrôleur.",
        usages: ["f-bts"]
      },
      {
        id: "s-html", name: "HTML / CSS", on: true,
        desc: "Intégration d'interfaces web, dont ce portfolio.",
        usages: ["p-music", "f-bts"]
      },
      {
        id: "s-bash", name: "Bash", on: true,
        desc: "Scripts pour automatiser les tâches répétitives, notamment chez MD6.",
        usages: ["x-md6"]
      },
      {
        id: "s-powershell", name: "PowerShell", on: false,
        desc: "Scripts journalisés pour créer, modifier et supprimer des comptes chez JGSI.",
        usages: ["x-jgsi"]
      },
      {
        id: "s-workers", name: "Workers et threading", on: true,
        desc: "Les demandes de Pupsbot sont traitées en parallèle par des workers, avec des files à priorité.",
        usages: ["p-pupsbot"]
      },
      {
        id: "s-cpp", name: "C++", on: false,
        desc: "Programmation d'une carte Arduino pour le robot du bac.",
        usages: ["p-robot", "f-bac"]
      },
      {
        id: "s-c", name: "C, Java, Windev", on: false,
        desc: "Vus en cours au BTS SIO.",
        usages: ["f-bts"]
      }
    ]
  },
  {
    id: "g-sec",
    label: "Cybersécurité",
    items: [
      {
        id: "s-crypto", name: "Cryptographie", on: true,
        desc: "Mots de passe hachés et salés, données chiffrées dans mes outils Python.",
        usages: ["p-pwd", "p-notes"]
      },
      {
        id: "s-rgpd", name: "RGPD", on: true,
        desc: "Vu au BTS, avec les recommandations de l'ANSSI et de la CNIL.",
        usages: ["f-bts"]
      }
    ]
  },
  {
    id: "g-net",
    label: "Système et réseau",
    items: [
      {
        id: "s-os", name: "Systèmes d'exploitation (Linux, Windows)", on: true,
        desc: "Postes clients chez JGSI, dont des migrations vers Windows 11.",
        usages: ["x-jgsi"]
      },
      {
        id: "s-virtu", name: "Virtualisation", on: true,
        desc: "Une machine virtuelle qui héberge mon application de musique.",
        usages: ["p-music"]
      },
      {
        id: "s-reseau", name: "Réseau (IP, SSH, FTP, Nmap)", on: true,
        desc: "Configuration d'un routeur et étude d'un Wi-Fi maillé chez JGSI.",
        usages: ["x-jgsi"]
      },
      {
        id: "s-docker", name: "Docker", on: false,
        desc: "Les services de Pupsbot tournent dans des conteneurs.",
        usages: ["p-pupsbot"]
      },
      {
        id: "s-git", name: "Git et GitHub", on: true,
        desc: "Mes projets sont publiés sur github.com/laarbre.",
        usages: ["p-pupsbot", "p-orm", "p-agent", "p-bklight"]
      }
    ]
  },
  {
    id: "g-office",
    label: "Bureautique",
    items: [
      {
        id: "s-vba", name: "Excel et macros VBA", on: false,
        desc: "Macros d'analyse de données chez MD6.",
        usages: ["x-md6"]
      },
      {
        id: "s-libre", name: "Microsoft Office, LibreOffice, OpenOffice", on: false,
        desc: "Bureautique avancée et outils collaboratifs pendant la mention complémentaire.",
        usages: ["f-mc"]
      }
    ]
  },
  {
    /* certif: true -> bloc « Certifications » à part sur le CV */
    id: "g-certif",
    label: "Certifications",
    certif: true,
    items: [
      { id: "c-cisco", name: "Cisco", on: true, desc: "", usages: [] },
      { id: "c-pix", name: "Pix", on: true, desc: "", usages: [] },
      { id: "c-anssi", name: "ANSSI", on: true, desc: "", usages: [] },
      { id: "c-cnil", name: "CNIL", on: true, desc: "", usages: [] }
    ]
  }
];
