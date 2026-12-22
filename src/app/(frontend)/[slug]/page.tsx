import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug?: string }> }

/** Every content/pages file but the two with a route of their own. */
export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.slug !== 'home' && p.slug !== 'en').map(({ slug }) => ({ slug }))
export const dynamicParams = false

export default async function Page({ params }: Args) {
  const { slug = 'home' } = await params
  const page = await getPage(slug)
  if (!page) notFound()
  return <RenderPage page={page} />
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const page = await getPage(slug)
  return page ? pageMetadata({ ...page.meta, path: slug === 'home' ? '/' : `/${slug}` }) : {}
}
