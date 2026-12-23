import React from 'react'
import { Documents } from '@/blocks/Documents'
import { Ask } from '@/blocks/Ask'
import { Section } from '@/blocks/Section'
import { countOf, type Place, products, SHOP, trailOf } from '@/data/catalog'
import type { Brand, Group, Product, Sub } from '@/types'
import { Hero } from './Hero'
import { A, joined } from './Md'
import { Picture } from './Picture'

/** The same title can stand in two sections (electric and pneumatic sanders): then the section tells them apart. */
const sectionOf = (brand: Brand, sub: Sub) => {
  const same = brand.sections!.filter((s) => s.subs.some((x) => x.title === sub.title))
  return same.length > 1 ? same.find((s) => s.subs.includes(sub))!.title!.toLowerCase() : ''
}
const labelIn = (brand: Brand, sub: Sub) => sub.title + (sectionOf(brand, sub) ? ` (${sectionOf(brand, sub)})` : '')
const nameOf = (b: Brand) => b.short ?? b.title
const photo = (file: string) => `${SHOP}poze/normal/${file}`

const Thumb: React.FC<{ file?: string }> = ({ file }) => (
  <span className="thumb">
    {file && (
      // eslint-disable-next-line @next/next/no-img-element
      <img alt="" decoding="async" height={300} loading="lazy" src={photo(file)} width={300} />
    )}
  </span>
)

/** Paints and consumables: a list with codes. Equipment: cards with photos. */
const Products: React.FC<{ items: Product[]; photos?: boolean }> = ({ items, photos }) => (
  <ul className={photos ? 'cards' : 'rows'}>
    {items.map((p) => (
      <li key={p.u}>
        {photos && <Thumb file={p.i} />}
        <p className="product">
          <A href={SHOP + p.u}>{p.n}</A>
        </p>
        {p.c && <p className="code">{p.c}</p>}
      </li>
    ))}
  </ul>
)

const HINT = 'Denumirea deschide pagina produsului din magazinul Romservice, cu ambalarea și, unde există, fișa tehnică și fișa de securitate.'

const GroupPage: React.FC<{ group: Group }> = ({ group }) => (
  <section className="band">
    <ul className="wrap brands">
      {group.brands.map((b) => (
        <li key={b.slug}>
          <div className="brand-banner">{b.image && <Picture media={b.image} />}</div>
          <div>
            <h2>
              <A href={`/magazin/${group.slug}/${b.slug}`}>{b.title}</A>
            </h2>
            {b.text?.[0] && <p>{joined(b.text[0])}</p>}
            {b.custom && <p>Programe software, consultanță și seminarii de management pentru ateliere.</p>}
            {b.sections && (
              <p className="brand-subs">
                {b.sections.flatMap((s) => s.subs).map((s) => (
                  <React.Fragment key={s.slug}>
                    <A href={`/magazin/${group.slug}/${b.slug}/${s.slug}`}>{labelIn(b, s)}</A>{' '}
                  </React.Fragment>
                ))}
              </p>
            )}
          </div>
        </li>
      ))}
    </ul>
  </section>
)

/** A category without photos in the shop shows the logo of its brand. */
const Tiles: React.FC<{ subs: Sub[]; base: string; logo: Brand['logo'] }> = ({ subs, base, logo }) => (
  <ul className="cards">
    {subs.map((s) => (
      <li className="tile" key={s.slug}>
        {s.tile || !logo ? <Thumb file={s.tile} /> : <span className="thumb thumb-logo"><Picture media={logo} /></span>}
        <h3>
          <A href={`${base}/${s.slug}`}>{joined(s.title)}</A>
        </h3>
        <p className="code">{products(s.products.length)}</p>
      </li>
    ))}
  </ul>
)

const sibling = (place: Place) =>
  place.sub
    ? {
        title: `Alte categorii ${nameOf(place.brand!)}`,
        links: place
          .brand!.sections!.flatMap((s) => s.subs)
          .filter((x) => x !== place.sub)
          .map((x) => ({ label: labelIn(place.brand!, x), href: `/magazin/${place.group.slug}/${place.brand!.slug}/${x.slug}` })),
      }
    : place.brand
      ? {
          title: `Alte mărci: ${place.group.title.toLowerCase()}`,
          links: place.group.brands.filter((b) => b !== place.brand).map((b) => ({ label: b.title, href: `/magazin/${place.group.slug}/${b.slug}` })),
        }
      : null

export const CatalogPage = async ({ place, slug }: { place: Place; slug: string }) => {
  const { group, brand, sub } = place
  const more = sibling(place)
  const base = `/${slug}`
  const n = sub ? sub.products.length : brand ? countOf(brand) : 0
  return (
    <>
      <Hero
        hero={
          sub
            ? { title: sub.title, lead: `${brand!.title}${sectionOf(brand!, sub) ? `, ${sectionOf(brand!, sub)}` : ''}: ${products(n)}.` }
            : brand
              ? { title: brand.title, lead: brand.text?.[0] ?? `${products(n)} în ${brand.sections!.flatMap((s) => s.subs).length} categorii.`, image: brand.image }
              : { title: group.title, lead: group.short }
        }
        more={brand && !sub ? brand.text?.slice(1) : undefined}
        trail={await trailOf(slug)}
      />
      {!brand && <GroupPage group={group} />}
      {brand && !sub && brand.sections?.map((s, i) => (
        <Section key={i} title={s.title ?? 'Categorii'}>
          <Tiles base={base} logo={brand.logo} subs={s.subs} />
        </Section>
      ))}
      {(sub?.products ?? (brand && !sub ? brand.products : undefined)) && (
        <Section intro={[HINT]} title={sub ? undefined : 'Produse'}>
          <Products items={(sub ?? brand!).products!} photos={(sub ?? brand!).photos} />
        </Section>
      )}
      {brand && !sub && brand.docs && <Documents groups={[{ items: brand.docs }]} title="Cataloage" />}
      <Ask about={sub ? `${nameOf(brand!)}, ${sub.title}` : brand ? brand.title : group.title} />
      {more && more.links.length > 0 && (
        <nav aria-labelledby="altele" className="wrap others">
          <h2 id="altele">{more.title}</h2>
          <ul>
            {more.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{l.label}</A>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </>
  )
}

export const catalogMeta = (place: Place) => {
  const { group, brand, sub } = place
  if (sub) {
    const title = `${labelIn(brand!, sub)}, ${nameOf(brand!)}`
    return { title, meta: { description: `${title}: ${products(sub.products.length)} cu denumire și cod, distribuite de Romservice, Brașov. Telefon 0268 474 474.` } }
  }
  if (brand) {
    const n = countOf(brand)
    return { title: brand.title, meta: { description: `${brand.title} la Romservice, Brașov: ${n ? `${products(n)} din grupa` : 'grupa'} ${group.title.toLowerCase()}. Telefon 0268 474 474.` } }
  }
  return { title: group.title, meta: { description: `${group.short} Romservice, Brașov, telefon 0268 474 474.` } }
}
