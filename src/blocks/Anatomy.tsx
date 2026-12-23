import React from 'react'
import { joined, Md } from '@/components/Md'
import { Crop } from '@/components/Picture'
import type { Media, Window } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { at: [number, number]; title: string; text: string }

/** The trolley with its leader lines; each line ends in a number explained in the list. */
export const Anatomy: React.FC<SectionProps & { image: Media; window: Window; items: Item[] }> = ({ image, window, items, ...section }) => (
  <Section {...section}>
    <div className="anatomy">
      <div className="anatomy-photo">
        <Crop alt={image.alt} media={image} window={window} />
        {items.map(({ at: [x, y] }, i) => (
          <span aria-hidden="true" className="num" key={y + x} style={{ left: `${x}%`, top: `${y}%` }}>
            {i + 1}
          </span>
        ))}
      </div>
      <ol className="anatomy-list">
        {items.map((p, i) => (
          <li key={p.title}>
            <span aria-hidden="true" className="num">
              {i + 1}
            </span>
            <h3>{joined(p.title)}</h3>
            <p>
              <Md>{p.text}</Md>
            </p>
          </li>
        ))}
      </ol>
    </div>
  </Section>
)
