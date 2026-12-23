import React from 'react'
import { joined, Md } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { image: PhotoData; title: string; text: string }[]; note?: string }

/** Certificates or diplomas: the picture, with what it says written out below. */
export const Documents: React.FC<Props> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((i) => (
        <li key={i.title}>
          <Photo photo={i.image} />
          <h3>{joined(i.title)}</h3>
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
