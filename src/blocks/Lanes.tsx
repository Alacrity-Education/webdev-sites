import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The product groups, each with a photo and a link to its list. */
export const Lanes: React.FC<SectionProps & { items: { title: string; href: string; text: string; image: Media; focus?: string }[]; note?: string }> = ({
  items,
  note,
  ...section
}) => (
  <Section {...section}>
    <ul className="lanes">
      {items.map((i) => (
        <li key={i.href}>
          <Picture focus={i.focus} media={i.image} />
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
    {note && (
      <p className="muted">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
