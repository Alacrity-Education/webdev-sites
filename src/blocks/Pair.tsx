import React from 'react'
import { A, List, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Side = { title: string; image: Media; text: string; list: string[]; link: Action }

/** The two materials side by side. */
export const Pair: React.FC<SectionProps & { items: Side[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="pair">
      {items.map((i) => (
        <article key={i.title}>
          <Picture media={i.image} />
          <h3>{i.title}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
          <List items={i.list} />
          <p>
            <A className="more" href={i.link.href}>
              {i.link.label}
            </A>
          </p>
        </article>
      ))}
    </div>
  </Section>
)
