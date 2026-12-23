import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image: Media; photo?: boolean; focus?: string }

/** Links to other pages. `photo` fills the top of the card; product pictures stay whole, on white. */
export const Cards: React.FC<SectionProps & { items: Item[]; small?: boolean }> = ({ items, small, ...section }) => (
  <Section {...section}>
    <ul className="cards" data-n={items.length}>
      {items.map((i) => (
        <li className={`card${i.photo ? ' card-photo' : ''}${small ? ' card-brand' : ''}`} key={i.href}>
          <Picture alt="" focus={i.focus} media={i.image} />
          <h3>
            <Link href={i.href}>{joined(i.title)}</Link>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
