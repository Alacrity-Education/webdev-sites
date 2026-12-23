import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderBlocks } from '@/blocks/RenderBlocks'
import { Hero } from '@/components/Hero'
import { getPage, getPages, getUi } from '@/data/site'
import { pageMetadata } from '@/utilities/siteMetadata'

type Args = { params: Promise<{ slug?: string[] }> }

export const dynamicParams = false

export const generateStaticParams = async () => (await getPages()).map((p) => ({ slug: p.slug === 'home' ? [] : p.slug.split('/') }))

export default async function Page({ params }: Args) {
  const page = await getPage(((await params).slug ?? []).join('/'))
  if (!page) notFound()
  return (
    <>
      <Hero hero={page.hero} home={page.key === 'home'} ui={await getUi(page.lang)} />
      <RenderBlocks blocks={page.layout} lang={page.lang} />
    </>
  )
}

export const generateMetadata = async ({ params }: Args): Promise<Metadata> => {
  const page = await getPage(((await params).slug ?? []).join('/'))
  return page ? pageMetadata(page) : {}
}
