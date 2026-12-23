import React from 'react'
import { joined, Md, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { ShopPhones } from '@/components/ShopPhones'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Table = { caption?: string; cols?: string[]; rows: string[][] }
type Group = { id: string; title?: string; text?: string[]; tables?: Table[]; note?: string; after?: string[] }

const PriceTable: React.FC<Table & { label?: string }> = ({ caption, cols, rows, label }) => (
  <table aria-label={caption ? undefined : label} className={rows[0]!.length > 2 ? 'prices prices-3' : 'prices'}>
    {caption && <caption>{caption}</caption>}
    {cols && (
      <thead>
        <tr>
          {cols.map((c) => (
            <th key={c} scope="col">
              {joined(c)}
            </th>
          ))}
        </tr>
      </thead>
    )}
    <tbody>
      {rows.map(([head, ...cells]) => (
        <tr key={head}>
          <th scope="row">{joined(head!)}</th>
          {cells.map((c, i) => (
            <td key={i}>{joined(c)}</td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

/** A price list; its year stands in every heading, because links lead straight to one group. With several groups, an index of them stays beside the list, as on the company's own page. */
export const Prices: React.FC<SectionProps & { text: string; year: number; media: Media; groups: Group[] }> = ({ text, year, media, groups, title, ...section }) => (
  <Section {...section} title={title}>
    <p>
      <Md>{text}</Md>
    </p>
    <ShopPhones />
    <div className={groups.length > 1 ? 'price-list' : 'price-list price-one'}>
      <div className="price-side">
        {groups.length > 1 && (
          <nav aria-label="Categorii de tarife">
            <ul className="links">
              {groups.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>{g.title}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <Picture media={media} />
      </div>
      <div>
        {groups.map((g) => (
          <section className="price-group" id={g.id} key={g.id}>
            {g.title && <h3>{joined(g.tables ? `${g.title} (prețuri din ${year})` : g.title)}</h3>}
            <Paragraphs text={g.text} />
            {g.tables?.map((t, i) => (
              <PriceTable key={i} label={g.title ?? title} {...t} />
            ))}
            {g.note && <p className="note">{joined(g.note)}</p>}
            <Paragraphs text={g.after} />
          </section>
        ))}
      </div>
    </div>
  </Section>
)
