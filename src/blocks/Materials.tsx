import Link from 'next/link'
import React from 'react'
import type { Media } from '@/types'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

type Item = { kind: string; title: string; text: string; href: string; image: Media }

/** The three materials: for heat, for water, for noise. */
export const Materials: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="materials">
      {items.map((m) => (
        <li className="card" key={m.href}>
          <Picture media={m.image} />
          <div>
            <p className="kind">{m.kind}</p>
            <h3>
              <Link href={m.href}>{m.title}</Link>
            </h3>
            <p>
              <Md>{joined(m.text)}</Md>
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
