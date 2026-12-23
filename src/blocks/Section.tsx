import React from 'react'
import { joined } from '@/components/Md'
import type { Lang } from '@/types'

export type SectionProps = { lang: Lang; title?: string; id?: string; tone?: 'pale' }

/** Every section of a page: heading and content, on white or on the pale tint. `side` puts the heading beside the content. */
export const Section: React.FC<SectionProps & { side?: boolean; children?: React.ReactNode }> = ({ title, id, tone, side, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap${side ? ' side' : ''}`}>
      {title && <h2>{joined(title)}</h2>}
      {children}
    </div>
  </section>
)
