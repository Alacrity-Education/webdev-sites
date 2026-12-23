import Link from 'next/link'
import React from 'react'
import { texts } from '@/data/site'
import { ROUTES } from '@/routes'
import type { Catalog, Lang, Product } from '@/types'
import { ContactButtons, mailto, Photo } from './ui'

const Card: React.FC<{ product: Product; lang: Lang; level: 'h2' | 'h3' }> = ({ product: p, lang, level: H }) => {
  const full = [p.name[lang], p.text?.[lang]].filter(Boolean).join(', ')
  return (
    <li className="card">
      <div className="card-photo">
        <Photo lang={lang} photo={p.photo} />
      </div>
      <div className="card-text">
        <H>{p.name[lang]}</H>
        {p.text && <p>{p.text[lang]}</p>}
        {p.sizes && (
          <ul className="sizes">
            {p.sizes.map((s) => (
              <li key={s.size + s.part?.ro}>
                {s.part && <span>{s.part[lang]}: </span>}
                {s.size.split(', ').map((v, i) => (
                  <React.Fragment key={v}>
                    {i ? ', ' : ''}
                    <b>{v.replace(' ', '\u00a0')}</b>
                  </React.Fragment>
                ))}
              </li>
            ))}
          </ul>
        )}
        <p className="card-ask">
          <a aria-label={`${texts.ui.ask[lang]}: ${full}`} className="more" href={mailto(lang, full, `${full} (${p.photo.url})`)}>
            {texts.ui.ask[lang]}
          </a>
        </p>
      </div>
    </li>
  )
}

export const CatalogPage: React.FC<{ catalog: Catalog; lang: Lang }> = ({ catalog: c, lang }) => {
  const sizes = c.groups.flatMap((g) => g.items.flatMap((i) => i.sizes ?? []))
  const legend = sizes.length ? [texts.ui.legend[lang], ...(sizes.some((s) => s.size.includes('G ')) ? [texts.ui.legendG[lang]] : [])].join(', ') : ''
  const named = c.groups.filter((g) => g.id)
  return (
    <>
      <div className="wrap page-head">
        <h1>{c.title[lang]}</h1>
        <p className="lead">{c.lead[lang]}</p>
        {named.length > 0 && (
          <nav aria-label={texts.ui.sections[lang]} className="jump">
            <ul>
              {named.map((g) => (
                <li key={g.id}>
                  <a href={`#${g.id}`}>{g.title![lang]}</a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {legend && (
          <p className="legend">
            {legend}. {texts.ui.confirm[lang]}
          </p>
        )}
      </div>
      {c.groups.map((g, i) => (
        <section className="wrap group" id={g.id} key={g.id ?? i}>
          {g.title && <h2>{g.title[lang]}</h2>}
          <ul className="grid">
            {g.items.map((p) => (
              <Card key={p.photo.id} lang={lang} level={g.title ? 'h3' : 'h2'} product={p} />
            ))}
            {i === c.groups.length - 1 && (
              <li className="card card-link card-order">
                <div className="card-text">
                  <p className="card-order-title">{texts.other.title[lang]}</p>
                  <p>{texts.other.text[lang]}</p>
                  <p>
                    <Link href={ROUTES.order[lang]}>{texts.other.link[lang]}</Link>
                  </p>
                </div>
              </li>
            )}
          </ul>
        </section>
      ))}
      <section className="band tone">
        <div className="wrap prose">
          <h2>{texts.offer.title[lang]}</h2>
          <p>{texts.offer.text[lang]}</p>
          <ContactButtons lang={lang} mail={mailto(lang, c.title[lang], c.title[lang])} />
        </div>
      </section>
    </>
  )
}
