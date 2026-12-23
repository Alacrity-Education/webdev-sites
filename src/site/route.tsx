import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages, pathOf } from '@/data/site'
import type { Lang } from '@/types'
import { SITE_NAME } from './strings'

type Args = { params: Promise<{ slug?: string[] }> }

/** The same page route for each language. `base` is "" for Romanian and "/en" for English. */
export const route = (lang: Lang, base: string) => {
  const pageOf = async ({ params }: Args) => getPage(lang, `${base}/${(await params).slug?.join('/') ?? ''}`.replace(/(.)\/$/, '$1'))
  return {
    generateStaticParams: async () =>
      (await getPages(lang)).map((p) => ({ slug: p.path.slice(base.length).split('/').filter(Boolean) })),
    generateMetadata: async (args: Args): Promise<Metadata> => {
      const page = await pageOf(args)
      if (!page) return {}
      const { title, description } = page.meta
      const [ro, en] = await Promise.all([pathOf('ro', page.key), pathOf('en', page.key)])
      return {
        title,
        description,
        alternates: { canonical: page.path, languages: { ro, en } },
        openGraph: {
          type: 'website',
          siteName: SITE_NAME,
          locale: lang === 'ro' ? 'ro_RO' : 'en_GB',
          title,
          description,
          url: page.path,
          images: ['/og.jpg'],
        },
      }
    },
    Page: async (args: Args) => {
      const page = await pageOf(args)
      if (!page) notFound()
      return <RenderPage page={page} />
    },
  }
}
