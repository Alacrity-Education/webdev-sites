import Link from 'next/link'
import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { title: string; items: { label: string; href: string; text: string }[] }

/** Home: what each group of visitors comes for. */
export const Paths: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="paths">
      {groups.map((g) => (
        <div key={g.title}>
          <h2>{g.title}</h2>
          <ul>
            {g.items.map((i) => (
              <li key={i.label}>
                <Link href={i.href}>
                  <strong>{joined(i.label)}</strong>
                  <span>{joined(i.text)}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
