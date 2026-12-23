import React from 'react'
import { Gallery } from '@/components/Gallery'
import { A, altOf, Buttons, joined, mailto, Md, Paragraphs, Picture } from '@/components/ui'
import { Winter } from '@/components/Winter'
import { getContact } from '@/data/site'
import { type Lang, UI } from '@/i18n'
import type { Block, Media } from '@/types'
import { ContactBlock } from './Contact'

type Of<T extends Block['blockType']> = Extract<Block, { blockType: T }>
type Props<T extends Block['blockType']> = { block: Of<T>; lang: Lang }

const Band: React.FC<{ id?: string; tone?: 'pale'; children: React.ReactNode }> = ({ id, tone, children }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap stack">{children}</div>
  </section>
)

/** The three tours, each photo over its name on a green bar, as in the menu of the company's website. */
const Tours = ({ block, lang }: Props<'tours'>) => (
  <Band>
    <h2>{block.title}</h2>
    <ul className="tours">
      {block.items.map((t) => (
        <li key={t.href}>
          <A className="tour" href={t.href} lang={lang}>
            <span className="tour-image">
              {t.image ? <Picture focus={t.focus} lang={lang} media={t.image} /> : <Winter label={UI[lang].drawing.split('.')[0]!} />}
            </span>
            <h3 className="tour-name">{t.title}</h3>
          </A>
          <p className="tour-facts">{joined(t.facts)}</p>
          <p>{joined(t.text)}</p>
          {!t.image && <p className="small muted">{UI[lang].drawing}</p>}
        </li>
      ))}
    </ul>
  </Band>
)

