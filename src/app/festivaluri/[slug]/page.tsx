import { getPages, pageMeta, SitePage } from '@/components/site/pages'

type Args = { params: Promise<{ slug: string }> }
const BASE = 'festivaluri/'

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getPages())
    .filter(({ slug }) => slug.startsWith(BASE))
    .map(({ slug }) => ({ slug: slug.slice(BASE.length) }))

export default async function FestivalPage({ params }: Args) {
  return <SitePage slug={BASE + (await params).slug} />
}

export const generateMetadata = async ({ params }: Args) => pageMeta(BASE + (await params).slug)
