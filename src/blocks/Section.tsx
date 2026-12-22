import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import type { Lang } from '@/types'

export type SectionProps = { lang: Lang; title?: string; id?: string; intro?: string[]; note?: string; tone?: 'brand' }

/** Every section of a page: heading, optional intro, content, optional source note; on cream or on maroon. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ lang, title, id, intro, note, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">
      {(title || intro) && (
        <div className="section-head">
          {title && <h2>{joined(title)}</h2>}
          <Paragraphs lang={lang} text={intro} />
        </div>
      )}
      {children}
      {note && (
        <p className="note">
          <Md lang={lang}>{note}</Md>
        </p>
      )}
    </div>
  </section>
)
