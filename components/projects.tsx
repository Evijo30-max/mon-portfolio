'use client'

import { motion } from 'motion/react'
import { PROJECTS, PROJECTS_PLANNED, type Project } from '@/lib/data'
import { SectionHeading } from './section-heading'

const STATUS_LABEL: Record<Project['status'], string> = {
  'en-developpement': 'En développement',
  'en-ligne': 'En ligne',
  maquette: 'Maquette front-end',
  academique: 'Travail académique',
  'en-conception': 'En conception',
}

function Status({ status }: { status: Project['status'] }) {
  const live = status === 'en-ligne'
  return (
    <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest">
      <span
        className={`h-1.5 w-1.5 rounded-full ${live ? 'bg-phosphor' : 'bg-amber'}`}
        aria-hidden="true"
      />
      <span className={live ? 'text-phosphor' : 'text-amber'}>{STATUS_LABEL[status]}</span>
    </span>
  )
}

export function Projects() {
  return (
    <section id="projects" className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40">
      <SectionHeading
        index="03"
        label="Ce qui existe, avec son dépôt"
        title="Projets"
      />

      <div className="border-t border-border">
        {PROJECTS.map((project, i) => (
          <motion.a
            key={project.id}
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="dépôt"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.05, duration: 0.6 }}
            className="group flex flex-col gap-4 border-b border-border py-8 md:flex-row md:items-start md:justify-between md:gap-10"
          >
            <div className="flex items-baseline gap-4 md:gap-8">
              <span className="font-mono text-xs text-phosphor md:text-sm">0{i + 1}</span>
              <div>
                <h3 className="font-display text-3xl uppercase tracking-tight text-offwhite transition-colors duration-300 group-hover:text-phosphor sm:text-4xl md:text-6xl">
                  {project.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {project.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-phosphor"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-2 pl-8 md:items-end md:pl-0 md:text-right">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {project.category}
              </span>
              <span className="font-mono text-xs text-amber">{project.year}</span>
              <Status status={project.status} />
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted transition-colors group-hover:text-phosphor">
                Voir le dépôt ↗
              </span>
            </div>
          </motion.a>
        ))}
      </div>

      <div className="mt-24">
        <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4 border-b border-border pb-4">
          <h3 className="font-display text-2xl uppercase tracking-tight text-offwhite md:text-4xl">
            En conception
          </h3>
          <p className="max-w-xl font-mono text-[10px] uppercase tracking-widest text-muted">
            Dépôts en préparation — pas de démo, pas de capture
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-lg border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS_PLANNED.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className="flex flex-col justify-between gap-6 bg-charcoal p-6 md:p-8"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <h4 className="font-display text-xl uppercase tracking-tight text-offwhite">
                    {project.title}
                  </h4>
                  <Status status={project.status} />
                </div>
                <div className="mt-1 font-mono text-[10px] uppercase tracking-widest text-muted">
                  {project.category}
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
