import React from 'react'
import { getProducts, PRODUCTS, productHref } from '@/data/site'
import { t } from '@/i18n'
import type { Lang, Product } from '@/types'
import { A, joined, Md, Paragraphs } from './Md'
import { Packshot, Picture } from './Picture'

/** One product: its photo strip, every published version of it, and the list of the others. */
export async function ProductPage({ product, lang }: { product: Product; lang: Lang }) {
  const all = await getProducts()
  const s = t(lang)
  const several = product.variants.length > 1
  return (
    <>
      <section className="top wrap">
        <Picture className="strip" lang={lang} media={product.banner} priority />
        <div className="hero-text">
          <p className="back">
            <A href={PRODUCTS[lang]} lang={lang}>
              {s.allProducts}
            </A>
          </p>
          <h1>{joined(product.name[lang])}</h1>
          {product.text[lang].map((p, i) => (
            <p className="lead" key={i}>
              {joined(p)}
            </p>
          ))}
        </div>
      </section>
      <div className="wrap product">
        <div className="product-main">
          {product.variants.map((v) => {
            const rows: [string, string | undefined][] = [
              [s.fat, v.fat?.[lang]],
              [s.packs, v.packs[lang]],
              [s.salt, v.salt],
              [s.ingredients, v.ingredients[lang]],
              [s.energy, (lang === 'en' ? v.energy?.replace(/(\d),(\d)/g, '$1.$2') : v.energy) ?? s.toConfirm],
              [s.nutrition, v.nutrition?.[lang]],
            ]
            return (
              <article className="variant" key={v.name.ro}>
                {v.images ? <Packshot images={v.images} lang={lang} /> : <p className="packshot no-photo">{s.noPhoto}</p>}
                <div>
                  <h2 className={several ? undefined : 'sr'}>{joined(v.name[lang])}</h2>
                  <dl className="facts">
                    {rows.map(([label, value]) =>
                      value ? (
                        <div key={label}>
                          <dt>{joined(label)}</dt>
                          <dd>{joined(value)}</dd>
                        </div>
                      ) : null,
                    )}
                  </dl>
                </div>
              </article>
            )
          })}
          <p className="note">
            <Md lang={lang}>{s.source(product.source)}</Md>
          </p>
          <div className="notice">
            <h2>{s.price}</h2>
            <Paragraphs lang={lang} text={[s.priceText]} />
          </div>
        </div>
        <nav aria-label={s.otherProducts} className="aside">
          <h2>{s.otherProducts}</h2>
          <ul>
            {all.map((p) => (
              <li key={p.id}>
                {p.id === product.id ? (
                  <span aria-current="page">{p.short[lang]}</span>
                ) : (
                  <A href={productHref(p, lang)} lang={lang}>
                    {p.short[lang]}
                  </A>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  )
}
