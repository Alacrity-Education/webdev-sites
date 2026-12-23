import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Tile = Photo & { title: string; href: string }

/** Works in photos: the first two large, the rest small. Each leads to the work in the portfolio. */
export const Mosaic: React.FC<SectionProps & { tiles: Tile[]; actions?: Action[] }> = ({ tiles, actions, ...section }) => (
  <Section {...section}>
    <ul className="mosaic">
      {tiles.map((t) => (
        <li key={t.image.id}>
          <Link href={t.href}>
            <Picture focus={t.focus} media={t.image} />
            <strong>{joined(t.title)}</strong>
            {t.caption && <span>{joined(t.caption)}</span>}
          </Link>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)
