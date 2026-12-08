/* =========================================================
   CONTENU — Parcours
   Chaque élément a un "id" unique.
   on: true  -> coché par défaut dans le CV
   on: false -> proposé, mais décoché par défaut

   Pour la frise de la page Parcours :
     type     : "stage" ou "emploi" (les formations sont des "etude")
     court    : nom affiché sur la frise
     periodes : [[début, fin], ...] au format "AAAA-MM", fin incluse.
                Un élément peut avoir plusieurs périodes (saisons).
                fin: null = en cours / à venir.
     certificat : (formations) chemin du diplôme, ex. "commun/docs/bts.pdf" ;
                  null = pas encore de fichier, la pastille « Diplôme » reste cachée.
   ========================================================= */
window.CV_DATA = window.CV_DATA || {};

CV_DATA.experiences = [
  {
    id: "x-tech",
    type: "stage", court: "TechAlchemy",
    periodes: [["2026-01", "2026-02"]],
    role: "Stage développeur",
    company: "TechAlchemy",
    date: "Janv. – févr. 2026, 5 semaines",
    tags: ["Python", "IA"],
    bullets: [
      "Développement d'outils intégrant de l'IA",
      "Prise en compte des risques de sécurité associés"
    ],
    on: true
  },
  {
    id: "x-jgsi",
    type: "stage", court: "JGSI",
    periodes: [["2025-06", "2025-07"]],
    role: "Stage développeur et réseau",
    company: "JGSI, Strasbourg",
    date: "Juin – juill. 2025, 6 semaines",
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
    type: "stage", court: "MD6",
    periodes: [["2024-08", "2024-08"]],
    role: "Stage développeur",
    company: "MD6, Entzheim",
    date: "Août 2024, 3 semaines",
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
    type: "emploi", court: "DidiLand",
    periodes: [["2023-07", "2023-08"], ["2024-07", "2024-07"], ["2026-07", "2026-08"]],   // À PRÉCISER : mois des saisons (provisoire : été)
    role: "Opérateur d'attractions",
    company: "DidiLand, Morsbronn",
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
    type: "emploi", court: "Aldi",
    periodes: [["2025-08", "2025-08"]],
    role: "Employé commercial",
    company: "Aldi, Soultz-sous-Forêts",
    date: "Août 2025",
    tags: ["Relation client", "Travail en équipe"],
    bullets: [
      "Encaissement, accueil des clients, mise en rayon et réassort"
    ],
    on: false
  },
  {
    id: "x-mairie",
    type: "emploi", court: "Mairie",
    periodes: [["2022-08", "2022-08"]],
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
    type: "stage", court: "Alstom",
    periodes: [["2020-03", "2020-03"]],   // À PRÉCISER : mois (provisoire)
    role: "Stage d'observation",
    company: "Alstom, Reichshoffen",
    date: "2020, 2 semaines",
    tags: ["Tests", "Systèmes embarqués"],
    bullets: [
      "Suivi d'un technicien lors des essais des systèmes embarqués d'un train"
    ],
    on: false
  },
  {
    id: "x-mitschler",
    type: "stage", court: "Mitschler",
    periodes: [["2019-12", "2019-12"]],   // À PRÉCISER : mois (provisoire)
    role: "Stage de 3e",
    company: "Peinture Mitschler, Niederbronn-les-Bains",
    date: "2019",
    tags: ["Découverte d'un métier"],
    bullets: [
      "Observation du métier de peintre : peinture et pose de plafonds tendus"
    ],
    on: false
  }
];

CV_DATA.formations = [
  { id: "f-cnam", court: "Licence CNAM", periodes: [["2026-09", null]], title: "Licence générale Informatique, parcours Cybersécurité", school: "CNAM, Strasbourg. Admis, en recherche d'alternance", date: "Rentrée 2026", on: true, certificat: null },
  { id: "f-bts", court: "BTS SIO", periodes: [["2024-09", "2026-06"]], title: "BTS SIO, option SLAM", school: "Lycée René Cassin, Strasbourg (solutions logicielles et applications métiers)", date: "2024 – 2026", on: true, certificat: null },
  { id: "f-mc", court: "MC SNO", periodes: [["2023-09", "2024-06"]], title: "MC Services Numériques aux Organisations", school: "Lycée René Cassin, Strasbourg (bureautique, outils collaboratifs et e-réputation)", date: "2023 – 2024", on: false, certificat: null },
  { id: "f-bac", court: "Bac STI2D", periodes: [["2020-09", "2023-06"]], title: "Bac STI2D, option SIN", school: "Lycée Heinrich-Nessel, Haguenau (systèmes d'information et numérique)", date: "2020 – 2023", on: true, certificat: null },
  { id: "f-brevet", court: "Brevet", periodes: [["2020-06", "2020-06"]], title: "Brevet des collèges", school: "Collège Jacques Tati, Mertzwiller", date: "2020", on: false, certificat: null }
];

