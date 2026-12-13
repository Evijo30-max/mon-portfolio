'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { SECTIONS, type Field, type Section } from '@/lib/admin-schema'
import type { PortfolioContent, Project } from '@/lib/content-types'

type Json = Record<string, unknown>

/* ------------------------------------------------------------------ utils */

function slugify(s: string) {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

/** Donne un identifiant unique aux éléments qui en ont besoin. */
function withIds(content: PortfolioContent): PortfolioContent {
  const fix = <T extends { id?: string }>(items: T[], from: (i: T) => string) => {
    const seen = new Set<string>()
    return items.map((item) => {
      let id = item.id?.trim() || slugify(from(item)) || 'element'
      const base = id
      let n = 2
      while (seen.has(id)) id = `${base}-${n++}`
      seen.add(id)
      return { ...item, id }
    })
  }
  const all = fix([...content.projects, ...content.plannedProjects], (p) => p.title)
  return {
    ...content,
    projects: all.slice(0, content.projects.length),
    plannedProjects: all.slice(content.projects.length),
    collab: fix(content.collab, (c) => c.title),
    skills: fix(content.skills, (s) => s.label),
  }
}

function fileToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result).split(',')[1] ?? '')
    reader.onerror = () => reject(reader.error)
    reader.readAsDataURL(blob)
  })
}

/** Redimensionne et convertit une photo en WebP dans le navigateur (≈ 100–400 Ko). */
async function compressImage(file: File): Promise<{ blob: Blob; name: string }> {
  if (/svg|gif/.test(file.type)) return { blob: file, name: file.name }
  const bitmap = await createImageBitmap(file)
  const max = 1800
  const scale = Math.min(1, max / Math.max(bitmap.width, bitmap.height))
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(bitmap.width * scale)
  canvas.height = Math.round(bitmap.height * scale)
  canvas.getContext('2d')!.drawImage(bitmap, 0, 0, canvas.width, canvas.height)
  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Conversion impossible'))), 'image/webp', 0.85),
  )
  return { blob, name: file.name.replace(/\.[^.]+$/, '') + '.webp' }
}

async function upload(file: File, kind: 'image' | 'file'): Promise<string> {
  const { blob, name } =
    kind === 'image' && file.type.startsWith('image/') ? await compressImage(file) : { blob: file, name: file.name }
  if (blob.size > 3 * 1024 * 1024) throw new Error('Fichier trop lourd (3 Mo maximum).')
  const res = await fetch('/api/admin/upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, data: await fileToBase64(blob) }),
  })
  const json = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(json.error || `Échec de l’envoi (${res.status})`)
  return json.url as string
}

/* ------------------------------------------------------------- styles */

const input =
  'w-full rounded-md border border-white/10 bg-black/40 px-3 py-2.5 text-[15px] text-offwhite placeholder:text-white/30 outline-none transition focus:border-phosphor/70 focus:ring-2 focus:ring-phosphor/20'
const btn =
  'inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm transition disabled:opacity-40'
const btnGhost = `${btn} border-white/10 text-white/70 hover:border-white/30 hover:text-white`
const btnDanger = `${btn} border-red-500/30 text-red-300 hover:bg-red-500/10`
const btnPrimary = `${btn} border-phosphor bg-phosphor font-medium text-charcoal hover:brightness-110`

/* ------------------------------------------------------------- fields */

function FieldLabel({ field }: { field: Field }) {
  return (
    <div className="mb-1.5">
      <div className="text-sm font-medium text-white/85">{field.label}</div>
      {field.help && <div className="mt-0.5 text-[13px] text-white/45">{field.help}</div>}
    </div>
  )
}

function TagsInput({ value, onChange, placeholder }: { value: string[]; onChange: (v: string[]) => void; placeholder?: string }) {
  const [text, setText] = useState(value.join(', '))
  const last = useRef(value)
  useEffect(() => {
    if (last.current !== value) setText(value.join(', '))
  }, [value])
  return (
    <input
      className={input}
      value={text}
      placeholder={placeholder ?? 'Séparés par des virgules'}
      onChange={(e) => {
        setText(e.target.value)
        const next = e.target.value.split(',').map((t) => t.trim()).filter(Boolean)
        last.current = next
        onChange(next)
      }}
    />
  )
}

