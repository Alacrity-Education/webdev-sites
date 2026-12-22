/** The page view, used by the routes of all three languages. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Blocks } from '@/blocks'
import { PageHead } from '@/components/PageHead'
import { getPage, getPages, pagePaths } from '@/data'
import { type Lang } from '@/lib/i18n'
import { metaFor } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const pageParams = (lang: Lang) => getPages(lang).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))

export const PageView = ({ lang, slug }: { lang: Lang; slug: string }) => {
  const page = getPage(lang, slug)
  if (!page) notFound()
  return (
    <>
      {page.head && <PageHead {...page.head} lang={lang} />}
      <Blocks blocks={page.layout} lang={lang} />
    </>
  )
}
export const pageMeta = (lang: Lang, slug: string): Metadata => {
  const page = getPage(lang, slug)
  return page ? metaFor({ ...page.meta, lang, paths: pagePaths(page.key), home: slug === 'home' }) : {}
}

/** Everything a [slug] route exports, for one language. */
export const pageRoute = (lang: Lang) => ({
  Page: async ({ params }: Args) => <PageView lang={lang} slug={(await params).slug} />,
  meta: async ({ params }: Args) => pageMeta(lang, (await params).slug),
})
