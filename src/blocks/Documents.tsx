import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import type { Photo as PhotoData } from '@/types'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { image: PhotoData; full: string; title: string; text: string[] }[]; placeholder?: PlaceholderProps }

/** Licence and certificates: the scan, with what it says and until when written out below. */
export const Documents: React.FC<Props> = ({ items, placeholder, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((i) => (
        <li key={i.title}>
          <a href={i.full}>
            <Photo photo={i.image} />
            <span className="sr"> (scanarea întreagă, pe alt site)</span>
          </a>
          <h3>{joined(i.title)}</h3>
          <Paragraphs text={i.text} />
        </li>
      ))}
    </ul>
    {placeholder && <PlaceholderBox {...placeholder} />}
  </Section>
)
