import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Blocks } from '@/components/Blocks'
import { getPage, getPages } from '@/data/site'
import { SITE_NAME } from '@/site/config'

type Args = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).map((p) => ({ slug: p.slug === 'home' ? [] : [p.slug] }))

const pageOf = async ({ params }: Args) => getPage((await params).slug?.join('/') ?? 'home')

export async function generateMetadata(args: Args): Promise<Metadata> {
  const page = await pageOf(args)
  if (!page) return {}
  const home = page.slug === 'home'
  const title = home ? page.meta.title : `${page.meta.title} | ${SITE_NAME}`
  const { description } = page.meta
  const url = home ? '/' : `/${page.slug}`
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName: SITE_NAME, locale: 'ro_RO', title, description, url, images: ['/caucci-share.jpg'] },
  }
}

export default async function Page(args: Args) {
  const page = await pageOf(args)
  if (!page) notFound()
  return <Blocks blocks={page.layout} />
}
