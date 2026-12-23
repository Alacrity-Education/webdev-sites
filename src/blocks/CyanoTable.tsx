import React from 'react'
import table from '../../content/catalog/cianoacrilati.json'
import { type Lang, T } from '@/i18n'

/** Fourteen cyanoacrylate adhesives side by side. On phones each row becomes a small list, so no figure is hidden. */
export const CyanoTable: React.FC<{ lang: Lang }> = ({ lang }) => {
  const { title, columns, use } = table[lang]
  return (
    <section className="band wrap stack" id="tabel">
      <h2>{title}</h2>
      <p>{T[lang].confirm}</p>
      <p className="confirm">{T[lang].temperature}</p>
      <table className="compare">
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c} scope="col">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((r, i) => (
            <tr key={r[0]}>
              <th scope="row">{r[0]}</th>
              {[...r.slice(1), use[i]!].map((v, k) =>
                v ? (
                  <td data-label={columns[k + 1]} key={k}>
                    {lang === 'de' ? v.replace(/^Etil$/, 'Ethyl').replace(/^Metil$/, 'Methyl').replace(/^cca\. /, 'ca. ') : v}
                  </td>
                ) : (
                  <td className="empty" key={k} />
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  )
}
