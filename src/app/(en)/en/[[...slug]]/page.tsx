import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug?: string[] }> }

const find = async ({ params }: Args) => getPage(['en', ...((await params).slug ?? [])].join('/'))

export const dynamicParams = false

/** English slugs start with "en", which is this folder. */
export const generateStaticParams = async () => (await getPages('en')).map((p) => ({ slug: p.slug.split('/').slice(1) }))

export default async function Page(args: Args) {
  const page = await find(args)
  if (!page) notFound()
  return <RenderPage page={page} />
}

export const generateMetadata = async (args: Args): Promise<Metadata> => {
  const page = await find(args)
  return page ? pageMetadata(page) : {}
}
