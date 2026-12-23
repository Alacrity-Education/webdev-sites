import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => p.lang === 'en' && p.slug !== 'home').map((p) => ({ slug: p.slug }))

export default async function Page({ params }: Args) {
  const page = await getPage(`${(await params).slug}`)
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const page = await getPage(`${(await params).slug}`)
  return page ? pageMetadata(page) : {}
}
