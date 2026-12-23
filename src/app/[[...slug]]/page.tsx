import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { addressOf, SITE_NAME } from '@/site/strings'

type Args = { params: Promise<{ slug?: string[] }> }
const pageOf = async ({ params }: Args) => getPage((await params).slug?.join('/') ?? 'home')

export const dynamicParams = false
export const generateStaticParams = async () =>
  (await getPages()).map((p) => ({ slug: p.slug === 'home' ? [] : p.slug.split('/') }))

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const page = await pageOf(args)
  if (!page) return {}
  const title = page.meta.title ?? `${page.title} | ${SITE_NAME}`
  const { description } = page.meta
  const url = addressOf(page.slug)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url, images: ['/og.jpg'] },
  }
}

export default async function Page(args: Args) {
  const page = await pageOf(args)
  if (!page) notFound()
  return <RenderPage page={page} />
}
