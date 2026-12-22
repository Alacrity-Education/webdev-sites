import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Product = { title: string; text: string; list: string[]; image: Media }

/** Caparol products. The published pictures are 120 px wide and are shown at that size. */
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((p) => (
        <li key={p.title}>
          <Picture media={p.image} />
          <div>
            <h2>{joined(p.title)}</h2>
            <p>{joined(p.text)}</p>
            {p.list.length > 0 && (
              <ul className="bullets">
                {p.list.map((l) => (
                  <li key={l}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