const Compare = ({ block, lang }: Props<'compare'>) => (
  <Band id={block.id} tone="pale">
    <div className="section-head">
      <h2>{block.title}</h2>
      <p>{joined(block.text)}</p>
    </div>
    <table className="compare">
      <thead>
        <tr>
          {['', ...block.heads].map((h, i) => (i ? <th key={h} scope="col">{h}</th> : <td key="x" />))}
        </tr>
      </thead>
      <tbody>
        {block.rows.map((r) => (
          <tr key={r.label}>
            <th scope="row">{joined(r.label)}</th>
            {r.cells.map((c, i) => (
              <td data-head={block.heads[i]} key={i}>{joined(c)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
    <p className="small note"><Md lang={lang}>{block.note}</Md></p>
  </Band>
)

const Split = ({ block, lang }: Props<'split'>) => (
  <Band>
    <div className={`split${block.flip ? ' split-flip' : ''}`}>
      <div className="prose">
        <h2>{joined(block.title)}</h2>
        <Paragraphs lang={lang} text={block.text} />
        <Buttons actions={block.actions} lang={lang} />
      </div>
      <figure>
        <Picture focus={block.focus} lang={lang} media={block.image} />
        <figcaption aria-hidden="true">{joined(altOf(block.image, lang))}</figcaption>
      </figure>
    </div>
  </Band>
)

const Columns = ({ block, lang }: Props<'columns'>) => (
  <Band id={block.id}>
    <h2>{block.title}</h2>
    <div className="columns">
      {block.items.map((c) => (
        <div className="prose" key={c.title}>
          <h3>{c.title}</h3>
          <Paragraphs lang={lang} text={c.text} />
        </div>
      ))}
    </div>
    <Buttons actions={block.actions} lang={lang} />
  </Band>
)

const Strip = ({ block, lang }: Props<'strip'>) => (
  <Band>
    <h2>{block.title}</h2>
    <ul className="strip">
      {block.images.map((m) => <li key={m.id}><Picture lang={lang} media={m} /></li>)}
    </ul>
    <Buttons actions={[block.action]} lang={lang} />
  </Band>
)

const Facts = ({ block, lang }: Props<'facts'>) => (
  <Band tone="pale">
    <h2>{block.title}</h2>
    <dl className="facts">
      {block.items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          <dd><Md lang={lang}>{f.value}</Md></dd>
        </div>
      ))}
    </dl>
    {block.note && <p className="small note"><Md lang={lang}>{block.note}</Md></p>}
  </Band>
)

const Years = ({ block, lang }: Props<'years'>) => (
  <Band tone="pale">
    <h2>{block.title}</h2>
    <ol className="years">
      {block.items.map((y) => (
        <li key={y.year}>
          <strong>{y.year}</strong>
          <p><Md lang={lang}>{y.text}</Md></p>
        </li>
      ))}
    </ol>
    {block.note && <p className="small note"><Md lang={lang}>{block.note}</Md></p>}
  </Band>
)

const List = ({ block, lang }: Props<'list'>) => {
  const body = (
    <div className="prose">
      <h2>{block.title}</h2>
      <ul className="bullets">
        {block.items.map((i) => <li key={i}><Md lang={lang}>{i}</Md></li>)}
      </ul>
      {block.note && <p className="small note"><Md lang={lang}>{block.note}</Md></p>}
    </div>
  )
  return (
    <Band>
      {block.image ? (
        <div className="split">
          {body}
          <figure><Picture focus={block.focus} lang={lang} media={block.image} /></figure>
        </div>
      ) : body}
    </Band>
  )
}

const Placeholder = ({ block }: Props<'placeholder'>) => (
  <div className="wrap placeholder-wrap">
    <section className="placeholder">
      <h2>{block.title}</h2>
      <p>{joined(block.text)}</p>
      <ul className="bullets">{block.items.map((i) => <li key={i}>{joined(i)}</li>)}</ul>
    </section>
  </div>
)

const Ask = async ({ block, lang }: Props<'ask'>) => {
  const c = await getContact()
  return (
    <section className="ask">
      <div className="wrap ask-row">
        <div className="prose">
          <h2>{block.title}</h2>
          <p>{joined(block.text)}</p>
        </div>
        <p className="actions">
          {c.phones.map((p) => <a className="btn btn-dark" href={p.href} key={p.href}>{lang === 'ro' ? p.label : p.intl}</a>)}
          <a className="btn btn-line" href={mailto(c.email, block.mail)}>{UI[lang].mailUs}</a>
        </p>
      </div>
    </section>
  )
}

const shots = (images: Media[], lang: Lang) =>
  images.map((m) => ({ src: m.url, alt: altOf(m, lang), width: m.width, height: m.height }))
const words = (lang: Lang) => {
  const { enlarge, enlarged, prev, next, of, menu } = UI[lang]
  return { enlarge, enlarged, prev, next, of, close: menu.close }
}

const Photos = ({ block, lang }: Props<'gallery'>) => (
  <Band>
    <h2>{block.title}</h2>
    <Gallery photos={shots(block.photos, lang)} strings={words(lang)} />
  </Band>
)

const Panoramas = ({ block, lang }: Props<'panoramas'>) => (
  <Band>
    <h2>{block.title}</h2>
    <Gallery photos={shots(block.images, lang)} strings={words(lang)} wide />
  </Band>
)

const Videos = ({ block }: Props<'videos'>) => (
  <Band>
    <h2>{block.title}</h2>
    <ul className="videos">
      {block.items.map((v) => (
        <li key={v.src}>
          <video aria-label={v.caption} controls height={480} playsInline poster={v.poster} preload="none" src={v.src} width={640} />
          <p className="small">{joined(v.caption)}</p>
        </li>
      ))}
    </ul>
  </Band>
)

export const RenderBlocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map((block, i) => {
      switch (block.blockType) {
        case 'tours': return <Tours block={block} key={i} lang={lang} />
        case 'compare': return <Compare block={block} key={i} lang={lang} />
        case 'split': return <Split block={block} key={i} lang={lang} />
        case 'columns': return <Columns block={block} key={i} lang={lang} />
        case 'strip': return <Strip block={block} key={i} lang={lang} />
        case 'facts': return <Facts block={block} key={i} lang={lang} />
        case 'years': return <Years block={block} key={i} lang={lang} />
        case 'list': return <List block={block} key={i} lang={lang} />
        case 'placeholder': return <Placeholder block={block} key={i} lang={lang} />
        case 'ask': return <Ask block={block} key={i} lang={lang} />
        case 'gallery': return <Photos block={block} key={i} lang={lang} />
        case 'panoramas': return <Panoramas block={block} key={i} lang={lang} />
        case 'videos': return <Videos block={block} key={i} lang={lang} />
        case 'contact': return <ContactBlock block={block} key={i} lang={lang} />
        default: throw new Error(`content/pages: unknown block ${(block as { blockType: string }).blockType}`)
      }
    })}
  </>
)
