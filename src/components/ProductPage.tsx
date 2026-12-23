import React from 'react'
import { getCompany, getProducts } from '@/data/site'
import type { Lang, Product } from '@/types'
import { CATS, catHref, fullName, GROUPS, T } from '@/utilities/labels'
import { kindLabel, toCard } from './cards'
import { Crumbs } from './Crumbs'
import { type Fact, FactList } from './FactList'
import { Bullets, Buttons, joined } from './Md'
import { mailTo } from './mail'
import { ProductCard } from './ProductCard'

/** Editions of the time of the catalogue: they are shown with its year. */
const OLD = /EN (ISO )?(340|345|347|420|471|20346)|2004/

export async function ProductPage({ product: p, lang }: { product: Product; lang: Lang }) {
  const t = T[lang]
  const [c, all] = await Promise.all([getCompany(lang), getProducts()])
  const g = GROUPS[p.group]
  const cat = CATS.find((x) => x.id === p.cat)
  const chair = p.group === 'scaune'
  const cm = (v?: string) => v && `${v} cm`
  const norms = (lang === 'hu' && p.normsHu) || p.norms
  const facts = [
    [t.kind, chair ? kindLabel(lang, p) : p.kind && !cat ? kindLabel(lang, p) : undefined],
    [t.cls, p.cls],
    [t.sizes, p[lang].sizes === '?' ? t.ask : p[lang].sizes],
    [norms?.some((n) => OLD.test(n)) ? t.normsOld : t.norms, norms?.join('\n')],
    [t.back, cm(p.dims?.back)],
    [t.seat, cm(p.dims?.seat)],
    [t.height, cm(p.dims?.height)],
    [t.load, p.dims?.load && `${p.dims.load} kg`],
    [t.warranty, p.dims?.warranty && `${p.dims.warranty} ${t.months}`],
  ].flatMap(([label, value]) => (value ? [{ label, value } as Fact] : []))
  // Neighbours in the list: first those of the same kind, starting after this one.
  const pool = all.filter((x) => x !== p && x.group === p.group && x.cat === p.cat)
  const at = pool.findIndex((x) => all.indexOf(x) > all.indexOf(p))
  const turned = at < 0 ? pool : [...pool.slice(at), ...pool.slice(0, at)]
  const near = [...turned.filter((x) => x.kind === p.kind), ...turned.filter((x) => x.kind !== p.kind)].slice(0, 4)
  return (
    <>
      <section className="band item">
        <div className="wrap item-grid">
          <div className="item-photo">
            {p.image ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img alt={fullName(lang, p)} height={p.image.height} src={p.image.url} width={p.image.width} />
            ) : (
              <span className="no-photo">{t.noPhoto}</span>
            )}
          </div>
          <div className="item-text">
            <Crumbs items={[{ label: g[lang], href: g[`${lang}Base`] }, ...(cat ? [{ label: cat[lang], href: catHref(lang, cat.id) }] : [])]} lang={lang} />
            <h1>{joined(fullName(lang, p))}</h1>
            {p.kind && cat && <p className="item-kind">{kindLabel(lang, p)}</p>}
            <Bullets items={p[lang].specs} lang={lang} />
            {facts.length > 0 && <FactList items={facts} lang={lang} />}
            <Buttons
              actions={[
                { label: t.offer, href: mailTo(lang, c.email, `${t.subject}: ${fullName(lang, p)}`, [...(chair ? t.qtyChair : t.qty)], fullName(lang, p)) },
                { label: c.phone, href: `tel:${c.tel}` },
              ]}
              lang={lang}
            />
            <p className="note">{p.group === 'haine' ? t.confirmHaine : chair ? t.confirmChair : t.confirm}</p>
          </div>
        </div>
      </section>
      <section className="band tone-pale">
        <div className="wrap">
          <h2>{t.similar}</h2>
          <ul className="cards" data-few>
            {near.map((x) => (
              <ProductCard card={toCard(lang, x)} key={x.id} />
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
