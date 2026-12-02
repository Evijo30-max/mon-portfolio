export const NAV_LINKS = [
  { label: 'À propos', href: '#about', index: '01' },
  { label: 'Compétences', href: '#skills', index: '02' },
  { label: 'Projets', href: '#projects', index: '03' },
  { label: 'Collaborations', href: '#collab', index: '04' },
  { label: 'Parcours', href: '#timeline', index: '05' },
  { label: 'Éducation', href: '#education', index: '06' },
  { label: 'Formations', href: '#certifications', index: '07' },
  { label: 'Contact', href: '#contact', index: '' },
]

export const MARQUEE_WORDS = [
  'RÉSEAUX',
  'TÉLÉCOM',
  'PROTOCOLES',
  'LINUX',
  'PYTHON',
  'DJANGO',
  'REACT',
  'POSTGRESQL',
  'AUTOMATISATION',
  'DOCKER',
  'SÉCURITÉ',
  'WEB',
]

export type SkillNode = {
  id: string
  label: string
  group: 'network' | 'code' | 'systems'
  related: string[]
}

export const SKILLS: SkillNode[] = [
  { id: 'routing', label: 'Routage & commutation', group: 'network', related: ['cisco', 'vlan', 'linux'] },
  { id: 'cisco', label: 'Cisco IOS', group: 'network', related: ['routing', 'vlan'] },
  { id: 'vlan', label: 'VLAN / VPN', group: 'network', related: ['routing', 'cisco', 'security'] },
  { id: 'security', label: 'Sécurité réseau', group: 'network', related: ['vlan', 'linux', 'python'] },
  { id: 'python', label: 'Python', group: 'code', related: ['django', 'api', 'security'] },
  { id: 'django', label: 'Django / DRF', group: 'code', related: ['python', 'api', 'postgresql'] },
  { id: 'js', label: 'JavaScript / TS', group: 'code', related: ['react', 'api', 'node'] },
  { id: 'react', label: 'React / Next.js', group: 'code', related: ['js', 'node'] },
  { id: 'node', label: 'Node.js', group: 'code', related: ['js', 'react', 'api'] },
  { id: 'api', label: 'API REST', group: 'code', related: ['python', 'django', 'js', 'node'] },
  { id: 'postgresql', label: 'PostgreSQL', group: 'systems', related: ['django', 'docker', 'linux'] },
  { id: 'linux', label: 'Linux', group: 'systems', related: ['bash', 'docker', 'security', 'routing'] },
  { id: 'bash', label: 'Bash / Shell', group: 'systems', related: ['linux', 'automation'] },
  { id: 'docker', label: 'Docker', group: 'systems', related: ['linux', 'postgresql'] },
  { id: 'automation', label: 'Automatisation', group: 'systems', related: ['python', 'bash'] },
]

export const TECH_STACK = [
  { cmd: 'show ip route', out: 'Cisco IOS · VLAN · routage · Wireshark' },
  { cmd: 'python3 --version', out: 'Python 3 · Django · Django REST Framework' },
  { cmd: 'node --version', out: 'Node.js · Next.js · TypeScript · React' },
  { cmd: 'ip -br addr', out: 'Debian · Ubuntu Server · WSL2' },
  { cmd: 'docker ps', out: 'Docker · Docker Compose' },
  { cmd: 'git log --oneline', out: 'Git · GitHub' },
  { cmd: 'ls stack/web', out: 'HTML · CSS · JavaScript' },
]

export type ProjectStatus =
  | 'en-developpement'
  | 'en-ligne'
  | 'maquette'
  | 'academique'
  | 'en-conception'

export type Project = {
  id: string
  title: string
  year: string
  category: string
  status: ProjectStatus
  description: string
  tags: string[]
  repo?: string
  demo?: string
}

export const PROJECTS: Project[] = [
  {
    id: 'dailymobile',
    title: 'DailyMobile',
    year: '2026',
    category: 'Boutique & atelier',
    status: 'en-developpement',
    description:
      "Application de boutique et de gestion d'atelier : catalogue de produits, commandes, suivi des réparations et authentification personnalisée. Développée en local, pas encore déployée.",
    tags: ['Python', 'Django', 'DRF', 'PostgreSQL'],
    repo: 'https://github.com/Evijo30-max/dailymobile',
  },
  {
    id: 'mcwallet',
    title: 'McWallet',
    year: '2026',
    category: 'Portefeuille électronique',
    status: 'en-developpement',
    description:
      "Portefeuille multi-devises : un compte par devise, dépôts et retraits validés par un administrateur, conversions atomiques. Back-end Django REST + front-end React, exécuté en local via Docker.",
    tags: ['Django REST', 'React', 'Vite', 'PostgreSQL'],
    repo: 'https://github.com/Evijo30-max/mcwallet',
  },
  {
    id: 'balindi-awards',
    title: 'Balindi Awards',
    year: '2026',
    category: 'Plateforme de vote',
    status: 'en-ligne',
    description:
      "Plateforme de vote en ligne pour l'élection miss/mister de la rencontre familiale Balindi : front statique, API Node/Express et Socket.IO pour les résultats en direct, plus une variante Cloudflare Workers.",
    tags: ['Node.js', 'Express', 'Socket.IO', 'Cloudflare Workers'],
    repo: 'https://github.com/Evijo30-max/balindi-awards',
  },
  {
    id: 'voyage',
    title: 'Voyage',
    year: '2026',
    category: 'Transport interurbain',
    status: 'maquette',
    description:
      "Maquette front-end d'une plateforme de voyage en bus : réservation, suivi de colis, espace agence et tableau de bord. Interface uniquement — aucun back-end ni base de données.",
    tags: ['Next.js', 'TypeScript', 'Tailwind', 'Recharts'],
    repo: 'https://github.com/Evijo30-max/voyage',
  },
]

