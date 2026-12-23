import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; image?: Media; whole?: boolean }

/** Products, each with a picture and a link to its page. */
export const Goods: React.FC<SectionProps & { items: Item[]; cols?: 2 | 3 | 4 }> = ({ items, cols = 3, ...section }) => (
  <Section {...section}>
    <ul className={`goods goods-${cols}`}>
      {items.map((i) => (
        <li key={i.href + i.title}>
          {i.image && (
            <div className={`goods-image${i.whole ? ' goods-whole' : ''}`}>
              <Picture media={i.image} sizes="(min-width: 56rem) 25vw, (min-width: 36rem) 50vw, 100vw" />
            </div>
          )}
          <h3>
            <A href={i.href}>{joined(i.title)}</A>
          </h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
