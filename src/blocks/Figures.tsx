import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { id: string; title: string; text?: string[]; list?: string[]; image: Media }

/** One product under another: picture and description. */
export const Figures: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="figures">
      {items.map((i) => (
        <article id={i.id} key={i.id}>
          <div className="plate">
            <Picture media={i.image} />
          </div>
          <div className="prose">
            <h2>{joined(i.title)}</h2>
            <Paragraphs list={i.list} text={i.text} />
          </div>
        </article>
      ))}
    </div>
  </Section>
)
