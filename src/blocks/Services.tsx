import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Service = { title: string; href: string; list: string[] }

/** What the company does, one column per group; the title leads to its page. */
export const Services: React.FC<SectionProps & { groups: Service[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {groups.map((g) => (
        <li key={g.title}>
          <h3>
            <Link href={g.href}>{joined(g.title)}</Link>
          </h3>
          <ul>
            {g.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)
