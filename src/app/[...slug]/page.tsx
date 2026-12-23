import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductPage } from '@/components/ProductPage'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages, getProducts, pathOf } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

/** Pages from content/pages and one page for each test, programme and book from content/products. */
export const generateStaticParams = async () =>
  [...(await getPages()).map((p) => p.slug).filter((s) => s !== 'home'), ...(await getProducts()).map(pathOf)].map((s) => ({ slug: s.split('/') }))

const find = async ({ params }: Args) => {
  const slug = (await params).slug.join('/')
  return { slug, page: await getPage(slug), product: (await getProducts()).find((p) => pathOf(p) === slug) }
}

export default async function Page(args: Args) {
  const { page, product } = await find(args)
  if (product) return <ProductPage p={product} />
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const { slug, page, product } = await find(args)
  if (product) return pageMetadata({ slug, title: product.label, meta: product.meta })
  return page ? pageMetadata(page) : {}
}
