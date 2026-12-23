import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Product = { name: string; kind: string; text?: string[]; list?: string[] }

/** The devices shown by the company: name, what it is, its description. */
export const Products: React.FC<SectionProps & { items: Product[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((p) => (
        <li key={p.name}>
          <div>
            <h3>{p.name}</h3>
            <p>{joined(p.kind)}</p>
          </div>
          <div className="prose">
            <Paragraphs text={p.text} />
            {p.list && (
              <ul className="dashes">
                {p.list.map((l) => (
                  <li key={l}>
                    <Md>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
