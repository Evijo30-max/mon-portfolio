'use client'

import { useState } from 'react'

export function LoginForm({ configured }: { configured: boolean }) {
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setBusy(true)
    setError('')
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    })
    const json = await res.json().catch(() => ({}))
    if (res.ok) window.location.reload()
    else {
      setError(json.error || 'Connexion impossible.')
      setBusy(false)
    }
  }

  return (
    <div className="admin-ui flex min-h-svh items-center justify-center bg-charcoal bg-grid px-4 text-offwhite">
      <form onSubmit={submit} className="w-full max-w-sm rounded-xl border border-white/10 bg-charcoal-2 p-7 shadow-2xl">
        <div className="font-display text-3xl uppercase tracking-tight">
          Admin<span className="text-phosphor">.</span>
        </div>
        <p className="mt-1 text-sm text-white/50">Gestion du contenu du portfolio</p>
        {!configured ? (
          <p className="mt-6 rounded-md border border-amber/40 bg-amber/10 p-3 text-sm text-amber">
            Ajoute la variable <b>ADMIN_PASSWORD</b> dans Vercel (Settings → Environment Variables), puis
            redéploie.
          </p>
        ) : (
          <>
            <label className="mt-6 block text-sm text-white/80" htmlFor="pwd">
              Mot de passe
            </label>
            <input
              id="pwd"
              type="password"
              autoFocus
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-offwhite outline-none focus:border-phosphor/70 focus:ring-2 focus:ring-phosphor/20"
            />
            {error && <p className="mt-2 text-sm text-red-300">{error}</p>}
            <button
              type="submit"
              disabled={busy || !password}
              className="mt-5 w-full rounded-md bg-phosphor py-2.5 font-medium text-charcoal transition hover:brightness-110 disabled:opacity-40"
            >
              {busy ? 'Connexion…' : 'Se connecter'}
            </button>
          </>
        )}
      </form>
    </div>
  )
}
