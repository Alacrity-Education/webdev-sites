import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Fact, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { id: string; title: string; text?: string[]; list?: string[]; image?: Media; facts?: Fact[] }

/** One product under another: picture, description, published figures. */
export const Specs: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className={`specs${items.some((i) => i.image) ? ' with-image' : ''}`}>
      {items.map((i) => (
        <article className="spec" id={i.id} key={i.id}>
          {i.image && <Picture className={i.image.height > i.image.width ? 'cut' : ''} media={i.image} />}
          <div className="prose">
            {section.title ? <h3>{joined(i.title)}</h3> : <h2 className="as-h3">{joined(i.title)}</h2>}
            <Paragraphs list={i.list} text={i.text} />
          </div>
          {i.facts && (
            <dl>
              {i.facts.map((f) => (
                <div key={f.label}>
                  <dt>{joined(f.label)}</dt>
                  <dd>{joined(f.value)}</dd>
                </div>
              ))}
            </dl>
          )}
        </article>
      ))}
    </div>
  </Section>
)
