'use client'

import { motion } from 'motion/react'
import { useContent } from './content-context'
import { SectionHeading } from './section-heading'

export function Certifications() {
  const { certifications: CERTS, headings, profile } = useContent()
  return (
    <section
      id="certifications"
      className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40"
    >
      <SectionHeading index="07" label={headings.certifications.label} title={headings.certifications.title} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((cert, i) => (
          <motion.div
            key={`${cert.name}-${i}`}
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
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-muted">
                {cert.org}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-3 text-phosphor underline decoration-border underline-offset-4"
                  >
                    vérifier ↗
                  </a>
                )}
              </span>
              <span className="font-mono text-[12px] uppercase tracking-widest text-amber">
                {cert.status}
              </span>
            </div>
          </motion.div>
        ))}
      </div>

      {profile.certificationsNote && (
        <p className="mt-8 max-w-2xl font-mono text-[12px] uppercase tracking-widest text-muted">
          {profile.certificationsNote}
        </p>
      )}
    </section>
  )
}
