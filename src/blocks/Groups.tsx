import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { SillStack } from '@/components/SillDrawing'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; brand: string; text: string; href: string; image?: Media; sills?: number[] }

/** The product groups, each a wide row with its picture. */
export const Groups: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="groups">
      {items.map((g) => (
        <li key={g.href}>
          <Link href={g.href}>
            <span className="group-art">{g.sills ? <SillStack depths={g.sills} /> : <Picture media={g.image!} />}</span>
            <span className="group-text">
              <strong>{joined(g.title)}</strong>
              <span className="brand-name">{g.brand}</span>
              <span>{joined(g.text)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)
