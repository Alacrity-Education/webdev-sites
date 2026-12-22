import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps, Source } from './Section'
import { End, type Common } from './Simple'

type Row = { name: string; note?: string; price: string }
type Table = { title?: string; valid: string; items: Row[] }

const Rows: React.FC<{ items: Row[] }> = ({ items }) => (
  <dl className="prices">
    {items.map((r) => (
      <div key={r.name}>
        <dt>
          {joined(r.name)}
          {r.note && <span className="note">{joined(r.note)}</span>}
        </dt>
        <dd>{r.price}</dd>
      </div>
    ))}
  </dl>
)

/** Published prices. Every table says from which date it is valid. One table, or several side by side in `groups`. */
export const Prices: React.FC<Common & Partial<Table> & { after?: string; groups?: Table[] }> = ({ valid, items, groups, after, actions, source, ...section }) => (
  <Section {...(section as SectionProps)}>
    {items && (
      <div className="price-table">
        <p className="valid">{valid}</p>
        <Rows items={items} />
      </div>
    )}
    {groups && (
      <div className="split">
        {groups.map((g) => (
          <div key={g.title}>
            <h3>{g.title}</h3>
            <p className="valid">{g.valid}</p>
            <Rows items={g.items} />
          </div>
        ))}
      </div>
    )}
    {after && (
      <Source>
        <Md>{after}</Md>
      </Source>
    )}
    <End actions={actions} source={source} />
  </Section>
)
