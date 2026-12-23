import Link from 'next/link'
import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Kind = { title: string; href: string; image: Media; text: string }

/** Kinds of buildings, each with a photo of a work and a link to the full list. */
export const Kinds: React.FC<SectionProps & { items: Kind[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="kinds">
      {items.map((k) => (
        <li key={k.href}>
          <Picture media={k.image} />
          <h3>
            <Link href={k.href}>{joined(k.title)}</Link>
          </h3>
          <p>{joined(k.text)}</p>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
