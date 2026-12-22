import React from 'react'
import { getBranch } from './content'
import { CopyIban, HolidayHours, HolidayNote, Notices, WeekHours } from './Office'
import type { Block, LinkItem, Row } from './types'
import { A, Actions, Inline, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

const Note: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="note after">
      <Inline text={text} />
    </p>
  ) : null

const LinkList: React.FC<{ items: LinkItem[]; columns?: boolean }> = ({ items, columns }) => (
  <ul className={`link-list${columns ? ' is-columns' : ''}`}>
    {items.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <p className="note">{keep(l.note)}</p>}
      </li>
    ))}
  </ul>
)

const Rows: React.FC<{ items: Row[] }> = ({ items }) => (
  <ol className="rows">
    {items.map((r) => (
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

const Items: React.FC<{ items: string[]; ordered?: boolean; columns?: boolean }> = ({ items, ordered, columns }) => {
  const List = ordered ? 'ol' : 'ul'
  return (
    <List className={`plain-list${ordered ? ' is-ordered' : ''}${columns ? ' is-columns' : ''}`}>
      {items.map((t, i) => (
        <li key={i}>
          <Inline text={t} />
        </li>
      ))}
    </List>
  )
}

const Facts: React.FC<{ rows: [string, string][] }> = ({ rows }) => (
  <dl className="facts">
    {rows.map(([k, v]) => (
      <div key={k}>
        <dt>{keep(k)}</dt>
        <dd>
          <Inline text={v} />
        </dd>
      </div>
    ))}
  </dl>
)

/** On phones each row becomes a small block, with the column name before every value. */
const Table: React.FC<{ head: string[]; rows: string[][] }> = ({ head, rows }) => (
  <table>
    <thead>
      <tr>
        {head.map((h) => (
          <th scope="col" key={h}>
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((r) => (
        <tr key={r[0]}>
          <th scope="row">
            <Inline text={r[0]!} />
          </th>
          {r.slice(1).map((c, i) => (
            <td key={i} data-label={head[i + 1]}>
              <Inline text={c} />
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)

async function Render(b: Block) {
  const f = await getBranch()
  switch (b.blockType) {
    case 'prose': {
      const { heading, body, image, caption, links } = b as Of<'prose'>
      return (
        <div className={image ? 'split' : undefined}>
          <div className="prose">
            {heading && <h2>{keep(heading)}</h2>}
            <Paragraphs body={body} />
            <Actions links={links} />
          </div>
          {image && (
            <figure>
              <Picture image={image} />
              {caption && <figcaption>{keep(caption)}</figcaption>}
            </figure>
          )}
        </div>
      )
    }
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          <Items items={b.items} ordered={b.ordered} columns={b.columns} />
          <Note text={b.note} />
          <Actions links={b.links} />
        </>
      )
    case 'tasks':
      return (
        <>
          <Intro text={b.intro} />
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
        </>
      )
    case 'rows':
      return (
        <>
          <Intro text={b.intro} />
          <Rows items={b.items} />
          <Actions links={b.links} />
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <LinkList items={b.items} columns={b.columns} />
          {b.more && (
            <details>
              <summary>{b.more.label}</summary>
              <LinkList items={b.more.items} />
            </details>
          )}
        </>
      )
    case 'table':
      return (
        <>
          <Intro text={b.intro} />
          <Table head={b.head} rows={b.rows} />
          <Note text={b.note} />
        </>
      )
    case 'gallery':
      return (
        <ul className="gallery">
          {b.items.map((g) => (
            <li key={g.image.id}>
              <figure>
                <Picture image={g.image} />
                <figcaption>{keep(g.caption)}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de filială:</strong> <Inline text={b.body} />
        </p>
      )
    case 'check':
      return (
        <p className="check">
          <strong>{b.label}</strong> <Inline text={b.body} />
        </p>
      )
    case 'facts':
      return <Facts rows={b.rows} />
    case 'office':
      return (
        <>
          <div className="hours">
            <div>
              <h3>Program obișnuit cu publicul</h3>
              <WeekHours hours={f.hours} />
              <p>
                <strong>Audiențe:</strong> {keep(f.audience)}
              </p>
            </div>
            <HolidayHours hours={f.hours}>
              <p className="note">
                <Inline text={f.holidayNote} />
              </p>
            </HolidayHours>
          </div>
          <dl className="facts">
            <div>
              <dt>Adresa</dt>
              <dd>
                {keep(f.contact.address)}
                <span className="note">
                  <A href={f.contact.map}>Vezi sediul pe hartă</A>
                </span>
              </dd>
            </div>
            <div>
              <dt>Telefon</dt>
              <dd>
                <a href={f.contact.phoneHref}>{f.contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Fax</dt>
              <dd>{f.contact.fax}</dd>
            </div>
            <div>
              <dt>E-mail</dt>
              <dd>
                <a href={`mailto:${f.contact.email}`}>{f.contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>CIF</dt>
              <dd>{f.contact.cif}</dd>
            </div>
            <div>
              <dt>Președinte</dt>
              <dd>{f.contact.president}</dd>
            </div>
          </dl>
        </>
      )
    case 'avizFacts':
      return (
        <>
          <HolidayNote hours={f.hours} />
          <Facts rows={f.aviz.facts} />
        </>
      )
    case 'avizGroups':
      return (
        <div className="groups">
          {f.aviz.groups.map((g) => (
            <section key={g.id} id={g.id}>
              <div>
                <h3>{keep(g.title)}</h3>
                <p>{keep(g.text)}</p>
              </div>
              <div>
                <Items items={g.items} ordered />
                {g.note && (
                  <p className="check">
                    <strong>De confirmat cu filiala:</strong> <Inline text={g.note} />
                  </p>
                )}
              </div>
            </section>
          ))}
        </div>
      )
    case 'dues':
      return (
        <>
          <Table head={f.dues.head} rows={f.dues.rows} />
          <p className="check">
            <strong>De confirmat cu filiala:</strong> <Inline text={f.dues.note} />
          </p>
        </>
      )
    case 'fees':
      return (
        <>
          <Table head={['Pentru ce', 'Suma']} rows={f.fees.rows} />
          <Note text={f.fees.note} />
        </>
      )
    case 'accounts':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="accounts">
            {f.accounts.map((a) => (
              <li key={a.iban}>
                <h3>{a.use}</h3>
                <p className="iban">{a.iban.replace(/ /g, '\u00a0').replace(/^((?:\S+\u00a0){3}\S+)\u00a0/, '$1 ')}</p>
                <p>
                  <Inline text={a.details} />
                </p>
                <p className="note">{a.source}</p>
                <CopyIban iban={a.iban} />
              </li>
            ))}
          </ul>
        </>
      )
    case 'notices':
      return (
        <>
          <Intro text={b.intro} />
          <Notices notices={f.notices} state={b.state} checked={f.checked} />
          <Actions links={b.links} />
        </>
      )
    case 'exam':
      return (
        <>
          <Intro text={f.exam.intro} />
          <Rows items={f.exam.rows} />
          <h3 className="sub">Documente publicate</h3>
          <LinkList items={f.exam.links} />
        </>
      )
    case 'council':
      return (
        <>
          <Intro text={f.leadership.intro} />
          <Facts rows={f.leadership.roles} />
          <h3 className="sub">Membrii Consiliului Județean</h3>
          <Table head={['Nume', 'Loc de muncă']} rows={f.leadership.council} />
          <Note text={f.leadership.source} />
        </>
      )
    case 'forms':
      return (
        <>
          <Intro text={b.intro} />
          <LinkList items={Object.values(f.forms)} />
        </>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block${b.tint ? ' is-tint' : ''}${i > 0 && !b.heading ? ' is-more' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          <Render {...b} />
        </div>
      </section>
    ))}
  </>
)
