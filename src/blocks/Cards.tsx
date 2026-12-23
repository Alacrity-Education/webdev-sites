import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; media: Media; href: string }

export const Cards: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="cards">
      {items.map((c) => (
        <Link className="card" href={c.href} key={c.href}>
          <Picture media={c.media} />
          <h3>{joined(c.title)}</h3>
          <p>{joined(c.text)}</p>
        </Link>
      ))}
    </div>
  </Section>
)
