import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Sym } from '@/components/Symbols'
import type { Service } from '@/types'
import { Section, type SectionProps } from './Section'

/** The four services with their symbols from the diagram. */
export const Services: React.FC<SectionProps & { items: Service[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href}>
            <Sym name={s.symbol} />
            <span>
              <strong>{joined(s.name)}</strong>
              <span>{joined(s.text)}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  </Section>
)
