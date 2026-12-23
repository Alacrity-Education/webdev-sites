import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Service = { title: string; id?: string; image: Media; intro?: string[]; facts?: Fact[]; text?: string[]; actions?: Action[] }

/** The two services, one under the other: a wide photo of the work on the left, what it covers on the right. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ items, ...section }) => {
  const Title = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      {items.map((s) => (
        <article className="service" id={s.id} key={s.title}>
          <Title>{joined(s.title)}</Title>
          <div>
            <Picture media={s.image} />
            <Paragraphs text={s.intro} />
          </div>
          <div>
            {s.facts && <FactList items={s.facts} />}
            <Paragraphs text={s.text} />
            <Buttons actions={s.actions} quiet />
          </div>
        </article>
      ))}
    </Section>
  )
}
