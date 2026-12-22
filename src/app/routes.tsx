/** Both languages: which addresses exist, and what each one shows. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from '@/components/Hero'
import { ProductPage } from '@/components/ProductPage'
import { getPages, getProducts, getTwins, productHref } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

export type Args = { params: Promise<{ path?: string[] }> }
const address = (lang: Lang, path?: string[]) => '/' + [...(lang === 'en' ? ['en'] : []), ...(path ?? [])].join('/')

export const paramsOf = async (lang: Lang) => {
  const urls = [
    ...(await getPages()).filter((p) => p.lang === lang).map((p) => `/${p.slug}`),
    ...(await getProducts()).map((p) => productHref(p, lang)),
  ]
  return urls.map((u) => ({ path: u.split('/').filter(Boolean).slice(lang === 'en' ? 1 : 0) }))
}

const find = async (lang: Lang, args: Args) => {
  const url = address(lang, (await args.params).path)
  const page = (await getPages()).find((p) => `/${p.slug}` === url)
  const product = (await getProducts()).find((p) => productHref(p, lang) === url)
  return { url, page, product }
}

export const render = async (lang: Lang, args: Args) => {
  const { page, product } = await find(lang, args)
  if (product) return <ProductPage lang={lang} product={product} />
  if (!page) notFound()
  return (
    <>
      <Hero hero={page.hero} home={page.key === 'home'} lang={lang} />
      <RenderBlocks blocks={page.layout} lang={lang} />
    </>
  )
}

export const metadataOf = async (lang: Lang, args: Args): Promise<Metadata> => {
  const { url, page, product } = await find(lang, args)
  const twin = (await getTwins())[url]!
  if (product) return pageMetadata({ lang, url, twin, title: product.name[lang], description: product.text[lang].join(' ') })
  return pageMetadata({ lang, url, twin, title: page!.meta.title ?? page!.title, description: page!.meta.description, home: page!.key === 'home' })
}
