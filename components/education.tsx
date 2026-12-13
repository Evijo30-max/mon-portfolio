'use client'

import { motion } from 'motion/react'
import { useContent } from './content-context'
import { SectionHeading } from './section-heading'

export function Education() {
  const { education: EDUCATION, headings } = useContent()
  return (
    <section id="education" className="relative mx-auto max-w-[1600px] px-6 py-24 md:px-12 md:py-40">
      <SectionHeading index="06" label={headings.education.label} title={headings.education.title} />

      <div className="space-y-8 border-t border-border pt-10">
        {EDUCATION.map((edu, i) => (
          <motion.div
            key={`${edu.degree}-${edu.period}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ delay: i * 0.06, duration: 0.5 }}
            className="grid gap-3 border-l-2 border-phosphor/40 pl-6 md:grid-cols-12 md:gap-8 md:pl-8"
          >
            <div className="font-mono text-xs uppercase tracking-widest text-amber md:col-span-3">
              {edu.period}
            </div>
            <div className="md:col-span-9">
              <h3 className="font-condensed text-xl font-medium uppercase tracking-wide text-offwhite">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm text-muted">{edu.school}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted/80">{edu.detail}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
