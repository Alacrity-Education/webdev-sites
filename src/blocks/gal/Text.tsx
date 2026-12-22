import React from 'react'

import type { Img, LinkItem } from '@/components/gal/content'
import { Buttons, DocList, Figure, Missing, Part, Rich, tie } from '@/components/gal/ui'

type Common = { heading?: string; id?: string }

export const Text: React.FC<
  Common & {
    paragraphs?: string[]
    list?: string[]
    after?: string[]
    missing?: string
    links?: LinkItem[]
  }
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
            {rows.map((r, n) => (
              <tr key={n}>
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
    {missing && <Missing>{missing}</Missing>}
  </Part>
)

export const People: React.FC<
  Common & { items: { name: string; role: string }[]; note?: string; missing?: string }
> = ({ items, note, missing, ...part }) => (
  <Part {...part}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <h3>{p.name}</h3>
          <p>{p.role}</p>
        </li>
      ))}
    </ul>
    {note && (
      <p className="small">
        <Rich text={note} />
      </p>
    )}
    {missing && <Missing>{missing}</Missing>}
  </Part>
)

export const Picture: React.FC<{ image: Img }> = ({ image }) => (
  <Figure image={image} sizes="(max-width: 900px) 100vw, 800px" />
)
