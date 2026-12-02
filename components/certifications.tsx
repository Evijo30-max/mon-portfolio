'use client'

import { motion } from 'motion/react'
import { CERTS } from '@/lib/data'
import { SectionHeading } from './section-heading'

export function Certifications() {
  return (
    <section
      id="certifications"
      className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40"
    >
      <SectionHeading index="07" label="Statut réel de chaque certification" title="Formations" />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((cert, i) => (
          <motion.div
            key={cert.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            className="flex flex-col justify-between gap-6 rounded-lg border border-border bg-charcoal-2 p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <span className="font-display text-2xl uppercase tracking-tight text-offwhite">
                {cert.name}
              </span>
              <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-muted" aria-hidden="true" />
            </div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-muted">{cert.org}</span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-amber">
                {cert.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      <p className="mt-8 max-w-2xl font-mono text-[10px] uppercase tracking-widest text-muted">
        Aucune certification obtenue à ce jour — statuts à confirmer
      </p>
    </section>
  )
}
