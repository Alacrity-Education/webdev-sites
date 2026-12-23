import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Product = { name: string; image: Media; rows: { label: string; value: string }[]; pdf?: string }

/** Catalogue products: picture with the dimensioned drawing, data, data sheet. `sample` is the finish, beside the intro. */
export const Products: React.FC<SectionProps & { items: Product[]; sample?: Media }> = ({ items, sample, title, intro, ...section }) => (
  <Section {...section}>
    <div className={sample ? 'finish' : undefined}>
      {sample && <Picture media={sample} />}
      <div className="section-head">
        {title && <h2>{joined(title)}</h2>}
        {intro?.map((p) => <p key={p}>{joined(p)}</p>)}
      </div>
    </div>
    <ul className="products">
      {items.map((p) => (
        <li key={p.name}>
          <Picture media={p.image} />
          <h3>{p.name}</h3>
          <dl>
            {p.rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                {r.value.split('\n').map((v) => (
                  <dd key={v}>{v}</dd>
                ))}
              </div>
            ))}
          </dl>
          {p.pdf && (
            <p>
              <A href={p.pdf}>
                Fișa tehnică<span className="sr"> {p.name}</span> (PDF)
              </A>
            </p>
          )}
        </li>
      ))}
    </ul>
  </Section>
)
