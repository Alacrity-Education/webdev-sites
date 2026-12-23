import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import type { Lang } from '@/types'

export type SectionProps = { title?: string; id?: string; text?: string[]; lang: Lang }

/** A section inside a page: heading, text, content. */
export const Section: React.FC<Omit<SectionProps, 'lang'> & { children?: React.ReactNode }> = ({ title, id, text, children }) => (
  <section className="part" id={id}>
    {title && <h2>{joined(title)}</h2>}
    <Paragraphs text={text} />
    {children}
  </section>
)
