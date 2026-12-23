import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import type { Lang } from '@/i18n'

export type SectionProps = { lang: Lang; title?: string; id?: string; intro?: string[]; tone?: 'pale' }

/** A band across the page with an optional title and introduction. */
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
