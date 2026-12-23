import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string }

/** The six kinds of products and how each is made, beside one photo. */
export const Makes: React.FC<SectionProps & { items: Item[]; image: Media }> = ({ items, image, ...section }) => (
  <Section {...section}>
    <div className="makes">
      <ul>
        {items.map((i) => (
          <li key={i.href}>
            <h3>
              <A href={i.href}>{i.title}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
      <Picture media={image} sizes="(max-width: 60rem) 100vw, 32rem" />
    </div>
  </Section>
)
