import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Blocks } from '@/blocks'
import { PageHead } from '@/components/PageHead'
import { getPage, getPages } from '@/data'
import { metaFor } from '@/lib/meta'

type Args = { params: Promise<{ slug?: string }> }

export const generateStaticParams = () =>
  getPages().filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))

export default async function Page({ params }: Args) {
  const page = getPage((await params).slug ?? 'home')
  if (!page) notFound()
  return (
    <>
      {page.head && <PageHead {...page.head} />}
      <Blocks blocks={page.layout} />
    </>
  )
}

export async function generateMetadata({ params }: Args): Promise<Metadata> {
  const { slug = 'home' } = await params
  const page = getPage(slug)
  if (!page) return {}
  return metaFor({ ...page.meta, path: slug === 'home' ? '/' : `/${slug}` })
}