/* ---------------------------------------------------------
   Détail long, affiché seulement sur la page Parcours
   (le CV, lui, garde les "bullets" courts ci-dessus).
   Deux temps pour chaque élément :
     texte  : ce qu'est l'entreprise ou la formation
     titre  : intitulé de la deuxième partie
     points : [[grand titre, une ligne, lien GitHub facultatif], ...]
              ce que j'y ai fait, ou ce que la formation couvre
     liens  : [{ texte, url }] facultatif ; "#id" renvoie à une autre carte
   Sources : dossier E5 (JGSI, TechAlchemy), anciens CV, sites publics
   (JGSI, Peintures Mitschler, Onisep, Cnam).
   --------------------------------------------------------- */
CV_DATA.details = {
  "x-tech": {
    texte: "TechAlchemy, à Saint-Martin-de-Crau, est une petite structure généraliste tenue par un passionné de réseau et d'informatique. Il crée des sites, monte et assemble des PC, et développe par passion ses propres produits, avec l'envie qu'ils soient bien faits : un système d'éclairage compatible avec les trains, ou une petite boîte qui transmet des messages d'amour.",
    titre: "Ce que j'y ai fait",
    points: [
      ["Architecture du projet Jarvis", "proposition d'un assistant modulaire : un agent central, des modules spécialisés (météo, agenda, domotique) et un « store » pour en ajouter, validée avec mon tuteur"],
      ["Module de traitement du langage", "en Python avec NLTK et spaCy : nettoyage, découpage en mots, lemmatisation du français, puis prototype de compréhension des intentions", "https://github.com/LaArbre/AgentNLU"],
      ["Déploiement avec Docker", "serveur Ubuntu en machine virtuelle, application en conteneur, pare-feu, NAT et redirection de ports, avec une procédure pour tout reproduire"],
      ["Script pour un panneau lumineux", "en Python, pour le projet BK Light", "https://github.com/LaArbre/BkLightToolkit"],
      ["Dépannage d'un site client", "diagnostic des erreurs, correction et tests"]
    ]
  },
  "x-jgsi": {
    texte: "JGS Informatique est une entreprise familiale installée à Strasbourg depuis 2004. Sa petite équipe s'occupe de l'informatique de PME et de collectivités : installation de matériel, maintenance du parc, dépannage, sécurité, sauvegarde et infogérance, souvent directement chez les clients.",
    titre: "Ce que j'y ai fait",
    points: [
      ["Support aux utilisateurs", "plus de 20 demandes traitées : mots de passe, Outlook, synchronisation OneDrive et SharePoint, messagerie à distance, imprimantes"],
      ["Comptes et droits d'accès", "gestion des comptes dans Active Directory et Entra ID, analyse des droits NTFS d'un client et mise à jour de sa documentation"],
      ["Automatisation", "scripts PowerShell journalisés pour créer, modifier et supprimer des comptes : une tâche de 30 minutes passe à quelques secondes"],
      ["Sécurité", "réponse à un phishing (compte isolé, connexions vérifiées, double authentification activée) et à une tentative d'attaque chez un client"],
      ["Postes, sauvegarde et réseau", "migrations vers Windows 11, sauvegardes Acronis et récupération de données, configuration de routeur et étude d'un Wi-Fi maillé"]
    ]
  },
  "x-md6": {
    texte: "MD6, à Entzheim, est une société de conseil en informatique. Comme JGSI, elle accompagne des entreprises dans leur informatique, mais avec une équipe plus grande et des missions plus variées.",
    titre: "Ce que j'y ai fait",
    points: [
      ["Interfaces en JavaScript", "développement d'interfaces utilisateur"],
      ["Automatisation", "scripts Bash pour des tâches répétitives"],
      ["Analyse de données", "macros Excel en VBA"],
      ["Maintenance", "corrections et évolutions sur des applications existantes"]
    ]
  },
  "x-didiland": {
    texte: "DidiLand est un parc d'attractions familial à Morsbronn-les-Bains, dans le nord de l'Alsace. Chaque été, il recrute des saisonniers pour faire tourner ses manèges et accueillir les visiteurs.",
    titre: "Ce que j'y ai fait",
    points: [
      ["Conduite d'attractions", "la Bûche, seul au poste, et le Didi-Raft, en binôme"],
      ["Sécurité des visiteurs", "contrôle des accès et des consignes avant chaque départ"],
      ["Accueil du public", "gestion des files d'attente"]
    ]
  },
  "x-aldi": {
    texte: "Aldi est une enseigne de supermarchés à petits prix, présente dans toute la France. J'ai travaillé dans son magasin de Soultz-sous-Forêts.",
    titre: "Ce que j'y ai fait",
    points: [
      ["Caisse", "encaissement et accueil des clients"],
      ["Rayons", "mise en rayon et réassort"],
      ["Équipe", "travail avec le personnel du magasin"]
    ]
  },
  "x-mairie": {
    texte: "Mertzwiller est une commune du Bas-Rhin, entre Haguenau et Niederbronn-les-Bains. L'été, la mairie embauche des saisonniers pour renforcer ses services techniques.",
    titre: "Ce que j'y ai fait",
    points: [
      ["Électricité", "petits travaux électriques"],
      ["Entretien", "espaces verts et espaces publics de la commune"],
      ["Administratif", "appui aux tâches de la mairie"]
    ]
  },
  "x-alstom": {
    texte: "Le site Alstom de Reichshoffen conçoit et fabrique des trains régionaux. J'y ai fait un stage d'observation que j'ai demandé de moi-même, par passion pour l'informatique, pour voir comment elle fonctionne à bord d'un train.",
    titre: "Ce que j'ai observé",
    points: [
      ["Essais des systèmes embarqués", "suivi d'un technicien pendant les tests de l'informatique d'un train"],
      ["Validation", "la façon dont on vérifie qu'une fonction numérique marche avant la livraison"]
    ]
  },
  "x-mitschler": {
    texte: "Peintures Mitschler est une entreprise familiale de Niederbronn-les-Bains, transmise de père en fils depuis 1963. Elle fait de la peinture intérieure et extérieure, de la peinture décorative, des revêtements de murs et de sols, et pose des plafonds tendus.",
    titre: "Ce que j'ai observé",
    points: [
      ["Peinture", "le travail des peintres sur les chantiers"],
      ["Plafonds tendus", "les étapes de la pose"]
    ]
  },

  "f-cnam": {
    texte: "Le Cnam forme des adultes et des alternants à des diplômes reconnus. Sa licence d'informatique est un bac +3 qui couvre les grands domaines du métier. Je la suivrai en alternance à Strasbourg, parcours cybersécurité, à partir de la rentrée 2026, et je cherche l'entreprise qui m'accueillera.",
    titre: "Ce que la formation couvre",
    points: [
      ["Développement", "programmation et conception de logiciels"],
      ["Systèmes et réseaux", "fonctionnement et administration"],
      ["Cybersécurité", "sécurité des systèmes et des réseaux, analyse des menaces"],
      ["Alternance", "des périodes en cours au Cnam et des périodes en entreprise"]
    ]
  },
  "f-bts": {
    texte: "Le BTS Services informatiques aux organisations est un bac +2 en deux ans qui prépare aux métiers de l'informatique en entreprise. L'option SLAM, solutions logicielles et applications métiers, forme au développement : concevoir, coder, tester et maintenir des applications.",
    titre: "Ce que la formation couvre",
    points: [
      ["Support et services informatiques", "gérer un parc, répondre aux incidents, mettre des services à disposition"],
      ["Conception et développement d'applications", "programmation, bases de données et SQL, tests"],
      ["Cybersécurité des services informatiques", "protéger les données et sécuriser les applications"],
      ["Culture et langues", "culture économique, juridique et managériale, mathématiques pour l'informatique, anglais"],
      ["Stages", "un stage par année, et un dossier de réalisations professionnelles pour l'épreuve E5"]
    ],
    liens: [
      { texte: "Stage chez JGSI", url: "#x-jgsi" },
      { texte: "Stage chez TechAlchemy", url: "#x-tech" }
    ]
  },
  "f-mc": {
    texte: "La mention complémentaire Services numériques aux organisations est une année de spécialisation après le bac. Elle forme à aider les entreprises et les administrations à utiliser le numérique au quotidien. Elle s'appelle aujourd'hui certificat de spécialisation.",
    titre: "Ce que la formation couvre",
    points: [
      ["Présence en ligne", "site, réseaux sociaux et e-réputation de l'organisation"],
      ["Services numériques", "bureautique avancée et outils collaboratifs"],
      ["Accompagnement des utilisateurs", "aide à l'usage des applications et sensibilisation à la sécurité"]
    ]
  },
  "f-bac": {
    texte: "Le bac STI2D, sciences et technologies de l'industrie et du développement durable, est un bac technologique tourné vers la conception de produits. La spécialité SIN, systèmes d'information et numérique, porte sur la façon dont l'information est captée, traitée et transmise.",
    titre: "Ce que la formation couvre",
    points: [
      ["Programmation", "programmer des systèmes et des objets connectés"],
      ["Électronique", "capteurs, cartes et circuits"],
      ["Réseaux", "transmission de l'information entre appareils"],
      ["Projet", "un projet technique mené en équipe en terminale"]
    ]
  },
  "f-brevet": {
    texte: "Le diplôme national du brevet valide la fin du collège. Je l'ai obtenu en 2020 au collège Jacques Tati de Mertzwiller.",
    titre: "Ce que la formation couvre",
    points: [
      ["Enseignements du collège", "français, mathématiques, sciences, histoire-géographie et langues"],
      ["Oral", "présentation d'un projet devant un jury"]
    ]
  }
};
