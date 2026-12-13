/**
 * Éléments fixes du site (structure). Tout le contenu modifiable
 * (textes, projets, réseaux sociaux, parcours…) est dans content/portfolio.json
 * et se gère depuis /admin.
 */

export type { Project, ProjectStatus, Social } from './content-types'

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

export const GITHUB_PROFILE = 'https://github.com/Evijo30-max'

/** Valeurs affichées seulement si l'API GitHub ne répond pas. */
export const GITHUB_STATS = [
  { label: 'Dépôts publics', value: 14 },
  { label: 'Étoiles reçues', value: 5 },
]
