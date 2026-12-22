import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { RenderPage } from '@/components/RenderPage'
import { getPage, getPages } from '@/data/site'
import type { Lang } from '@/types'
import { pageMetadata } from './document'

type Args = { params: Promise<{ slug?: string[] }> }

/** The three page functions of one language's route. */
export const pagesOf = (lang: Lang) => {
  const prefix = lang === 'ro' ? [] : [lang]
  const slugOf = (parts?: string[]) => [...prefix, ...(parts ?? [])].join('/')
  return {
    params: async () =>
      (await getPages(lang)).map((p) => ({ slug: p.slug.split('/').filter(Boolean).slice(prefix.length) })),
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
