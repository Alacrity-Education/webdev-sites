import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages, langOf } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () =>
  (await getPages()).filter((p) => langOf(p.slug) === 'en' && p.slug !== 'en').map((p) => ({ slug: p.slug.slice(3).split('/') }))

const load = async ({ params }: Args) => getPage(`en/${(await params).slug.join('/')}`)

export default async function Page(args: Args) {
  const page = await load(args)
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const page = await load(args)
  return page ? pageMetadata(page) : {}
}
