/**
 * Forme du contenu éditable du portfolio (content/portfolio.json).
 * Tout ce qui est ici se modifie depuis /admin.
 */

export type ProjectStatus =
  | 'en-developpement'
  | 'en-ligne'
  | 'maquette'
  | 'academique'
  | 'prive'
  | 'en-conception'

export const PROJECT_STATUS_LABEL: Record<ProjectStatus, string> = {
  'en-developpement': 'En développement',
  'en-ligne': 'En ligne',
  maquette: 'Maquette front-end',
  academique: 'Travail académique',
  prive: 'Dépôt privé',
  'en-conception': 'En conception',
}

export type Project = {
  id: string
  title: string
  year: string
  category: string
  status: ProjectStatus
  description: string
  tags: string[]
  /** Photo / capture d'écran du projet */
  image?: string
  repo?: string
  demo?: string
  /** Lien de téléchargement de l'APK Android */
  apk?: string
  /** Masquer ce projet sur le site sans le supprimer */
  hidden?: boolean
}

export type Heading = { label: string; title: string }

export type Profile = {
  name: string
  shortName: string
  role: string
  heroBadge: string
  tagline: string
  location: string
  availability: string
  portrait: string
  portraitCaption: string
  /** [[texte]] = vert, {{texte}} = orange */
  aboutLead: string
  aboutText: string
  aboutStats: { value: string; label: string }[]
  email: string
  cv: string
  footerOwner: string
  footerTag: string
  certificationsNote: string
}

export type Social = { label: string; href: string }

export type Collab = {
  id: string
  title: string
  year: string
  category: string
  description: string
  tags: string[]
  context: string
  repo: string
  owner: string
}

export type TimelineItem = { year: string; title: string; place: string; text: string }

export type EducationItem = { school: string; degree: string; period: string; detail: string }

export type Cert = { name: string; org: string; status: string; link?: string }

export type Service = { title: string; text: string; points: string[] }

export type Testimonial = { quote: string; author: string; role: string }

export type SkillNode = {
  id: string
  label: string
  group: 'network' | 'code' | 'systems'
  related: string[]
}

export type TechLine = { cmd: string; out: string }

export type HeadingKey =
  | 'about'
  | 'skills'
  | 'projects'
  | 'planned'
  | 'collab'
  | 'timeline'
  | 'education'
  | 'certifications'
  | 'services'

export type PortfolioContent = {
  profile: Profile
  headings: Record<HeadingKey, Heading>
  socials: Social[]
  projects: Project[]
  plannedProjects: Project[]
  collab: Collab[]
  timeline: TimelineItem[]
  education: EducationItem[]
  certifications: Cert[]
  services: Service[]
  testimonials: Testimonial[]
  skills: SkillNode[]
  techStack: TechLine[]
  marquee: string[]
}