function MediaInput({ field, value, onChange }: { field: Field; value: string; onChange: (v: string) => void }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const isImage = field.type === 'image'

  async function onFile(file?: File) {
    if (!file) return
    setBusy(true)
    setError('')
    try {
      onChange(await upload(file, isImage ? 'image' : 'file'))
    } catch (e) {
      setError((e as Error).message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        {isImage && (
          <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden rounded-md border border-white/10 bg-black/40 sm:w-48">
            {value ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={value} alt="" className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-xs text-white/30">Pas d’image</div>
            )}
          </div>
        )}
        <div className="flex flex-1 flex-col gap-2">
          <div className="flex flex-wrap gap-2">
            <label className={`${btnGhost} cursor-pointer ${busy ? 'pointer-events-none opacity-50' : ''}`}>
              {busy ? 'Envoi…' : isImage ? (value ? 'Changer la photo' : 'Choisir une photo') : 'Envoyer un PDF'}
              <input
                type="file"
                className="hidden"
                accept={isImage ? 'image/*' : 'application/pdf'}
                onChange={(e) => {
                  onFile(e.target.files?.[0])
                  e.target.value = ''
                }}
              />
            </label>
            {value && (
              <button type="button" className={btnDanger} onClick={() => onChange('')}>
                Retirer
              </button>
            )}
          </div>
          <input
            className={input}
            value={value}
            placeholder="…ou colle un lien https://"
            onChange={(e) => onChange(e.target.value)}
          />
          {error && <div className="text-sm text-red-300">{error}</div>}
        </div>
      </div>
    </div>
  )
}

function FieldEditor({ field, value, onChange }: { field: Field; value: unknown; onChange: (v: unknown) => void }) {
  switch (field.type) {
    case 'textarea':
      return (
        <label className="block">
          <FieldLabel field={field} />
          <textarea
            className={`${input} min-h-28 resize-y leading-relaxed`}
            value={String(value ?? '')}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        </label>
      )
    case 'select':
      return (
        <label className="block">
          <FieldLabel field={field} />
          <select className={input} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
            {field.options?.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
      )
    case 'checkbox':
      return (
        <label className="flex items-center gap-3 text-sm text-white/85">
          <input
            type="checkbox"
            className="h-4 w-4 accent-[#00e68c]"
            checked={!!value}
            onChange={(e) => onChange(e.target.checked)}
          />
          {field.label}
        </label>
      )
    case 'tags':
      return (
        <div>
          <FieldLabel field={field} />
          <TagsInput value={Array.isArray(value) ? (value as string[]) : []} onChange={onChange} placeholder={field.placeholder} />
        </div>
      )
    case 'image':
    case 'file':
      return (
        <div>
          <FieldLabel field={field} />
          <MediaInput field={field} value={String(value ?? '')} onChange={onChange} />
        </div>
      )
    case 'object':
      return (
        <fieldset className="rounded-md border border-white/10 p-4">
          <legend className="px-1 text-sm font-medium text-white/85">{field.label}</legend>
          <ObjectEditor fields={field.fields ?? []} value={(value as Json) ?? {}} onChange={onChange} />
        </fieldset>
      )
    case 'list':
      return (
        <div>
          <FieldLabel field={field} />
          <ListEditor
            fields={field.fields ?? []}
            items={Array.isArray(value) ? (value as Json[]) : []}
            onChange={onChange}
            newItem={field.newItem ?? {}}
            titleKey={field.titleKey}
            compact
          />
        </div>
      )
    default:
      return (
        <label className="block">
          <FieldLabel field={field} />
          <input
            className={input}
            type={field.type === 'email' ? 'email' : field.type === 'url' ? 'url' : 'text'}
            value={String(value ?? '')}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
          />
        </label>
      )
  }
}

function ObjectEditor({ fields, value, onChange }: { fields: Field[]; value: Json; onChange: (v: Json) => void }) {
  return (
    <div className="grid gap-5">
      {fields.map((f) => (
        <FieldEditor key={f.key} field={f} value={value[f.key]} onChange={(v) => onChange({ ...value, [f.key]: v })} />
      ))}
    </div>
  )
}

function ListEditor({
  fields,
  items,
  onChange,
  newItem,
  titleKey,
  compact,
}: {
  fields: Field[]
  items: Json[]
  onChange: (v: Json[]) => void
  newItem: Json
  titleKey?: string
  compact?: boolean
}) {
  const [open, setOpen] = useState<number | null>(null)
  const move = (i: number, d: number) => {
    const j = i + d
    if (j < 0 || j >= items.length) return
    const next = [...items]
    ;[next[i], next[j]] = [next[j], next[i]]
    onChange(next)
    setOpen(open === i ? j : open)
  }
  const remove = (i: number) => {
    const name = titleKey ? String(items[i][titleKey] ?? '') : ''
    if (!confirm(`Supprimer ${name ? `« ${name} »` : 'cet élément'} ?`)) return
    onChange(items.filter((_, k) => k !== i))
    setOpen(null)
  }
  const thumbKey = fields.find((f) => f.type === 'image')?.key

  return (
    <div className="space-y-2">
      {items.map((item, i) => {
        const title = (titleKey && String(item[titleKey] ?? '').trim()) || `Élément ${i + 1}`
        const isOpen = open === i
        const thumb = thumbKey ? String(item[thumbKey] ?? '') : ''
        const hidden = item.hidden === true
        const subtitle =
          typeof item.href === 'string' ? (item.href ? item.href : 'Pas encore de lien — non affiché') : ''
        return (
          <div key={i} className={`rounded-lg border ${isOpen ? 'border-phosphor/40 bg-white/[0.03]' : 'border-white/10'}`}>
            <div className="flex items-center gap-3 px-3 py-2.5">
              <button
                type="button"
                className="flex min-w-0 flex-1 items-center gap-3 text-left"
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {thumbKey && (
                  <span className="h-9 w-14 shrink-0 overflow-hidden rounded border border-white/10 bg-black/40">
                    {thumb && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={thumb} alt="" className="h-full w-full object-cover" />
                    )}
                  </span>
                )}
                <span className="min-w-0">
                  <span className={`block truncate ${compact ? 'text-sm' : 'text-[15px]'} text-offwhite`}>
                    {title}
                    {hidden && <span className="ml-2 rounded bg-white/10 px-1.5 py-0.5 text-[11px] text-white/60">masqué</span>}
                  </span>
                  {subtitle && <span className="block truncate text-xs text-white/40">{subtitle}</span>}
                </span>
              </button>
              <div className="flex shrink-0 items-center gap-1">
                <button type="button" className={`${btnGhost} px-2 py-1`} title="Monter" onClick={() => move(i, -1)} disabled={i === 0}>
                  ↑
                </button>
                <button type="button" className={`${btnGhost} px-2 py-1`} title="Descendre" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
                  ↓
                </button>
                <button type="button" className={`${btnDanger} px-2 py-1`} title="Supprimer" onClick={() => remove(i)}>
                  ✕
                </button>
              </div>
            </div>
            {isOpen && (
              <div className="border-t border-white/10 p-4">
                <ObjectEditor
                  fields={fields}
                  value={item}
                  onChange={(v) => onChange(items.map((it, k) => (k === i ? v : it)))}
                />
              </div>
            )}
          </div>
        )
      })}
      <button
        type="button"
        className={`${btnGhost} w-full border-dashed`}
        onClick={() => {
          onChange([...items, structuredClone(newItem)])
          setOpen(items.length)
        }}
      >
        + Ajouter
      </button>
    </div>
  )
}

function StringsEditor({ items, onChange }: { items: string[]; onChange: (v: string[]) => void }) {
  const [draft, setDraft] = useState('')
  const add = () => {
    const w = draft.trim()
    if (!w) return
    onChange([...items, w])
    setDraft('')
  }
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {items.map((w, i) => (
          <span key={`${w}-${i}`} className="inline-flex items-center gap-2 rounded-full border border-white/15 py-1 pl-3 pr-1 text-sm text-offwhite">
            {w}
            <button
              type="button"
              className="rounded-full px-2 text-white/50 hover:bg-red-500/20 hover:text-red-300"
              onClick={() => onChange(items.filter((_, k) => k !== i))}
              aria-label={`Retirer ${w}`}
            >
              ✕
            </button>
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <input
          className={input}
          value={draft}
          placeholder="Nouveau mot"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault()
              add()
            }
          }}
        />
        <button type="button" className={btnGhost} onClick={add}>
          Ajouter
        </button>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------- editor */

export function AdminEditor({
  initial,
  initialSha,
  suggestions,
  canSave,
}: {
  initial: PortfolioContent
  initialSha: string | null
  suggestions: Project[]
  canSave: boolean
}) {
  const [content, setContent] = useState<PortfolioContent>(initial)
  const [saved, setSaved] = useState(JSON.stringify(initial))
  const [sha, setSha] = useState(initialSha)
  const [active, setActive] = useState(SECTIONS[0].key)
  const [state, setState] = useState<{ kind: 'idle' | 'saving' | 'ok' | 'error'; msg?: string }>({ kind: 'idle' })

  const dirty = useMemo(() => JSON.stringify(content) !== saved, [content, saved])

  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => {
      if (dirty) e.preventDefault()
    }
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [dirty])

  const section = SECTIONS.find((s) => s.key === active) as Section
  const groups = [...new Set(SECTIONS.map((s) => s.group))]
  const data = content as unknown as Json
  const setSection = (v: unknown) => setContent((c) => ({ ...c, [section.key]: v }) as PortfolioContent)

  const pendingSuggestions = suggestions.filter(
    (s) => ![...content.projects, ...content.plannedProjects].some((p) => p.repo?.toLowerCase() === s.repo?.toLowerCase()),
  )

  async function save() {
    setState({ kind: 'saving' })
    const next = withIds(content)
    try {
      const res = await fetch('/api/admin/content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: next, sha, message: `admin : mise à jour — ${section.label}` }),
      })
      const json = await res.json().catch(() => ({}))
      if (!res.ok) throw new Error(json.error || `Erreur ${res.status}`)
      setContent(next)
      setSaved(JSON.stringify(next))
      setSha(json.sha)
      setState({ kind: 'ok', msg: 'Publié ! Le site est à jour (recharge-le pour voir).' })
    } catch (e) {
      setState({ kind: 'error', msg: (e as Error).message })
    }
  }

  async function logout() {
    await fetch('/api/admin/logout', { method: 'POST' })
    window.location.reload()
  }

  return (
    <div className="admin-ui min-h-svh bg-charcoal text-offwhite">
      {/* barre du haut */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-charcoal/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 md:px-6">
          <div className="font-display text-xl uppercase tracking-tight">
            Admin<span className="text-phosphor">.</span>
          </div>
          <div className="text-sm text-white/50">
            {state.kind === 'saving'
              ? 'Publication…'
              : state.kind === 'ok' && !dirty
                ? <span className="text-phosphor">{state.msg}</span>
                : state.kind === 'error'
                  ? <span className="text-red-300">{state.msg}</span>
                  : dirty
                    ? <span className="text-amber">Modifications non publiées</span>
                    : 'Tout est publié'}
          </div>
          <div className="ml-auto flex items-center gap-2">
            <a href="/" target="_blank" rel="noopener" className={btnGhost}>
              Voir le site ↗
            </a>
            <button type="button" className={btnGhost} onClick={logout}>
              Déconnexion
            </button>
            <button
              type="button"
              className={btnPrimary}
              disabled={!dirty || state.kind === 'saving' || !canSave}
              onClick={save}
              title={canSave ? '' : 'GITHUB_TOKEN manquant sur Vercel'}
            >
              {state.kind === 'saving' ? 'Publication…' : 'Publier'}
            </button>
          </div>
        </div>
      </header>

      {!canSave && (
        <div className="mx-auto mt-4 max-w-7xl px-4 md:px-6">
          <div className="rounded-md border border-amber/40 bg-amber/10 p-3 text-sm text-amber">
            Mode lecture : ajoute la variable <b>GITHUB_TOKEN</b> sur Vercel pour pouvoir publier.
          </div>
        </div>
      )}

      <div className="mx-auto grid max-w-7xl gap-6 px-4 py-6 md:grid-cols-[230px_1fr] md:px-6">
        {/* menu */}
        <nav className="md:sticky md:top-20 md:self-start">
          <select className={`${input} md:hidden`} value={active} onChange={(e) => setActive(e.target.value)}>
            {SECTIONS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.group} — {s.label}
              </option>
            ))}
          </select>
          <div className="hidden space-y-5 md:block">
            {groups.map((g) => (
              <div key={g}>
                <div className="mb-1.5 px-2 text-[11px] uppercase tracking-[0.2em] text-white/35">{g}</div>
                {SECTIONS.filter((s) => s.group === g).map((s) => {
                  const count = s.kind !== 'object' ? (data[s.key] as unknown[])?.length : null
                  return (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => setActive(s.key)}
                      className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left text-[15px] transition ${
                        active === s.key ? 'bg-phosphor/15 text-phosphor' : 'text-white/70 hover:bg-white/5 hover:text-white'
                      }`}
                    >
                      {s.label}
                      {count !== null && <span className="text-xs text-white/35">{count}</span>}
                    </button>
                  )
                })}
              </div>
            ))}
          </div>
        </nav>

        {/* contenu */}
        <main className="min-w-0">
          <h1 className="font-display text-3xl uppercase tracking-tight md:text-4xl">{section.label}</h1>
          {section.description && <p className="mt-2 max-w-2xl text-[15px] text-white/55">{section.description}</p>}

          {section.key === 'projects' && pendingSuggestions.length > 0 && (
            <div className="mt-5 rounded-lg border border-phosphor/30 bg-phosphor/5 p-4">
              <div className="text-sm font-medium text-phosphor">
                Dépôts GitHub affichés automatiquement, sans fiche ({pendingSuggestions.length})
              </div>
              <p className="mt-1 text-[13px] text-white/50">
                Crée une fiche pour ajouter une photo, une démo, un APK ou réécrire la description.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {pendingSuggestions.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={btnGhost}
                    onClick={() => {
                      const list = s.status === 'en-conception' ? 'plannedProjects' : 'projects'
                      setContent((c) => ({ ...c, [list]: [...c[list], { ...s, image: '', apk: '', hidden: false }] }))
                      if (list === 'plannedProjects') setActive('plannedProjects')
                    }}
                  >
                    + {s.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6">
            {section.kind === 'object' && (
              <ObjectEditor fields={section.fields ?? []} value={(data[section.key] as Json) ?? {}} onChange={setSection} />
            )}
            {section.kind === 'list' && (
              <ListEditor
                key={section.key}
                fields={section.fields ?? []}
                items={(data[section.key] as Json[]) ?? []}
                onChange={setSection}
                newItem={section.newItem ?? {}}
                titleKey={section.titleKey}
              />
            )}
            {section.kind === 'strings' && (
              <StringsEditor items={(data[section.key] as string[]) ?? []} onChange={setSection} />
            )}
          </div>

          <p className="mt-10 border-t border-white/10 pt-4 text-[13px] text-white/40">
            Les modifications restent dans cette page tant que tu n’as pas cliqué sur « Publier ». Chaque
            publication est enregistrée comme un commit dans ton repo GitHub, donc tout est réversible.
          </p>
        </main>
      </div>
    </div>
  )
}
