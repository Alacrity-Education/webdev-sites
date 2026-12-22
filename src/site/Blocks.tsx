import React from 'react'
import { getAgenda, getSite } from './content'
import { AgendaList, AgendaRow, OpeningHours, Status } from './Live'
import type { Block, LinkItem } from './types'
import { A, Actions, Inline, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

const LinkList: React.FC<{ items: LinkItem[] }> = ({ items }) => (
  <ul className="link-list">
    {items.map((l) => (
      <li key={l.href + l.label}>
        <A href={l.href}>{keep(l.label)}</A>
        {l.note && <span className="note">{keep(l.note)}</span>}
      </li>
    ))}
  </ul>
)

const Prose: React.FC<Of<'prose'>> = ({ heading, body, image, caption, links }) => (
  <div className={image ? 'split' : undefined}>
    <div className="prose">
      {heading && <h2>{keep(heading)}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {image && (
      <figure className={image.height > image.width ? 'is-portrait' : undefined}>
        <Picture image={image} sizes="(min-width: 960px) 34rem, 100vw" />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

async function Contact() {
  const s = await getSite()
  return (
    <div className="contact">
      <dl>
        <div>
          <dt>Adresa</dt>
          <dd>
            {s.address}, {s.postal}
            <br />
            <A href={s.map}>Vezi pe hartă</A>
          </dd>
        </div>
        <div>
          <dt>Telefon și fax</dt>
          <dd>
            <a href={s.phoneHref}>{s.phone}</a>
          </dd>
        </div>
        <div>
          <dt>E-mail</dt>
          <dd>
            <a href={`mailto:${s.email}`}>{s.email}</a>
          </dd>
        </div>
        <div>
          <dt>Cod fiscal</dt>
          <dd>{s.fiscal}</dd>
        </div>
      </dl>
      <div>
        <h3>Program de lucru</h3>
        <OpeningHours week={s.week} />
      </div>
    </div>
  )
}

async function FullAgenda() {
  const agenda = await getAgenda()
  return <AgendaList {...agenda} />
}

async function Highlights({ intro, starts, link }: Of<'highlights'>) {
  const { items } = await getAgenda()
  const picked = starts.map((k) => {
    const [start, word] = k.split(' ') as [string, string]
    const e = items.find((i) => i.start === start && i.title.includes(word))
    if (!e) throw new Error(`highlights: nothing in the agenda matches "${k}"`)
    return e
  })
  return (
    <>
      <Intro text={intro} />
      <ol className="events">
        {picked.map((e) => (
          <AgendaRow key={e.start + e.title} e={e} />
        ))}
      </ol>
      <Actions links={[link]} />
    </>
  )
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'contact':
      return <Contact />
    case 'agenda':
      return <FullAgenda />
    case 'highlights':
      return <Highlights {...b} />
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="plain-list">
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
          <Actions links={b.link && [b.link]} />
        </>
      )
    case 'news':
      return (
        <ul className="news">
          {b.items.map((n) => (
            <li key={n.title}>
              <p className="news-date">
                {keep(n.date)}
                <Status until={n.until} open={n.open} ended={n.ended} />
              </p>
              <h3>
                <A href={n.href}>{keep(n.title)}</A>
              </h3>
              <p>
                <Inline text={n.text} />
              </p>
            </li>
          ))}
        </ul>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`cards${b.items.some((c) => c.image) ? '' : ' is-text'}`}>
            {b.items.map((c) => (
              <li className="card" key={c.title}>
                {c.image && <Picture image={c.image} alt="" sizes="(min-width: 960px) 24rem, (min-width: 640px) 50vw, 100vw" />}
                <div>
                  <h3>{c.href ? <A href={c.href}>{keep(c.title)}</A> : keep(c.title)}</h3>
                  {c.text && (
                    <p>
                      <Inline text={c.text} />
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ul>
          <Actions links={b.link && [b.link]} />
        </>
      )
    case 'entries':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="entries">
            {b.items.map((e) => (
              <li key={e.anchor} id={e.anchor}>
                <div className="prose">
                  <h3>{keep(e.title)}</h3>
                  <p className="kind">{keep(e.kind)}</p>
                  {e.body && <Paragraphs body={e.body} />}
                  <Actions links={e.links} />
                </div>
                {e.image && <Picture image={e.image} sizes="(min-width: 720px) 18rem, 100vw" />}
              </li>
            ))}
          </ul>
        </>
      )
    case 'links':
      return (
        <>
          <Intro text={b.intro} />
          <LinkList items={b.items} />
        </>
      )
    case 'facts':
      return (
        <>
          <Intro text={b.intro} />
          <dl className="facts">
            {b.items.map(([k, v]) => (
              <div key={k}>
                <dt>{keep(k)}</dt>
                <dd>
                  <Inline text={v} />
                </dd>
              </div>
            ))}
          </dl>
          {b.note && (
            <p className="note">
              <Inline text={b.note} />
            </p>
          )}
        </>
      )
    case 'staff':
      return (
        <>
          <Intro text={b.intro} />
          <dl className="staff">
            {b.groups.map((g) => (
              <div key={g.label}>
                <dt>{keep(g.label)}</dt>
                {g.people.map((p) => (
                  <dd key={p.name}>
                    <strong>{keep(p.name)}</strong>
                    {p.role && <span>{keep(p.role)}</span>}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </>
      )
    case 'timeline':
      return (
        <>
          <Intro text={b.intro} />
          <ol className="timeline">
            {b.items.map((t) => (
              <li key={t.date}>
                <p className="when">{t.date}</p>
                <div>
                  <h3>{keep(t.title)}</h3>
                  <p>{keep(t.text)}</p>
                </div>
              </li>
            ))}
          </ol>
        </>
      )
    case 'essay':
      return (
        <div className="essay">
          <nav aria-label="Cuprins">
            <ol>
              {b.parts.map((p) => (
                <li key={p.anchor}>
                  <a href={`#${p.anchor}`}>{keep(p.heading)}</a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="prose">
            <Intro text={b.intro} />
            {b.parts.map((p) => (
              <section key={p.anchor} id={p.anchor}>
                <h3>{keep(p.heading)}</h3>
                {p.body.map((t, i) =>
                  t.startsWith('- ') ? (
                    <p key={i} className="dash">
                      {keep(t.slice(2))}
                    </p>
                  ) : (
                    <p key={i}>
                      <Inline text={t} />
                    </p>
                  ),
                )}
              </section>
            ))}
            <p className="signature">{b.signature}</p>
          </div>
        </div>
      )
    case 'table':
      return (
        <>
          <Intro text={b.intro} />
          <div className="scroll" tabIndex={0} role="region" aria-label={b.heading ?? 'Tabel'}>
            <table>
              <thead>
                <tr>
                  {b.head.map((h) => (
                    <th scope="col" key={h}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{keep(r[0]!)}</th>
                    {r.slice(1).map((c, i) => (
                      <td key={i}>
                        <Inline text={c} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.note && (
            <p className="note">
              <Inline text={b.note} />
            </p>
          )}
        </>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>De completat de instituție:</strong> <Inline text={b.body} />
        </p>
      )
    default:
      // A misspelt blockType must not silently drop content.
      throw new Error(`unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[] }> = ({ blocks }) => (
  <>
    {blocks.map((b, i) => (
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
