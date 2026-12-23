import Link from 'next/link'
import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Tile = Photo & { title: string; text?: string; href?: string }

/** Works with a photo, a name and a line of text; with `href` the whole tile is a link. */
export const Tiles: React.FC<SectionProps & { tiles: Tile[]; actions?: Action[] }> = ({ tiles, actions, ...section }) => (
  <Section {...section}>
    <ul className="tiles">
      {tiles.map((t) => {
        const body = (
          <>
            <Picture focus={t.focus} media={t.image} />
            <strong>{joined(t.title)}</strong>
            {t.text && <span>{joined(t.text)}</span>}
          </>
        )
        return <li key={t.image.id}>{t.href ? <Link href={t.href}>{body}</Link> : body}</li>
      })}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)
