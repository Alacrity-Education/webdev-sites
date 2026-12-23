import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Vehicle } from '@/components/Vehicle'
import { getCategories } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The five product groups, each with its drawing. */
export const Range: React.FC<SectionProps> = async (section) => (
  <Section {...section}>
    <ul className="range">
      {(await getCategories()).map((c) => (
        <li key={c.slug}>
          <Link href={`/produse/${c.slug}`}>
            <Vehicle id={`gama-${c.slug}`} kind={c.slug} />
            <span>
              <strong>{c.title}</strong>
              <span>{joined(c.short)}</span>
              <span className="muted">{c.models.map((m) => m.name).join(', ')}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)
