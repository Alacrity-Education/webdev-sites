import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media; /** Says what the photo shows, when that is not the category itself. */ caption?: string }

/** Product categories: photo, name, one sentence. The whole card is the link. */
export const Categories: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const Name = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="categories">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href}>
              <span className="shown">
                <Picture media={i.image} />
                {i.caption && <span>{joined(i.caption)}</span>}
              </span>
              <Name>{i.title}</Name>
              <p>{joined(i.text)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  )
}
