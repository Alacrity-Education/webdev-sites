import Link from 'next/link'
import React from 'react'
import { A } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { image: Media; title: string; text: string; href: string }

/** Photo, title and one line; the whole card is the link. */
export const Cards: React.FC<SectionProps & { items: Card[]; more?: Action }> = ({ items, more, ...section }) => {
  const T = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className={items.length === 3 ? 'cards cards-3' : 'cards'}>
        {items.map((c) => (
          <li key={c.href}>
            <Link href={c.href}>
              <Picture alt="" media={c.image} />
              <T>{c.title}</T>
              <p>{c.text}</p>
            </Link>
          </li>
        ))}
      </ul>
      {more && (
        <p className="more">
          <A href={more.href}>{more.label}</A>
        </p>
      )}
    </Section>
  )
}
