import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CatalogPage, catalogMeta } from '@/components/CatalogPage'
import { RenderPage } from '@/components/RenderPage'
import { catalogPaths, findPlace } from '@/data/catalog'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

/** Pages written in content/pages, then the pages of the catalogue. */
export const generateStaticParams = async () =>
  [...(await getPages()).map((p) => p.slug).filter((s) => s !== 'home'), ...(await catalogPaths())].map((s) => ({ slug: s.split('/') }))

export default async function Page({ params }: Args) {
  const slug = (await params).slug.join('/')
  const page = await getPage(slug)
  if (page) return <RenderPage page={page} />
  const place = await findPlace(slug)
  if (!place) notFound()
  return <CatalogPage place={place} slug={slug} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const slug = (await params).slug.join('/')
  const page = await getPage(slug)
  if (page) return pageMetadata(page)
  const place = await findPlace(slug)
  return place ? pageMetadata({ slug, ...catalogMeta(place) }) : {}
}
