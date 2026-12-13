import { revalidatePath } from 'next/cache'
import { isAdmin } from '@/lib/admin-auth'
import { saveContent } from '@/lib/content'
import type { PortfolioContent } from '@/lib/content-types'

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return Response.json({ error: 'Session expirée, reconnecte-toi.' }, { status: 401 })
  }
  const body = (await request.json().catch(() => null)) as {
    content?: PortfolioContent
    sha?: string | null
    message?: string
  } | null
  if (!body?.content || typeof body.content !== 'object') {
    return Response.json({ error: 'Contenu invalide.' }, { status: 400 })
  }
  try {
    const sha = await saveContent(
      body.content,
      body.sha ?? null,
      body.message?.trim() || 'admin : mise à jour du contenu du portfolio',
    )
    revalidatePath('/')
    return Response.json({ ok: true, sha })
  } catch (error) {
    return Response.json({ error: (error as Error).message }, { status: 500 })
  }
}
