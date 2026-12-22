import React from 'react'
import { T } from '@/site/strings'
import type { Block, Lang, Row, Species } from '@/types'
import { Gallery } from './Gallery'
import { A, Buttons, joined, Md, Paragraphs } from './Md'
import { Picture } from './Picture'

const Rows: React.FC<{ rows: Row[]; lang: Lang }> = ({ rows, lang }) => (
  <dl className="rows">
    {rows.map((r) => (
      <div key={r.label}>
        <dt>{r.label}</dt>
        <dd>
          {r.value.split('\n').map((line) => (
            <span key={line}>
              <Md lang={lang}>{line}</Md>
            </span>
          ))}
        </dd>
      </div>
    ))}
  </dl>
)

/** Shell diameters on one 0 to 60 mm scale, so the three species can be compared. */
const Scale: React.FC<{ s: Species; lang: Lang }> = ({ s, lang }) => (
  <div className="scale">
    <p>
      {T[lang].diameter}{' '}
      <strong>{`${s.min}–${s.max} mm`}</strong>
    </p>
    <div aria-hidden="true" className="scale-bar">
      <span style={{ left: `${(s.min / 60) * 100}%`, width: `${((s.max - s.min) / 60) * 100}%` }} />
    </div>
    <p aria-hidden="true" className="scale-ends">
      <span>0</span>
      <span>60 mm</span>
    </p>
  </div>
)

const Body: React.FC<{ block: Block; lang: Lang }> = ({ block: b, lang }) => {
  switch (b.blockType) {
    case 'cards':
      return (
        <ul className="cards">
          {b.items.map((i) => (
            <li key={i.title}>
              <Picture focus={i.focus} lang={lang} media={i.image} />
              <div>
                <h3>{i.title}</h3>
                <p>
                  <Md lang={lang}>{i.text}</Md>
                </p>
                <Rows lang={lang} rows={i.rows} />
                {i.action && (
                  <p className="more">
                    <A href={i.action.href} lang={lang}>
                      {i.action.label}
                    </A>
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )
    case 'split':
      return (
        <div className={`split${b.flip ? ' split-flip' : ''}${b.image.width < 400 ? ' split-small' : ''}`}>
          <div>
            <h2>{joined(b.title)}</h2>
            <Paragraphs lang={lang} text={b.text} />
            {b.list && (
              <ul>
                {b.list.map((l) => (
                  <li key={l}>
                    <Md lang={lang}>{l}</Md>
                  </li>
                ))}
              </ul>
            )}
            {b.rows && <Rows lang={lang} rows={b.rows} />}
            {b.note && (
              <p className="note">
                <Md lang={lang}>{b.note}</Md>
              </p>
            )}
            <Buttons actions={b.actions} lang={lang} />
          </div>
          <figure>
            <Picture focus={b.focus} lang={lang} media={b.image} />
            {b.caption && <figcaption>{joined(b.caption)}</figcaption>}
          </figure>
        </div>
      )
    case 'process': {
      const list = (steps: string[], start = 1) => (
        <ol start={start} style={{ counterReset: `step ${start - 1}` }}>
          {steps.map((s) => (
            <li key={s}>
              <span>
                <Md lang={lang}>{s}</Md>
              </span>
            </li>
          ))}
        </ol>
      )
      return (
        <div className="process">
          <div className="process-start">
            <h3>{b.start.title}</h3>
            {list(b.start.steps)}
          </div>
          {b.branches.map((branch) => (
            <div className="process-branch" key={branch.title}>
              <h3>{branch.title}</h3>
              {list(branch.steps, b.start.steps.length + 1)}
              <p className="process-result">
                <Md lang={lang}>{branch.result}</Md>
              </p>
            </div>
          ))}
          {b.notes && (
            <div className="process-notes">
              <Paragraphs lang={lang} text={b.notes} />
            </div>
          )}
        </div>
      )
    }
    case 'species':
      return (
        <>
          <ul className={b.short ? 'species species-short' : 'species'}>
            {b.items.map((s) => (
              <li key={s.name}>
                <Picture lang={lang} media={s.image} />
                <div>
                  <h3>
                    <i lang="la">{s.name}</i>
                  </h3>
                  <p className="common">{s.common}</p>
                  {s.text && (
                    <p>
                      <Md lang={lang}>{s.text}</Md>
                    </p>
                  )}
                  {s.rows && <Rows lang={lang} rows={s.rows} />}
                  <Scale lang={lang} s={s} />
                </div>
              </li>
            ))}
          </ul>
          {b.action && <Buttons actions={[b.action]} lang={lang} />}
        </>
      )
    case 'album':
      return <Gallery lang={lang} photos={b.photos} />
    case 'facts':
      return (
        <div className="facts">
          <Rows lang={lang} rows={b.rows} />
          {b.note && (
            <p className="note">
              <Md lang={lang}>{b.note}</Md>
            </p>
          )}
          <Buttons actions={b.actions} lang={lang} />
        </div>
      )
    case 'missing':
      return (
        <ul className="missing">
          {b.items.map((i) => (
            <li key={i}>
              <strong>{T[lang].missing}{lang === 'fr' ? ' ' : ''}:</strong> <Md lang={lang}>{i}</Md>
            </li>
          ))}
        </ul>
      )
    default:
      throw new Error(`Unknown blockType "${(b as { blockType: string }).blockType}"`)
  }
}

export const Blocks: React.FC<{ blocks: Block[]; lang: Lang }> = ({ blocks, lang }) => (
  <>
    {blocks.map((b) => (
      <section className={`section${b.tone ? ` tone-${b.tone}` : ''}`} id={b.id} key={b.title}>
        <div className="wrap">
          {b.blockType !== 'split' && <h2>{joined(b.title)}</h2>}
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
