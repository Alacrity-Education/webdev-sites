/** The two kinds of page, used by the routes of both languages. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Blocks } from '@/blocks'
import { Img } from '@/components/Img'
import { PageHead } from '@/components/PageHead'
import { Body, Links } from '@/components/Text'
import { getPage, getPages, getPost, getPosts, pagePaths, postPaths } from '@/data'
import { NEWS, T, formatDate, type Lang } from '@/lib/i18n'
import { metaFor } from '@/lib/meta'

type Args = { params: Promise<{ slug: string }> }

export const pageParams = (lang: Lang) => getPages(lang).filter((p) => p.slug !== 'home').map(({ slug }) => ({ slug }))
export const postParams = (lang: Lang) => getPosts(lang).map(({ slug }) => ({ slug }))

export const PageView = ({ lang, slug }: { lang: Lang; slug: string }) => {
  const page = getPage(lang, slug)
  if (!page) notFound()
  return (
    <>
      {page.head && <PageHead {...page.head} />}
      <Blocks blocks={page.layout} lang={lang} />
    </>
  )
}
export const pageMeta = (lang: Lang, slug: string): Metadata => {
  const page = getPage(lang, slug)
  return page ? metaFor({ ...page.meta, lang, paths: pagePaths(page.key), home: slug === 'home' }) : {}
}

export const PostView = ({ lang, slug }: { lang: Lang; slug: string }) => {
  const post = getPost(lang, slug)
  if (!post) notFound()
  const t = T[lang]
  return (
    <article>
      <PageHead title={post.title} lead={post.summary} />
      <div className={`wrap post${post.images.length === 1 ? ' one' : ''}`}>
        <div className="prose">
          <p className="meta">{post.tagLabel}. {t.published(formatDate(post.publishedAt, lang))}</p>
          <Body lang={lang} parts={post.body} />
          <Links lang={lang} links={[{ label: t.allNews, href: NEWS[lang] }, { label: t.original, href: post.source }]} />
        </div>
        <ul className="gallery">
          {post.images.map((m) => <li key={m.id}><Img lang={lang} media={m} sizes="(max-width: 800px) 100vw, 40vw" /></li>)}
        </ul>
      </div>
    </article>
  )
}
export const postMeta = (lang: Lang, slug: string): Metadata => {
  const post = getPost(lang, slug)
  return post ? metaFor({ title: post.title, description: post.summary, lang, paths: postPaths(post.id) }) : {}
}

/** Everything a [slug] route exports, for one language. */
export const pageRoute = (lang: Lang) => ({
  Page: async ({ params }: Args) => <PageView lang={lang} slug={(await params).slug} />,
  meta: async ({ params }: Args) => pageMeta(lang, (await params).slug),
})
export const postRoute = (lang: Lang) => ({
  Page: async ({ params }: Args) => <PostView lang={lang} slug={(await params).slug} />,
  meta: async ({ params }: Args) => postMeta(lang, (await params).slug),
})
