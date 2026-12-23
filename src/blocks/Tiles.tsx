import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Tile = { title: string; text: string; href: string; image: Media; focus?: string; /** A cut-out on white: shown whole. */ whole?: boolean; /** The background of the lifting gear's pictures. */ tint?: boolean }

/** The product groups: two wide tiles, then three. Each tile is one link. */
export const Tiles: React.FC<SectionProps & { items: Tile[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="tiles">
      {items.map((t) => (
        <li className={t.tint ? 'tint' : undefined} key={t.href}>
          <A className={t.whole ? 'tile tile-whole' : 'tile'} href={t.href}>
            <Picture focus={t.focus} media={t.image} />
            <h3>{joined(t.title)}</h3>
            <p>{joined(t.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
