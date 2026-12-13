'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { PortfolioContent } from '@/lib/content-types'

const ContentContext = createContext<PortfolioContent | null>(null)

export function ContentProvider({
  content,
  children,
}: {
  content: PortfolioContent
  children: ReactNode
}) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>
}

export function useContent(): PortfolioContent {
  const value = useContext(ContentContext)
  if (!value) throw new Error('useContent doit être utilisé dans <ContentProvider>')
  return value
}

/** Rend « [[vert]] » et « {{orange}} » dans un texte simple. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]+\]\]|\{\{[^}]+\}\})/g)
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('[[') && part.endsWith(']]'))
          return (
            <span key={i} className="text-phosphor">
              {part.slice(2, -2)}
            </span>
          )
        if (part.startsWith('{{') && part.endsWith('}}'))
          return (
            <span key={i} className="text-amber">
              {part.slice(2, -2)}
            </span>
          )
        return <span key={i}>{part}</span>
      })}
    </>
  )
}
