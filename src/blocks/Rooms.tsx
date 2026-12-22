import Link from 'next/link'
import React from 'react'
import type { Media } from '@/types'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text?: string; href: string; image: Media }

/** Collections or rooms: one photo card for each. */
export const Rooms: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="rooms">
        {items.map((r) => (
          <li className="room" key={r.href}>
            <Picture media={r.image} />
            <H>
              <Link href={r.href}>{r.title}</Link>
            </H>
            {r.text && <p>{r.text}</p>}
          </li>
        ))}
      </ul>
    </Section>
  )
}
