import Link from 'next/link'
import React from 'react'
import { FamilyIcon } from '@/components/FamilyIcon'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { icon: string; title: string; text: string; href: string; id?: string }

/** The five product families, in the order of the company's own menu. The whole row is the link. */
export const Families: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="families">
      {items.map((i) => (
        <li id={i.id} key={i.title}>
          <FamilyIcon name={i.icon} />
          <h3>{i.href.startsWith('/') ? <Link href={i.href}>{i.title}</Link> : <a href={i.href}>{i.title}</a>}</h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
