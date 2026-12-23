import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; id?: string; lines: string[] }

/** Products with their published details, beside a photo if there is one. */
export const Goods: React.FC<SectionProps & { items: Item[]; image?: Media; caption?: string }> = ({ items, image, caption, ...section }) => (
  <Section {...section}>
    <div className={image ? 'goods with-photo' : 'goods'}>
      <ul>
        {items.map((i) => (
          <li id={i.id} key={i.title}>
            <h3>{joined(i.title)}</h3>
            <div>
              {i.lines.map((l, n) => (
                <p key={n}>
                  <Md>{l}</Md>
                </p>
              ))}
            </div>
          </li>
        ))}
      </ul>
      {image && (
        <figure>
          <Picture media={image} />
          {caption && <figcaption>{joined(caption)}</figcaption>}
        </figure>
      )}
    </div>
  </Section>
)
