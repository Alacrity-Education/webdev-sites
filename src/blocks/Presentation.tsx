import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Photo'
import { getGlobal } from '@/data/site'
import { word } from '@/i18n'
import type { Action, Lang, Photo as PhotoData, System } from '@/types'
import { Building } from './Building'

type Data = { image: PhotoData; items: System[] }

/** Front page: the numbered building beside a short text. */
export async function Presentation({ lang, title, text, action }: { lang: Lang; title: string; text: string[]; action: Action }) {
  const { image } = await getGlobal<Data>('systems')
  return (
    <section className="band tone-pale">
      <div className="wrap split">
        <div className="house">
          <Photo className="house-img" lang={lang} photo={image} />
        </div>
        <div>
          <h2>{joined(title)}</h2>
          <Paragraphs text={text} />
          <Buttons actions={[action]} />
        </div>
      </div>
    </section>
  )
}

/** The presentation page: the building stays in view beside the list of its 26 numbers. */
export async function Systems({ lang }: { lang: Lang }) {
  const { image, items } = await getGlobal<Data>('systems')
  return (
    <section className="band">
      <div className="wrap systems">
        <Building
          items={items.map((s) => ({ n: s.n, name: s.name[lang], text: s.text?.[lang], rating: s.rating?.[lang], at: s.at }))}
          label={word(lang, 'building')}
          pick={word(lang, 'pick')}
        >
          <Photo className="house-img" eager lang={lang} photo={image} />
        </Building>
        <div>
          <p className="note">{joined(word(lang, 'inForce'))}</p>
          <ol className="system-list">
            {items.map((s) => (
              <li data-system={s.n} id={`s${s.n}`} key={s.n}>
                <span className="num">{s.n}</span>
                <Photo className="thumb" lang={lang} photo={s.image} />
                <div>
                  <h2>{joined(s.name[lang])}</h2>
                  {s.text && <p>{joined(s.text[lang])}</p>}
                  {(s.rating || s.approved) && (
                    <p className="tags">
                      {s.rating && <span className="rating">{joined(s.rating[lang])}</span>}
                      {s.approved && <span>{word(lang, 'approved')}</span>}
                    </p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
