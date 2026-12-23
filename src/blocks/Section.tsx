import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import type { Lang } from '@/types'

export type SectionProps = { lang: Lang; title?: string; id?: string; intro?: string[]; tone?: 'pale' }

/** Every section of a page: heading, optional intro, content, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, title, id, intro, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs lang={lang} text={intro} />
        </div>
      )}
      {children}
    </div>
  </section>
)
