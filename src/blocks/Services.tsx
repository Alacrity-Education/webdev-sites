import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Service = { title: string; href: string; text: string; facts: Fact[]; image: Media; focus?: string }

/** The company's workshops, one row each: photo, what it does, the data a customer asks for first. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <Picture focus={s.focus} media={s.image} />
          <div>
            <h3>
              <A href={s.href}>{joined(s.title)}</A>
            </h3>
            <p>
              <Md>{s.text}</Md>
            </p>
            <FactList items={s.facts} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
