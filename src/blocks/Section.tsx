import React from 'react'
import { joined, Md } from '@/components/Md'

export type SectionProps = { title?: string; intro?: string; note?: string; id?: string; tone?: 'pale' | 'cyan' }

/** Every section of a page: heading, introduction, content and note, on white, pale grey or the cyan of the logo. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, intro, note, id, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap">
      {title && <h2>{joined(title)}</h2>}
      {intro && (
        <p className="intro">
          <Md>{intro}</Md>
        </p>
      )}
      {children}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </div>
  </section>
)
