import { fetchMedia } from '@/lib/content'

const TYPES: Record<string, string> = {
  webp: 'image/webp',
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
}

/** Sert les fichiers envoyés depuis /admin (stockés dans public/uploads/ sur GitHub). */
export async function GET(_request: Request, { params }: { params: Promise<{ name: string }> }) {
  const { name } = await params
  const ext = name.split('.').pop()?.toLowerCase() ?? ''
  if (!/^[a-z0-9.-]+$/.test(name) || !TYPES[ext]) {
    return new Response('Introuvable', { status: 404 })
  }
  const res = await fetchMedia(name)
  if (!res.ok) return new Response('Introuvable', { status: 404 })
  return new Response(res.body, {
    headers: {
      'Content-Type': TYPES[ext],
      // Le nom de fichier est unique : on peut le garder en cache très longtemps.
      'Cache-Control': 'public, max-age=31536000, s-maxage=31536000, immutable',
      ...(ext === 'svg' ? { 'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'" } : {}),
    },
  })
}
