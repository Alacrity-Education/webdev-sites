import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type System = { title: string; href: string; depth: number; chambers: string; text: string; image: Media }

/** The profile systems side by side. The blue bar under each picture shows its depth, all at one scale. */
export const Systems: React.FC<SectionProps & { items: System[] }> = ({ items, ...section }) => {
  const deepest = Math.max(...items.map((i) => i.depth))
  return (
    <Section {...section}>
      <ul className="cards cards-3">
        {items.map((s) => (
          <li key={s.href}>
            <A className="card system" href={s.href}>
              <Picture media={s.image} />
              <span aria-hidden="true" className="depth" style={{ width: `${(s.depth / deepest) * 100}%` }} />
              <span className="depth-label">
                {s.depth} mm adâncime · {joined(s.chambers)}
              </span>
              <h3>{joined(s.title)}</h3>
              <p>{joined(s.text)}</p>
            </A>
          </li>
        ))}
      </ul>
    </Section>
  )
}
