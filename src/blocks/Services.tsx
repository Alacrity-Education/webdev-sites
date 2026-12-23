import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { FactList, type Fact } from '@/components/FactList'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'

type Part = { id?: string; title?: string; text?: string[]; list?: string[]; terms?: Fact[]; after?: string[] }
type Item = Part & { id: string; title: string; parts?: Part[]; placeholder?: PlaceholderProps }

export const Bullets: React.FC<{ list: string[] }> = ({ list }) => (
  <ul className="bullets">
    {list.map((l) => (
      <li key={l}>
        <Md>{l}</Md>
      </li>
    ))}
  </ul>
)

const Body: React.FC<Part> = ({ text, list, terms, after }) => (
  <>
    <Paragraphs text={text} />
    {list && <Bullets list={list} />}
    {terms && <FactList items={terms} />}
    <Paragraphs text={after} />
  </>
)

/** One department: an index that stays beside its services on wide screens. */
export const Services: React.FC<{ items: Item[] }> = ({ items }) => (
  <div className="band">
    <div className="wrap services">
      <nav aria-label="Serviciile de pe această pagină">
        <ul>
          {items.map((i) => (
            <li key={i.id}>
              <a href={`#${i.id}`}>{joined(i.title)}</a>
            </li>
          ))}
        </ul>
      </nav>
      <div>
        {items.map((i) => (
          <section className="prose service" id={i.id} key={i.id}>
            <h2>{joined(i.title)}</h2>
            <Body {...i} />
            {i.parts?.map((p) => (
              <div className="prose part" id={p.id} key={p.title}>
                <h3>{joined(p.title!)}</h3>
                <Body {...p} />
              </div>
            ))}
            {i.placeholder && <PlaceholderBox {...i.placeholder} />}
          </section>
        ))}
      </div>
    </div>
  </div>
)