export const PROJECTS_PLANNED: Project[] = [
  {
    id: 'netpulse',
    title: 'NetPulse',
    year: 'à venir',
    category: 'Supervision réseau',
    status: 'en-conception',
    description:
      "Objectif : cartographier une topologie réseau et suivre l'état des liens en temps réel depuis une interface web.",
    tags: ['Python', 'SNMP', 'React'],
  },
  {
    id: 'tunnelforge',
    title: 'TunnelForge',
    year: 'à venir',
    category: 'Sécurité',
    status: 'en-conception',
    description:
      'Objectif : générer et gérer des tunnels WireGuard, avec rotation des clés et contrôle en ligne de commande.',
    tags: ['WireGuard', 'Go', 'Linux'],
  },
  {
    id: 'meshsense',
    title: 'MeshSense',
    year: 'à venir',
    category: 'IoT / Edge',
    status: 'en-conception',
    description:
      'Objectif : remonter la télémétrie de capteurs répartis sur un réseau maillé vers un tableau de bord.',
    tags: ['Raspberry Pi', 'MQTT', 'Python'],
  },
  {
    id: 'gridboard',
    title: 'GridBoard',
    year: 'à venir',
    category: 'Web App',
    status: 'en-conception',
    description:
      'Objectif : tableau de bord analytique modulaire, avec widgets temps réel et thème terminal.',
    tags: ['Next.js', 'TypeScript', 'PostgreSQL'],
  },
  {
    id: 'netcli',
    title: 'netcli',
    year: 'à venir',
    category: 'Outil dev',
    status: 'en-conception',
    description:
      "Objectif : CLI d'automatisation réseau — audit de configuration, sauvegarde et déploiement sur plusieurs équipements.",
    tags: ['Python', 'Netmiko', 'Click'],
  },
  {
    id: 'homelab',
    title: 'HomeLab',
    year: 'à venir',
    category: 'Infrastructure',
    status: 'en-conception',
    description:
      "Objectif : documenter un lab personnel — virtualisation, DNS auto-hébergé, supervision et déploiement automatisé.",
    tags: ['Proxmox', 'Docker', 'Ansible'],
  },
]

export type Collab = {
  id: string
  title: string
  year: string
  category: string
  description: string
  tags: string[]
  context: string
}

export const COLLAB: Collab[] = [
  {
    id: 'carburflow',
    title: 'Carburflow',
    year: '2026',
    category: 'Supervision du carburant',
    context: 'Stage CAMTEL',
    description:
      "Outil de suivi de la consommation de carburant par site, avec consolidation des relevés et visualisation de l'évolution.",
    tags: ['Python', 'Docker', 'React', 'PostgreSQL'],
  },
  {
    id: 'gbl',
    title: 'GBLrecover',
    year: '2026',
    category: 'Recouvrement des créances',
    context: 'Stage CAMTEL',
    description:
      "Outil de gestion des créances : suivi des portefeuilles, relances et tableau de bord d'audit.",
    tags: ['FastAPI', 'PostgreSQL', 'Docker'],
  },
  {
    id: 'clubinfo',
    title: 'ClubInfo',
    year: '2026',
    category: 'Site vitrine',
    context: "Club Informatique SUP'PTIC",
    description:
      "Site vitrine du club informatique de SUP'PTIC, réalisé en équipe.",
    tags: ['TypeScript', 'Supabase', 'Vercel'],
  },
]

export type TimelineItem = {
  year: string
  title: string
  place: string
  text: string
}

// Expériences uniquement : la scolarité est dans EDUCATION, les certifications dans CERTS.
export const TIMELINE: TimelineItem[] = [
  {
    year: '2026',
    title: 'Stage — Ingénierie réseau',
    place: 'Cameroon Telecommunications (CAMTEL)',
    text:
      "Conception et développement d'une plateforme web d'optimisation des ressources énergétiques et d'un outil de recouvrement des créances.",
  },
  {
    year: '2025',
    title: 'Stage — Mécanique',
    place: 'Mbaho Automobile SARL',
    text: 'Mécanique de base en atelier.',
  },
  {
    year: '2023',
    title: 'Projet associatif — Admin réseau',
    place: 'Association étudiante',
    text: 'Gestion du réseau et des serveurs, mise en place du monitoring.',
  },
  {
    year: '2022',
    title: 'Premiers pas — Développement',
    place: 'Autodidacte',
    text: "Découverte de Python et du web, premiers scripts d'automatisation.",
  },
  {
    year: '2017',
    title: 'Repère personnel',
    place: 'Cameroun',
    text: 'Décès de ma mère.',
  },
  {
    year: '2007',
    title: 'Naissance',
    place: 'Cameroun',
    text: 'Naissance au Cameroun.',
  },
]

