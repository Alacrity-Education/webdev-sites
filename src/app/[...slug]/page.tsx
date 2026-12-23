import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CategoryPage } from '@/components/CategoryPage'
import { RenderPage } from '@/components/RenderPage'
import { getCategories, getPage, getPages, hrefOf, itemsOf } from '@/data/site'
import { articles } from '@/utilities/count'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

/** Categories with a page of their own; the automation ones are sections of one page. */
const categories = async () => (await getCategories()).filter((c) => c.group !== 'automatizari')
const findCategory = async (slug: string) => (await categories()).find((c) => hrefOf(c) === `/${slug}`)

export const generateStaticParams = async () => [
  ...(await getPages()).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') })),
  ...(await categories()).map((c) => ({ slug: hrefOf(c).slice(1).split('/') })),
]

export default async function Page({ params }: Args) {
  const slug = (await params).slug.join('/')
  const page = await getPage(slug)
  if (page) return <RenderPage page={page} />
  const category = await findCategory(slug)
  if (!category) notFound()
  return <CategoryPage category={category} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const slug = (await params).slug.join('/')
  const page = await getPage(slug)
  if (page) return pageMetadata(page)
  const c = await findCategory(slug)
  if (!c) return {}
  const n = itemsOf(c).length
  const group = c.group === 'elemente' ? 'elemente din fier forjat' : 'echipamente de ridicare'
  return pageMetadata({ slug, title: c.title, meta: { description: `${c.title}: ${articles(n).toLowerCase()} din catalogul Oțel Hidraulic Marghita, ${group}. Comenzi la 0722 226 012.` } })
}
