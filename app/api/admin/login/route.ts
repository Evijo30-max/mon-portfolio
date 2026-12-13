import { cookies } from 'next/headers'
import {
  SESSION_COOKIE,
  SESSION_DAYS,
  checkPassword,
  createSessionValue,
  isAdminConfigured,
} from '@/lib/admin-auth'

export async function POST(request: Request) {
  if (!isAdminConfigured()) {
    return Response.json({ error: 'ADMIN_PASSWORD n’est pas configuré sur Vercel.' }, { status: 500 })
  }
  const { password } = (await request.json().catch(() => ({}))) as { password?: string }
  if (!password || !checkPassword(password)) {
    await new Promise((r) => setTimeout(r, 800)) // ralentit les essais au hasard
    return Response.json({ error: 'Mot de passe incorrect.' }, { status: 401 })
  }
  ;(await cookies()).set(SESSION_COOKIE, createSessionValue(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_DAYS * 24 * 3600,
  })
  return Response.json({ ok: true })
}
