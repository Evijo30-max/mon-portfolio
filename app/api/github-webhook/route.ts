import { createHmac, timingSafeEqual } from 'node:crypto'
import { revalidatePath } from 'next/cache'

/**
 * Webhook GitHub : régénère le portfolio dès qu'un dépôt change
 * (push, modification de description/topics, nouveau dépôt, étoile…).
 *
 * Configuration (une fois) :
 *  1. Vercel → Settings → Environment Variables : GITHUB_WEBHOOK_SECRET = une phrase secrète.
 *  2. GitHub → dépôt → Settings → Webhooks → Add webhook :
 *       Payload URL  : https://portfolio-evijo30-max.vercel.app/api/github-webhook
 *       Content type : application/json
 *       Secret       : la même phrase secrète
 *       Events       : « Send me everything » (ou push + repository + star)
 *
 * Sans webhook, la page se met quand même à jour toute seule au plus tard
 * une heure après le changement (voir REVALIDATE_SECONDS dans lib/github.ts).
 */
export async function POST(request: Request) {
  const secret = process.env.GITHUB_WEBHOOK_SECRET
  if (!secret) {
    return Response.json({ error: 'GITHUB_WEBHOOK_SECRET non configuré' }, { status: 500 })
  }

  const body = await request.text()
  const signature = request.headers.get('x-hub-signature-256') ?? ''
  const expected = 'sha256=' + createHmac('sha256', secret).update(body).digest('hex')

  const a = Buffer.from(signature)
  const b = Buffer.from(expected)
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return Response.json({ error: 'Signature invalide' }, { status: 401 })
  }

  const event = request.headers.get('x-github-event')
  if (event === 'ping') {
    return Response.json({ ok: true, message: 'Webhook connecté' })
  }

  revalidatePath('/')
  return Response.json({ ok: true, revalidated: '/', event })
}
