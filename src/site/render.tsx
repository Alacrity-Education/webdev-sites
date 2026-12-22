import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from './document'

type Args = { params: Promise<{ slug?: string[] }> }

/** English pages have slugs that start with "en"; the home pages are "home" and "en". */
export const pagesOf = (lang: Lang) => {
  const slugOf = (parts?: string[]) => (lang === 'ro' ? (parts?.join('/') ?? 'home') : ['en', ...(parts ?? [])].join('/'))
  return {
    params: async () =>
      (await getPages(lang)).map((p) => ({
        slug: lang === 'ro' ? (p.slug === 'home' ? [] : p.slug.split('/')) : p.slug.split('/').slice(1),
      })),
    metadata: async ({ params }: Args): Promise<Metadata> => {
      const page = await getPage(lang, slugOf((await params).slug))
      return page ? pageMetadata(page) : {}
    },
    Page: async ({ params }: Args) => {
      const page = await getPage(lang, slugOf((await params).slug))
      if (!page) notFound()
      return <RenderPage page={page} />
    },
  }
}
