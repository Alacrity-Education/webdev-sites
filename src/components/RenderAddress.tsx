import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import React from 'react'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { getPage, getPages, getProducts } from '@/data/site'
import type { Lang, Page, Product } from '@/types'
import { CATS, catHref, fullName, GROUPS, productHref } from '@/utilities/labels'
import { metadataFor } from '@/utilities/siteMetadata'
import { CategoryPage } from './CategoryPage'
import { Hero } from './Hero'
import { kindLabel } from './cards'
import { ProductPage } from './ProductPage'
import { Shell } from './Shell'

/** Three sorts of pages: written ones (content/pages), equipment categories and products. */
type Found = { page: Page } | { cat: string } | { product: Product }

const other = (lang: Lang): Lang => (lang === 'ro' ? 'hu' : 'ro')

const find = async (lang: Lang, slug: string): Promise<Found | undefined> => {
  const page = await getPage(lang, slug)
  if (page) return { page }
  const cat = CATS.find((c) => catHref(lang, c.id) === `/${slug}`)
  if (cat) return { cat: cat.id }
  const product = (await getProducts()).find((p) => productHref(lang, p) === `/${slug}`)
  return product && { product }
}

const pairOf = (lang: Lang, f: Found) =>
  'page' in f ? f.page.pair : ('cat' in f ? catHref(other(lang), f.cat) : productHref(other(lang), f.product)).slice(1)

/** Every address of one language, without the first slash. */
export const addresses = async (lang: Lang) => {
  const all = [
    ...(await getPages(lang)).map((p) => p.slug),
    ...CATS.map((c) => catHref(lang, c.id).slice(1)),
    ...(await getProducts()).map((p) => productHref(lang, p).slice(1)),
  ]
  const twice = all.find((s, i) => all.indexOf(s) !== i)
  if (twice) throw new Error(`two pages have the address /${twice}`)
  return all
}

export const renderAddress = async (lang: Lang, slug: string) => {
  const f = await find(lang, slug)
  if (!f) return notFound()
  return (
    <Shell lang={lang} pair={pairOf(lang, f)}>
      {'page' in f ? (
        <>
          <Hero hero={f.page.hero} home={slug === 'home' || slug === 'hu'} lang={lang} />
          <RenderBlocks blocks={f.page.layout} lang={lang} />
        </>
      ) : 'cat' in f ? (
        <CategoryPage id={f.cat} lang={lang} />
      ) : (
        <ProductPage lang={lang} product={f.product} />
      )}
    </Shell>
  )
}

export const metadataOf = async (lang: Lang, slug: string): Promise<Metadata> => {
  const f = await find(lang, slug)
  if (!f) return {}
  const base = { lang, slug, pair: pairOf(lang, f) }
  if ('page' in f) return metadataFor({ ...base, title: f.page.meta.title ?? f.page.title, whole: !!f.page.meta.title, description: f.page.meta.description })
  if ('cat' in f) {
    const c = CATS.find((x) => x.id === f.cat)!
    return metadataFor({
      ...base,
      title: c[lang],
      description: lang === 'ro' ? `${c.ro} de la Reacto, Odorheiu Secuiesc: modele cu cod, fotografie, mărimi și norme.` : `${c.hu} a Reacto kínálatában, Székelyudvarhelyen: kód, fénykép, méretek és szabványok.`,
    })
  }
  const p = f.product
  const about = [kindLabel(lang, p) ?? GROUPS[p.group][lang], ...p[lang].specs.slice(0, 3)].join(', ')
  return metadataFor({ ...base, title: fullName(lang, p), description: `${fullName(lang, p)}. ${about}.`.slice(0, 200) })
}
