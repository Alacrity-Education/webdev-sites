import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

type Group = { title: string; list: string[] }
type Item = { title: string; id: string; text?: string[]; list?: string[]; groups?: Group[]; actions?: Action[]; photo?: Media }

/** The services, one under the other, each with its own address (#id). */
export const Rows: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="rows">
      {items.map((i) => (
        <section className={i.photo ? 'row row-photo' : 'row'} id={i.id} key={i.id}>
          <div className="prose">
            <h2>{joined(i.title)}</h2>
            <Paragraphs text={i.text} />
            <Bullets items={i.list} />
            {i.groups?.map((g) => (
              <div key={g.title}>
                <h3>{g.title}</h3>
                <Bullets items={g.list} />
              </div>
            ))}
            <Buttons actions={i.actions} />
          </div>
          {i.photo && <Picture media={i.photo} />}
        </section>
      ))}
    </div>
  </Section>
)
