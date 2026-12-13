/**
 * Lecture / écriture du contenu du portfolio.
 *
 * Le contenu vit dans content/portfolio.json, dans le repo GitHub.
 *  - Le site le lit au moment de l'affichage via l'API GitHub (avec GITHUB_TOKEN),
 *    donc une modification faite dans /admin s'affiche sans redéployer.
 *  - Sans token (ou si GitHub ne répond pas), on utilise la copie incluse au build.
 *  - /admin écrit le fichier (et les images dans public/uploads/) par un commit GitHub.
 *    Le commit est attribué au propriétaire du GITHUB_TOKEN (toi), ou à
 *    GIT_AUTHOR_NAME / GIT_AUTHOR_EMAIL si ces variables sont définies.
 */

import bundled from '@/content/portfolio.json'
import type { PortfolioContent } from './content-types'

export const REPO_OWNER = 'Evijo30-max'
export const REPO_NAME = 'mon-portfolio'
export const CONTENT_PATH = 'content/portfolio.json'
export const UPLOADS_DIR = 'public/uploads'

const BRANCH = process.env.GITHUB_BRANCH || 'main'

function commitAuthor() {
  const name = process.env.GIT_AUTHOR_NAME
  const email = process.env.GIT_AUTHOR_EMAIL
  return name && email ? { author: { name, email }, committer: { name, email } } : {}
}

export const DEFAULT_CONTENT = bundled as unknown as PortfolioContent

/** Complète un contenu partiel avec les valeurs par défaut (nouveaux champs, etc.). */
export function normalizeContent(raw: Partial<PortfolioContent> | null | undefined): PortfolioContent {
  const c = (raw ?? {}) as Partial<PortfolioContent>
  const d = DEFAULT_CONTENT
  const out = { ...d } as PortfolioContent
  for (const key of Object.keys(d) as (keyof PortfolioContent)[]) {
    const value = c[key]
    if (value === undefined || value === null) continue
    if (Array.isArray(d[key])) {
      if (Array.isArray(value)) (out as Record<string, unknown>)[key] = value
    } else if (typeof d[key] === 'object') {
      ;(out as Record<string, unknown>)[key] = { ...(d[key] as object), ...(value as object) }
    }
  }
  return out
}

function apiHeaders(extra: Record<string, string> = {}): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
    'X-GitHub-Api-Version': '2022-11-28',
    'User-Agent': 'portfolio-admin',
    ...extra,
  }
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
  return headers
}

const API = process.env.GITHUB_API_URL || 'https://api.github.com'

const contentsUrl = (path: string) =>
  `${API}/repos/${REPO_OWNER}/${REPO_NAME}/contents/${path}`

/** Contenu affiché sur le site (mis en cache, invalidé à chaque sauvegarde depuis /admin). */
export async function getContent(): Promise<PortfolioContent> {
  if (!process.env.GITHUB_TOKEN) return normalizeContent(DEFAULT_CONTENT)
  try {
    const res = await fetch(`${contentsUrl(CONTENT_PATH)}?ref=${BRANCH}`, {
      headers: apiHeaders({ Accept: 'application/vnd.github.raw+json' }),
      next: { revalidate: 3600, tags: ['content'] },
    })
    if (!res.ok) throw new Error(`GitHub ${res.status}`)
    return normalizeContent(await res.json())
  } catch (error) {
    console.error('[content] lecture GitHub impossible, copie du build utilisée :', error)
    return normalizeContent(DEFAULT_CONTENT)
  }
}

/** Version fraîche + identifiant (sha) du fichier, pour l'éditer sans écraser une autre modification. */
export async function getContentForEdit(): Promise<{ content: PortfolioContent; sha: string | null }> {
  if (!process.env.GITHUB_TOKEN) return { content: normalizeContent(DEFAULT_CONTENT), sha: null }
  const res = await fetch(`${contentsUrl(CONTENT_PATH)}?ref=${BRANCH}`, {
    headers: apiHeaders(),
    cache: 'no-store',
  })
  if (res.status === 404) return { content: normalizeContent(DEFAULT_CONTENT), sha: null }
  if (!res.ok) throw new Error(`Lecture du contenu sur GitHub impossible (${res.status})`)
  const file = (await res.json()) as { content: string; sha: string }
  const json = Buffer.from(file.content, 'base64').toString('utf8')
  return { content: normalizeContent(JSON.parse(json)), sha: file.sha }
}

async function putFile(path: string, base64: string, message: string, sha?: string | null) {
  if (!process.env.GITHUB_TOKEN) {
    throw new Error('GITHUB_TOKEN manquant dans les variables Vercel : impossible d’enregistrer.')
  }
  const res = await fetch(contentsUrl(path), {
    method: 'PUT',
    headers: apiHeaders({ 'Content-Type': 'application/json' }),
    body: JSON.stringify({
      message,
      content: base64,
      branch: BRANCH,
      ...commitAuthor(),
      ...(sha ? { sha } : {}),
    }),
    cache: 'no-store',
  })
  if (res.status === 409 || res.status === 422) {
    throw new Error(
      'Le contenu a changé entre-temps (autre onglet ou autre appareil). Recharge la page puis refais ta modification.',
    )
  }
  if (!res.ok) {
    const text = await res.text()
    throw new Error(`GitHub a refusé l’enregistrement (${res.status}) : ${text.slice(0, 200)}`)
  }
  return (await res.json()) as { content: { sha: string; path: string } }
}

export async function saveContent(content: PortfolioContent, sha: string | null, message: string) {
  const json = JSON.stringify(normalizeContent(content), null, 2) + '\n'
  const result = await putFile(CONTENT_PATH, Buffer.from(json, 'utf8').toString('base64'), message, sha)
  return result.content.sha
}

export async function uploadMedia(fileName: string, base64: string) {
  await putFile(`${UPLOADS_DIR}/${fileName}`, base64, `admin : ajout du fichier ${fileName}`)
  // Servi tout de suite par app/media/[name]/route.ts, sans attendre de redéploiement.
  return `/media/${fileName}`
}

export async function fetchMedia(fileName: string) {
  return fetch(`${contentsUrl(`${UPLOADS_DIR}/${fileName}`)}?ref=${BRANCH}`, {
    headers: apiHeaders({ Accept: 'application/vnd.github.raw+json' }),
    cache: 'no-store',
  })
}
