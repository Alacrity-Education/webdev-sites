import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from '@/utilities/siteMetadata'

/** The same two routes for each language; the folders under app/ only name the language. */
type Args = { params: Promise<{ slug: string[] }> }

export const homeRoute = (lang: Lang) => ({
  Page: async () => <RenderPage page={(await getPage(lang, 'home'))!} />,
  generateMetadata: async (): Promise<Metadata> => pageMetadata((await getPage(lang, 'home'))!),
})

export const pageRoute = (lang: Lang) => ({
  Page: async ({ params }: Args) => {
    const page = await getPage(lang, (await params).slug.join('/'))
    if (!page) notFound()
    return <RenderPage page={page} />
  },
  generateStaticParams: async () =>
    (await getPages(lang)).filter((p) => p.slug !== 'home').map((p) => ({ slug: p.slug.split('/') })),
  generateMetadata: async ({ params }: Args): Promise<Metadata> => {
    const page = await getPage(lang, (await params).slug.join('/'))
    return page ? pageMetadata(page) : {}
  },
})
