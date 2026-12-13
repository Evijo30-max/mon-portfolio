/**
 * Synchronisation automatique du portfolio avec GitHub.
 *
 * Le site lit la liste des dépôts publics de GITHUB_USER via l'API GitHub
 * (côté serveur uniquement) et la fusionne avec les fiches gérées dans /admin
 * (content/portfolio.json) :
 *
 *  - un dépôt qui a une fiche dans PROJECTS / PROJECTS_PLANNED garde son texte
 *    en français, mais récupère les infos vivantes (étoiles, date de mise à jour,
 *    URL du site si le champ « Website » du dépôt est rempli) ;
 *  - un nouveau dépôt sans fiche apparaît automatiquement, avec la description,
 *    les topics et le langage renseignés sur GitHub ;
 *  - un dépôt supprimé ou passé en privé disparaît du portfolio ;
 *  - les fiches sans dépôt (ex. projet privé) restent affichées.
 *
 * Contrôle depuis GitHub, avec les « topics » du dépôt :
 *  - portfolio-hide       → le dépôt n'apparaît pas sur le portfolio
 *  - en-conception        → rangé dans « En conception »
 *  - en-ligne, maquette, academique, en-developpement → statut affiché
 *
 * Fréquence : la page est régénérée au plus toutes les REVALIDATE_SECONDS,
 * ou immédiatement via le webhook app/api/github-webhook/route.ts.
 * Si l'API GitHub est indisponible, seules les fiches de /admin sont affichées.
 */

import { GITHUB_STATS } from './data'
import type { PortfolioContent, Project, ProjectStatus } from './content-types'

export const GITHUB_USER = 'Evijo30-max'

/** Durée de cache des appels GitHub, en secondes (1 h). */
export const REVALIDATE_SECONDS = 3600

/** Dépôts jamais affichés comme projets. */
const EXCLUDED_REPOS = new Set(['mon-portfolio', GITHUB_USER.toLowerCase()])

const STATUS_TOPICS: ProjectStatus[] = [
  'en-ligne',
  'en-developpement',
  'maquette',
  'academique',
  'en-conception',
]
const CONTROL_TOPICS = new Set<string>(['portfolio-hide', ...STATUS_TOPICS])

type GithubRepo = {
  name: string
  html_url: string
  description: string | null
  homepage: string | null
  language: string | null
  topics?: string[]
  stargazers_count: number
  fork: boolean
  archived: boolean
  private: boolean
  created_at: string
  pushed_at: string
}

type GithubUser = {
  public_repos: number
  followers: number
}

export type LiveProject = Project & {
  stars?: number
  updatedAt?: string
}

export type GithubStat = { label: string; value: number }

export type PortfolioData = {
  projects: LiveProject[]
  planned: LiveProject[]
  stats: GithubStat[]
  /** Date ISO de la dernière synchro réussie, null si on affiche les données statiques. */
  syncedAt: string | null
}

async function githubFetch<T>(path: string): Promise<T> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-evijo30-max',
  }
  // Optionnel mais recommandé sur Vercel : évite la limite de 60 requêtes/h.
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  }

  const res = await fetch(`${process.env.GITHUB_API_URL || 'https://api.github.com'}${path}`, {
    headers,
    next: { revalidate: REVALIDATE_SECONDS, tags: ['github'] },
  })
  if (!res.ok) {
    throw new Error(`GitHub API ${path} → ${res.status}`)
  }
  return res.json() as Promise<T>
}

