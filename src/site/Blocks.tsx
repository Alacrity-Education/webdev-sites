import React from 'react'
import { Embed, YouTube } from './Embed'
import { NewsList } from './NewsList'
import { getNews, getSite } from './content'
import type { Block } from './types'
import { A, Actions, Inline, Paragraphs, Picture, keep } from './ui'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>

const Intro: React.FC<{ text?: string }> = ({ text }) =>
  text ? (
    <p className="intro">
      <Inline text={text} />
    </p>
  ) : null

const Prose: React.FC<Of<'prose'>> = ({ heading, body, image, caption, links }) => (
  <div className={image ? 'split' : undefined}>
    <div className="prose">
      {heading && <h2>{keep(heading)}</h2>}
      <Paragraphs body={body} />
      <Actions links={links} />
    </div>
    {image && (
      <figure className={image.height > image.width ? 'is-portrait' : undefined}>
        <Picture image={image} />
        {caption && <figcaption>{keep(caption)}</figcaption>}
      </figure>
    )}
  </div>
)

async function News({ intro, limit, only, skip, links }: Of<'news'>) {
  const news = (await getNews()).filter((n) => (!only || n.cat === only) && !skip?.includes(n.cat)).slice(0, limit)
  return (
    <>
      <Intro text={intro} />
      <NewsList news={news} plain={Boolean(limit || only)} />
      <Actions links={links} />
    </>
  )
}

async function Contact() {
  const s = await getSite()
  return (
    <dl className="contact">
      <div>
        <dt>Adresa</dt>
        <dd>
          {s.address}
          <span className="note">în sediul Școlii Populare de Arte și Meserii „Ion Ghelu-Destelnica”</span>
        </dd>
      </div>
      <div>
        <dt>Telefon</dt>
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
        <dt>Program</dt>
        <dd>
          {s.hours.map((h) => (
            <React.Fragment key={h.days}>
              {h.days}: {keep(h.time)}
              <br />
            </React.Fragment>
          ))}
        </dd>
      </div>
      <div>
        <dt>Audiențe la manager</dt>
        <dd>
          {keep(s.audience)}
          <span className="note">cu înscriere la sediu, prin telefon sau prin e-mail</span>
        </dd>
      </div>
    </dl>
  )
}

async function OfficeMap() {
  const s = await getSite()
  return <Embed kind="map" href={s.map} src={s.mapEmbed} title="Arată harta" note={`${s.address}. Harta se încarcă de la Google Maps.`} />
}

const render = (b: Block) => {
  switch (b.blockType) {
    case 'prose':
      return <Prose {...b} />
    case 'news':
      return <News {...b} />
    case 'contact':
      return <Contact />
    case 'map':
      return <OfficeMap />
    case 'list':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`plain-list${b.columns ? ' is-columns' : ''}`}>
            {b.items.map((t) => (
              <li key={t}>
                <Inline text={t} />
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'cards':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="cards">
            {b.items.map((c) => (
              <li className="card" key={c.title}>
                <Picture image={c.image} alt="" sizes="(min-width: 960px) 26rem, (min-width: 640px) 50vw, 100vw" />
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
          <Intro text={b.intro} />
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
    case 'films':
      return (
        <>
          <Intro text={b.intro} />
          <ul className="films">
            {b.items.map((f) => (
              <li key={f.id}>
                <YouTube {...f} />
              </li>
            ))}
          </ul>
          <Actions links={b.links} />
        </>
      )
    case 'gallery':
      return (
        <>
          <Intro text={b.intro} />
          <ul className={`gallery${b.fit ? ' is-contain' : ''}`}>
            {b.items.map((g) => (
              <li key={g.image.id}>
                <figure>
                  <Picture image={g.image} sizes="(min-width: 860px) 26rem, 50vw" />
                  <figcaption>
                    <Inline text={g.caption} />
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </>
      )
    case 'table':
      return (
        <>
          <Intro text={b.intro} />
          <div className="rows" role="table" aria-label={b.heading ?? 'Tabel'}>
            <div role="row" className="rows-head">
              {b.head.map((h) => (
                <span role="columnheader" key={h}>
                  {h}
                </span>
              ))}
            </div>
            {b.rows.map((r) => (
              <div role="row" key={r.join()}>
                {r.map((c, i) => (
                  <span role={i ? 'cell' : 'rowheader'} key={i}>
                    <Inline text={c} />
                  </span>
                ))}
              </div>
            ))}
          </div>
          {b.note && (
            <p className="note">
              <Inline text={b.note} />
            </p>
          )}
          <Actions links={b.links} />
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
      <section key={i} id={b.anchor} className={`block block-${b.blockType}${b.tint ? ' is-tint' : ''}${i > 0 && !b.heading ? ' is-more' : ''}`}>
        <div className="wrap">
          {b.heading && b.blockType !== 'prose' && <h2>{keep(b.heading)}</h2>}
          {render(b)}
        </div>
      </section>
    ))}
  </>
)
