import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Area = { title: string; image: Media; text: string; link: Action }

/** The fields of work: small photo, text, link. */
export const Areas: React.FC<SectionProps & { items: Area[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="areas">
      {items.map((a) => (
        <li key={a.title}>
          <Picture media={a.image} />
          <div className="stack-xs">
            <h3>{joined(a.title)}</h3>
            <p>
              <Md>{a.text}</Md>
            </p>
            <p className="more">
              <A href={a.link.href}>{a.link.label}</A>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
