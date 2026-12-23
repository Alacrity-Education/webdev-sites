import React from 'react'
import { joined, Paragraphs } from '@/components/Md'

export type SectionProps = { title: string; id?: string; intro?: string[]; tone?: 'pale' }

/** Every section of a page, set like a data sheet: heading and intro on the left, content on the right. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, intro, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap sheet">
      <div className="sheet-head">
        <h2>{joined(title)}</h2>
        <Paragraphs text={intro} />
      </div>
      <div className="sheet-body">{children}</div>
    </div>
  </section>
)
