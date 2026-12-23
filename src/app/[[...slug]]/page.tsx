import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { HomePage } from '@/components/HomePage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false

/** One page per language: Romanian at /, the others at /en, /it, /de, /fr and /es. */
export const generateStaticParams = async () => (await getPages()).map((p) => ({ slug: p.slug === 'home' ? [] : [p.slug] }))

export default async function Page({ params }: Args) {
  const page = await getPage((await params).slug?.[0])
  if (!page) notFound()
  return <HomePage page={page} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const page = await getPage((await params).slug?.[0])
  return page ? pageMetadata(page) : {}
}
