'use client'

import { motion } from 'motion/react'
import { useContent } from './content-context'
import { SectionHeading } from './section-heading'

export function Collab() {
  const { collab: COLLAB, headings } = useContent()
  return (
    <section id="collab" className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40">
      <SectionHeading index="04" label={headings.collab.label} title={headings.collab.title} />

      <div className="border-t border-border">
        {COLLAB.map((collab, i) => (
          <motion.div
            key={collab.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ delay: i * 0.05, duration: 0.6 }}
            className="flex flex-col gap-4 border-b border-border py-8 md:flex-row md:items-start md:justify-between md:gap-10"
          >
            <div className="flex items-baseline gap-4 md:gap-8">
              <span className="font-mono text-xs text-phosphor md:text-sm">0{i + 1}</span>
              <div>
                <h3 className="font-display text-3xl uppercase tracking-tight text-offwhite sm:text-4xl md:text-6xl">
                  {collab.title}
                </h3>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                  {collab.description}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {collab.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border px-2.5 py-1 font-mono text-[12px] uppercase tracking-wide text-phosphor"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-2 pl-8 md:items-end md:pl-0 md:text-right">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">
                {collab.category}
              </span>
              <span className="font-mono text-xs text-amber">{collab.year}</span>
              <span className="font-mono text-[12px] uppercase tracking-widest text-muted">
                {collab.context}
              </span>
              <a
                href={collab.repo}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="dépôt"
                className="font-mono text-[12px] uppercase tracking-widest text-muted underline decoration-border underline-offset-4 transition-colors hover:text-phosphor"
              >
                Dépôt de {collab.owner} ↗
              </a>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-8 max-w-2xl font-mono text-[12px] uppercase tracking-widest text-muted">
        Projets en équipe : j'y suis contributeur, le dépôt appartient à un autre membre.
      </p>
    </section>
  )
}
