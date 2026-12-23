import React from 'react'
import { getRange } from '@/data/site'
import { T } from '@/site/strings'
import type { Family, Lang, Product } from '@/types'
import { joined } from './Md'
import { Pack } from './Picture'

/** The olive beside a name: dark or green, like the ones in the company's catalogue. */
export const Olive: React.FC<{ kind: 'black' | 'green' }> = ({ kind }) => (
  <svg aria-hidden="true" className={`olive olive-${kind}`} height="14" viewBox="0 0 20 14" width="20">
    <ellipse cx="10" cy="7" rx="9.5" ry="6.5" />
  </svg>
)

const span = (p: Product) => {
  const all = p.calibres ?? []
  return all.length > 1 ? `${all[0]![0]} … ${all[all.length - 1]![0]}` : all[0]?.[0]
}

/** The products of one family, by group. */
export const Range: React.FC<{ family: Family; lang: Lang }> = async ({ family, lang }) => {
  const t = T[lang]
  const range = (await getRange()).find((f) => f.family === family)!
  return (
    <>
      {range.groups.map((g) => (
        <div className="group" id={g.id} key={g.id}>
          {range.groups.length > 1 && <h2>{g.title[lang]}</h2>}
          <ul className="products">
            {g.items.map((p) => (
              <li key={p.image.id}>
                <Pack lang={lang} media={p.image} />
                <h3>
                  {p.olive && <Olive kind={p.olive} />}
                  {joined(p.name[lang])}
                </h3>
                <p className="size">
                  {p.pack[lang]}, {p.size ? <strong>{joined(p.size[lang])}</strong> : t.ask}
                </p>
                {p.text && <p>{joined(p.text[lang])}</p>}
                {p.calibres &&
                  (p.calibres.length > 1 ? (
                    <p>
                      <a href="#calibre">
                        {p.calibres.length} {t.calibres}: {joined(span(p)!)}
                      </a>
                    </p>
                  ) : (
                    <p>
                      {t.calibre} {joined(span(p)!)}
                    </p>
                  ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </>
  )
}

/** One table for each product sold in several calibres. */
export const Calibres: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const t = T[lang]
  const items = (await getRange()).flatMap((f) => f.groups.flatMap((g) => g.items)).filter((p) => (p.calibres?.length ?? 0) > 1)
  return (
    <div className="calibres">
      {items.map((p) => (
        <table key={p.image.id}>
          <caption>
            {p.name[lang]}
            <span>
              {p.pack[lang]}, {joined(p.size![lang])}
            </span>
          </caption>
          <thead>
            <tr>
              <th scope="col">{t.range}</th>
              <th scope="col">{t.trade}</th>
            </tr>
          </thead>
          <tbody>
            {p.calibres!.map(([range, name]) => (
              <tr key={range}>
                <td>{joined(range)}</td>
                <td>{name || '–'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  )
}

/** Every product as a list that can be printed. */
export const Catalogue: React.FC<{ lang: Lang }> = async ({ lang }) => {
  const { cols, ask } = T[lang]
  return (
    <>
      {(await getRange()).map((f) => (
        <table className="catalogue" id={f.family} key={f.family}>
          <caption>
            <h2>{f.title[lang]}</h2>
          </caption>
          <thead>
            <tr>
              {cols.slice(0, f.family === 'olives' ? 4 : 3).map((c) => (
                <th key={c} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {f.groups.flatMap((g) => g.items).map((p) => (
              <tr key={p.image.id}>
                <th scope="row">
                  {p.olive && <Olive kind={p.olive} />}
                  {joined(p.name[lang])}
                </th>
                <td data-label={cols[1]}>{p.pack[lang]}</td>
                <td data-label={cols[2]}>{p.size ? joined(p.size[lang]) : ask}</td>
                {f.family === 'olives' && (
                  <td className={p.calibres ? undefined : 'none'} data-label={cols[3]}>
                    {p.calibres ? joined(span(p)!) : '–'}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </>
  )
}
