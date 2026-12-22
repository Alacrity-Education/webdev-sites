import Link from 'next/link'
import React from 'react'
import { FONDS, getFonds, getSite, ha } from './content'
import type { Block } from './types'
import { A, Actions, Board, Inline, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Text: React.FC<{ text?: string; className: string }> = ({ text, className }) =>
  text ? (
    <p className={className}>
      <Inline text={text} />
    </p>
  ) : null

/** Every row becomes a small card on phones, so no figure is hidden behind a scroll. */
const Table: React.FC<{ head: string[]; rows: React.ReactNode[][]; label: string }> = ({ head, rows, label }) => (
  <table role="table" aria-label={label}>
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

/** The hunting grounds: numbered tiles, or the full table with areas. */
async function Fonds({ intro, full, note, links }: Of<'fonds'>) {
  const fonds = await getFonds()
  const link = (slug: string) => `${FONDS}/${slug}`
  return (
    <>
      <Text text={intro} className="intro" />
      {full ? (
        <Table
          label="Fonduri cinegetice"
          head={['Fond', 'Suprafață totală', 'Luciu de apă', 'Pădure', 'Arabil, fânețe, vii, livezi', 'Pășuni, izlazuri']}
          rows={fonds.map((f) => [
            <Link key="l" href={link(f.slug)} className="fond-link">
              <Board n={f.id} />
              {f.name}
            </Link>,
            <strong key="t">{ha(f.total)}</strong>,
            ha(f.water),
            ha(f.forest),
            ha(f.arable),
            ha(f.pasture),
          ])}
        />
      ) : (
        <ul className="fonds">
          {fonds.map((f) => (
            <li key={f.id}>
              <Link href={link(f.slug)}>
                <Board n={f.id} />
                <span>
                  <b>{f.name}</b>
                  <br />
                  {ha(f.total)}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
      <Text text={note} className="note" />
      <Actions links={links} />
    </>
  )
}

async function Shops({ intro }: Of<'shops'>) {
  const { shops } = await getSite()
  return (
    <>
      <Text text={intro} className="intro" />
      <ul className="cards is-two">
        {shops.map((s) => (
          <li className="card" key={s.name}>
            <h3>{s.name}</h3>
            <p>{keep(s.address)}</p>
            <p>
              {s.phones.map((p, i) => (
                <React.Fragment key={p.href}>
                  {i > 0 && <br />}
                  <a href={p.href}>{keep(p.label)}</a>
                </React.Fragment>
              ))}
            </p>
            {s.note && <p className="note">{keep(s.note)}</p>}
            <p>
              <A href={s.map}>Căutați strada pe hartă</A>
            </p>
          </li>
        ))}
      </ul>
    </>
  )
}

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
          <Table label={b.heading ?? 'Tabel'} head={b.head} rows={b.rows.map((r) => r.map((c, i) => <Inline key={i} text={c} />))} />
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
        </>
      )
    case 'fonds':
      return <Fonds {...b} />
    case 'shops':
      return <Shops {...b} />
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
