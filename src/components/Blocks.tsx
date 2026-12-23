import React from 'react'
import { getRange } from '@/data/site'
import { T } from '@/site/strings'
import type { Block, Lang, Row } from '@/types'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Picture } from './Picture'
import { PrintButton } from './PrintButton'
import { Calibres, Catalogue, Range } from './Products'

const Rows: React.FC<{ rows: Row[]; lang: Lang }> = ({ rows, lang }) => (
  <dl className="rows">
    {rows.map((r) => (
      <div key={r.label}>
        <dt>{r.label}</dt>
        <dd>
          {r.value.split('\n').map((line, i) => (
            <span key={i}>
              <Md lang={lang}>{line}</Md>
            </span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
)

const List: React.FC<{ list?: string[]; lang: Lang }> = ({ list, lang }) =>
  list ? (
    <ul className="list">
      {list.map((l) => (
        <li key={l}>
          <Md lang={lang}>{l}</Md>
        </li>
      ))}
    </ul>
  ) : null

const Note: React.FC<{ text?: string; lang: Lang }> = ({ text, lang }) =>
  text ? (
    <p className="note">
      <Md lang={lang}>{text}</Md>
    </p>
  ) : null

const Body: React.FC<{ block: Block; lang: Lang }> = async ({ block: b, lang }) => {
  const t = T[lang]
  switch (b.blockType) {
    case 'families': {
      const range = await getRange()
      return (
        <ul className="families">
          {b.items.map((i) => {
            const f = range.find((r) => r.family === i.family)!
            const count = f.groups.reduce((n, g) => n + g.items.length, 0)
            return (
              <li key={i.family}>
                <div className={i.cutout ? 'cutout' : undefined}>
                  <Picture lang={lang} media={i.image} />
                </div>
                <h3>{f.title[lang]}</h3>
                <p className="size">
                  {count} {t.products}
                </p>
                <p>{joined(i.text)}</p>
                <p className="more">
                  <A href={i.href} lang={lang}>
                    {t.see[i.family]}
                  </A>
                </p>
              </li>
            )
          })}
        </ul>
      )
    }
    case 'order':
      return (
        <>
          <ul className="order">
            {b.items.map((i) => (
              <li key={i.title}>
                <h3>{i.title}</h3>
                <p className="order-main">
                  <A href={i.main.href} lang={lang}>
                    {joined(i.main.label)}
                  </A>
                </p>
                <p>{joined(i.text)}</p>
              </li>
            ))}
          </ul>
          <Note lang={lang} text={b.note} />
        </>
      )
    case 'split':
      return (
        <div className={b.flip ? 'split split-flip' : 'split'}>
          <div>
            <h2>{joined(b.title)}</h2>
            <Paragraphs lang={lang} text={b.text} />
            <List lang={lang} list={b.list} />
            <Buttons actions={b.actions} lang={lang} />
          </div>
          <Picture lang={lang} media={b.image} />
        </div>
      )
    case 'range':
      return <Range family={b.family} lang={lang} />
    case 'calibres':
      return <Calibres lang={lang} />
    case 'catalogue':
      return (
        <>
          <PrintButton label={t.print} />
          <Catalogue lang={lang} />
        </>
      )
    case 'prose':
      return (
        <div className="prose">
          <Paragraphs lang={lang} text={b.text} />
          <List lang={lang} list={b.list} />
          <Paragraphs lang={lang} text={b.after} />
          <Buttons actions={b.actions} lang={lang} />
        </div>
      )
    case 'facts':
      return (
        <div className="facts">
          <Rows lang={lang} rows={b.rows} />
          <Note lang={lang} text={b.note} />
          <Buttons actions={b.actions} lang={lang} />
        </div>
      )
    case 'missing':
      return (
        <div className="missing">
          <strong>{t.missing}:</strong>
          <ul>
            {b.items.map((i) => (
              <li key={i}>
                <Md lang={lang}>{i}</Md>
              </li>
            ))}
          </ul>
        </div>
      )
    default:
      throw new Error(`Unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

/** These draw their own headings, or none is seen because the page title says it. */
const OWN = new Set(['split', 'range', 'catalogue'])

export const Blocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map((b) => (
      <section
        className={`section section-${b.blockType}${b.tone ? ` tone-${b.tone}` : ''}`}
        id={b.id ?? (b.blockType === 'calibres' ? 'calibre' : undefined)}
        key={b.title}
      >
        <div className="wrap">
          {!OWN.has(b.blockType) && <h2>{joined(b.title)}</h2>}
          {b.intro && (
            <div className="intro">
              <Paragraphs lang={lang} text={b.intro} />
            </div>
          )}
          <Body block={b} lang={lang} />
        </div>
      </section>
    ))}
  </>
)
