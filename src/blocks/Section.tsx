import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import type { Lang } from '@/types'

export type SectionProps = { title?: string; id?: string; text?: string[]; tone?: 'pale' | 'slate'; lang: Lang }

/** A section across the page: heading, text, content. */
export const Section: React.FC<Omit<SectionProps, 'lang'> & { children?: React.ReactNode }> = ({ title, id, text, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || text) && (
        <div className="prose">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs text={text} />
        </div>
      )}
      {children}
    </div>
  </section>
)
