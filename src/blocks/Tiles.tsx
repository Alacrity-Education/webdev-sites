import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image: Media; focus?: string; whole?: boolean }

/** Services, each with a photo from the company's own sites, leading to its page. */
export const Tiles: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="tiles">
      {items.map((i) => (
        <li key={i.href}>
          <Picture className={i.whole ? 'whole' : undefined} focus={i.focus} media={i.image} sizes="(max-width: 640px) 120px, (max-width: 1024px) 45vw, 290px" />
          <div>
            <h3>
              <A href={i.href}>{joined(i.title)}</A>
            </h3>
            <p>{joined(i.text)}</p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
