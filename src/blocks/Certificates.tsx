import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Scanned certificates, each opening at full size. */
export const Certificates: React.FC<SectionProps & { items: { image: Media; title: string; number: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="certificates">
      {items.map(({ image, title, number }) => (
        <li key={image.id}>
          <a href={image.url}>
            <Picture media={image} />
            <strong>{joined(title)}</strong>
            <span>{number}</span>
          </a>
        </li>
      ))}
    </ul>
  </Section>
)
