import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { joined, Paragraphs } from '@/components/Md'
import type { Lang, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { id?: string; title: string; image: Media; text?: string[]; facts?: Fact[]; after?: string[] }

/** Certificates and official announcements: the published image beside its content as text. */
export const Documents: React.FC<SectionProps & { items: Item[]; lang: Lang }> = ({ items, lang, ...section }) => (
  <Section {...section}>
    <ul className="documents">
      {items.map((d) => (
        <li id={d.id} key={d.title}>
          <a className="document-scan" href={d.image.url}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img alt={d.image.alt} decoding="async" height={d.image.height} loading="lazy" src={d.image.url} width={d.image.width} />
            <span className="more">{lang === 'ro' ? 'Deschide imaginea' : 'Open the image'}</span>
          </a>
          <div className="document-text">
            <h3>{joined(d.title)}</h3>
            <Paragraphs text={d.text} />
            {d.facts && <FactList items={d.facts} />}
            <Paragraphs text={d.after} />
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
