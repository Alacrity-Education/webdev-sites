import { getPages, pageMeta, SitePage } from '@/components/site/pages'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getPages())
    .filter(({ slug }) => slug !== 'home' && !slug.includes('/'))
    .map(({ slug }) => ({ slug }))

export default async function Page({ params }: Args) {
  return <SitePage slug={(await params).slug} />
}

export const generateMetadata = async ({ params }: Args) => pageMeta((await params).slug)