function repoKey(url?: string): string | null {
  if (!url) return null
  const match = url.match(/github\.com\/[^/]+\/([^/#?]+)/i)
  return match ? match[1].toLowerCase() : null
}

function prettifyName(name: string): string {
  return name
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
}

function statusFromTopics(topics: string[]): ProjectStatus | null {
  return STATUS_TOPICS.find((s) => topics.includes(s)) ?? null
}

function cleanHomepage(homepage: string | null): string | undefined {
  if (!homepage) return undefined
  const url = homepage.trim()
  if (!url) return undefined
  return /^https?:\/\//i.test(url) ? url : `https://${url}`
}

function fromRepo(repo: GithubRepo): LiveProject {
  const topics = repo.topics ?? []
  const demo = cleanHomepage(repo.homepage)
  const tags = topics.filter((t) => !CONTROL_TOPICS.has(t))
  if (tags.length === 0 && repo.language) tags.push(repo.language)

  return {
    id: repo.name.toLowerCase(),
    title: prettifyName(repo.name),
    year: repo.created_at.slice(0, 4),
    category: repo.language ?? 'Projet',
    status: statusFromTopics(topics) ?? (demo ? 'en-ligne' : 'en-developpement'),
    description: repo.description?.trim() || 'Description à venir — voir le dépôt GitHub.',
    tags,
    repo: repo.html_url,
    demo,
    stars: repo.stargazers_count,
    updatedAt: repo.pushed_at,
  }
}

function merge(curated: Project, repo: GithubRepo): LiveProject {
  const topicStatus = statusFromTopics(repo.topics ?? [])
  return {
    ...curated,
    // Un topic de statut posé sur GitHub prend le dessus sur la fiche.
    status: topicStatus ?? curated.status,
    repo: repo.html_url,
    demo: curated.demo || cleanHomepage(repo.homepage),
    stars: repo.stargazers_count,
    updatedAt: repo.pushed_at,
  }
}

const byRecentActivity = (a: LiveProject, b: LiveProject) =>
  (b.updatedAt ?? '').localeCompare(a.updatedAt ?? '')

const visible = (p: Project) => !p.hidden

function staticData(content: PortfolioContent): PortfolioData {
  return {
    projects: content.projects.filter(visible),
    planned: content.plannedProjects.filter(visible),
    stats: GITHUB_STATS,
    syncedAt: null,
  }
}

export async function getPortfolioData(content: PortfolioContent): Promise<PortfolioData> {
  const PROJECTS = content.projects
  const PROJECTS_PLANNED = content.plannedProjects
  try {
    const [repos, user] = await Promise.all([
      githubFetch<GithubRepo[]>(`/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`),
      githubFetch<GithubUser>(`/users/${GITHUB_USER}`),
    ])

    const isMine = (url?: string) =>
      !!url && url.toLowerCase().includes(`github.com/${GITHUB_USER.toLowerCase()}/`)
    const curatedMain = new Map<string, Project>()
    const curatedPlanned = new Map<string, Project>()
    for (const p of PROJECTS) {
      const key = isMine(p.repo) ? repoKey(p.repo) : null
      if (key) curatedMain.set(key, p)
    }
    for (const p of PROJECTS_PLANNED) {
      const key = isMine(p.repo) ? repoKey(p.repo) : null
      if (key) curatedPlanned.set(key, p)
    }

    // Dépôts publics « utilisables » indexés par nom.
    const live = new Map<string, GithubRepo>()
    for (const repo of repos) {
      const key = repo.name.toLowerCase()
      const topics = repo.topics ?? []
      if (repo.private || repo.fork || repo.archived) continue
      if (EXCLUDED_REPOS.has(key) || topics.includes('portfolio-hide')) continue
      live.set(key, repo)
    }

    const projects: LiveProject[] = []
    const planned: LiveProject[] = []
    const place = (item: LiveProject) =>
      (item.status === 'en-conception' ? planned : projects).push(item)

    // 1. Les fiches de /admin, dans l'ordre choisi dans /admin.
    for (const p of [...PROJECTS, ...PROJECTS_PLANNED]) {
      if (!visible(p)) continue
      if (!isMine(p.repo)) {
        place(p) // pas de dépôt, dépôt privé ou dépôt d'un autre compte
        continue
      }
      const repo = live.get(repoKey(p.repo)!)
      if (repo) place(merge(p, repo)) // sinon : dépôt supprimé / privé / masqué → retiré
    }

    // 2. Les nouveaux dépôts sans fiche, du plus récent au plus ancien.
    const added = [...live.values()]
      .filter((r) => {
        const key = r.name.toLowerCase()
        return !curatedMain.has(key) && !curatedPlanned.has(key)
      })
      .map(fromRepo)
      .sort(byRecentActivity)
    added.forEach(place)

    const ownRepos = repos.filter((r) => !r.fork && !r.private)
    const stars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0)

    return {
      projects,
      planned,
      stats: [
        { label: 'Dépôts publics', value: user.public_repos },
        { label: 'Étoiles reçues', value: stars },
      ],
      syncedAt: new Date().toISOString(),
    }
  } catch (error) {
    console.error('[github] synchro impossible, données statiques utilisées :', error)
    return staticData(content)
  }
}

/** Dépôts publics qui n'ont pas encore de fiche dans /admin (pour en créer une en un clic). */
export async function getRepoSuggestions(content: PortfolioContent): Promise<Project[]> {
  try {
    const repos = await githubFetch<GithubRepo[]>(
      `/users/${GITHUB_USER}/repos?per_page=100&type=owner&sort=pushed`,
    )
    const known = new Set(
      [...content.projects, ...content.plannedProjects]
        .map((p) => repoKey(p.repo))
        .filter(Boolean) as string[],
    )
    return repos
      .filter((r) => !r.private && !r.fork && !r.archived)
      .filter((r) => !EXCLUDED_REPOS.has(r.name.toLowerCase()) && !known.has(r.name.toLowerCase()))
      .map((r) => {
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        const { stars, updatedAt, ...project } = fromRepo(r)
        return { ...project, demo: project.demo ?? '' }
      })
  } catch {
    return []
  }
}
