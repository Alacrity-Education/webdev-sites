import Link from 'next/link'
import React from 'react'
import { fondHref, getFonds } from './content'
import type { Block, Photo } from './types'
import { A, Actions, Inline, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Text: React.FC<{ text?: string; className: string }> = ({ text, className }) =>
  text ? (
    <p className={className}>
      <Inline text={text} />
    </p>
  ) : null

/** Every row becomes a small card on phones, so no figure is hidden behind a scroll. */
const Table: React.FC<{ head: string[]; rows: React.ReactNode[][]; label: string; amounts?: boolean }> = ({ head, rows, label, amounts }) => (
  <table role="table" className={amounts ? 'is-amounts' : undefined} aria-label={label}>
    <thead role="rowgroup">
      <tr role="row">
        {head.map((h) => (
          <th scope="col" role="columnheader" key={h}>
            {h}
          </th>
        ))}
      </tr>
    </thead>
    <tbody role="rowgroup">
      {rows.map((r, i) => (
        <tr role="row" key={i}>
          {r.map((c, j) =>
            j === 0 ? (
              <th scope="row" role="rowheader" key={j}>
                {c}
              </th>
            ) : (
              <td role="cell" data-label={head[j]} key={j}>
                {c}
              </td>
            ),
          )}
        </tr>
      ))}
    </tbody>
  </table>
)

/** The hunting grounds as links, under the name of the club each belongs to. */
async function Fonds({ intro, club, note }: Of<'fonds'>) {
  const fonds = await getFonds()
  const clubs = [...new Set(fonds.map((f) => f.club))].filter((c) => !club || c === club).sort((a, b) => a.localeCompare(b, 'ro'))
  return (
    <>
      <Text text={intro} className="intro" />
      {clubs.map((c) => (
        <div className="fond-group" key={c}>
          {!club && <h3>Clubul {c}</h3>}
          <ul className="fonds">
            {fonds
              .filter((f) => f.club === c)
              .map((f) => (
                <li key={f.id}>
                  <Link href={fondHref(f)}>
                    <span className="nr">{f.nr}</span> {f.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      ))}
      <Text text={note} className="note" />
    </>
  )
}

/** Photos stay on the association's website and are linked from there. */
const Img: React.FC<{ photo: Photo; className?: string }> = ({ photo, className }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={photo.src} width={photo.width} height={photo.height} alt={photo.alt} loading="lazy" className={className} />
)

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return (
        <>
          <div className="prose">
            {b.body.map((p, i) => (
              <p key={i}>
                <Inline text={p} />
              </p>
            ))}
          </div>
          <Actions links={b.links} />
        </>
      )
    case 'cards':
      return (
        <>
          <Text text={b.intro} className="intro" />
          <ul className="cards">
            {b.items.map((c) => (
              <li className="card is-link" key={c.title}>
                <h3>
                  <A href={c.href}>{keep(c.title)}</A>
                </h3>
                {c.text && (
                  <p>
                    <Inline text={c.text} />
                  </p>
                )}
              </li>
            ))}
          </ul>
        </>
      )
    case 'links':
      return (
        <>
          <Text text={b.intro} className="intro" />
          <ul className="link-list">
            {b.items.map((l) => (
              <li key={l.href + l.label}>
                <A href={l.href}>{keep(l.label)}</A>
                {l.note && <span className="note">{keep(l.note)}</span>}
              </li>
            ))}
          </ul>
        </>
      )
    case 'table':
      return (
        <>
          <Text text={b.intro} className="intro" />
          <Table label={b.heading ?? 'Tabel'} amounts={b.amounts} head={b.head} rows={b.rows.map((r) => r.map((c, i) => <Inline key={i} text={c} />))} />
          <Text text={b.note} className="note" />
          <Actions links={b.links} />
        </>
      )
    case 'facts':
      return (
        <>
          <Text text={b.intro} className="intro" />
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
          <Text text={b.note} className="note" />
          <Actions links={b.links} />
        </>
      )
    case 'fonds':
      return <Fonds {...b} />
    case 'list':
      return (
        <>
          <Text text={b.intro} className="intro" />
          <ul className="plain-list">
            {b.items.map((t, i) => (
              <li key={i}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
          <Text text={b.note} className="note" />
          <Actions links={b.links} />
        </>
      )
    case 'activities':
      return (
        <div className="activities">
          {b.items.map((a) => (
            <div key={a.title}>
              <Img photo={a.photo} />
              <h2>{a.title}</h2>
              <ul className="link-list">
                {a.links.map((l) => (
                  <li key={l.href}>
                    <A href={l.href}>{keep(l.label)}</A>
                    {l.note && <span className="note">{keep(l.note)}</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )
    case 'photos':
      return (
        <>
          <Text text={b.intro} className="intro" />
          <div className="photos">
            {b.items.map((p) => (
              <figure key={p.src}>
                <Img photo={p} />
                {p.caption && <figcaption>{keep(p.caption)}</figcaption>}
              </figure>
            ))}
          </div>
          <Text text={b.note} className="note" />
        </>
      )
    case 'map':
      return (
        <>
          <a href={b.full} className="map">
            <Img photo={b.photo} />
          </a>
          <Text text={b.note} className="note" />
          <Actions links={[{ label: 'Deschideți harta întreagă', href: b.full }]} />
        </>
      )
    case 'missing':
      return (
        <p className="todo">
          <strong>{b.label ?? 'De completat de asociație'}:</strong> <Inline text={b.body} />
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
      <section key={i} id={b.anchor} className={`block${b.tint ? ' is-tint' : ''}${i > 0 && !b.heading ? ' is-more' : ''}`}>
        <div className="wrap">
          {b.heading && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
