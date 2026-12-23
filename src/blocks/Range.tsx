import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text: string; href: string; image: Media }

/** Kinds of machines, grouped by the manufacturer, as in the company's own menu. */
export const Range: React.FC<SectionProps & { groups: { name: string; text: string; logo?: Media; items: Item[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="range" key={g.name}>
        <div className="range-head">
          {g.logo && <Picture media={g.logo} />}
          <h3>{g.name}</h3>
          <p>
            <Md>{g.text}</Md>
          </p>
        </div>
        <ul className="machines">
          {g.items.map((i) => (
            <li key={i.name}>
              <span className="machine-pic">
                <Picture media={i.image} />
              </span>
              <h4>
                <A href={i.href}>{i.name}</A>
              </h4>
              <p>{joined(i.text)}</p>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </Section>
)
