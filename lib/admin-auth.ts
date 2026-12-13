/**
 * Authentification de /admin : un seul mot de passe (variable Vercel ADMIN_PASSWORD).
 * Une fois connecté, un cookie signé (httpOnly) garde la session 7 jours.
 */
import { createHmac, timingSafeEqual } from 'node:crypto'
import { cookies } from 'next/headers'

export const SESSION_COOKIE = 'portfolio_admin'
export const SESSION_DAYS = 7

function secret() {
  const pwd = process.env.ADMIN_PASSWORD
  if (!pwd) return null
  // ADMIN_SECRET optionnel : changer ADMIN_PASSWORD déconnecte de toute façon toutes les sessions.
  return `${process.env.ADMIN_SECRET ?? ''}::${pwd}`
}

function sign(value: string) {
  const s = secret()
  if (!s) throw new Error('ADMIN_PASSWORD non configuré')
  return createHmac('sha256', s).update(value).digest('hex')
}

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a)
  const bb = Buffer.from(b)
  return ba.length === bb.length && timingSafeEqual(ba, bb)
}

export function isAdminConfigured() {
  return !!process.env.ADMIN_PASSWORD
}

export function checkPassword(input: string) {
  const pwd = process.env.ADMIN_PASSWORD
  if (!pwd) return false
  // Comparaison de deux HMAC de même longueur : pas de fuite par le temps de réponse.
  return safeEqual(sign(`pwd:${input}`), sign(`pwd:${pwd}`))
}

export function createSessionValue() {
  const expires = Date.now() + SESSION_DAYS * 24 * 3600 * 1000
  return `${expires}.${sign(`session:${expires}`)}`
}

export async function isAdmin() {
  if (!isAdminConfigured()) return false
  const raw = (await cookies()).get(SESSION_COOKIE)?.value
  if (!raw) return false
  const [expires, mac] = raw.split('.')
  if (!expires || !mac || Number(expires) < Date.now()) return false
  return safeEqual(mac, sign(`session:${expires}`))
}
