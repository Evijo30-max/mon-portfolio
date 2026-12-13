'use client'

import { useState } from 'react'
import { Preloader } from '@/components/preloader'
import { CustomCursor } from '@/components/custom-cursor'
import { SmoothScroll } from '@/components/smooth-scroll'
import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { About } from '@/components/about'
import { SkillsMatrix } from '@/components/skills-matrix'
import { TechStack } from '@/components/tech-stack'
import { Projects } from '@/components/projects'
import { Collab } from '@/components/collab'
import { GithubStats } from '@/components/github-stats'
import { Timeline } from '@/components/timeline'
import { Education } from '@/components/education'
import { Certifications } from '@/components/certifications'
import { Services } from '@/components/services'
import { Testimonials } from '@/components/testimonials'
import { Contact } from '@/components/contact'
import { Footer } from '@/components/footer'
import type { PortfolioData } from '@/lib/github'
import type { PortfolioContent } from '@/lib/content-types'
import { ContentProvider } from '@/components/content-context'

export function Home({ content, data }: { content: PortfolioContent; data: PortfolioData }) {
  const [ready, setReady] = useState(false)

  return (
    <ContentProvider content={content}>
      <Preloader onDone={() => setReady(true)} />
      <CustomCursor />
      <SmoothScroll />
      <Nav />
      <main>
        <Hero ready={ready} />
        <Marquee />
        <About />
        <SkillsMatrix />
        <TechStack />
        <Projects projects={data.projects} planned={data.planned} />
        <Collab />
        <GithubStats stats={data.stats} syncedAt={data.syncedAt} />
        <Timeline />
        <Education />
        <Certifications />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </ContentProvider>
  )
}
