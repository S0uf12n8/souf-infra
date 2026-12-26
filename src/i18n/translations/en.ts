// translations/en.ts: English dictionary. Single source of truth for all
// static UI copy (nav, sections, hero boot sequence, profile, stack, comms,
// footer, 404). Keeping this in one file means a future edit touches here and
// en only — never the components.

const en = {
  // ---------- document / meta ----------
  siteTitle: 'Soufiane Oulkadi · DevOps Portfolio',
  siteDescription:
    "Soufiane Oulkadi, CS student with a Systems & Network background building toward DevOps/DevSecOps. Lab projects, stack inventory, and contact.",
  ogLocale: 'en_US',

  // ---------- nav ----------
  nav: {
    about: 'System',
    lab: 'Lab',
    stack: 'Stack',
    comms: 'Comms',
  },
  langSwitcherLabel: 'Language',

  // ---------- hero ----------
  hero: {
    terminalTitle: 'souf@infra:~',
    boot: [
      '$ ssh souf@infra',
      'Connecting...',
      'Authenticated as S0uf12n8',
      '> whoami',
      'Soufiane Oulkadi: CS student with a Systems & Network technician background, building toward DevOps/DevSecOps.',
      '> status',
      'Final-year Licence GI · Faculty of Taroudant, Morocco',
    ],
    bootDim: [1, 2],
    bootPrompt: [0, 3, 5],
    viewProfile: '[ View Profile ]',
    contact: '[ Contact ]',
    vizHead: '// INFRA TOPOLOGY',
  },

  // ---------- profile ----------
  profile: {
    label: '// PROFILE',
    terminalTitle: 'souf@infra: ~/profile',
    downloadCV: '[ Download CV ]',
    viewProfile: '[ View Profile ]',
    tabs: { about: 'About', experience: 'Experience', education: 'Education' },
    tabRailAria: 'Profile sections',
    whoami: {
      systemStatus: 'System_Status:',
      active: 'Active',
      base: 'Base:',
      baseVal: 'Taroudant, Morocco',
      background: 'Background:',
      backgroundVal: 'Bac+2 DTS Systems & Network (ISTA Taroudant) → Systems & Network technician, Casablanca → Licence GI, final year',
      currentFocus: 'Current_Focus:',
      currentFocusVal: '[ Docker, Docker Compose, Kubernetes (k3s), CI/CD (GitHub Actions), Prometheus/Grafana observability ]',
      target: 'Target:',
      targetVal: 'Infrastructure engineering',
    },
    contextKicker: '// context',
    bio: 'Worked as a systems & network technician at a networking enterprise in Casablanca. It was enough time to learn that the interesting problems live upstream of the hardware, in the pipelines and infrastructure that make deployments repeatable and failures observable. DevOps is where that background meets the CS theory I\'m finishing now.',
    cvTitle: 'Open the CV (PDF)',
  },

  // experience timeline
  experience: {
    dewebKicker: 'networking & voip',
    dewebTitle: 'DEWEB Technology',
    dewebMeta: 'Casablanca, Morocco · on-site',
    dewebSub1Title: 'Network & IT Technician',
    fullTime: 'full-time',
    dewebSub1Period: 'Nov 2025 – Jan 2026',
    dewebSub1Points: [
      'Configured and administered Cisco Layer 2 switches: VLANs, IP addressing and switching policies',
      'Managed IP telephony on Avaya IP Office: SIP accounts, extensions and troubleshooting',
      'Handled incidents in GLPI for a large enterprise client, from analysis to resolution or escalation',
      'Documented the network of an industrial factory, with diagrams and procedures',
    ],
    dewebSub1Skills: ['Cisco', 'Avaya', 'GLPI', 'VoIP', 'Windows Server'],
    dewebSub2Title: 'IT Infrastructure & Support Intern',
    intern: 'intern',
    dewebSub2Period: 'Sep 2025 – Nov 2025',
    dewebSub2Points: [
      'Assisted in configuring network devices, basic VLAN setup, and IP assignments',
      'Supported deployment of surveillance systems, NVR settings, and access control configurations',
    ],
    accessKicker: 'cctv & networking',
    accessTitle: 'Access Point IT',
    accessMeta: 'Taroudant, Souss-Massa, Morocco · on-site',
    accessSubTitle: 'Internship Trainee',
    accessPeriod: 'Feb 2023 – Mar 2023',
    accessPoints: [
      'Assisted with network device configuration, Wi-Fi setup, and troubleshooting',
      'Participated in installation and maintenance of CCTV systems and security servers',
    ],
    accessSkills: ['Networking', 'Cabling'],
  },

  // education timeline
  education: {
    techKicker: 'ofppt · ntic',
    techTitle: 'Specialized Technician, Digital Infrastructure / Network and System Administration',
    techMeta: 'Specialized Institute of Applied Technology NTIC (OFPPT) · 2021–2023',
    deugKicker: 'deug',
    deugTitle: 'DEUG, Computer Science',
    deugMeta: 'Université Ibn Zohr · 2023–2026',
    deugNote: 'Two-year foundation: algorithmics, Python, C, object-oriented programming',
    licenceKicker: 'licence · final year',
    licenceTitle: 'Licence, Computer Science',
    licenceMeta: 'Université Ibn Zohr · 2023–2027 (final year)',
  },

  // ---------- lab ----------
  lab: { label: '// LAB / PROJECTS', expandHint: 'details →' },

  projectDetail: {
    closeAria: 'Close detail panel',
    dialogAria: 'Project details',
    github: 'GitHub →',
    link: 'Link →',
    noPublicLink: 'no public link',
  },

  projects: {
    acomedMobile: {
      description:
        "The mobile app for a healthcare inspection platform, a final-year team project. Inspectors often work where there is no network, so loading a checklist, answering it and taking photos all work offline. Answers wait in a queue that removes duplicates, then sync to the server on demand, where the most recent version wins.",
    },
    tlxApi: {
      description:
        "The server side of a road-freight tool: missions, vehicles and drivers, with access decided on the server instead of on each PC. If two people book the same truck at the same moment, only one succeeds. Five roles, account lockout and an audit log; daily encrypted backups; and a pipeline that tests on a real MySQL, scans for secrets and vulnerabilities, and restores a backup on every build. Written alone, after the team desktop app it is based on.",
    },
    tlx: {
      description:
        "A desktop application for a small road-freight company: missions, vehicle and driver assignment, invoicing, HR and a driver workspace. It refuses overlapping assignments and links every delivered mission to its invoice. Built by a team of six as a university project; I led the GitHub project and worked on administration, the dashboard and users.",
    },
    ouat: {
      description:
        "An offline web app that runs a water association: members, meter readings, bills, payments and reports, in French and Arabic. It starts with a double-click on Windows, with nothing to install, and keeps its data on the computer.",
    },
    homelab: {
      description:
        "Servers on Oracle Cloud, managed as Infrastructure as Code. The guiding constraint: if it's not in Git, it doesn't exist. Ansible automates the Linux hardening (SSH key auth, UFW, Fail2Ban, automatic security updates) and the Docker services. GitHub Actions checks the playbooks, builds the image and deploys the exact commit. Kubernetes and Argo CD are in progress; observability comes next.",
    },
    rpg: {
      description:
        "A turn-based RPG for the terminal, built by a team for our OOP course: three hero classes, status effects, an inventory and a final boss, on a clear class hierarchy in C++17. I also set up the repository structure and the branch workflow the team used.",
    },
  },

  // ---------- stack ----------
  stack: {
    label: '// STACK / INVENTORY',
    revealKicker: "> how it's used",
    note: 'click a tool card for how it maps into a Lab project · hover to pause, drag to browse',
  },

  // stack tool briefs
  stackBriefs: {
    java: 'The TransLogix API, and the desktop app before it.',
    python: 'Flask backend of the offline water association app.',
    typescript: "Type safety across the app's screens and sync services.",
    reactNative: 'Core framework for the offline-first audit UI.',
    expo: 'Build tooling and device APIs (camera, storage).',
    javascript: "React screens of the offline water association app.",
    htmlcss: "Layout and styling, for both French and Arabic screens.",
    docker: 'Containerizing services on the homelab nodes.',
    compose: 'Multi-container orchestration, automated via Ansible.',
    ansible: 'Linux hardening and infrastructure provisioning playbooks.',
    cpp: "OOP combat engine; also set up the team's repo structure and workflow.",
  },

  // ---------- comms ----------
  comms: {
    label: '// COMMS / CONTACT',
    reachOut: 'Reach out via:',
    orSend: 'Or send a message:',
    formName: 'name_',
    formEmail: 'email_',
    formMessage: 'message_',
    send: '[ send ]',
  },

  // ---------- footer ----------
  footer: {
    built: '© 2026 Soufiane Oulkadi · built with Astro',
    lastDeployed: 'last deployed:',
  },

  // ---------- 404 ----------
  notFound: {
    ariaLabel: 'Return to home',
    returnIndex: '[ return to index ]',
    curlCmd: '$ curl --request GET /this-page',
    curlErr: 'curl: (22) The requested URL returned error: 404',
    connRefused: 'route not found · connection refused',
    diagnostics: '> diagnostics',
    offMap: "→ you're either off-map or the link is stale.",
    knownRoutes: '→ all known routes live on the index.',
  },

  // ---------- sound toggle ----------
  sound: {
    ariaOff: 'sfx: off, enable UI sounds',
    ariaOn: 'sfx: on, mute UI sounds',
    titleOff: 'UI sounds: off',
    titleOn: 'UI sounds: on',
    label: 'sfx:',
  },
} as const;

export type Dictionary = typeof en;
export default en;