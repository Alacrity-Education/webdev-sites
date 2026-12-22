/** The two kinds of page, used by the routes of all languages. */
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { Blocks } from '@/blocks'
import { Img } from '@/components/Img'
import { PageHead } from '@/components/PageHead'
import { Body, Links, joined } from '@/components/Text'
import { getPage, getPages, getPost, getPosts, pagePaths, postPaths } from '@/data'
import { LANGS, NEWS, T, formatDate, type Lang } from '@/lib/i18n'
import { metaFor } from '@/lib/meta'
import type { Post } from '@/lib/types'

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

/** In each other language: a link to the same item, or a line saying that it was not published in it. */
const OtherVersions = ({ post }: { post: Post }) => {
  const paths = postPaths(post.id)
  return (
    <ul className="other-versions">
      {LANGS.filter((l) => l !== post.lang).map((l) => (
        <li key={l} lang={l}>
          {paths[l]
            ? <>{T[l].alsoIn} <a href={paths[l]} hrefLang={l}>{getPosts(l).find((p) => p.id === post.id)!.title}</a></>
            : <>{post.langs.length > 1 ? T[l].notInBoth : T[l].notIn[post.lang]} <a href={NEWS[l]} hrefLang={l}>{T[l].otherNews}</a></>}
        </li>
      ))}
    </ul>
  )
}

export const PostView = ({ lang, slug }: { lang: Lang; slug: string }) => {
  const post = getPost(lang, slug)
  if (!post) notFound()
  const t = T[lang]
  return (
    <article>
      <PageHead title={post.title} />
      <div className={`wrap post${post.images.length ? '' : ' bare'}`}>
        <div className="prose">
          <p className="meta">{post.tagLabel}. {t.published(formatDate(post.date, lang))}</p>
          <p className="lead">{joined(post.summary)}</p>
          <Body lang={lang} parts={post.body} />
          <Links lang={lang} links={[{ label: t.allNews, href: NEWS[lang] }, { label: t.original, href: post.source }]} />
          <OtherVersions post={post} />
        </div>
        {post.images.length > 0 && (
          <ul className="gallery">
            {post.images.map((m) => <li key={m.id}><Img lang={lang} media={m} sizes="(max-width: 800px) 100vw, 40vw" /></li>)}
          </ul>
        )}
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
