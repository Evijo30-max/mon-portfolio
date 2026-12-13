'use client'

import { motion } from 'motion/react'
import { PROJECT_STATUS_LABEL, type ProjectStatus } from '@/lib/content-types'
import type { LiveProject } from '@/lib/github'
import { SectionHeading } from './section-heading'
import { useContent } from './content-context'

function Status({ status }: { status: ProjectStatus }) {
  const live = status === 'en-ligne'
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[12px] uppercase tracking-widest">
      <span
        className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-phosphor' : 'bg-amber'}`}
        aria-hidden="true"
      />
      <span className={live ? 'text-phosphor' : 'text-amber'}>
        {PROJECT_STATUS_LABEL[status] ?? status}
      </span>
    </span>
  )
}

function Cover({ project, index }: { project: LiveProject; index: number }) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.image}
        alt={`Aperçu du projet ${project.title}`}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
      />
    )
  }
  // Pas encore de photo : visuel généré avec le nom du projet.
  return (
    <div className="absolute inset-0 flex items-end justify-between bg-grid p-5">
      <span className="font-display text-5xl uppercase leading-none tracking-tight text-offwhite/10 transition-colors duration-500 group-hover:text-phosphor/30 md:text-6xl">
        {project.title}
      </span>
      <span className="font-mono text-xs text-phosphor/60">
        {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  )
}

function Links({ project }: { project: LiveProject }) {
  const links = [
    project.demo && { href: project.demo, label: 'Démo', primary: true },
    project.apk && { href: project.apk, label: 'APK Android', primary: true },
    project.repo && { href: project.repo, label: 'Dépôt', primary: false },
  ].filter(Boolean) as { href: string; label: string; primary: boolean }[]

  if (links.length === 0) return null
  return (
    <div className="mt-6 flex flex-wrap gap-2">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="ouvrir"
          className={`rounded-full border px-4 py-2 font-mono text-[12px] uppercase tracking-widest transition-colors duration-300 ${
            l.primary
              ? 'border-phosphor/40 text-phosphor hover:bg-phosphor hover:text-charcoal'
              : 'border-border text-muted hover:border-phosphor hover:text-phosphor'
          }`}
        >
          {l.label} ↗
        </a>
      ))}
    </div>
  )
}

function ProjectCard({ project, index }: { project: LiveProject; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: (index % 3) * 0.08, duration: 0.5 }}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-charcoal-2 transition-colors duration-300 hover:border-phosphor/40"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-border">
        <Cover project={project} index={index} />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-[12px] uppercase tracking-widest text-muted">
            {project.category}
          </span>
          <span className="font-mono text-xs text-amber">
            {project.year}
            {typeof project.stars === 'number' && project.stars > 0 && (
              <span className="ml-3 text-muted">★ {project.stars}</span>
            )}
          </span>
        </div>
        <h3 className="mt-3 font-display text-3xl uppercase tracking-tight text-offwhite transition-colors duration-300 group-hover:text-phosphor">
          {project.title}
        </h3>
        <div className="mt-2">
          <Status status={project.status} />
        </div>
        <p className="mt-4 flex-1 text-sm leading-relaxed text-muted">{project.description}</p>
        {project.tags.length > 0 && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-border px-2.5 py-1 font-mono text-[12px] uppercase tracking-wide text-phosphor"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        <Links project={project} />
      </div>
    </motion.article>
  )
}

export function Projects({
  projects,
  planned,
}: {
  projects: LiveProject[]
  planned: LiveProject[]
}) {
  const { headings } = useContent()

  return (
    <section id="projects" className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40">
      <SectionHeading index="03" label={headings.projects.label} title={headings.projects.title} />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {planned.length > 0 && (
        <div className="mt-24">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-4">
            <h3 className="font-display text-2xl uppercase tracking-tight text-offwhite md:text-4xl">
              {headings.planned.title}
            </h3>
            <p className="max-w-xl font-mono text-[12px] uppercase tracking-widest text-muted">
              {headings.planned.label}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {planned.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      )}
    </section>
  )
}
