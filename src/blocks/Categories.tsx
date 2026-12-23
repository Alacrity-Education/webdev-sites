import Link from 'next/link'
import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The nine categories, as photo cards. */
export const Categories: React.FC<SectionProps & { items: { label: string; text: string; href: string; image: Media }[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((i) => (
          <li key={i.href}>
            <Picture media={i.image} />
            <H>
              <Link href={i.href}>{i.label}</Link>
            </H>
            <p>{i.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
