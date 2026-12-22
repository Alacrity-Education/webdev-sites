import Link from 'next/link'
import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image?: Media }

/** The product groups: cards when they have photos, otherwise a plain index beside the heading. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, title, text, tone }) =>
  items[0]!.image ? (
    <Section text={text} title={title} tone={tone}>
      <ul className="cards">
        {items.map((i) => (
          <li className="card" key={i.href}>
            <Picture media={{ ...i.image!, alt: '' }} />
            <h2>
              <Link href={i.href}>{i.title}</Link>
            </h2>
            <p>{i.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  ) : (
    <Section tone={tone}>
      <div className="index">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <ul>
          {items.map((i) => (
            <li key={i.href}>
              <Link href={i.href}>{i.title}</Link>
              <p>{i.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
