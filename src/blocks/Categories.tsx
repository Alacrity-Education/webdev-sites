import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media }

/** Product categories: photo, name, one sentence. The whole card is the link. */
export const Categories: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const Name = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="categories">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href}>
              <Picture media={i.image} />
              <Name>{i.title}</Name>
              <p>{joined(i.text)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
