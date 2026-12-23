import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; media: Media }

/** The fields of work, each hanging from one pipe: across the page on wide screens, down the side on phones. */
export const Services: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href}>
            <Picture media={s.media} sizes="(min-width: 1000px) 17rem, (min-width: 640px) 45vw, 85vw" />
            <h3>{joined(s.title)}</h3>
          </Link>
          <p>{joined(s.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
