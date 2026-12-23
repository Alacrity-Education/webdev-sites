import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Doc = { image: Media; name: string; text: string[]; issued: string; until: string }

/** Scans from the company's website, each with its number, scope and the validity written on it. */
export const Documents: React.FC<SectionProps & { items: Doc[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li key={d.name}>
          <a aria-label={`${d.name}: deschide documentul scanat`} href={d.image.url}>
            <Picture media={d.image} />
          </a>
          <div className="stack-s">
            <h3>{joined(d.name)}</h3>
            <p>
              Emis la {joined(d.issued)}.<br />
              Valabil până la {joined(d.until)}.
            </p>
            <Paragraphs text={d.text} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
