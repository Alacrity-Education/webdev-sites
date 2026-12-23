import Link from 'next/link'
import React from 'react'
import { Art } from '@/components/Art'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; depth: number; chambers: number; uf: string; upto?: boolean }

/** The profile systems side by side, their depths drawn to one scale. */
export const Profiles: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="profiles">
      {items.map((i) => (
        <li key={i.href}>
          <Link href={i.href}>
            <Art bare chambers={i.chambers} depth={i.depth} kind="profil" />
            <h3>{joined(i.title)}</h3>
            <p>
              {i.depth} mm, {i.chambers} camere
            </p>
            <p>
              Uf {i.upto && 'până la '}
              <strong>{i.uf}</strong>
            </p>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)
