import { CATALOG, categoryAt, categoryPath } from '@/catalog'
import { CategoryPage } from '@/components/CategoryPage'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { categoryMetadata, pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

/** The pages of content/pages and one page for each category of content/catalog. */
export const generateStaticParams = async () => [
  ...(await getPages('ro')).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug: slug.split('/') })),
  ...CATALOG.ro.map((c) => ({ slug: categoryPath('ro', c).slice(1).split('/') })),
]

export default async function Page({ params }: Args) {
  const slug = (await params).slug.join('/')
  const category = categoryAt('ro', slug)
  return category ? <CategoryPage category={category} lang="ro" /> : <RenderPage page={(await getPage('ro', slug))!} />
}

export const generateMetadata = async ({ params }: Args) => {
  const slug = (await params).slug.join('/')
  const category = categoryAt('ro', slug)
  return category ? categoryMetadata('ro', category) : pageMetadata((await getPage('ro', slug))!)
}
