import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

type Part = { title: string; text?: string[]; list?: string[]; image?: PhotoData }

/** What a system is made of: one row for each device. */
export const Parts: React.FC<SectionProps & { items: Part[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="parts">
      {items.map((i) => (
        <li key={i.title}>
          {i.image && (
            <span className="tile-photo">
              <Photo photo={i.image} />
            </span>
          )}
          <div className="prose">
            <h3>{joined(i.title)}</h3>
            <Paragraphs text={i.text} />
            {i.list && <Bullets list={i.list} />}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
