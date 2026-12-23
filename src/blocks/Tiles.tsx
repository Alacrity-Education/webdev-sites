import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { label: string; text?: string; href: string; image: PhotoData }[]; more?: string; side?: boolean }

/** Services, each with the picture of its main device. The whole tile is the link. `side` puts the heading beside them. */
export const Tiles: React.FC<Props> = ({ items, more, side, ...section }) => (
  <Section {...section}>
    <ul className={side ? 'tiles tiles-side' : 'tiles'}>
      {items.map((i) => (
        <li key={i.href}>
          <span className="tile-photo">
            <Photo photo={{ ...i.image, alt: '' }} />
          </span>
          <h3>
            <A href={i.href}>{joined(i.label)}</A>
          </h3>
          {i.text && <p>{joined(i.text)}</p>}
        </li>
      ))}
    </ul>
    {more && (
      <p>
        <Md>{more}</Md>
      </p>
    )}
  </Section>
)
