import React from 'react'
import { getFund } from './content'
import { describe } from './describe'
import { CopyIban, Status } from './Office'
import type { Block, LinkItem } from './types'
import { A, Actions, Inline, Paragraphs, keep } from './ui'

const Text: React.FC<{ text?: string; className: string }> = ({ text, className }) =>
  text ? (
    <p className={className}>
      <Inline text={text} />
    </p>
  ) : null

const Facts: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <dl className="facts">
    {rows.map(([k, v], i) => (
      <div key={i}>
        <dt>{keep(k)}</dt>
        <dd>
          <Inline text={v} />
        </dd>
      </div>
    ))}
  </dl>
)

async function Body(b: Block) {
  const f = await getFund()
  switch (b.blockType) {
    case 'prose':
      return (
        <div className="prose">
          <Paragraphs body={b.body} />
        </div>
      )
    case 'list': {
      const List = b.ordered ? 'ol' : 'ul'
      return (
        <List className={`plain-list${b.ordered ? ' is-ordered' : ''}${b.columns ? ' is-columns' : ''}`}>
          {b.items.map((t, i) => (
            <li key={i}>
              <Inline text={t} />
            </li>
          ))}
        </List>
      )
    }
    case 'tasks':
      return (
        <ul className="tasks">
          {b.items.map((t) => (
            <li key={t.href}>
              <h3>
                <A href={t.href}>{keep(t.title)}</A>
              </h3>
              <p>{keep(t.text)}</p>
            </li>
          ))}
        </ul>
      )
    case 'rows':
      return (
        <ol className="rows">
          {b.items.map((r) => (
            <li key={r.when + r.title}>
              <p className="when">{keep(r.when)}</p>
              <div>
                <h3>{r.href ? <A href={r.href}>{keep(r.title)}</A> : keep(r.title)}</h3>
                {r.text && (
                  <p>
                    <Inline text={r.text} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ol>
      )
    case 'facts':
      return <Facts rows={b.rows} />
    case 'table':
      // On phones each row becomes a small block, with the column name before every value.
      return (
        <table>
          <thead>
            <tr>
              {b.head.map((h) => (
                <th scope="col" key={h}>
                  {keep(h)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {b.rows.map((r) => (
              <tr key={r.join()}>
                <th scope="row">
                  <Inline text={r[0]!} />
                </th>
                {r.slice(1).map((c, i) => (
                  <td key={i} data-label={b.head[i + 1]}>
                    <Inline text={c} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>{b.label ?? 'De completat de C.A.R.P. Galați'}:</strong> <Inline text={b.body} />
        </p>
      )
    case 'hours':
      return (
        <>
          <dl className="first-facts">
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={f.contact.phoneHref}>{f.contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Program cu publicul</dt>
              <dd>{describe(f.hours)}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${f.contact.email}`}>{f.contact.email}</a>
              </dd>
            </div>
          </dl>
          <Status hours={f.hours} />
        </>
      )
    case 'offices':
      return (
        <ul className="offices">
          {f.offices.map((o) => (
            <li key={o.name}>
              <h3>{o.name}</h3>
              <p className="address">{keep(o.address)}</p>
              <p>{keep(o.detail)}</p>
              <p>
                <A href={o.map}>Căutați adresa pe hartă</A>
              </p>
            </li>
          ))}
        </ul>
      )
    case 'account':
      return (
        <div className="account">
          <p className="iban">
            {f.account.iban.split(' ').map((g, i) => (
              <React.Fragment key={i}>
                <span>{g}</span>{' '}
              </React.Fragment>
            ))}
          </p>
          <p>{keep(f.account.bank)}</p>
          <CopyIban iban={f.account.iban} />
          <h3>Ce scrieți la detaliile plății</h3>
          <ul className="plain-list">
            {f.account.details.map((d) => (
              <li key={d}>{keep(d)}</li>
            ))}
          </ul>
          <p>
            <Inline text={f.account.confirm} />
          </p>
        </div>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

type Extras = { intro?: string; note?: string; links?: LinkItem[] }

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => {
      const { intro, note, links } = b as Extras
      return (
        <section key={i} id={b.anchor} className={`block${b.tint ? ' is-tint' : ''}${i > 0 && !b.heading ? ' is-more' : ''}`}>
          <div className="wrap">
            {b.heading && <h2>{keep(b.heading)}</h2>}
            <Text text={intro} className="intro" />
            <Body {...b} />
            <Text text={note} className="note after" />
            <Actions links={links} />
          </div>
        </section>
      )
    })}
  </>
)

/** Where the facts of the page come from. */
export const Sources: React.FC<{ items: LinkItem[]; checked: string }> = ({ items, checked }) => (
  <aside className="sources wrap" aria-label="Surse">
    <p>
      Sursa, pe site-ul oficial:{' '}
      {items.map((s, i) => (
        <React.Fragment key={s.href}>
          {i > 0 && ', '}
          <A href={s.href}>{keep(s.label)}</A>
        </React.Fragment>
      ))}
      . Citit la {keep(checked)}.
    </p>
  </aside>
)