export type EducationItem = {
  school: string
  degree: string
  period: string
  detail: string
}

export const EDUCATION: EducationItem[] = [
  {
    school:
      "École nationale supérieure des postes, des télécommunications et des technologies de l'information et de la communication — SUP'PTIC",
    degree: "Cycle ingénieur des travaux des télécommunications — « Informatique des Réseaux »",
    period: '2024 — en cours',
    detail: 'Réseaux, systèmes, protocoles, traitement du signal et développement logiciel.',
  },
  {
    school: "Lycée classique d'Abong-Mbang",
    degree: 'Baccalauréat C — Mathématiques, sciences physiques',
    period: '2024',
    detail: 'Série scientifique.',
  },
  {
    school: "Lycée classique d'Abong-Mbang",
    degree: 'Probatoire C — Mathématiques, sciences physiques',
    period: '2023',
    detail: 'Série scientifique.',
  },
  {
    school: "Lycée classique d'Abong-Mbang",
    degree: 'BEPC — Chinois, latin',
    period: '2021',
    detail: "Brevet d'études du premier cycle, avec chinois et latin en langues vivantes.",
  },
  {
    school: 'Complexe Scolaire International Privé Laïc Bilingue « Les Coccinelles »',
    degree: "CEP — Certificat d'études primaires",
    period: '2017 (à confirmer)',
    detail: 'Fin du cycle primaire.',
  },
]

// Relevé le 2 décembre 2026 sur github.com/Evijo30-max (8 dépôts publics, 5 étoiles).
export const GITHUB_STATS = [
  { label: 'Dépôts publics', value: 8 },
  { label: 'Étoiles reçues', value: 5 },
]

export const GITHUB_PROFILE = 'https://github.com/Evijo30-max'

export const SERVICES = [
  {
    id: '01',
    title: 'Architecture réseau',
    text: "Conception, segmentation et sécurisation d'infrastructures réseau.",
    points: ['Topologie & routage', 'VLAN / VPN', 'Supervision', 'Documentation'],
  },
  {
    id: '02',
    title: 'Développement web',
    text: 'Applications web et API, du front-end au back-end.',
    points: ['Next.js / React', 'Django / API REST', 'Interfaces temps réel', 'Performance'],
  },
  {
    id: '03',
    title: "Systèmes & automatisation",
    text: 'Administration Linux et automatisation des tâches et des déploiements.',
    points: ['Linux / Docker', 'Scripts Python & Bash', 'Git / CI', 'Monitoring'],
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Rigoureux et curieux, il comprend et assimile vite le problème et propose un correctif viable. Rare et précieux.',
    author: 'NGAHIBI ABBE Alain Didier',
    role: 'Tuteur de stage & ingénieur de conception des télécommunications',
  },
  {
    quote:
      "Une capacité d'automatisation impressionnante. Il transforme les corvées en scripts élégants.",
    author: 'NJIMONGBA Abdoul Rahim',
    role: "Chef de projet — Club Informatique SUP'PTIC",
  },
  {
    quote: 'Autonome, méthodique et toujours prêt à creuser un protocole jusqu’au bout.',
    author: 'M. SASSA Therence',
    role: "Enseignant SUP'PTIC",
  },
  {
    quote:
      'Persévérant et rigoureux : il va au bout des choses et ne lâche rien lorsqu’il croit tenir une piste.',
    author: 'Mlle NJANTOU MBAHO Marie Juliette',
    role: 'Conseillère & actionnaire « QG Bar »',
  },
  {
    quote: 'Attentif, toujours prêt à apprendre.',
    author: 'M. MBAHO Lezin Gilbert',
    role: 'PDG Mbaho Automobile',
  },
]

// Statuts à confirmer : aucune certification obtenue à ce jour (voir AUDIT.md, Q13).
export const CERTS = [
  { name: 'CCNA — Datacom', org: 'Cisco', status: 'À confirmer' },
  { name: 'CCNA — WLAN', org: 'Cisco', status: 'À confirmer' },
  { name: 'Linux Essentials', org: 'LPI', status: 'À confirmer' },
  { name: 'Network+', org: 'CompTIA', status: 'À confirmer' },
  { name: 'Python (PCAP)', org: 'OpenEDG', status: 'À confirmer' },
  { name: 'AWS Cloud', org: 'Amazon', status: 'À confirmer' },
  { name: 'Security+', org: 'CompTIA', status: 'À confirmer' },
]

export const SOCIALS = [
  { label: 'GitHub', href: 'https://github.com/Evijo30-max' },
  { label: 'Email', href: 'mailto:evijoevijo371@gmail.com' },
]
