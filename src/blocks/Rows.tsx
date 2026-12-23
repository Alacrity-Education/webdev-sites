import Link from 'next/link'
import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A name on the left, a sentence on the right, one line each. With `href` the name is a link. */
export const Rows: React.FC<SectionProps & { items: { name: string; text: string; href?: string }[]; note?: string }> = ({ items, note, ...section }) => {
  const Name = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="rows">
        {items.map((i) => (
          <li key={i.name}>
            <Name>{i.href ? <Link href={i.href}>{joined(i.name)}</Link> : joined(i.name)}</Name>
            <p>{joined(i.text)}</p>
          </li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
    </Section>
  )
}
