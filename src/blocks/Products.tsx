import React from 'react'
import { joined, Md } from '@/components/Md'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Product = { id: string; name: string; kind: string; text?: string[]; facts?: { label: string; value: string }[]; image: Media }

/** Every product in full. The pictures are 200 px wide at the source, so they are never enlarged. */
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((p) => (
        <li id={p.id} key={p.id}>
          <img alt={section.lang === 'ro' ? p.image.alt : p.name} height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
          <div>
            <h3>{p.name}</h3>
            <p className="kind">{joined(p.kind)}</p>
            {p.text?.map((t) => (
              <p key={t}>
                <Md lang={section.lang}>{t}</Md>
              </p>
            ))}
            {p.facts && (
              <dl>
                {p.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{joined(f.value)}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)

/** The whole collection in one row, for the front page. */
export const Range: React.FC<SectionProps & { items: { name: string; kind: string; href: string; image: Media }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="range">
      {items.map((p) => (
        <li key={p.href}>
          <a href={p.href}>
            <img alt="" height={p.image.height} loading="lazy" src={p.image.url} width={p.image.width} />
            <strong>{p.name}</strong>
          </a>
          <span>{joined(p.kind)}</span>
        </li>
      ))}
    </ul>
  </Section>
)

/** The aromatic plants, each with its drawing from public/plante. */
export const Plants: React.FC<SectionProps & { items: { name: string; drawing: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="plants">
      {items.map((p) => (
        <li key={p.drawing}>
          <img alt="" height="220" loading="lazy" src={`/plante/${p.drawing}.svg`} width="200" />
          <span>{p.name}</span>
        </li>
      ))}
    </ul>
  </Section>
)
