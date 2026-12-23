import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

const num = (s: string) => Number(s.replace(',', '.'))

/** Heat loss (U) for each thickness of foam. Yellow is the foam, as in the company's drawings. */
export const UValues: React.FC<SectionProps & { base: string; tables: { title?: string; rows: [string, string][] }[] }> = ({
  base,
  tables,
  ...section
}) => (
  <Section {...section} intro={['Valoarea U arată câtă căldură trece prin construcție. Cu cât este mai mică, cu atât izolația este mai bună.', base]}>
    <div className={tables.length > 1 ? 'uvalues uvalues-2' : 'uvalues'}>
      {tables.map((t) => {
        const max = Math.max(...t.rows.map(([, v]) => num(v)))
        return (
          <table key={t.title ?? 'u'}>
            {t.title && <caption>{joined(t.title)}</caption>}
            <thead>
              <tr>
                <th scope="col">Spumă</th>
                <th colSpan={2} scope="col">
                  U, în W/(m²·K)
                </th>
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([label, value]) => (
                <tr className={/^\d/.test(label) ? undefined : 'bare'} key={label}>
                  <th scope="row">{label.replace(' mm', ' mm')}</th>
                  <td>{value}</td>
                  <td aria-hidden="true" className="bar">
                    <span style={{ width: `${(num(value) / max) * 100}%` }} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )
      })}
    </div>
    <p className="note">Valori calculate pentru Elastopor H cu λ = 0,028 W/(m·K). Grosimea potrivită pentru clădirea dumneavoastră se stabilește la ofertă.</p>
  </Section>
)

type Layer = { label: string; value: string; n: number; note: string }

/** Thickness of other materials beside 3 cm of foam, drawn to scale. */
export const Compare: React.FC<SectionProps & { base: Layer; items: Layer[] }> = ({ base, items, ...section }) => {
  const max = Math.max(...items.map((i) => i.n))
  return (
    <Section {...section}>
      <ul className="compare">
        {[base, ...items].map((l, i) => (
          <li className={i ? undefined : 'foam'} key={l.label}>
            <p>
              <strong>{l.value}</strong> {l.label} <span className="note">({l.note})</span>
            </p>
            <span aria-hidden="true" className="layer" style={{ width: `${(l.n / max) * 100}%` }} />
          </li>
        ))}
      </ul>
    </Section>
  )
}

export const Related: React.FC<SectionProps & { items: { label: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="bullets bullets-2">
      {[...items, { label: 'Toate aplicațiile', href: '/aplicatii' }].map((i) => (
        <li key={i.href}>
          <Md>{`[${i.label}](${i.href})`}</Md>
        </li>
      ))}
    </ul>
  </Section>
)
