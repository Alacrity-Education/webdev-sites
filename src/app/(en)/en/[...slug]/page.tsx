import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.lang === 'en' && p.slug !== 'en').map((p) => ({ slug: p.slug.split('/').slice(1) }))

export default async function Page({ params }: Args) {
  const page = await getPage(`en/${(await params).slug.join('/')}`)
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const page = await getPage(`en/${(await params).slug.join('/')}`)
  return page ? pageMetadata(page) : {}
}
