import React from 'react'
import { Sheets } from '@/components/Items'
import { joined } from '@/components/Md'
import { Shot } from '@/components/Shot'
import { getCategories } from '@/data/site'
import type { Item } from '@/types'

const Table: React.FC<{ item: Item; rows: string[][] }> = ({ item, rows: [head, ...body] }) => (
  <table className={head!.length > 3 ? 'data data-wide' : 'data'}>
    <caption className="sr">Date tehnice {item.name}</caption>
    <thead>
      <tr>
        {head!.map((h, n) => (
          <th key={h} scope="col">
            {n ? h : 'Date tehnice'}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {body.map(([name, ...cells]) => (
        <tr key={name}>
          <th scope="row">{name}</th>
          {cells.map((c, n) => (
            <td data-label={head![n + 1]} key={n}>
              {c}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

/** Gate automation: every category is a section, every model has its picture, text and technical data. */
export async function Models() {
  const list = await getCategories('automatizari')
  return (
    <>
      {list.map((c) => (
        <section className="band models" id={c.slug} key={c.slug}>
          <div className="wrap">
            <h2>{c.title}</h2>
            {c.parts.flatMap((p) => p.items).map((i) => (
              <article className="model" key={i.id}>
                <div className="shot">{i.shot && <Shot alt={i.name} shot={i.shot} />}</div>
                <div className="model-text">
                  <h3>{i.name}</h3>
                  {i.text && <p>{joined(i.text)}</p>}
                  {i.versions && (
                    <ul className="bullets">
                      {i.versions.map((v) => (
                        <li key={v}>{joined(v)}</li>
                      ))}
                    </ul>
                  )}
                  {i.sheets && <Sheets item={i} />}
                </div>
                {i.table && <Table item={i} rows={i.table} />}
              </article>
            ))}
          </div>
        </section>
      ))}
    </>
  )
}
