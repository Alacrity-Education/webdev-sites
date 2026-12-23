import React from 'react'
import { A, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Partner = { name: string; text?: string; href?: string; site?: string; image: Media }

/** Makers of the materials: logo, name and what the company writes about them. */
export const Partners: React.FC<SectionProps & { items: Partner[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="partners">
      {items.map((p) => (
        <li key={p.name}>
          <Picture media={p.image} />
          <div>
            <h3>{p.name}</h3>
            {p.text && (
              <p>
                <Md>{p.text}</Md>
              </p>
            )}
            {p.href && (
              <p>
                <A href={p.href}>{p.site}</A>
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
