import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.lang === 'ro' && p.slug).map(({ slug }) => ({ slug }))

export default async function Page({ params }: Args) {
  return <RenderPage page={(await getPage('ro', (await params).slug))!} />
}

export const generateMetadata = async ({ params }: Args) => pageMetadata((await getPage('ro', (await params).slug))!)
