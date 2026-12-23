import Link from 'next/link'
import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Need = { title: string; list: string[]; link: { label: string; href: string } }

/** What a customer comes for, each with the part of the site that answers it. */
export const Needs: React.FC<SectionProps & { items: Need[]; note: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="needs">
      {items.map((n) => (
        <li className="card" key={n.title}>
          <h3>{joined(n.title)}</h3>
          <ul className="bullets">
            {n.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
          <Link href={n.link.href}>{n.link.label}</Link>
        </li>
      ))}
    </ul>
    <p>
      <Md>{note}</Md>
    </p>
  </Section>
)
