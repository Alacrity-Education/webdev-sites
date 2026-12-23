import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Product photos in a row, each leading to its range. */
export const Tiles: React.FC<SectionProps & { items: { image: Media; label: string; note: string; href: string }[]; actions?: Action[] }> = ({
  items,
  actions,
  ...section
}) => (
  <Section {...section}>
    <ul className="tiles">
      {items.map((t) => (
        <li key={t.href}>
          <Link href={t.href}>
            <Picture media={t.image} />
            <strong>{joined(t.label)}</strong>
          </Link>
          <p>{joined(t.note)}</p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
