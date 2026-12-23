import type { Metadata } from 'next'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = async () => (await getPages('hu')).filter((p) => p.slug !== 'hu').map((p) => ({ slug: p.slug.slice(3) }))

export default async function Page({ params }: Args) {
  return <RenderPage page={await getPage(`hu/${(await params).slug}`)} />
}
export const generateMetadata = async ({ params }: Args): Promise<Metadata> => pageMetadata(await getPage(`hu/${(await params).slug}`))
