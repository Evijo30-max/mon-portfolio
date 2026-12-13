import { isAdmin } from '@/lib/admin-auth'
import { uploadMedia } from '@/lib/content'

// Vercel limite le corps d'une requête à ~4,5 Mo : les images sont compressées
// dans le navigateur avant l'envoi. Les APK, trop lourds, passent par un lien.
const MAX_BYTES = 3 * 1024 * 1024
const ALLOWED = /\.(webp|png|jpe?g|gif|svg|pdf)$/i

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ error: 'Session expirée, reconnecte-toi.' }, { status: 401 })
  }
  const body = (await request.json().catch(() => null)) as { name?: string; data?: string } | null
  if (!body?.name || !body.data) {
    return Response.json({ error: 'Fichier manquant.' }, { status: 400 })
  }
  const base = body.name
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '')
  if (!ALLOWED.test(base)) {
    return Response.json({ error: 'Format accepté : image (webp, png, jpg, gif, svg) ou PDF.' }, { status: 400 })
  }
  const bytes = Math.floor((body.data.length * 3) / 4)
  if (bytes > MAX_BYTES) {
    return Response.json({ error: 'Fichier trop lourd (3 Mo maximum).' }, { status: 413 })
  }
  try {
    const url = await uploadMedia(`${Date.now().toString(36)}-${base}`, body.data)
    return Response.json({ ok: true, url })
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 })
  }
}
