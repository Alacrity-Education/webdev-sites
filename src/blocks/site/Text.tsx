import React from 'react'

import type { Img, LinkItem } from '@/components/site/content'
import { Buttons, DocList, Missing, Part, Photo, Rich, tie } from '@/components/site/ui'

type Common = { heading?: string; id?: string }

export const Text: React.FC<
  Common & { paragraphs?: string[]; list?: string[]; after?: string[]; missing?: string; links?: LinkItem[] }
> = ({ paragraphs = [], list, after = [], missing, links, ...part }) => (
  <Part {...part}>
    {paragraphs.map((p) => (
      <p key={p}>
        <Rich text={p} />
      </p>
    ))}
    {list && (
      <ul className="bullets">
        {list.map((i) => (
          <li key={i}>
            <Rich text={i} />
          </li>
        ))}
      </ul>
    )}
    {after.map((p) => (
      <p key={p}>
        <Rich text={p} />
      </p>
    ))}
    {missing && <Missing>{missing}</Missing>}
    {links && <Buttons links={links} />}
  </Part>
)

export const Steps: React.FC<Common & { items: { title: string; text: string }[] }> = ({
  items,
  ...part
}) => (
  <Part {...part}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{s.title}</h3>
          <p>
            <Rich text={s.text} />
          </p>
        </li>
      ))}
    </ol>
  </Part>
)

/** Label and value, one under another. */
export const Rows: React.FC<Common & { items: [string, string][]; missing?: string }> = ({
  items,
  missing,
  ...part
}) => (
  <Part {...part}>
    <dl className="rows">
      {items.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>
            <Rich text={v} />
          </dd>
        </div>
      ))}
    </dl>
    {missing && <Missing>{missing}</Missing>}
  </Part>
)

/** Columns named in `numbers` (from 0) are aligned right. */
export const Table: React.FC<
  Common & {
    intro?: string
    columns: string[]
    rows: string[][]
    total?: string[]
    numbers?: number[]
    note?: string
  }
> = ({ intro, columns, rows, total, numbers = [], note, ...part }) => {
  const cls = (i: number) => (numbers.includes(i) ? 'num' : undefined)
  return (
    <Part {...part}>
      {intro && (
        <p>
          <Rich text={intro} />
        </p>
      )}
      <div className="table" role="region" aria-label={part.heading} tabIndex={0}>
        <table>
          <thead>
            <tr>
              {columns.map((c, i) => (
                <th key={c} scope="col" className={cls(i)}>
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r[0]}>
                {r.map((c, i) =>
                  i ? (
                    <td key={i} className={cls(i)}>
                      <Rich text={c} />
                    </td>
                  ) : (
                    <th key={i} scope="row">
                      <Rich text={c} />
                    </th>
                  ),
                )}
              </tr>
            ))}
          </tbody>
          {total && (
            <tfoot>
              <tr>
                {total.map((c, i) => (
                  <td key={i} className={cls(i)}>
                    {c}
                  </td>
                ))}
              </tr>
            </tfoot>
          )}
        </table>
      </div>
      {note && (
        <p className="small">
          <Rich text={note} />
        </p>
      )}
    </Part>
  )
}

export const Docs: React.FC<
  Common & { intro?: string; groups: { title?: string; items: LinkItem[] }[]; missing?: string }
> = ({ intro, groups, missing, ...part }) => (
  <Part {...part}>
    {missing && <Missing>{missing}</Missing>}
    {intro && (
      <p>
        <Rich text={intro} />
      </p>
    )}
    {groups.map((g, i) => (
      <div key={g.title ?? i} className="docs-group">
        {g.title && <h3>{g.title}</h3>}
        <DocList items={g.items} />
      </div>
    ))}
  </Part>
)

export const Names: React.FC<Common & { groups: { title: string; note?: string; items: string[] }[] }> = ({
  groups,
  ...part
}) => (
  <Part {...part}>
    {groups.map((g) => (
      <div key={g.title} className="docs-group">
        <h3>{g.title}</h3>
        {g.note && <p className="small">{g.note}</p>}
        <ul className={g.items.length > 8 ? 'bullets bullets--two' : 'bullets'}>
          {g.items.map((n) => (
            <li key={n}>{n}</li>
          ))}
        </ul>
      </div>
    ))}
  </Part>
)

export const People: React.FC<
  Common & { items: { name: string; role: string; image?: Img; docs?: LinkItem[] }[]; note?: string }
> = ({ items, note, ...part }) => (
  <Part {...part}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          {p.image && <Photo image={p.image} />}
          <div>
            <h3>{p.name}</h3>
            <p>{p.role}</p>
            {p.docs && <DocList items={p.docs} />}
          </div>
        </li>
      ))}
    </ul>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
  </Part>
)

export const Picture: React.FC<{ image: Img; caption: string }> = ({ image, caption }) => (
  <figure className="picture">
    <Photo image={image} />
    <figcaption>{tie(caption)}</figcaption>
  </figure>
)
