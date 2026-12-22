import React from 'react'
import { Img } from '@/components/Img'
import { Strata } from '@/components/Strata'
import { A, Section, Text } from '@/components/ui'
import { getProducts, pathOf } from '@/data/site'
import type { L, Lang, Product } from '@/types'
import { PhotoGrid } from './Plain'

const words = {
  grain: { ro: 'Granulație', en: 'Grain size' },
  colours: { ro: 'Culori', en: 'Colours' },
  packing: { ro: 'Ambalare', en: 'Packing' },
  material: { ro: 'Material', en: 'Material' },
  delivery: { ro: 'Livrare', en: 'Delivery' },
  uses: { ro: 'Utilizări', en: 'Uses' },
  notes: { ro: 'Bine de știut', en: 'Good to know' },
  videos: { ro: 'Filme', en: 'Videos' },
  product: { ro: 'Produs', en: 'Product' },
  price: { ro: 'Preț', en: 'Price' },
  ask: { ro: 'La cerere, prin cotație de preț', en: 'On request, by quotation' },
  offer: { ro: 'Cere ofertă', en: 'Ask for an offer' },
  source: { ro: 'Datele sunt preluate din', en: 'The data comes from' },
  sourcePage: { ro: 'pagina oficială a produsului', en: 'the official product page (in Romanian)' },
  read: { ro: ', citită la 22 decembrie 2026.', en: ', read on 22 December 2026.' },
} satisfies Record<string, L>

const Grain: React.FC<{ product: Product; lang: Lang }> = ({ product, lang }) => (
  <>
    {product.grains.map((g) => (
      <span className="grain" key={g.values.ro}>
        {g.label && `${g.label[lang]}: `}
        {g.values[lang].split('; ').map((v, i) => (
          <React.Fragment key={v}>
            {i > 0 && '; '}
            <span className="nowrap">{v}</span>
          </React.Fragment>
        ))}
      </span>
    ))}
  </>
)

export const offerHref = (product: Product, lang: Lang) =>
  `${lang === 'ro' ? '/contact' : '/en/contact'}?p=${product.id}`

export const Products: React.FC<{
  lang: Lang
  title?: L
  intro?: L
  note?: L
  tint?: boolean
  items: Product[]
}> = ({ lang, title, intro, note, tint, items }) => (
  <Section tint={tint} title={title?.[lang]}>
    {intro && <p className="prose">{intro[lang]}</p>}
    <ul className="cards">
      {items.map((p) => (
        <li className="card" key={p.id}>
          <Strata colours={p.strata} id={p.id} />
          <h3>
            <a href={pathOf(p.page, lang)}>{p.name[lang]}</a>
          </h3>
          <p>{p.short[lang]}</p>
          <dl>
            <dt>{words.grain[lang]}</dt>
            <dd>
              <Grain lang={lang} product={p} />
            </dd>
          </dl>
        </li>
      ))}
    </ul>
    {note && <p className="small">{note[lang]}</p>}
  </Section>
)

/** All products side by side; on phones each row becomes a small list. */
export const ProductTable: React.FC<{ lang: Lang; title: L; intro?: L; tint?: boolean }> = async ({
  lang,
  title,
  intro,
  tint,
}) => (
  <Section tint={tint} title={title[lang]}>
    {intro && (
      <p className="prose">
        <Text lang={lang}>{intro[lang]}</Text>
      </p>
    )}
    <table className="table">
      <thead>
        <tr>
          {(['product', 'grain', 'colours', 'packing'] as const).map((k) => (
            <th key={k} scope="col">
              {words[k][lang]}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {(await getProducts()).map((p) => (
          <tr key={p.id}>
            <th scope="row">
              <a href={pathOf(p.page, lang)}>{p.name[lang]}</a>
            </th>
            <td data-label={words.grain[lang]}>
              <Grain lang={lang} product={p} />
            </td>
            <td data-label={words.colours[lang]}>{p.colours[lang]}</td>
            <td data-label={words.packing[lang]}>
              {p.packing[lang].map((x) => (
                <span className="grain" key={x}>
                  {x}
                </span>
              ))}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Section>
)

export const ProductBody: React.FC<{ lang: Lang; product: Product }> = ({ lang, product: p }) => (
  <>
    <Section>
      <div className="spec-grid">
        <dl className="spec">
          <dt>{words.material[lang]}</dt>
          <dd>{p.material[lang]}</dd>
          <dt>{words.grain[lang]}</dt>
          <dd>
            <Grain lang={lang} product={p} />
          </dd>
          <dt>{words.colours[lang]}</dt>
          <dd>{p.colours[lang]}</dd>
          <dt>{words.packing[lang]}</dt>
          <dd>
            {p.packing[lang].map((x) => (
              <span className="grain" key={x}>
                {x}
              </span>
            ))}
          </dd>
          {p.delivery && (
            <>
              <dt>{words.delivery[lang]}</dt>
              <dd>{p.delivery[lang]}</dd>
            </>
          )}
          <dt>{words.price[lang]}</dt>
          <dd>{words.ask[lang]}</dd>
        </dl>
        <div>
          <a className="button" href={offerHref(p, lang)}>
            {words.offer[lang]}
          </a>
          <p className="small">
            {words.source[lang]}{' '}
            <A href={p.source} lang={lang}>
              {words.sourcePage[lang]}
            </A>
            {words.read[lang]}
          </p>
        </div>
      </div>
    </Section>
    {p.palette && (
      <Section tint title={p.palette.title[lang]}>
        <ul className="swatches">
          {p.palette.colours.map((c) => (
            <li key={c.name.ro}>
              <span className="swatch" style={{ background: c.hex }}>
                {c.photo && <Img alt="" src={c.photo} />}
              </span>
              {c.name[lang]}
            </li>
          ))}
        </ul>
        <p className="small">{p.palette.note[lang]}</p>
      </Section>
    )}
    <Section title={words.uses[lang]}>
      <ul className="columns">
        {p.uses[lang].map((u) => (
          <li key={u}>{u}</li>
        ))}
      </ul>
    </Section>
    {p.notes && (
      <Section tint title={words.notes[lang]}>
        <div className="prose">
          {p.notes[lang].map((n) => (
            <p key={n}>{n}</p>
          ))}
        </div>
      </Section>
    )}
    {p.photos?.map((g) => (
      <Section key={g.title.ro} title={g.title[lang]}>
        <PhotoGrid items={g.items} lang={lang} />
      </Section>
    ))}
    {p.videos && (
      <Section title={words.videos[lang]}>
        <ul className="links">
          {p.videos.map((v) => (
            <li key={v.id}>
              <A href={`https://www.youtube.com/watch?v=${v.id}`} lang={lang}>
                {v.label[lang]}
              </A>
            </li>
          ))}
        </ul>
      </Section>
    )}
  </>
)
