import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Half = { title: string; text: string; image: Media; links: Action[] }

/** The two styles side by side, each with its rooms. */
export const Styles: React.FC<SectionProps & { halves: Half[] }> = ({ halves, ...section }) => (
  <Section {...section}>
    <div className="styles">
      {halves.map((h) => (
        <div key={h.title}>
          <Picture media={h.image} sizes="(min-width: 44rem) 38rem, 100vw" />
          <h3>{h.title}</h3>
          <p>{h.text}</p>
          <ul className="related">
            {h.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
