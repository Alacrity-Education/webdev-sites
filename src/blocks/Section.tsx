import React from 'react'
import { joined } from '@/components/Md'

export type SectionProps = { title?: string; id?: string; tone?: 'pale'; first?: boolean }

/** Every section of a page: heading, then content, on white or on the pale tint. */
export const Section: React.FC<SectionProps & { children?: React.ReactNode }> = ({ title, id, tone, first, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}${first ? ' band-first' : ''}`} id={id}>
    <div className="wrap">
      {title && <h2>{joined(title)}</h2>}
      {children}
    </div>
  </section>
)
