import React from 'react'
import { joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import { T } from '@/i18n'
import type { Products } from '@/types'
import { Section, type SectionProps } from './Section'

/**
 * Products against tests. Every test that exists is a red node, and neighbouring nodes are joined
 * by grey rods, like the lattice in the logo. On phones each product lists its tests by name.
 */
export const Matrix: React.FC<SectionProps> = async (section) => {
  const { services, rows } = await getGlobal<Products>('products')
  const { lang } = section
  const t = T[lang]
  const has = (r: number, s: number) => !!rows[r]?.services.includes(services[s]?.key ?? '')
  return (
    <Section {...section}>
      <table className="matrix" role="table">
        <thead role="rowgroup">
          <tr role="row">
            <th role="columnheader" scope="col">
              {t.product}
            </th>
            {services.map((s) => (
              <th key={s.key} role="columnheader" scope="col">
                <a href={s.href[lang]}>{joined(s.label[lang])}</a>
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row, r) => (
            <tr key={row.label.ro} role="row">
              <th role="rowheader" scope="row">
                {joined(row.label[lang])}
              </th>
              {services.map((s, c) =>
                has(r, c) ? (
                  <td className={['on', has(r - 1, c) && 'up', has(r + 1, c) && 'down', has(r, c - 1) && 'left', has(r, c + 1) && 'right'].filter(Boolean).join(' ')} key={s.key} role="cell">
                    <span className="sr">{t.yes}</span>
                    <a className="matrix-name" href={s.href[lang]}>
                      {joined(s.label[lang])}
                    </a>
                  </td>
                ) : (
                  <td key={s.key} role="cell">
                    <span className="sr">{t.no}</span>
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </Section>
  )
}
