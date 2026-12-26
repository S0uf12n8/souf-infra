// translations/fr.ts: French dictionary — mirror of en.ts. Structure must be
// identical so `dictionaries[locale]` stays typed against the English shape.
// Technical terms (React Native, Docker, CI/CD, ...) are deliberately left in
// their original form; proper nouns and institution names are untouched.

import type { Dictionary } from './en';

const fr: Dictionary = {
  // ---------- document / meta ----------
  siteTitle: 'Soufiane Oulkadi · Portfolio DevOps',
  siteDescription:
    "Soufiane Oulkadi, étudiant en informatique avec un parcours Systèmes & Réseaux, en route vers DevOps/DevSecOps. Projets de lab, inventaire de la stack et contact.",
  ogLocale: 'fr_FR',

  // ---------- nav ----------
  nav: {
    about: 'Système',
    lab: 'Lab',
    stack: 'Stack',
    comms: 'Comms',
  },
  langSwitcherLabel: 'Langue',

  // ---------- hero ----------
  hero: {
    terminalTitle: 'souf@infra:~',
    boot: [
      '$ ssh souf@infra',
      'Connexion...',
      'Authentifié en tant que S0uf12n8',
      '> whoami',
      'Soufiane Oulkadi : étudiant en informatique, parcours technicien Systèmes & Réseaux, vers DevOps/DevSecOps.',
      '> status',
      'Licence GI dernière année · Faculté de Taroudant, Maroc',
    ],
    bootDim: [1, 2],
    bootPrompt: [0, 3, 5],
    viewProfile: '[ Voir le profil ]',
    contact: '[ Contact ]',
    vizHead: '// INFRA TOPOLOGY',
  },

  // ---------- profile ----------
  profile: {
    label: '// PROFIL',
    terminalTitle: 'souf@infra: ~/profil',
    downloadCV: '[ Télécharger le CV ]',
    viewProfile: '[ Voir le profil ]',
    tabs: { about: 'À propos', experience: 'Expérience', education: 'Formation' },
    tabRailAria: 'Sections du profil',
    whoami: {
      systemStatus: 'System_Status:',
      active: 'Actif',
      base: 'Base:',
      baseVal: 'Taroudant, Maroc',
      background: 'Background:',
      backgroundVal: 'Bac+2 DTS Systèmes & Réseaux (ISTA Taroudant) → technicien Systèmes & Réseaux, Casablanca → Licence GI, dernière année',
      currentFocus: 'Current_Focus:',
      currentFocusVal: '[ Docker, Docker Compose, Kubernetes (k3s), CI/CD (GitHub Actions), observabilité Prometheus/Grafana ]',
      target: 'Target:',
      targetVal: 'Ingénierie d\'infrastructure',
    },
    contextKicker: '// contexte',
    bio: 'J\'ai travaillé comme technicien systèmes et réseaux dans une entreprise de réseaux à Casablanca. Le temps d\'apprendre que les problèmes intéressants vivent en amont du matériel, dans les pipelines et l\'infrastructure qui rendent les déploiements reproductibles et les pannes observables. DevOps, c\'est là où ce parcours rencontre la théorie informatique que je termine aujourd\'hui.',
    cvTitle: 'Ouvrir le CV (PDF)',
  },

  // experience timeline
  experience: {
    dewebKicker: 'réseaux & voip',
    dewebTitle: 'DEWEB Technology',
    dewebMeta: 'Casablanca, Maroc · sur site',
    dewebSub1Title: 'Technicien Réseaux & IT',
    fullTime: 'temps plein',
    dewebSub1Period: 'Nov 2025 – Jan 2026',
    dewebSub1Points: [
      'Configuration et administration de switchs Cisco de niveau 2 : VLANs, adressage IP et règles de commutation',
      'Gestion de la téléphonie IP sur Avaya IP Office : comptes SIP, postes et dépannage',
      'Traitement des incidents dans GLPI pour un grand compte, de l\'analyse à la résolution ou à l\'escalade',
      'Documentation du réseau d\'une usine, avec schémas et procédures',
    ],
    dewebSub1Skills: ['Cisco', 'Avaya', 'GLPI', 'VoIP', 'Windows Server'],
    dewebSub2Title: 'Stagiaire Infra IT & Support',
    intern: 'stage',
    dewebSub2Period: 'Sep 2025 – Nov 2025',
    dewebSub2Points: [
      'Participation à la configuration de dispositifs réseau, aux VLANs de base et aux adressages IP',
      'Support au déploiement de systèmes de vidéosurveillance, aux paramètres NVR et à la configuration du contrôle d\'accès',
    ],
    accessKicker: 'cctv & réseaux',
    accessTitle: 'Access Point IT',
    accessMeta: 'Taroudant, Souss-Massa, Maroc · sur site',
    accessSubTitle: 'Stagiaire',
    accessPeriod: 'Fév 2023 – Mar 2023',
    accessPoints: [
      'Assistance à la configuration des périphériques réseau, bornes Wi-Fi et dépannage',
      'Participation à l\'installation et la maintenance des systèmes CCTV et des serveurs de sécurité',
    ],
    accessSkills: ['Réseau', 'Câblage'],
  },

  // education timeline
  education: {
    techKicker: 'ofppt · ntic',
    techTitle: 'Technicien Spécialisé, Infrastructure Digitale / Administration Réseaux et Systèmes',
    techMeta: 'Institut Spécialisé de Technologie Appliquée NTIC (OFPPT) · 2021–2023',
    deugKicker: 'deug',
    deugTitle: 'DEUG, Informatique',
    deugMeta: 'Université Ibn Zohr · 2023–2026',
    deugNote: 'Fondations sur deux ans : algorithmique, Python, C, programmation orientée objet',
    licenceKicker: 'licence · dernière année',
    licenceTitle: 'Licence, Informatique',
    licenceMeta: 'Université Ibn Zohr · 2023–2027 (dernière année)',
  },

  // ---------- lab ----------
  lab: { label: '// LAB / PROJETS', expandHint: 'détails →' },

  projectDetail: {
    closeAria: 'Fermer le panneau de détails',
    dialogAria: 'Détails du projet',
    github: 'GitHub →',
    link: 'Lien →',
    noPublicLink: 'pas de lien public',
  },

  projects: {
    acomedMobile: {
      description:
        "L'application mobile d'une plateforme d'inspection des établissements de santé, un projet de fin d'études en équipe. Les inspecteurs travaillent souvent sans réseau : charger une grille, y répondre et prendre des photos fonctionne donc hors ligne. Les réponses attendent dans une file sans doublons, puis se synchronisent à la demande avec le serveur, où la version la plus récente l'emporte.",
    },
    tlxApi: {
      description:
        "La partie serveur d'un outil de transport routier : missions, véhicules et chauffeurs, avec des droits d'accès décidés sur le serveur et non sur chaque PC. Si deux personnes réservent le même camion au même moment, une seule réussit. Cinq rôles, verrouillage des comptes et journal d'audit ; sauvegardes chiffrées quotidiennes ; et un pipeline qui teste sur un vrai MySQL, recherche les secrets et les vulnérabilités, et restaure une sauvegarde à chaque build. Écrite seul, après l'application de bureau réalisée en équipe dont elle s'inspire.",
    },
    tlx: {
      description:
        "Une application de bureau pour une petite entreprise de transport routier : missions, affectation des véhicules et des chauffeurs, facturation, RH et espace chauffeur. Elle refuse les affectations qui se chevauchent et relie chaque mission livrée à sa facture. Réalisée à six dans le cadre d'un projet universitaire ; j'ai piloté le projet GitHub et travaillé sur l'administration, le tableau de bord et les utilisateurs.",
    },
    ouat: {
      description:
        "Une application web hors ligne pour gérer une association d'eau : adhérents, relevés de compteurs, factures, paiements et rapports, en français et en arabe. Elle se lance d'un double-clic sous Windows, sans rien installer, et garde ses données sur l'ordinateur.",
    },
    homelab: {
      description:
        "Des serveurs sur Oracle Cloud, gérés en Infrastructure as Code. La contrainte directrice : si ce n'est pas dans Git, ça n'existe pas. Ansible automatise le durcissement Linux (authentification SSH par clé, UFW, Fail2Ban, mises à jour de sécurité automatiques) et les services Docker. GitHub Actions vérifie les playbooks, construit l'image et déploie le commit exact. Kubernetes et Argo CD sont en cours ; l'observabilité viendra ensuite.",
    },
    rpg: {
      description:
        "Un RPG au tour par tour dans le terminal, réalisé en équipe pour notre cours de POO : trois classes de héros, des effets de statut, un inventaire et un boss final, sur une hiérarchie de classes claire en C++17. J'ai aussi mis en place la structure du dépôt et le travail par branches de l'équipe.",
    },
  },

  // ---------- stack ----------
  stack: {
    label: '// STACK / INVENTAIRE',
    revealKicker: '> usage',
    note: 'cliquez sur une carte outil pour son usage dans un projet Lab · survolez pour suspendre, glissez pour parcourir',
  },

  // stack tool briefs
  stackBriefs: {
    java: 'L\'API TransLogix, et l\'application de bureau qui l\'a précédée.',
    python: 'Backend Flask de l\'application hors ligne de l\'association d\'eau.',
    typescript: 'Sécurité de typage sur les écrans et les services de sync de l\'app.',
    reactNative: 'Framework principal pour l\'UI d\'audit offline-first.',
    expo: 'Outillage de build et API périphériques (caméra, stockage).',
    javascript: "Écrans React de l'application hors ligne de l'association d'eau.",
    htmlcss: "Mise en page et styles, pour les écrans en français et en arabe.",
    docker: 'Conteneurisation des services sur les nœuds du homelab.',
    compose: 'Orchestration multi-conteneurs, automatisée via Ansible.',
    ansible: 'Durcissement Linux et playbooks de provisionnement d\'infra.',
    cpp: 'Moteur de combat POO ; a aussi mis en place la structure du repo et le workflow de l\'équipe.',
  },

  // ---------- comms ----------
  comms: {
    label: '// COMMS / CONTACT',
    reachOut: 'Contactez-moi via :',
    orSend: 'Ou envoyez un message :',
    formName: 'nom_',
    formEmail: 'email_',
    formMessage: 'message_',
    send: '[ envoyer ]',
  },

  // ---------- footer ----------
  footer: {
    built: '© 2026 Soufiane Oulkadi · construit avec Astro',
    lastDeployed: 'dernier déploiement :',
  },

  // ---------- 404 ----------
  notFound: {
    ariaLabel: 'Retour à l\'accueil',
    returnIndex: '[ retour à l\'index ]',
    curlCmd: '$ curl --request GET /this-page',
    curlErr: 'curl: (22) The requested URL returned error: 404',
    connRefused: 'route introuvable · connexion refusée',
    diagnostics: '> diagnostics',
    offMap: '→ vous êtes hors-carte ou le lien est obsolète.',
    knownRoutes: '→ toutes les routes connues vivent sur l\'index.',
  },

  // ---------- sound toggle ----------
  sound: {
    ariaOff: 'sfx: off, activer les sons UI',
    ariaOn: 'sfx: on, couper les sons UI',
    titleOff: 'Sons UI : off',
    titleOn: 'Sons UI : on',
    label: 'sfx:',
  },
};

export default fr;