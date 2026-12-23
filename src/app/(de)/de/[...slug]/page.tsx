import { CATALOG, categoryAt, categoryPath } from '@/catalog'
import { CategoryPage } from '@/components/CategoryPage'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { categoryMetadata, pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

/** The pages of content/pages and one page for each category of content/catalog. */
export const generateStaticParams = async () => [
  ...(await getPages('de')).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug: slug.split('/') })),
  ...CATALOG.de.map((c) => ({ slug: categoryPath('de', c).slice(4).split('/') })),
]

export default async function Page({ params }: Args) {
  const slug = (await params).slug.join('/')
  const category = categoryAt('de', slug)
  return category ? <CategoryPage category={category} lang="de" /> : <RenderPage page={(await getPage('de', slug))!} />
}

export const generateMetadata = async ({ params }: Args) => {
  const slug = (await params).slug.join('/')
  const category = categoryAt('de', slug)
  return category ? categoryMetadata('de', category) : pageMetadata((await getPage('de', slug))!)
}
