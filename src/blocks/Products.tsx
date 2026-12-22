import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Spec = { label: string; text: string }
type Item = {
  id?: string
  title: string
  text?: string[]
  list?: string[]
  specs?: Spec[]
  image?: Media
  actions?: Action[]
}

export const Specs: React.FC<{ items: Spec[] }> = ({ items }) => (
  <dl className="facts">
    {items.map((i) => (
      <div key={i.label}>
        <dt>{i.label}</dt>
        <dd>
          <Md>{i.text}</Md>
        </dd>
      </div>
    ))}
  </dl>
)

/** One row per product: the picture the company shows, at its own size, beside its description. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ul className="products">
        {items.map((p) => (
          <li id={p.id} key={p.title}>
            <div className="product-picture">{p.image && <Picture media={p.image} />}</div>
            <div className="stack">
              <H>{p.title}</H>
              <Paragraphs text={p.text} />
              {p.list && (
                <ul className="bullets">
                  {p.list.map((l) => (
                    <li key={l}>
                      <Md>{l}</Md>
                    </li>
                  ))}
                </ul>
              )}
              {p.specs && <Specs items={p.specs} />}
              <Buttons actions={p.actions} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  )
}
