import React from 'react'
import Link from 'next/link'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { title: string; text: string; href: string; image: Media; focus?: string }[]; more?: string }

/** What is to be cleaned, each with a photo and its page, then a line with the other services. */
export const Places: React.FC<Props> = ({ items, more, ...section }) => (
  <Section {...section} wide>
    <ul className="places">
      {items.map((i) => (
        <li key={i.href}>
          <Picture focus={i.focus} media={i.image} />
          <h3>
            <Link href={i.href}>{joined(i.title)}</Link>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
    {more && (
      <p className="more">
        <Md>{more}</Md>
      </p>
    )}
  </Section>
)
