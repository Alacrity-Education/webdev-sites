import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { name: string; by?: string; href: string }

/** Home page: every service as a row that leads to its description. */
export const Services: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section} beside>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href}>
            <span className="services-name">{joined(s.name)}</span>
            {s.by && <span className="services-by">{s.by}</span>}
            <svg aria-hidden="true" height="18" viewBox="0 0 18 18" width="18">
              <path d="M2 9h13M10 3.5 15.5 9 10 14.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)
