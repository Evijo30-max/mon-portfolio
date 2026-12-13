'use client'

import { useEffect, useRef, useState } from 'react'
import { GITHUB_PROFILE } from '@/lib/data'
import type { GithubStat } from '@/lib/github'

function Counter({ value }: { value: number }) {
  const [display, setDisplay] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const done = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    // Animer dès que la section est visible, avec fallback au montage
    let started = false
    const startAnim = () => {
      if (started || done.current) return
      started = true
      done.current = true
      const duration = 1400
      const start = performance.now()
      function tick(now: number) {
        const p = Math.min((now - start) / duration, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        setDisplay(Math.floor(eased * value))
        if (p < 1) requestAnimationFrame(tick)
        else setDisplay(value)
      }
      requestAnimationFrame(tick)
    }
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) startAnim()
      },
      { threshold: 0 },
    )
    obs.observe(el)
    // Fallback : si déjà dans le viewport au montage
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight && rect.bottom > 0) startAnim()
    // Fallback ultime : animer après 1s même si pas visible
    const fallback = setTimeout(() => startAnim(), 1000)
    return () => {
      obs.disconnect()
      clearTimeout(fallback)
    }
  }, [value])

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString('fr-FR')}
    </span>
  )
}

export function GithubStats({
  stats,
  syncedAt,
}: {
  stats: GithubStat[]
  syncedAt: string | null
}) {
  const syncLabel = syncedAt
    ? new Date(syncedAt).toLocaleString('fr-FR', {
        dateStyle: 'long',
        timeStyle: 'short',
        timeZone: 'Africa/Douala',
      })
    : null

  return (
    <section className="relative border-y border-border bg-charcoal-2">
      <div className="mx-auto max-w-[1600px] px-6 py-20 md:px-12 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="mb-4 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.3em] text-phosphor">
              <span className="text-amber">//</span> activité github
            </div>
            <div className="grid grid-cols-2 gap-x-6 gap-y-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-4xl text-offwhite md:text-6xl">
                    <Counter value={s.value} />
                  </div>
                  <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col justify-end gap-4 lg:col-span-7">
            <p className="max-w-lg text-sm leading-relaxed text-muted">
              {syncLabel
                ? `Compteurs synchronisés automatiquement avec GitHub — dernière mise à jour le ${syncLabel}.`
                : 'Compteurs relevés sur le profil public le 2 décembre 2026.'}{' '}
              L’activité complète, dépôt par dépôt, se lit directement sur GitHub.
            </p>
            <a
              href={GITHUB_PROFILE}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="github"
              className="w-fit rounded-full border border-border px-5 py-2.5 font-mono text-xs uppercase tracking-widest text-offwhite transition-colors duration-300 hover:border-phosphor hover:text-phosphor"
            >
              github.com/Evijo30-max ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
