import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; tags?: string[]; image: Media; fit?: 'contain'; text?: string[]; lists?: { title?: string; items: string[] }[]; facts?: [string, string][] }

/** Varieties of one crop: photo, breeder, description and the published figures. A single one takes the full width. */
export const Varieties: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className={`cards ${items.length === 1 ? 'cards-one' : 'cards-variety'}`}>
      {items.map((v) => (
        <li className="card" key={v.name}>
          <div className={v.fit ? 'packshot' : 'shot'}>
            <Picture media={v.image} />
          </div>
          <div className="card-text">
            <h3>{v.name}</h3>
            {v.tags && (
              <ul className="tags">
                {v.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            )}
            <Paragraphs text={v.text} />
            {v.lists?.map((l) => (
              <React.Fragment key={l.title ?? 'l'}>
                {l.title && <h4>{l.title}</h4>}
                <ul className="bullets">
                  {l.items.map((i) => (
                    <li key={i}>
                      <Md>{i}</Md>
                    </li>
                  ))}
                </ul>
              </React.Fragment>
            ))}
            {v.facts && (
              <dl className="traits">
                {v.facts.map(([k, val]) => (
                  <div key={k}>
                    <dt>{k}</dt>
                    <dd>{joined(val)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
